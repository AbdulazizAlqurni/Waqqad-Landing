// Chapter 2 · foundation: the scrubbed timeline of the symbol's entrance.
// Every curve here is the approved motion kit (src/brand/waqqad-symbol-motion.css) re-expressed as a
// function of scroll progress, so the symbol assembles with the same geometry and order as the entrance.
import { clamp01 } from '@/lib/motion';

/** Beat windows on the pinned progress (0 → 1). */
export const WIN = {
  /** Tile pops, in the approved order (tile 1, 2, 3). */
  tiles: [
    [0.06, 0.16],
    [0.12, 0.22],
    [0.18, 0.28],
  ] as const,
  /** A caption lands just after its tile. */
  captions: [
    [0.14, 0.22],
    [0.2, 0.28],
    [0.26, 0.34],
  ] as const,
  /** Beat 2: the teal rule draws beside the symbol; the second caption swaps to the institution's own term. */
  rule: [0.38, 0.58] as const,
  adaptAt: 0.5,
  /** Beat 3: the spark rises (wq-rise), warms (wq-warm), the grid pulses, then the spark ignites. */
  rise: [0.64, 0.82] as const,
  warm: [0.7, 0.86] as const,
  pulse: [0.8, 0.85, 0.9] as const,
  igniteAt: 0.9,
  settleBelow: 0.86,
  /** Where beat 2 and beat 3 take over the copy column. */
  beats: [0.36, 0.64] as const,
};

export const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const easeInOut = (t: number) => {
  const u = clamp01(t);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
};

/** The approved wq-pop, scrubbed: scale 0 → 1.06 (at 70 %) → 1; opacity in over the first third. */
export const pop = (t: number) => {
  if (t <= 0) return { s: 0, o: 0 };
  if (t >= 1) return { s: 1, o: 1 };
  if (t < 0.7) return { s: 1.06 * easeOut(t / 0.7), o: clamp01(t / 0.35) };
  return { s: 1.06 - 0.06 * easeInOut((t - 0.7) / 0.3), o: 1 };
};

/** The approved wq-rise, scrubbed: the spark scales in at the grid slot (+14.14 units), lifts past its mark (−3) and settles at 0. */
export const rise = (t: number) => {
  if (t <= 0) return { y: 14.14, s: 0 };
  if (t >= 1) return { y: 0, s: 1 };
  if (t < 0.35) return { y: 14.14, s: easeOut(t / 0.35) };
  if (t < 0.72) return { y: 14.14 - 17.14 * easeOut((t - 0.35) / 0.37), s: 1 };
  return { y: -3 + 3 * easeInOut((t - 0.72) / 0.28), s: 1 };
};

const NAVY = [11, 31, 58];
const AMBER = [242, 169, 59];
/** The approved wq-warm, scrubbed: the spark's fill from Navy #0B1F3A to Amber #F2A93B. */
export const warm = (t: number) => {
  const u = easeInOut(t);
  const c = NAVY.map((n, i) => Math.round(n + (AMBER[i] - n) * u));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
};

/** A short triangular pulse (0 → 1 → 0) across WIN.pulse: the hero's grid pulse, scrubbed. */
export const pulse = (p: number) => {
  const [a, m, b] = WIN.pulse;
  if (p <= a || p >= b) return 0;
  return p < m ? (p - a) / (m - a) : 1 - (p - m) / (b - m);
};

/** Which beat line is current in the copy column. */
export const beatIndex = (p: number) => (p < WIN.beats[0] ? 0 : p < WIN.beats[1] ? 1 : 2);

/* ---- the approved symbol's geometry (src/brand/logos.ts SYMBOL_LIGHT), in its own units ---- */
export const VIEWBOX = { x: 11.43, y: -2.71, w: 77.13, h: 91.27 };
export const TILE1 = [29.49, 50] as const;
export const GRID_STEP = 41.02;
/** Centre of the symbol's box (for the grid's radial fade). */
export const BOX_CENTRE = [VIEWBOX.x + VIEWBOX.w / 2, VIEWBOX.y + VIEWBOX.h / 2] as const;
/** Width of the amber diamond: the symbol's clear space, as a fraction of the symbol's rendered width. */
export const CLEAR_RATIO = 32.54 / VIEWBOX.w;
/** Percent of the symbol box for a user-unit x / y. */
export const px = (x: number) => ((x - VIEWBOX.x) / VIEWBOX.w) * 100;
export const py = (y: number) => ((y - VIEWBOX.y) / VIEWBOX.h) * 100;
