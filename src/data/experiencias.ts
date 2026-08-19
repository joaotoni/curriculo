export interface Experiencia {
  cargo: string;
  empresa: string;
  periodo: string;
  descricao: string[];
  tecnologias: string[];
}

const pt: Experiencia[] = [
  {
    cargo: "Desenvolvedor Full-Stack",
    empresa: "BSafe",
    periodo: "Mar/2025 – Atual",
    descricao: [
      "Blincast (cliente da BSafe) – Integrações, Android e back-end: desenvolvo e mantenho serviços e microsserviços em Golang voltados à integração entre aplicações, automação de processos e comunicação confiável entre sistemas, atuando também com Kotlin no aplicativo Android e Java no back-end.",
      "Oceano – Sistema de marketing e mídia: atuei no desenvolvimento de um sistema para gerenciamento de horários de venda de propagandas exibidas em canais de TV, com React.js, Next.js, NestJS, C# e Prisma, incluindo fluxos de compra de horários com criptomoedas.",
      "Nohra Clinic / Hormanalle – CRM, plataforma veterinária e aplicativo mobile: participo do desenvolvimento de um ecossistema com CRM e plataforma web (Next.js e Tailwind CSS no front-end, NestJS no back-end, com testes unitários) e aplicativo mobile em React Native, incluindo funcionalidades de inteligência artificial para geração de resumos e leitura de arquivos.",
      "Plataforma multi-tenant de hotelaria (ERP/SaaS): participo da construção de módulos em React, Next.js, NestJS e C#, evoluo APIs e integrações entre sistemas, e utilizo AWS App Runner, Secrets Manager, Redis e S3 para deploy, segurança e performance.",
      "Colaboro com times multidisciplinares em rotinas ágeis, participando de planejamento, discussão de bloqueios e decisões técnicas.",
    ],
    tecnologias: [
      "React.js", "TypeScript", "Next.js", "Tailwind CSS", "Node.js", "NestJS", "React Native", "Golang",
      "Kotlin", "Java", "Jest", "Cypress", "PostgreSQL", "AWS App Runner", "AWS Secrets Manager", "Redis",
      "S3", "AI/LLM Integrations", "Kanban", "Scrum",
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
    cargo: "Full-Stack Developer",
    empresa: "BSafe",
    periodo: "Mar 2025 – Present",
    descricao: [
      "Blincast (BSafe client) – Integrations, Android, and Back-End: develop and maintain Golang services and microservices focused on application integration, process automation, and reliable communication between systems, also working with Kotlin on the Android application and Java on the back end.",
      "Oceano – Marketing and Media Management System: worked on a marketing system for managing advertising time slots sold for broadcast on TV channels, using React.js, Next.js, NestJS, C#, and Prisma, including workflows related to purchasing advertising slots with cryptocurrency.",
      "Nohra Clinic / Hormanalle – CRM, Veterinary Platform, and Mobile Application: contribute to a digital ecosystem composed of a CRM and web platform (Next.js and Tailwind CSS on the front end, NestJS on the back end, including unit tests) plus a React Native mobile application, including AI-powered features for automated summarization and file reading.",
      "Multi-Tenant Hospitality Platform (ERP/SaaS): contribute to building modules in React, Next.js, NestJS, and C#, evolving APIs and system integrations, and using AWS App Runner, Secrets Manager, Redis, and S3 for deployment, security, and performance.",
      "Collaborate with multidisciplinary teams in agile routines, participating in planning, blocker discussions, and technical decision-making.",
    ],
    tecnologias: [
      "React.js", "TypeScript", "Next.js", "Tailwind CSS", "Node.js", "NestJS", "React Native", "Golang",
      "Kotlin", "Java", "Jest", "Cypress", "PostgreSQL", "AWS App Runner", "AWS Secrets Manager", "Redis",
      "S3", "AI/LLM Integrations", "Kanban", "Scrum",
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
    cargo: "Desarrollador Full-Stack",
    empresa: "BSafe",
    periodo: "Mar 2025 – Presente",
    descricao: [
      "Blincast (cliente de BSafe) – Integraciones, Android y back-end: desarrollo y mantengo servicios y microservicios en Golang enfocados en la integración entre aplicaciones, automatización de procesos y comunicación confiable entre sistemas, trabajando también con Kotlin en la aplicación Android y Java en el back-end.",
      "Oceano – Sistema de marketing y medios: trabajé en el desarrollo de un sistema de marketing para la gestión de horarios de venta de publicidad emitida en canales de TV, con React.js, Next.js, NestJS, C# y Prisma, incluyendo flujos de compra de horarios con criptomonedas.",
      "Nohra Clinic / Hormanalle – CRM, plataforma veterinaria y aplicación móvil: participo en el desarrollo de un ecosistema digital compuesto por un CRM y una plataforma web (Next.js y Tailwind CSS en el front-end, NestJS en el back-end, con pruebas unitarias) y una aplicación móvil en React Native, incluyendo funcionalidades de inteligencia artificial para generación de resúmenes y lectura de archivos.",
      "Plataforma multi-tenant de hotelería (ERP/SaaS): participo en la construcción de módulos en React, Next.js, NestJS y C#, evolucionando APIs e integraciones entre sistemas, y utilizando AWS App Runner, Secrets Manager, Redis y S3 para despliegue, seguridad y rendimiento.",
      "Colaboro con equipos multidisciplinarios en rutinas ágiles, participando en planificación, discusión de bloqueos y decisiones técnicas.",
    ],
    tecnologias: [
      "React.js", "TypeScript", "Next.js", "Tailwind CSS", "Node.js", "NestJS", "React Native", "Golang",
      "Kotlin", "Java", "Jest", "Cypress", "PostgreSQL", "AWS App Runner", "AWS Secrets Manager", "Redis",
      "S3", "AI/LLM Integrations", "Kanban", "Scrum",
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
