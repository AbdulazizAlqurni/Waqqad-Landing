import { motion, useTransform, type MotionValue } from 'framer-motion';
import { WqIcon } from '@/components/brand/WqIcon';
import { beat } from '@/lib/motion';
import {
  ARTEFACTS, CARD_H, CARD_W, DIAMOND, ROW, WIN,
  drawWindow, easeInOut, easeOut, lerp, snapWindow, type Placement,
} from './data';

const SHADOW_ON = '0 1px 2px rgba(11,31,58,0.06), 0 8px 24px rgba(11,31,58,0.06)';
const SHADOW_OFF = '0 1px 2px rgba(11,31,58,0), 0 8px 24px rgba(11,31,58,0)';
const WHITE = '#FFFFFF';
const NAVY = '#0B1F3A';
const NAVY_100 = '#E3E8EF';

interface ArtefactProps {
  progress: MotionValue<number>;
  /** Idle clock (seconds); only ticks during beat 1 while the chapter is on screen. */
  clock: MotionValue<number>;
  p: Placement;
  i: number;
  /** Stage size (px), scale factor and lattice centre y (px). */
  S: number;
  k: number;
  cy: number;
}

/**
 * One work artefact: a white card that drifts in the chaos, leans toward the report while a Teal
 * connector draws from it, then rotates to 45°, shrinks to a Navy diamond and slides onto its lattice
 * intersection. Outer element: translate + rotate. Inner face: scale (in the rotated frame) + paint.
 */
export const Artefact = ({ progress, clock, p, i, S, k, cy }: ArtefactProps) => {
  const def = ARTEFACTS[p.a];
  const [s0, s1] = snapWindow(i);
  const [d0, d1] = drawWindow(i);
  const [a0, a1] = WIN.assemble;
  const [f0, f1] = WIN.driftOut;
  // Lattice target relative to the stage centre.
  const tx = p.gx * ROW * k;
  const ty = cy - S / 2 + p.gy * ROW * k;
  // Deterministic idle drift per card (≤ 3 px), fading out as beat 2 begins.
  const w = 0.55 + 0.07 * i;
  const ph = i * 1.9;

  const x = useTransform([progress, clock], (v: number[]) => {
    const [pr, t] = v;
    const a = easeInOut(beat(pr, a0, a1));
    const c = easeInOut(beat(pr, s0, s1));
    const idle = Math.sin(t * w * 0.8 + ph) * 2 * (1 - beat(pr, f0, f1));
    return lerp(p.x * S * (1 - 0.15 * a) + idle, tx, c);
  });
  const y = useTransform([progress, clock], (v: number[]) => {
    const [pr, t] = v;
    const a = easeInOut(beat(pr, a0, a1));
    const c = easeInOut(beat(pr, s0, s1));
    const idle = Math.cos(t * w + ph) * 3 * (1 - beat(pr, f0, f1));
    return lerp(p.y * S * (1 - 0.15 * a) + idle, ty, c);
  });
  const rotate = useTransform(progress, (pr) =>
    lerp(p.rot * (1 - 0.5 * easeInOut(beat(pr, a0, a1))), 45, easeInOut(beat(pr, s0, s1))),
  );

  const snapT = useTransform(progress, (pr) => beat(pr, s0, s1));
  const snapE = useTransform(snapT, easeInOut);
  const scaleX = useTransform(snapE, [0, 1], [p.scale, DIAMOND / CARD_W]);
  const scaleY = useTransform(snapE, [0, 1], [p.scale, DIAMOND / CARD_H]);
  const backgroundColor = useTransform(snapT, [0.4, 0.62], [WHITE, NAVY]);
  const borderColor = useTransform(snapT, [0.4, 0.62], [NAVY_100, NAVY]);
  const boxShadow = useTransform(snapT, [0.3, 0.6], [SHADOW_ON, SHADOW_OFF]);
  const borderRadius = useTransform(snapT, [0, 1], [14, 6]);
  const contentOpacity = useTransform(snapT, [0, 0.3], [1, 0]);

  // Connector: from this artefact to the report at the stage centre.
  const pathLength = useTransform(progress, (pr) => easeOut(beat(pr, d0, d1)));
  const linkOpacity = useTransform(progress, [WIN.linksOut[0], WIN.linksOut[1]], [0.7, 0]);
  const x1 = useTransform(x, (v) => S / 2 + v);
  const y1 = useTransform(y, (v) => S / 2 + v);

  return (
    <>
      <svg className="ch-challenge-link" viewBox={`0 0 ${S} ${S}`} focusable="false">
        <motion.line x1={x1} y1={y1} x2={S / 2} y2={S / 2} style={{ pathLength, opacity: linkOpacity }} />
      </svg>
      <motion.div className="ch-challenge-card" style={{ x, y, rotate }}>
        <motion.div
          className="ch-challenge-face"
          dir="rtl"
          style={{ scaleX, scaleY, backgroundColor, borderColor, boxShadow, borderRadius }}
        >
          <motion.div className="ch-challenge-face-content" style={{ opacity: contentOpacity }}>
            <div className="ch-challenge-face-row">
              <WqIcon name={def.icon} size={20} />
              <span>
                {def.label}
                {def.latin && (
                  <>
                    {' '}
                    <span lang="en" className="font-latin">{def.latin}</span>
                  </>
                )}
              </span>
            </div>
            <div className="ch-challenge-bars">
              {def.bars.map((bw, j) => (
                <i key={j} style={{ width: `${bw}%` }} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
};
