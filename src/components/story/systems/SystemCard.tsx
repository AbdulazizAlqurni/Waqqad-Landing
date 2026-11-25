import { WqIcon } from '@/components/brand/WqIcon';
import { COMING_SOON, type System } from '@/data/systems';
import { WHATSAPP_URL, productUrl } from '@/lib/contact';

/**
 * One system card, shared by the pinned gallery and the vertical list.
 * Ported from the main site's product card: Teal top rule that draws in from the start on hover / focus-within,
 * sector + name at the start, logo tile at the end, headline, description, three chips, two links.
 */
export const SystemCard = ({ system }: { system: System }) => (
  <article className="wq-card wq-card-hover group relative flex h-full flex-col overflow-hidden p-7">
    <span
      aria-hidden
      className="absolute inset-x-0 top-0 h-[3px] origin-right scale-x-0 bg-teal transition-transform duration-300 ease-wq-out group-focus-within:scale-x-100 group-hover:scale-x-100"
    />
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-[14px] font-semibold leading-snug text-teal">{system.sector}</p>
        <h3 className="mt-1 text-[24px] font-semibold leading-[1.35] text-navy">{system.name}</h3>
      </div>
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-navy-100 bg-mist transition-colors duration-300 ease-wq-out group-hover:border-navy-200 group-hover:bg-white">
        <img src={system.logo} alt="" width={36} height={36} className="h-9 w-auto object-contain" loading="lazy" decoding="async" />
      </span>
    </div>

    <p className="mt-4 text-[17px] font-medium leading-[1.6] text-navy">{system.headline}</p>
    <p className="mt-2 text-[15px] leading-[1.8] text-navy-500">{system.description}</p>

    <ul className="mt-5 flex flex-wrap gap-2" aria-label="أبرز الوظائف">
      {system.features.map((f) => (
        <li key={f} className="rounded-lg bg-mist px-3 py-1 text-[13px] font-medium leading-[1.7] text-navy-700">
          {f}
        </li>
      ))}
    </ul>

    <div className="min-h-6 flex-1" aria-hidden />
    <div className="flex items-center justify-between gap-4 border-t border-navy-100 pt-5">
      <a
        href={productUrl(system.slug)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`تعرّف على النظام: ${system.name}`}
        data-card-primary
        className="-m-2 inline-flex min-h-11 items-center gap-2 rounded-lg p-2 text-[15px] font-semibold text-navy transition-colors duration-200 ease-wq-out hover:text-teal"
      >
        تعرّف على النظام
        <WqIcon name="arrow-start" size={18} className="transition-transform duration-200 ease-wq-out group-hover:-translate-x-0.5" />
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="-m-2 inline-flex min-h-11 items-center rounded-lg p-2 text-[14px] font-medium text-navy-500 underline-offset-4 transition-colors duration-200 ease-wq-out hover:text-teal hover:underline"
      >
        اطلب عرضًا توضيحيًا
      </a>
    </div>
  </article>
);

/**
 * The seventh card. `card` is the gallery shape (same footprint as a system card); `banner` is the full-width
 * row used under the vertical list.
 */
export const ComingSoonCard = ({ variant = 'card' }: { variant?: 'card' | 'banner' }) => {
  const chip = <span className="inline-flex rounded-lg bg-white px-3 py-1 text-[13px] font-semibold leading-[1.7] text-teal">{COMING_SOON.chip}</span>;
  const cta = (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-card-primary className="wq-btn-secondary !py-3 !text-[15px]">
      {COMING_SOON.cta}
    </a>
  );

  if (variant === 'banner') {
    return (
      <div className="flex flex-col items-start gap-5 rounded-2xl border border-dashed border-navy-200 bg-mist px-7 py-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
          {chip}
          <p className="text-[16px] leading-[1.7] text-navy">
            <span className="font-semibold">{COMING_SOON.title}</span>
            <span className="text-navy-500">، {COMING_SOON.body}</span>
          </p>
        </div>
        {cta}
      </div>
    );
  }

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-dashed border-navy-200 bg-mist p-7">
      <div>{chip}</div>
      <h3 className="mt-5 text-[24px] font-semibold leading-[1.35] text-navy">{COMING_SOON.title}</h3>
      <p className="mt-2 text-[15px] leading-[1.8] text-navy-500">{COMING_SOON.body}</p>
      <div className="min-h-6 flex-1" aria-hidden />
      <div className="pt-5">{cta}</div>
    </article>
  );
};
