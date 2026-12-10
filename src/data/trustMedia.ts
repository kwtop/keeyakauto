import assets from './trustMedia.json';
import refinementMedia from './editorialRefinementMedia.json';
import exportGuideMedia from './exportGuideMedia.json';

export type TrustMedia = { src: string; srcset: string; width: number; height: number; original?: string; kind: 'concept' | 'refined' | 'original'; alt: string; caption?: string };
const descriptions: Record<string, string> = {
  'new-car-configuration': 'Two people examining the seat controls inside a car',
  'used-car-record-check': 'A person comparing a vehicle identification label with a photograph',
  'export-dispatch-handover': 'Two people reviewing a checklist beside a car and a vehicle transporter',
  'vehicle-request-planning': 'Two people comparing car images on a laptop with parked vehicles behind them',
  'support-coverage-review': 'Two people reviewing paperwork in a workshop',
  'vehicle-search-brief': 'Two people beside a white van and a grey SUV in a sunlit pavilion',
  'destination-compatibility-check': 'A person comparing charging connectors at a car’s charging inlet',
  'vehicle-quotation-review': 'Two people comparing vehicle quotations',
  'vehicle-records-review': 'A vehicle identification photo beside a set of records',
  'inspection-scope-check': 'A person measuring car tyre tread depth',
  'inspection-report-review': 'Two people reviewing car photos on a tablet beside a silver SUV',
  'acceptance-check': 'Two people examining a marked area on a car body panel',
  'shipping-route-coordination': 'A person with a tablet beside a silver SUV and a vehicle transporter',
  'departure-condition-record': 'A person photographing a car wheel and the nearby body panel',
  'arrival-item-check': 'Car keys, a charging cable and paperwork next to a checklist',
  'support-order-review': 'A person looking through a vehicle order folder during a phone call',
  'parts-reference-match': 'A person using a tablet beside a workbench with car parts',
  'support-issue-report': 'A person taking a photo of the instrument cluster from the driver’s seat',
  'shipping-document-review': 'A person checking a folder beside a car key, with a vehicle terminal in the background',
  'vehicle-offer-review': 'A dark blue sedan, white SUV and dark van lined up on a sunny terrace',
  'buying-guide-multibrand': 'Two people reviewing vehicle information on a tablet in front of parked cars',
  'vehicle-inspection-evidence': 'A person holding a paint thickness gauge against a silver car door',
  'vehicle-handover-record': 'A person photographing a car, with keys and a checklist nearby',
  'vehicle-parts-identification': 'Two headlamp assemblies with different electrical connectors',
  'transport-roro': 'An SUV on a loading ramp beside a vehicle carrier',
  'transport-container': 'A blue sedan facing outward inside an open shipping container',
  'transport-overland': 'A car transporter carrying a pickup and SUVs on a road',
  'market-compatibility': 'A red Volkswagen ID.3 beside a charging pedestal',
  'parts-review': 'Car parts on a workshop bench with a sedan behind it',
  'office-original': 'Six people standing by the KEEYAK office photo wall',
  'team-original': 'The KEEYAK team posing together at the January 2026 gathering',
  'vietnam-original': 'KEEYAK special-vehicle exhibition stand in Vietnam, May 2026',
  'indonesia-original': 'KEEYAK’s INAPA exhibition stand in Indonesia, May 2024',
  'algeria-original': 'Two people standing beside special-vehicle displays at the KEEYAK stand in Algeria',
  'algeria-wide-booth-2026': 'Visitors seated at the KEEYAK exhibition booth beneath a red company sign in Algeria',
  'mexico-original': 'Five people posing at the KEEYAK exhibition stand in Mexico, February 2026',
  'spring2025-original': 'The KEEYAK team with Spring Festival gifts in the office, January 2025',
  'spring2023-original': 'The KEEYAK team at a Spring Festival gathering, January 2023',
  'lake-overview': 'A silver sedan and a red hatchback beside a mountain lake',
  'mountain-guide': 'A white Toyota RAV4 at a viewpoint overlooking a mountain lake',
  'support-branded': 'Two people beside a pale blue car with its tailgate open',
  'loading-check': 'A white Toyota RAV4 parked at a harbour',
  'chongqing-original': 'KEEYAK colleagues posing together in Chongqing, September 2025',
  'yunnan-lijiang-team': 'The KEEYAK team on the steps at the 3,356-metre marker on Jade Dragon Snow Mountain',
  'yunnan-kunming-dali-team': 'KEEYAK colleagues posing by the water with a red-and-white boat behind them',
  'sourcing-branded': 'Several vehicles lined up inside a glass-fronted showroom',
  shipping: 'Cars parked in front of a vehicle carrier at a port',
  handover: 'A Toyota Camry and a car key at a vehicle receiving area',
  inspection: 'A person checking the paint on a silver Toyota Camry with a thickness gauge',
  records: 'A blank checklist and a car key on a desk, with a sedan beyond the window',
  planning: 'A map, car key and scale model of a Toyota Camry on a desk',
  support: 'A person using a diagnostic tablet beside a car',
  parts: 'Vehicle parts on a workbench with a Toyota Camry in the background',
  office: 'Six people standing by the KEEYAK office photo wall',
  vietnam: 'KEEYAK special-vehicle exhibition stand in Vietnam, May 2026',
  algeria: 'Two people standing beside special-vehicle displays at the KEEYAK stand in Algeria',
  team: 'The KEEYAK team posing together at the January 2026 gathering',
  indonesia: 'People seated at a table inside the KEEYAK INAPA exhibition stand',
  mexico: 'Five people posing at the KEEYAK exhibition stand in Mexico, February 2026',
  chongqing: 'KEEYAK colleagues posing together in Chongqing, September 2025',
  spring2025: 'The KEEYAK team with Spring Festival gifts in the office, January 2025',
  spring2023: 'The KEEYAK team at a Spring Festival gathering, January 2023'
};
export const storyMedia: Record<string, string> = {
  'lijiang-lugu-lake-team-trip-2026': 'yunnan-lijiang-team',
  'kunming-dali-team-trip-2026': 'yunnan-kunming-dali-team',
  'vietnam-exhibition-2026': 'vietnam-original',
  'algeria-exhibition-2026': 'algeria-original',
  'annual-gathering-2026': 'team-original',
  'indonesia-exhibition-2024': 'indonesia-original',
  'mexico-exhibition-2026': 'mexico-original',
  'chongqing-team-day-2025': 'chongqing-original',
  'spring-festival-2025': 'spring2025-original',
  'spring-festival-2023': 'spring2023-original'
};
const originalSizes: Record<string, [number, number]> = {
  office:[1600,1200],team:[1800,1350],vietnam:[1707,1280],indonesia:[1800,1350],
  algeria:[1800,2400],mexico:[1706,1279],spring2025:[2400,1730],spring2023:[1800,1350]
};
const captions: Record<string, string> = {
  'support-issue-report': 'Photograph the warning, record the mileage and describe when the issue appears.',
  'shipping-document-review': 'Match the vehicle identifiers and receiving party across the order and shipping documents.',
  'vehicle-offer-review': 'Compare the exact version and included services before comparing totals.',
  'vehicle-inspection-evidence': 'A paint reading needs its location, method and context in the inspection report.',
  'vehicle-handover-record': 'Dated condition photos and a supplied-item list help with the arrival check.',
  'vehicle-parts-identification': 'Similar-looking parts can have different connectors. Match the vehicle and part details.'
};
export function trustMedia(key: string): TrustMedia {
  const guideImage=(exportGuideMedia as Record<string,TrustMedia>)[key];
  if(guideImage)return guideImage;
  const refined=(refinementMedia as Record<string,TrustMedia>)[key];
  if(refined)return refined;
  if(key==='chongqing-original')return {src:'/images/company/team-chongqing-2025.webp',srcset:'/images/company/team-chongqing-2025.webp 2400w',width:2400,height:1800,original:'/images/company/team-chongqing-2025.webp',kind:'original',alt:descriptions[key]};
  if(key.endsWith('-original')){
    const base=key.slice(0,-9);
    const original=(assets as Record<string, Omit<TrustMedia, 'alt'>>)[base]?.original;
    const size=originalSizes[base];
    if(!original||!size)throw new Error(`Missing original company image: ${key}`);
    return {src:original,srcset:`${original} ${size[0]}w`,width:size[0],height:size[1],original,kind:'original',alt:descriptions[key]};
  }
  const asset = (assets as Record<string, Omit<TrustMedia, 'alt'>>)[key];
  if (!asset) throw new Error(`Missing generated trust image: ${key}`);
  return { ...asset, alt: descriptions[key] || 'Passenger-car purchasing scene', ...(captions[key]?{caption:captions[key]}:{}) };
}
