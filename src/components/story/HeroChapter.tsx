import { useEffect, useRef } from 'react';
import { SYMBOL_LIGHT } from '@/brand/logos';
import { init } from '@/brand/waqqad-hero.mjs';
import { WHATSAPP_URL } from '@/lib/contact';
import { ScrollCue } from '@/components/shell/ScrollCue';

// Approved homepage hero (Hero Lab round 2: A1 · The Spark, light, open). Copy is fixed by the brand.
const COPY = {
  eyebrow: 'شريك سعودي للتشغيل والتحول الرقمي',
  title: 'التقنية، كما يحتاجها عملك',
  lead: 'أنظمة إدارية وتطبيقات عربية تبدأ من أساس جاهز وموثوق، ثم نكيّفها وفق إجراءات منشأتك—لتبدأ أسرع، وتعمل ببساطة، وتحقق قيمة ملموسة.',
  primary: 'تحدث معنا عن احتياجك',
  secondary: 'اقرأ القصة',
};

/**
 * Chapter 0 · The Spark. The symbol on its 45° construction grid: the approved logo entrance plays on load,
 * the grid draws out from the symbol, and the spark ignites when the pointer comes near it.
 * Behaviour lives in src/brand/waqqad-hero.mjs (approved hero component v1.0.1); styles in waqqad-hero.css.
 */
export const HeroChapter = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current ? init(ref.current) : null;
    return () => hero?.destroy();
  }, []);

  return (
    <section
      ref={ref}
      id="hero"
      data-chapter="hero"
      className="wq-hero"
      aria-labelledby="wq-hero-title"
      dir="rtl"
      style={{
        ['--wq-hero-header-h' as string]: 'var(--header-h)',
        ['--wq-hero-gutter' as string]: 'max(24px, calc((100% - 1152px) / 2))',
      }}
    >
      <div className="wq-hero__copy">
        <p className="wq-hero__eyebrow wq-hero__reveal">{COPY.eyebrow}</p>
        <h1 className="wq-hero__title" id="wq-hero-title">{COPY.title}</h1>
        <p className="wq-hero__lead wq-hero__reveal">{COPY.lead}</p>
        <div className="wq-hero__actions wq-hero__reveal">
          <a className="wq-hero__btn wq-hero__btn--primary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            {COPY.primary}
          </a>
          <a className="wq-hero__btn wq-hero__btn--secondary" href="#challenge">
            {COPY.secondary}
          </a>
        </div>
      </div>
      <div className="wq-hero__stage">
        <svg className="wq-hero__grid" aria-hidden="true" focusable="false" />
        <div className="wq-hero__symbol" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SYMBOL_LIGHT }} />
      </div>
      <ScrollCue targetId="challenge" />
    </section>
  );
};
