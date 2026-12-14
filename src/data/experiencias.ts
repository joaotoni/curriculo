export interface Projeto {
  nome: string;
  cargo?: string;
  periodo?: string;
  resumo?: string;
  itens: string[];
}

export interface Experiencia {
  cargo: string;
  empresa: string;
  periodo: string;
  descricao: string[];
  projetos?: Projeto[];
  tecnologias: string[];
}

const pt: Experiencia[] = [
  {
    cargo: "Desenvolvedor Full-Stack / Líder Técnico",
    empresa: "BSafe Consulting",
    periodo: "Mar/2025 – Atual",
    descricao: [
      "Alocado em clientes da BSafe, atuo na criação, refinamento e detalhamento de escopos técnicos e funcionais, no levantamento de requisitos com as áreas de negócio, na modelagem de dados, na implementação de ponta a ponta, nos testes automatizados e nos deploys em produção.",
      "Colaboro com times multidisciplinares em rotinas ágeis, participando de planejamento, discussão de bloqueios, revisão de Pull Requests e decisões técnicas.",
    ],
    projetos: [
      {
        nome: "ECONOMIX",
        cargo: "Desenvolvedor Full-Stack / Líder Técnico",
        resumo:
          "Marketplace de produtos de farmácia com validade próxima, com retirada na loja ou entrega. Responsável pela API, pelo portal das farmácias e pelo backoffice, pela integração com o app mobile e pela organização técnica do projeto.",
        itens: [
          "API em NestJS com arquitetura hexagonal: 29 módulos de domínio, 278 endpoints e 53 migrations (Prisma + PostgreSQL).",
          "Portal das farmácias (Next.js 16 e React 19) e backoffice da operação: lotes com importação CSV, ofertas com moderação, pedidos, entrega própria, repasses, comissões e auditoria.",
          "Pagamentos e checkout com Asaas: Pix e cartão, divisão automática entre plataforma e farmácias, estornos, webhooks e compra com várias farmácias, com reserva de estoque e frete por km.",
          "Chat em tempo real (SSE), push (Firebase) e e-mail transacional (Resend), além de recursos de LGPD e segurança, como verificação em duas etapas, aceite versionado de termos e exclusão de conta.",
          "Qualidade e operação: 38 roteiros de teste ponta a ponta (cerca de 950 verificações), 145 pull requests mergeados, deploy no Railway e gestão técnica do backlog no ClickUp.",
        ],
      },
      {
        nome: "Hormonalle / Nohra Clinic",
        cargo: "Desenvolvedor Full-Stack",
        resumo:
          "Desenvolvi e mantive o CRM comercial e de marketing da Hormonalle e a Nohra Clinic, plataforma web clínica para médicos-veterinários, do levantamento de requisitos ao deploy em produção.",
        itens: [
          "Nohra Clinic – receita de controle especial no modelo da Anvisa, com numeração pela API do SNCR (gov.br), QR Code de verificação e assinatura digital PAdES com certificados ICP-Brasil A1 e A3 em nuvem.",
          "Nohra Clinic – integração com o sistema laboratorial (Vertis), mesclagem de pacientes duplicados e módulo de artigos com IA que transforma PDFs em cards de discussão.",
          "CRM Hormonalle – e-mail marketing, integração com a Meta Ads e com os formulários do site (WordPress), e gestão de leads com triagem por região e carteiras comerciais com metas.",
          "CRM Hormonalle – backend separado em serviço próprio no Railway e conciliação de faturamento entre o CRM e o sistema laboratorial.",
          "Diagnostiquei e corrigi um sync que duplicou cerca de 51 milhões de registros e estourou o limite do banco de produção: corrigi a paginação, criei a migration e montei o roteiro de limpeza.",
        ],
      },
      {
        nome: "Blincast",
        resumo: "Integrações, Android e back-end.",
        itens: [
          "Desenvolvo e mantenho serviços e microsserviços em Golang voltados à integração entre aplicações, automação de processos e comunicação confiável entre sistemas, atuando também com Kotlin no aplicativo Android e Java no back-end.",
        ],
      },
      {
        nome: "Oceano",
        resumo: "Sistema de marketing e mídia.",
        itens: [
          "Atuei no desenvolvimento de um sistema para gerenciamento de horários de venda de propagandas exibidas em canais de TV, com React.js, Next.js, NestJS, C#, Prisma e Kanban, incluindo fluxos de compra de horários com criptomoedas.",
        ],
      },
      {
        nome: "Plataforma multi-tenant de hotelaria",
        resumo: "ERP/SaaS.",
        itens: [
          "Desenvolvo e mantenho módulos em React, Next.js, NestJS e C#, com foco em escalabilidade, organização do código e evolução contínua da arquitetura, evoluindo APIs e integrações entre sistemas.",
          "Participo de decisões de arquitetura, revisão de Pull Requests e monitoramento do ambiente de produção, investigando falhas e aplicando correções, com AWS App Runner, Secrets Manager, Redis e S3 para deploy, segurança e performance.",
        ],
      },
    ],
    tecnologias: [
      "TypeScript", "Node.js", "NestJS", "Prisma", "PostgreSQL", "Supabase", "React", "Next.js", "Server Actions",
      "Vitest", "Jest (e2e com Testcontainers)", "OpenAPI/Orval", "Asaas", "Resend", "Firebase Cloud Messaging",
      "SSE", "Assinatura digital ICP-Brasil", "Golang", "Kotlin", "Java", "C#", "AWS App Runner",
      "AWS Secrets Manager", "Redis", "S3", "Railway", "Docker", "CI/CD", "GitHub", "ClickUp", "Kanban", "Scrum",
    ],
  },
  {
    cargo: "Desenvolvedor Mobile Full-Stack",
    empresa: "Cast Group",
    periodo: "Ago/2024 – Fev/2025",
    descricao: [
      "Entreguei funcionalidades e melhorias para uma aplicação mobile em Flutter utilizada pela Secretaria de Estado da Economia de Goiás, apoiando auditores fiscais e policiais militares no registro de operações de apreensão de cargas em campo.",
      "Implementei funcionalidades offline-first, permitindo que dados operacionais fossem armazenados localmente no dispositivo com SQLite e sincronizados com sistemas em nuvem quando a conexão estivesse disponível.",
      "Contribuí para melhorar a confiabilidade e usabilidade da aplicação para equipes de campo que atuam em ambientes com baixa conectividade.",
      "Atuei na API desenvolvida em Java, utilizando Lombok, Maven, JDBC e JPA para otimizar consultas e apoiar necessidades de integração entre serviços.",
    ],
    tecnologias: ["Flutter", "Java", "Lombok", "Maven", "JDBC", "JPA", "SQLite", "PostgreSQL", "Kanban"],
  },
  {
    cargo: "Desenvolvedor Full-Stack",
    empresa: "Locavibe",
    periodo: "Dez/2023 – Ago/2024",
    descricao: [
      "Co-desenvolvi uma plataforma de gestão de aluguel de veículos do zero, construindo fluxos centrais para gestão de clientes, veículos e operações internas.",
      "Implementei e mantive integrações com terceiros, incluindo Asaas para cobrança de assinaturas e multas, além de integrações com sistemas de rastreamento para apoiar operações de frota.",
      "Construí um módulo de gestão de manutenção para mecânicos, integrado à plataforma de aluguel para apoiar o acompanhamento de serviços e o controle operacional.",
      "Desenvolvi funcionalidades front-end responsivas com React.js e Tailwind CSS, melhorando a usabilidade e a eficiência no uso diário por equipes internas.",
      "Apoiei o desenvolvimento back-end com Node.js, Express e MongoDB, contribuindo para maior escalabilidade e redução de 60% no tempo médio de resposta da API.",
      "Ajudei a reduzir em 50% o tempo de gestão de penalidades por meio da implementação de fluxos de cobrança e automação integrados à API do Asaas.",
      "Realizava avaliação e revisão de Pull Requests do time, contribuindo para identificação de problemas, padronização e melhoria da qualidade das entregas.",
      "Atuava na investigação e resolução de problemas em produção, acompanhando falhas operacionais e aplicando correções para restabelecer e estabilizar os fluxos da plataforma.",
      "Participava da criação e detalhamento de escopos de novas funcionalidades e melhorias, apoiando o levantamento de requisitos e a definição das soluções antes da implementação.",
    ],
    tecnologias: ["JavaScript", "TypeScript", "React.js", "TailwindCSS", "Node.js", "Express", "MongoDB", "Asaas API", "Axios", "AWS", "S3"],
  },
  {
    cargo: "Desenvolvedor Web Front-End",
    empresa: "InsiderB2B",
    periodo: "Fev/2023 – Nov/2023",
    descricao: [
      "Desenvolvi e otimizei landing pages, sites e aplicações web, impactando diretamente estratégias de marketing digital da empresa.",
      "Trabalhei na implementação de SEO e otimização de performance, aumentando a taxa de conversão de páginas.",
      "Integrei APIs e tecnologias de rastreamento de dados, permitindo análises detalhadas de desempenho das campanhas.",
      "Implementei boas práticas de segurança, garantindo proteção de dados e conformidade com LGPD.",
    ],
    tecnologias: ["HTML", "CSS", "JavaScript", "React.js", "SEO", "Google Analytics", "API Integrations"],
  },
];

const en: Experiencia[] = [
  {
    cargo: "Full-Stack Developer / Tech Lead",
    empresa: "BSafe Consulting",
    periodo: "Mar 2025 – Present",
    descricao: [
      "Allocated to BSafe clients, I create, refine, and detail technical and functional scopes, gather requirements with business teams, and handle data modeling, end-to-end implementation, automated testing, and production deployments.",
      "Collaborate with multidisciplinary teams in agile routines, participating in planning, blocker discussions, Pull Request reviews, and technical decision-making.",
    ],
    projetos: [
      {
        nome: "ECONOMIX",
        cargo: "Full-Stack Developer / Tech Lead",
        resumo:
          "Marketplace for near-expiry pharmacy products, with in-store pickup or delivery. Responsible for the API, the pharmacy portal, and the back office, as well as the mobile app integration and the project's technical organization.",
        itens: [
          "NestJS API with hexagonal architecture: 29 domain modules, 278 endpoints, and 53 migrations (Prisma + PostgreSQL).",
          "Pharmacy portal (Next.js 16 and React 19) and operations back office: stock batches with CSV import, moderated offers, orders, in-house delivery, payouts, commissions, and auditing.",
          "Payments and checkout with Asaas: Pix and credit card, automatic split between platform and pharmacies, refunds, webhooks, and multi-pharmacy purchases with stock reservation and per-km shipping.",
          "Real-time chat (SSE), push notifications (Firebase), and transactional email (Resend), plus privacy (LGPD) and security features such as two-factor verification, versioned terms acceptance, and account deletion.",
          "Quality and operations: 38 end-to-end test scripts (about 950 checks), 145 merged pull requests, deployment on Railway, and technical backlog management in ClickUp.",
        ],
      },
      {
        nome: "Hormonalle / Nohra Clinic",
        cargo: "Full-Stack Developer",
        resumo:
          "Developed and maintained Hormonalle's sales and marketing CRM and Nohra Clinic, a clinical web platform for veterinarians, from requirements gathering to production deployment.",
        itens: [
          "Nohra Clinic – controlled-substance prescriptions following the Anvisa model, with numbering through the SNCR API (gov.br), QR Code verification, and PAdES digital signatures with ICP-Brasil A1 and cloud A3 certificates.",
          "Nohra Clinic – laboratory system integration (Vertis), merging of duplicate patients, and an AI-powered articles module that turns PDFs into discussion cards.",
          "Hormonalle CRM – email marketing, Meta Ads and website form (WordPress) integrations, and lead management with regional triage and sales portfolios with targets.",
          "Hormonalle CRM – split the back end into its own service on Railway and built billing reconciliation between the CRM and the laboratory system.",
          "Diagnosed and fixed a sync job that duplicated about 51 million records and exceeded the production database limit: fixed the pagination, wrote the migration, and prepared the cleanup runbook.",
        ],
      },
      {
        nome: "Blincast",
        resumo: "Integrations, Android, and back end.",
        itens: [
          "Develop and maintain Golang services and microservices focused on application integration, process automation, and reliable communication between systems, also working with Kotlin on the Android application and Java on the back end.",
        ],
      },
      {
        nome: "Oceano",
        resumo: "Marketing and media management system.",
        itens: [
          "Worked on a system for managing advertising time slots sold for broadcast on TV channels, using React.js, Next.js, NestJS, C#, Prisma, and Kanban, including workflows for purchasing slots with cryptocurrency.",
        ],
      },
      {
        nome: "Multi-tenant hospitality platform",
        resumo: "ERP/SaaS.",
        itens: [
          "Develop and maintain modules in React, Next.js, NestJS, and C#, focusing on scalability, code organization, and continuous architectural evolution, evolving APIs and system integrations.",
          "Participate in architecture decisions, Pull Request reviews, and production monitoring, investigating failures and applying fixes, using AWS App Runner, Secrets Manager, Redis, and S3 for deployment, security, and performance.",
        ],
      },
    ],
    tecnologias: [
      "TypeScript", "Node.js", "NestJS", "Prisma", "PostgreSQL", "Supabase", "React", "Next.js", "Server Actions",
      "Vitest", "Jest (e2e with Testcontainers)", "OpenAPI/Orval", "Asaas", "Resend", "Firebase Cloud Messaging",
      "SSE", "ICP-Brasil Digital Signatures", "Golang", "Kotlin", "Java", "C#", "AWS App Runner",
      "AWS Secrets Manager", "Redis", "S3", "Railway", "Docker", "CI/CD", "GitHub", "ClickUp", "Kanban", "Scrum",
    ],
  },
  {
    cargo: "Mobile Full-Stack Developer",
    empresa: "Cast Group",
    periodo: "Aug 2024 – Feb 2025",
    descricao: [
      "Delivered features and improvements for a Flutter mobile application used by the Goiás State Department of Economy, supporting tax auditors and military police officers in recording cargo seizure operations in the field.",
      "Implemented offline-first capabilities, allowing operational data to be stored locally on the device with SQLite and synchronized with cloud systems when connectivity became available.",
      "Helped improve the reliability and usability of the application for field teams working in low-connectivity environments.",
      "Worked on the Java API using Lombok, Maven, JDBC, and JPA to optimize queries and support service integration needs.",
    ],
    tecnologias: ["Flutter", "Java", "Lombok", "Maven", "JDBC", "JPA", "SQLite", "PostgreSQL", "Kanban"],
  },
  {
    cargo: "Full-Stack Developer",
    empresa: "Locavibe",
    periodo: "Dec 2023 – Aug 2024",
    descricao: [
      "Co-developed a vehicle rental management platform from scratch, building core workflows for customer, vehicle, and internal operations management.",
      "Implemented and maintained third-party integrations, including Asaas for subscription and fine billing, as well as vehicle tracking integrations to support fleet operations.",
      "Built a maintenance management module for mechanics, integrated with the rental platform to support service tracking and operational control.",
      "Developed responsive front-end features with React.js and Tailwind CSS, improving usability and day-to-day efficiency for internal teams.",
      "Supported back-end development with Node.js, Express, and MongoDB, contributing to improved scalability and a 60% reduction in average API response time.",
      "Helped reduce penalty management time by 50% through the implementation of billing and automation workflows integrated with the Asaas API.",
      "Reviewed and evaluated the team's Pull Requests, helping identify issues, standardize practices, and improve delivery quality.",
      "Investigated and resolved production issues, tracking operational failures and applying fixes to restore and stabilize platform workflows.",
      "Participated in scoping and detailing new features and improvements, supporting requirements gathering and solution definition before implementation.",
    ],
    tecnologias: ["JavaScript", "TypeScript", "React.js", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Asaas API", "Axios", "AWS", "S3"],
  },
  {
    cargo: "Front-End Web Developer",
    empresa: "InsiderB2B",
    periodo: "Feb 2023 – Nov 2023",
    descricao: [
      "Developed and optimized landing pages, websites, and web applications, directly supporting the company's digital marketing strategies.",
      "Worked on SEO implementation and performance optimization, helping improve page conversion rates.",
      "Integrated APIs and data tracking technologies, enabling detailed campaign performance analysis.",
      "Implemented security best practices, helping ensure data protection and compliance with Brazil's LGPD data protection law.",
    ],
    tecnologias: ["HTML", "CSS", "JavaScript", "React.js", "SEO", "Google Analytics", "API Integrations"],
  },
];

const es: Experiencia[] = [
  {
    cargo: "Desarrollador Full-Stack / Líder Técnico",
    empresa: "BSafe Consulting",
    periodo: "Mar 2025 – Presente",
    descricao: [
      "Asignado a clientes de BSafe, participo en la creación, refinamiento y detallado de alcances técnicos y funcionales, en el levantamiento de requisitos con las áreas de negocio, el modelado de datos, la implementación de punta a punta, las pruebas automatizadas y los despliegues en producción.",
      "Colaboro con equipos multidisciplinarios en rutinas ágiles, participando en planificación, discusión de bloqueos, revisión de Pull Requests y decisiones técnicas.",
    ],
    projetos: [
      {
        nome: "ECONOMIX",
        cargo: "Desarrollador Full-Stack / Líder Técnico",
        resumo:
          "Marketplace de productos de farmacia próximos a vencer, con retiro en tienda o entrega. Responsable de la API, del portal de las farmacias y del backoffice, de la integración con la app móvil y de la organización técnica del proyecto.",
        itens: [
          "API en NestJS con arquitectura hexagonal: 29 módulos de dominio, 278 endpoints y 53 migraciones (Prisma + PostgreSQL).",
          "Portal de las farmacias (Next.js 16 y React 19) y backoffice de la operación: lotes con importación CSV, ofertas con moderación, pedidos, entrega propia, transferencias, comisiones y auditoría.",
          "Pagos y checkout con Asaas: Pix y tarjeta, división automática entre plataforma y farmacias, reembolsos, webhooks y compras con varias farmacias, con reserva de stock y envío por km.",
          "Chat en tiempo real (SSE), push (Firebase) y e-mail transaccional (Resend), además de recursos de LGPD y seguridad, como verificación en dos pasos, aceptación versionada de términos y eliminación de cuenta.",
          "Calidad y operación: 38 guiones de prueba de punta a punta (cerca de 950 verificaciones), 145 pull requests fusionados, despliegue en Railway y gestión técnica del backlog en ClickUp.",
        ],
      },
      {
        nome: "Hormonalle / Nohra Clinic",
        cargo: "Desarrollador Full-Stack",
        resumo:
          "Desarrollé y mantuve el CRM comercial y de marketing de Hormonalle y Nohra Clinic, plataforma web clínica para médicos veterinarios, desde el levantamiento de requisitos hasta el despliegue en producción.",
        itens: [
          "Nohra Clinic – receta de control especial según el modelo de Anvisa, con numeración mediante la API del SNCR (gov.br), código QR de verificación y firma digital PAdES con certificados ICP-Brasil A1 y A3 en la nube.",
          "Nohra Clinic – integración con el sistema de laboratorio (Vertis), fusión de pacientes duplicados y módulo de artículos con IA que convierte PDFs en tarjetas de discusión.",
          "CRM Hormonalle – e-mail marketing, integración con Meta Ads y con los formularios del sitio (WordPress), y gestión de leads con clasificación por región y carteras comerciales con metas.",
          "CRM Hormonalle – backend separado en un servicio propio en Railway y conciliación de facturación entre el CRM y el sistema de laboratorio.",
          "Diagnostiqué y corregí una sincronización que duplicó cerca de 51 millones de registros y superó el límite de la base de datos de producción: corregí la paginación, creé la migración y armé el procedimiento de limpieza.",
        ],
      },
      {
        nome: "Blincast",
        resumo: "Integraciones, Android y back-end.",
        itens: [
          "Desarrollo y mantengo servicios y microservicios en Golang enfocados en la integración entre aplicaciones, automatización de procesos y comunicación confiable entre sistemas, trabajando también con Kotlin en la aplicación Android y Java en el back-end.",
        ],
      },
      {
        nome: "Oceano",
        resumo: "Sistema de marketing y medios.",
        itens: [
          "Trabajé en el desarrollo de un sistema para la gestión de horarios de venta de publicidad emitida en canales de TV, con React.js, Next.js, NestJS, C#, Prisma y Kanban, incluyendo flujos de compra de horarios con criptomonedas.",
        ],
      },
      {
        nome: "Plataforma multi-tenant de hotelería",
        resumo: "ERP/SaaS.",
        itens: [
          "Desarrollo y mantengo módulos en React, Next.js, NestJS y C#, con foco en escalabilidad, organización del código y evolución continua de la arquitectura, evolucionando APIs e integraciones entre sistemas.",
          "Participo en decisiones de arquitectura, revisión de Pull Requests y monitoreo del ambiente de producción, investigando fallos y aplicando correcciones, con AWS App Runner, Secrets Manager, Redis y S3 para despliegue, seguridad y rendimiento.",
        ],
      },
    ],
    tecnologias: [
      "TypeScript", "Node.js", "NestJS", "Prisma", "PostgreSQL", "Supabase", "React", "Next.js", "Server Actions",
      "Vitest", "Jest (e2e con Testcontainers)", "OpenAPI/Orval", "Asaas", "Resend", "Firebase Cloud Messaging",
      "SSE", "Firma digital ICP-Brasil", "Golang", "Kotlin", "Java", "C#", "AWS App Runner",
      "AWS Secrets Manager", "Redis", "S3", "Railway", "Docker", "CI/CD", "GitHub", "ClickUp", "Kanban", "Scrum",
    ],
  },
  {
    cargo: "Desarrollador Mobile Full-Stack",
    empresa: "Cast Group",
    periodo: "Ago 2024 – Feb 2025",
    descricao: [
      "Entregué funcionalidades y mejoras para una aplicación móvil en Flutter utilizada por la Secretaría de Estado de Economía de Goiás, apoyando a auditores fiscales y policías militares en el registro de operaciones de incautación de carga en campo.",
      "Implementé funcionalidades offline-first, permitiendo que los datos operativos se almacenaran localmente en el dispositivo con SQLite y se sincronizaran con sistemas en la nube cuando hubiera conexión disponible.",
      "Contribuí a mejorar la confiabilidad y usabilidad de la aplicación para equipos de campo que operan en entornos de baja conectividad.",
      "Trabajé en la API desarrollada en Java, utilizando Lombok, Maven, JDBC y JPA para optimizar consultas y apoyar necesidades de integración entre servicios.",
    ],
    tecnologias: ["Flutter", "Java", "Lombok", "Maven", "JDBC", "JPA", "SQLite", "PostgreSQL", "Kanban"],
  },
  {
    cargo: "Desarrollador Full-Stack",
    empresa: "Locavibe",
    periodo: "Dic 2023 – Ago 2024",
    descricao: [
      "Co-desarrollé una plataforma de gestión de alquiler de vehículos desde cero, construyendo flujos centrales para la gestión de clientes, vehículos y operaciones internas.",
      "Implementé y mantuve integraciones con terceros, incluyendo Asaas para el cobro de suscripciones y multas, además de integraciones con sistemas de rastreo para apoyar las operaciones de flota.",
      "Construí un módulo de gestión de mantenimiento para mecánicos, integrado a la plataforma de alquiler para apoyar el seguimiento de servicios y el control operativo.",
      "Desarrollé funcionalidades de front-end responsivas con React.js y Tailwind CSS, mejorando la usabilidad y la eficiencia diaria de los equipos internos.",
      "Apoyé el desarrollo back-end con Node.js, Express y MongoDB, contribuyendo a una mayor escalabilidad y una reducción del 60% en el tiempo medio de respuesta de la API.",
      "Ayudé a reducir en un 50% el tiempo de gestión de penalizaciones mediante la implementación de flujos de cobro y automatización integrados con la API de Asaas.",
      "Realizaba evaluación y revisión de Pull Requests del equipo, contribuyendo a la identificación de problemas, estandarización y mejora de la calidad de las entregas.",
      "Actuaba en la investigación y resolución de problemas en producción, dando seguimiento a fallos operativos y aplicando correcciones para restablecer y estabilizar los flujos de la plataforma.",
      "Participaba en la creación y detallado de alcances de nuevas funcionalidades y mejoras, apoyando el levantamiento de requisitos y la definición de soluciones antes de la implementación.",
    ],
    tecnologias: ["JavaScript", "TypeScript", "React.js", "TailwindCSS", "Node.js", "Express", "MongoDB", "Asaas API", "Axios", "AWS", "S3"],
  },
  {
    cargo: "Desarrollador Web Front-End",
    empresa: "InsiderB2B",
    periodo: "Feb 2023 – Nov 2023",
    descricao: [
      "Desarrollé y optimicé landing pages, sitios web y aplicaciones web, impactando directamente las estrategias de marketing digital de la empresa.",
      "Trabajé en la implementación de SEO y optimización de rendimiento, aumentando la tasa de conversión de páginas.",
      "Integré APIs y tecnologías de rastreo de datos, permitiendo análisis detallados del desempeño de las campañas.",
      "Implementé buenas prácticas de seguridad, garantizando la protección de datos y el cumplimiento de LGPD.",
    ],
    tecnologias: ["HTML", "CSS", "JavaScript", "React.js", "SEO", "Google Analytics", "API Integrations"],
  },
];

export const experienciasPorIdioma = { pt, en, es } as const;
