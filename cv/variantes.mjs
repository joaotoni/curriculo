// Versões direcionadas por tipo de vaga (somente locais, não vão para o site).
// Cada variante sobrescreve: headline, resumo, ordem das competências,
// stack nos títulos das experiências (o cargo real é mantido) e destaque de bullets.

export const variantes = {
  backend: {
    arquivo: "Backend-Developer",
    ordemSkills: [0, 2, 3, 4, 5, 1, 6],
    promover: {},
    pt: {
      headline:
        "Desenvolvedor Backend | Desenvolvedor Node.js | Node.js | TypeScript | NestJS | PostgreSQL | Microservices | APIs REST",
      titulos: {
        "BSafe Consulting": "Desenvolvedor Full Stack / Líder Técnico | Node.js | NestJS | PostgreSQL",
        "Cast Group": "Desenvolvedor Mobile | Java | PostgreSQL | APIs REST",
        LocaVibe: "Desenvolvedor Full Stack | Node.js | Express | MongoDB",
      },
      summary: [
        "Desenvolvedor com foco em back-end e mais de 3 anos de experiência profissional, construindo APIs REST, microsserviços e integrações com Node.js, TypeScript, NestJS, Prisma e PostgreSQL, além de serviços em Go e Java.",
        "Projeto e evoluo APIs de ponta a ponta: modelagem de dados, arquitetura (hexagonal e multi-tenant), integrações com meios de pagamento e APIs governamentais, testes automatizados, deploy e sustentação em produção. Na BSafe Consulting, atuo como Líder Técnico em projetos de clientes, com code review, decisões de arquitetura e investigação de incidentes.",
        "Resultados recentes: API em NestJS com 29 módulos de domínio, 278 endpoints e 53 migrations; 38 roteiros de testes ponta a ponta com cerca de 950 verificações; diagnóstico e correção de um sync que duplicou cerca de 51 milhões de registros em produção; redução de 60% no tempo médio de resposta de API na LocaVibe.",
        "Ferramentas: Node.js, NestJS, Express, Prisma, PostgreSQL, Redis, MongoDB, Go, Java, Docker, AWS, Railway, Supabase, Jest, Vitest, Testcontainers e CI/CD. Tecnólogo em Análise e Desenvolvimento de Sistemas pela PUC Goiás.",
      ],
    },
    en: {
      headline:
        "Backend Developer | Node.js Developer | Node.js | TypeScript | NestJS | PostgreSQL | Microservices | REST APIs",
      titulos: {
        "BSafe Consulting": "Full Stack Developer / Tech Lead | Node.js | NestJS | PostgreSQL",
        "Cast Group": "Mobile Developer | Java | PostgreSQL | REST APIs",
        LocaVibe: "Full Stack Developer | Node.js | Express | MongoDB",
      },
      summary: [
        "Back-end focused developer with 3+ years of professional experience building REST APIs, microservices and integrations with Node.js, TypeScript, NestJS, Prisma and PostgreSQL, plus services in Go and Java.",
        "I design and evolve APIs end to end: data modeling, architecture (hexagonal and multi-tenant), payment and government API integrations, automated testing, deployment and production support. At BSafe Consulting, I work as Tech Lead on client projects, handling code review, architecture decisions and incident investigation.",
        "Recent results: a NestJS API with 29 domain modules, 278 endpoints and 53 migrations; 38 end-to-end test scripts with about 950 checks; diagnosed and fixed a sync job that duplicated about 51 million records in production; 60% reduction in average API response time at LocaVibe.",
        "Tools: Node.js, NestJS, Express, Prisma, PostgreSQL, Redis, MongoDB, Go, Java, Docker, AWS, Railway, Supabase, Jest, Vitest, Testcontainers and CI/CD. Degree in Systems Analysis and Development from PUC Goiás.",
      ],
    },
    es: {
      headline:
        "Desarrollador Backend | Desarrollador Node.js | Node.js | TypeScript | NestJS | PostgreSQL | Microservicios | APIs REST",
      titulos: {
        "BSafe Consulting": "Desarrollador Full Stack / Líder Técnico | Node.js | NestJS | PostgreSQL",
        "Cast Group": "Desarrollador Mobile | Java | PostgreSQL | APIs REST",
        LocaVibe: "Desarrollador Full Stack | Node.js | Express | MongoDB",
      },
      summary: [
        "Desarrollador enfocado en back-end con más de 3 años de experiencia profesional, construyendo APIs REST, microservicios e integraciones con Node.js, TypeScript, NestJS, Prisma y PostgreSQL, además de servicios en Go y Java.",
        "Diseño y evoluciono APIs de punta a punta: modelado de datos, arquitectura (hexagonal y multi-tenant), integraciones con medios de pago y APIs gubernamentales, pruebas automatizadas, despliegue y soporte en producción. En BSafe Consulting actúo como Líder Técnico en proyectos de clientes, con code review, decisiones de arquitectura e investigación de incidentes.",
        "Resultados recientes: API en NestJS con 29 módulos de dominio, 278 endpoints y 53 migraciones; 38 guiones de pruebas de punta a punta con cerca de 950 verificaciones; diagnóstico y corrección de una sincronización que duplicó cerca de 51 millones de registros en producción; reducción del 60% en el tiempo medio de respuesta de la API en LocaVibe.",
        "Herramientas: Node.js, NestJS, Express, Prisma, PostgreSQL, Redis, MongoDB, Go, Java, Docker, AWS, Railway, Supabase, Jest, Vitest, Testcontainers y CI/CD. Tecnólogo en Análisis y Desarrollo de Sistemas por la PUC Goiás.",
      ],
    },
  },

  frontend: {
    arquivo: "Front-End-Developer",
    ordemSkills: [1, 3, 0, 2, 4, 5, 6],
    // ECONOMIX: o bullet do portal (Next.js/React) sobe para logo após o primeiro.
    promover: { ECONOMIX: [2] },
    pt: {
      headline:
        "Desenvolvedor Front-End | Desenvolvedor React | React.js | Next.js | TypeScript | JavaScript | Tailwind CSS | React Native",
      titulos: {
        "BSafe Consulting": "Desenvolvedor Full Stack / Líder Técnico | React.js | Next.js | TypeScript",
        LocaVibe: "Desenvolvedor Full Stack | React.js | TypeScript | Tailwind CSS",
      },
      summary: [
        "Desenvolvedor com forte atuação em front-end e mais de 3 anos de experiência profissional, construindo interfaces e aplicações web com React.js, Next.js, TypeScript, JavaScript e Tailwind CSS, além de aplicativos com React Native e Flutter.",
        "Desenvolvo portais, backoffices e aplicações web de ponta a ponta, integrando o front-end com APIs REST, fluxos de pagamento e notificações em tempo real. Também atuo no back-end com Node.js e NestJS, o que facilita a integração entre interface e serviços. Na BSafe Consulting, atuo como Líder Técnico em projetos de clientes.",
        "Resultados recentes: portal de farmácias em Next.js 16 e React 19 com gestão de lotes, ofertas, pedidos, entregas e permissões; 38 roteiros de testes ponta a ponta com cerca de 950 verificações; landing pages com SEO técnico e otimização de performance que contribuíram para o aumento da conversão na InsiderB2B.",
        "Ferramentas: React.js, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML5, CSS3, React Native, Flutter, Node.js, NestJS, Jest, Vitest, Git e CI/CD. Tecnólogo em Análise e Desenvolvimento de Sistemas pela PUC Goiás.",
      ],
    },
    en: {
      headline:
        "Front-End Developer | React Developer | React.js | Next.js | TypeScript | JavaScript | Tailwind CSS | React Native",
      titulos: {
        "BSafe Consulting": "Full Stack Developer / Tech Lead | React.js | Next.js | TypeScript",
        LocaVibe: "Full Stack Developer | React.js | TypeScript | Tailwind CSS",
      },
      summary: [
        "Developer with a strong front-end focus and 3+ years of professional experience building interfaces and web applications with React.js, Next.js, TypeScript, JavaScript and Tailwind CSS, plus mobile apps with React Native and Flutter.",
        "I build portals, back offices and web applications end to end, connecting the front end to REST APIs, payment flows and real-time notifications. I also work on the back end with Node.js and NestJS, which makes integrating interfaces and services easier. At BSafe Consulting, I work as Tech Lead on client projects.",
        "Recent results: a pharmacy portal in Next.js 16 and React 19 with stock batches, offers, orders, deliveries and permissions; 38 end-to-end test scripts with about 950 checks; landing pages with technical SEO and performance optimization that contributed to higher conversion at InsiderB2B.",
        "Tools: React.js, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML5, CSS3, React Native, Flutter, Node.js, NestJS, Jest, Vitest, Git and CI/CD. Degree in Systems Analysis and Development from PUC Goiás.",
      ],
    },
    es: {
      headline:
        "Desarrollador Front-End | Desarrollador React | React.js | Next.js | TypeScript | JavaScript | Tailwind CSS | React Native",
      titulos: {
        "BSafe Consulting": "Desarrollador Full Stack / Líder Técnico | React.js | Next.js | TypeScript",
        LocaVibe: "Desarrollador Full Stack | React.js | TypeScript | Tailwind CSS",
      },
      summary: [
        "Desarrollador con fuerte enfoque en front-end y más de 3 años de experiencia profesional, construyendo interfaces y aplicaciones web con React.js, Next.js, TypeScript, JavaScript y Tailwind CSS, además de aplicaciones móviles con React Native y Flutter.",
        "Desarrollo portales, backoffices y aplicaciones web de punta a punta, integrando el front-end con APIs REST, flujos de pago y notificaciones en tiempo real. También trabajo en el back-end con Node.js y NestJS, lo que facilita la integración entre interfaz y servicios. En BSafe Consulting actúo como Líder Técnico en proyectos de clientes.",
        "Resultados recientes: portal de farmacias en Next.js 16 y React 19 con gestión de lotes, ofertas, pedidos, entregas y permisos; 38 guiones de pruebas de punta a punta con cerca de 950 verificaciones; landing pages con SEO técnico y optimización de rendimiento que contribuyeron al aumento de la conversión en InsiderB2B.",
        "Herramientas: React.js, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML5, CSS3, React Native, Flutter, Node.js, NestJS, Jest, Vitest, Git y CI/CD. Tecnólogo en Análisis y Desarrollo de Sistemas por la PUC Goiás.",
      ],
    },
  },

  fullstack: {
    arquivo: "Full-Stack-Developer",
    ordemSkills: [0, 1, 2, 3, 4, 5, 6],
    promover: {},
    pt: {
      headline:
        "Desenvolvedor Full Stack | Engenheiro de Software | Node.js | TypeScript | NestJS | React.js | Next.js | PostgreSQL",
    },
    en: {
      headline:
        "Full Stack Developer | Software Engineer | Node.js | TypeScript | NestJS | React.js | Next.js | PostgreSQL",
    },
    es: {
      headline:
        "Desarrollador Full Stack | Ingeniero de Software | Node.js | TypeScript | NestJS | React.js | Next.js | PostgreSQL",
    },
  },
};
