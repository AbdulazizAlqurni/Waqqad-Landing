import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { motion, useAnimationFrame, useInView, useMotionValue, useTransform, type MotionValue } from 'framer-motion';
import { WqIcon } from '@/components/brand/WqIcon';
import { useReduced } from '@/lib/motion';
import { Artefact } from './Artefact';
import {
  COMPACT_BELOW, COMPACT_SHIFT, COPY, LAYOUT_COMPACT, LAYOUT_WIDE, ROW, WIDE_SHIFT, WIN, gridLines, kFor,
} from './data';

interface StageProps {
  progress: MotionValue<number>;
  /** The pinned container, used to run the idle drift only while the chapter is on screen. */
  pinnedRef: RefObject<HTMLDivElement>;
}

/**
 * The decorative stage (wrap it in aria-hidden): a square, measured once per resize, in which the
 * faint 45° construction grid, the report card, the Teal connectors and the artefact cards are all
 * driven by `progress` through MotionValues. Internally LTR: geometry only, no reading order.
 */
export const ChallengeStage = ({ progress, pinnedRef }: StageProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [S, setS] = useState(0);
  const reduce = useReduced();
  const inView = useInView(pinnedRef);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setS(Math.round(el.getBoundingClientRect().width));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Idle clock for the gentle drift in beat 1. It stops ticking once the scene is assembling,
  // when the chapter is off screen, and always under reduced motion.
  const clock = useMotionValue(0);
  useAnimationFrame((time) => {
    if (reduce || !inView || progress.get() > WIN.driftOut[1]) return;
    clock.set(time / 1000);
  });

  const compact = S > 0 && S < COMPACT_BELOW;
  const k = kFor(S || 1);
  const layout = compact ? LAYOUT_COMPACT : LAYOUT_WIDE;
  const cx = S / 2;
  const cy = S / 2 + (compact ? COMPACT_SHIFT : WIDE_SHIFT) * ROW * k;
  const lines = useMemo(() => (S > 0 ? gridLines(S, cx, cy, k) : []), [S, cx, cy, k]);

  const gridOpacity = useTransform(progress, [WIN.grid[0], WIN.grid[1]], [0, 0.07]);
  const reportScale = useTransform(progress, [WIN.reportIn[0], WIN.reportIn[1], WIN.reportOut[0], WIN.reportOut[1]], [0.86, 1, 1, 0.94]);
  const reportOpacity = useTransform(progress, [WIN.reportIn[0], WIN.reportIn[1], WIN.reportOut[0], WIN.reportOut[1]], [0, 1, 1, 0]);

  return (
    <div ref={ref} className="ch-challenge-stage" dir="ltr" style={{ '--k': k } as CSSProperties}>
      {S > 0 && (
        <>
          <svg className="ch-challenge-grid" viewBox={`0 0 ${S} ${S}`} focusable="false">
            <motion.g style={{ opacity: gridOpacity }}>
              {lines.map((l, i) => (
                <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
              ))}
            </motion.g>
          </svg>

          <motion.div className="ch-challenge-report" dir="rtl" style={{ scale: reportScale, opacity: reportOpacity }}>
            <div className="ch-challenge-report-head">
              <WqIcon name="document" size={18} />
              <span>{COPY.report}</span>
            </div>
            <div className="ch-challenge-lines">
              <i style={{ width: '88%' }} />
              <i style={{ width: '72%' }} />
              <i style={{ width: '80%' }} />
            </div>
            <span className="ch-challenge-chip">{COPY.chip}</span>
          </motion.div>

          {layout.map((p, i) => (
            <Artefact key={`${compact ? 'c' : 'w'}-${i}`} progress={progress} clock={clock} p={p} i={i} S={S} k={k} cy={cy} />
          ))}
        </>
      )}
    </div>
  );
};
