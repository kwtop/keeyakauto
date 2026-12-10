import type {SiteLocale} from '../i18n/locale';
import type {LoadingCaseSlug} from './exportCaseStudies';

interface LoadingSection {
  title: string;
  body: string;
}
type LoadingStory = Record<SiteLocale, LoadingSection[]>;

export const loadingStories: Record<LoadingCaseSlug, LoadingStory> = {
  'suv-container-loading': {
    en: [
      {title: 'In the loading yard', body: 'The first photo shows the white SUV parked in the yard. It was taken from the front corner, where the bumper, the side of the vehicle and the wheels were all in view.'},
      {title: 'The SUV went on the lower level', body: 'Inside the container, the white SUV sat below a second vehicle on a steel rack. A close-up from along the wall shows a wheel resting on the rack and the straps beside it.'},
      {title: 'One last view from outside', body: 'The last photo was taken from the yard with the door partly open. The rear of the white SUV is still visible, and the wider view puts the blue container beside the others in the yard.'},
    ],
    'es-419': [
      {title: 'En el patio de carga', body: 'En la primera foto, el SUV blanco todavía está estacionado en el patio. La toma desde una esquina delantera permite ver el parachoques, un lateral y las ruedas.'},
      {title: 'El SUV quedó en el nivel inferior', body: 'Dentro del contenedor, el SUV blanco quedó debajo de un segundo vehículo montado sobre una estructura de acero. En una foto tomada junto a la pared se ven de cerca una rueda apoyada en la estructura y las correas de sujeción.'},
      {title: 'La última toma desde el patio', body: 'La última foto se tomó desde fuera, con una puerta del contenedor entreabierta. En la misma imagen se ven la parte trasera del SUV blanco, la puerta y los contenedores de al lado.'},
    ],
  },
  'pickup-container-loading': {
    en: [
      {title: 'Quote the pickup as it will travel', body: 'Start with the cab, bed and any added equipment on the vehicle. A canopy or toolbox changes both the fitted dimensions and the list of items the receiver will check. Agree which accessories will travel installed and which will be packed separately before a freight provider compares options.'},
      {title: 'Follow the bed and tie-downs through the photo set', body: 'The wide rear view shows the flatbed relative to the walls of the container. The side and rear close-ups show the visible tie-downs around it. The views of the upper position and the door add context. For another shipment, ask the loader to confirm the plan for the actual vehicles and provide the corresponding views after loading.'},
      {title: 'Plan the condition check at collection', body: 'Record the bed, tailgate, side panels and accessories before dispatch. Ask the receiving team to check the cargo against the packing list using the VIN, especially if the order includes separate boxes. Agree who reports a missing accessory or damage and where they will make the record.'},
    ],
    'es-419': [
      {title: 'Cotice la pickup tal como se va a enviar', body: 'Empiece por la cabina, la caja y el equipo instalado. Un techo para la caja o un baúl de herramientas cambia las medidas y los artículos que habrá que revisar al recibir la unidad. Acuerde qué accesorios viajarán instalados y cuáles irán embalados antes de pedir una comparación de fletes.'},
      {title: 'Siga la plataforma y las correas en las fotos', body: 'La toma amplia desde atrás muestra la plataforma y su posición entre las paredes del contenedor. Los acercamientos laterales y traseros permiten ver las correas. Las fotos del soporte elevado y de la puerta completan la vista. Para otro envío, pida al operador que confirme el plan para esas unidades y entregue las fotos correspondientes una vez terminada la carga.'},
      {title: 'Organice la revisión al retirar la pickup', body: 'Documente el estado de la caja, el portón, los laterales y los accesorios antes de la salida. Pida al equipo receptor que coteje la carga con la lista de empaque y el VIN, sobre todo si viajan bultos aparte. Acuerde quién anotará un faltante o un daño y dónde quedará registrado.'},
    ],
  },
  'sedan-container-loading': {
    en: [
      {title: 'Keep the two vehicle records separate', body: 'The yard photos show a gray sedan and a white sedan. For a purchase with multiple vehicles, put the exact version, model year and allocated VIN on a separate line for each car. Match each inspection report to its own vehicle so a buyer can check the offer without relying on color alone.'},
      {title: 'Use the wide views to place the rack', body: 'The interior photos show the raised rack from below, a lower position with room still open and a sedan beneath a raised vehicle. The view from the door makes the relative positions easier to understand. For a proposed shipment, have the loader confirm the plan with the actual dimensions, weight and clearance for each unit.'},
      {title: 'Carry the same record through handover', body: 'Ask for dated views of the bumpers, wheels and body panels before dispatch, alongside the photos inside the container. Send both with the VIN list and documents to the receiver. That gives the local team a useful comparison when it checks the cars and records their condition after unloading.'},
    ],
    'es-419': [
      {title: 'Mantenga un registro por unidad', body: 'En el patio se ven un sedán gris y uno blanco. En un pedido de varios autos, reserve una línea para la versión, el año y el VIN asignado de cada unidad. Vincule cada informe de inspección al vehículo correspondiente. Así el comprador puede comprobar la oferta con algo más que el color de la carrocería.'},
      {title: 'Ubique el soporte con las tomas generales', body: 'Las fotos del interior muestran el soporte elevado desde abajo, un espacio de carga inferior libre y un sedán situado debajo de otro vehículo. La toma desde la puerta ayuda a entender la posición de cada unidad. Para un nuevo embarque, confirme con el operador las medidas, el peso y la holgura de cada auto.'},
      {title: 'Use el mismo registro hasta la entrega', body: 'Pida fotos fechadas de parachoques, ruedas y paneles antes del despacho, además de las vistas dentro del contenedor. Envíe esas fotos al destinatario junto con la lista de VIN y los documentos. Así el equipo local tendrá una referencia al comprobar el estado de los autos una vez descargados.'},
    ],
  },
};
