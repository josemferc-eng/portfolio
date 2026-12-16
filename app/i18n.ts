import { capabilities, projectOrder, projects, services, type PublicProject } from "./data";

export type Locale = "en" | "es" | "pt";

export const menuCopy = {
  en: { connect: "Contact", open: "Open menu", close: "Close menu", language: "Language" },
  es: { connect: "Contacto", open: "Abrir menú", close: "Cerrar menú", language: "Idioma" },
  pt: { connect: "Contato", open: "Abrir menu", close: "Fechar menu", language: "Idioma" },
};

export const contactCopy = {
  en: {
    title: "Let’s work together.",
    invite: "Have a project in mind or an opportunity to discuss?",
    download: "Download CV", email: "Email", home: "Back to top",
    open: "Open contact options", close: "Close contact options",
  },
  es: {
    title: "Trabajemos juntos.",
    invite: "¿Tienes un proyecto en mente o una oportunidad de la que quieras hablar?",
    download: "Descargar CV", email: "Correo", home: "Volver al inicio",
    open: "Abrir opciones de contacto", close: "Cerrar opciones de contacto",
  },
  pt: {
    title: "Vamos trabalhar juntos?",
    invite: "Tem um projeto em mente ou quer conversar sobre uma oportunidade?",
    download: "Baixar currículo", email: "E-mail", home: "Voltar ao início",
    open: "Abrir opções de contato", close: "Fechar opções de contato",
  },
} satisfies Record<Locale, Record<string, string>>;

export const languages = [
  { locale: "en", name: "English", lang: "en" },
  { locale: "es", name: "Español", lang: "es-419" },
  { locale: "pt", name: "Português (Brasil)", lang: "pt-BR" },
] as const;

type Copy = {
  nav: { work: string; services: string; capabilities: string; about: string; talk: string; main: string };
  available: string; heroTitle: string; heroEmphasis: string; viewWork: string; getInTouch: string;
  selectedWork: string; workTitle: string; workEmphasis: string; workIntro: string;
  capabilitiesEyebrow: string; capabilitiesTitle: string; capabilitiesEmphasis: string; servicesEyebrow: string; servicesTitle: string; servicesEmphasis: string; servicesIntro: string; exploreServices: string;
  about: [before: string, highlight: string, after: string][]; contactEyebrow: string; contactTitle: string; contactEmphasis: string; emailMe: string; whatsapp: string;
  contributionLabel: string; outcomeLabel: string;
  previousProject: string; nextProject: string; projectAnnouncement: string;
  localizedCapabilities: typeof capabilities; localizedServices: typeof services;
};

const en: Copy = {
  nav: { work: "Work", services: "Services", capabilities: "Capabilities", about: "About", talk: "Let's talk", main: "Main navigation" },
  available: "Available", heroTitle: "Building products", heroEmphasis: "that actually work.", viewWork: "View selected work", getInTouch: "Get in touch", selectedWork: "Selected work", workTitle: "Complex systems,", workEmphasis: "clear outcomes.", workIntro: "A few products and platforms I've helped move from a difficult problem to a working production system.", capabilitiesEyebrow: "How I contribute", capabilitiesTitle: "More than a stack.", capabilitiesEmphasis: "End-to-end ownership.", servicesEyebrow: "For local businesses / 01—04", servicesTitle: "Useful automation,", servicesEmphasis: "without the jargon.", servicesIntro: "I help businesses turn repetitive conversations and manual follow-up into simple digital workflows that save time and capture more opportunities.", exploreServices: "Explore business services",
  about: [
    ["I’ve spent", "over 7 years", "building digital products with React, Node.js and AWS, from enterprise platforms to mobile apps with real-time voice AI."],
    ["My", "10 years of experience", "with industrial control systems still shape how I build software. I focus on automation, reliability and preventing failures."],
  ],
  contactEyebrow: "Have a product or process to improve?", contactTitle: "Let's make the", contactEmphasis: "next step simple.", emailMe: "Email me", whatsapp: "Chat on WhatsApp", contributionLabel: "My contribution", outcomeLabel: "Outcome", previousProject: "Previous project", nextProject: "Next project", projectAnnouncement: "{title}, {current} of {total}", localizedCapabilities: capabilities, localizedServices: services,
};

const es: Copy = {
  ...en, nav: { work: "Proyectos", services: "Servicios", capabilities: "Capacidades", about: "Sobre mí", talk: "Hablemos", main: "Navegación principal" }, available: "Disponible", heroTitle: "Construyo productos", heroEmphasis: "que funcionan de verdad.", viewWork: "Ver proyectos", getInTouch: "Contactarme", selectedWork: "Proyectos seleccionados", workTitle: "Sistemas complejos,", workEmphasis: "resultados claros.", workIntro: "Algunos productos y plataformas que llevé desde un problema difícil hasta un sistema funcionando en producción.", capabilitiesEyebrow: "Cómo contribuyo", capabilitiesTitle: "Más que un stack.", capabilitiesEmphasis: "De la idea al lanzamiento.", servicesEyebrow: "Para negocios locales / 01—04", servicesTitle: "Automatización útil,", servicesEmphasis: "sin tecnicismos.", servicesIntro: "Ayudo a negocios a convertir conversaciones repetitivas y seguimientos manuales en flujos digitales simples que ahorran tiempo y capturan más oportunidades.", exploreServices: "Ver servicios para negocios",
  about: [
    ["Llevo", "más de 7 años", "desarrollando productos digitales con React, Node.js y AWS, desde plataformas empresariales hasta aplicaciones móviles con IA en tiempo real."],
    ["Mis", "10 años de experiencia", "en sistemas de control industrial siguen guiando mi forma de desarrollar software. Me enfoco en la automatización, la confiabilidad y la prevención de fallos."],
  ],
  contactEyebrow: "¿Tienes un producto o proceso para mejorar?", contactTitle: "Hagamos que el", contactEmphasis: "próximo paso sea simple.", emailMe: "Escríbeme", whatsapp: "Hablar por WhatsApp", contributionLabel: "Mi aporte", outcomeLabel: "Resultado", previousProject: "Proyecto anterior", nextProject: "Siguiente proyecto", projectAnnouncement: "{title}, {current} de {total}", localizedCapabilities: capabilities.map((x, i) => ({ ...x, label: ["Ingeniería de producto", "Web y móviles", "Arquitectura backend", "Sistemas cloud", "IA aplicada", "Entrega y confiabilidad"][i], detail: ["Del problema ambiguo al producto lanzado", "Experiencias con React, Next.js y React Native", "Node.js, NestJS, APIs y sistemas en tiempo real", "Serverless, contenedores y eventos en AWS", "OpenAI, Realtime API e integraciones con LangChain", "Pruebas, observabilidad y responsabilidad en producción"][i] })), localizedServices: services.map((x, i) => ({ ...x, title: ["Atención y reservas por WhatsApp","Atención al cliente en tu web","Integración y automatización de procesos","Software a medida para tu negocio"][i], description: ["Responde preguntas frecuentes, comparte precios y horarios, y permite que tus clientes agenden citas automáticamente, incluso fuera del horario de atención.","Convierte las visitas a tu sitio en oportunidades de negocio con un asistente que responde consultas, recopila datos de contacto y conecta a los visitantes con tu equipo.","Conecta las herramientas que ya utilizas para evitar registros duplicados, actualizar información automáticamente y mantener a tu equipo informado.","Centraliza pedidos, pagos, inventarios y clientes en un sistema diseñado para tu forma de trabajar. Consulta indicadores y toma decisiones con información actualizada."][i], examples: [["Preguntas frecuentes", "Calificación de leads", "Solicitudes de reserva"], ["Preguntas sobre productos", "Captura de leads", "Derivación a una persona"], ["Formularios a WhatsApp", "CRM y email", "Notificaciones y reportes"], ["Dashboards", "Portales de clientes", "Flujos personalizados"]][i] })),
};

const pt: Copy = {
  ...en, nav: { work: "Projetos", services: "Serviços", capabilities: "Capacidades", about: "Sobre mim", talk: "Vamos conversar", main: "Navegação principal" }, available: "Disponível", heroTitle: "Construindo produtos", heroEmphasis: "que funcionam de verdade.", viewWork: "Ver projetos", getInTouch: "Entrar em contato", selectedWork: "Projetos selecionados", workTitle: "Sistemas complexos,", workEmphasis: "resultados claros.", workIntro: "Alguns produtos e plataformas que levei de um problema difícil a um sistema funcionando em produção.", capabilitiesEyebrow: "Como contribuo", capabilitiesTitle: "Mais que uma stack.", capabilitiesEmphasis: "Da ideia ao lançamento.", servicesEyebrow: "Para negócios locais / 01—04", servicesTitle: "Automação útil,", servicesEmphasis: "sem complicação.", servicesIntro: "Ajudo negócios a transformar conversas repetitivas e acompanhamento manual em fluxos digitais simples que economizam tempo e capturam mais oportunidades.", exploreServices: "Conhecer serviços para negócios",
  about: [
    ["Há", "mais de 7 anos", "desenvolvo produtos digitais com React, Node.js e AWS, de plataformas empresariais a aplicativos móveis com inteligência artificial em tempo real."],
    ["Meus", "10 anos de experiência", "com sistemas de controle industrial continuam a orientar a forma como desenvolvo software. Priorizo a automação, a confiabilidade e a prevenção de falhas."],
  ],
  contactEyebrow: "Você tem um produto ou processo para melhorar?", contactTitle: "Vamos tornar o", contactEmphasis: "próximo passo simples.", emailMe: "Enviar email", whatsapp: "Falar pelo WhatsApp", contributionLabel: "Minha contribuição", outcomeLabel: "Resultado", previousProject: "Projeto anterior", nextProject: "Próximo projeto", projectAnnouncement: "{title}, {current} de {total}", localizedCapabilities: capabilities.map((x, i) => ({ ...x, label: ["Engenharia de produto", "Web e móveis", "Arquitetura backend", "Sistemas cloud", "IA aplicada", "Entrega e confiabilidade"][i], detail: ["Do problema ambíguo ao produto lançado", "Experiências com React, Next.js e React Native", "Node.js, NestJS, APIs e sistemas em tempo real", "Serverless, containers e eventos na AWS", "OpenAI, Realtime API e integrações com LangChain", "Testes, observabilidade e responsabilidade em produção"][i] })), localizedServices: services.map((x, i) => ({ ...x, title: ["Atendimento e agendamentos pelo WhatsApp","Atendimento no seu site","Integração e automação de processos","Software sob medida para seu negócio"][i], description: ["Responda a perguntas frequentes, informe preços e horários e permita que seus clientes façam agendamentos automaticamente, mesmo fora do horário comercial.","Transforme visitas em oportunidades de negócio com um assistente que tira dúvidas, coleta dados de contato e conecta os visitantes à sua equipe.","Conecte as ferramentas que você já utiliza para evitar cadastros duplicados, atualizar informações automaticamente e manter sua equipe informada.","Centralize pedidos, pagamentos, estoque e clientes em um sistema desenvolvido para a sua rotina. Acompanhe indicadores e tome decisões com informações atualizadas."][i], examples: [["Perguntas frequentes", "Qualificação de leads", "Pedidos de agendamento"], ["Dúvidas sobre produtos", "Captura de leads", "Transferência para uma pessoa"], ["Formulários para WhatsApp", "CRM e email", "Notificações e relatórios"], ["Dashboards", "Portais de clientes", "Fluxos personalizados"]][i] })),
};

export const dictionaries: Record<Locale, Copy> = { en, es, pt };
export function normalizeLocale(value?: string): Locale { return value === "es" || value === "pt" ? value : "en"; }

const projectPositions = new Map<string, number>(projectOrder.map((slug, index) => [slug, index]));

function isPublished(project: (typeof projects)[number]): project is PublicProject {
  return project.published !== false;
}

export function getProjects(locale: Locale) {
  return projects
    .filter(isPublished)
    // future projects without a position keep their relative order at the end
    .sort((a, b) => (projectPositions.get(a.slug) ?? projectOrder.length) - (projectPositions.get(b.slug) ?? projectOrder.length))
    .map(({copy,...project}, index) => ({
      ...project, ...copy[locale], number: String(index + 1).padStart(2,"0")
    }));
}
export type Project = ReturnType<typeof getProjects>[number];
