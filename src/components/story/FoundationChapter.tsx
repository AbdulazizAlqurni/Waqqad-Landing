import { useState } from 'react';
import { motion } from 'framer-motion';
import { Chapter } from '@/components/story/Chapter';
import { ChapterHeader } from '@/components/story/ChapterHeader';
import { Pinned } from '@/components/story/Pinned';
import { Reveal } from '@/components/brand/Reveal';
import { WqIcon, type WqIconName } from '@/components/brand/WqIcon';
import { arabicDigits } from '@/lib/format';
import { EASE_WQ, useReduced } from '@/lib/motion';
import { SymbolStage } from './foundation/SymbolStage';
import './FoundationChapter.css';

const BEATS = ['نبدأ من أساس جاهز وموثوق', 'ثم نكيّفه وفق إجراءات منشأتك', 'فتخرج القيمة من البنية'];

const PROMISE =
  'تساعد وقّاد المنظمات السعودية على تحويل أعمالها إلى عمليات رقمية أبسط وأكثر فاعلية، عبر أنظمة عربية تبدأ من أساس جاهز وموثوق، ثم تُكيّف وفق احتياجها، مع دعم يمتد حتى الاستخدام الفعلي.';

const PILLARS: { icon: WqIconName; title: string; body: string }[] = [
  { icon: 'layers', title: 'أساس جاهز، ومرونة لما يهم', body: 'نبدأ من أساس موثوق، ونكيّف ما يؤثر فعلًا في إجراءاتك.' },
  { icon: 'chat', title: 'تجربة عربية صُمّمت من البداية', body: 'الواجهة والتسمية واتجاه الاستخدام صُمّمت للمستخدم العربي.' },
  { icon: 'workflow', title: 'تقنية تُبسّط العمل', body: 'كل خاصية تختصر خطوة، أو توفر وقتًا، أو توضح معلومة.' },
  { icon: 'headset', title: 'دعم يستمر بعد الإطلاق', body: 'التسليم بداية الاستخدام، لا نهاية العلاقة.' },
];

/** The copy column of the pinned scene: header + the three beat lines; the current one is Navy and rises in. */
const BeatList = ({ current, reduce }: { current: number; reduce: boolean }) => (
  <ol className="ch-foundation-beats mt-5 lg:mt-10" role="list">
    {BEATS.map((text, i) => {
      const on = reduce || i === current;
      const upcoming = !reduce && i > current;
      return (
        <motion.li
          key={text}
          className={`ch-foundation-beat ${on ? 'is-on' : ''} ${upcoming ? 'is-upcoming' : ''}`}
          initial={false}
          animate={{ y: upcoming ? 12 : 0 }}
          transition={{ duration: 0.45, ease: EASE_WQ }}
          aria-current={!reduce && i === current ? 'step' : undefined}
        >
          <span className="ch-foundation-beat-index">{arabicDigits(String(i + 1).padStart(2, '0'))}</span>
          <span className="ch-foundation-beat-text">{text}</span>
        </motion.li>
      );
    })}
  </ol>
);

/**
 * Chapter 2 · الأساس والشرارة (من نحن). The brand's own story told by its own logo:
 * a pinned scene in which the approved symbol assembles as the visitor scrolls (tiles = a ready foundation,
 * a teal rule beside it = adaptation, the spark rising and igniting = the value), then the promise and four pillars.
 */
export const FoundationChapter = () => {
  const reduce = useReduced();
  const [current, setCurrent] = useState(0);

  return (
    <Chapter id="foundation" labelledBy="foundation-title">
      <Pinned screens={3.6} className="bg-mist">
        {(progress, pinRef) => (
          <div className={`ch-foundation-scene wq-container flex w-full flex-col justify-center ${reduce ? 'py-16 lg:py-24' : 'flex-1 pt-[calc(var(--header-h)+12px)] pb-5 lg:pt-[calc(var(--header-h)+24px)] lg:pb-8'}`}>
            <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[42fr_58fr] lg:gap-10">
              <div className="ch-foundation-copy order-2 lg:order-1">
                <ChapterHeader still id="foundation-title" eyebrow="من نحن" title="من البنية تخرج الشرارة" />
                <BeatList current={current} reduce={reduce} />
              </div>
              <div className="order-1 lg:order-2">
                <SymbolStage progress={progress} pinRef={pinRef} reduce={reduce} onBeat={setCurrent} />
              </div>
            </div>
          </div>
        )}
      </Pinned>

      <div className="wq-section bg-white">
        <div className="wq-container">
          <Reveal>
            <p className="max-w-[820px] text-[19px] leading-[1.9] text-navy md:text-[21px]">{PROMISE}</p>
          </Reveal>
          <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-14">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} as="li" delay={i * 0.08} className="wq-card flex items-start gap-4 p-6">
                <span className="wq-icon-tile h-11 w-11">
                  <WqIcon name={p.icon} size={22} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-semibold leading-[1.45] text-navy">{p.title}</h3>
                  <p className="mt-1 text-[15px] leading-[1.75] text-navy-500">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Chapter>
  );
};
