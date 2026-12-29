import styles from "./LampKeys.module.css";

const keys = [
  ["L", "Linux"],
  ["A", "Apache"],
  ["M", "MySQL"],
  ["P", "PHP"],
];

const SIZE = 156;
const GAP = 20;
const ROUND = 28;
const DEPTH = 54;

/** Outline of a rounded square lying flat, seen from above at an angle. */
function tile(dy: number) {
  const at = (u: number, v: number) => `${((u - v) * 0.866).toFixed(2)} ${((u + v) * 0.5 + dy).toFixed(2)}`;
  const s = SIZE;
  const r = ROUND;
  const arc = `A${(r * 1.2247).toFixed(2)} ${(r * 0.7071).toFixed(2)} 0 0 1 `;
  return `M${at(r, 0)}L${at(s - r, 0)}${arc}${at(s, r)}L${at(s, s - r)}${arc}${at(s - r, s)}L${at(r, s)}${arc}${at(0, s - r)}L${at(0, r)}${arc}${at(r, 0)}Z`;
}

const half = (SIZE - 2 * ROUND) * 0.866 + ROUND * 1.2247;

/** Four keys that spell LAMP. They press one after another, like the steps of a deployment. */
export function LampKeys() {
  return (
    <svg viewBox="0 0 800 533" className={styles.keys} aria-hidden="true">
      <defs>
        <linearGradient id="key-side" gradientUnits="userSpaceOnUse" x1={-half} x2={half}>
          <stop offset="0.5" className={styles.left} />
          <stop offset="0.5" className={styles.right} />
        </linearGradient>
      </defs>
      {keys.map(([letter, name], i) => (
        <g key={letter} transform={`translate(${171 + i * (SIZE + GAP) * 0.866} ${32 + i * (SIZE + GAP) * 0.5})`}>
          <path d={tile(DEPTH + 10)} className={styles.shadow} />
          <g className={styles.key} style={{ animationDelay: `${i * 0.7}s` }}>
            <path d={`${tile(DEPTH)}M${-half} ${SIZE / 2}H${half}V${SIZE / 2 + DEPTH}H${-half}Z`} fill="url(#key-side)" />
            <path d={tile(0)} className={styles.top} style={{ animationDelay: `${i * 0.7}s` }} />
            <g transform="matrix(.866 .5 -.866 .5 0 0)" className={styles.legend}>
              <text x={22} y={96} fontSize={92}>{letter}</text>
              <text x={24} y={134} fontSize={25}>{name}</text>
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
