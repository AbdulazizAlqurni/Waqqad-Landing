import { Chapter } from '@/components/story/Chapter';
import { ChapterHeader } from '@/components/story/ChapterHeader';

/** PLACEHOLDER: see docs/STORY.md § "foundation". The assigned agent replaces this file. */
export const FoundationChapter = () => (
  <Chapter id="foundation" labelledBy="foundation-title" className="wq-section bg-white">
    <div className="wq-container">
      <ChapterHeader id="foundation-title" eyebrow="من نحن" title="من البنية تخرج الشرارة" />
    </div>
  </Chapter>
);
