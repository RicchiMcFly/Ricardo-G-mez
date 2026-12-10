export interface ContactLine {
  id: 'primary' | 'secondary';
  label: string;
  shortLabel: string;
  e164: string;
  display: string;
  local: string;
}

export const CONTACT_LINES: readonly ContactLine[] = [
  {
    id: 'primary',
    label: 'Línea Principal',
    shortLabel: 'Principal',
    e164: '524421396356',
    display: '+52 442 139 6356',
    local: '442 139 6356',
  },
  {
    id: 'secondary',
    label: 'Línea Secundaria',
    shortLabel: 'Secundaria',
    e164: '524421115191',
    display: '+52 442 111 5191',
    local: '442 111 5191',
  },
] as const;

export const PRIMARY_CONTACT = CONTACT_LINES[0];
export const SECONDARY_CONTACT = CONTACT_LINES[1];

export const WHATSAPP_NUMBER = PRIMARY_CONTACT.e164;
export const WHATSAPP_DISPLAY = PRIMARY_CONTACT.display;
export const WHATSAPP_LOCAL = PRIMARY_CONTACT.local;
export const BRAND_LOGO_URL = '/assets/aistudio/BIENES_RAICES_CG_480c3878.jpg';

export function buildWhatsAppUrl(
  message: string,
  e164: string = WHATSAPP_NUMBER
): string {
  return `https://wa.me/${e164}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(e164: string): string {
  return `tel:+${e164}`;
}

export type OperationType = 'venta' | 'renta';
export type PropertySegment = 'residencial' | 'comercial' | 'industrial';

export interface PropertyItem {
  id: string;
  code: string;
  title: string;
  operation: OperationType;
  segment: PropertySegment;
  priceDisplay: string;
  priceValue: number;
  location: string;
  municipality: string;
  areaM2: number;
  highlights: string[];
  summary: string;
  licensingNote: string;
  specs: { label: string; value: string }[];
  imageUrl?: string;
  visualType?: 'photo' | 'cadastral';
  whatsappMessage: string;
}

export const HERO_IMAGE =
  '/src/assets/images/hero_queretaro_architecture_1796937152771.jpg';

export const PROPERTIES: PropertyItem[] = [
  {
    id: 'residencia-juriquilla',
    code: 'CG-101',
    title: 'Residencia Contemporánea en Juriquilla',
    operation: 'venta',
    segment: 'residencial',
    priceDisplay: '$4,850,000 MXN',
    priceValue: 4850000,
    location: 'Juriquilla, Querétaro',
    municipality: 'Querétaro',
    areaM2: 280,
    highlights: ['3 recámaras', '3.5 baños', '280 m² const.'],
    summary:
      'Residencia de líneas arquitectónicas contemporáneas con doble altura en sala, acabados en cantera y cancelería de piso a techo. Cuenta con jardín privado, cochera techada para 2 vehículos y cocina equipada con barra de cuarzo.',
    licensingNote:
      'Documentación y escrituración al corriente; libre de gravamen y lista para crédito hipotecario o compra directa.',
    specs: [
      { label: 'Construcción', value: '280 m²' },
      { label: 'Terreno', value: '250 m²' },
      { label: 'Recámaras', value: '3 con baño completo' },
      { label: 'Estacionamiento', value: '2 autos techados' },
      { label: 'Régimen', value: 'Escritura pública vigente' },
    ],
    imageUrl: '/src/assets/images/prop_juriquilla_residence_1796937152818.jpg',
    visualType: 'photo',
    whatsappMessage:
      'Hola CG Bienes Raíces, me interesa la Residencia Contemporánea en Juriquilla (CG-101, Venta).',
  },
  {
    id: 'oficina-centro-sur',
    code: 'CG-204',
    title: 'Oficina Corporativa Equipada',
    operation: 'renta',
    segment: 'comercial',
    priceDisplay: '$32,000 MXN / mes',
    priceValue: 32000,
    location: 'Centro Sur, Querétaro',
    municipality: 'Querétaro',
    areaM2: 145,
    highlights: ['145 m²', 'Sala de juntas', '4 estacionamientos'],
    summary:
      'Suite ejecutiva acondicionada en torre corporativa con acceso controlado 24/7. Incluye recepción, sala de juntas acristalada para 10 personas, 3 privados directivos, área operativa abierta y cocineta.',
    licensingNote:
      'Uso de suelo comercial y de servicios vigente; factibilidad inmediata para licencia municipal de funcionamiento.',
    specs: [
      { label: 'Superficie rentable', value: '145 m²' },
      { label: 'Distribución', value: 'Sala de juntas + 3 privados' },
      { label: 'Estacionamiento', value: '4 cajones asignados' },
      { label: 'Uso de suelo', value: 'Servicios y oficinas' },
      { label: 'Disponibilidad', value: 'Entrega inmediata' },
    ],
    imageUrl: '/src/assets/images/prop_corporate_office_1796937154505.jpg',
    visualType: 'photo',
    whatsappMessage:
      'Hola CG Bienes Raíces, me interesa la Oficina Corporativa Equipada en Centro Sur (CG-204, Renta).',
  },
  {
    id: 'nave-el-marques',
    code: 'CG-308',
    title: 'Nave Industrial con Uso de Suelo',
    operation: 'renta',
    segment: 'industrial',
    priceDisplay: '$95,000 MXN / mes',
    priceValue: 95000,
    location: 'Parque Industrial El Marqués',
    municipality: 'El Marqués',
    areaM2: 1200,
    highlights: ['1,200 m²', 'Andén de carga', 'Subestación eléctrica'],
    summary:
      'Nave clase A ubicada sobre corredor logístico estratégico con acceso rápido a Carretera 57 y Aeropuerto Intercontinental. Piso de concreto de alta resistencia, altura libre de 9.5 m, oficinas administrativas y patio de maniobras.',
    licensingNote:
      'Uso de suelo industrial autorizado; gestionamos tu visto bueno de Protección Civil, impacto ambiental y licencia municipal.',
    specs: [
      { label: 'Área total', value: '1,200 m²' },
      { label: 'Altura libre', value: '9.5 metros' },
      { label: 'Andenes', value: '2 andenes + 1 rampa niveladora' },
      { label: 'Energía', value: 'Subestación 75 kVA' },
      { label: 'Seguridad', value: 'Parque cerrado con caseta 24/7' },
    ],
    imageUrl: '/src/assets/images/prop_industrial_warehouse_1796937156079.jpg',
    visualType: 'photo',
    whatsappMessage:
      'Hola CG Bienes Raíces, me interesa la Nave Industrial en El Marqués (CG-308, Renta).',
  },
  {
    id: 'casa-zibata',
    code: 'CG-115',
    title: 'Casa Residencial con Roof Garden',
    operation: 'venta',
    segment: 'residencial',
    priceDisplay: '$3,650,000 MXN',
    priceValue: 3650000,
    location: 'Zibatá, Querétaro',
    municipality: 'El Marqués',
    areaM2: 210,
    highlights: ['3 recámaras', '210 m² const.', 'Alberca común'],
    summary:
      'Casa en privada con vista panorámica al valle de Zibatá. Destaca su roof garden pergolado en tercer nivel con asador, recámara principal con vestidor y acceso a amenidades con alberca y casa club.',
    licensingNote:
      'Propiedad lista para escriturar; asesoría completa en avalúo, notaría y trámites de traslado de dominio.',
    specs: [
      { label: 'Construcción', value: '210 m²' },
      { label: 'Terreno', value: '165 m²' },
      { label: 'Recámaras', value: '3 + sala de TV' },
      { label: 'Roof Garden', value: 'Pergolado con vista al valle' },
      { label: 'Amenidades', value: 'Alberca y vigilancia 24/7' },
    ],
    imageUrl: '/src/assets/images/prop_zibata_house_1796937156621.jpg',
    visualType: 'photo',
    whatsappMessage:
      'Hola CG Bienes Raíces, me interesa la Casa Residencial con Roof Garden en Zibatá (CG-115, Venta).',
  },
  {
    id: 'local-corregidora',
    code: 'CG-219',
    title: 'Local Comercial en Plaza Principal',
    operation: 'renta',
    segment: 'comercial',
    priceDisplay: '$24,500 MXN / mes',
    priceValue: 24500,
    location: 'Corregidora, Querétaro',
    municipality: 'Corregidora',
    areaM2: 110,
    highlights: ['110 m²', 'Terraza exterior', 'Listo p/ licencia'],
    summary:
      'Local en planta baja con amplio frente acristalado y terraza utilizable, ubicado en plaza de alto flujo vehicular y peatonal. Ideal para cafetería, restaurante boutique, showroom o servicios especializados.',
    licensingNote:
      'Dictamen de factibilidad de giro validado; incluye acompañamiento para licencia de funcionamiento, anuncio y Protección Civil.',
    specs: [
      { label: 'Superficie', value: '110 m² + 25 m² de terraza' },
      { label: 'Ubicación', value: 'Planta baja con frente a corredor' },
      { label: 'Instalaciones', value: 'Acometida trifásica e hidráulica' },
      { label: 'Estacionamiento', value: 'Amplio estacionamiento de plaza' },
      { label: 'Trámites', value: 'Factible para alimentos y comercio' },
    ],
    imageUrl: '/src/assets/images/prop_commercial_plaza_1796937159283.jpg',
    visualType: 'photo',
    whatsappMessage:
      'Hola CG Bienes Raíces, me interesa el Local Comercial en Corregidora (CG-219, Renta).',
  },
  {
    id: 'terreno-carretera-57',
    code: 'CG-402',
    title: 'Terreno Comercial e Industrial',
    operation: 'venta',
    segment: 'industrial',
    priceDisplay: '$6,200,000 MXN',
    priceValue: 6200000,
    location: 'Carretera 57, Querétaro',
    municipality: 'Querétaro',
    areaM2: 1500,
    highlights: ['1,500 m²', 'Uso mixto', 'Escriturado'],
    summary:
      'Predio plano de forma regular con frente directo hacia vialidad primaria sobre el corredor Carretera 57. Excelente exposición para desarrollo de bodegas, centro de distribución urbano o plaza de servicios.',
    licensingNote:
      'Escriturado con predial al día y zonificación de uso mixto comercial-industrial verificada ante municipio.',
    specs: [
      { label: 'Superficie total', value: '1,500 m² (30 m × 50 m)' },
      { label: 'Frente', value: '30 metros lineales a vialidad' },
      { label: 'Uso de suelo', value: 'Comercial e industrial ligero' },
      { label: 'Topografía', value: 'Plana, listo para proyecto' },
      { label: 'Estatus legal', value: 'Escritura pública individual' },
    ],
    visualType: 'cadastral',
    whatsappMessage:
      'Hola CG Bienes Raíces, me interesa el Terreno Comercial / Industrial en Carretera 57 (CG-402, Venta).',
  },
];

export interface LicensingService {
  number: string;
  id: string;
  title: string;
  timeframe: string;
  description: string;
  deliverables: string[];
  whatsappMessage: string;
}

export const LICENSING_SERVICES: LicensingService[] = [
  {
    number: '01',
    id: 'licencia-funcionamiento',
    title: 'Licencia de Funcionamiento Municipal',
    timeframe: '15 a 30 días hábiles',
    description:
      'Gestión integral ante el municipio para apertura, regularización o renovación anual de comercios, oficinas, restaurantes y plantas industriales.',
    deliverables: [
      'Integración de expediente normativo completo',
      'Seguimiento en ventanilla hasta entrega de placa',
      'Alineación de giro y compatibilidad municipal',
    ],
    whatsappMessage:
      'Hola CG Bienes Raíces, necesito cotizar el trámite de Licencia de Funcionamiento Municipal.',
  },
  {
    number: '02',
    id: 'uso-de-suelo',
    title: 'Uso de Suelo y Factibilidad de Giro',
    timeframe: '10 a 20 días hábiles',
    description:
      'Dictámenes de uso de suelo y análisis previo de factibilidad antes de firmar contratos de compra o arrendamiento, evitando inversiones en inmuebles no compatibles.',
    deliverables: [
      'Verificación de zonificación y coeficiente COS/CUS',
      'Dictamen de factibilidad de giro comercial o industrial',
      'Revisión preventiva antes de firma de contrato',
    ],
    whatsappMessage:
      'Hola CG Bienes Raíces, necesito asesoría sobre Uso de Suelo y Factibilidad de Giro.',
  },
  {
    number: '03',
    id: 'proteccion-civil',
    title: 'Visto Bueno de Protección Civil',
    timeframe: '15 a 25 días hábiles',
    description:
      'Elaboración de carpetas técnicas, programas internos de Protección Civil, dictámenes estructurales y eléctricos, señalética y cumplimiento en inspecciones.',
    deliverables: [
      'Programa Interno de Protección Civil (PIPC)',
      'Validación de extintores, rutas y señalización',
      'Acompañamiento técnico durante visita de inspección',
    ],
    whatsappMessage:
      'Hola CG Bienes Raíces, necesito tramitar el Visto Bueno de Protección Civil.',
  },
  {
    number: '04',
    id: 'licencias-especiales',
    title: 'Licencias Especiales, Anuncios y Sanidad',
    timeframe: '20 a 40 días hábiles',
    description:
      'Permisos de anuncios publicitarios en fachada o tótem, manifiestos de impacto ambiental, avisos sanitarios COFEPRIS y licencias de venta de bebidas.',
    deliverables: [
      'Licencia de anuncio denominativo o luminoso',
      'Aviso de funcionamiento COFEPRIS y salubridad',
      'Gestión ambiental estatal y licencias especiales',
    ],
    whatsappMessage:
      'Hola CG Bienes Raíces, necesito información sobre Licencias Especiales, Anuncios o COFEPRIS.',
  },
];

export interface BusinessPermitGuide {
  id: string;
  label: string;
  sector: string;
  estimatedDays: string;
  permits: string[];
  advisoryNote: string;
  whatsappMessage: string;
}

export const BUSINESS_PERMIT_GUIDES: BusinessPermitGuide[] = [
  {
    id: 'restaurante',
    label: 'Restaurante o Cafetería',
    sector: 'Alimentos y Bebidas',
    estimatedDays: '25 a 35 días hábiles',
    permits: [
      'Factibilidad de giro y uso de suelo',
      'Visto Bueno de Protección Civil (instalación de gas y aforo)',
      'Aviso de funcionamiento sanitario (COFEPRIS)',
      'Licencia Municipal de Funcionamiento',
      'Permiso de anuncio exterior y licencia de alcoholes (si aplica)',
    ],
    advisoryNote:
      'Recomendamos validar el uso de suelo y cajones de estacionamiento antes de firmar el contrato de renta.',
    whatsappMessage:
      'Hola CG Bienes Raíces, quiero cotizar el paquete de licencias para abrir un Restaurante o Cafetería.',
  },
  {
    id: 'comercio',
    label: 'Local Comercial u Oficina',
    sector: 'Retail y Servicios',
    estimatedDays: '15 a 25 días hábiles',
    permits: [
      'Dictamen de uso de suelo comercial o servicios',
      'Visto Bueno de Protección Civil de bajo o mediano riesgo',
      'Licencia Municipal de Funcionamiento',
      'Permiso de anuncio denominativo en fachada',
    ],
    advisoryNote:
      'Trámite ágil cuando la plaza comercial cuenta con régimen de condominio y dictamen general vigente.',
    whatsappMessage:
      'Hola CG Bienes Raíces, quiero cotizar los permisos para un Local Comercial u Oficina.',
  },
  {
    id: 'industrial',
    label: 'Nave Industrial o Logística',
    sector: 'Manufactura y Almacenaje',
    estimatedDays: '30 a 45 días hábiles',
    permits: [
      'Uso de suelo industrial y compatibilidad de proceso',
      'Programa Interno de Protección Civil (PIPC) con dictámenes',
      'Registro o Manifiesto de Impacto Ambiental',
      'Licencia Municipal de Funcionamiento Industrial',
    ],
    advisoryNote:
      'Coordinamos la búsqueda de nave dentro de parque industrial autorizado en paralelo a tu gestoría normativa.',
    whatsappMessage:
      'Hola CG Bienes Raíces, necesito cotizar permisos y licencias para una Nave Industrial o Logística.',
  },
  {
    id: 'salud',
    label: 'Clínica o Consultorio',
    sector: 'Servicios Médicos',
    estimatedDays: '20 a 30 días hábiles',
    permits: [
      'Factibilidad de giro para servicios de salud',
      'Aviso de funcionamiento y responsable sanitario (COFEPRIS)',
      'Visto Bueno de Protección Civil y manejo RPBI',
      'Licencia Municipal de Funcionamiento',
    ],
    advisoryNote:
      'Verificamos cumplimiento de accesibilidad, señalización clínica y normativa sanitaria desde el plano inicial.',
    whatsappMessage:
      'Hola CG Bienes Raíces, requiero asesoría de licencias y permisos para una Clínica o Consultorio.',
  },
];

export interface CaseStudy {
  id: string;
  monogram: string;
  client: string;
  sector: string;
  municipality: string;
  metricValue: string;
  metricLabel: string;
  statusLine: string;
  challenge: string;
  outcome: string;
  permits: string[];
  quote: string;
  spokesperson: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'la-terraza',
    monogram: 'GT',
    client: 'Grupo Gastronómico La Terraza',
    sector: 'Restaurante y Hospitalidad',
    municipality: 'Corregidora, Qro.',
    metricValue: '28 días',
    metricLabel: 'De dictamen a apertura legal',
    statusLine: 'Operando al 100% · Sucursal inaugurada en fecha',
    challenge:
      'Requerían validar la factibilidad de terraza y obtener permisos municipales antes de concluir la remodelación del local.',
    outcome:
      'Integración simultánea de carpeta de Protección Civil, licencia de funcionamiento y permiso de anuncio luminoso sin observaciones.',
    permits: [
      'Licencia de Funcionamiento',
      'Protección Civil',
      'Permiso de Anuncio',
      'Aviso COFEPRIS',
    ],
    quote:
      'Abrimos exactamente en la fecha proyectada y con toda la documentación lista ante inspecciones.',
    spokesperson: 'Dirección de Operaciones, Grupo Gastronómico La Terraza',
  },
  {
    id: 'logistica-bajio',
    monogram: 'LB',
    client: 'Logística Bajío Industrial',
    sector: 'Almacenaje y Distribución',
    municipality: 'El Marqués, Qro.',
    metricValue: '1,200 m²',
    metricLabel: 'Nave rentada y regularizada',
    statusLine: 'Operando al 100% · Contrato y licencias en paralelo',
    challenge:
      'Necesitaban arrendar una nave con subestación eléctrica y contar con permisos estatales y municipales antes de recibir inventario.',
    outcome:
      'Ubicamos la nave ideal en El Marqués y gestionamos en paralelo el uso de suelo, Programa Interno de Protección Civil e impacto ambiental.',
    permits: [
      'Arrendamiento Industrial',
      'Uso de Suelo Industrial',
      'Protección Civil',
      'Impacto Ambiental',
    ],
    quote:
      'Tener un solo equipo para la nave y toda la tramitología nos ahorró meses de retraso operativo.',
    spokesperson: 'Gerencia Regional, Logística Bajío Industrial',
  },
  {
    id: 'centro-medico-san-angel',
    monogram: 'CM',
    client: 'Centro Médico Integral San Ángel',
    sector: 'Salud y Consultorios',
    municipality: 'Querétaro, Qro.',
    metricValue: '100%',
    metricLabel: 'Cumplimiento sanitario y municipal',
    statusLine: 'Operando al 100% · 6 consultorios habilitados',
    challenge:
      'Buscaban un inmueble céntrico en renta que cumpliera con requisitos sanitarios y de accesibilidad para múltiples especialidades.',
    outcome:
      'Seleccionamos el inmueble con factibilidad verificada y tramitamos aviso de funcionamiento COFEPRIS y licencia municipal completa.',
    permits: [
      'Búsqueda de Inmueble',
      'Factibilidad de Giro',
      'Aviso de Funcionamiento',
      'Licencia Municipal',
    ],
    quote:
      'Su revisión previa de factibilidad evitó que firmáramos un local incompatible con giro médico.',
    spokesperson: 'Administración Clínica, Centro Médico Integral San Ángel',
  },
];
