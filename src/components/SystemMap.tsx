"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  FiActivity, FiAlertTriangle, FiBook, FiCheckCircle, FiClock, FiCode, FiCompass, FiCpu, FiCreditCard, FiDatabase,
  FiDollarSign, FiEdit3, FiFileText, FiFlag, FiGitBranch, FiKey, FiLayers, FiList, FiLock, FiMessageSquare, FiMic, FiRepeat,
  FiSearch, FiSend, FiServer, FiShield, FiTarget, FiTool, FiUser, FiUsers,
} from "react-icons/fi";
import { systems, type Box, type IconName, type System, type SystemName } from "@/content/systems";
import { useCalm } from "@/lib/calm";
import { toArrow, toPath, toPoints } from "@/lib/route";
import { cn } from "@/lib/utils";
import styles from "./SystemMap.module.css";

const icons: Record<IconName, IconType> = {
  mic: FiMic, chat: FiMessageSquare, server: FiServer, shield: FiShield, key: FiKey, book: FiBook, cpu: FiCpu,
  answer: FiCheckCircle, test: FiActivity, list: FiList, repeat: FiRepeat, target: FiTarget, layers: FiLayers,
  user: FiUser, users: FiUsers, form: FiFileText, card: FiCreditCard, edit: FiEdit3, history: FiClock, table: FiDatabase,
  tool: FiTool, lock: FiLock, log: FiFileText, flag: FiFlag, money: FiDollarSign, alert: FiAlertTriangle,
  compass: FiCompass, code: FiCode, search: FiSearch, check: FiGitBranch, send: FiSend,
};

const HOLD = 4200;

type Variant = "wide" | "tall";
type State = "on" | "seen" | undefined;

function Drawing({ system, variant, live, node, edge }: {
  system: System;
  variant: Variant;
  live: boolean;
  node: (id: string) => State;
  edge: (id: string) => State;
}) {
  const W = variant === "wide" ? 1280 : 360;
  const H = system.height[variant];
  const boxes: Record<string, Box> = {};
  for (const box of [...system.groups, ...system.nodes]) boxes[box.id] = box[variant];
  const place = ([x, y, w, h]: Box): CSSProperties => ({
    left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%`,
  });

  return (
    <div className={cn(styles.sheet, styles[variant])} style={{ aspectRatio: `${W} / ${H}` }}>
      {system.groups.filter((group) => group.label).map((group) => (
        <div key={group.id} className={styles.group} style={place(group[variant])}>
          <span style={variant === "wide" && group.indent ? { left: `${(group.indent / group.wide[2]) * 100}%` } : undefined}>
            {group.mine && <i className={styles.mine} />}
            {group.label}
            {group.sub && <small>{group.sub}</small>}
          </span>
        </div>
      ))}
      {variant === "wide" && system.nodes.map((item) => (
        <div key={item.id} className={styles.footprint} style={place(item.wide)} aria-hidden="true" />
      ))}
      <svg className={styles.wires} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {system.edges.map((item) => {
          const route = item[variant];
          if (!route) return null;
          const points = toPoints(route, boxes);
          const d = toPath(points);
          const on = edge(item.id) ? "" : undefined;
          return (
            <g key={item.id}>
              <path className={styles.wire} d={d} data-on={on} />
              {live && edge(item.id) === "on" && <path className={styles.pulse} d={d} />}
              <path className={styles.arrow} d="M-9 -6L-1 0L-9 6" transform={toArrow(points)} data-on={on} />
            </g>
          );
        })}
      </svg>
      {system.nodes.map((item) => {
        const Icon = item.icon && icons[item.icon];
        return (
          <div key={item.id} className={cn(styles.node, item.look && styles.chip, item.look === "faint" && styles.faint)} style={place(item[variant])} data-state={node(item.id)}>
            {Icon && <Icon aria-hidden />}
            {item.mine && <i className={styles.mine} />}
            {item.title && (
              <span><b>{item.title}</b>{item.note && <small>{item.note}</small>}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** A full-width drawing of one system. It plays through each flow, or the reader can step through it. */
export function SystemMap({ system: key, name }: { system: SystemName; name: string }) {
  const system: System = systems[key];
  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [flow, setFlow] = useState(0);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  const calm = useCalm();
  // Plays by itself until the reader chooses otherwise, but never for people who prefer less motion.
  const [choice, setChoice] = useState<boolean>();
  const playing = choice ?? !calm;
  const steps = system.flows[flow].steps;
  const running = visible && playing;

  const node = (id: string): State =>
    steps[step].nodes.includes(id) ? "on" : steps.slice(0, step).some((s) => s.nodes.includes(id)) ? "seen" : undefined;
  const edge = (id: string): State =>
    steps[step].edges?.includes(id) ? "on" : steps.slice(0, step).some((s) => s.edges?.includes(id)) ? "seen" : undefined;

  // Play only while the drawing crosses the middle of the screen, whatever the screen's size.
  useEffect(() => {
    if (!root.current) return;
    const watch = new IntersectionObserver((entries) => setVisible(entries[entries.length - 1].isIntersecting), { rootMargin: "-40% 0px" });
    watch.observe(root.current);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      if (step < steps.length - 1) return setStep(step + 1);
      setFlow((flow + 1) % system.flows.length);
      setStep(0);
    }, HOLD);
    return () => clearTimeout(timer);
  }, [running, step, steps.length, flow, system.flows.length]);

  // The drawing starts lying back in space and turns to face the reader as they scroll to it.
  useEffect(() => {
    const element = scene.current;
    const sheet = element?.querySelector<HTMLElement>(`.${styles.wide}`);
    if (!element || !sheet || calm) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = element.getBoundingClientRect().top / window.innerHeight;
      const t = Math.min(1, Math.max(0, (top - 0.3) / 0.6));
      sheet.style.setProperty("--t", (t * t * (3 - 2 * t)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      sheet.style.removeProperty("--t");
    };
  }, [calm]);

  const choose = (nextFlow: number, nextStep: number) => {
    setFlow(nextFlow);
    setStep(nextStep);
    setChoice(false);
  };

  return (
    <div ref={root} className={styles.root} role="group" aria-label={`How ${name} works`}>
      <div className={styles.layout}>
        <div className={styles.flows}>
          {system.flows.map((item, i) => (
            <button key={item.name} type="button" aria-pressed={i === flow} onClick={() => choose(i, 0)}>{item.name}</button>
          ))}
        </div>
        <p className={styles.key}><i className={styles.mine} /> My work</p>
        <div className={styles.stage}>
          <div ref={scene} className={styles.scene}>
            <Drawing system={system} variant="wide" live={visible} node={node} edge={edge} />
            <Drawing system={system} variant="tall" live={visible} node={node} edge={edge} />
          </div>
          <div className={styles.caption}>
            <div className={styles.steps}>
              {steps.map((item, i) => (
                <button key={item.title} type="button" aria-label={`Step ${i + 1}: ${item.title}`} aria-current={i === step ? "step" : undefined} data-state={i === step ? "on" : i < step ? "seen" : undefined} data-timed={running ? "" : undefined} style={{ "--hold": `${HOLD}ms` } as CSSProperties} onClick={() => choose(flow, i)}>
                  <i />
                </button>
              ))}
              <button type="button" className={styles.play} aria-label={playing ? "Pause the walkthrough" : "Play the walkthrough"} onClick={() => setChoice(!playing)}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d={playing ? "M3 2h3.500v12H3zM9.500 2H13v12H9.500z" : "M4 2l10 6-10 6z"} /></svg>
              </button>
            </div>
            <div className={styles.words}>
              <p className="heading">{steps[step].title}</p>
              <p>{steps[step].text}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
