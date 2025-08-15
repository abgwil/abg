import { LegalService } from '../types';
import { ShieldCheckIcon, UsersIcon, KanbanIcon, CrmIcon, DatabaseIcon, BookOpenIcon, FinancialsIcon } from '../components/icons/InterfaceIcons';

export const legalServices: LegalService[] = [
    {
        id: 'penal',
        slug: 'derecho-penal',
        title: 'Defensa Penal',
        category: 'Litigio y Defensa',
        shortDescription: 'Defensa especializada en casos penales, desde la investigación hasta el juicio oral, incluyendo delitos de propiedad, tránsito y económicos.',
        longDescription: `<p>Ofrecemos una defensa penal integral y estratégica para proteger sus derechos en todas las etapas del proceso. Nuestra experiencia abarca una amplia gama de delitos, garantizando una representación legal robusta y personalizada.</p>`,
        keyPoints: [
            'Defensa en delitos contra la propiedad (robos, estafas).',
            'Defensa en delitos de tránsito y accidentes.',
            'Defensa en delitos económicos y financieros.',
            'Apelaciones y recursos en procesos penales.'
        ],
        price: 800,
        priceInfo: 'Desde $800 (según complejidad)',
        icon: ShieldCheckIcon
    },
    {
        id: 'civil',
        slug: 'derecho-civil',
        title: 'Derecho Civil',
        category: 'Litigio y Defensa',
        shortDescription: 'Resolución de conflictos y litigios sobre incumplimientos contractuales, herencias, propiedad y daños y perjuicios.',
        longDescription: `<p>Manejamos una amplia variedad de disputas civiles, buscando soluciones eficientes a través de la negociación o el litigio para proteger su patrimonio y sus derechos contractuales.</p>`,
        keyPoints: [
            'Litigios por incumplimiento contractual.',
            'Procesos de herencias y sucesiones.',
            'Reclamaciones por daños y perjuicios.',
            'Disputas sobre propiedad y posesión de bienes.'
        ],
        price: 700,
        priceInfo: 'Desde $700 (según cuantía)',
        icon: KanbanIcon
    },
    {
        id: 'comercial',
        slug: 'derecho-comercial',
        title: 'Derecho Comercial',
        category: 'Empresarial',
        shortDescription: 'Asesoría en la constitución de sociedades, contratos mercantiles, propiedad intelectual y litigios comerciales.',
        longDescription: `<p>Brindamos asesoría legal integral para empresas, desde su creación hasta la gestión de operaciones complejas, asegurando el cumplimiento normativo y protegiendo sus activos comerciales.</p>`,
        keyPoints: [
            'Constitución y disolución de sociedades.',
            'Redacción y revisión de contratos mercantiles.',
            'Protección de propiedad intelectual.',
            'Cobro de deudas comerciales y litigios.'
        ],
        price: 900,
        priceInfo: 'Desde $900',
        icon: CrmIcon
    },
    {
        id: 'laboral',
        slug: 'derecho-laboral',
        title: 'Derecho Laboral',
        category: 'Empresarial',
        shortDescription: 'Asesoría para empleadores y defensa de trabajadores en despidos, reclamaciones de beneficios y conflictos laborales.',
        longDescription: `<p>Ofrecemos representación tanto para empleadores como para trabajadores, garantizando el cumplimiento de la normativa laboral y defendiendo los derechos en disputas contractuales y de terminación laboral.</p>`,
        keyPoints: [
            'Demandas por despido intempestivo.',
            'Reclamación de beneficios sociales.',
            'Elaboración de contratos de trabajo.',
            'Asesoría en conflictos y negociaciones.'
        ],
        price: 650,
        priceInfo: 'Desde $650',
        icon: UsersIcon
    },
    {
        id: 'transito',
        slug: 'derecho-de-transito',
        title: 'Derecho de Tránsito',
        category: 'Litigio y Defensa',
        shortDescription: 'Defensa en infracciones, asesoría en accidentes de tránsito y recuperación de licencias de conducir suspendidas.',
        longDescription: `<p>Nos especializamos en la defensa de sus derechos frente a infracciones y accidentes de tránsito, manejando todos los procedimientos administrativos y judiciales necesarios.</p>`,
        keyPoints: [
            'Defensa en infracciones de tránsito.',
            'Asesoría y representación en accidentes.',
            'Recuperación de licencias suspendidas.',
            'Trámites ante autoridades de tránsito.'
        ],
        price: 500,
        priceInfo: 'Desde $500',
        icon: ShieldCheckIcon
    },
    {
        id: 'aduanero',
        slug: 'derecho-aduanero',
        title: 'Derecho Aduanero',
        category: 'Empresarial',
        shortDescription: 'Gestión de recursos administrativos, liberación de mercancías, y defensa en litigios y sanciones aduaneras.',
        longDescription: `<p>Proveemos asesoría experta para navegar el complejo marco del derecho aduanero, optimizando sus operaciones de comercio exterior y resolviendo disputas con la autoridad aduanera.</p>`,
        keyPoints: [
            'Recursos administrativos aduaneros.',
            'Liberación de mercancías retenidas.',
            'Asesoría en clasificación arancelaria.',
            'Defensa en litigios y sanciones.'
        ],
        price: 600,
        priceInfo: 'Desde $600',
        icon: DatabaseIcon
    },
    {
        id: 'familia',
        slug: 'derecho-de-familia',
        title: 'Derecho de Familia',
        category: 'Personal y Familiar',
        shortDescription: 'Asesoría y representación en divorcios, pensiones alimenticias, custodia de hijos y regímenes patrimoniales.',
        longDescription: `<p>Manejamos los asuntos de familia con la sensibilidad y profesionalismo que merecen, protegiendo sus intereses y buscando soluciones justas y duraderas.</p>`,
        keyPoints: [
            'Divorcios de mutuo acuerdo y contenciosos.',
            'Fijación y reclamación de pensiones alimenticias.',
            'Custodia y tenencia de menores.',
            'Adopciones y tutelas.'
        ],
        price: 700,
        priceInfo: 'Desde $700',
        icon: UsersIcon
    },
    {
        id: 'cobranzas',
        slug: 'cobro-de-deudas',
        title: 'Cobro de Deudas',
        category: 'Financiero',
        shortDescription: 'Gestión extrajudicial y judicial para la recuperación efectiva de carteras vencidas, pagarés y facturas.',
        longDescription: `<p>Implementamos estrategias efectivas para la recuperación de sus créditos, desde la negociación amistosa hasta la ejecución judicial de garantías y bienes.</p>`,
        keyPoints: [
            'Juicios ejecutivos y monitorios.',
            'Cobro de letras de cambio, pagarés y facturas.',
            'Negociación de acuerdos de pago.',
            'Ejecución de garantías.'
        ],
        price: 450,
        priceInfo: 'Desde $450',
        icon: FinancialsIcon
    },
    {
        id: 'constitucional',
        slug: 'acciones-constitucionales',
        title: 'Acciones Constitucionales',
        category: 'Litigio y Defensa',
        shortDescription: 'Presentación de acciones de protección, habeas corpus, habeas data y otras garantías constitucionales.',
        longDescription: `<p>Defendemos sus derechos fundamentales a través de las herramientas que ofrece la Constitución, garantizando una protección efectiva frente a actos de la autoridad pública.</p>`,
        keyPoints: [
            'Acciones de protección.',
            'Habeas corpus y habeas data.',
            'Acceso a la información pública.',
            'Medidas cautelares constitucionales.'
        ],
        price: 850,
        priceInfo: 'Desde $850',
        icon: ShieldCheckIcon
    },
    {
        id: 'asesoria-empresarial',
        slug: 'servicios-empresariales',
        title: 'Servicios para Empresas',
        category: 'Empresarial',
        shortDescription: 'Consultoría legal integral, patrocinio en procesos, asesoría en contratos, licitaciones y cumplimiento normativo.',
        longDescription: `<p>Ofrecemos un paquete de servicios legales diseñado para las necesidades de su empresa, actuando como su departamento legal externo para prevenir riesgos y optimizar operaciones.</p>`,
        keyPoints: [
            'Consultoría legal empresarial integral.',
            'Patrocinio en procesos administrativos y judiciales.',
            'Asesoría en licitaciones públicas.',
            'Protección de datos y cumplimiento.'
        ],
        price: 1000,
        priceInfo: 'Desde $1000',
        icon: CrmIcon
    },
];