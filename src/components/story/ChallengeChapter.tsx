import { useState, type RefObject } from 'react';
import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion';
import { Chapter } from '@/components/story/Chapter';
import { ChapterHeader } from '@/components/story/ChapterHeader';
import { Pinned } from '@/components/story/Pinned';
import { useReduced } from '@/lib/motion';
import { ChallengeStage } from '@/components/story/challenge/ChallengeStage';
import { COPY, WIN, beatIndex } from '@/components/story/challenge/data';
import './ChallengeChapter.css';

const WHITE = '#FFFFFF';
const MIST = '#F3F5F8';

type BeatState = 'past' | 'current' | 'future' | 'done';

interface SceneProps {
  progress: MotionValue<number>;
  pinnedRef: RefObject<HTMLDivElement>;
}

/** The pinned frame: copy column (start) + decorative stage (end); on phones the stage sits on top. */
const ChallengeScene = ({ progress, pinnedRef }: SceneProps) => {
  const reduce = useReduced();
  // The only React state driven by scroll: the index of the current beat (set only when it changes).
  const [current, setCurrent] = useState(() => beatIndex(progress.get()));
  useMotionValueEvent(progress, 'change', (v) => {
    const i = beatIndex(v);
    setCurrent((prev) => (prev === i ? prev : i));
  });

  const surface = useTransform(progress, [WIN.surface[0], WIN.surface[1]], [WHITE, MIST]);
  const closeOpacity = useTransform(progress, [WIN.close[0], WIN.close[1]], [0, 1]);
  const closeY = useTransform(progress, [WIN.close[0], WIN.close[1]], [12, 0]);

  const stateOf = (i: number): BeatState =>
    reduce ? 'done' : i < current ? 'past' : i === current ? 'current' : 'future';

  return (
    <motion.div
      className="flex flex-1 flex-col pb-3 pt-[calc(var(--header-h)+8px)] lg:pb-8 lg:pt-[calc(var(--header-h)+24px)]"
      style={{ backgroundColor: surface }}
    >
      <div className="wq-container flex flex-1 flex-col justify-center">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-14">
          <div className="ch-challenge-copy order-2 lg:order-1">
            <ChapterHeader still id="challenge-title" eyebrow={COPY.eyebrow} title={COPY.title} />
            <div className="mt-3 space-y-2 lg:mt-8 lg:space-y-4">
              {COPY.beats.map((text, i) => (
                <p key={i} className="ch-challenge-beat" data-state={stateOf(i)}>
                  {text}
                </p>
              ))}
            </div>
            <motion.p className="ch-challenge-close mt-3 lg:mt-8" style={{ opacity: closeOpacity, y: closeY }}>
              {COPY.close}
            </motion.p>
          </div>
          <div className="order-1 lg:order-2" aria-hidden="true">
            <ChallengeStage progress={progress} pinnedRef={pinnedRef} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Chapter 1 · التحدي. A pinned, scroll-scrubbed scene: scattered work artefacts (chaos) → a board
 * report assembled by hand from them (Teal connectors) → everything snaps onto the 45° construction
 * grid as ordered Navy diamonds, while three short beats take over one by one and the surface turns
 * from White to Mist. Under reduced motion the final composed frame is shown statically.
 */
export const ChallengeChapter = () => (
  <Chapter id="challenge" labelledBy="challenge-title">
    <Pinned screens={3.4}>{(progress, ref) => <ChallengeScene progress={progress} pinnedRef={ref} />}</Pinned>
  </Chapter>
);
