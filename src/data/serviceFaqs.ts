// Preguntas frecuentes de cada servicio. Fuente: "Preguntas frecuentes para
// servicios Pag web" y correcciones de Transarchivos (dic. 2026).
// Se muestran en la página de cada servicio (/servicios/<slug>#preguntas), las
// responde Joel y las encuentra el buscador. Cada respuesta es una lista de
// párrafos; los que empiezan con "1. ", "2. "… se muestran como lista numerada.
export type ServiceFaq = { q: string; a: string[] };

export const SERVICE_FAQS: Record<string, ServiceFaq[]> = {
  // Servicio Levantamiento de inventario
  "levantamiento-de-inventario": [
    { q: "¿Cuál es el impacto financiero real y el retorno de inversión para mi empresa al contratar un Levantamiento de Inventario Documental?",
      a: [
        "Un archivo sin inventariar es un centro invisible de costos y un multiplicador de ineficiencias. En Transarchivos demostramos el retorno de inversión a través de tres pilares inmediatos:",
        "1. Optimización de espacio: El levantamiento nos permite identificar con precisión técnica qué documentos están duplicados o ya cumplieron su ciclo de vida legal, liberando metros cuadrados de oficinas de alto costo.",
        "2. Mitigación de tiempos muertos: Un ejecutivo o colaborador pierde un promedio de hasta el 20% de su jornada laboral buscando información desorganizada. Garantizamos que toda su información esté al alcance de su mano de forma rápida y sin complicaciones.",
        "3. Prevención de contingencias legales: Evita costosas multas o la pérdida de litigios jurídicos y comerciales por no encontrar un documento crítico en el momento requerido. Es una inversión en protección operativa y financiera.",
      ] },
    { q: "¿Cómo me garantiza Transarchivos que el levantamiento de inventario cumple con las normativas legales vigentes en Colombia (como la Ley 594 de 2000)?",
      a: [
        "En Colombia, la gestión documental está estrictamente regulada por el Archivo General de la Nación (AGN) y la Ley 594 de 2000. Transarchivos no realiza un simple conteo físico; estructuramos e identificamos la información de acuerdo con las más rigurosas normas archivísticas nacionales.",
        "Durante el proceso, clasificamos los expedientes determinando de forma exacta su volumen, estado de conservación y tipología documental. Esto permite alimentar directamente los instrumentos archivísticos obligatorios de su organización (como el Formato Único de Inventario Documental (FUID)), asegurando que su empresa esté protegida ante auditorías de entes de control, entes certificadores (ISO) o requerimientos de las superintendencias.",
      ] },
    { q: "¿Qué protocolos de seguridad y confidencialidad implementa Transarchivos al manipular información de alta sensibilidad corporativa durante el proceso?",
      a: [
        "Garantizamos la confidencialidad y seguridad de la información con nuestro personal, el cual firma contractualmente cláusulas de seguridad y confidencialidad.",
        "Nuestros procesos internos no permiten que la información o la documentación sea manipulada o detallada, porque existen márgenes de producción que lo impiden.",
        "Los documentos desde el momento que son entregados por el cliente son separados e identificados para su posterior clasificación.",
      ] },
    { q: "¿Es el levantamiento de inventario un requisito indispensable si mi objetivo final como organización es la digitalización total de los archivos?",
      a: [
        "Definitivamente sí. Digitalizar un archivo desorganizado es simplemente trasladar el caos físico al entorno digital, lo cual duplica los costos y disminuye la eficiencia. El levantamiento de inventario es el pilar fundamental y el primer paso obligatorio hacia una transformación digital exitosa. Al identificar, clasificar y depurar los documentos con Transarchivos, definimos con exactitud qué información es crítica para ser indexada y digitalizada de manera inteligente. Esto optimiza el presupuesto de digitalización, asegurando que su empresa invierta solo en la información que genera valor estratégico y permitiendo que los motores de búsqueda encuentren los archivos de forma inmediata en el futuro ecosistema digital de la compañía.",
      ] },
  ],
  // Servicio Programa de Gestión Documental (PGD)
  "programa-de-gestion-documental": [
    { q: "¿De qué manera el Programa de Gestión Documental (PGD) diseñado por Transarchivos mejora la administración en todas las áreas de la compañía?",
      a: [
        "1. Optimización de espacio",
        "2. Trazabilidad de la información",
        "3. Identificar la documentación a depurar",
      ] },
    { q: "¿Cómo impacta la implementación a mediano y largo plazo del Programa de Gestión Documental (PGD) en la reducción de costos operativos de la organización?",
      a: [
        "El Programa de Gestión Documental (PGD) es una de las inversiones con mayor impacto en la eficiencia de costos a largo plazo. Su implementación detiene el crecimiento descontrolado de los archivos mediante la aplicación de políticas claras de eliminación segura y oportuna de documentos que ya perdieron vigencia legal.",
        "Esto genera un ahorro directo en la compra de insumos y en el almacenamiento físico. Además, al integrar principios de sostenibilidad, el Programa de Gestión Documental (PGD) optimiza el uso de recursos y reduce la huella de carbono de la empresa al racionalizar la producción de papel, alineando a la compañía con las tendencias globales de responsabilidad ambiental y eficiencia corporativa.",
      ] },
  ],
  // Servicio de custodia de medios técnicos
  "custodia-de-medios-magneticos": [
    { q: "Si ya contamos con copias de seguridad en la nube, ¿cuál es el valor estratégico y de continuidad del negocio que aporta la custodia física de medios técnicos con Transarchivos?",
      a: [
        "El soporte de la información como plan de continuidad de negocio de nuestro cliente.",
      ] },
    { q: "¿Cómo garantiza Transarchivos la seguridad y confidencialidad durante el transporte y almacenamiento de nuestros medios técnicos?",
      a: [
        "1. Programación de recogida de medios técnicos.",
        "2. Transporte de medios técnicos en contenedores portátiles seguros.",
        "3. Transporte directo por vehículos Transarchivos.",
        "4. Ingreso a cuartos aislados para custodia de medios técnicos.",
        "5. Control de ingresos y salidas de medios técnicos.",
      ] },
    { q: "¿Cómo maneja Transarchivos la logística de rotación periódica de los medios técnicos y bajo qué ventanas de atención programada operan?",
      a: [
        "Transarchivos se adapta a sus requerimientos y necesidades, el cliente programa la rotación de sus medios técnicos.",
      ] },
  ],
  // Servicio Custodia Documental
  "custodia-de-archivos": [
    { q: "¿Cuál es el beneficio económico real de tercerizar la custodia de nuestros archivos físicos con Transarchivos en lugar de mantenerlos en nuestras propias instalaciones?",
      a: [
        "Mantener un archivo inactivo en oficinas comerciales es uno de los costos ocultos más ineficientes para una empresa. Transarchivos le permite liberar valiosos metros cuadrados de infraestructura de alto costo para destinarlos al core business de su negocio (puestos de trabajo, salas de juntas o áreas comerciales).",
        "Al externalizar la custodia con nosotros, usted transforma un costo fijo de arrendamiento y administración de espacio en un costo variable y escalable: solo paga por el volumen exacto de cajas que tiene en custodia. Además, elimina los gastos asociados a personal dedicado al archivo, sistemas de seguridad y mantenimiento de infraestructura física.",
      ] },
    { q: "¿Qué condiciones de seguridad, infraestructura y prevención de riesgos ofrece Transarchivos para garantizar la protección absoluta de documentos físicos?",
      a: [
        "En Transarchivos protegemos su patrimonio documental. Nuestras instalaciones cuentan con:",
        "1. Sistemas de prevención y control de incendios",
        "2. Monitoreo y seguridad 24/7",
      ] },
    { q: "¿Cómo garantizan la rápida localización de un documento específico cuando lo requiero y en qué condiciones de servicio opera su entrega?",
      a: [
        "Cada caja y expediente que ingresa a Transarchivos es codificado y controlado mediante nuestro software de gestión.",
        "Cuando su empresa requiera una consulta, nuestro equipo procesará la solicitud de manera eficiente. Usted puede solicitar la consulta física del documento (con transporte propio hasta sus oficinas) o, para mayor agilidad, solicitar un Servicio inmediato donde escaneamos el documento requerido y se lo enviamos de forma electrónica y segura.",
      ] },
    { q: "¿De qué manera nos ayuda Transarchivos a controlar el crecimiento del archivo y a gestionar la eliminación legal de los documentos que ya vencieron?",
      a: [
        "Una vez tenemos el levantamiento de inventario de su archivo podemos tomar decisiones de acuerdo a la vigencia y disposición final.",
      ] },
  ],
  // Servicio de Digitalización documental
  "digitalizacion-de-documentos": [
    { q: "¿Cómo garantiza Transarchivos que los documentos digitalizados tengan plena validez legal y jurídica ante entes de control y procesos judiciales en Colombia?",
      a: [
        "Sí. El artículo 60 del Código de Comercio y el artículo 28 de la Ley 962 de 2005 contemplan la conservación de libros y papeles del comerciante en medios técnicos que garanticen su reproducción exacta. Para otros documentos se aplica la normativa correspondiente.",
      ] },
    { q: "¿De qué manera la digitalización documental optimiza los tiempos de respuesta operativos y el acceso a la información dentro de la empresa?",
      a: [
        "Al transformar sus documentos físicos en activos digitales estructurados, eliminamos los tiempos muertos de búsqueda y la dependencia de un espacio físico. Transarchivos entrega la información organizada según los criterios clave que su negocio necesite (ej. número de identificación, fecha, tipo de contrato, nombre de cliente). Esto permite que, a través de su sistema de gestión documental o el software dispuesto, sus colaboradores localicen los documentos de forma ágil.",
      ] },
    { q: "¿Debemos digitalizar el 100% de los archivos de la compañía? ¿Cómo nos ayuda Transarchivos a optimizar el presupuesto de este proyecto?",
      a: [
        "Transarchivos asesora al cliente en este proceso, utilizando instrumentos archivísticos que permiten tomar decisiones de acuerdo con la valoración documental de cada uno de estos.",
      ] },
    { q: "¿Cómo se garantiza la seguridad de los documentos durante el proceso de digitalización y qué alternativas ofrecen para no interrumpir nuestra operación diaria?",
      a: [
        "1. Procesos internos bien definidos y controlados.",
        "2. Traslado a las áreas encargadas para iniciar procesos de escáner.",
        "3. Establecer programación para recogida con el cliente",
      ] },
  ],
  // Servicio Destrucción Legal de Documentos
  "destruccion-de-documentos": [
    { q: "¿Cómo garantiza Transarchivos el cumplimiento del proceso de eliminación de archivos?",
      a: [
        "Mediante un acta de destrucción, con la trazabilidad de cada uno de los documentos puestos en disposición final y el acta de aprobación de destrucción por parte del representante legal o delegado de la empresa cliente.",
      ] },
    { q: "¿Qué soporte legal entrega Transarchivos para certificar ante futuras auditorías que un documento fue destruido de manera legítima?",
      a: [
        "1. Acta de destrucción legal protocolizada",
        "2. Inventario de los documentos destruidos",
      ] },
    { q: "¿De qué manera el servicio de destrucción de Transarchivos se alinea con las políticas de sostenibilidad y economía circular de nuestra empresa?",
      a: [
        "Una vez se determina cuál es la documentación que se pondrá en disposición final, esta documentación destruida continúa con el proceso de reciclaje y posterior transformación en futura materia prima, el cliente recibe carta de Transarchivos que da fe del uso del material reciclado.",
      ] },
    { q: "¿Cómo es la logística de recolección para la destrucción y qué control tenemos sobre el material antes de que salga de nuestras sedes?",
      a: [
        "Antes de realizar un proceso de destrucción, se debe contar con un inventario previo de la documentación que se pondrá en disposición final y un acta de aprobación por parte del representante legal o delegado de la empresa cliente, posterior a ello se procede a programar recogida del material a destruir.",
      ] },
  ],
  // Servicio Microfilmación De Archivos
  "microfilmacion-de-archivos": [
    { q: "¿Cuál es el valor estratégico y la justificación técnica para convertir la microfilmación a digitalización?",
      a: [
        "Adaptación a la era digital para mayor accesibilidad.",
      ] },
    { q: "¿Qué respaldo tienen los rollos microfilmados y convertidos a formatos digitales por Transarchivos ante diferentes procesos?",
      a: [
        "Procesos adaptados al estado real de sus microfilms o microfichas donde evaluamos técnicamente las condiciones físicas y el nivel de conservación de sus rollos para aplicar el método de conservación exacto que requiera.",
      ] },
    { q: "¿Cómo interactúan los formatos digitales de microfilms con los procesos del día a día de la empresa para evitar retrasos operativos en las consultas?",
      a: [
        "Adaptarnos y utilizar los procesos de conversión bajo una programación previa con el cliente para evitar retrasos operativos.",
      ] },
    { q: "¿Cuál es el protocolo de transporte que maneja Transarchivos para el traslado y procesamiento de los rollos de microfilmación?",
      a: [
        "Se maneja a través de contenedores portátiles seguros de medios técnicos para su traslado.",
      ] },
  ],
  // Servicio Servicio In house
  "servicio-inhouse": [
    { q: "¿Cómo maneja Transarchivos la contratación y supervisión del personal In-house para garantizar que no existan riesgos de seguridad de la información o pasivos laborales para nuestra empresa?",
      a: [
        "En Transarchivos aplicamos políticas de confidencialidad, seguridad de la información y calidad. Contamos con procesos bien definidos para el control y trazabilidad de los mismos",
      ] },
    { q: "¿Cuál es el valor agregado que aporta el personal In-house de Transarchivos en comparación con tener un equipo de archivo contratado directamente por nosotros?",
      a: [
        "1. Seguridad de la información",
        "2. Confidencialidad",
        "3. Contrato establecido con Transarchivos",
        "4. Manejo efectivo de la información",
      ] },
    { q: "¿Cómo garantiza Transarchivos la continuidad del servicio In-house ante ausencias del personal y bajo qué esquemas de supervisión operan?",
      a: [
        "En caso de ausencia del personal inhouse, disponemos de backups para que su operación no se vea afectada, se realiza empalme con el proceso y damos continuidad con la operación.",
        "1. Esquema de supervisión",
        "2. Cronogramas de proyectos",
        "3. Evaluación diaria del avance",
      ] },
  ],
  // Servicio Inmediato
  "servicio-inmediato": [
    { q: "¿Cómo nos respalda el Servicio Inmediato ante una auditoría sorpresa o un requerimiento legal urgente?",
      a: [
        "Se debe realizar una programación previa de la documentación requerida por parte de la empresa cliente, para que Transarchivos ubique, desmonte y ponga a su disposición la información motivo de auditoría.",
      ] },
    { q: "¿Qué modalidades ofrece el Servicio Inmediato de Transarchivos para acelerar al máximo la entrega de la información requerida?",
      a: [
        "Manejamos 3 modalidades para el Servicio Inmediato:",
        "1. Servicio Programado 24 horas: búsqueda, retiro, entrega, recepción y reintegro de unidad documental o caja dentro de las mismas 24 horas.",
        "2. Servicio Normal: búsqueda, retiro, entrega, recepción y reintegro de unidad documental o caja.",
        "3. Servicio Urgente: búsqueda, retiro, entrega, recepción y reintegro de unidad documental o caja, más el valor del transporte.",
      ] },
    { q: "¿Cómo se coordinan las solicitudes de Servicio Inmediato dentro de la jornada de atención de Transarchivos para garantizar la entrega el mismo día?",
      a: [
        "Se realiza la solicitud en horas de la mañana para su posterior entrega en horas de la tarde o se realiza la solicitud en horas de la tarde para su posterior entrega al otro día en horas de la mañana. Esto depende del volumen documental y complejidad del servicio, es importante, tener en cuenta una previa programación para realizar la solicitud de la documentación requerida.",
      ] },
  ],
};
