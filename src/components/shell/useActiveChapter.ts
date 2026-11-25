import { useSyncExternalStore } from 'react';
import { CHAPTERS, type ChapterDef } from '@/lib/chapters';

export interface ActiveChapter {
  /** id of the chapter the reader is in (one of CHAPTERS[].id, or whatever `data-chapter` the section carries). */
  activeId: string;
  /** Surface of that chapter, so the rail can pick white or Navy ink. */
  tone: ChapterDef['tone'];
}

/*
 * One shared observer for every consumer (header nav + chapter rail), exposed through useSyncExternalStore.
 *
 * How the active chapter is decided: the chapter is the LAST `[data-chapter]` section whose top edge sits above
 * the reading line (the viewport's vertical midpoint). Chapters are contiguous, so this is the section that
 * contains the reading line, and it holds for pinned chapters several screens tall (their sticky frame is what
 * is visible, but the section's box still spans the reading line).
 *
 * When it is re-evaluated: an IntersectionObserver with a thin band around the reading line
 * (rootMargin -45% / -50%) fires whenever a section edge crosses that band, including without any scroll event
 * (images loading, a pinned scene changing height, a hash jump). A passive, rAF-throttled scroll listener is
 * the fallback so a very tall section, which never "enters" or "leaves" the band while you scroll inside it,
 * still gets re-evaluated. Both triggers run the same rule, so they can never disagree.
 */

const LINE = 0.5; // reading line, as a fraction of the viewport height

const toneOf = new Map(CHAPTERS.map((c) => [c.id, c.tone]));
const FIRST: ActiveChapter = { activeId: CHAPTERS[0].id, tone: CHAPTERS[0].tone };

let snapshot: ActiveChapter = FIRST;
let sections: HTMLElement[] = [];
let observer: IntersectionObserver | null = null;
let raf = 0;
const listeners = new Set<() => void>();

const setActive = (id: string) => {
  if (id === snapshot.activeId) return;
  snapshot = { activeId: id, tone: toneOf.get(id) ?? 'light' };
  listeners.forEach((l) => l());
};

const compute = () => {
  raf = 0;
  if (!sections.length) return;
  const line = window.innerHeight * LINE;
  let current = sections[0];
  for (const el of sections) {
    if (el.getBoundingClientRect().top <= line) current = el;
    else break;
  }
  setActive(current.dataset.chapter || current.id);
};

const schedule = () => {
  if (!raf) raf = requestAnimationFrame(compute);
};

const collect = () => {
  sections = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
  observer?.disconnect();
  observer = new IntersectionObserver(schedule, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sections.forEach((s) => observer!.observe(s));
  schedule();
};

const start = () => {
  collect();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', collect);
};

const stop = () => {
  observer?.disconnect();
  observer = null;
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', schedule);
  window.removeEventListener('load', collect);
};

const subscribe = (listener: () => void) => {
  if (listeners.size === 0) start();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) stop();
  };
};

const getSnapshot = () => snapshot;
const getServerSnapshot = () => FIRST;

/** The chapter under the reading line and its surface tone. Shared by Navigation and ChapterRail. */
export const useActiveChapter = (): ActiveChapter =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
