import { useEffect, useRef } from 'react';
import { HORIZONTAL_LIVE } from '@/brand/logos';

interface LiveLogoProps {
  /** Rendered width in px. The horizontal lockup's minimum is 120 px. */
  width?: number;
  className?: string;
  onClick?: () => void;
}

/**
 * The header logo: the approved horizontal lockup whose symbol is the live symbol.
 * Hover, focus or tap ignites the spark (approved Ignite motion), leaving settles it.
 * Only the spark moves; the tiles and the name never do.
 */
export const LiveLogo = ({ width = 140, className = '', onClick }: LiveLogoProps) => {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (ref.current && window.WaqqadSymbol) window.WaqqadSymbol.bind(ref.current);
  }, []);

  return (
    <a
      ref={ref}
      href="#hero"
      onClick={onClick}
      aria-label="وَقّاد، بداية الصفحة"
      className={`block shrink-0 leading-[0] [&>svg]:h-auto [&>svg]:w-full ${className}`}
      style={{ width }}
      dangerouslySetInnerHTML={{ __html: HORIZONTAL_LIVE }}
    />
  );
};
