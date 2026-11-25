# وقّاد · الصفحة الرئيسية كقصة تُقرأ بالتمرير — The story bible

This document is the contract for everyone building a chapter of the Waqqad home page.
Read it fully before touching code. Then read `docs/ENGINEERING.md` for the technical contract.

## 1. Who Waqqad is (the facts you may use)

- **وقّاد / Waqqad** (legal name مؤسسة تيكنو وقّاد, Hafr Al-Batin) is a Saudi partner for operations and digital
  transformation: Arabic administrative systems and apps that **start from a ready, trusted foundation, then are adapted
  to the institution's own procedures**, with support that continues after launch.
- Audience: boards, executive directors and procurement officers of Saudi charities (جمعيات أهلية), health bodies,
  universities and training centres, and private businesses. The page must look **trustworthy enough for a board to sign**.
- Method (approved): **نفهم، نكيّف، نفعّل** (understand, adapt, activate).
- Six systems (link to `https://waqqad.sa/<slug>` via `productUrl()`):
  | slug | name | sector | headline | features |
  |---|---|---|---|---|
  | makoom | نظام مَعكم | الجمعيات الأهلية | نظام واضح يواكب عمل جمعيتك | العضويات · التبرعات · التقارير |
  | mosaed | نظام مُساعد | الإدارة المدرسية | إدارة أوضح، ووقت أكبر للتعليم | التحضير · الغياب · الجداول |
  | hafez | نظام حافظ | حلقات التحفيظ | متابعة أوضح للحفظ والإتقان | الحفظ · الخطط · الإتقان |
  | oboor | نظام عُبور | الفعاليات والتذاكر | تذاكر ودخول منظّم لفعالياتك | رموز QR · فئات التذاكر · تقارير لحظية |
  | miqdar | نظام مِقدار | التكاليف والمخزون | تكلفة أوضح، ومخزون تحت المتابعة | المقادير · المخزون · هامش الربح |
  | masar | نظام مسار | القبول والتسجيل | رحلة قبول أسهل للطلاب والوكالات | التسجيل · المعاهد · المصاريف |
  Full descriptions are in `src/data/systems.ts`. A seventh card "قريبًا: نظام جديد لقطاع جديد، يُبنى الآن على الأساس نفسه."
- Twelve client logos in `src/assets/clients/` (names in `src/data/clients.ts`): charities, health, training, business.
- Four services: تطوير الأنظمة الخاصة · تطبيقات الجوال · المواقع وتجربة الاستخدام · استشارات التحول الرقمي.
- Tech providers (quiet strip): Massaar (استضافة داخل المملكة, "محلي"), AWS, Microsoft, PythonAnywhere, Dnet, Namecheap.
- Contact: WhatsApp +966 53 849 3402, info@waqqad.sa, X @Waqqad_sa, LinkedIn. Verified in وزارة التجارة (CR badge).
- **Never invent numbers, clients, awards or claims.** The only counts allowed: ١٢ جهة · ٦ أنظمة · ٤ قطاعات · ٣ مراحل.

## 2. Brand rules that bind every chapter (from the brand skill)

- Colours: **Navy #0B1F3A** leads; **White / Mist #F3F5F8** breathe; **Teal #007C91** is functional (eyebrows, rules,
  links, chips, drawn lines). **Amber #F2A93B appears ONLY inside the logo spark.** Never as text, button, chip, chart, glow.
  Proportions ≈ 60% white/mist, 30% navy, 10% teal.
- Teal text on Navy fails contrast: on Navy use white text; teal only for rules/fills behind white text.
- Type: IBM Plex Sans Arabic (400/500/600) for Arabic; IBM Plex Sans for Latin, numbers (`.wq-num`), emails, URLs.
  Nothing heavier than 600. Arabic-Indic numerals in Arabic copy (`arabicDigits()`), Latin digits inside `.wq-num`.
- RTL: `dir="rtl"` page. Use logical properties (`start/end`, `ms-/me-/ps-/pe-`, `inset-inline-start`). "Forward" in a
  horizontal sequence is **right → left**.
- The logo: place the supplied files (`src/brand/logos.ts` inline strings, `src/assets/brand/*.svg`). Never redraw,
  retype, recolour, rotate, stretch, add shadows/glows, or rearrange. The flame belongs to motion only; the still logo is
  always the diamond. On hover/focus/tap/in-view the spark may **Ignite** via `window.WaqqadSymbol` (0.38 s in, burn
  loops, 0.5 s settle). **The three Navy tiles never move on hover.** Entrance-type motion (tiles pop in, spark rises and
  warms) is approved and may be driven by scroll in Chapter 2 only.
- The 45° construction grid (hairlines at 45°, `public/grid-tile-navy.svg` on Navy, or drawn SVG lines) is the brand's
  picture of *structure*. It is the connective tissue of this page: it may appear faintly behind scenes, and things may
  "snap onto" it.
- Feel: modern Saudi institution. Institutional first, clever second, calm. Generous white space. One idea per screen.
  The spark is the only flourish. No stock photos, no 3D, no neon, no parallax blobs.

## 3. The narrative arc — "من البنية تخرج الشرارة"

The logo tells a story: a grid (structure) → three Navy tiles (the institution's system) → the top tile lifts out and
turns amber (the value, the spark). The page retells that story about the visitor's own institution:

| # | id | Chapter | Beat it delivers | Surface |
|---|---|---|---|---|
| 0 | `hero` | **الشرارة** (approved hero, unchanged) | Promise: التقنية، كما يحتاجها عملك. Cue to read on. | White |
| 1 | `challenge` | **التحدي**: العمل يسير… لكن بجهد أكبر مما ينبغي | Scattered work (WhatsApp, Excel, paper, email) → "it is not a lack of effort; it is a missing structure." Cards snap onto the grid. | White → Mist |
| 2 | `foundation` | **الأساس والشرارة** (من نحن) | The symbol assembles as you scroll: tiles = ready foundation; a teal rule beside it = adaptation; the spark rises, warms, ignites = the value. Then the corporate promise + 4 pillars. | Mist → White |
| 3 | `method` | **المنهج**: نفهم، نكيّف، نفعّل | Three steps scroll past a sticky interface scene that changes per step; a line draws from 01 to 03. | Navy (grid) |
| 4 | `systems` | **الأنظمة**: ستة أنظمة، أساس واحد | Pinned horizontal gallery (RTL) of six systems + "قريبًا". | White |
| 5 | `trust` | **عملاؤنا**: جهات من قطاعات مختلفة وثقت بوقّاد | Three counts tick up in Arabic numerals; twelve logos reveal onto the grid; CR + local hosting badges. | Mist |
| 6 | `services` | **الخدمات**: حين لا يكفي نظام جاهز | Four service cards; tech providers quiet strip. | White |
| 7 | `finale` | **الدعوة**: شاركنا التحدي أو الفكرة | Navy panel on the grid; the live symbol ignites as the panel comes into view and settles as it leaves. WhatsApp + email. | White, Navy panel |

Transitions: chapters flow top→bottom with alternating White / Mist / Navy surfaces as above; avoid two Navy chapters
in a row. Each scrubbed scene starts in a neutral still frame and ends in a complete still frame, so a visitor who
stops scrolling never sees a half-state that looks broken.

### Copy per chapter (Arabic, final unless a chapter note says otherwise)

**Chapter 1 · challenge** — eyebrow `الواقع اليوم`; title `العمل يسير… لكن بجهد أكبر مما ينبغي`.
Beats (each a short paragraph that takes over as the visitor scrolls):
1. `طلبات تصل عبر واتساب، وجداول في إكسل، وملفات تنتقل بين الأجهزة.`
2. `وقبل كل اجتماع مجلس، يُجمع التقرير يدويًا من أكثر من مصدر.`
3. `ليست مشكلة اجتهاد، بل غياب بنية تجمع العمل في مكان واحد.`
Closing line (appears as the cards finish snapping onto the grid): `هنا تبدأ وقّاد.`
Scene: 7–9 small "work artefacts" as white cards with Navy line icons (chat bubble "واتساب", spreadsheet "إكسل",
paper form "نموذج ورقي", email, sticky note "ملاحظة", PDF "تقرير", phone call) scattered at random rotations.
Beat 2: a "تقرير مجلس الإدارة" card is being assembled from them (thin teal lines connect them to it).
Beat 3: everything rotates to 45°, slides onto grid intersections and becomes ordered Navy diamonds on a faint grid; the
teal lines become the grid. The last frame should visually rhyme with the three-tile symbol without drawing the logo.

**Chapter 2 · foundation** — eyebrow `من نحن`; title `من البنية تخرج الشرارة`.
Scrubbed beats, each with a label line beside the symbol:
1. `نبدأ من أساس جاهز وموثوق` — the three Navy tiles pop in on the grid (same geometry/order as the approved entrance:
   tile 1, 2, 3 with 80 ms stagger). Small captions near the tiles: `إجراءات موثّقة` · `بيانات في مكان واحد` · `صلاحيات وحوكمة`.
2. `ثم نكيّفه وفق إجراءات منشأتك` — a teal hairline draws **beside** the symbol (never on the tiles) and one caption
   changes to the institution's own term, e.g. `نموذج تسجيل المستفيدين — مُكيّف لجمعيتك` with a teal "مُكيّف" chip.
3. `فتخرج القيمة من البنية` — the spark rises from the gap above the tiles (translateY from +14.14 units to 0, as in the
   approved `wq-rise`), warms from Navy to Amber (as in `wq-warm`), and when progress ≥ 0.9 the spark **ignites**
   (`WaqqadSymbol.ignite(svg)`), settling when the chapter scrolls out of view.
After the pinned scene (normal flow): the promise paragraph
`تساعد وقّاد المنظمات السعودية على تحويل أعمالها إلى عمليات رقمية أبسط وأكثر فاعلية، عبر أنظمة عربية تبدأ من أساس جاهز وموثوق، ثم تُكيّف وفق احتياجها، مع دعم يمتد حتى الاستخدام الفعلي.`
and the four pillars as a compact list with WqIcon: `أساس جاهز، ومرونة لما يهم` · `تجربة عربية صُمّمت من البداية` ·
`تقنية تُبسّط العمل` · `دعم يستمر بعد الإطلاق`.

**Chapter 3 · method** — eyebrow `كيف نعمل`; title `منهج وقّاد: نفهم، نكيّف، نفعّل`;
lead `نفهم إجراءاتك أولًا، ثم نكيّف التقنية لما يحقق القيمة.` Steps (number · title · body · 4 points):
- `01 نفهم` — `نجلس مع فريقك لنراجع إجراءات العمل والأدوار والبيانات الحالية، ونحدد التحديات والأهداف قبل أي اقتراح.` —
  جلسات لفهم الاحتياج · دراسة سير العمل الحالي · تحديد الفجوات والأولويات · خطة تنفيذ واضحة
- `02 نكيّف` — `نهيّئ الأساس الجاهز وفق ما يؤثر فعلًا في العمل، ونصمم الواجهات ونطوّر ما يلزم مع اختبار مستمر.` —
  نماذج أولية للواجهات · تكييف النظام وفق إجراءاتك · تطوير واختبار مستمر · تجربة عربية متسقة مع هويتك
- `03 نفعّل` — `نطلق النظام مع فريقك، وندرّب المستخدمين، ونتابع الاستخدام الفعلي ونطوّره بعد الإطلاق.` —
  إطلاق على مراحل · تدريب المستخدمين · متابعة الاستخدام الفعلي · دعم وتحديثات مستمرة
Sticky scene (right/start side on desktop, above the text on phones), one interface vignette per step, sample data only:
نفهم → a workflow map: sticky-note style items becoming a flow (الطلب ← المراجعة ← الاعتماد ← الصرف) with a "فجوة" marker;
نكيّف → a settings list "إعداد النظام لجمعيتك": العضويات/التبرعات/التقارير `جاهز`, نموذج تسجيل المستفيدين `مُكيّف لجمعيتك`;
نفعّل → launch: a progress list (تدريب المستخدمين مكتمل · الإطلاق المرحلي قيد التنفيذ) + a support chat exchange
(`نحتاج حقلًا لرقم الهوية في نموذج التسجيل.` / `أضفناه، وهو ظاهر الآن في النموذج. ونتابع معكم الاستخدام في الأسابيع الأولى.`).
Caption under the scene: `أمثلة توضيحية من واجهات أنظمة وقّاد.`

**Chapter 4 · systems** — eyebrow `أنظمتنا`; title `ستة أنظمة، أساس واحد`;
lead `جاهز للبدء. مرن للنمو. كل نظام يبدأ من أساس جاهز لقطاعه، ثم نكيّفه وفق إجراءات منشأتك.`
Card: sector (teal, 14px semibold) · name (24px) · logo tile (Mist square, product PNG) · headline · description ·
3 feature chips · `تعرّف على النظام` (link to productUrl) · `اطلب عرضًا توضيحيًا` (WhatsApp). Counter `١ / ٦` and a thin
teal progress rule under the track. Seventh card: dashed border, `قريبًا` chip, `نظام جديد لقطاع جديد، يُبنى الآن على الأساس نفسه.` + `شاركنا فكرتك`.

**Chapter 5 · trust** — eyebrow `عملاؤنا`; title `جهات من قطاعات مختلفة وثقت بوقّاد`;
lead `جمعيات أهلية، وجهات صحية، ومراكز تدريب، ومنشآت تجارية.` Counts: `١٢ جهة` · `٦ أنظمة` · `٤ قطاعات`.
Badges: `موثّق في وزارة التجارة` (links to CR_CERTIFICATE_URL, moc-logo.png) · `خيار الاستضافة داخل المملكة`.

**Chapter 6 · services** — eyebrow `خدماتنا`; title `حين لا يكفي نظام جاهز`;
lead `نطوّر معك منتجًا رقميًا يبدأ من احتياج واضح.` Cards:
- `تطوير الأنظمة الخاصة` — `نبني أنظمة رقمية تناسب دورة عمل منشأتك، بهيكلة واضحة تسمح بالتوسع لاحقًا.` (icon modules)
- `تطبيقات الجوال` — `نصمم ونطوّر تطبيقات iOS وAndroid بتجربة عربية سهلة، تُبقي خدماتك قريبة من مستخدميها.` (phone)
- `المواقع وتجربة الاستخدام` — `واجهات وصفحات تعريفية تعكس هوية منشأتك، وتوضح خدماتك لمن يبحث عنها.` (globe)
- `استشارات التحول الرقمي` — `ندرس واقع العمل الحالي، ونرسم خطة تقنية تنقل الإجراءات اليدوية إلى عمليات رقمية أبسط.` (target)
Tech strip eyebrow `البنية التقنية`, line `نبني على مزودين عالميين ومحليين لأداء مستقر وحماية للبيانات، مع خيار الاستضافة داخل المملكة.`

**Chapter 7 · finale** — title `شاركنا التحدي أو الفكرة`; body `وسنساعدك على تحديد الحل الأنسب لعملك.`;
primary `تحدث معنا عن احتياجك` (WhatsApp); secondary the email. Use `SparkCta` (already exists) and add ignite-on-view.

## 4. Quality bar (what "done" means for a chapter)

1. Reads as one calm institutional page: nothing flashy, nothing that competes with the spark.
2. Scroll-driven motion is **scrubbed** (tied to scroll position, reversible) for the pinned scenes, and **triggered**
   (once, `whileInView`) for ordinary reveals. Durations under 0.5 s for UI motion; easing `EASE_WQ`.
3. Stopping anywhere leaves a composed frame. Scrolling back up reverses cleanly.
4. Phones (360–430 px wide): the chapter works, nothing overflows horizontally, text ≥ 15 px, tap targets ≥ 44 px.
5. `prefers-reduced-motion: reduce`: no pinning, no scrubbing, no counters; the final complete frame is shown statically.
6. Keyboard: every link/button reachable in a sensible order; focus visible (teal ring); nothing trapped under a sticky layer.
7. Screen readers: real text (never text in SVG only), headings in order (one h2 per chapter), decorative SVG `aria-hidden`.
8. No console errors; typecheck and build pass; 60 fps scrubbing (transform/opacity only; no layout thrash in scroll handlers).
9. Brand checks: colours only Navy/Teal/Mist/White (+ Amber inside the logo spark only); logo files untouched; Arabic numerals.
