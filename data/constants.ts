import { Task, Phase, Skill } from '@/types';

export const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pendente' },
  { value: 'in_progress', label: 'Em andamento' },
  { value: 'paused', label: 'Pausado' },
  { value: 'blocked', label: 'Bloqueado' },
  { value: 'completed', label: 'Concluído' },
  { value: 'disabled', label: 'Desativado' },
] as const;

export const DEFAULT_TASKS: Task[] = [];

export const PHASES: Phase[] = [];

export const RESUME_DATA = {
  name: "Amaro Pedro da Silva Junior",
  title: "Desenvolvedor Java Back-end / Full Stack",
  focus: "Spring Boot • APIs REST • Sustentação em produção",
  english: "Inglês técnico (leitura de documentação e comunicação escrita básica)",
  address: "São Paulo/SP",
  phones: ["(11) 98278-8302"],
  whatsapp: "https://wa.me/5511982788302?text=Ol%C3%A1%2C%20vim%20pelo%20seu%20portf%C3%B3lio",
  email: "arcamos.j@gmail.com",
  linkedin: "https://www.linkedin.com/in/amaro-pedro-jr-53146810b",
  linkedinDisplay: "linkedin.com/in/amaro-pedro-jr-53146810b",
  github: "https://github.com/AmaroPSJunior",
  githubDisplay: "github.com/AmaroPSJunior",

  summary: "Mais de 5 anos de experiência na SolutionTrue, desenvolvendo e sustentando sistemas de e-commerce, ERP e integrações em produção. Atuação com Java 8, 11 e 17, Spring Boot, Maven, APIs REST, microsserviços, SQL e interfaces web.",

  skills: {
    languagesAndFrameworks: [
      "Java 8 / 11 / 17", "Spring Boot", "Maven", "APIs REST", "Microsserviços", "SOLID", "JavaScript", "TypeScript", "Node.js", "Vue.js", "React", "React Native"
    ],
    previousExperience: ["C# / MVC / Razor (experiência anterior)", "PHP"],
    personalProjects: ["MongoDB", "Firebase", "Next.js"],
    databasesAndTools: [
      "SQL", "SQL Server", "MySQL", "PostgreSQL", "PL/SQL", "Git", "GitHub", "IntelliJ", "TFS", "Scrum"
    ]
  },

  experiences: [
    {
      role: "Desenvolvedor Full Stack",
      company: "SolutionTrue",
      location: "São Paulo/SP",
      period: "Julho de 2020 – Outubro de 2025",
      highlights: [
        "Desenvolvimento e manutenção contínua de plataformas críticas de e-commerce B2B/B2C do setor de autopeças e sistemas internos de ERP industriais.",
        "Implementação de novos fluxos de negócio como Dropshipping e integração segura de APIs de pagamentos e operadoras de cartão de crédito.",
        "Concepção de soluções e apps de automação e monitoramento de linhas de produção integrados diretamente ao sistema central.",
        "Desenvolvimento e sustentação de microsserviços e APIs REST com Java 8, 11 e 17, Spring Boot e Maven no back-end e Vue.js e TypeScript no front-end.",
        "Sustentação em produção: triagem de chamados, análise de causa raiz de incidentes e correção de bugs."
      ],
      technologies: ["Java 8 / 11 / 17", "Spring Boot", "Maven", "REST", "Microsserviços", "SQL", "Vue.js", "TypeScript", "E-commerce", "ERP"]
    },
    {
      role: "Desenvolvedor Full Stack (Autônomo / PJ)",
      company: "Amaro Pedro da Silva Junior Informatica ME",
      location: "São Paulo/SP",
      period: "Dezembro de 2019 – Abril de 2020",
      highlights: [
        "Atuação no desenvolvimento ponta a ponta de soluções personalizadas e sistemas corporativos sob demanda para empresas parceiras.",
        "Integração ágil de interfaces modernas com serviços e regras de negócio usando Node.js, React, React Native e jQuery."
      ],
      technologies: ["Node.js", "React", "React Native", "jQuery", "JavaScript"]
    },
    {
      role: "Desenvolvedor Front-end / Full Stack",
      company: "Centro de Ensino São Lucas LTDA",
      location: "Caçapava/SP",
      period: "Outubro de 2018 – Novembro de 2019",
      highlights: [
        "Construção de componentes em sistemas web e portais acadêmicos utilizando arquitetura MVC com a stack técnica da Microsoft.",
        "Desenvolvimento de regras de negócio em C#, manipulação em SQL Server e interfaces responsivas com HTML, CSS/SASS, JavaScript e Razor.",
        "Participação ativa em rituais do framework Scrum, colaborando na definição de backlogs, planning e refinamento de tarefas técnicos."
      ],
      technologies: ["C#", "SQL Server", "HTML", "CSS/SASS", "JavaScript", "Razor", "MVC", "Scrum"]
    }
  ],

  education: [
    {
      degree: "Cursei Análise e Desenvolvimento de Sistemas na UNIP",
      institution: "UNIP – Campus Dutra, São José dos Campos/SP",
      period: "",
      type: "Estudos superiores",
      icon: "🎓"
    },
    {
      degree: "Curso Técnico em Eletrotécnica & Curso Técnico em Eletrônica",
      institution: "Escola Politécnica – São José dos Campos/SP",
      period: "06/2010 – 12/2012",
      type: "Ensino Técnico",
      icon: "⚡"
    }
  ],

  projects: [
    {
      id: "ecommerce-solutiontrue",
      title: "Plataformas E-Commerce B2B/B2C (Setor de Autopeças)",
      company: "SolutionTrue – São Paulo/SP",
      description: "Contexto: plataformas de comércio B2B/B2C de autopeças e sistemas internos de ERP industrial. Atuação: desenvolvimento, integração e sustentação das aplicações Java e Vue em produção, incluindo triagem e correção de incidentes.",
      techs: ["Java", "Jetty Server", "Maven", "PostgreSQL", "Vue.js"],
      badge: "E-Commerce & ERP"
    },
    {
      id: "dropshipping-payments",
      title: "Integração de Gateway de Pagamentos & Dropshipping",
      company: "SolutionTrue – São Paulo/SP",
      description: "Contexto: expansão dos fluxos de venda e pagamentos. Atuação: implementação de fluxos de dropshipping e integração de APIs de pagamentos e operadoras de cartão de crédito.",
      techs: ["Java", "Jetty Server", "Maven", "PostgreSQL", "Vue.js"],
      badge: "Fintech & Pagamentos"
    },
    {
      id: "industrial-automation",
      title: "Automação & Monitoramento de Linhas de Produção",
      company: "SolutionTrue – São Paulo/SP",
      description: "Contexto: monitoramento de linhas de produção. Atuação: desenvolvimento de soluções de automação e monitoramento integradas ao sistema central.",
      techs: ["Java", "Jetty Server", "Maven", "PostgreSQL", "Vue.js"],
      badge: "Automação Industrial"
    },
    {
      id: "custom-corporate-apps",
      title: "Sistemas Corporativos Sob Demanda",
      company: "Amaro Pedro da Silva Junior Informatica ME – Caçapava/SP",
      description: "Atuação no desenvolvimento ponta a ponta de soluções personalizadas e sistemas corporativos sob demanda para empresas parceiras.",
      techs: ["Node.js", "React", "React Native", "JavaScript", "TypeScript"],
      badge: "Soluções PJ / Autônomo"
    },
    {
      id: "academic-portals-mvc",
      title: "Portais Acadêmicos & Sistemas Web MVC",
      company: "Centro de Ensino São Lucas LTDA – Caçapava/SP",
      description: "Construção de componentes em sistemas web e portais acadêmicos utilizando arquitetura MVC com a stack técnica da Microsoft (C#, SQL Server, HTML/CSS, Razor).",
      techs: ["C#", "SQL Server", "HTML/CSS", "JavaScript", "Razor", "MVC"],
      badge: "Microsoft Stack & MVC"
    }
  ]
};

export const SKILLS_MATRIX: Skill[] = [
  { name: 'Java & Spring Boot', level: 'Experiência profissional', icon: '☕', experience: 'Java 8/11/17, Spring Boot, Maven, REST e microsserviços' },
  { name: 'Sustentação em produção', level: 'Experiência profissional', icon: '🛠️', experience: 'Triagem de chamados, análise de causa raiz e correção de bugs' },
  { name: 'Front-end & Node.js', level: 'Experiência profissional', icon: '⚛️', experience: 'TypeScript, JavaScript, Vue.js, React, React Native e Node.js' },
  { name: 'Bancos de Dados SQL', level: 'Experiência profissional', icon: '🐘', experience: 'SQL, PostgreSQL, MySQL, SQL Server e PL/SQL' },
  { name: 'Ferramentas & Metodologias', level: 'Experiência profissional', icon: '🔧', experience: 'Git, GitHub, IntelliJ, TFS, Scrum e SOLID' },
  { name: 'C# & Stack Microsoft', level: 'Experiência anterior', icon: '🔷', experience: 'C#, SQL Server, arquitetura MVC e Razor' },
  { name: 'NoSQL & Next.js', level: 'Projetos pessoais', icon: '🧪', experience: 'MongoDB, Firebase e Next.js' }
];

