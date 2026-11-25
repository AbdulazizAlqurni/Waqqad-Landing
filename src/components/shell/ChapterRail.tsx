import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { CHAPTERS } from '@/lib/chapters';
import { useActiveChapter } from './useActiveChapter';
import './shell.css';

/**
 * The chapter rail: one dot per chapter, fixed and vertically centred on the end (left) edge of wide screens
 * (≥ 1360 px, where it never overlaps the 1200 px content column). The active chapter's dot stretches into a
 * pill and shows its label; any dot shows its label on hover or focus. Ink follows the active chapter's
 * surface (Navy on light, White on dark). Links are native anchors, so the page's smooth scrolling and the
 * reduced-motion override in index.css apply; Arrow/Home/End keys move focus between the dots.
 * The story ends with the last chapter: once the Navy footer rises to the rail's height the rail fades out.
 */
export const ChapterRail = () => {
  const { activeId, tone } = useActiveChapter();
  const listRef = useRef<HTMLOListElement>(null);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const footer = document.getElementById('footer');
    if (!footer) return;
    // The root is the top 70 % of the viewport: the footer "intersects" it as soon as its top passes the rail's bottom.
    const io = new IntersectionObserver(([e]) => setEnded(e.isIntersecting), { rootMargin: '0px 0px -30% 0px' });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLOListElement>) => {
    const links = Array.from(listRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []);
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (i < 0 || !links.length) return;
    const last = links.length - 1;
    let next = -1;
    if (e.key === 'ArrowDown') next = Math.min(i + 1, last);
    else if (e.key === 'ArrowUp') next = Math.max(i - 1, 0);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next < 0) return;
    e.preventDefault();
    links[next].focus();
  };

  return (
    <nav
      aria-label="فصول القصة"
      data-tone={tone}
      aria-hidden={ended || undefined}
      className={`shell-rail fixed top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-300 ease-wq-out min-[1360px]:flex ${
        ended ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{ insetInlineEnd: 20 }}
    >
      <ol ref={listRef} onKeyDown={onKeyDown} className="m-0 flex list-none flex-col p-0">
        {CHAPTERS.map((c) => (
          <li key={c.id} className="flex justify-end">
            <a
              href={`#${c.id}`}
              className="shell-rail__link"
              aria-current={activeId === c.id ? 'true' : undefined}
              tabIndex={ended ? -1 : undefined}
            >
              <span className="shell-rail__label">{c.label}</span>
              <span className="shell-rail__dot" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};
