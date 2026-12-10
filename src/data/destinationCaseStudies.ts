import type {SiteLocale} from '../i18n/locale';
import {photo, type CasePhoto, type LoadingCaseSlug} from './exportCaseStudies';
import {countryGuidePath} from './guideEditorial';

interface DestinationSection {
  title: string;
  paragraphs: string[];
}

interface DestinationCopy {
  country: string;
  title: string;
  summary: string;
  intro: string;
  sections: DestinationSection[];
  agreed: string[];
}

interface DestinationCase {
  slug: string;
  cover: CasePhoto;
  loadingRecord: LoadingCaseSlug;
  guide?: string;
  text: Record<SiteLocale, DestinationCopy>;
}

export const destinationCases: DestinationCase[] = [
  {
    slug: 'algeria',
    cover: photo('suv-yard', 'White SUV in a vehicle loading yard in China.'),
    loadingRecord: 'suv-container-loading',
    guide: countryGuidePath('algeria'),
    text: {
      en: {
        country: 'Algeria',
        title: 'An SUV order for a buyer in Algeria',
        summary: 'The buyer ordered an SUV after seeing how our team handled the paperwork for Algeria and worked with their customs broker.',
        intro: 'A buyer in Algeria told us which SUV they wanted and sent over a document list from their customs broker. They already had prices from several suppliers in China. They wanted a supplier who knew the route well enough to answer the broker’s questions directly.',
        sections: [
          {
            title: 'The broker had a list of questions',
            paragraphs: [
              'Our salesperson asked who would be named as the importer and where the buyer planned to collect the SUV. The broker also wanted to check the exact version. We sent the technical sheet and checked the model details together against the draft invoice.',
              'The salesperson took the broker through the paperwork we could prepare in China and wrote down which items the broker would handle in Algeria. The buyer kept the same contact for the rest of the order.',
            ],
          },
          {
            title: 'A salesperson who knew the Algeria route',
            paragraphs: [
              'The buyer saw how the document list would be used at each step. They knew which vehicle they were ordering, what the exporter would put on the invoice and what their broker still needed to prepare.',
              'The buyer chose KEEYAK for the salesperson’s knowledge of the Algeria route and placed the order once their broker had reviewed the file.',
            ],
          },
          {
            title: 'The SUV was loaded',
            paragraphs: [
              'The SUV went to the loading yard and was secured inside the container. The crew photographed the car in position and took a close-up of the straps.',
              'The buyer received the photos with the loading update. They could see the SUV in the container and had a record to refer to when it was time to arrange collection.',
            ],
          },
        ],
        agreed: ['Exact SUV version checked with the broker', 'Documents to prepare in China and Algeria', 'One contact for the order'],
      },
      'es-419': {
        country: 'Argelia',
        title: 'El pedido de un SUV para un comprador de Argelia',
        summary: 'El comprador pidió un SUV al ver cómo nuestro equipo preparaba la documentación para Argelia y resolvía las dudas con su agente de aduanas.',
        intro: 'Un comprador de Argelia nos envió la lista de documentos de su agente de aduanas y los datos del SUV que buscaba. Ya tenía cotizaciones de varios proveedores chinos. Le interesaba trabajar con alguien que conociera la ruta y pudiera responder directamente a las preguntas de su agente.',
        sections: [
          {
            title: 'El agente de aduanas tenía varias dudas',
            paragraphs: [
              'Nuestro asesor preguntó quién figuraría como importador y dónde se retiraría el SUV. El agente también quería comprobar la versión exacta. Le enviamos la ficha técnica y cotejamos con él los datos del modelo en el borrador de la factura.',
              'El asesor repasó los documentos que podíamos preparar en China y dejó por escrito lo que quedaba a cargo del agente en Argelia. El comprador siguió tratando con la misma persona durante el resto del pedido.',
            ],
          },
          {
            title: 'Conocer la ruta a Argelia pesó en la decisión',
            paragraphs: [
              'El comprador pudo ver qué papel se usaba en cada paso. Sabía qué vehículo estaba pidiendo, qué datos pondría el exportador en la factura y qué debía preparar todavía su agente.',
              'Eligió KEEYAK porque el asesor conocía bien los trámites de esa ruta. Hizo el pedido cuando su agente terminó de revisar el expediente.',
            ],
          },
          {
            title: 'El SUV quedó cargado en el contenedor',
            paragraphs: [
              'El SUV llegó al patio de carga y quedó sujeto dentro del contenedor. El equipo tomó una foto del auto en su posición y otra de cerca para que se vieran las correas.',
              'El comprador recibió las fotos con el aviso de carga. Pudo ver el SUV dentro del contenedor y guardar esas imágenes como referencia para cuando le tocara organizar el retiro.',
            ],
          },
        ],
        agreed: ['Versión del SUV comprobada con el agente', 'Documentos a preparar en China y Argelia', 'Un solo contacto para el pedido'],
      },
    },
  },
  {
    slug: 'panama',
    cover: photo('pickup-yard', 'Silver double-cab flatbed in a vehicle loading yard in China.'),
    loadingRecord: 'pickup-container-loading',
    text: {
      en: {
        country: 'Panama',
        title: 'A pickup order for a business in Panama',
        summary: 'The business chose our pickup quote because it had the lowest total among the offers covering the same vehicle and delivery address.',
        intro: 'A business in Panama wanted a double-cab pickup it could put to work. The buyer had offers from several suppliers in China. They asked us to price the truck through to their address so they could compare what they would actually pay.',
        sections: [
          {
            title: 'Putting the quotes on the same terms',
            paragraphs: [
              'One price ended at the terminal. Another left the local transport open. We quoted the same cab and bed configuration, with transport to the business after the pickup was released. The buyer could see the truck, sea freight and local move as separate charges.',
              'The buyer also asked their broker to price the charges the broker would handle. They could then compare offers for the same vehicle, the same delivery point and the same services.',
            ],
          },
          {
            title: 'The delivered price won the order',
            paragraphs: [
              'Our total came out lowest among the quotes that covered what the buyer needed. They placed the order at the price we’d put in writing and asked us to keep the included equipment on the order so their team could check it at handover.',
              'We recorded the accessories with the pickup and marked the items that would travel in separate packages. The buyer’s agent checked the description and consignee details before loading.',
            ],
          },
          {
            title: 'The pickup went into the container',
            paragraphs: [
              'At the loading yard, the crew took a rear and side view of the truck before it went into the container. Those angles showed the bed and tailgate, two details the buyer wanted to check later.',
              'The loading update went out with the packing list and photos of the secured pickup. The buyer’s agent had the vehicle description and the agreed handover point in the same file.',
            ],
          },
        ],
        agreed: ['Lowest total among comparable offers', 'Delivery to the business after release', 'Included equipment listed on the order'],
      },
      'es-419': {
        country: 'Panamá',
        title: 'El pedido de una pickup para una empresa de Panamá',
        summary: 'La empresa eligió nuestra cotización porque tenía el menor costo total entre las ofertas para la misma pickup y la misma dirección de entrega.',
        intro: 'Una empresa en Panamá buscaba una pickup de doble cabina para trabajar. El comprador tenía ofertas de varios proveedores chinos. Nos pidió cotizar la unidad hasta su dirección para poder comparar cuánto terminaría pagando.',
        sections: [
          {
            title: 'Las cotizaciones quedaron en las mismas condiciones',
            paragraphs: [
              'Un precio terminaba en la terminal y otro dejaba pendiente el traslado local. Cotizamos la misma cabina y caja, con transporte hasta el negocio una vez liberada la pickup. El precio del vehículo, el flete marítimo y el traslado local figuraban por separado.',
              'El comprador pidió a su agente que calculara también los gastos que le correspondían. Así pudo comparar las ofertas para el mismo vehículo, la misma dirección y los mismos servicios.',
            ],
          },
          {
            title: 'El precio hasta su dirección decidió la compra',
            paragraphs: [
              'Nuestro total fue el más bajo entre las ofertas que cubrían lo que la empresa necesitaba. La empresa hizo el pedido por el importe acordado y nos pidió incluir el equipo por escrito para poder revisarlo al recibir la unidad.',
              'Anotamos los accesorios junto a la pickup e indicamos cuáles viajarían en bultos separados. Antes de la carga, el agente revisó la descripción y los datos del consignatario.',
            ],
          },
          {
            title: 'La pickup entró al contenedor',
            paragraphs: [
              'Antes de la carga, el equipo del patio fotografió la unidad desde atrás y de lado. En esas tomas se veían la caja y el portón, dos puntos que el comprador quería revisar al recibirla.',
              'Enviamos el aviso de carga con la lista de empaque y fotos de la pickup ya sujeta. El agente tenía en el mismo expediente la descripción del vehículo y el punto de entrega acordado.',
            ],
          },
        ],
        agreed: ['Menor costo total entre ofertas comparables', 'Entrega en el negocio tras la liberación', 'Equipo incluido registrado en el pedido'],
      },
    },
  },
  {
    slug: 'bolivia',
    cover: photo('road-carrier-red', 'A two-deck vehicle carrier in a logistics yard.'),
    loadingRecord: 'suv-container-loading',
    guide: countryGuidePath('bolivia'),
    text: {
      en: {
        country: 'Bolivia',
        title: 'A vehicle order bound for La Paz',
        summary: 'The buyer in La Paz ordered once they knew who would help with parts and vehicle questions after the sale.',
        intro: 'A buyer in La Paz was comparing suppliers for vehicles from China. When we sent a quote via Arica, the first thing they asked was who they could call if their workshop needed a part after handover. They wanted that contact before they paid.',
        sections: [
          {
            title: 'A contact the buyer could keep after payment',
            paragraphs: [
              'Our salesperson explained who would take a support request and which provider would check the terms for the vehicle. For a parts question, the buyer could send the VIN and a photo to their KEEYAK contact. The provider would use those details to identify the part and say what was covered.',
              'We put the contact and the support arrangements beside the transport terms. The buyer placed the order knowing who to call if a question came up in La Paz.',
            ],
          },
          {
            title: 'The same person answered the first follow-up',
            paragraphs: [
              'After payment, the buyer asked what their workshop should send if it needed help identifying a spare part. The salesperson checked with the support provider and gave them a short list tied to the order. The buyer could pass it straight to the workshop.',
              'The buyer passed the list and the salesperson’s contact details to their workshop.',
            ],
          },
          {
            title: 'The loading update stayed with the order',
            paragraphs: [
              'At the yard in China, the crew loaded the vehicles into a container for the sea leg. The buyer’s contact sent the photos with the vehicle list, the inland handover details and the number to call if anything needed checking.',
            ],
          },
        ],
        agreed: ['Named after-sales contact', 'How the workshop could ask about a part', 'Inland handover details in the order file'],
      },
      'es-419': {
        country: 'Bolivia',
        title: 'Un pedido de vehículos con destino a La Paz',
        summary: 'El comprador de La Paz hizo el pedido cuando supo quién lo atendería si necesitaba repuestos o tenía alguna consulta después de la compra.',
        intro: 'Un comprador de La Paz comparaba proveedores de vehículos en China. Cuando le enviamos la cotización vía Arica, lo primero que preguntó fue a quién podría llamar si su taller necesitaba un repuesto después de la entrega. Quería tener ese contacto antes de pagar.',
        sections: [
          {
            title: 'Un contacto para después de la compra',
            paragraphs: [
              'El asesor le explicó quién recibiría una solicitud de posventa y qué proveedor revisaría la cobertura del vehículo. Si tenía una consulta sobre un repuesto, podía enviar el VIN y una foto a su contacto de KEEYAK. Con esos datos, el proveedor podría identificar la pieza y revisar qué estaba cubierto.',
              'Dejamos el contacto y las condiciones de posventa junto a las del transporte. El comprador hizo el pedido sabiendo a quién llamar cuando los vehículos estuvieran en La Paz.',
            ],
          },
          {
            title: 'El mismo asesor atendió la primera consulta',
            paragraphs: [
              'Después de pagar, el comprador preguntó qué datos debía enviar su taller para identificar un repuesto. El asesor consultó al proveedor de posventa y le pasó una lista corta vinculada al pedido. El comprador se la pudo compartir directamente a su taller.',
              'El comprador le pasó al taller la lista junto con los datos de contacto del asesor.',
            ],
          },
          {
            title: 'El aviso de carga quedó en el expediente',
            paragraphs: [
              'En el patio de origen, en China, el equipo cargó los vehículos en un contenedor para el tramo marítimo. El asesor envió las fotos con la lista de unidades, los datos de entrega en Bolivia y el número al que llamar si hacía falta revisar algo.',
            ],
          },
        ],
        agreed: ['Contacto de posventa identificado', 'Datos para que el taller consulte por un repuesto', 'Entrega en Bolivia detallada en el expediente'],
      },
    },
  },
  {
    slug: 'peru',
    cover: photo('sedan-yard', 'Gray sedan at a vehicle loading yard in China.'),
    loadingRecord: 'sedan-container-loading',
    guide: countryGuidePath('peru'),
    text: {
      en: {
        country: 'Peru',
        title: 'A sedan order for a buyer in Peru',
        summary: 'The buyer in Peru ordered a sedan after seeing our Suizhou vehicle conversion plant and checking the exact car with our team.',
        intro: 'A buyer in Peru had found the sedan they wanted in several listings. Before paying a deposit, they asked to see who would get the car ready in China and which unit they would receive. We started with a video call.',
        sections: [
          {
            title: 'The buyer wanted to see the team at work',
            paragraphs: [
              'Our salesperson showed the buyer KEEYAK’s vehicle conversion plant in Suizhou on video and introduced the colleague who would coordinate the sedan’s checks. The buyer asked how the car would be identified and who would take the photos before it went to the loading yard.',
              'For the sedan itself, we arranged a separate walkaround. The buyer could ask to see the interior, the odometer and the vehicle identification plate as our colleague worked through the car.',
            ],
          },
          {
            title: 'Seeing the place and the car made the difference',
            paragraphs: [
              'We sent the buyer the photos and the draft invoice with the same VIN. They could match the paperwork to the unit they’d seen on video and ask the person who had checked it about anything they wanted to see again.',
              'The buyer placed the order after that check. They had seen KEEYAK’s facility, met the people handling the work and confirmed the exact sedan they were buying.',
            ],
          },
          {
            title: 'The sedan went from the yard into the container',
            paragraphs: [
              'The loading crew photographed the sedan in position. A wider view from the door showed where it sat inside the container.',
              'We sent the loading update with the vehicle record. The buyer’s receiving team could keep those photos with the earlier condition photos and use them when the car was ready to collect.',
            ],
          },
        ],
        agreed: ['Video visit to the Suizhou facility', 'Walkaround of the exact sedan', 'Same VIN on the photos and draft invoice'],
      },
      'es-419': {
        country: 'Perú',
        title: 'El pedido de un sedán para un comprador del Perú',
        summary: 'El comprador del Perú pidió un sedán después de conocer nuestra planta de conversión de vehículos en Suizhou y revisar la unidad con el equipo.',
        intro: 'Un comprador del Perú había encontrado el sedán que buscaba en varios anuncios. Antes de dar un adelanto, pidió conocer al equipo que prepararía el auto en China y ver la unidad que recibiría. Empezamos con una videollamada.',
        sections: [
          {
            title: 'El comprador quiso ver al equipo en el lugar de trabajo',
            paragraphs: [
              'Por video, nuestro asesor le mostró la planta de conversión de vehículos de KEEYAK en Suizhou y le presentó a la persona que coordinaría la revisión del sedán. El comprador preguntó cómo se identificaría el auto y quién tomaría las fotos antes del traslado al patio de carga.',
              'Para revisar el sedán hicimos otra llamada. El comprador pudo pedir que le mostraran el interior, el odómetro y la placa de identificación del vehículo durante el recorrido.',
            ],
          },
          {
            title: 'Ver la planta y el auto le dio confianza',
            paragraphs: [
              'Le enviamos las fotos y el borrador de la factura con el mismo VIN. El comprador pudo cotejar los documentos con la unidad que había visto por video y pedir otra toma si quería revisar algún detalle.',
              'Hizo el pedido después de esa revisión. Ya conocía la planta de KEEYAK, había hablado con el equipo y tenía identificada la unidad que iba a comprar.',
            ],
          },
          {
            title: 'El sedán pasó del patio al contenedor',
            paragraphs: [
              'El equipo de carga fotografió el sedán dentro del contenedor. En la toma desde la puerta se veía dónde había quedado colocado.',
              'Enviamos el aviso de carga junto con el registro del vehículo. El equipo receptor podía guardar esas fotos con las del estado del sedán y consultarlas cuando llegara el momento de retirarlo.',
            ],
          },
        ],
        agreed: ['Visita por video a la planta de Suizhou', 'Revisión por video del sedán elegido', 'Mismo VIN en las fotos y el borrador de la factura'],
      },
    },
  },
];
