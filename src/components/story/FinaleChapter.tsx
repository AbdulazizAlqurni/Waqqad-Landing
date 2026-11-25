import { Chapter } from '@/components/story/Chapter';
import { ChapterHeader } from '@/components/story/ChapterHeader';

/** PLACEHOLDER: see docs/STORY.md § "finale". The assigned agent replaces this file. */
export const FinaleChapter = () => (
  <Chapter id="finale" labelledBy="finale-title" className="wq-section bg-white">
    <div className="wq-container">
      <ChapterHeader id="finale-title" eyebrow="تواصل معنا" title="شاركنا التحدي أو الفكرة" />
    </div>
  </Chapter>
);
