type Locale = "en" | "es" | "pt";

type LegacyCopy = {
  eyebrow: string;
  description: string;
  approach: string;
  impact: string;
};

export type ProjectStory = {
  summary: string;
  contributions: [string, string] | [string, string, string];
  outcome?: string;
};

type BaseProject = {
  title: string;
  slug: string;
  team: string;
  period: string;
  tags: string[];
  image: string | null;
  links: { label: string; url: string }[];
};

export type PublicProject = BaseProject & {
  published?: true;
  copy: Record<Locale, LegacyCopy & ProjectStory>;
};

type HiddenProject = BaseProject & {
  published: false;
  copy: Record<Locale, LegacyCopy>;
};

type ProjectRecord = PublicProject | HiddenProject;

export const projectOrder = [
  "omnichannel-support-platform",
  "realtime-ai-conversations",
  "lavalentina",
  "dstaff",
  "project-discovery-marketplace",
  "florktools",
  "dumpfun",
] as const;

export const projects: ProjectRecord[] = [
  {
    "title": "LaValentina",
    "slug": "lavalentina",
    "team": "DClick",
    "period": "01/2026 – 08/2026",
    "tags": [
      "Odoo 17",
      "Python",
      "React",
      "Tailwind CSS",
      "Docker"
    ],
    "image": "valentina.png",
    "links": [
      {
        "label": "LaValentina",
        "url": "https://www.lavalentinashop.com/"
      }
    ],
    "copy": {
      "en": {
        "eyebrow": "Inventory and online store",
        
        "description": "I connected an online store to inventory, sales and accounting workflows in Odoo 17.",
        "approach": "I customized warehouse operations and Cuban localization, exposed a REST API with JWT authentication and synchronized Odoo instances. I developed the React storefront and deployed it with Docker.",
        "impact": "E-commerce and ERP",
        "summary": "LaValentina connects an online storefront to inventory, sales and accounting in Odoo 17.",
        "contributions": [
          "I customized warehouse workflows and adapted Odoo’s localization for Cuba.",
          "I built a REST API with JWT authentication and synchronized data across Odoo instances.",
          "I developed the storefront with React and Tailwind CSS and deployed it with Docker."
        ],
        "outcome": "The business can manage online sales alongside inventory and accounting in Odoo."
      },
      "es": {
        "eyebrow": "Inventario y tienda en línea",
        
        "description": "Conecté una tienda en línea con los procesos de almacén, ventas y contabilidad de Odoo 17.",
        "approach": "Personalicé los flujos de almacén y la localización cubana, expuse una API REST con autenticación JWT y sincronicé instancias de Odoo. Desarrollé la tienda en React y la desplegué con Docker.",
        "impact": "Comercio electrónico y ERP",
        "summary": "LaValentina conecta una tienda en línea con la gestión de inventario, ventas y contabilidad en Odoo 17.",
        "contributions": [
          "Adapté los flujos del almacén y la configuración local de Odoo para Cuba.",
          "Desarrollé una API REST con autenticación JWT y sincronicé varias instancias de Odoo.",
          "Construí la tienda con React y Tailwind CSS y la desplegué con Docker."
        ],
        "outcome": "El negocio puede gestionar las ventas de su tienda en línea junto con el inventario y la contabilidad."
      },
      "pt": {
        "eyebrow": "Estoque e loja virtual",
        
        "description": "Integrei uma loja virtual aos processos de estoque, vendas e contabilidade do Odoo 17.",
        "approach": "Adaptei os fluxos de estoque e a localização cubana, criei uma API REST com autenticação JWT e sincronizei instâncias do Odoo. Desenvolvi a loja em React e fiz a implantação com Docker.",
        "impact": "Comércio eletrônico e ERP",
        "summary": "A LaValentina conecta uma loja virtual à gestão de estoque, vendas e contabilidade no Odoo 17.",
        "contributions": [
          "Adaptei os fluxos do armazém e a localização do Odoo para Cuba.",
          "Desenvolvi uma API REST com autenticação JWT e sincronizei os dados entre instâncias do Odoo.",
          "Criei a loja com React e Tailwind CSS e fiz a implantação com Docker."
        ],
        "outcome": "A empresa pode gerenciar as vendas da loja virtual junto com o estoque e a contabilidade no Odoo."
      }
    }
  },
  {
    "title": "Botiax",
    "slug": "omnichannel-support-platform",
    "team": "DClick",
    "period": "11/2023 – 02/2026",
    "tags": [
      "React",
      "TypeScript",
      "AWS Lambda",
      "SQS",
      "DynamoDB",
      "Athena"
    ],
    "image": "botiax.jpg",
    "links": [
      {
        "label": "Botiax",
        "url": "https://botiax.com/"
      }
    ],
    "copy": {
      "en": {
        "eyebrow": "Formerly Helpia · Omnichannel support",
        
        "description": "I worked on the ticket inbox, billing and reporting for a platform that connects multiple customer support channels.",
        "approach": "I built reusable React components, integrated Cognito via Amplify and extended a backend with about 30 Lambda functions. SQS, SNS and EventBridge coordinated events. I used signed S3 links for attachments and Athena for reporting.",
        "impact": "3.5M+ interactions per year",
        "summary": "Botiax brings conversations from multiple channels into one inbox for customer support teams.",
        "contributions": [
          "I built reusable React components for the ticket inbox, billing and reporting.",
          "I extended a backend with around 30 AWS Lambda functions that uses SQS, SNS and EventBridge.",
          "I integrated signed S3 links for attachments and used Athena for reporting."
        ],
        "outcome": "Support teams can review requests, open attachments and generate reports in one platform."
      },
      "es": {
        "eyebrow": "Antes Helpia · Soporte omnicanal",
        
        "description": "Trabajé en la bandeja de tickets, la facturación y los reportes de una plataforma que reúne varios canales de atención.",
        "approach": "Creé componentes reutilizables en React, integré Cognito mediante Amplify y amplié un backend con unas 30 funciones Lambda. Coordiné eventos con SQS, SNS y EventBridge. Usé enlaces firmados de S3 para adjuntos y Athena para reportes.",
        "impact": "Más de 3,5 millones de interacciones al año",
        "summary": "Botiax reúne las conversaciones de distintos canales en una bandeja para equipos de atención al cliente.",
        "contributions": [
          "Desarrollé componentes reutilizables en React para la bandeja de tickets, la facturación y los reportes.",
          "Amplié un backend de unas 30 funciones de AWS Lambda que utiliza SQS, SNS y EventBridge.",
          "Integré enlaces firmados de S3 para acceder a archivos adjuntos y utilicé Athena para los reportes."
        ],
        "outcome": "El equipo puede consultar las solicitudes, revisar los archivos adjuntos y generar reportes desde la plataforma."
      },
      "pt": {
        "eyebrow": "Antes Helpia · Atendimento omnicanal",
        
        "description": "Trabalhei na caixa de chamados, no faturamento e nos relatórios de uma plataforma que reúne vários canais de atendimento.",
        "approach": "Criei componentes reutilizáveis em React, integrei o Cognito com o Amplify e ampliei um backend com cerca de 30 funções Lambda. Coordenei eventos com SQS, SNS e EventBridge. Usei links assinados do S3 para anexos e Athena para relatórios.",
        "impact": "Mais de 3,5 milhões de interações por ano",
        "summary": "O Botiax reúne conversas de vários canais em uma única caixa de entrada para equipes de atendimento.",
        "contributions": [
          "Desenvolvi componentes reutilizáveis em React para a caixa de entrada de chamados, o faturamento e os relatórios.",
          "Ampliei um backend com cerca de 30 funções do AWS Lambda que utiliza SQS, SNS e EventBridge.",
          "Integrei links assinados do S3 para acesso aos anexos e usei o Athena para gerar relatórios."
        ],
        "outcome": "A equipe pode consultar solicitações, abrir anexos e gerar relatórios na plataforma."
      }
    }
  },
  {
    "title": "Therapy Ally",
    "slug": "realtime-ai-conversations",
    "team": "DClick",
    "period": "04/2025 – 12/2025",
    "tags": [
      "React Native",
      "OpenAI Realtime",
      "LangChain",
      "Express",
      "Supabase",
      "MongoDB"
    ],
    "image": "therapy_ally.png",
    "links": [
      {
        "label": "Therapy Ally",
        "url": "https://www.therapyally.ai/"
      },
      {
        "label": "App Store",
        "url": "https://apps.apple.com/us/app/therapy-ally/id6746451721"
      },
      {
        "label": "Google Play",
        "url": "https://play.google.com/store/apps/details?id=com.merchantmovil"
      }
    ],
    "copy": {
      "en": {
        "eyebrow": "Voice AI and session notes",
        
        "description": "I developed a mobile app for live AI conversations, session summaries and notes, along with the administration dashboard.",
        "approach": "I connected React Native to OpenAI Realtime, managed sessions in Express and generated summaries with LangChain. I integrated push notifications, subscriptions and HubSpot, built activity charts in React and coordinated the App Store release.",
        "impact": "iOS and Android",
        "summary": "Therapy Ally is a mobile app for real-time voice conversations with an AI assistant.",
        "contributions": [
          "I connected the React Native app to OpenAI Realtime and managed sessions with Express.",
          "I implemented session summaries and notes using LangChain.",
          "I built activity charts for the administration dashboard and coordinated the App Store release."
        ]
      },
      "es": {
        "eyebrow": "Voz con IA y notas de sesión",
        
        "description": "Desarrollé la aplicación móvil para conversar con IA en tiempo real y generar resúmenes y notas, además del panel de administración.",
        "approach": "Conecté React Native con OpenAI Realtime, gestioné sesiones con Express y generé resúmenes con LangChain. Integré notificaciones, suscripciones y HubSpot, desarrollé gráficos de actividad en React y coordiné la publicación en la App Store.",
        "impact": "iOS y Android",
        "summary": "Therapy Ally es una aplicación móvil para conversar por voz con un asistente de IA en tiempo real.",
        "contributions": [
          "Conecté la aplicación de React Native con OpenAI Realtime y gestioné las sesiones con Express.",
          "Implementé la generación de resúmenes y notas con LangChain.",
          "Desarrollé gráficos de actividad para el panel de administración y coordiné la publicación en la App Store."
        ]
      },
      "pt": {
        "eyebrow": "Voz com IA e notas de sessão",
        
        "description": "Desenvolvi o aplicativo para conversas com IA em tempo real, resumos e anotações, além do painel administrativo.",
        "approach": "Conectei o React Native à API OpenAI Realtime, gerenciei sessões com Express e gerei resumos com LangChain. Integrei notificações, assinaturas e HubSpot, criei gráficos de atividade em React e coordenei a publicação na App Store.",
        "impact": "iOS e Android",
        "summary": "O Therapy Ally é um aplicativo para conversar por voz com um assistente de IA em tempo real.",
        "contributions": [
          "Integrei o aplicativo em React Native à API Realtime da OpenAI e gerenciei as sessões com Express.",
          "Implementei a geração de resumos e anotações com LangChain.",
          "Criei gráficos de atividade para o painel administrativo e coordenei a publicação na App Store."
        ]
      }
    }
  },
  {
    "title": "FlorkTools",
    "slug": "florktools",
    "team": "DClick",
    "period": "01/2025 – 07/2025",
    "tags": [
      "NestJS",
      "TypeScript",
      "Solana web3.js",
      "MongoDB",
      "Redis",
      "n8n"
    ],
    "image": "florktools.png",
    "links": [
      {
        "label": "FlorkTools",
        "url": "https://florktools.io/"
      }
    ],
    "copy": {
      "en": {
        "eyebrow": "Solana backend",
        
        "description": "I built APIs for token promotion, market data and real-time payment updates.",
        "approach": "I integrated Raydium and Metaplex for liquidity and token data, supported wallet and Telegram login, streamed payment status with SSE and automated support workflows in n8n.",
        "impact": "APIs and live events",
        "summary": "FlorkTools provides tools for token promotion and market data on Solana.",
        "contributions": [
          "I built APIs for token and liquidity data using Raydium and Metaplex.",
          "I implemented payment status updates using server-sent events (SSE).",
          "I automated customer support workflows with n8n."
        ],
        "outcome": "Users can follow changes to their payment status in real time."
      },
      "es": {
        "eyebrow": "Backend para Solana",
        
        "description": "Creé APIs para promocionar tokens, consultar datos de mercado y seguir pagos en tiempo real.",
        "approach": "Integré Raydium y Metaplex para consultar liquidez y datos de tokens. Implementé acceso con billetera o Telegram, actualizaciones de pagos por SSE y flujos de soporte en n8n.",
        "impact": "APIs y eventos en vivo",
        "summary": "FlorkTools ofrece herramientas para promocionar tokens y consultar datos de mercado en Solana.",
        "contributions": [
          "Desarrollé APIs para consultar datos de tokens y liquidez mediante Raydium y Metaplex.",
          "Implementé actualizaciones del estado de los pagos mediante eventos enviados por el servidor (SSE).",
          "Automaticé flujos de atención al usuario con n8n."
        ],
        "outcome": "Los usuarios pueden seguir los cambios de estado de sus pagos en tiempo real."
      },
      "pt": {
        "eyebrow": "Backend para Solana",
        
        "description": "Criei APIs para promoção de tokens, consulta de dados de mercado e acompanhamento de pagamentos em tempo real.",
        "approach": "Integrei Raydium e Metaplex para consultar liquidez e dados de tokens. Implementei login com carteira ou Telegram, atualizações de pagamentos via SSE e fluxos de suporte com n8n.",
        "impact": "APIs e eventos ao vivo",
        "summary": "O FlorkTools oferece ferramentas para promover tokens e consultar dados de mercado na Solana.",
        "contributions": [
          "Desenvolvi APIs para consultar dados de tokens e liquidez com Raydium e Metaplex.",
          "Implementei atualizações do status dos pagamentos por meio de eventos enviados pelo servidor (SSE).",
          "Automatizei fluxos de atendimento com n8n."
        ],
        "outcome": "Os usuários podem acompanhar as mudanças no status dos pagamentos em tempo real."
      }
    }
  },
  {
    "title": "DumpFun",
    "slug": "dumpfun",
    "team": "DClick",
    "period": "07/2025",
    "tags": [
      "Socket.IO",
      "Redis",
      "Bull",
      "NestJS",
      "Telegram",
      "Solana web3.js"
    ],
    "image": "DumpFun.png",
    "links": [
      {
        "label": "DumpFun",
        "url": "https://dumpfun.io/"
      }
    ],
    "copy": {
      "en": {
        "eyebrow": "Community chat",
        
        "description": "I developed real-time chat rooms for individual SPL tokens, with messages expiring after 24 hours.",
        "approach": "I used Socket.IO with Redis, implemented background jobs with Bull and connected a Telegram bot for account linking. Users could sign in by email, Telegram or wallet signature.",
        "impact": "Real-time messaging",
        "summary": "DumpFun gives Solana communities a dedicated chat room for each SPL token.",
        "contributions": [
          "I implemented real-time messaging with Socket.IO and Redis.",
          "I configured background jobs with Bull and integrated a Telegram bot for account linking.",
          "I enabled sign-in by email, Telegram or wallet signature."
        ],
        "outcome": "Each community has its own conversation where messages expire after 24 hours."
      },
      "es": {
        "eyebrow": "Chat comunitario",
        
        "description": "Desarrollé salas de chat en tiempo real por token SPL con mensajes que expiraban a las 24 horas.",
        "approach": "Usé Socket.IO con Redis, implementé tareas en segundo plano con Bull y conecté un bot de Telegram para vincular cuentas. El acceso admitía correo, Telegram o firma de billetera.",
        "impact": "Mensajería en tiempo real",
        "summary": "DumpFun reúne a las comunidades de Solana en salas de chat específicas para cada token SPL.",
        "contributions": [
          "Implementé la mensajería en tiempo real con Socket.IO y Redis.",
          "Configuré tareas en segundo plano con Bull e integré un bot de Telegram para vincular cuentas.",
          "Habilité el acceso por correo electrónico, Telegram o firma de billetera."
        ],
        "outcome": "Cada comunidad dispone de una conversación propia en la que los mensajes caducan a las 24 horas."
      },
      "pt": {
        "eyebrow": "Chat para comunidades",
        
        "description": "Desenvolvi salas de conversa em tempo real por token SPL, com mensagens que expiravam após 24 horas.",
        "approach": "Usei Socket.IO com Redis, implementei tarefas em segundo plano com Bull e conectei um bot do Telegram para vincular contas. O login aceitava e-mail, Telegram ou assinatura da carteira.",
        "impact": "Mensagens em tempo real",
        "summary": "O DumpFun reúne comunidades da Solana em salas de conversa específicas para cada token SPL.",
        "contributions": [
          "Implementei mensagens em tempo real com Socket.IO e Redis.",
          "Configurei tarefas em segundo plano com Bull e integrei um bot do Telegram para vincular contas.",
          "Habilitei o acesso por e-mail, Telegram ou assinatura da carteira."
        ],
        "outcome": "Cada comunidade tem sua própria conversa, com mensagens que expiram após 24 horas."
      }
    }
  },
  {
    "title": "DStaff",
    "slug": "dstaff",
    "team": "DSpot Team",
    "period": "04/2022 – 11/2023",
    "tags": [
      "Next.js",
      "Redux Toolkit",
      "NestJS",
      "TypeORM",
      "MySQL",
      "Cypress"
    ],
    "image": "D_Staff_AI_Ready_ERP_Image_1_d46ab18e32.jpg",
    "links": [
      {
        "label": "DSpot",
        "url": "https://www.dspot.com.pl/en/case-study/d-staff-a-modular-ai-ready-erp-for-distributed-teams/"
      }
    ],
    "copy": {
      "en": {
        "eyebrow": "Staffing and scheduling",
        
        "description": "I built a calendar for managing availability, bookings, cancellations and schedule changes with saved filters.",
        "approach": "I implemented the Next.js interface and a NestJS API for access control, candidates, profiles and calendar templates. I integrated S3 for media and covered critical flows with Cypress acceptance tests.",
        "impact": "Scheduling and staffing",
        "summary": "DStaff helps staffing teams manage availability and bookings in a calendar.",
        "contributions": [
          "I built the Next.js interface and added filters that users can save.",
          "I implemented a NestJS API for permissions, candidates, profiles and calendar templates.",
          "I covered critical workflows with Cypress acceptance tests."
        ],
        "outcome": "Teams can check availability, reschedule bookings and manage cancellations from the calendar."
      },
      "es": {
        "eyebrow": "Planificación de personal",
        
        "description": "Creé un calendario con filtros guardados para gestionar disponibilidad, reservas, cambios y cancelaciones.",
        "approach": "Implementé la interfaz con Next.js y una API en NestJS para permisos, candidatos, perfiles y plantillas de calendario. Integré S3 para archivos y cubrí flujos críticos con pruebas de aceptación en Cypress.",
        "impact": "Agenda y selección de personal",
        "summary": "DStaff ayuda a los equipos de gestión de personal a organizar la disponibilidad y las reservas en un calendario.",
        "contributions": [
          "Desarrollé la interfaz con Next.js e incorporé filtros que se pueden guardar.",
          "Implementé una API en NestJS para gestionar permisos, candidatos, perfiles y plantillas de calendario.",
          "Cubrí los flujos críticos con pruebas de aceptación en Cypress."
        ],
        "outcome": "El equipo puede consultar la disponibilidad, reprogramar reservas y gestionar cancelaciones desde el calendario."
      },
      "pt": {
        "eyebrow": "Gestão de equipes e escalas",
        
        "description": "Criei um calendário com filtros salvos para gerenciar disponibilidade, reservas, alterações e cancelamentos.",
        "approach": "Implementei a interface com Next.js e uma API NestJS para permissões, candidatos, perfis e modelos de calendário. Integrei o S3 para arquivos e cobri fluxos críticos com testes de aceitação no Cypress.",
        "impact": "Agenda e recrutamento",
        "summary": "O DStaff ajuda as equipes de gestão de pessoal a organizar a disponibilidade e as reservas em um calendário.",
        "contributions": [
          "Desenvolvi a interface com Next.js e adicionei filtros que os usuários podem salvar.",
          "Implementei uma API em NestJS para gerenciar permissões, candidatos, perfis e modelos de calendário.",
          "Criei testes de aceitação com Cypress para os fluxos críticos."
        ],
        "outcome": "A equipe pode consultar a disponibilidade, reagendar reservas e gerenciar cancelamentos pelo calendário."
      }
    }
  },
  {
    "title": "Remake",
    "slug": "remake",
    "published": false,
    "team": "DSpot Team",
    "period": "08/2019 – 11/2023",
    "tags": [
      "TypeScript",
      "Photoshop",
      "After Effects"
    ],
    "image": null,
    "links": [],
    "copy": {
      "en": {
        "eyebrow": "Creative automation",
        
        "description": "I automated the creation and rendering of Photoshop and After Effects projects.",
        "approach": "I worked on two stages of production, generating project files and rendering the final assets. I also contributed to the application SDK in TypeScript.",
        "impact": "Automation and SDK"
      },
      "es": {
        "eyebrow": "Automatización creativa",
        
        "description": "Automaticé la creación y el renderizado de proyectos de Photoshop y After Effects.",
        "approach": "Trabajé en dos etapas de producción, desde la generación de archivos de proyecto hasta el renderizado de las piezas finales. También contribuí al SDK de la aplicación en TypeScript.",
        "impact": "Automatización y SDK"
      },
      "pt": {
        "eyebrow": "Automação criativa",
        
        "description": "Automatizei a criação e a renderização de projetos no Photoshop e no After Effects.",
        "approach": "Trabalhei na geração dos arquivos de projeto e na renderização das peças finais. Também contribuí para o SDK da aplicação em TypeScript.",
        "impact": "Automação e SDK"
      }
    }
  },
  {
    "title": "Findr",
    "slug": "project-discovery-marketplace",
    "team": "DSpot Team",
    "period": "07/2020 – 09/2023",
    "tags": [
      "React",
      "GraphQL",
      "NestJS",
      "Elasticsearch",
      "DynamoDB",
      "Stripe",
      "AWS ECS"
    ],
    "image": "findr_prj.png",
    "links": [
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/company/findr-global/"
      }
    ],
    "copy": {
      "en": {
        "eyebrow": "B2B project discovery",
        
        "description": "I developed project search and filters for a marketplace where companies could find partners and submit requests.",
        "approach": "I connected React to GraphQL and built NestJS modules for projects, profiles, payments and files. I defined container deployments with CloudFormation and integrated Auth0, Stripe, Firebase and Strapi.",
        "impact": "500+ active decision-makers",
        "summary": "Findr helps companies explore projects and find business partners.",
        "contributions": [
          "I built search and filtering in React and connected the interface to GraphQL.",
          "I implemented NestJS modules for projects, profiles, payments and files.",
          "I configured container deployments with CloudFormation and integrated Auth0 and Stripe."
        ],
        "outcome": "Companies can narrow down projects, identify potential partners and submit requests through the marketplace."
      },
      "es": {
        "eyebrow": "Búsqueda de proyectos B2B",
        
        "description": "Desarrollé el buscador y los filtros de una plataforma donde las empresas podían encontrar socios y enviar solicitudes.",
        "approach": "Conecté React con GraphQL y desarrollé módulos de NestJS para proyectos, perfiles, pagos y archivos. Definí despliegues de contenedores con CloudFormation e integré Auth0, Stripe, Firebase y Strapi.",
        "impact": "Más de 500 responsables de la toma de decisiones",
        "summary": "Findr permite a las empresas explorar proyectos y encontrar socios comerciales.",
        "contributions": [
          "Desarrollé el buscador y los filtros en React y conecté la interfaz con GraphQL.",
          "Implementé módulos en NestJS para proyectos, perfiles, pagos y archivos.",
          "Configuré despliegues de contenedores con CloudFormation e integré Auth0 y Stripe."
        ],
        "outcome": "Las empresas pueden filtrar proyectos, identificar posibles socios y enviar solicitudes desde la plataforma."
      },
      "pt": {
        "eyebrow": "Busca de projetos B2B",
        
        "description": "Desenvolvi a busca e os filtros de uma plataforma para empresas encontrarem parceiros e enviarem solicitações.",
        "approach": "Conectei React ao GraphQL e desenvolvi módulos NestJS para projetos, perfis, pagamentos e arquivos. Configurei a implantação de contêineres com CloudFormation e integrei Auth0, Stripe, Firebase e Strapi.",
        "impact": "Mais de 500 profissionais com poder de decisão",
        "summary": "O Findr permite que empresas explorem projetos e encontrem parceiros comerciais.",
        "contributions": [
          "Desenvolvi a busca e os filtros em React e conectei a interface ao GraphQL.",
          "Implementei módulos em NestJS para projetos, perfis, pagamentos e arquivos.",
          "Configurei a implantação de contêineres com CloudFormation e integrei Auth0 e Stripe."
        ],
        "outcome": "As empresas podem filtrar projetos, identificar possíveis parceiros e enviar solicitações pela plataforma."
      }
    }
  }
];

export const capabilities = [
  { label: "Product engineering", detail: "From ambiguous problem to shipped product" },
  { label: "Web & mobile", detail: "React, Next.js and React Native experiences" },
  { label: "Backend architecture", detail: "Node.js, NestJS, APIs and realtime systems" },
  { label: "Cloud systems", detail: "AWS serverless, containers and event-driven workflows" },
  { label: "Applied AI", detail: "OpenAI, Realtime API and LangChain integrations" },
  { label: "Delivery & reliability", detail: "Testing, observability and production ownership" },
];

export const services = [
  { number: "01", title: "WhatsApp bots", description: "A bot answers questions about prices and hours, collects customer details and sends you the booking request.", examples: ["Frequently asked questions", "Lead qualification", "Booking requests"], accent: "green" },
  { number: "02", title: "Website chat widgets", description: "Your website chat answers product questions and hands the conversation over to your team when needed.", examples: ["Product and service questions", "Lead capture", "Human handoff"], accent: "blue" },
  { number: "03", title: "Business integrations", description: "Each website inquiry creates a contact in your CRM and alerts your team by WhatsApp or email.", examples: ["Forms to WhatsApp", "CRM and email sync", "Notifications and reports"], accent: "orange" },
  { number: "04", title: "Systems for your business", description: "One dashboard tracks orders, payments and open tasks so your team can stop updating multiple spreadsheets.", examples: ["Dashboards", "Simple customer portals", "Custom workflows"], accent: "violet" },
];
