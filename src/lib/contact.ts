// Waqqad contact channels (one source for every chapter).
export const WHATSAPP_NUMBER = '+966 53 849 3402';
export const WHATSAPP_URL = 'https://wa.me/966538493402';
export const EMAIL = 'info@waqqad.sa';
export const X_URL = 'https://x.com/Waqqad_sa';
export const LINKEDIN_URL = 'https://linkedin.com/company/tekno-waqqad';
/** Files served from public/. BASE_URL keeps them correct when the site is built with a non-root base. */
const PUBLIC = import.meta.env.BASE_URL;
export const CR_CERTIFICATE_URL = `${PUBLIC}docs/cr-certificate.pdf`;
export const MOC_LOGO_URL = `${PUBLIC}moc-logo.png`;
export const LEGAL_NAME = 'مؤسسة تيكنو وقّاد';
export const CITY = 'حفر الباطن';

/** The product pages live on the main site; this landing page links to them. */
export const SITE_URL = 'https://waqqad.sa';
export const productUrl = (slug: string) => `${SITE_URL}/${slug}`;
