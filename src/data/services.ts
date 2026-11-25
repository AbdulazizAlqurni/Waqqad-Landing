import type { WqIconName } from '@/components/brand/WqIcon';
import awsLogo from '@/assets/techstack/aws-logo.png';
import massaarLogo from '@/assets/techstack/massaar-logo.png';
import microsoftLogo from '@/assets/techstack/microsoft-logo.png';
import pythonAnywhereLogo from '@/assets/techstack/pythonanywhere-logo.png';
import dnetLogo from '@/assets/techstack/dnet-logo.svg';
import namecheapLogo from '@/assets/techstack/namecheap-logo.png';

export const SERVICES: { icon: WqIconName; title: string; body: string }[] = [
  { icon: 'modules', title: 'تطوير الأنظمة الخاصة', body: 'نبني أنظمة رقمية تناسب دورة عمل منشأتك، بهيكلة واضحة تسمح بالتوسع لاحقًا.' },
  { icon: 'phone', title: 'تطبيقات الجوال', body: 'نصمم ونطوّر تطبيقات iOS وAndroid بتجربة عربية سهلة، تُبقي خدماتك قريبة من مستخدميها.' },
  { icon: 'globe', title: 'المواقع وتجربة الاستخدام', body: 'واجهات وصفحات تعريفية تعكس هوية منشأتك، وتوضح خدماتك لمن يبحث عنها.' },
  { icon: 'target', title: 'استشارات التحول الرقمي', body: 'ندرس واقع العمل الحالي، ونرسم خطة تقنية تنقل الإجراءات اليدوية إلى عمليات رقمية أبسط.' },
];

export const TECH = [
  { name: 'Massaar', label: 'استضافة داخل المملكة', logo: massaarLogo, local: true },
  { name: 'AWS', label: 'السحابة', logo: awsLogo },
  { name: 'Microsoft', label: 'أدوات المؤسسات', logo: microsoftLogo },
  { name: 'PythonAnywhere', label: 'النشر', logo: pythonAnywhereLogo },
  { name: 'Dnet', label: 'حلول البيانات', logo: dnetLogo },
  { name: 'Namecheap', label: 'النطاقات والشهادات', logo: namecheapLogo },
];
