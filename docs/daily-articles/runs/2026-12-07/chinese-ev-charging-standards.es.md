# Compatibilidad de carga de autos chinos: puertos, cables y adaptadores

## Respuesta breve

Antes de elegir una versión, compruebe su compatibilidad con los equipos de corriente alterna (AC) y continua (DC) que utilizará. Para carga nocturna AC, haga coincidir la toma instalada, el cable y el cargador a bordo con la alimentación disponible. Un auto GB/T DC en una estación CCS2 necesita un dispositivo que funcione desde la estación CCS2 hacia el vehículo GB/T, traduzca la comunicación y respete los límites eléctricos de ambos. Las fotos fechadas de las tomas y las especificaciones del fabricante acotan la selección. Un enchufe que encaja o una potencia máxima anunciada no demuestra que esa combinación funcione.

## ¿Qué puertos lleva el auto que está comprando?

Dos ofertas del mismo modelo pueden describir sistemas de carga diferentes. Identifique año, mercado, versión, batería y datos de producción de cada una. Al asignarse el auto, vincúlelos al VIN. La oferta expresa lo que se pretende entregar; el manual correspondiente aporta los límites técnicos y las fotos muestran lo instalado.

Pida una vista del auto con la tapa abierta y primeros planos de cada toma y sus etiquetas. El VIN debe proceder de la misma inspección para evitar fotos de otra versión. El proveedor debe identificar AC y DC. La imagen muestra el montaje; etiquetas y documentación correspondiente confirman voltajes, versiones de protocolo y límites de carga.

Revise que manual y ficha correspondan al mercado, año y revisión del auto. Sin VIN asignado puede acordar una especificación propuesta, pero después deberá comprobar la entrega. En las páginas de [MG4](https://keeyakauto.com/new-cars/mg/mg4/) y [BYD Seagull](https://keeyakauto.com/new-cars/byd/seagull/) pedimos verificar toma y especificación AC, y revisar DC por separado. Utilícelas para consultar la versión ofrecida, no para deducir la toma de una futura entrega.

### ¿Cómo difieren las versiones chinas y de exportación?

Necesita las dos fichas para compararlas. Ponga en paralelo toma AC, toma DC, cargador a bordo, configuración de alimentación y equipo incluido, con una referencia documental por dato. Si solo una ficha indica fases AC, la otra queda pendiente. Copiar la cifra entre versiones hace parecer que la oferta barata cumple algo aún no comprobado.

Un folleto internacional sirve cuando coincide con mercado y variante. Que el vendedor embarque desde China no significa que ofrezca la versión de exportación del fabricante. Si cambia versión o lote, vuelva a comprobar documentos y fotos antes de aceptarlo. El precio atractivo de un auto no incluye automáticamente el equipo mostrado para otro.

## GB/T y CCS2: ¿qué conexiones AC y DC necesita?

El registro oficial chino distingue [GB/T 20234.2-2015 para el acoplador AC](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=1CABFC2874B7A9C7089442BF8A90CDDA) y [GB/T 20234.3-2023 para DC](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5928F89DE3DB6FD3FDDC06E709FCC4A2). La [guía de implementación CCS de CharIN](https://www.charin.global/media/pages/technology/ccs-specification/03ae9ffeb0-1696941863/charin_implementation_guide_ccs_basic_v1.1.1.1.pdf) separa Tipo 2 AC de Combo 2 DC y describe controles y comunicación. Si la oferta solo dice «GB/T» o «CCS», falta precisar la conexión de cada modo.

EVSE significa equipo de suministro para vehículos eléctricos. En AC, el [cargador a bordo](https://afdc.energy.gov/vehicles/how-do-all-electric-cars-work) convierte la alterna entrante en continua para la batería de tracción; por eso el límite AC también depende del auto. Estas cuatro configuraciones muestran qué debe hacerse coincidir.

| Configuración | Qué identificar | Qué debe coincidir |
|---|---|---|
| GB/T AC | Toma AC instalada y ficha correspondiente | Alimentación AC, conjunto de cable y límites del cargador a bordo |
| GB/T DC | Toma DC y protocolo de carga | Rango de salida de la estación, corriente y controles admitidos por el auto |
| Tipo 2 AC | Conexión Tipo 2 y fases admitidas por el auto | EVSE, capacidad del cable y entrada del vehículo |
| CCS2 DC | Conexión Combo 2 y protocolo | Rango de salida de estación y requisitos DC del vehículo |

Si los autos vuelven cada noche al depósito, empiece por una configuración AC capaz de reponer la energía diaria mientras están estacionados. Un pico DC elevado no sustituye la toma y el cable AC que necesita allí. Si la operación depende de paradas rápidas entre entregas, verifique también la combinación DC en esas estaciones. Esto sirve más que declarar superior a GB/T o CCS2 en general.

## ¿Funcionará un cable AC de Tipo 2 a GB/T en su instalación?

Revise el extremo de la estación además del auto. Una base para cable desmontable no equivale a un EVSE con cable fijo. El proveedor debe identificar el conjunto previsto para estación y toma instalada. Un cable vendido para estación con base no necesariamente permite prolongar o adaptar uno fijo.

Solicite voltaje nominal, corriente admisible en servicio continuo, fases y condiciones operativas frente a las fichas del vehículo y EVSE. También necesita confirmación escrita de señales de control, detección y bloqueo. La descripción pública de [IEC 61851-1:2017](https://webstore.iec.ch/en/publication/33644) contempla controles, protección de cables, adaptadores y codificación de proximidad y corriente. Que ambos extremos encajen no resuelve todo. Esa descripción tampoco certifica el cable cotizado.

El instalador o proveedor calificado debe documentar continuidad de tierra de protección y comprobaciones de dispositivos protectores en la entrega, siguiendo instrucciones y reglas locales. Si no se detecta o bloquea la conexión como corresponde, manténgala fuera de servicio hasta resolverlo. Improvisar cableado o anular controles no convierte un cable inadecuado en uno compatible.

Compruebe lo práctico: el cable debe alcanzar la toma sin tensión cuando estacione en el lugar previsto. Las instrucciones de manejo, almacenamiento e inspección deben servir al sitio. En una flota, conserve el número de pieza junto con la ficha del auto y EVSE para que un repuesto no cambie inadvertidamente la combinación.

Un mayor amperaje impreso no convierte AC en carga rápida DC ni autoriza a aumentar el ajuste de la instalación. Tampoco eleva el límite del cargador a bordo. Elija cable según los controles y límites del equipo existente y confirme la combinación antes de depender de ella.

## ¿Cómo comprobar un adaptador de CCS2 a GB/T?

Escriba ambos extremos en orden: conector CCS2 de la estación hacia el convertidor y salida hacia la toma GB/T DC del auto. El producto para cargar un auto CCS2 desde una estación GB/T funciona en sentido inverso. Exclúyalo de la oferta si el fabricante no documenta el sentido requerido.

El proveedor debe identificar fabricante, modelo, revisión de hardware y número de serie, además de vehículos y estaciones admitidos. Pida manual y límites de esa unidad, no una lista de marcas de una plataforma comercial. Por ejemplo, la [página del adaptador CCS2 a GB/T de Panyuan](https://www.panyuansmart.com/en/products/ccs2-to-gbt-dc-adaptor) identifica los extremos y describe comunicación PLC/CAN y gestión de software. Son declaraciones del fabricante sobre ese dispositivo, no aprobación independiente de su combinación.

Antes de basar la operación en un adaptador, necesita tres respuestas. El proveedor del equipo debe respaldar la combinación; el fabricante del vehículo debe indicar si permite ese uso y sus efectos en garantía; y el operador debe aceptar el dispositivo en la estación prevista. La lista de vehículos del vendedor no equivale a permiso del operador.

Convertir protocolos no es cambiar el voltaje DC. Sin conversión DC/DC documentada para ese dispositivo, no suponga que resolverá un desacuerdo entre el rango de salida de la estación y las necesidades del auto. Si no coinciden, posponga esa combinación y busque equipo o versión adecuados.

## ¿Qué protocolos y firmware necesita la combinación?

Auto y cargador deben intercambiar los mensajes que controlan la sesión. [CharIN explica por qué un adaptador físico](https://www.charin.global/faq-section/) no hace que un auto con comunicación CAN dialogue con una estación PLC e ISO 15118. Una combinación DC entre sistemas necesita conversión de comunicación respaldada, además de conexión con capacidad eléctrica suficiente.

El proveedor debe indicar protocolos y versiones de auto y estación. El registro chino incluye [GB/T 27930-2023](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=6ECF725CD2BCCA2819082279F6B2E243) para comunicación digital entre cargador externo y vehículo. La existencia de la norma no demuestra qué usa un auto antiguo o un cargador instalado, ni que el adaptador la admita.

Conserve identificador de software del auto, versiones de hardware y software de estación y firmware del adaptador junto a los resultados. Los necesitará si algo cambia. El [manual de Panyuan](https://cdn.sanity.io/files/l6ssumwd/production/ac29b94d695771198d264219a9a8e8f5f7b61678.pdf), por ejemplo, pide confirmar la versión del archivo de actualización con posventa y explica cómo recuperar registros de carga de ese dispositivo. Averigüe quién proporciona las actualizaciones correctas y si respaldará la misma combinación después del cambio.

Si falla la carga, los proveedores necesitarán error, registros de sesión y versiones para diagnosticar. Tras proponer una corrección de hardware o software, acuerden qué combinaciones requieren otra sesión supervisada. Un éxito de la versión anterior solo cubre esa configuración; el aspecto idéntico del hardware no traslada la prueba a otro firmware.

## ¿Cuánta potencia AC o DC aceptará el auto?

Parta del rango operativo, no del voltaje nominal de batería en el folleto. En AC, compare voltaje, frecuencia, fases y corriente de entrada con la instalación. En DC, compruebe el voltaje solicitado durante la sesión prevista y si estación y equipos intermedios pueden suministrarlo.

La corriente pico no es corriente permanente. En su [documentación de tomas de carga](https://www.phoenixcontact.com/en-lt/industries/e-mobility/ccs-charging-inlet), Phoenix Contact distingue funcionamiento continuo de un refuerzo temporal cuya duración depende de instalación y ambiente. Es una especificación del componente; no la use como rendimiento esperado del auto.

### Ejemplo AC: ¿qué limita una alimentación de 230 V?

Suponga una instalación evaluada monofásica de 230 V y 32 A con EVSE y cable adecuados. Con factor de potencia uno, el techo simplificado de entrada es **230 V × 32 A ÷ 1,000 = 7.36 kW**. Si el auto admite 6.6 kW con esa alimentación, ese es el límite superior aunque haya más potencia disponible. Si la gestión de carga asigna 16 A, el techo simplificado baja a **230 × 16 ÷ 1,000 = 3.68 kW**, inferior al límite del auto.

Son límites hipotéticos de entrada antes de pérdidas y consumos auxiliares, no potencia hacia la batería ni autorización para usar un circuito. Pida la potencia del cargador a bordo para las fases y corriente disponibles. La cifra de un wallbox trifásico no indica cuánto tomará el auto en monofásico. Use la potencia disponible para determinar si repondrá suficiente energía durante el estacionamiento.

### Ejemplo DC: ¿qué implica un límite de 150 A?

Suponga compatibilidad comprobada entre estación, auto y adaptador a 400 V en un momento dado. La estación dispone de 200 A y el auto pide 180 A, pero el adaptador admite continuamente 150 A en esas condiciones. Si el sistema comunica y respeta ese límite, el techo de ese momento es **400 V × 150 A ÷ 1,000 = 60 kW**, antes de otras restricciones. Si después el auto pide 100 A todavía a 400 V, baja a **40 kW**.

Compare el menor límite en voltaje y condiciones previstos. La etiqueta del adaptador no demuestra que el sistema lo respete. Ninguna de esas cifras hipotéticas es un promedio de sesión. La [explicación del Departamento de Transporte británico](https://www.gov.uk/government/publications/electric-vehicle-charging-device-statistics-information/electric-vehicle-charging-infrastructure-statistics-frequently-asked-questions) identifica límites del vehículo y batería, gestión de carga y potencia de red como causas de menor suministro. Para una parada de duración fija, compare energía entregada durante esa parada, no el mejor instante.

## ¿Qué incluir en la especificación antes de comprar?

Un único documento debe identificar vehículo, configuraciones AC y DC, equipos, límites y responsable de cada pregunta pendiente. Así podrá comparar alternativas sin empezar de nuevo. Elija versión cuando las combinaciones respaldadas cubran sus sitios y exista un plan de verificación. Si solo comprobó AC, deje DC pendiente. No compre suponiendo que encontrará luego un adaptador rápido si la operación depende de él.

En un usado, el sistema de carga no establece el estado de batería. La [guía de informes de batería de usados](https://keeyakauto.com/export-services/buying-guide/used-ev-battery-report/) explica qué pedir. Una demostración también tiene límites. Los [encuentros de interoperabilidad de CharIN](https://www.charin.global/events/global-testivals/) reúnen vehículos, equipos y controladores para comprobar implementaciones concretas. Identifique auto, estación y condiciones del ensayo; una sesión correcta no acredita conformidad formal ni aprobación para todos los sitios.

Conserve un registro de aceptación con VIN y versión, operador y modelo de estación, modelo y firmware del adaptador cuando exista, fecha, estado de carga inicial, duración, energía entregada, límites y fallas. Para un lote, acuerde qué versión exacta se probará antes de aceptar las demás y enumere las combinaciones no ensayadas. Confirme quién dará soporte en destino y cómo afectaría una modificación a garantía o aprobación. La [guía de reparación y software local](/export-services/buying-guide/car-warranty-and-after-sales/) ayuda a definir ese soporte.

Si quiere que revisemos la compatibilidad de carga de su pedido, envíe especificación, modelo y cantidad a nuestro [servicio de búsqueda e inspección](https://keeyakauto.com/export-services/sourcing-inspection/). Podemos discutir qué documentos o comprobaciones podemos coordinar. La misma lista ayudará al proveedor de equipos a resolver preguntas sobre estación y adaptador antes de comprometerse con una versión.

## Preguntas frecuentes

### ¿Las fotos de las tomas demuestran compatibilidad?

No. Las fotos vinculadas al VIN identifican la conexión instalada. Necesita además la ficha correspondiente para conocer voltaje, corriente y comunicación admitidos. Si la etiqueta es ilegible o no queda claro el puerto, solicite otra imagen de esa inspección, sin sustituirla por la de otro auto con el mismo nombre.

### ¿Sirve un folleto de exportación para el auto de mercado chino?

Solo si describe la versión comprada. Mercado, año, versión y batería deben coincidir antes de usar sus cifras. Si difieren, el vendedor debe identificar el documento del VIN asignado. Sin ello, valore el auto chino con su propia especificación, no con la del folleto de exportación.

### ¿Qué sentido necesita un adaptador para auto GB/T en estación CCS2?

Desde el conector DC CCS2 de la estación hacia la toma DC GB/T del vehículo. El producto del sentido inverso no lo sustituye. El manual debe mostrar dirección, protocolos y límites. También necesita respaldo del proveedor para ese vehículo y estación, y aceptación del operador.

### ¿Un cable AC de Tipo 2 a GB/T aumenta la velocidad?

No por sí mismo. Un cable adecuado conecta los equipos, pero no eleva el límite del cargador a bordo ni la potencia del sitio. Deben coincidir corriente, voltaje, fases y controles entre instalación, EVSE, cable y auto. Si el auto admite como máximo 6.6 kW en esa alimentación, otro cable no cambia el límite.

### ¿Qué hacer después de actualizar el firmware del adaptador?

Revise la combinación antes de volver a usarla. El proveedor necesita versiones anterior y nueva, datos del auto y estación y registros, incluidas fallas. Debe indicar qué combinaciones requieren repetición supervisada y qué debe demostrar. Conserve el informe anterior: cubre la versión probada, no la recién instalada.
