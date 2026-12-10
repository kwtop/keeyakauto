const templates = {
  model: '{model}',
  front: '{model}, front view',
  frontQuarter: '{model}, front three-quarter view',
  side: '{model}, side view',
  rear: '{model}, rear view',
  rearQuarter: '{model}, rear three-quarter view',
  frontSeat: '{model}, front seating area viewed through an open door',
  rearSeat: '{model}, rear seating area viewed through an open door',
  dashboard: '{model}, dashboard and centre console',
  instruments: '{model}, instrument cluster',
  steeringWheel: '{model}, steering wheel and dashboard controls',
  centreConsole: '{model}, centre console and gear selector',
  doorLabel: '{model}, identification label on the door jamb',
} as const;

type VehiclePhotoView = keyof typeof templates;

// Each position is the number in the source filename, independent of gallery order.
const usedPhotoViews: Record<string, readonly (VehiclePhotoView | null)[]> = {
  'volkswagen/t-cross': ['frontQuarter', 'frontQuarter', 'front', 'frontSeat', 'instruments', 'rearSeat', 'rearQuarter', 'rear', 'rearQuarter', 'doorLabel'],
  'volkswagen/lavida': ['frontQuarter', 'front', 'frontQuarter', 'frontSeat', 'rearSeat', 'dashboard', 'rearQuarter', 'rear', 'rearQuarter'],
  'aion/s': ['frontQuarter', 'front', 'frontQuarter', 'rearQuarter', 'rear', 'rearQuarter', 'frontSeat', 'rearSeat', 'dashboard'],
  'byd/seagull': ['frontQuarter', 'front', 'frontQuarter', 'rearQuarter', 'rear', 'rearQuarter', 'rearSeat', 'dashboard', 'frontSeat'],
  'byd/seal-07-dm-i': ['frontQuarter', 'front', 'frontQuarter', 'rearQuarter', 'rear', 'rearQuarter', 'frontSeat', 'rearSeat'],
  'byd/qin-plus-dm-i': ['frontQuarter', 'front', 'frontQuarter', 'rearSeat', 'dashboard', 'frontSeat', 'rearQuarter', 'rear', 'rearQuarter'],
  'leapmotor/b01': ['frontQuarter', 'frontSeat', 'rearSeat', 'frontQuarter', 'front', 'dashboard', 'rearQuarter', 'rear', 'rearQuarter'],
  'changan/eado-plus': ['frontQuarter', 'front', 'frontSeat', 'rearSeat', 'dashboard', 'rearQuarter', 'rear', 'rearQuarter'],
  'deepal/l07': ['frontQuarter', 'front', 'frontQuarter', 'rearSeat', 'frontSeat', 'dashboard', 'rearQuarter', 'rear', 'rearQuarter'],
  'aion/y-plus': ['frontQuarter', 'front', 'frontQuarter', 'rearQuarter', 'rear', 'rearQuarter', 'dashboard', 'rearSeat', 'frontSeat'],
  'byd/song-plus-dm-i': ['frontQuarter', 'front', 'frontQuarter', 'rearQuarter', 'rear', 'rearQuarter', 'dashboard', 'rearSeat', 'frontSeat'],
  'haval/menglong': ['frontQuarter', 'front', 'frontQuarter', 'rear', 'rearQuarter', 'rearQuarter', 'dashboard', 'rearSeat', 'frontSeat'],
  'haval/h6-pro': ['frontQuarter', 'front', 'frontQuarter', null, 'dashboard', null, 'rearQuarter', 'rear', 'rearQuarter'],
  'haval/h6-guochao': ['frontQuarter', 'front', 'frontQuarter', 'frontSeat', 'dashboard', 'rearSeat', 'rearQuarter', 'rear', 'rearQuarter'],
  'roewe/rx5-plus': ['frontQuarter', 'front', 'side', 'rearQuarter', 'rear', 'frontSeat', 'frontSeat', 'rearSeat', 'dashboard', 'doorLabel'],
  'changan/cs55-plus': ['frontQuarter', 'front', 'frontQuarter', 'frontSeat', 'rearSeat', 'dashboard', 'rear', 'rearQuarter', 'rearQuarter'],
  'changan/cs75-plus': ['frontQuarter', 'front', 'frontQuarter', 'frontSeat', 'rearSeat', 'dashboard', 'rearQuarter', 'rear', 'rearQuarter'],
  'leapmotor/c16': ['frontQuarter', 'frontSeat', 'rearSeat', 'dashboard', 'rearQuarter', 'front', 'rearQuarter'],
  'leapmotor/c11': ['frontQuarter', 'front', 'frontQuarter', 'frontSeat', 'rearSeat', 'dashboard', 'rearQuarter', 'rear', 'rearQuarter'],
  'li-auto/l7': ['frontQuarter', 'front', 'frontQuarter', 'rearQuarter', 'rear', 'rearQuarter', 'dashboard', 'rearSeat', 'frontSeat'],
  'wuling/bingo-plus': ['frontQuarter', 'frontSeat', 'rearSeat', 'dashboard', 'rearQuarter', 'rear', 'rearQuarter', 'front', 'frontQuarter'],
  'fangchengbao/bao-5': ['frontQuarter', 'front', 'frontQuarter', 'frontSeat', 'dashboard', 'rearSeat', 'rearQuarter', 'rear', 'rearQuarter'],
  'fangchengbao/tai-7-awd-ultra': ['frontQuarter', 'front', 'frontQuarter', 'frontSeat', 'rearSeat', 'dashboard', 'rearQuarter', 'rear', 'rearQuarter'],
  'fangchengbao/tai-7-2wd-max': ['frontQuarter', 'rearQuarter', 'frontQuarter', 'front', 'rear', 'rearQuarter', 'frontSeat', 'rearSeat', 'dashboard'],
  'deepal/s07': ['frontQuarter', 'front', 'frontQuarter', 'rearQuarter', 'rearQuarter', 'rear', 'dashboard', 'rearSeat', 'frontSeat'],
  'jetour/traveler-c-dm': ['frontQuarter', 'front', 'frontQuarter', 'rearQuarter', 'rear', 'rearQuarter', 'dashboard', 'rearSeat', 'frontSeat'],
  'toyota/bz3x': ['frontQuarter', 'frontQuarter', 'front', 'frontSeat', 'rearSeat', 'dashboard', 'rearQuarter', 'rear'],
  'roewe/imax8': ['frontQuarter', 'front', 'frontQuarter', 'frontSeat', 'dashboard', 'rearSeat', 'rearQuarter', 'rear', 'rearQuarter'],
  'wuling/starlight-730-ev': ['frontQuarter', 'front', 'frontQuarter', 'rearQuarter', 'rear', 'rearQuarter', 'frontSeat', 'rearSeat', 'dashboard'],
  'gwm/pao': ['side', 'side', 'frontSeat', 'frontSeat', 'rearSeat', 'rearSeat', 'dashboard', 'steeringWheel', 'centreConsole', 'doorLabel'],
};

// A few legacy filenames use numbers or name the wrong view.
const reviewedViews: Partial<Record<string, VehiclePhotoView>> = {
  '/images/catalog/byd/tang-dm-i/byd-tang-dm-i-side-view-01.webp': 'frontQuarter',
  '/images/catalog/byd/tang-dm-i/byd-tang-dm-i-front-three-quarter-01.webp': 'side',
  '/images/catalog/byd/sea-lion-06-dm-i/01.jpg': 'frontQuarter',
  '/images/catalog/byd/sea-lion-06-dm-i/02.jpg': 'rear',
  '/images/catalog/byd/sea-lion-06-dm-i/03.jpg': 'side',
  '/images/catalog/byd/sea-lion-06-dm-i/04.jpg': 'side',
  '/images/catalog/byd/sea-lion-06-dm-i/05.jpg': 'frontQuarter',
  '/images/catalog/byd/sea-lion-06-dm-i/06.jpg': 'front',
  '/images/used-toyota-vellfire.webp': 'frontQuarter',
};

const namedViews: readonly [RegExp, VehiclePhotoView][] = [
  [/-front-(?:three-quarter(?:-left|-right)?|left|right|opposite)(?:-\d+)?\.[^.]+$/, 'frontQuarter'],
  [/-rear-(?:three-quarter|quarter)(?:-\d+)?\.[^.]+$/, 'rearQuarter'],
  [/-(?:left-|right-)?side(?:-(?:view|profile|opposite|left|right|left-facing|right-facing))?(?:-\d+)?\.[^.]+$/, 'side'],
  [/-front(?:-view)?(?:-\d+)?\.[^.]+$/, 'front'],
  [/-rear(?:-view)?(?:-\d+)?\.[^.]+$/, 'rear'],
];

export function vehiclePhotoAltTemplate(src: string): string {
  const reviewed = reviewedViews[src];
  if (reviewed) return templates[reviewed];

  const used = /^\/images\/used-catalog\/([^/]+\/[^/]+)\/(\d+)\.[^./]+$/i.exec(src);
  if (used) {
    const [, model, index] = used;
    return templates[usedPhotoViews[model]?.[Number(index) - 1] ?? 'model'];
  }

  const named = namedViews.find(([pattern]) => pattern.test(src));
  return templates[named?.[1] ?? 'model'];
}
