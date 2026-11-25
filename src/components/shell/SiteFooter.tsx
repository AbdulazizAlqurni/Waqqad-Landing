import { EMAIL, LEGAL_NAME } from '@/lib/contact';
/** PLACEHOLDER (Shell agent): Navy footer with the on-dark logo, chapter links, systems, contact, CR badge. */
export const SiteFooter = () => (
  <footer className="bg-navy py-12 text-white"><div className="wq-container text-[14px] text-white/70">© {LEGAL_NAME} · <span className="wq-num">{EMAIL}</span></div></footer>
);
