import { useEffect, useRef } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { Chapter } from '@/components/story/Chapter';
import { ChapterHeader } from '@/components/story/ChapterHeader';
import { Reveal } from '@/components/brand/Reveal';
import { WqIcon } from '@/components/brand/WqIcon';
import { CLIENTS } from '@/data/clients';
import { SYSTEMS } from '@/data/systems';
import { CR_CERTIFICATE_URL, MOC_LOGO_URL } from '@/lib/contact';
import { arabicDigits } from '@/lib/format';
import { EASE_WQ, useReduced } from '@/lib/motion';
import './TrustChapter.css';

/* The only counts the story allows (docs/STORY.md §1), derived from the data so they can never drift. */
const COUNTS = [
  { value: CLIENTS.length, label: 'جهة' },
  { value: SYSTEMS.length, label: 'أنظمة' },
  { value: new Set(CLIENTS.map((c) => c.sector)).size, label: 'قطاعات' },
];

/** A number that ticks up once, in Arabic-Indic numerals, when it scrolls into view (final value at once under reduced motion). */
const CountUp = ({ value }: { value: number }) => {
  const reduce = useReduced();
  const span = useRef<HTMLSpanElement>(null);
  const inView = useInView(span, { once: true, margin: '0px 0px -10% 0px' });
  const final = arabicDigits(value);

  useEffect(() => {
    const el = span.current;
    if (!el || reduce || !inView) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: EASE_WQ,
      onUpdate: (v) => {
        el.textContent = arabicDigits(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <>
      <span ref={span} className="ch-trust-count" aria-hidden="true">
        {reduce ? final : arabicDigits(0)}
      </span>
      <span className="sr-only">{final}</span>
    </>
  );
};

const HIDDEN = { opacity: 0, y: 14 };
const SHOWN = { opacity: 1, y: 0 };

/** Chapter 5 · trust: three counts tick up, twelve logos settle onto the construction grid, two verification badges. */
export const TrustChapter = () => {
  const reduce = useReduced();

  return (
    <Chapter id="trust" labelledBy="trust-title" className="bg-mist wq-section">
      <div className="wq-container">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <ChapterHeader
            id="trust-title"
            eyebrow="عملاؤنا"
            title="جهات من قطاعات مختلفة وثقت بوقّاد"
            lead="جمعيات أهلية، وجهات صحية، ومراكز تدريب، ومنشآت تجارية."
          />
          <Reveal delay={0.1} className="shrink-0">
            <ul aria-label="وقّاد بالأرقام" className="flex items-end gap-8 sm:gap-12 lg:gap-14">
              {COUNTS.map((c) => (
                <li key={c.label} className="flex min-w-[64px] flex-col items-start">
                  <span className="text-[52px] font-semibold leading-none text-navy md:text-[60px] lg:text-[64px]">
                    <CountUp value={c.value} />
                  </span>
                  <span className="mt-3 text-[16px] font-medium leading-snug text-navy-700">{c.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* The logos settle onto the structure: a faint 45° grid behind a calm 6 / 4 / 2 column grid of white cards. */}
        <div className="ch-trust-grid mt-12 rounded-3xl p-4 sm:p-6 lg:mt-14">
          <ul aria-label="عملاء وقّاد" className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 lg:grid-cols-6">
            {CLIENTS.map((c, i) => (
              <motion.li
                key={c.name}
                className="group wq-card flex h-32 flex-col items-center justify-center px-3 py-3 text-center"
                initial={reduce ? false : HIDDEN}
                whileInView={SHOWN}
                viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                transition={{ duration: 0.45, delay: reduce ? 0 : i * 0.04, ease: EASE_WQ }}
              >
                <span className="flex h-14 w-full items-center justify-center">
                  <img
                    src={c.logo}
                    alt={c.name}
                    width={160}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="wq-logo-quiet h-auto max-h-14 w-auto max-w-[82%] select-none object-contain"
                  />
                </span>
                <span className="mt-2 line-clamp-2 text-[13px] leading-[1.5] text-navy-500">{c.name}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Verification: exactly these two badges (anything more would be a claim). */}
        <Reveal delay={0.1}>
          <ul aria-label="التوثيق والاستضافة" className="mt-10 flex flex-wrap items-center gap-3 lg:mt-12">
            <li>
              <a
                href={CR_CERTIFICATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-3 rounded-full border border-navy-100 bg-white py-2 pe-6 ps-3 text-[15px] font-medium text-navy transition-colors duration-200 ease-wq-out hover:border-navy-200 hover:bg-white"
              >
                <img src={MOC_LOGO_URL} alt="وزارة التجارة" width={96} height={36} loading="lazy" className="h-9 w-auto object-contain" />
                <span>
                  موثّق في وزارة التجارة
                  <span className="sr-only"> (شهادة السجل التجاري، تُفتح في نافذة جديدة)</span>
                </span>
              </a>
            </li>
            <li>
              <span className="inline-flex min-h-[52px] items-center gap-3 rounded-full border border-navy-100 bg-white py-2 pe-6 ps-2 text-[15px] font-medium text-navy">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-navy">
                  <WqIcon name="location" size={20} />
                </span>
                خيار الاستضافة داخل المملكة
              </span>
            </li>
          </ul>
        </Reveal>
      </div>
    </Chapter>
  );
};
