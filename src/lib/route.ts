import type { Box } from "@/content/systems";

type Point = [number, number];

const ANCHOR = /^(\w+)\.([trbl])([+-]\d+)?$/;

/** Turns an edge description from systems.ts into corner points. */
export function toPoints(edge: string[], boxes: Record<string, Box>): Point[] {
  const points: Point[] = [];
  for (const token of edge) {
    const anchor = ANCHOR.exec(token);
    if (anchor) {
      const [x, y, w, h] = boxes[anchor[1]];
      const shift = Number(anchor[3] ?? 0);
      const at: Record<string, Point> = {
        t: [x + w / 2 + shift, y],
        b: [x + w / 2 + shift, y + h],
        l: [x, y + h / 2 + shift],
        r: [x + w, y + h / 2 + shift],
      };
      points.push(at[anchor[2]]);
    } else {
      const [px, py] = points[points.length - 1];
      const value = Number(token.slice(1));
      points.push(token[0] === "x" ? [value, py] : [px, value]);
    }
  }
  return points;
}

/** An SVG path through the points, with rounded corners. */
export function toPath(points: Point[], radius = 12): string {
  let d = `M${points[0].join(" ")}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    const [cx, cy] = points[i + 1];
    const before = Math.hypot(bx - ax, by - ay);
    const after = Math.hypot(cx - bx, cy - by);
    if (!before || !after) continue;
    const r = Math.min(radius, before / 2, after / 2);
    d += `L${bx - ((bx - ax) / before) * r} ${by - ((by - ay) / before) * r}`;
    d += `Q${bx} ${by} ${bx + ((cx - bx) / after) * r} ${by + ((cy - by) / after) * r}`;
  }
  return `${d}L${points[points.length - 1].join(" ")}`;
}

/** Where the arrowhead sits, and which way it points. */
export function toArrow(points: Point[]): string {
  const [ax, ay] = points[points.length - 2];
  const [bx, by] = points[points.length - 1];
  return `translate(${bx} ${by}) rotate(${(Math.atan2(by - ay, bx - ax) * 180) / Math.PI})`;
}
