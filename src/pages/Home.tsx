import { Navigation } from '@/components/shell/Navigation';
import { ChapterRail } from '@/components/shell/ChapterRail';
import { SiteFooter } from '@/components/shell/SiteFooter';
import { HeroChapter } from '@/components/story/HeroChapter';
import { ChallengeChapter } from '@/components/story/ChallengeChapter';
import { FoundationChapter } from '@/components/story/FoundationChapter';
import { MethodChapter } from '@/components/story/MethodChapter';
import { SystemsChapter } from '@/components/story/SystemsChapter';
import { TrustChapter } from '@/components/story/TrustChapter';
import { ServicesChapter } from '@/components/story/ServicesChapter';
import { FinaleChapter } from '@/components/story/FinaleChapter';

/**
 * The home page is one story read by scrolling (docs/STORY.md):
 * the spark → the challenge → the foundation and the spark → the method → the systems → trust → services → the invitation.
 */
const Home = () => (
  <div className="min-h-screen">
    <Navigation />
    <ChapterRail />
    <main id="main-content">
      <HeroChapter />
      <ChallengeChapter />
      <FoundationChapter />
      <MethodChapter />
      <SystemsChapter />
      <TrustChapter />
      <ServicesChapter />
      <FinaleChapter />
    </main>
    <SiteFooter />
  </div>
);

export default Home;
