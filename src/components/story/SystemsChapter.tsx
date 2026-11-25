import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type RefObject } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion';
import { Chapter } from '@/components/story/Chapter';
import { ChapterHeader } from '@/components/story/ChapterHeader';
import { Pinned } from '@/components/story/Pinned';
import { Reveal } from '@/components/brand/Reveal';
import { SYSTEMS } from '@/data/systems';
import { arabicDigits } from '@/lib/format';
import { clamp01, useReduced } from '@/lib/motion';
import { SystemCard, ComingSoonCard } from '@/components/story/systems/SystemCard';
import { useMediaQuery } from '@/components/story/systems/useMediaQuery';
import './SystemsChapter.css';

const COPY = {
  eyebrow: 'أنظمتنا',
  title: 'ستة أنظمة، أساس واحد',
  lead: 'جاهز للبدء. مرن للنمو. كل نظام يبدأ من أساس جاهز لقطاعه، ثم نكيّفه وفق إجراءات منشأتك.',
  listLabel: 'أنظمة وقّاد',
  keysHint: 'استخدم مفاتيح الأسهم للتنقل بين الأنظمة',
};

/** The scrub window: the track rests for the first 6% (a composed still) and the last 6% (the end frame). */
const SCRUB_START = 0.06;
const SCRUB_END = 0.94;
const SCREENS = 4.2;
const COUNT = SYSTEMS.length;

/**
 * Chapter 4 · الأنظمة: ستة أنظمة، أساس واحد.
 * Desktop (lg+, motion allowed): a pinned, scroll-scrubbed horizontal gallery that advances right → left (RTL).
 * Phones, tablets and reduced motion: a plain vertical list of the same cards. Only one mode is in the DOM.
 */
export const SystemsChapter = () => {
  const wide = useMediaQuery('(min-width: 1024px)');
  const reduce = useReduced();
  const gallery = wide && !reduce;

  return (
    <Chapter id="systems" labelledBy="systems-title" className="bg-white">
      {gallery ? (
        /* overflow-clip (not hidden): the sticky frame must not be a scroll container, or focusing an off-screen
           card makes the browser scroll the frame itself (scrollLeft) instead of the window. */
        <Pinned screens={SCREENS} stickyClassName="ch-systems-frame">
          {(progress, pinnedRef) => <Gallery progress={progress} pinnedRef={pinnedRef} />}
        </Pinned>
      ) : (
        <SystemsList />
      )}
    </Chapter>
  );
};

/* ------------------------------------------------------------------------------------------------ LIST */

const SystemsList = () => (
  <div className="wq-section">
    <div className="wq-container">
      <ChapterHeader id="systems-title" eyebrow={COPY.eyebrow} title={COPY.title} lead={COPY.lead} />
      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3" aria-label={COPY.listLabel}>
        {SYSTEMS.map((s, i) => (
          <Reveal key={s.slug} as="li" delay={Math.min(i, 2) * 0.05}>
            <SystemCard system={s} />
          </Reveal>
        ))}
      </ul>
      <Reveal className="mt-6">
        <ComingSoonCard variant="banner" />
      </Reveal>
    </div>
  </div>
);

/* --------------------------------------------------------------------------------------------- GALLERY */

interface GalleryProps {
  progress: MotionValue<number>;
  pinnedRef: RefObject<HTMLDivElement>;
}

interface Metrics {
  /** Distance the track travels between the first still and the last (px, positive = toward +X). */
  maxShift: number;
  /** Start-edge to start-edge distance between neighbouring cards (card width + gap). */
  step: number;
}

const Gallery = ({ progress, pinnedRef }: GalleryProps) => {
  const trackRef = useRef<HTMLUListElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const metrics = useRef<Metrics>({ maxShift: 0, step: 1 });
  const maxShift = useMotionValue(0);
  const [index, setIndex] = useState(0);

  /*
   * Direction. The page is RTL, so the flex track lays its cards out from the right edge leftwards: card 1 sits
   * at the container's start (right) edge and cards 2…7 lie further and further to the LEFT, beyond the frame.
   * To reveal them the track must move toward +X (to the right), so the translate runs 0 → +maxShift. Verified in
   * Chromium: the first card's bounding `left` grows as the chapter progresses (checked by the e2e script).
   *
   * Measurement. `offsetLeft` is relative to the track (position: relative) and ignores transforms, so it is a
   * stable layout measure even mid-scrub. In RTL the overflowing cards have NEGATIVE offsetLeft. The track must
   * shift by -(leftmost offsetLeft) to bring the last card's far edge to the frame's left edge, plus the gutter
   * so the last card ends aligned with the container's end edge (same breathing space as at the start).
   */
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const items = Array.from(track.children) as HTMLElement[];
    if (items.length < 2) return;
    const leftmost = Math.min(...items.map((el) => el.offsetLeft));
    const gutter = parseFloat(getComputedStyle(track).paddingInlineStart) || 24;
    const startEdge = (el: HTMLElement) => el.offsetLeft + el.offsetWidth; // the card's start (right) edge
    const step = Math.max(1, startEdge(items[0]) - startEdge(items[1]));
    const shift = Math.max(0, -leftmost + gutter);
    metrics.current = { maxShift: shift, step };
    maxShift.set(shift);
  }, [maxShift]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    // Fallback for engines without `overflow: clip`: if focus ever scrolls the sticky frame, dock it again.
    const frame = frameRef.current?.parentElement;
    const redock = () => {
      if (frame && (frame.scrollLeft !== 0 || frame.scrollTop !== 0)) frame.scrollTo(0, 0);
    };
    frame?.addEventListener('scroll', redock, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      frame?.removeEventListener('scroll', redock);
    };
  }, [measure]);

  // Scrub fraction 0→1 across the scrub window; the track translate and the rule fill both derive from it.
  const scrub = useTransform(progress, [SCRUB_START, SCRUB_END], [0, 1]);
  const x = useTransform([scrub, maxShift], ([t, m]: number[]) => t * m);

  // Counter: the card whose start edge is at (or has just left) the container's start edge. A card counts as
  // passed once 30% of a step has gone by, so the number does not flicker at rest; the last system reads ٦ / ٦
  // at the end frame on every width ≥ 1024.
  useMotionValueEvent(x, 'change', (v) => {
    const { step } = metrics.current;
    const next = Math.min(COUNT - 1, Math.max(0, Math.ceil(v / step - 0.3)));
    setIndex((prev) => (prev === next ? prev : next));
  });

  /** Window scrollY that places card `i` at the container's start edge (clamped to the pinned range). */
  const scrollYForCard = useCallback(
    (i: number) => {
      const pinned = pinnedRef.current;
      if (!pinned) return null;
      const { maxShift: m, step } = metrics.current;
      const top = pinned.getBoundingClientRect().top + window.scrollY;
      const range = pinned.offsetHeight - window.innerHeight;
      const shift = Math.min(m, Math.max(0, i * step));
      const t = m > 0 ? shift / m : 0;
      const p = SCRUB_START + t * (SCRUB_END - SCRUB_START);
      return top + clamp01(p) * range;
    },
    [pinnedRef],
  );

  /** Brings card `i` fully into view by scrolling the window (instantly) to the matching point of the pinned range. */
  const revealCard = useCallback(
    (i: number, force = false) => {
      const frame = frameRef.current?.parentElement; // Pinned's sticky frame
      const track = trackRef.current;
      // Focus must never leave the frame scrolled (see the overflow-clip note above): keep it docked.
      if (frame && (frame.scrollLeft !== 0 || frame.scrollTop !== 0)) frame.scrollTo(0, 0);
      const card = track?.children[i] as HTMLElement | undefined;
      if (!card) return;
      if (!force) {
        const r = card.getBoundingClientRect();
        const inView = r.left >= 0 && r.right <= window.innerWidth && r.top >= 0 && r.bottom <= window.innerHeight;
        if (inView) return; // a pointer click on a visible card must not jump the page
      }
      const y = scrollYForCard(i);
      if (y != null) window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
    },
    [scrollYForCard],
  );

  // Only keyboard-driven focus (:focus-visible) reveals the card. Pointer focus arrives on mousedown; scrolling then
  // would move the track under the pointer before mouseup and lose the click on a partly clipped card.
  const onTrackFocus = (e: FocusEvent<HTMLUListElement>) => {
    const target = e.target as HTMLElement;
    if (!target.matches(':focus-visible')) return;
    const li = target.closest<HTMLElement>('[data-card-index]');
    if (li) revealCard(Number(li.dataset.cardIndex));
  };

  // In RTL "forward" is leftwards: ArrowLeft → next card, ArrowRight → previous card.
  const onTrackKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const li = (e.target as HTMLElement).closest<HTMLElement>('[data-card-index]');
    if (!li) return;
    const current = Number(li.dataset.cardIndex);
    const total = trackRef.current?.children.length ?? 0;
    const next = e.key === 'ArrowLeft' ? current + 1 : current - 1;
    if (next < 0 || next >= total) return;
    e.preventDefault();
    const target = trackRef.current?.children[next]?.querySelector<HTMLElement>('[data-card-primary]');
    target?.focus({ preventScroll: true });
    revealCard(next, true);
  };

  return (
    <div ref={frameRef} className="flex h-full flex-col justify-center pb-6 pt-[calc(var(--header-h)+24px)]">
      <div className="wq-container flex items-end justify-between gap-8">
        <div className="ch-systems-header">
          <ChapterHeader id="systems-title" still eyebrow={COPY.eyebrow} title={COPY.title} lead={COPY.lead} />
        </div>
        <p className="shrink-0 pb-1 text-[15px] font-medium leading-none text-navy-500" aria-hidden="true">
          {arabicDigits(index + 1)} / {arabicDigits(COUNT)}
        </p>
      </div>

      <p id="systems-keys-hint" className="sr-only">{COPY.keysHint}</p>
      <motion.ul
        ref={trackRef}
        style={{ x }}
        className="ch-systems-track relative mt-8 flex w-full items-stretch gap-6"
        aria-label={COPY.listLabel}
        aria-describedby="systems-keys-hint"
        onFocus={onTrackFocus}
        onKeyDown={onTrackKeyDown}
      >
        {SYSTEMS.map((s, i) => (
          <li key={s.slug} data-card-index={i} className="w-[min(420px,78vw)] shrink-0">
            <SystemCard system={s} />
          </li>
        ))}
        <li data-card-index={COUNT} className="w-[min(420px,78vw)] shrink-0">
          <ComingSoonCard />
        </li>
      </motion.ul>

      <div className="wq-container mt-6">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-navy-100" aria-hidden="true">
          <motion.div className="ch-systems-rule-fill h-full w-full bg-teal" style={{ scaleX: scrub }} />
        </div>
      </div>
    </div>
  );
};
