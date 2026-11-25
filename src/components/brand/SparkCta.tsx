import { useEffect, useRef } from 'react';
import { Reveal } from '@/components/brand/Reveal';
import { SYMBOL_DARK } from '@/brand/logos';
import gridTile from '@/assets/brand/construction-grid-tile-on-navy.svg';

interface Action {
  label: React.ReactNode;
  href: string;
  external?: boolean;
}

interface SparkCtaProps {
  title: string;
  body: string;
  primary: Action;
  secondary?: Action;
  titleId?: string;
}

const linkProps = (a: Action) => (a.external ? { target: '_blank', rel: 'noopener noreferrer' } : {});

/**
 * The closing call to action: a Navy panel on the construction grid with the live symbol.
 * When the pointer enters the panel (or a button takes focus, or on tap) the spark ignites
 * with the approved Ignite motion, and settles when it leaves. Only the spark moves.
 */
export const SparkCta = ({ title, body, primary, secondary, titleId }: SparkCtaProps) => {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = panel.current;
    const svg = el?.querySelector<SVGSVGElement>('svg.wq');
    if (el && svg && window.WaqqadSymbol) window.WaqqadSymbol.bind(el, svg);
  }, []);

  return (
    <Reveal>
      <div
        ref={panel}
        className="rounded-3xl bg-navy px-6 pb-14 pt-12 text-center text-white md:px-12 md:pb-20 md:pt-16"
        style={{ backgroundImage: `url(${gridTile})`, backgroundSize: '96px 96px' }}
      >
        <div className="mx-auto w-14 md:w-16" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SYMBOL_DARK }} />
        <h2 id={titleId} className="mt-6 text-[28px] font-semibold leading-[1.3] md:text-[40px]">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-[560px] text-[17px] leading-[1.85] text-white/80 md:text-[19px]">{body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={primary.href} {...linkProps(primary)} className="wq-btn-on-dark">
            {primary.label}
          </a>
          {secondary && (
            <a href={secondary.href} {...linkProps(secondary)} className="wq-btn-ghost-on-dark">
              {secondary.label}
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
};
