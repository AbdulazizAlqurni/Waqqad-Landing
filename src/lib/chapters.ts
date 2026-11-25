/** The story's chapters, in reading order. One source of truth for section ids, the header nav and the chapter rail. */
export interface ChapterDef {
  id: string;
  /** Label in the chapter rail. */
  label: string;
  /** Label in the header nav; omitted chapters are not in the header. */
  nav?: string;
  /** Surface of the chapter's first screen, so the rail can pick its colour. */
  tone: 'light' | 'dark';
}

export const CHAPTERS: ChapterDef[] = [
  { id: 'hero', label: 'البداية', tone: 'light' },
  { id: 'challenge', label: 'التحدي', tone: 'light' },
  { id: 'foundation', label: 'الأساس', nav: 'من نحن', tone: 'light' },
  { id: 'method', label: 'المنهج', nav: 'منهجنا', tone: 'dark' },
  { id: 'systems', label: 'الأنظمة', nav: 'أنظمتنا', tone: 'light' },
  { id: 'trust', label: 'عملاؤنا', nav: 'عملاؤنا', tone: 'light' },
  { id: 'services', label: 'الخدمات', nav: 'خدماتنا', tone: 'light' },
  { id: 'finale', label: 'تواصل معنا', tone: 'light' },
];

export const NAV_CHAPTERS = CHAPTERS.filter((c) => c.nav);
