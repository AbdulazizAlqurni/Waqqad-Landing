import { Chapter } from '@/components/story/Chapter';
import { ChapterHeader } from '@/components/story/ChapterHeader';
import { Reveal } from '@/components/brand/Reveal';
import { WqIcon } from '@/components/brand/WqIcon';
import { SERVICES, TECH } from '@/data/services';
import { WHATSAPP_URL } from '@/lib/contact';

/** Chapter 6 · services: four service cards, then the quiet strip of technology providers. */
export const ServicesChapter = () => (
  <Chapter id="services" labelledBy="services-title" className="bg-white wq-section">
    <div className="wq-container">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <ChapterHeader
          id="services-title"
          eyebrow="خدماتنا"
          title="حين لا يكفي نظام جاهز"
          lead="نطوّر معك منتجًا رقميًا يبدأ من احتياج واضح."
        />
        <Reveal delay={0.1} className="shrink-0">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="wq-btn-secondary">
            شاركنا فكرتك
          </a>
        </Reveal>
      </div>

      <ul aria-label="خدمات وقّاد" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.06} className="h-full">
            {/* The card is an inner element: Reveal leaves an inline transform on the li, which would beat the hover lift. */}
            <div className="wq-card wq-card-hover group h-full p-7">
              <span className="wq-icon-tile h-12 w-12">
                <WqIcon name={s.icon} />
              </span>
              <h3 className="mt-5 text-[19px] font-semibold leading-[1.45] text-navy">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.8] text-navy-500">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      {/* Technology providers: a quiet strip. Mist tiles, no borders heavier than navy-100, logos muted until hovered. */}
      <div className="mt-16 border-t border-navy-100 pt-12 lg:mt-20 lg:pt-14">
        <Reveal className="max-w-[760px]">
          <h3 className="wq-eyebrow">البنية التقنية</h3>
          <p className="mt-3 text-[17px] leading-[1.85] text-navy-700">
            نبني على مزودين عالميين ومحليين لأداء مستقر وحماية للبيانات، مع خيار الاستضافة داخل المملكة.
          </p>
        </Reveal>
        <ul aria-label="مزودو البنية التقنية" className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {TECH.map((t, i) => (
            <Reveal
              as="li"
              key={t.name}
              delay={i * 0.04}
              className="group flex flex-col items-center rounded-2xl bg-mist px-4 py-5 text-center"
            >
              <span className="flex h-9 items-center justify-center">
                <img
                  src={t.logo}
                  alt={t.name}
                  width={120}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="wq-logo-quiet h-9 w-auto max-w-[112px] select-none object-contain"
                />
              </span>
              <span className="mt-3 text-[13px] font-medium leading-[1.5] text-navy-500">{t.label}</span>
              {t.local && (
                <span className="mt-2 rounded-md bg-teal-50 px-2 py-0.5 text-[12px] font-semibold leading-[1.6] text-navy">محلي</span>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  </Chapter>
);
