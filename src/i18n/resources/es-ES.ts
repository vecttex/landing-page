/* -------------------------------------------------------------------------
 * es-ES — traducción del bundle estándar.
 *
 * Tipado como `Resources`: el compilador rechaza claves faltantes, claves
 * adicionales o listas con una cantidad de elementos diferente a pt-BR.
 * La estructura y el orden de las claves siguen los bundles de referencia.
 * ---------------------------------------------------------------------- */

import type { Resources } from "../types";

export const esES: Resources = {
  meta: {
    title: "Vecttex — Sitios web y aplicaciones profesionales para empresas",
    description:
      "Sitios web y aplicaciones para empresas que quieren ser tomadas en serio en internet. Atención directa por WhatsApp en todo Brasil.",
    ogTitle: "Vecttex — Conexión. Innovación. Tecnología.",
    ogDescription:
      "Sitios web y aplicaciones para empresas que quieren ser tomadas en serio en internet. Atención directa por WhatsApp.",
    ogLocale: "es_ES",
  },
  brand: {
    descriptor: "Tecnología y Desarrollo",
    claim:
      "Sitios web y aplicaciones para empresas que quieren ser tomadas en serio en internet.",
  },
  nav: {
    home: "Inicio",
    about: "Sobre nosotros",
    services: "Servicios",
  },
  common: {
    requestQuote: "Solicitar presupuesto",
    talkOnWhatsapp: "Hablar por WhatsApp",
    sendProject: "Enviar mi proyecto",
    seeMore: "Ver más",
    openMenuAria: "Abrir menú",
    closeAria: "Cerrar",
    whatsappAria: "Hablar por WhatsApp",
    themeSwitchLabel: "Tema claro",
    switchToLight: "Cambiar al tema claro",
    switchToDark: "Cambiar al tema oscuro",
    teamPhotoAlt: "El equipo de Vecttex trabajando en un proyecto",
  },
  contact: {
    address: "Gravataí - Rio Grande do Sul, Brasil",
    coverage: "Atención en línea en todo Brasil",
    hours: "· De lunes a viernes, de 09:00 a 19:00\n· Sábados, de 09:00 a 13:00",
    defaultMessage:
      "¡Hola! Llegué desde el sitio de Vecttex y me gustaría hablar sobre un proyecto.",
    labels: {
      email: "Correo electrónico",
      address: "Dirección",
      coverage: "Área de atención",
      hours: "Horarios",
    },
  },
  footer: {
    nav: "Navegación",
    projects: "Proyectos",
    contact: "Contacto",
    credit: "Hecho con atención a cada detalle",
  },
  fab: {
    status: "Atención en línea",
    lead: "Resuelve tus dudas ahora mismo con nuestro equipo por WhatsApp.",
    action: "Iniciar conversación",
  },
  /* ------------------------------------------------------------------ */
  /*  HOME                                                              */
  /* ------------------------------------------------------------------ */
  home: {
    hero: {
      badge: "Sitios web, aplicaciones y soluciones para empresas",
      title:
        "Sitios web y aplicaciones<br/>listos para<br/><accent>tu empresa</accent>",
      lead: "Desarrollamos sitios web y aplicaciones alineados con tu negocio, con atención directa por WhatsApp desde el primer contacto hasta la entrega.",
      cta: "Ver nuestros servicios",
    },
    stats: [
      { value: "6", label: "Formatos de proyecto" },
      { value: "100%", label: "Adaptados al móvil" },
      { value: "1:1", label: "Atención por WhatsApp" },
      { value: "5", label: "Etapas del briefing a la entrega" },
    ],
    pillars: [
      { id: "fit", label: "Un proyecto alineado con tu negocio" },
      { id: "whatsapp", label: "WhatsApp directo con quienes lo desarrollan" },
      { id: "craft", label: "Acabado y rendimiento" },
    ],
    about: {
      eyebrow: "Quiénes somos",
      title:
        "Un equipo enfocado en<brMd/> hacer que tu empresa<brMd/><accent>se vea como es.</accent>",
      lead: "Un equipo de tecnología que empieza por entender tu negocio, no el diseño. Cada proyecto parte de lo que tu empresa necesita comunicar.",
      cta: "Conoce Vecttex",
    },
    services: {
      eyebrow: "Servicios",
      title: "Lo que entregamos<br/> en cada proyecto.",
      lead: "Desde el primer borrador hasta la entrega, nos ocupamos de todo lo que hace que un sitio web se vea profesional y funcione como tal.",
      link: "Ver todos los servicios",
    },
    types: {
      eyebrow: "Tipos de proyecto",
      title: "Elige el formato<brSm/> adecuado para tu objetivo.",
      lead: "Cada negocio comunica de una manera diferente. Desarrollamos distintos formatos y también proyectos que rompen por completo con lo habitual.",
      link: "Ver todos los formatos",
    },
    process: {
      eyebrow: "Cómo funciona",
      title: "Un proceso<br/> <accent>sin sorpresas.</accent>",
      lead: "Desde el primer “buen día” por WhatsApp hasta la entrega, sabes exactamente en qué etapa está tu proyecto.",
      cta: "Ver el proceso completo",
    },
  },
  /* ------------------------------------------------------------------ */
  /*  ABOUT                                                             */
  /* ------------------------------------------------------------------ */
  about: {
    hero: {
      eyebrow: "Sobre nosotros",
      title:
        "Somos el equipo detrás de los <accent>sitios web que presentan</accent> tu negocio.",
      lead: "Vecttex es una empresa de tecnología dedicada a negocios que quieren una presencia digital a la altura de lo que ofrecen en el mundo real: sitios web, aplicaciones móviles y soluciones digitales para empresas.",
    },
    manifesto: {
      eyebrow: "Nuestra forma de trabajar",
      title: "Un sitio web no es solo una página.<br/><accent>Es la primera impresión.</accent>",
      paragraphs: [
        "Muchos negocios excelentes todavía son juzgados por una presencia digital que no corresponde a la calidad de lo que entregan. Nuestro trabajo es corregir ese desajuste.",
        "Cada proyecto se construye a partir del objetivo del cliente, ya sea un sitio institucional, una landing page, un catálogo en línea o algo fuera de lo habitual. El formato y el nivel de personalización se definen contigo, según lo que el proyecto necesita.",
      ],
    },
    devices: {
      web: { label: "Web", desc: "Diseño amplio y bien estructurado" },
      mobile: { label: "Móvil", desc: "Perfecto en la pantalla del teléfono" },
    },
    principles: {
      eyebrow: "Nuestros principios",
      title: "Lo que guía cada proyecto",
      lead: "Cuatro compromisos que aplicamos en cada trabajo, sin importar el tamaño de la empresa.",
      items: [
        {
          id: "clarity",
          title: "Claridad ante todo",
          desc: "Explicamos cada etapa con un lenguaje sencillo. Nunca te quedas sin saber qué sucede con tu proyecto.",
        },
        {
          id: "objective",
          title: "Objetivo antes que diseño",
          desc: "Antes de pensar en el diseño, entendemos qué necesita comunicar tu negocio y a quién.",
        },
        {
          id: "craft",
          title: "Acabado premium",
          desc: "Tipografía, espaciado, velocidad y detalle. Eso es lo que separa un sitio amateur de uno profesional.",
        },
        {
          id: "closeness",
          title: "Atención cercana",
          desc: "Hablas directamente por WhatsApp con el equipo que desarrolla tu proyecto.",
        },
      ],
    },
    links: [
      {
        id: "services",
        label: "Servicios",
        title: "Lo que hacemos",
        desc: "Lo que incluye cada proyecto y los formatos que desarrollamos.",
      },
      {
        id: "process",
        label: "Proceso",
        title: "Cómo trabajamos",
        desc: "Las cinco etapas del proyecto, desde el primer contacto hasta la entrega.",
      },
      {
        id: "contact",
        label: "Presupuesto",
        title: "Solicita un presupuesto",
        desc: "Responde cuatro preguntas rápidas y recibe una respuesta de nuestro equipo por WhatsApp.",
      },
    ],
  },
  /* ------------------------------------------------------------------ */
  /*  SERVICES                                                          */
  /* ------------------------------------------------------------------ */
  services: {
    hero: {
      eyebrow: "Servicios",
      title: "Todo lo que tu empresa necesita para <accent>existir bien en internet.</accent>",
      lead: "Sitios web y aplicaciones alineados con tu negocio, y el método que usamos para llegar allí desde el primer contacto hasta la entrega.",
    },
    deliverables: {
      eyebrow: "Lo que entregamos",
      title: "Incluido en cada proyecto",
      lead: "Elijas el formato que elijas, estos elementos forman parte de todos los sitios web que desarrollamos.",
      items: [
        {
          id: "design",
          title: "Diseño alineado con tu negocio",
          desc: "Un diseño adaptado a la identidad de tu empresa, con una jerarquía visual clara y una presentación que transmite confianza desde el primer vistazo.",
        },
        {
          id: "mobile",
          title: "Perfecto en el móvil",
          desc: "Tu sitio web impecable en el teléfono, la tableta y el ordenador, porque la mayoría de tus clientes llega desde un teléfono.",
        },
        {
          id: "performance",
          title: "Ligero y rápido",
          desc: "Imágenes optimizadas, código organizado y carga rápida para una navegación fluida con cualquier conexión.",
        },
        {
          id: "seo",
          title: "Listo para Google",
          desc: "Títulos, descripciones y estructura de contenido preparados para que encuentren tu negocio fácilmente.",
        },
        {
          id: "contact",
          title: "Contacto integrado",
          desc: "Botones y enlaces directos a WhatsApp que convierten las visitas al sitio en conversaciones reales con tu empresa.",
        },
        {
          id: "support",
          title: "Soporte del equipo",
          desc: "Dudas, ajustes y seguimiento con atención humana y directa durante el proyecto y después de la entrega.",
        },
      ],
    },
    types: {
      eyebrow: "Tipos de proyecto",
      title: "Formatos que desarrollamos",
      lead: "Elige el formato que combina con tu objetivo o cuéntanos qué necesitas y construiremos la solución contigo.",
      items: [
        {
          id: "institucional",
          title: "Sitio web institucional",
          tag: "Autoridad",
          desc: "La presencia oficial de tu empresa: historia, servicios, diferenciales y canales de contacto en un solo lugar.",
          points: ["Páginas internas", "Sobre nosotros y servicios", "Contacto integrado"],
        },
        {
          id: "apresentacao",
          title: "Sitio web de presentación",
          tag: "Vitrina",
          desc: "Ideal para establecimientos que necesitan mostrar el espacio, el menú, los servicios y la ubicación.",
          points: ["Galería de fotos", "Ubicación y horarios", "Contacto rápido"],
        },
        {
          id: "landing",
          title: "Landing page",
          tag: "Conversión",
          desc: "Una página objetiva y persuasiva, creada para divulgar una oferta, un servicio o una campaña específica.",
          points: ["Enfocada en la acción", "Carga rápida", "Lista para anuncios"],
        },
        {
          id: "portfolio",
          title: "Portafolio",
          tag: "Trabajos",
          desc: "Para profesionales y estudios que necesitan mostrar proyectos, casos y resultados con elegancia.",
          points: ["Galerías organizadas", "Páginas de proyecto", "Estilo editorial"],
        },
        {
          id: "catalogo",
          title: "Catálogo en línea",
          tag: "Productos",
          desc: "Tus productos y servicios organizados por categoría, con pedidos o presupuestos directamente por WhatsApp.",
          points: ["Categorías y filtros", "Fichas de producto", "Pedidos por WhatsApp"],
        },
        {
          id: "personalizado",
          title: "Proyectos personalizados",
          tag: "A medida",
          desc: "¿Necesitas algo diferente? Estudiamos la necesidad y desarrollamos una solución específica para tu caso.",
          points: ["Alcance a medida", "Funciones específicas", "Análisis previo"],
        },
      ],
      custom: {
        title: "¿Tu proyecto no encaja en ninguno de estos formatos?",
        desc: "No hay problema. Evaluamos tu necesidad y desarrollamos una solución a medida, con el alcance definido contigo.",
        cta: "Describir mi proyecto",
      },
    },
    process: {
      eyebrow: "Cómo funciona",
      title: "Cinco etapas,<br/> <accent>del briefing a la entrega.</accent>",
      lead: "Un proceso transparente, pensado para quienes no conocen de tecnología y solo quieren un sitio web profesional funcionando, sin complicaciones.",
      items: [
        {
          id: "discovery",
          title: "Entendemos tu negocio",
          desc: "Hablamos por WhatsApp para conocer tu empresa, el público al que atiendes y el objetivo del proyecto.",
          detail: [
            "Conversación inicial sin compromiso",
            "Mapeo de objetivos y referencias",
            "Definición clara de lo que el sitio debe resolver",
          ],
        },
        {
          id: "planning",
          title: "Planificamos el proyecto",
          desc: "Definimos las secciones, la estructura de las páginas y el formato ideal para lo que necesitas presentar.",
          detail: [
            "Estructura y mapa de páginas",
            "Dirección visual y organización del contenido",
            "Alcance y plazo acordados antes de empezar",
          ],
        },
        {
          id: "development",
          title: "Desarrollamos el sitio web",
          desc: "Nuestro equipo crea el proyecto con un diseño alineado con tu negocio, versión móvil y atención a cada detalle.",
          detail: [
            "Diseño y desarrollo del proyecto",
            "Versión adaptable para todos los dispositivos",
            "Pruebas de navegación y rendimiento",
          ],
        },
        {
          id: "presentation",
          title: "Presentamos el resultado",
          desc: "Ves el proyecto terminado, navegas por cada pantalla y señalas lo que quieres cambiar. Los ajustes se hacen en esta etapa.",
          detail: [
            "Presentación completa del proyecto",
            "Indicas los ajustes que quieras",
            "Lo refinamos hasta que coincida con tus expectativas",
          ],
        },
        {
          id: "delivery",
          title: "Aprobación y entrega",
          desc: "Con todo acordado, publicamos el proyecto y seguimos disponibles para dudas y soporte.",
          detail: [
            "Publicación del proyecto aprobado",
            "Orientaciones de uso",
            "Soporte continuo por WhatsApp",
          ],
        },
      ],
    },
    prepare: {
      eyebrow: "Antes de empezar",
      title: "Lo que ayuda a<br/> <accent>acelerar el proyecto.</accent>",
      lead: "Nada de esto es obligatorio para iniciar la conversación, pero cuanta más información tengamos, más rápido llegaremos al resultado ideal.",
      cta: "Comenzar mi proyecto",
      items: [
        { id: "business", title: "Información del negocio", desc: "Nombre, a qué te dedicas, diferenciales, horarios y formas de contacto." },
        { id: "media", title: "Imágenes y logotipo", desc: "Fotos del espacio, los productos o el equipo. Si no las tienes, te orientaremos." },
        { id: "goal", title: "Objetivo del sitio web", desc: "Recibir contactos, mostrar el catálogo o divulgar un servicio específico." },
        { id: "references", title: "Referencias que te gustan", desc: "Los sitios web que te gustan nos ayudan a definir más rápido la dirección visual." },
      ],
    },
    extras: {
      eyebrow: "Servicios adicionales",
      title: "Más allá del sitio web, si<brSm/> necesitas algo más.",
      lead: "Servicios opcionales que puedes añadir al proyecto, con el alcance acordado antes de empezar.",
      items: [
        { id: "hosting", title: "Alojamiento del sitio web", desc: "Nos ocupamos del alojamiento para que no tengas que preocuparte por la parte técnica: tu sitio en línea, estable y monitorizado.", highlight: "Servicio opcional: las condiciones se acuerdan directamente contigo, sin permanencia.", points: ["Sitio web en línea y estable", "Nos ocupamos de la parte técnica", "Cancela libremente en cualquier momento"] },
        { id: "app", title: "Aplicación móvil", desc: "Además del sitio web, también desarrollamos aplicaciones móviles. Definimos contigo qué hará la aplicación.", highlight: "Las funcionalidades se definen con el cliente: no prometemos nada antes de analizar el proyecto.", points: ["Alcance definido en conversación", "Proyecto evaluado caso por caso", "Desarrollo después de la alineación"] },
      ],
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Todo claro,<br/> desde el principio.",
      lead: "Si alguna pregunta no está respondida aquí, escríbenos por WhatsApp usando el botón en la esquina de la pantalla.",
      items: [
        { id: "scope", q: "¿Solo desarrollan sitios de presentación?", a: "No. Los sitios de presentación son una parte de lo que hacemos. También desarrollamos sitios institucionales, landing pages, portafolios, catálogos en línea y proyectos personalizados según la necesidad." },
        { id: "support", q: "¿Cómo funciona el soporte?", a: "El soporte se realiza por WhatsApp, de forma directa y personal. Hablas con nuestro equipo para resolver dudas y seguir el proyecto durante el desarrollo y después de la entrega." },
        { id: "materials", q: "¿Necesito tener el logotipo y las fotos listos para empezar?", a: "No es obligatorio. Cuanto más material tengas, más rápido avanzará el proyecto, pero si todavía no lo tienes, te orientaremos sobre qué producir y avanzaremos con lo disponible." },
        { id: "apps", q: "¿Desarrollan aplicaciones?", a: "Sí, la aplicación móvil es un servicio adicional. Las funcionalidades se definen junto con el cliente después de entender las necesidades del proyecto." },
        { id: "quote", q: "¿Cómo solicito un presupuesto?", a: "Escríbenos por WhatsApp o toca Solicitar presupuesto y responde cuatro preguntas rápidas. Cuando entendamos el alcance de tu proyecto, te enviaremos todas las condiciones directamente." },
      ],
    },
  },
  /* ------------------------------------------------------------------ */
  /*  PRESUPUESTO — ventana por etapas (components/QuoteModal.tsx).     */
  /*  Reemplaza la antigua página de contacto: preguntas fáciles        */
  /*  primero, datos personales al final, resumen y envío por WhatsApp. */
  /* ------------------------------------------------------------------ */
  quote: {
    ariaLabel: "Solicitar presupuesto",
    steps: [
      { id: "contact", label: "Contacto" },
      { id: "profile", label: "Perfil" },
      { id: "company", label: "Empresa" },
      { id: "project", label: "Proyecto" },
      { id: "deadline", label: "Plazo" },
    ],
    contact: {
      title: "¿Cómo te llamamos?",
      lead: "Empieza por lo básico: quién eres y cómo podemos contactarte.",
      nameLabel: "Nombre completo *",
      namePlaceholder: "Tu nombre completo",
      phoneLabel: "Teléfono / WhatsApp *",
      countryCodeLabel: "Código de país",
      phonePlaceholder: "(51) 99999-9999",
      emailLabel: "Correo de contacto *",
      emailPlaceholder: "tu@tuempresa.com",
      errors: {
        name: "Cuéntanos tu nombre completo.",
        phoneRequired: "Necesitamos tu teléfono de contacto.",
        phoneInvalid:
          "Ese número no parece válido. Revísalo e inténtalo de nuevo.",
        emailRequired: "Necesitamos tu correo de contacto.",
        emailInvalid: "Ese correo no parece válido. Revísalo e inténtalo de nuevo.",
      },
      privacyNote:
        "Este sitio no almacena ningún dato. Al finalizar, el resumen de tus respuestas se prepara para que lo envíes por WhatsApp.",
    },
    profile: {
      title: "¿Para quién es el proyecto?",
      lead: "Esto nos ayuda a entender el tamaño y la forma del proyecto.",
      options: [
        {
          id: "company",
          title: "Para mi empresa",
          desc: "Un negocio que necesita presencia profesional en internet.",
        },
        {
          id: "agency",
          title: "Agencia o socio",
          desc: "Quiero desarrollar para un cliente o en alianza.",
        },
        {
          id: "freelancer",
          title: "Profesional independiente / autónomo",
          desc: "Trabajo por cuenta propia y quiero difundir mi servicio.",
        },
        {
          id: "other",
          title: "Otro",
          desc: "Ninguna de las opciones anteriores.",
        },
      ],
    },
    company: {
      title: "¿Y tu empresa?",
      lead: "Cuéntanos el nombre de la empresa y un poco sobre el proyecto.",
      companyLabel: "Nombre de la empresa *",
      companyPlaceholder: "Nombre de tu negocio",
      aboutLabel: "Sobre el proyecto *",
      aboutPlaceholder:
        "Cuenta qué hace tu empresa y qué esperas del sitio...",
      aboutHint:
        "Escríbelo a tu manera, sin prisa. Con esto armamos la propuesta adecuada para ti.",
      errors: {
        company: "¿Cómo se llama tu empresa?",
        about:
          "Cuéntanos un poco más: qué hace tu empresa y qué esperas del sitio.",
      },
    },
    project: {
      title: "¿Qué tipo de proyecto necesitas?",
      lead: "Elige el formato más cercano a lo que imaginas. Si no lo sabes, lo descubrimos juntos.",
      unknownTitle: "Todavía no lo sé",
      unknownDesc: "Quiero ayuda para elegir el formato ideal.",
    },
    deadline: {
      title: "¿Para cuándo lo necesitas?",
      lead: "Sin compromiso: es solo para que podamos planificar.",
      options: [
        {
          id: "weeks-1-2",
          title: "1 a 2 semanas",
          desc: "Quiero el sitio en línea muy pronto.",
        },
        {
          id: "days-30-45",
          title: "30 a 45 días",
          desc: "Tengo un plazo corto en mente.",
        },
        {
          id: "months-2-3",
          title: "2 a 3 meses",
          desc: "Me estoy organizando para empezar.",
        },
        {
          id: "asap",
          title: "Lo necesito cuanto antes",
          desc: "Es urgente, quiero empezar ya.",
        },
        {
          id: "flexible",
          title: "El plazo no es un problema",
          desc: "Sin prisa, lo importante es que quede bien hecho.",
        },
      ],
    },
    nav: {
      back: "Volver",
      continue: "Continuar",
      finish: "Enviar solicitud",
    },
    done: {
      title: "¡Solicitud hecha!",
      subtitle:
        "Revisa el resumen y toca el botón para enviárnoslo por WhatsApp. La conversación se abre con todo completado.",
      summary: "Resumen de la solicitud",
      labels: {
        name: "Nombre",
        phone: "Teléfono / WhatsApp",
        email: "Correo",
        company: "Empresa",
        profile: "Perfil",
        project: "Tipo de proyecto",
        deadline: "Plazo",
        about: "Sobre el proyecto",
      },
      whatsapp: "Ir a WhatsApp",
      redo: "Rehacer respuestas",
    },
    waMessage: {
      greeting: "Hola, me llamo {{name}}, de la empresa {{company}}.",
      intro: "Quiero solicitar un presupuesto desde el sitio de Vecttex.",
      project: "Tipo de proyecto: {{type}}",
      profile: "Perfil: {{profile}}",
      phone: "Teléfono / WhatsApp: {{phone}}",
      email: "Correo: {{email}}",
      deadline: "Plazo: {{deadline}}",
      about: "Sobre el proyecto:",
    },
  },

  notFound: {
    code: "Error 404",
    title: "Página no <accent>encontrada</accent>",
    lead: "La dirección que intentaste abrir no existe. Vuelve al inicio o habla con nuestro equipo usando el botón de WhatsApp en la esquina de la pantalla.",
    home: "Volver al inicio",
    quote: "Solicitar presupuesto",
  },
  /* ------------------------------------------------------------------ */
  /*  Shared blocks                                                     */
  /* ------------------------------------------------------------------ */
  whatsappSupport: {
    eyebrow: "Atención",
    title: "Soporte por WhatsApp,<br/><accent>con personas reales.</accent>",
    lead: "Nada de formularios sin respuesta ni sistemas de tickets. Hablas directamente con quien desarrolla tu proyecto, durante el desarrollo y después de la entrega.",
  },
  cta: {
    title:
      "Cuéntanos sobre tu negocio.<br/><accent>Nosotros nos ocupamos del resto.</accent>",
    lead: "Una conversación rápida por WhatsApp es suficiente para entender tu proyecto, sin compromiso.",
  },
  mockups: {
    browserUrl: "tuempresa.vecttex.com.br",
    projectUrl: "tuempresa.vecttex.com.br",
    chat: {
      title: "{{brand}} · Atención",
      status: "en línea ahora",
      inputPlaceholder: "Mensaje",
      messages: [
        { text: "¡Hola! Quiero un sitio web para mi empresa 👋", time: "09:12" },
        {
          text: "¡Hola! Qué bien. Cuéntame un poco sobre tu negocio.",
          time: "09:12",
        },
        {
          text: "Tengo un restaurante y necesito mostrar el menú",
          time: "09:14",
        },
        {
          text: "Perfecto. Prepararé la estructura, elegiré las secciones y te presentaré el proyecto terminado ✅",
          time: "09:15",
        },
      ],
    },
  },
};
