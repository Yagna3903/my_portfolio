"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface FlowFieldProps {
  /** The oval the lines part around: its centre and radii, as fractions of the element marked data-obstacle. */
  around: { x: number; y: number; rx: number; ry: number };
  className?: string;
}

interface Line {
  path: Path2D;
  length: number;
  gap: number;
  speed: number;
  phase: number;
}

/**
 * Fine lines with light travelling along them, parting around an element like water around a stone.
 * They fade out behind anything marked data-quiet, so text stays easy to read.
 */
export function FlowField({ around, className }: FlowFieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { x, y, rx, ry } = around;

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const g = canvas?.getContext("2d");
    if (!canvas || !parent || !g) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const quiet = document.createElement("canvas");
    let lines: Line[] = [];
    let frame = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    let color = "";

    const build = () => {
      const box = canvas.getBoundingClientRect();
      const stone = parent.querySelector("[data-obstacle]")?.getBoundingClientRect();
      if (!stone || !box.width) return;
      width = box.width;
      height = box.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      // The quiet layer is only a blur, so a quarter of the size is plenty.
      const small = 0.25;
      for (const [layer, scale] of [[canvas, ratio], [quiet, small]] as const) {
        layer.width = width * scale;
        layer.height = height * scale;
        layer.getContext("2d")?.setTransform(scale, 0, 0, scale, 0, 0);
      }

      // Soft patches that will be rubbed out of the lines, one behind each block of text.
      // Each patch is drawn outside the canvas and only its blurred shadow lands inside, which keeps the edges soft.
      const q = quiet.getContext("2d");
      if (q) {
        const away = 9999;
        q.shadowColor = "rgba(0,0,0,0.96)";
        q.shadowBlur = 56 * small;
        q.shadowOffsetX = away * small;
        for (const element of parent.querySelectorAll("[data-quiet]")) {
          const r = element.getBoundingClientRect();
          q.fillRect(r.left - box.left - 26 - away, r.top - box.top - 18, r.width + 52, r.height + 36);
        }
      }

      const cx = stone.left - box.left + stone.width * x;
      const cy = stone.top - box.top + stone.height * y;
      const a = stone.height * ry;
      const stretch = (stone.width * rx) / a;
      const spacing = Math.max(17, Math.min(height, 1000) / 44);
      const step = width < 900 ? 4 : 7;
      lines = [];
      for (let level = -cy - a, n = 0; level < height - cy + a; level += spacing, n++) {
        const path = new Path2D();
        // Solve the stream function of ideal flow past a circle for y at each x.
        for (let px = -10; px <= width + 10; px += step) {
          const dx = (px - cx) / stretch;
          let dy = (level + Math.sign(level || 1) * Math.hypot(level, 2 * a)) / 2;
          for (let k = 0; k < 12; k++) {
            const s = dx * dx + dy * dy || 1;
            const f = dy * (1 - (a * a) / s) - level;
            const slope = 1 - (a * a * (dx * dx - dy * dy)) / (s * s);
            dy -= f / (Math.abs(slope) < 0.05 ? 0.05 : slope);
          }
          if (px === -10) path.moveTo(px, cy + dy);
          else path.lineTo(px, cy + dy);
        }
        const random = (seed: number) => Math.abs(Math.sin(n * 12.9898 + seed * 78.233) * 43758.5453) % 1;
        lines.push({ path, length: 40 + random(1) * 150, gap: 520 + random(2) * 900, speed: 50 + random(3) * 110, phase: random(4) * 1400 });
      }
    };

    const draw = (time: number) => {
      g.clearRect(0, 0, width, height);
      g.strokeStyle = color;
      for (const line of lines) {
        g.setLineDash([]);
        g.lineWidth = 1;
        g.globalAlpha = 0.17;
        g.stroke(line.path);
        g.setLineDash([line.length, line.gap]);
        g.lineDashOffset = -((time / 1000) * line.speed + line.phase);
        g.lineWidth = 1.5;
        g.globalAlpha = 0.8;
        g.stroke(line.path);
      }
      g.globalAlpha = 1;
      if (width) {
        g.globalCompositeOperation = "destination-out";
        g.drawImage(quiet, 0, 0, width, height);
        g.globalCompositeOperation = "source-over";
      }
      if (!still && visible) frame = requestAnimationFrame(draw);
    };

    const restart = () => {
      cancelAnimationFrame(frame);
      color = getComputedStyle(canvas).color;
      frame = requestAnimationFrame(draw);
    };
    const rebuild = () => {
      build();
      restart();
    };
    const resize = new ResizeObserver(rebuild);
    const watch = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible) restart();
    });
    const theme = new MutationObserver(restart);
    resize.observe(canvas);
    watch.observe(canvas);
    theme.observe(document.documentElement, { attributeFilter: ["class"] });
    document.fonts.ready.then(rebuild);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      theme.disconnect();
    };
  }, [x, y, rx, ry]);

  return <canvas ref={ref} aria-hidden="true" className={cn("text-[var(--flow)] print:hidden", className)} />;
}
