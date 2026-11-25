import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { motion, useMotionValueEvent, type MotionValue } from 'framer-motion';
import { SYMBOL_LIGHT } from '@/brand/logos';
import { beat } from '@/lib/motion';
import { BOX_CENTRE, GRID_STEP, TILE1, WIN, beatIndex, easeOut, pop, pulse, px, py, rise, warm } from './timeline';

interface SymbolStageProps {
  /** Pinned progress 0 → 1 (a constant 1 under reduced motion). */
  progress: MotionValue<number>;
  /** The pinned scroll container: the spark settles when it leaves the viewport. */
  pinRef: RefObject<HTMLDivElement>;
  reduce: boolean;
  /** Called only when the current beat (0, 1, 2) changes. */
  onBeat: (i: number) => void;
}

const CAPTIONS = ['إجراءات موثّقة', 'بيانات في مكان واحد', 'صلاحيات وحوكمة'];
const CAPTION_X = [px(29.49), px(50), px(70.51)];
/** The teal rule spans the tile band: from the top edge of tiles 1 & 3 to the bottom of tile 2. */
const RULE_TOP = py(50 - 16.97);
const RULE_H = py(70.51 + 16.97) - RULE_TOP;
const GRID_BASE = 0.06;
const GRID_PEAK = 0.14;

/**
 * The stage of Chapter 2: the approved live symbol, assembled by scroll.
 * The tiles pop in, a caption lands beside each, a teal rule draws at the symbol's start edge, the spark
 * rises and warms, the construction grid pulses, and at the end the spark ignites (approved Ignite motion).
 * Everything is driven from the progress MotionValue straight into the DOM: no React render per frame.
 * Decorative: the copy column carries the real text.
 */
export const SymbolStage = ({ progress, pinRef, reduce, onBeat }: SymbolStageProps) => {
  const stage = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const grid = useRef<SVGSVGElement>(null);
  const gridPath = useRef<SVGPathElement>(null);
  const rule = useRef<HTMLSpanElement>(null);
  const caps = [useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null)];
  const [adapted, setAdapted] = useState(reduce);
  const state = useRef({ beat: -1, adapted: reduce, lit: false, visible: true });

  /** Apply one frame of the timeline. */
  const apply = (p: number) => {
    const svg = holder.current?.querySelector<SVGSVGElement>('svg.wq');
    if (!svg) return;
    const s = state.current;

    // Beat 1: the three Navy tiles pop in on the grid, then a caption lands beside each.
    WIN.tiles.forEach(([a, b], i) => {
      const g = svg.querySelector<SVGGElement>(`.wq-t${i + 1}`);
      const { s: scale, o } = pop(beat(p, a, b));
      if (g) {
        g.style.transform = `scale(${scale})`;
        g.style.opacity = String(o);
      }
      const cap = caps[i].current;
      const c = easeOut(beat(p, WIN.captions[i][0], WIN.captions[i][1]));
      if (cap) {
        cap.style.opacity = String(c);
        cap.style.transform = `translateY(${(1 - c) * 8}px)`;
      }
    });

    // Beat 2: the teal rule draws beside the symbol; caption 2 swaps to the institution's own term.
    if (rule.current) rule.current.style.transform = `scaleY(${easeOut(beat(p, WIN.rule[0], WIN.rule[1]))})`;
    const adaptedNow = p >= WIN.adaptAt;
    if (adaptedNow !== s.adapted) {
      s.adapted = adaptedNow;
      setAdapted(adaptedNow);
    }

    // Beat 3: the spark rises from the grid slot and warms from Navy to Amber (approved wq-rise / wq-warm).
    const spark = svg.querySelector<SVGGElement>('.wq-s');
    const fill = svg.querySelector<SVGPathElement>('.wq-sf');
    const { y, s: ss } = rise(beat(p, WIN.rise[0], WIN.rise[1]));
    if (spark) spark.style.transform = `translateY(${y}px) scale(${ss})`;
    if (fill) fill.style.fill = warm(beat(p, WIN.warm[0], WIN.warm[1]));

    // The construction grid brightens briefly as the spark warms, then settles back (the hero's pulse, scrubbed).
    if (gridPath.current) gridPath.current.style.opacity = String(GRID_BASE + (GRID_PEAK - GRID_BASE) * easeOut(pulse(p)));

    // The copy column follows the beats (a render only when the index changes).
    const bi = beatIndex(p);
    if (bi !== s.beat) {
      s.beat = bi;
      onBeat(bi);
    }

    // Ignite once at the end; settle when scrolling back or when the scene leaves the viewport. Never under reduced motion.
    const kit = window.WaqqadSymbol;
    if (reduce || !kit) return;
    if (p >= WIN.igniteAt && s.visible && !s.lit) {
      kit.ignite(svg);
      s.lit = true;
    } else if (p < WIN.settleBelow && s.lit) {
      kit.settle(svg);
      s.lit = false;
    }
  };

  /** The 45° construction grid: hairlines through the gaps between the tiles, computed from the symbol's own geometry. */
  const buildGrid = () => {
    const svg = holder.current?.querySelector<SVGSVGElement>('svg.wq');
    const g = grid.current;
    const path = gridPath.current;
    if (!svg || !g || !path) return;
    const gr = g.getBoundingClientRect();
    const m = svg.getScreenCTM();
    if (!m || !gr.width || !gr.height) return;
    const step = GRID_STEP * m.a;
    const t1 = new DOMPoint(TILE1[0], TILE1[1]).matrixTransform(m);
    const c = new DOMPoint(BOX_CENTRE[0], BOX_CENTRE[1]).matrixTransform(m);
    const W = gr.width;
    const H = gr.height;
    const cx = t1.x - gr.left;
    const cy = t1.y - gr.top;
    g.setAttribute('viewBox', `0 0 ${W} ${H}`);
    g.style.setProperty('--ch-f-cx', `${((c.x - gr.left) / W) * 100}%`);
    g.style.setProperty('--ch-f-cy', `${((c.y - gr.top) / H) * 100}%`);
    const a0 = cx - cy + step / 2;
    const b0 = cx + cy + step / 2;
    const n = Math.ceil(((W + H) * 1.2) / step) + 1;
    let d = '';
    for (let i = -n; i <= n; i++) {
      const a = a0 + i * step;
      const b = b0 + i * step;
      d += `M0 ${-a}L${W} ${W - a}M0 ${b}L${W} ${b - W}`;
    }
    path.setAttribute('d', d);
  };

  // Before first paint: the grid, and the frame for the current progress (tiles at scale 0 / spark navy, or the final frame).
  useLayoutEffect(() => {
    buildGrid();
    apply(progress.get());
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => buildGrid()) : null;
    if (ro && stage.current) ro.observe(stage.current);

    // Settle the spark whenever the scene leaves the viewport; re-ignite if it comes back lit.
    const svg = holder.current?.querySelector<SVGSVGElement>('svg.wq');
    const s = state.current;
    const io =
      typeof IntersectionObserver !== 'undefined' && pinRef.current
        ? new IntersectionObserver(([e]) => {
            s.visible = e.isIntersecting;
            if (!e.isIntersecting && s.lit && svg) {
              window.WaqqadSymbol?.settle(svg);
              s.lit = false;
            } else if (e.isIntersecting && !reduce) apply(progress.get());
          }, { threshold: 0 })
        : null;
    if (io && pinRef.current) io.observe(pinRef.current);

    return () => {
      ro?.disconnect();
      io?.disconnect();
      if (s.lit && svg) {
        window.WaqqadSymbol?.settle(svg);
        s.lit = false;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  useMotionValueEvent(progress, 'change', apply);

  return (
    <div ref={stage} className="ch-foundation-stage" aria-hidden="true">
      <svg ref={grid} className="ch-foundation-grid" preserveAspectRatio="none" focusable="false">
        <path ref={gridPath} fill="none" stroke="currentColor" strokeWidth="1" style={{ opacity: GRID_BASE }} />
      </svg>
      <div ref={holder} className="ch-foundation-holder">
        {/* The approved live symbol, untouched: the kit's classes (.wq-t1/2/3, .wq-s, .wq-sf) are what the timeline drives. */}
        <div className="ch-foundation-symbol" dangerouslySetInnerHTML={{ __html: SYMBOL_LIGHT }} />
        <span ref={rule} className="ch-foundation-rule" style={{ top: `${RULE_TOP}%`, height: `${RULE_H}%` }} />
        {CAPTIONS.map((text, i) => (
          <span key={text} ref={caps[i]} className={`ch-foundation-cap ch-foundation-cap--${i + 1}`} style={{ left: `${CAPTION_X[i]}%` }}>
            {i === 1 ? (
              <motion.span
                key={adapted ? 'adapted' : 'base'}
                className="ch-foundation-cap-inner"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                {adapted ? (
                  <>
                    نموذج تسجيل المستفيدين
                    <span className="ch-foundation-chip">مُكيّف</span>
                  </>
                ) : (
                  text
                )}
              </motion.span>
            ) : (
              text
            )}
          </span>
        ))}
      </div>
    </div>
  );
};
