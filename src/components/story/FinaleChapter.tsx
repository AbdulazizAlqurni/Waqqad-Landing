import { useEffect, useRef } from 'react';
import { Chapter } from '@/components/story/Chapter';
import { SparkCta } from '@/components/brand/SparkCta';
import { EMAIL, WHATSAPP_URL } from '@/lib/contact';
import { useReduced } from '@/lib/motion';

/* The panel counts as "in view" at 60% visible (or 60% of the viewport when the panel is taller than it), and as
   "gone" below 20%. The band between the two keeps the spark from flickering at the edges. */
const IGNITE_AT = 0.6;
const SETTLE_AT = 0.2;
const SETTLE_MS = 500; // the approved Settle timing

/**
 * Chapter 7 · finale: the closing Navy panel on the construction grid. The live symbol ignites as the panel comes
 * into view and settles as it leaves (SparkCta's own hover / focus / tap binding stays). Nothing moves under
 * reduced motion.
 */
export const FinaleChapter = () => {
  const reduce = useReduced();
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const svg = el?.querySelector<SVGSVGElement>('svg.wq');
    const kit = window.WaqqadSymbol;
    if (reduce || !el || !svg || !kit || typeof IntersectionObserver === 'undefined') return;

    let inView = false;
    let relight: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const viewportH = entry.rootBounds?.height || window.innerHeight;
        const visible = Math.max(entry.intersectionRatio, entry.intersectionRect.height / viewportH);
        if (visible >= IGNITE_AT) {
          inView = true;
          kit.ignite(svg);
        } else if (visible < SETTLE_AT) {
          inView = false;
          clearTimeout(relight);
          kit.settle(svg);
        }
      },
      { threshold: [SETTLE_AT, IGNITE_AT] },
    );
    observer.observe(el);

    // The pointer leaving the panel settles the spark (the kit's binding); while the panel is still in view,
    // let it finish settling and then light again, so the finale is lit for as long as it is on screen.
    const onLeave = () => {
      clearTimeout(relight);
      if (inView) relight = setTimeout(() => inView && kit.ignite(svg), SETTLE_MS + 40);
    };
    el.addEventListener('mouseleave', onLeave);
    // A tap: the kit ignites, then settles 1.6 s later; relight after that while the panel is still on screen.
    const onTouch = () => {
      clearTimeout(relight);
      if (inView) relight = setTimeout(() => inView && kit.ignite(svg), 1600 + SETTLE_MS + 40);
    };
    el.addEventListener('touchstart', onTouch, { passive: true });

    return () => {
      observer.disconnect();
      el.removeEventListener('mouseleave', onLeave);
      el.removeEventListener('touchstart', onTouch);
      clearTimeout(relight);
      kit.settle(svg);
    };
  }, [reduce]);

  return (
    <Chapter id="finale" labelledBy="cta-title" className="bg-white pb-20 pt-4 lg:pb-28">
      <div className="wq-container">
        <div ref={wrap}>
          <SparkCta
            titleId="cta-title"
            title="شاركنا التحدي أو الفكرة"
            body="وسنساعدك على تحديد الحل الأنسب لعملك."
            primary={{ label: 'تحدث معنا عن احتياجك', href: WHATSAPP_URL, external: true }}
            secondary={{ label: <span className="wq-num">{EMAIL}</span>, href: `mailto:${EMAIL}` }}
          />
        </div>
      </div>
    </Chapter>
  );
};
