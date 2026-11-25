import type { ReactNode } from 'react';
import { WqIcon, type WqIconName } from '@/components/brand/WqIcon';
import { arabicDigits } from '@/lib/format';

/* Chapter 3 · method: one small interface vignette per step (sample data only, white card on Navy).
   Every word is real DOM text; icons are decorative; colours are Navy tints, Mist, Teal-50 and success only. */

type ChipTone = 'done' | 'progress' | 'adapted' | 'gap';

const CHIP: Record<ChipTone, string> = {
  done: 'bg-success/10 text-success',
  progress: 'bg-mist text-navy-700',
  adapted: 'bg-teal-50 text-navy',
  gap: 'bg-navy-100 text-navy-700',
};

const Chip = ({ children, tone = 'done', icon }: { children: ReactNode; tone?: ChipTone; icon?: WqIconName }) => (
  <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-0.5 text-[12px] font-semibold leading-[1.6] ${CHIP[tone]}`}>
    {icon && <WqIcon name={icon} size={14} />}
    {children}
  </span>
);

/** Header row of a vignette: title 16px semibold Navy, meta 13px navy-500, navy-100 rule. */
const SceneTitle = ({ title, meta }: { title: string; meta: ReactNode }) => (
  <div className="mb-4 flex items-center justify-between gap-3 border-b border-navy-100 pb-3">
    <p className="text-[16px] font-semibold leading-snug text-navy">{title}</p>
    <span className="text-[13px] leading-snug text-navy-500">{meta}</span>
  </div>
);

/* ── 01 نفهم · خريطة الإجراء الحالي ─────────────────────────────────────────── */

const FLOW: { label: string; icon: WqIconName }[] = [
  { label: 'الطلب', icon: 'document' },
  { label: 'المراجعة', icon: 'search' },
  { label: 'الاعتماد', icon: 'clipboard-check' },
  { label: 'الصرف', icon: 'wallet' },
];
const GAP_AFTER = 1; // the connector after node index 1 (المراجعة → الاعتماد) carries the gap marker

const FlowNode = ({ label, icon }: { label: string; icon: WqIconName }) => (
  <li className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-mist px-2.5 py-1.5 text-[13px] font-semibold leading-[1.6] text-navy">
    <WqIcon name={icon} size={16} className="text-navy-500" />
    {label}
  </li>
);

const GapMarker = () => (
  <Chip tone="gap" icon="alert">
    فجوة: متابعة يدوية
  </Chip>
);

const SceneUnderstand = () => (
  <div>
    <SceneTitle title="خريطة الإجراء الحالي" meta={`${arabicDigits(4)} خطوات`} />

    {/* Phones: a vertical flow (reads top → bottom). sm+: a horizontal flow that reads right → left. */}
    <ol className="flex flex-col sm:hidden" aria-label="سير الإجراء الحالي">
      {FLOW.map((n, i) => (
        <FlowStep key={n.label} index={i} vertical {...n} />
      ))}
    </ol>
    <ol className="hidden items-center pb-10 sm:flex" aria-label="سير الإجراء الحالي">
      {FLOW.map((n, i) => (
        <FlowStep key={n.label} index={i} {...n} />
      ))}
    </ol>

    <dl className="mt-4 space-y-2 border-t border-navy-100 pt-4 text-[14px] leading-[1.7]">
      <div className="flex gap-3">
        <dt className="w-[64px] shrink-0 text-navy-500">الأدوار</dt>
        <dd className="text-navy">مشرف، محاسب، منسق</dd>
      </div>
      <div className="flex gap-3">
        <dt className="w-[64px] shrink-0 text-navy-500">المصادر</dt>
        <dd className="text-navy">إكسل، واتساب، ورق</dd>
      </div>
      <div className="flex gap-3">
        <dt className="w-[64px] shrink-0 text-navy-500">الهدف</dt>
        <dd className="text-navy">تقرير شهري من مصدر واحد</dd>
      </div>
    </dl>
  </div>
);

/** One node plus the connector that follows it (none after the last). The connector after node 1 carries the gap marker. */
const FlowStep = ({ index, label, icon, vertical = false }: { index: number; label: string; icon: WqIconName; vertical?: boolean }) => {
  const last = index === FLOW.length - 1;
  const gap = index === GAP_AFTER;
  if (vertical) {
    return (
      <>
        <FlowNode label={label} icon={icon} />
        {!last && (
          <li aria-hidden className="flex items-center gap-3 ps-[19px]">
            <span className="block h-7 w-[1.5px] bg-navy-200" />
            {gap && <GapMarker />}
          </li>
        )}
      </>
    );
  }
  return (
    <>
      <FlowNode label={label} icon={icon} />
      {!last && (
        <li aria-hidden className="relative h-6 min-w-[18px] flex-1">
          <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-navy-200" />
          {gap && (
            <span className="absolute start-1/2 top-full mt-2 translate-x-1/2">
              <GapMarker />
            </span>
          )}
        </li>
      )}
    </>
  );
};

/* ── 02 نكيّف · إعداد النظام لجمعيتك ───────────────────────────────────────── */

const MODULES: { name: string; state: string; tone: ChipTone; icon: WqIconName }[] = [
  { name: 'العضويات', state: 'جاهز', tone: 'done', icon: 'modules' },
  { name: 'التبرعات', state: 'جاهز', tone: 'done', icon: 'modules' },
  { name: 'التقارير', state: 'جاهز', tone: 'done', icon: 'modules' },
  { name: 'نموذج تسجيل المستفيدين', state: 'مُكيّف لجمعيتك', tone: 'adapted', icon: 'sliders' },
];

const SceneAdapt = () => (
  <div>
    <SceneTitle title="إعداد النظام لجمعيتك" meta={`${arabicDigits(4)} وحدات`} />
    <ul className="divide-y divide-navy-100">
      {MODULES.map((m) => (
        <li key={m.name} className="flex items-center justify-between gap-3 py-3">
          <span className="flex items-center gap-3 text-[15px] leading-[1.6] text-navy">
            <WqIcon name={m.icon} size={20} className={m.tone === 'adapted' ? 'shrink-0 text-navy' : 'shrink-0 text-navy-500'} />
            {m.name}
          </span>
          <Chip tone={m.tone}>{m.state}</Chip>
        </li>
      ))}
    </ul>
  </div>
);

/* ── 03 نفعّل · الإطلاق والمتابعة ───────────────────────────────────────────── */

const LAUNCH: { step: string; state: string; tone: ChipTone; icon: WqIconName }[] = [
  { step: 'تدريب المستخدمين', state: 'مكتمل', tone: 'done', icon: 'check-circle' },
  { step: 'الإطلاق المرحلي', state: 'قيد التنفيذ', tone: 'progress', icon: 'clock' },
  { step: 'متابعة الاستخدام', state: 'مستمر', tone: 'adapted', icon: 'refresh' },
];

const SceneActivate = () => (
  <div>
    <SceneTitle title="الإطلاق والمتابعة" meta="متابعة" />
    <ul className="divide-y divide-navy-100">
      {LAUNCH.map((l) => (
        <li key={l.step} className="flex items-center justify-between gap-3 py-2.5">
          <span className="flex items-center gap-3 text-[15px] leading-[1.6] text-navy">
            <WqIcon name={l.icon} size={20} className={l.tone === 'done' ? 'shrink-0 text-success' : 'shrink-0 text-navy-500'} />
            {l.step}
          </span>
          <Chip tone={l.tone}>{l.state}</Chip>
        </li>
      ))}
    </ul>
    <div className="mt-3 h-[1.5px] w-full bg-navy-100" aria-hidden>
      <div className="h-full w-2/3 bg-teal" />
    </div>

    <div className="mt-5 space-y-2.5">
      <p className="max-w-[88%] rounded-2xl rounded-ss-md bg-mist px-4 py-2.5 text-[14px] leading-[1.7] text-navy">
        نحتاج حقلًا لرقم الهوية في نموذج التسجيل.
      </p>
      <div className="flex justify-end">
        <p className="max-w-[88%] rounded-2xl rounded-se-md bg-navy px-4 py-2.5 text-[14px] leading-[1.7] text-white">
          أضفناه، وهو ظاهر الآن في النموذج. ونتابع معكم الاستخدام في الأسابيع الأولى.
        </p>
      </div>
      <div className="flex justify-end">
        <Chip tone="done" icon="check-circle">
          تم
        </Chip>
      </div>
    </div>
  </div>
);

export interface Vignette {
  /** The title shown in the scene header (also what the e2e asserts). */
  title: string;
  Scene: () => JSX.Element;
}

export const VIGNETTES: Vignette[] = [
  { title: 'خريطة الإجراء الحالي', Scene: SceneUnderstand },
  { title: 'إعداد النظام لجمعيتك', Scene: SceneAdapt },
  { title: 'الإطلاق والمتابعة', Scene: SceneActivate },
];
