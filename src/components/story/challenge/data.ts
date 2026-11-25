// Chapter 1 · التحدي — scene data and timing. Everything here is deterministic (no Math.random):
// the same scroll position always yields the same frame, forwards and backwards.
import type { WqIconName } from '@/components/brand/WqIcon';
import { clamp01 } from '@/lib/motion';

export const COPY = {
  eyebrow: 'الواقع اليوم',
  title: 'العمل يسير… لكن بجهد أكبر مما ينبغي',
  beats: [
    'طلبات تصل عبر واتساب، وجداول في إكسل، وملفات تنتقل بين الأجهزة.',
    'وقبل كل اجتماع مجلس، يُجمع التقرير يدويًا من أكثر من مصدر.',
    'ليست مشكلة اجتهاد، بل غياب بنية تجمع العمل في مكان واحد.',
  ],
  close: 'هنا تبدأ وقّاد.',
  report: 'تقرير مجلس الإدارة',
  chip: 'يُجمع يدويًا',
} as const;

/** Progress windows (0 → 1 while the scene is pinned). */
export const WIN = {
  /** Copy beats: 1 → [0, .33), 2 → [.33, .62), 3 → [.62, 1]. */
  beat2: 0.33,
  beat3: 0.62,
  /** Beat 1: chaos, idle drift fades out across [.26, .4]. */
  driftOut: [0.26, 0.4],
  /** Beat 2: artefacts move 15 % toward the centre and half-straighten. */
  assemble: [0.3, 0.6],
  /** The report card scales in, holds, then fades as beat 3 starts. */
  reportIn: [0.3, 0.42],
  reportOut: [0.63, 0.71],
  /** Connector i draws over [drawStart + i·drawStagger, + drawSpan]. */
  drawStart: 0.33,
  drawStagger: 0.01,
  drawSpan: 0.2,
  linksOut: [0.59, 0.65],
  /** Artefact i snaps onto the lattice over [snapStart + i·snapStagger, + snapSpan] (all done by .92). */
  snapStart: 0.6,
  snapStagger: 0.012,
  snapSpan: 0.22,
  grid: [0.66, 0.92],
  surface: [0.6, 0.92],
  close: [0.9, 1],
} as const;

export const beatIndex = (p: number) => (p < WIN.beat2 ? 0 : p < WIN.beat3 ? 1 : 2);
export const snapWindow = (i: number): [number, number] => {
  const a = WIN.snapStart + i * WIN.snapStagger;
  return [a, a + WIN.snapSpan];
};
export const drawWindow = (i: number): [number, number] => {
  const a = WIN.drawStart + i * WIN.drawStagger;
  return [a, a + WIN.drawSpan];
};

/** Geometry at k = 1 (px). The stage scales everything by k = clamp(stageSize / 620, .52, 1). */
export const CARD_W = 150;
export const CARD_H = 92;
export const DIAMOND = 56;
/** Distance between neighbouring diamond centres along the 45° axes. */
export const CELL = 84;
/** Hairline spacing of the construction grid (perpendicular distance between lines). */
export const HAIRLINE = CELL / 2;
/** Screen-space step of the lattice: neighbouring intersections differ by (±ROW, ±ROW). */
export const ROW = CELL / Math.SQRT2;
export const REPORT_W = 220;
export const REPORT_H = 130;
export const STAGE_REF = 620;
export const kFor = (size: number) => Math.min(1, Math.max(0.52, size / STAGE_REF));
/** Phones and small stages show six artefacts instead of eight. */
export const COMPACT_BELOW = 440;

export interface ArtefactDef {
  icon: WqIconName;
  label: string;
  /** Latin part of the label (set in IBM Plex Sans). */
  latin?: string;
  /** Content bars, as % widths. */
  bars: number[];
}

export const ARTEFACTS: ArtefactDef[] = [
  { icon: 'chat', label: 'واتساب', bars: [72, 46] },
  { icon: 'chart-bar', label: 'جدول إكسل', bars: [58, 82] },
  { icon: 'document', label: 'نموذج ورقي', bars: [70, 40] },
  { icon: 'mail', label: 'بريد إلكتروني', bars: [64, 52] },
  { icon: 'clipboard-check', label: 'ملاحظة', bars: [56] },
  { icon: 'receipt', label: 'تقرير', latin: 'PDF', bars: [76, 44] },
  { icon: 'phone', label: 'مكالمة', bars: [50] },
  { icon: 'folder', label: 'ملف مشترك', bars: [66, 58] },
];

export interface Placement {
  /** Index into ARTEFACTS. */
  a: number;
  /** Scattered position, as a fraction of the stage size, relative to the stage centre. */
  x: number;
  y: number;
  /** Scattered rotation (deg) and scale. */
  rot: number;
  scale: number;
  /** Lattice target, in ROW units relative to the lattice centre (gx and gy share parity). */
  gx: number;
  gy: number;
}

/**
 * Eight artefacts (lg+). Scatter keeps a clear band around the centre so the report card can
 * scale in between them; the targets form a 1-2-3-2 lattice (a single tile on top, like the symbol).
 */
export const LAYOUT_WIDE: Placement[] = [
  { a: 1, x: 0.04, y: -0.23, rot: 7, scale: 0.96, gx: 0, gy: -2 },
  { a: 0, x: -0.31, y: -0.3, rot: -12, scale: 1, gx: -1, gy: -1 },
  { a: 2, x: 0.26, y: -0.34, rot: -5, scale: 1.04, gx: 1, gy: -1 },
  { a: 4, x: -0.37, y: 0, rot: 5, scale: 0.96, gx: -2, gy: 0 },
  { a: 6, x: -0.03, y: 0.25, rot: 8, scale: 0.92, gx: 0, gy: 0 },
  { a: 3, x: 0.37, y: 0.02, rot: 11, scale: 0.92, gx: 2, gy: 0 },
  { a: 5, x: -0.25, y: 0.34, rot: -14, scale: 1, gx: -1, gy: 1 },
  { a: 7, x: 0.31, y: 0.31, rot: -8, scale: 1, gx: 1, gy: 1 },
];
/** Vertical offset (ROW units) that centres the wide lattice's bounding box on the stage. */
export const WIDE_SHIFT = 0.5;

/** Six artefacts (phones): two bands above and below the report; targets form a 1-2-3 triangle. */
export const LAYOUT_COMPACT: Placement[] = [
  { a: 1, x: 0.02, y: -0.33, rot: 7, scale: 0.95, gx: 0, gy: -2 },
  { a: 0, x: -0.3, y: -0.36, rot: -12, scale: 1, gx: -1, gy: -1 },
  { a: 2, x: 0.31, y: -0.37, rot: -5, scale: 1, gx: 1, gy: -1 },
  { a: 3, x: -0.31, y: 0.34, rot: 10, scale: 0.92, gx: -2, gy: 0 },
  { a: 5, x: 0.0, y: 0.38, rot: -13, scale: 1, gx: 0, gy: 0 },
  { a: 6, x: 0.3, y: 0.32, rot: 8, scale: 0.92, gx: 2, gy: 0 },
];
export const COMPACT_SHIFT = 1;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const easeInOut = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export interface Line {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * The 45° construction grid for a square stage of size S: two families of hairlines spaced
 * HAIRLINE·k apart, aligned so that lines pass through every lattice intersection (cx, cy).
 */
export function gridLines(S: number, cx: number, cy: number, k: number): Line[] {
  const step = ROW * k; // |Δ(x − y)| and |Δ(x + y)| between neighbouring lines
  const out: Line[] = [];
  const n = Math.ceil(S / step) + 1;
  for (let m = -n; m <= n; m++) {
    // family A: x − y = c  (rising to the right in screen space)
    const c = cx - cy + m * step;
    const ax0 = Math.max(0, c);
    const ax1 = Math.min(S, S + c);
    if (ax1 > ax0) out.push({ x1: ax0, y1: ax0 - c, x2: ax1, y2: ax1 - c });
    // family B: x + y = d
    const d = cx + cy + m * step;
    const bx0 = Math.max(0, d - S);
    const bx1 = Math.min(S, d);
    if (bx1 > bx0) out.push({ x1: bx0, y1: d - bx0, x2: bx1, y2: d - bx1 });
  }
  return out;
}
