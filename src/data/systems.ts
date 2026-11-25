import makoomLogo from '@/assets/products/makoom-logo.png';
import mosaedLogo from '@/assets/products/mosaed-logo.png';
import hafezLogo from '@/assets/products/hafez-logo.png';
import oboorLogo from '@/assets/products/oboor-logo.png';
import miqdarLogo from '@/assets/products/miqdar-logo.png';
import masarLogo from '@/assets/products/masar-logo.png';

export type SystemGroup = 'npo' | 'edu' | 'biz';

export interface System {
  slug: string;
  group: SystemGroup;
  logo: string;
  sector: string;
  name: string;
  headline: string;
  description: string;
  features: string[];
}

export const GROUP_LABELS: Record<SystemGroup, string> = {
  npo: 'الجمعيات الأهلية',
  edu: 'التعليم',
  biz: 'الأعمال والفعاليات',
};

export const SYSTEMS: System[] = [
  { slug: 'makoom', group: 'npo', logo: makoomLogo, sector: 'الجمعيات الأهلية', name: 'نظام مَعكم', headline: 'نظام واضح يواكب عمل جمعيتك', description: 'العضويات، والتبرعات، والمعاملات الإدارية، والتقارير في مكان واحد، بما يدعم الحوكمة والمتابعة.', features: ['العضويات', 'التبرعات', 'التقارير'] },
  { slug: 'mosaed', group: 'edu', logo: mosaedLogo, sector: 'الإدارة المدرسية', name: 'نظام مُساعد', headline: 'إدارة أوضح، ووقت أكبر للتعليم', description: 'للمدارس الأهلية والعالمية: التحضير، والغياب، والجداول، والمهام اليومية في لوحة واحدة.', features: ['التحضير', 'الغياب', 'الجداول'] },
  { slug: 'hafez', group: 'edu', logo: hafezLogo, sector: 'حلقات التحفيظ', name: 'نظام حافظ', headline: 'متابعة أوضح للحفظ والإتقان', description: 'لمجمعات تحفيظ القرآن الكريم: متابعة الطلاب، والخطط، ومستويات الحفظ والإتقان للمشرفين والمعلمين.', features: ['الحفظ', 'الخطط', 'الإتقان'] },
  { slug: 'oboor', group: 'biz', logo: oboorLogo, sector: 'الفعاليات والتذاكر', name: 'نظام عُبور', headline: 'تذاكر ودخول منظّم لفعالياتك', description: 'إصدار تذاكر الفعاليات والمؤتمرات برموز QR، وتنظيم الدخول والخروج، وإدارة فئات الحضور مع تقارير لحظية.', features: ['رموز QR', 'فئات التذاكر', 'تقارير لحظية'] },
  { slug: 'miqdar', group: 'biz', logo: miqdarLogo, sector: 'التكاليف والمخزون', name: 'نظام مِقدار', headline: 'تكلفة أوضح، ومخزون تحت المتابعة', description: 'للمقاهي والمطاعم والأسر المنتجة: حساب تكلفة المنتجات، وإدارة المقادير، ومتابعة المخزون وفواتير الشراء.', features: ['المقادير', 'المخزون', 'هامش الربح'] },
  { slug: 'masar', group: 'edu', logo: masarLogo, sector: 'القبول والتسجيل', name: 'نظام مسار', headline: 'رحلة قبول أسهل للطلاب والوكالات', description: 'لوكالات القبول والمكاتب التعليمية: تسجيل الطلاب في المعاهد والمراكز التدريبية، من الطلب إلى الدفع ومتابعة المصاريف.', features: ['التسجيل', 'المعاهد', 'المصاريف'] },
];

export const COMING_SOON = {
  chip: 'قريبًا',
  title: 'نظام جديد لقطاع جديد',
  body: 'يُبنى الآن على الأساس نفسه.',
  cta: 'شاركنا فكرتك',
};
