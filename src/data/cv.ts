// All CV content lives here so it can be edited without touching components.

export type Role = {
  title: string
  company: string
  period: string
  /** Optional client/project groups (e.g. EPAM engagements) */
  groups?: { name: string; description: string; stack: string[]; points: string[] }[]
  points?: string[]
  stack?: string[]
}

export const profile = {
  name: 'Arayik Hambardzumyan',
  title: 'Senior AI Software Engineer',
  location: 'Yerevan, Armenia',
  email: 'ahambardzumyan19@gmail.com',
  phone: '+374 77 01 26 12',
  linkedin: 'https://www.linkedin.com/in/arayik-hambardzumyan/',
  github: 'https://github.com/Arayik19',
  tagline:
    'I build scalable enterprise apps, B2B SaaS platforms and AI-powered workflows with React, Angular, TypeScript and Node.js.',
}

export const stats = [
  { value: '6+', label: 'years building production software' },
  { value: '100+', label: 'technical interviews conducted' },
  { value: '50%+', label: 'faster booking handling with an AI assistant' },
  { value: '200%+', label: 'faster development with AI workflows' },
]

export const summary = [
  'Senior Software Engineer with 6+ years of experience designing and developing scalable enterprise applications and B2B SaaS platforms using React, Angular, TypeScript, and Node.js. Experienced in frontend architecture, micro-frontend systems, server-side rendering (SSR), REST API development, and full-stack application development.',
  'Most recently led development at MICE DESK, building AI-powered workflows and LLM-integrated applications using OpenAI and Anthropic APIs. Experienced in delivering enterprise solutions for Schneider Electric and S&P Global, with a strong focus on performance, maintainability, and engineering productivity.',
]

export const experience: Role[] = [
  {
    title: 'Senior Software Engineer',
    company: 'MICE DESK',
    period: 'March 2025 – November 2026',
    stack: ['TypeScript', 'Turborepo', 'Micro-frontends', 'OpenAI API', 'Anthropic API'],
    points: [
      'Led front-end architecture and development of a B2B platform that hotel sales and events teams use to manage booking requests from first inquiry to signed contract.',
      'Established type-safe contracts between client and server, keeping a large, form-heavy product reliable as workflows and APIs evolve.',
      'Architected and implemented a scalable micro-frontend monorepo using TypeScript and Turborepo, enabling parallel development of multiple products while maintaining shared tooling and architectural consistency.',
      'Designed and developed an end-to-end AI assistant, integrating LLM APIs, backend services, and streaming chat interfaces to automate hotel booking workflows and reduce request handling time by 50%+.',
      'Created AI-assisted development workflows that automate routine engineering tasks such as ticket creation, code scaffolding and reviews, improving development speed by 200%+.',
    ],
  },
  {
    title: 'Senior Software Engineer',
    company: 'EPAM Systems',
    period: 'August 2022 – February 2025',
    groups: [
      {
        name: 'Schneider Electric',
        description: 'B2B digital marketplace',
        stack: ['Angular', 'NgRx', 'RxJS', 'TypeScript', 'SCSS'],
        points: [
          'Developed complex multi-step checkout and payment workflows for an enterprise B2B marketplace using Angular, TypeScript, NgRx, and RxJS.',
          'Developed admin tools for managing users, products and orders, used by internal operators.',
          'Implemented real-time dashboards and product browsing using NgRx in a modular architecture.',
          'Developed and maintained unit tests for React and Angular applications using Jest, ensuring component reliability and reducing regression risks.',
          'Wrote and maintained automated tests for application features and business logic.',
        ],
      },
      {
        name: 'S&P Global',
        description: 'Enterprise analytics platform',
        stack: ['Node.js', 'Express.js', 'React', 'Redux', 'Highcharts', 'TypeScript', 'SCSS'],
        points: [
          'Designed and developed React-based micro-frontends for enterprise file management and business analytics, integrating Redux state management and reusable UI components.',
          'Developed and maintained REST APIs using Node.js and Express.js, implementing backend business logic and authentication mechanisms.',
          'Created dynamic dashboards with Highcharts and internal charting libraries, used by analysts worldwide.',
          'Improved and extended modules across microservices by updating technology versions, modernizing architecture, and introducing improvements to application performance and build times.',
        ],
      },
      {
        name: 'Technical interviewer',
        description: 'EPAM hiring',
        stack: [],
        points: ['Conducted 100+ technical interviews for mid-level and senior software engineer positions at EPAM.'],
      },
    ],
  },
  {
    title: 'Software Engineer',
    company: 'FastBank CJSC',
    period: 'August 2020 – August 2022',
    stack: ['Node.js', 'Express.js', 'UI component library'],
    points: [
      'Developed complex forms, tables and dashboards for banking operations.',
      'Created a reusable UI component library adopted across 4 internal applications.',
      'Developed a tablet application used by banking branch jewelers to process items and generate digital labels, replacing manual data entry and reducing processing time by 50%.',
      "Built and maintained Node.js / Express REST APIs powering the bank's internal admin panel.",
      'Implemented unit tests for reusable UI components and application logic, improving code reliability and maintainability.',
    ],
  },
]

export const education = {
  degree: 'Bachelor of Electrical Engineering',
  school: 'National Polytechnic University of Armenia',
  period: 'September 2016 – June 2020',
  note: 'Final CGPA: 96/100',
}

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Frontend',
    items: ['JavaScript', 'TypeScript', 'React', 'Angular', 'Next.js', 'TanStack', 'Redux', 'NgRx', 'RxJS', 'React Native', 'Fluent UI', 'Tailwind CSS', 'Zod'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'MongoDB', 'Mongoose', 'PostgreSQL', 'MySQL'],
  },
  {
    group: 'AI / LLM',
    items: ['OpenAI API', 'Anthropic API', 'RAG', 'LLM Integration', 'AI Agents', 'Agentic Workflows', 'MCP', 'Tool Calling', 'Prompt Engineering'],
  },
  {
    group: 'Testing & DevOps',
    items: ['Jest', 'Vitest', 'Jasmine', 'Git', 'CI/CD', 'Docker', 'Vite', 'Turborepo', 'AWS', 'Azure'],
  },
  {
    group: 'Architecture',
    items: ['Micro-Frontend Architecture', 'Monorepo', 'Microservices', 'SSR'],
  },
]

export const languages = [
  { name: 'Armenian', level: 'Native' },
  { name: 'English', level: 'C2, professional' },
  { name: 'Russian', level: 'C1, advanced' },
]
