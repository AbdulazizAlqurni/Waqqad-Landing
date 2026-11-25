import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react';
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Chapter } from '@/components/story/Chapter';
import { ChapterHeader } from '@/components/story/ChapterHeader';
import { WqIcon } from '@/components/brand/WqIcon';
import { arabicDigits } from '@/lib/format';
import { EASE_WQ, clamp01, useReduced } from '@/lib/motion';
import { STEPS, type MethodStep } from '@/components/story/method/steps';
import { VIGNETTES } from '@/components/story/method/vignettes';

/*
 * Chapter 3 · المنهج: نفهم، نكيّف، نفعّل  (Navy, on the construction grid)
 *
 * Desktop: the three steps scroll past a sticky interface scene. Each step is a tall block observed with
 * useInView (a 10 % band around the viewport centre); the step that enters the band becomes active, the scene
 * crossfades to its vignette, and a white line draws down the start edge of the list, its tip following the
 * 70 % viewport line (useScroll on the list), clipped between badge 01 and badge 03.
 * Phones: no sticky scene; each step's vignette sits right under its text. The line still draws.
 * Reduced motion: the line is fully drawn, every step is lit, and tabs above the scene switch the vignette.
 */

const TOTAL = arabicDigits(String(STEPS.length).padStart(2, '0'));
const CAPTION = 'أمثلة توضيحية من واجهات أنظمة وقّاد.';
const COLOR_TRANSITION = 'transition-colors duration-[400ms] ease-wq-out';

/** True while `query` matches; initialised synchronously so only one copy of the scene is ever rendered. */
const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
};

interface TrackGeometry {
  /** Centre of badge 01, relative to the list's top. */
  top: number;
  /** Distance from badge 01's centre to badge 03's centre. */
  height: number;
  listHeight: number;
}

/** Measures where the badges sit so the track runs exactly from 01 to 03 (re-measured on resize / reflow, never on scroll). */
const useTrackGeometry = (listRef: RefObject<HTMLOListElement>) => {
  const [geo, setGeo] = useState<TrackGeometry>({ top: 0, height: 0, listHeight: 1 });
  const geoRef = useRef(geo);
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const badges = list.querySelectorAll<HTMLElement>('[data-badge]');
      const first = badges[0];
      const last = badges[badges.length - 1];
      if (!first || !last) return;
      const base = list.getBoundingClientRect().top;
      const y1 = first.getBoundingClientRect().top - base + first.offsetHeight / 2;
      const y3 = last.getBoundingClientRect().top - base + last.offsetHeight / 2;
      const next = { top: y1, height: Math.max(0, y3 - y1), listHeight: Math.max(1, list.offsetHeight) };
      geoRef.current = next;
      setGeo((prev) => (prev.top === next.top && prev.height === next.height && prev.listHeight === next.listHeight ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [listRef]);
  return { geo, geoRef };
};

export const MethodChapter = () => {
  const reduce = useReduced();
  const desktop = useMediaQuery('(min-width: 1024px)');
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const onEnter = useCallback((i: number) => setActive(i), []);

  // The drawn line: its tip sits on the 70 % viewport line while the list passes it, clipped to badge 01 → 03.
  const { geo, geoRef } = useTrackGeometry(listRef);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 70%'] });
  const fill = useTransform(scrollYProgress, (v) => {
    const g = geoRef.current;
    return g.height > 0 ? clamp01((v * g.listHeight - g.top) / g.height) : 0;
  });
  // A re-measure (resize, fonts ready) changes the track; nudge the transform so the fill follows without a scroll.
  useEffect(() => {
    scrollYProgress.set(scrollYProgress.get() + 1e-6);
    scrollYProgress.set(scrollYProgress.get() - 1e-6);
  }, [geo, scrollYProgress]);

  const { Scene } = VIGNETTES[active];

  // Reduced motion: tabs switch the vignette (arrow keys move between tabs; in RTL, ArrowLeft goes forward).
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = STEPS.length;
    const next =
      e.key === 'ArrowLeft' ? (i + 1) % n : e.key === 'ArrowRight' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`method-tab-${next}`)?.focus();
  };

  return (
    <Chapter id="method" labelledBy="method-title" className="wq-section wq-grid-navy text-white">
      <div className="wq-container">
        <ChapterHeader
          id="method-title"
          onDark
          eyebrow="كيف نعمل"
          title="منهج وقّاد: نفهم، نكيّف، نفعّل"
          lead="نفهم إجراءاتك أولًا، ثم نكيّف التقنية لما يحقق القيمة."
        />

        <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-[1fr_1.05fr] lg:gap-12 xl:gap-16">
          {/* START column: the steps, each owning a stretch of scrolling on desktop */}
          <ol ref={listRef} className="relative space-y-12 lg:space-y-0" aria-label="مراحل المنهج">
            <div aria-hidden className="pointer-events-none absolute start-[19px] w-[2px] bg-white/15" style={{ top: geo.top, height: geo.height }}>
              <motion.div className="h-full w-full origin-top bg-white" style={{ scaleY: reduce ? 1 : fill }} />
            </div>
            {STEPS.map((s, i) => (
              <StepBlock
                key={s.n}
                step={s}
                index={i}
                lit={reduce || active === i}
                current={active === i}
                reduce={reduce}
                onEnter={onEnter}
                showVignette={!desktop}
              />
            ))}
          </ol>
          {!desktop && <p className="mt-6 ps-14 text-[13px] leading-[1.7] text-white/60 lg:hidden">{CAPTION}</p>}

          {/* END column: the sticky scene (desktop only; phones render each vignette under its step) */}
          {desktop && (
            <div className="hidden lg:block lg:self-start lg:sticky lg:top-[calc(var(--header-h)+32px)]">
              <p className="text-[14px] font-semibold leading-snug text-white/70">
                المرحلة {arabicDigits(STEPS[active].n)} من {TOTAL}
              </p>
              {reduce && (
                <div role="tablist" aria-label="اختر مرحلة لعرض مثالها" className="mt-3 flex flex-wrap gap-2">
                  {STEPS.map((s, i) => {
                    const selected = i === active;
                    return (
                      <button
                        key={s.n}
                        type="button"
                        role="tab"
                        id={`method-tab-${i}`}
                        aria-selected={selected}
                        aria-controls="method-scene"
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setActive(i)}
                        onKeyDown={(e) => onTabKey(e, i)}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-[15px] font-semibold focus-visible:outline-white ${
                          selected ? 'border-white bg-white text-navy' : 'border-white/30 bg-transparent text-white/80 hover:border-white/60'
                        }`}
                      >
                        <span>{arabicDigits(s.n)}</span>
                        {s.title}
                      </button>
                    );
                  })}
                </div>
              )}
              <figure className="mt-3">
                <div
                  id="method-scene"
                  role={reduce ? 'tabpanel' : undefined}
                  aria-labelledby={reduce ? `method-tab-${active}` : undefined}
                  className="wq-card min-h-[360px] p-6 text-navy xl:p-7"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: reduce ? 0 : 0.28, ease: EASE_WQ }}
                    >
                      <Scene />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <figcaption className="mt-3 text-[13px] leading-[1.7] text-white/60">{CAPTION}</figcaption>
              </figure>
            </div>
          )}
        </div>
      </div>
    </Chapter>
  );
};

interface StepBlockProps {
  step: MethodStep;
  index: number;
  /** Rendered fully white (active, or every step under reduced motion). */
  lit: boolean;
  /** The step the scene is showing. */
  current: boolean;
  reduce: boolean;
  onEnter: (i: number) => void;
  /** Phones: the step's vignette renders right under its text. */
  showVignette: boolean;
}

const StepBlock = ({ step, index, lit, current, reduce, onEnter, showVignette }: StepBlockProps) => {
  const ref = useRef<HTMLLIElement>(null);
  // A 10 % band around the viewport centre: the step inside it is the active one; the last one stays when none is.
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => {
    if (inView && !reduce) onEnter(index);
  }, [inView, reduce, index, onEnter]);
  const { Scene } = VIGNETTES[index];

  return (
    <li
      ref={ref}
      aria-current={current ? 'step' : undefined}
      className={`relative lg:flex lg:py-6 ${reduce ? '' : 'lg:min-h-[72vh]'} ${index === 0 ? 'lg:items-start' : 'lg:items-center'}`}
    >
      <div className={`flex w-full items-start gap-4 lg:gap-6 ${COLOR_TRANSITION} ${lit ? 'text-white' : 'text-white/55'}`}>
        <span
          data-badge
          className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-[15px] font-semibold leading-none ${COLOR_TRANSITION} ${
            lit ? 'border-white bg-white text-navy' : 'border-white/30 bg-navy text-white/70'
          }`}
        >
          {arabicDigits(step.n)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-[30px] font-semibold leading-[1.3] lg:text-[32px]">{step.title}</h3>
          <p className={`mt-3 text-[16px] leading-[1.85] md:text-[17px] ${COLOR_TRANSITION} ${lit ? 'text-white/80' : 'text-white/50'}`}>{step.body}</p>
          <ul className="mt-5 space-y-2.5">
            {step.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[15px] leading-[1.6]">
                <WqIcon name="check-circle" size={20} className={`shrink-0 ${COLOR_TRANSITION} ${lit ? 'text-white' : 'text-white/45'}`} />
                {p}
              </li>
            ))}
          </ul>
          {showVignette && (
            <div className="wq-card mt-6 p-4 text-navy sm:p-5 lg:hidden">
              <Scene />
            </div>
          )}
        </div>
      </div>
    </li>
  );
};
