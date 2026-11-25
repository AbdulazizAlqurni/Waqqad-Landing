import { Reveal } from '@/components/brand/Reveal';

interface ChapterHeaderProps {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  onDark?: boolean;
  className?: string;
  /** Skip the rise-in (for headers inside scrubbed scenes, which animate themselves). */
  still?: boolean;
}

/** One heading pattern for every chapter: Teal eyebrow, Navy headline, optional lead. RTL, start-aligned. */
export const ChapterHeader = ({ id, eyebrow, title, lead, onDark = false, className = '', still = false }: ChapterHeaderProps) => {
  const body = (
    <>
      <p className={onDark ? 'text-[15px] font-semibold leading-snug text-white/70' : 'wq-eyebrow'}>{eyebrow}</p>
      <h2 id={id} className={`mt-3 text-[30px] font-semibold leading-[1.3] md:text-[36px] lg:text-[40px] ${onDark ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {lead && <p className={`mt-4 text-[17px] leading-[1.85] md:text-[19px] ${onDark ? 'text-white/80' : 'text-navy-700'}`}>{lead}</p>}
    </>
  );
  const cls = `max-w-[760px] ${className}`;
  return still ? <div className={cls}>{body}</div> : <Reveal className={cls}>{body}</Reveal>;
};
