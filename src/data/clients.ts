import hfpmohLogo from '@/assets/clients/hfpmoh-logo.png';
import manarahLogo from '@/assets/clients/manarah-logo.png';
import sshaLogo from '@/assets/clients/ssha-logo.png';
import ulfahLogo from '@/assets/clients/ulfah-logo.jpg';
import nafhAmalLogo from '@/assets/clients/nafh-amal-logo.png';
import alshadiLogo from '@/assets/clients/alshadi-logo.png';
import alhmaidanLogo from '@/assets/clients/alhmaidan-logo.png';
import sscrsLogo from '@/assets/clients/sscrs-logo.png';
import goldenBeanLogo from '@/assets/clients/golden-bean-logo.png';
import dorraLogo from '@/assets/clients/dorra-logo.png';
import tamyazLogo from '@/assets/clients/tamyaz-logo.png';
import mzamirLogo from '@/assets/clients/mzamir-logo.png';

export type ClientSector = 'npo' | 'health' | 'training' | 'business';

export interface Client { name: string; logo: string; sector: ClientSector }

export const SECTOR_LABELS: Record<ClientSector, string> = {
  npo: 'جمعيات أهلية',
  health: 'جهات صحية',
  training: 'تدريب وتعليم',
  business: 'منشآت تجارية',
};

export const CLIENTS: Client[] = [
  { name: 'تجمع حفر الباطن الصحي', logo: hfpmohLogo, sector: 'health' },
  { name: 'جمعية منارة', logo: manarahLogo, sector: 'npo' },
  { name: 'الجمعية السعودية للإدارة الصحية', logo: sshaLogo, sector: 'health' },
  { name: 'جمعية ألفة للتنمية الأسرية', logo: ulfahLogo, sector: 'npo' },
  { name: 'مقهى قولدن بين', logo: goldenBeanLogo, sector: 'business' },
  { name: 'مركز تميز لمعاهد التدريب', logo: tamyazLogo, sector: 'training' },
  { name: 'الحميضان', logo: alhmaidanLogo, sector: 'business' },
  { name: 'الجمعية السعودية لجراحة القولون والمستقيم', logo: sscrsLogo, sector: 'health' },
  { name: 'جمعية درة النسائية الخيرية بحفر الباطن', logo: dorraLogo, sector: 'npo' },
  { name: 'مزامير الشرقية', logo: mzamirLogo, sector: 'business' },
  { name: 'جمعية نفح الأمل', logo: nafhAmalLogo, sector: 'npo' },
  { name: 'شركة الشادي للمقطورات', logo: alshadiLogo, sector: 'business' },
];
