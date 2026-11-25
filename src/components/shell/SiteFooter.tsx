import logoOnDark from '@/assets/brand/waqqad-logo-horizontal-on-dark.svg';
import { NAV_CHAPTERS } from '@/lib/chapters';
import {
  CITY,
  CR_CERTIFICATE_URL,
  MOC_LOGO_URL,
  EMAIL,
  LEGAL_NAME,
  LINKEDIN_URL,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
  X_URL,
  productUrl,
} from '@/lib/contact';
import { arabicDigits } from '@/lib/format';
import { SYSTEMS } from '@/data/systems';

const heading = 'text-[15px] font-semibold text-white';
const link = 'inline-block py-1 text-[15px] text-white/75 transition-colors duration-200 hover:text-white';

/**
 * Site footer on Navy: the on-dark logo and tagline, the chapter anchors, the six systems (product pages on
 * waqqad.sa, opened in a new tab), contact channels with the Commercial Registration badge, and the legal line.
 * Teal is not used for text here (it fails contrast on Navy); white at reduced opacity does that job.
 */
export const SiteFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-navy text-white">
      <div className="wq-container py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#hero" aria-label="وَقّاد، بداية الصفحة" className="inline-block rounded-md">
              <img src={logoOnDark} alt="وَقّاد" width={150} height={71} className="h-auto w-[150px]" />
            </a>
            <p className="mt-6 text-[17px] font-medium text-white">تحويل التقنية إلى قيمة ملموسة</p>
            <p className="mt-2 max-w-[320px] text-[15px] leading-[1.8] text-white/70">
              شركة تقنية سعودية تطوّر أنظمة وتطبيقات عربية بمرونة تناسب احتياج منشأتك.
            </p>
          </div>

          <nav aria-label="أقسام الصفحة">
            <p className={heading}>الأقسام</p>
            <ul className="mt-3 space-y-1.5">
              {NAV_CHAPTERS.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className={link}>
                    {c.nav}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="أنظمة وقّاد">
            <p className={heading}>الأنظمة</p>
            <ul className="mt-3 space-y-1.5">
              {SYSTEMS.map((s) => (
                <li key={s.slug}>
                  <a href={productUrl(s.slug)} target="_blank" rel="noopener noreferrer" className={link}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={heading}>تواصل معنا</p>
            <ul className="mt-3 space-y-1.5">
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={link}>
                  واتساب: <span className="wq-num">{WHATSAPP_NUMBER}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={link}>
                  <span className="wq-num">{EMAIL}</span>
                </a>
              </li>
              <li className="flex gap-5">
                <a href={X_URL} target="_blank" rel="noopener noreferrer" className={link}>
                  إكس
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={link}>
                  لينكدإن
                </a>
              </li>
            </ul>

            <a
              href={CR_CERTIFICATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-4 py-3 transition-colors duration-200 hover:bg-mist"
              aria-label="موثّق في وزارة التجارة: عرض السجل التجاري"
            >
              <img src={MOC_LOGO_URL} alt="وزارة التجارة" width={96} height={36} className="h-9 w-auto" loading="lazy" />
              <span className="text-[13px] font-medium leading-tight text-navy">
                موثّق في
                <br />
                وزارة التجارة
              </span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-6 text-[14px] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {arabicDigits(year)} {LEGAL_NAME}. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6">
            <p>صُنع في {CITY}</p>
            <a href="#hero" className="inline-block py-1 text-white/75 transition-colors duration-200 hover:text-white">
              العودة إلى الأعلى
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
