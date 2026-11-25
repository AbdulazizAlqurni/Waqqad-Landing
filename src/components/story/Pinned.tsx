import { useRef, type ReactNode, type RefObject } from 'react';
import { motionValue, useScroll, type MotionValue } from 'framer-motion';
import { useReduced } from '@/lib/motion';

interface PinnedProps {
  /** Total scroll distance of the scene, in viewport heights (e.g. 3 = the visitor scrolls three screens while the scene stays pinned). */
  screens?: number;
  /** Classes for the tall scroll container. */
  className?: string;
  /** Classes for the sticky viewport (defaults to a full-height sticky frame under the header). */
  stickyClassName?: string;
  /**
   * The scene. `progress` runs 0 → 1 while the scene is pinned (0 = the sticky frame has just docked,
   * 1 = it is about to release). Under reduced motion progress is a constant 1: render the final frame.
   */
  children: (progress: MotionValue<number>, ref: RefObject<HTMLDivElement>) => ReactNode;
}

const DONE = motionValue(1);

/**
 * A pinned, scroll-scrubbed scene: a tall container with a sticky full-height frame inside it.
 * The frame uses overflow-clip (not hidden) so it never becomes a scroll container: focusing an element that is
 * translated out of the frame must not scroll the frame itself.
 * The frame stays on screen while the visitor scrolls `screens` viewport heights, and `progress`
 * follows that scroll. On phones the same pattern works (sticky is cheap and reliable); keep the
 * frame's content within 100svh minus the header.
 */
export const Pinned = ({ screens = 3, className = '', stickyClassName = '', children }: PinnedProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      style={{ height: reduce ? 'auto' : `calc(${screens} * 100vh)` }}
    >
      <div
        className={`${reduce ? 'relative' : 'sticky top-0'} flex h-[100vh] h-[100svh] w-full flex-col overflow-clip ${stickyClassName}`}
        style={reduce ? { height: 'auto', minHeight: 'auto' } : undefined}
      >
        {children(reduce ? DONE : scrollYProgress, ref)}
      </div>
    </div>
  );
};
