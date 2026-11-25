import type { ReactNode } from 'react';

interface ChapterProps {
  /** One of CHAPTERS[].id (src/lib/chapters.ts). The header nav and the rail link to it. */
  id: string;
  /** id of the chapter's heading, for aria-labelledby. */
  labelledBy: string;
  className?: string;
  children: ReactNode;
}

/** Every chapter is a <section data-chapter> so the rail can observe it. Nothing else is imposed. */
export const Chapter = ({ id, labelledBy, className = '', children }: ChapterProps) => (
  <section id={id} data-chapter={id} aria-labelledby={labelledBy} className={`relative ${className}`}>
    {children}
  </section>
);
