import { Chapter } from '@/components/story/Chapter';
import { ChapterHeader } from '@/components/story/ChapterHeader';

/** PLACEHOLDER: see docs/STORY.md § "challenge". The assigned agent replaces this file. */
export const ChallengeChapter = () => (
  <Chapter id="challenge" labelledBy="challenge-title" className="wq-section bg-white">
    <div className="wq-container">
      <ChapterHeader id="challenge-title" eyebrow="الواقع اليوم" title="العمل يسير… لكن بجهد أكبر مما ينبغي" />
    </div>
  </Chapter>
);
