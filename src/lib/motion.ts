import { useReducedMotion } from 'framer-motion';

/** The brand's UI easing (ease-out, "ease-wq-out" in Tailwind). */
export const EASE_WQ: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Clamp to 0..1. */
export const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);

/** Maps `v` from [a,b] to [0,1], clamped. Handy for chapter beats inside a scrubbed scene. */
export const beat = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));

/** True when the visitor prefers reduced motion: every scene then shows its final, complete frame. */
export const useReduced = () => !!useReducedMotion();
