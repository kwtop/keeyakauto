import caseImages from './exportCaseImages.json';

export const caseStudiesPath = '/export-services/case-studies/';

export const caseStudiesLink = {
  label: 'Export Case Studies',
  href: caseStudiesPath,
  summary: 'See how different vehicles are loaded and secured in shipping containers.',
};

export interface CasePhoto {
  src: string;
  width: number;
  height: number;
  caption: string;
}

export function photo(id: keyof typeof caseImages, caption: string): CasePhoto {
  const {width, height} = caseImages[id];
  return {src: '/images/export-case-studies/' + id + '.webp', width, height, caption};
}

export const caseStudies = [
  {
    slug: 'suv-container-loading',
    title: 'SUV container loading',
    summary: 'The white SUV sits below another vehicle. A close-up shows the wheel support and straps.',
    description: 'A white SUV was loaded on the lower level of a container, with a second vehicle on the rack above it. The photos cover the yard, the tie-downs inside and the view from the container doors.',
    photos: [
      photo('suv-yard', 'White SUV photographed in the loading yard.'),
      photo('suv-stack', 'Rear view of an SUV below a raised vehicle.'),
      photo('suv-wheel', 'Wheel, support beam and tie-downs along the container wall.'),
      photo('suv-container-entry', 'Partly open container with the SUV visible inside.'),
    ],
  },
  {
    slug: 'pickup-container-loading',
    title: 'Pickup and light-truck loading',
    summary: 'Look for the crossed straps behind the flatbed and the narrow gap along the container wall.',
    description: 'The sequence starts with a silver double-cab flatbed in the yard. Rear and side views inside the container show where the straps run, and wider frames show the raised rack at the other end.',
    photos: [
      photo('pickup-yard', 'Silver double-cab flatbed in the loading yard.'),
      photo('pickup-ramp', 'Rear of a flatbed with two wooden ramps below it.'),
      photo('pickup-bed', 'Crossed tie-downs at the rear of the flatbed.'),
      photo('pickup-side', 'Tie-downs in the space between the flatbed and the container wall.'),
      photo('pickup-rear-ties', 'Close-up of the rear straps from the container wall.'),
      photo('pickup-upper-rack', 'Front view of a vehicle on the raised rack.'),
      photo('pickup-container-entry', 'Raised vehicle visible through the open container door.'),
    ],
  },
  {
    slug: 'sedan-container-loading',
    title: 'Sedan container loading',
    summary: 'From the container door you can see where the sedan sits beneath the raised rack.',
    description: 'The yard photos show a gray sedan and a white sedan. Inside the container, wide and close-up views show a sedan beneath a raised vehicle, with the rack and straps visible from several angles.',
    photos: [
      photo('sedan-yard', 'Gray sedan photographed in the loading yard.'),
      photo('sedan-white-yard', 'White sedan photographed from above in the yard.'),
      photo('sedan-first-rack', 'Raised vehicle with the lower loading space still open.'),
      photo('sedan-lower-position', 'Gray sedan parked below the raised vehicle.'),
      photo('sedan-under-rack', 'Underside of a raised vehicle and its supports.'),
      photo('sedan-loaded', 'View of the lower and raised positions from the container opening.'),
      photo('sedan-container-entry', 'Side of the container door with the loaded rack visible inside.'),
    ],
  },
] as const;

export type LoadingCaseSlug = (typeof caseStudies)[number]['slug'];

export const caseStudyUrl = (slug: string) => caseStudiesPath + slug + '/';

export const workflowCover = photo('port-overview', 'Vehicles lined up beside the quay at a port.');

export const workflow = {
  slug: 'export-process-in-photos',
  title: 'The export process in photos',
  summary: 'The gallery shows paint and engine checks, cars on transporters and vehicles being loaded into a container.',
  intro: 'See how vehicles are inspected, moved by road and loaded into shipping containers.',
  groups: [
    {
      id: 'inspection',
      title: 'Vehicle inspection',
      notes: {
        en: 'Keep the wider vehicle photos with the close-ups of the panels and tools. A paint reading or an engine-bay photo is most useful when it can be matched to a dated report and the VIN of the car being offered.',
        'es-419': 'Guarde las fotos generales del vehículo con los detalles de la carrocería y del equipo de inspección. La medición de pintura y la foto del motor resultan más útiles si se pueden vincular con el informe fechado y el VIN de la unidad ofrecida.',
      },
      photos: [
        photo('inspection-workshop', 'Technician photographing the instrument cluster from the driver’s seat.'),
        photo('inspection-paint', 'Paint thickness gauge shown on several body panels.'),
        photo('inspection-engine', 'Technician holding a handheld tester over an open engine bay.'),
      ],
    },
    {
      id: 'road-transport',
      title: 'Road transport',
      notes: {
        en: 'A carrier can move several vehicles between the yard, inspection site or port. Ask who checks condition when the cars are loaded and unloaded, and which reference the receiving team will use to find each unit.',
        'es-419': 'El camión portavehículos puede trasladar varias unidades entre el patio, el centro de inspección o el puerto. Pregunte quién revisará su estado al cargar y descargar y qué referencia usará el destinatario para identificar cada auto.',
      },
      photos: [
        photo('road-carrier-red', 'Vehicles on a two-deck car carrier.'),
        photo('road-carrier-row', 'Car carriers lined up in a vehicle yard.'),
      ],
    },
    {
      id: 'loading-and-port',
      title: 'Container loading and port staging',
      notes: {
        en: 'The door and interior views show different parts of the load. Ask for the wide view alongside close-ups and the vehicle list. Once the booking is confirmed, match the photo set to its own container and transport reference.',
        'es-419': 'La toma desde la puerta y las fotos del interior muestran distintas partes de la carga. Pida una vista general, los detalles y la lista de vehículos. Cuando se confirme la reserva, vincule las fotos con el contenedor y la referencia de transporte correspondientes.',
      },
      photos: [
        photo('loading-container-team', 'Workers beside an open container with a blue car inside.'),
        photo('loading-container-stack', 'Rear of a white SUV with another vehicle above it inside the container.'),
        workflowCover,
      ],
    },
  ],
};
