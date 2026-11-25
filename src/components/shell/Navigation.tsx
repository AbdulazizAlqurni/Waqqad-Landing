import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { LiveLogo } from '@/components/brand/LiveLogo';
import { WqIcon } from '@/components/brand/WqIcon';
import { NAV_CHAPTERS } from '@/lib/chapters';
import { WHATSAPP_URL } from '@/lib/contact';
import { EASE_WQ, useReduced } from '@/lib/motion';
import { useActiveChapter } from './useActiveChapter';
import './shell.css';

/** Below this scroll depth the header never hides. */
const HIDE_AFTER = 240;
/** Scrolling back up by this much brings the header back. */
const SHOW_AFTER_UP = 6;
/** Quiet time after the last scroll event before a nav-link navigation counts as finished. */
const SETTLE_MS = 160;

/**
 * Site header: fixed, white, the live horizontal logo on the start (right) side, chapter links in the middle,
 * one primary action at the end. A hairline and a Teal reading-progress rule appear once the page scrolls.
 *
 * Auto-hide: past 240 px, scrolling down slides the header out so pinned scenes get the whole viewport;
 * scrolling up (≥ 6 px) or reaching the top brings it back. It never hides while the mobile menu is open,
 * while keyboard focus is inside it, or during the smooth scroll that follows a click on one of its own links.
 */
export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollYProgress } = useScroll();
  const { activeId } = useActiveChapter();
  const reduce = useReduced();

  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);
  const focusWithin = useRef(false);
  const navigating = useRef<number | null>(null);

  openRef.current = isOpen;

  // One passive scroll listener, throttled to animation frames, drives the hairline and the auto-hide.
  useEffect(() => {
    let lastY = window.scrollY;
    let upTravel = 0;
    let raf = 0;

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      setIsScrolled(y > 8);

      if (navigating.current !== null) {
        window.clearTimeout(navigating.current);
        navigating.current = window.setTimeout(() => (navigating.current = null), SETTLE_MS);
      }
      const locked = openRef.current || focusWithin.current || navigating.current !== null;

      if (y <= 8) {
        upTravel = 0;
        setHidden(false);
      } else if (dy > 0) {
        upTravel = 0;
        if (y > HIDE_AFTER && !locked) setHidden(true);
      } else if (dy < 0) {
        upTravel += -dy;
        if (upTravel >= SHOW_AFTER_UP) setHidden(false);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // The mobile menu: Escape closes it (focus returns to the toggle); reaching the desktop layout closes it too.
  useEffect(() => {
    if (!isOpen) return;
    setHidden(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => mq.matches && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [isOpen]);

  const close = useCallback(() => setIsOpen(false), []);

  /** A click on one of the header's own anchors: keep the header in place while the page glides to the chapter. */
  const onChapterLink = (e: MouseEvent<HTMLAnchorElement>) => {
    close();
    if (navigating.current !== null) window.clearTimeout(navigating.current);
    navigating.current = window.setTimeout(() => (navigating.current = null), SETTLE_MS * 4);
    // A pointer click leaves focus on the link, which would pin the header for good; keyboard focus stays.
    if (!e.currentTarget.matches(':focus-visible')) e.currentTarget.blur();
  };

  const linkClass = (id: string) =>
    `relative py-2 text-[16px] font-medium transition-colors duration-200 ${
      activeId === id ? 'text-teal' : 'text-navy hover:text-teal'
    }`;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-white focus:p-4 focus:text-navy"
      >
        انتقل إلى المحتوى الرئيسي
      </a>
      <motion.header
        ref={headerRef}
        data-hidden={hidden || undefined}
        className={`fixed inset-x-0 top-0 z-50 bg-white transition-[border-color] duration-300 ${
          isScrolled || isOpen ? 'border-b border-navy-100' : 'border-b border-transparent'
        }`}
        initial={false}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: reduce ? 0 : 0.35, ease: EASE_WQ }}
        onFocusCapture={() => {
          focusWithin.current = true;
          setHidden(false);
        }}
        onBlurCapture={(e) => {
          if (!headerRef.current?.contains(e.relatedTarget as Node | null)) focusWithin.current = false;
        }}
      >
        {/* Reading progress: a 2 px Teal rule growing from the start (right) edge, shown once the page has scrolled. */}
        <motion.div
          aria-hidden
          className="absolute inset-x-0 -bottom-px h-[2px] origin-right bg-teal transition-opacity duration-300"
          style={{ scaleX: scrollYProgress, opacity: isScrolled ? 1 : 0 }}
        />

        <div className="wq-container flex h-[var(--header-h)] items-center justify-between gap-6">
          <LiveLogo width={132} className="lg:!w-[140px]" onClick={close} />

          <nav aria-label="التنقل الرئيسي" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {NAV_CHAPTERS.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className={linkClass(c.id)}
                    aria-current={activeId === c.id ? 'true' : undefined}
                    onClick={onChapterLink}
                  >
                    {c.nav}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="wq-btn-primary hidden !px-5 !py-3 !text-[15px] sm:inline-flex"
              onClick={(e) => {
                // Like the chapter links: a pointer click must not leave focus (and the auto-hide lock) on the button.
                if (!e.currentTarget.matches(':focus-visible')) e.currentTarget.blur();
              }}
            >
              تحدث معنا
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-navy transition-colors hover:bg-mist lg:hidden"
              onClick={() => setIsOpen((v) => !v)}
              aria-expanded={isOpen}
              aria-controls={isOpen ? 'mobile-menu' : undefined}
              aria-label={isOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            >
              <WqIcon name={isOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.nav
              key="mobile-menu"
              id="mobile-menu"
              aria-label="قائمة الفصول"
              className="overflow-hidden border-t border-navy-100 bg-white lg:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.3, ease: EASE_WQ }}
            >
              <ul className="wq-container flex flex-col py-3">
                {NAV_CHAPTERS.map((c) => (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      onClick={onChapterLink}
                      aria-current={activeId === c.id ? 'true' : undefined}
                      className={`block rounded-xl px-3 py-3 text-[17px] font-medium transition-colors hover:bg-mist ${
                        activeId === c.id ? 'text-teal' : 'text-navy'
                      }`}
                    >
                      {c.nav}
                    </a>
                  </li>
                ))}
                <li className="pb-2 pt-3">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="wq-btn-primary w-full" onClick={close}>
                    تحدث معنا عن احتياجك
                  </a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};
