import { useEffect, useState } from 'react';
import { useReduced } from '@/lib/motion';
import './shell.css';

/** The approved hero entrance lasts about 2.5 s; the cue waits for it. */
const APPEAR_AFTER_MS = 2600;
/** Past this scroll depth the cue has done its job. */
const FADE_AFTER_PX = 80;

/**
 * "مرّر لتقرأ القصة": a quiet invitation at the hero's bottom centre, an anchor to the first chapter.
 * It appears once the hero entrance has played, and fades (and stops taking clicks or focus) as soon as the
 * visitor scrolls. The 40 px Teal line below the text draws top-to-bottom and loops; under reduced motion it
 * is static and fully drawn (shell.css).
 */
export const ScrollCue = ({ targetId }: { targetId: string }) => {
  const reduce = useReduced();
  // Under reduced motion the hero entrance does not play, so there is nothing to wait for.
  const [ready, setReady] = useState(reduce);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (reduce) {
      setReady(true);
      return;
    }
    const t = window.setTimeout(() => setReady(true), APPEAR_AFTER_MS);
    return () => window.clearTimeout(t);
  }, [reduce]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > FADE_AFTER_PX);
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

  const visible = ready && !scrolled;

  return (
    <a
      href={`#${targetId}`}
      className="shell-cue"
      data-visible={visible ? 'true' : 'false'}
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? 0 : -1}
    >
      <span className="text-[14px] font-medium leading-none text-navy-500">مرّر لتقرأ القصة</span>
      <span className="shell-cue__line" aria-hidden="true">
        <span className="shell-cue__fill" />
      </span>
    </a>
  );
};
