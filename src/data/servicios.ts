import type { NombreIcono } from '../components/Icono.astro';

export type Categoria = 'especificos' | 'atencion' | 'consultoria';

export interface Servicio {
  slug: string;
  titulo: string;
  tituloMenu?: string;
  categoria: Categoria;
  icono: NombreIcono;
  resumen: string;
  descripcion: string;
  incluye: string[];
  destinatarios: string[];
}

export const categorias: Record<Categoria, { titulo: string; descripcion: string }> = {
  especificos: {
    titulo: 'Servicios',
    descripcion: 'Trámites y gestiones puntuales, resueltos con firma profesional y en tiempo.',
  },
  atencion: {
    titulo: 'Atención integral',
    descripcion: 'Acompañamiento contable e impositivo permanente según tu situación fiscal.',
  },
  consultoria: {
    titulo: 'Empresas',
    descripcion: 'Asesoramiento estratégico para tomar mejores decisiones.',
  },
};

export const servicios: Servicio[] = [
  {
    slug: 'certificacion-de-ingresos',
    titulo: 'Certificación de Ingresos',
    categoria: 'especificos',
    icono: 'certificado',
    resumen:
      'Certificaciones contables firmadas por Contador Público y legalizadas por el Consejo Profesional.',
    descripcion:
      'Emitimos certificaciones de ingresos para alquileres, créditos, tarjetas, visas, trámites migratorios y cualquier gestión que requiera acreditar tus ingresos. Analizamos la documentación respaldatoria y gestionamos la legalización ante el Consejo Profesional de Ciencias Económicas.',
    incluye: [
      'Análisis de la documentación respaldatoria',
      'Confección y firma de la certificación',
      'Legalización ante el Consejo Profesional',
      'Certificaciones para alquileres, créditos, visas y licitaciones',
      'Entregas en plazos cortos',
    ],
    destinatarios: ['Monotributistas', 'Responsables Inscriptos', 'Profesionales independientes', 'Empresas'],
  },
  {
    slug: 'balances',
    titulo: 'Balances',
    categoria: 'especificos',
    icono: 'balance',
    resumen: 'Confección, firma y presentación de estados contables anuales.',
    descripcion:
      'Preparamos los estados contables de tu empresa conforme a las normas contables profesionales vigentes, con informe del auditor y presentación ante los organismos de control. Te entregamos información clara para entender la situación patrimonial, económica y financiera del negocio.',
    incluye: [
      'Estados contables anuales y de períodos intermedios',
      'Informe de auditoría y de compilación',
      'Presentación ante IGJ, DPPJ y organismos de control',
      'Manifestación de bienes y deudas',
      'Análisis e interpretación de resultados',
    ],
    destinatarios: ['Sociedades', 'Asociaciones y fundaciones', 'Empresas unipersonales', 'Personas humanas'],
  },
  {
    slug: 'empleadas-de-casas-particulares',
    titulo: 'Empleadas de Casas Particulares',
    tituloMenu: 'Casas Particulares',
    categoria: 'especificos',
    icono: 'hogar',
    resumen: 'Registración, recibos de sueldo y aportes del personal de casas particulares.',
    descripcion:
      'Nos ocupamos de que la relación laboral con el personal de casas particulares esté correctamente registrada y al día: alta en ARCA, cálculo de sueldos según las escalas vigentes, recibos, aportes, contribuciones y seguro de riesgos del trabajo.',
    incluye: [
      'Alta, modificaciones y baja en ARCA',
      'Liquidación mensual según escalas salariales vigentes',
      'Recibos de sueldo y volantes de pago de aportes',
      'Aguinaldo, vacaciones y licencias',
      'Liquidación final e indemnizaciones',
    ],
    destinatarios: ['Familias empleadoras', 'Personal de casas particulares'],
  },
  {
    slug: 'habilitaciones-comerciales-reba',
    titulo: 'Habilitaciones comerciales / REBA',
    tituloMenu: 'Habilitaciones / REBA',
    categoria: 'especificos',
    icono: 'local',
    resumen: 'Gestión de habilitaciones municipales e inscripción en el REBA.',
    descripcion:
      'Te acompañamos en la apertura y regularización de tu comercio: relevamos los requisitos del municipio, armamos la documentación y gestionamos la habilitación. Además tramitamos la inscripción y renovación en el Registro de Bebidas Alcohólicas (REBA) para locales que comercializan bebidas.',
    incluye: [
      'Relevamiento de requisitos según rubro y municipio',
      'Armado y presentación de la documentación',
      'Seguimiento del trámite de habilitación',
      'Inscripción y renovación anual en el REBA',
      'Cambios de titularidad, rubro o domicilio',
    ],
    destinatarios: ['Comercios', 'Gastronomía', 'Almacenes y autoservicios', 'Emprendedores'],
  },
  {
    slug: 'liquidacion-de-sueldos',
    titulo: 'Liquidación de sueldos',
    categoria: 'especificos',
    icono: 'sueldos',
    resumen: 'Liquidación de haberes, cargas sociales y gestión laboral completa.',
    descripcion:
      'Liquidamos los sueldos de tu personal aplicando el convenio colectivo correspondiente, con recibos, declaraciones juradas y cargas sociales en término. Te asesoramos en altas, bajas, licencias y liquidaciones finales para evitar contingencias laborales.',
    incluye: [
      'Recibos de sueldo y Libro de Sueldos Digital',
      'Declaración jurada F.931 y cargas sociales',
      'Altas y bajas en Simplificación Registral',
      'Aplicación de convenios colectivos y aportes sindicales',
      'SAC, vacaciones y liquidaciones finales',
    ],
    destinatarios: ['Pymes', 'Comercios', 'Profesionales con personal', 'Sociedades'],
  },
  {
    slug: 'monotributistas',
    titulo: 'Atención a Monotributistas',
    tituloMenu: 'Monotributistas',
    categoria: 'atencion',
    icono: 'monotributo',
    resumen: 'Inscripción, recategorización, facturación y control de tus pagos.',
    descripcion:
      'Te acompañamos durante toda tu actividad como monotributista: elegimos la categoría correcta, controlamos tus topes de facturación y te avisamos a tiempo de recategorizaciones y vencimientos para que no tengas sorpresas.',
    incluye: [
      'Inscripción y alta de actividades',
      'Recategorizaciones semestrales',
      'Control de topes y de los parámetros de exclusión',
      'Facturación electrónica y puntos de venta',
      'Ingresos Brutos y regímenes simplificados provinciales',
    ],
    destinatarios: ['Profesionales', 'Comerciantes', 'Emprendedores', 'Prestadores de servicios'],
  },
  {
    slug: 'responsables-inscriptos',
    titulo: 'Atención a Responsables Inscriptos',
    tituloMenu: 'Responsables Inscriptos',
    categoria: 'atencion',
    icono: 'impuestos',
    resumen: 'IVA, Ganancias, Ingresos Brutos y regímenes de información.',
    descripcion:
      'Gestionamos el cumplimiento impositivo integral de personas humanas y empresas inscriptas en el régimen general, con planificación fiscal para optimizar la carga tributaria dentro del marco legal.',
    incluye: [
      'Declaraciones juradas de IVA y Libro IVA Digital',
      'Impuesto a las Ganancias y Bienes Personales',
      'Ingresos Brutos local y Convenio Multilateral',
      'Retenciones, percepciones y regímenes de información',
      'Planificación fiscal anual',
    ],
    destinatarios: ['Profesionales', 'Comercios', 'Pymes', 'Empresas'],
  },
  {
    slug: 'empleados-en-relacion-de-dependencia',
    titulo: 'Atención a Empleados en relación de dependencia',
    tituloMenu: 'Empleados en relación de dependencia',
    categoria: 'atencion',
    icono: 'empleado',
    resumen: 'Deducciones de Ganancias, SiRADIG y declaraciones juradas personales.',
    descripcion:
      'Si trabajás en relación de dependencia, te ayudamos a recuperar lo que te corresponde: cargamos tus deducciones en SiRADIG, controlamos las retenciones de tu empleador y presentamos tus declaraciones juradas de Ganancias y Bienes Personales cuando corresponda.',
    incluye: [
      'Carga de deducciones en SiRADIG (F.572 web)',
      'Control de retenciones de Ganancias',
      'Declaraciones juradas anuales de Ganancias y Bienes Personales',
      'Gestión de devoluciones',
      'Asesoramiento ante cambios de empleo o ingresos adicionales',
    ],
    destinatarios: ['Empleados', 'Jubilados y pensionados', 'Personal jerárquico'],
  },
  {
    slug: 'sociedades',
    titulo: 'Atención a Sociedades',
    tituloMenu: 'Sociedades',
    categoria: 'atencion',
    icono: 'sociedad',
    resumen: 'Constitución, gestión contable e impositiva de SAS, SRL y SA.',
    descripcion:
      'Te ayudamos a elegir el tipo societario adecuado, constituir la sociedad y llevar adelante su gestión contable, impositiva y societaria, con libros, actas y presentaciones al día.',
    incluye: [
      'Constitución de SAS, SRL y SA',
      'Inscripciones ante IGJ, DPPJ y ARCA',
      'Libros contables y societarios',
      'Actas de asamblea y directorio',
      'Liquidación de impuestos societarios',
    ],
    destinatarios: ['Socios fundadores', 'Pymes', 'Empresas familiares', 'Startups'],
  },
  {
    slug: 'embargos-y-fiscalizaciones',
    titulo: 'Atención embargos / fiscalizaciones',
    tituloMenu: 'Embargos / fiscalizaciones',
    categoria: 'atencion',
    icono: 'escudo',
    resumen: 'Respuesta a requerimientos, inspecciones y levantamiento de embargos.',
    descripcion:
      'Si recibiste una intimación, un requerimiento o tenés una cuenta embargada, analizamos tu situación, preparamos la respuesta técnica y te representamos ante el organismo para resolverlo lo antes posible.',
    incluye: [
      'Análisis de intimaciones y requerimientos de ARCA, ARBA y AGIP',
      'Acompañamiento en inspecciones y fiscalizaciones',
      'Descargos y presentaciones',
      'Gestión de levantamiento de embargos',
      'Adhesión a planes de pago',
    ],
    destinatarios: ['Personas humanas', 'Monotributistas', 'Responsables Inscriptos', 'Empresas'],
  },
  {
    slug: 'regularizacion-de-impuestos',
    titulo: 'Regularización de Impuestos',
    categoria: 'atencion',
    icono: 'regularizacion',
    resumen: 'Ponemos tu situación fiscal al día con el plan más conveniente.',
    descripcion:
      'Hacemos un diagnóstico completo de tu situación ante los organismos recaudadores, presentamos las declaraciones juradas pendientes y elegimos el plan de facilidades más conveniente para regularizar deudas.',
    incluye: [
      'Diagnóstico de situación fiscal',
      'Presentación de declaraciones juradas atrasadas',
      'Planes de facilidades de pago y moratorias',
      'Regularización de CUIT limitada o inactiva',
      'Seguimiento de cuotas y vencimientos',
    ],
    destinatarios: ['Personas humanas', 'Monotributistas', 'Responsables Inscriptos', 'Sociedades'],
  },
  {
    slug: 'consultoria-para-empresas',
    titulo: 'Consultoría general para empresas',
    tituloMenu: 'Consultoría para empresas',
    categoria: 'consultoria',
    icono: 'consultoria',
    resumen: 'Información y estrategia para hacer crecer tu negocio.',
    descripcion:
      'Trabajamos junto a la dirección de tu empresa para transformar los números en decisiones: analizamos costos y rentabilidad, armamos presupuestos y tableros de control, y diseñamos la estructura fiscal y societaria más eficiente para crecer.',
    incluye: [
      'Análisis de costos, márgenes y rentabilidad',
      'Presupuestos y proyecciones financieras',
      'Tableros de control e indicadores de gestión',
      'Planificación fiscal y societaria',
      'Acompañamiento en inversiones y nuevos proyectos',
    ],
    destinatarios: ['Pymes', 'Empresas familiares', 'Emprendimientos en crecimiento'],
  },
];

export const serviciosPorCategoria = (categoria: Categoria) =>
  servicios.filter((s) => s.categoria === categoria);
