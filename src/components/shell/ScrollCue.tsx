/** PLACEHOLDER (Shell agent): a quiet "مرّر لتقرأ القصة" cue at the hero's bottom edge that fades once the visitor scrolls. */
export const ScrollCue = ({ targetId }: { targetId: string }) => (
  <a href={`#${targetId}`} className="absolute bottom-6 start-1/2 z-[2] -translate-x-1/2 text-[14px] font-medium text-navy-500 rtl:translate-x-1/2">
    مرّر لتقرأ القصة
  </a>
);
