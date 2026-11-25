import { LiveLogo } from '@/components/brand/LiveLogo';
import { NAV_CHAPTERS } from '@/lib/chapters';
import { WHATSAPP_URL } from '@/lib/contact';

/** PLACEHOLDER (Shell agent): fixed white header, live logo at the start, chapter links, one primary action, reading progress. */
export const Navigation = () => (
  <>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-white focus:p-4 focus:text-navy">
      انتقل إلى المحتوى الرئيسي
    </a>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-white">
      <div className="wq-container flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
        <LiveLogo width={132} />
        <nav aria-label="التنقل الرئيسي" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_CHAPTERS.map((c) => (
              <li key={c.id}><a href={`#${c.id}`} className="py-2 text-[16px] font-medium text-navy hover:text-teal">{c.nav}</a></li>
            ))}
          </ul>
        </nav>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="wq-btn-primary hidden !px-5 !py-3 !text-[15px] sm:inline-flex">تحدث معنا</a>
      </div>
    </header>
  </>
);
