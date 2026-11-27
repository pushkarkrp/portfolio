// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Pushkar Pandey',
  title: 'Senior Software Engineer',
  company: 'Walmart Global Tech',
  location: 'San Francisco, CA',
  // GUESS: tagline written from the resume, not supplied by Pushkar.
  tagline:
    'I build distributed systems that move hundreds of millions of events a day, and the AI tooling that keeps them easy to run.',
  roles: ['distributed systems', 'data pipelines', 'agentic AI tools', 'full-stack apps'],
  email: 'pushkarpandey2196@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pushkarkrp',
  github: 'https://github.com/pushkarkrp',
}

// GUESS: "about" copy inferred from the resume.
export const about = [
  `I'm a backend-leaning software engineer with about seven years of experience across Walmart, Amazon, Tekion and Dell EMC. Most of my work sits where scale meets reliability: workflow engines, event pipelines and the microservices around them.`,
  `At Walmart Global Tech I work on the Catalog Orchestration platform, a DAG-based workflow engine handling 650M+ events a day, and on audit storage that retains petabytes of data at 100k peak TPS. Lately I've been building agentic assistants with MCP and RAG that take routine support triage off engineers' plates.`,
  `I'm just as happy in React and TypeScript as in Java and Spring, and I like owning features end to end, from design doc to production dashboards.`,
]

export const quickFacts = [
  { k: 'location', v: 'San Francisco, CA' },
  { k: 'current', v: 'Senior SWE @ Walmart Global Tech' },
  { k: 'experience', v: '7+ years' },
  { k: 'education', v: 'MS CSE, University at Buffalo' },
  { k: 'focus', v: 'Distributed systems · Agentic AI' },
]

export const stats = [
  { value: '650M+', label: 'daily events orchestrated' },
  { value: '1.67 PB', label: 'audit data retained' },
  { value: '$100K/day', label: 'saved via payment migration' },
  { value: '40+ hrs/wk', label: 'triage saved by AI assistant' },
]

export type Role = { title: string; period: string; bullets: string[] }
export type Job = {
  company: string
  location: string
  tag?: string
  roles: Role[]
  tech: string[]
}

export const experience: Job[] = [
  {
    company: 'Walmart Global Tech',
    location: 'Sunnyvale, CA',
    roles: [
      {
        title: 'Senior Software Engineer',
        period: 'Dec 2025 – Present',
        bullets: [
          'Develops core components of the Catalog Orchestration platform, a distributed DAG-based workflow engine processing 650M+ daily events at sub-second latency and <0.1% failure rate across 500+ active configurations.',
          'Engineered a high-throughput audit storage pipeline at 1.67 PB retention scale, maintaining 99.9% write availability across 1B+ daily events with 100k peak TPS.',
          "Built an MCP-based agentic assistant using RAG over a knowledge base and a vector DB of Slack history to auto-answer catalog support queries and surface error codes, cutting 40+ engineering hours/week of triage.",
        ],
      },
      {
        title: 'Software Engineer III',
        period: 'Feb 2023 – Dec 2025',
        bullets: [
          'Saved $100K/day by leading the migration of premium payment logic to a new platform, earning an Excellence Award for end-to-end ownership.',
          'Modernized Workforce Management reporting with React + TypeScript dashboards and Cypress regression tests.',
          'Developed 8+ microservices, REST APIs and analytics dashboards with Java, Spring and Hibernate.',
          'Kept production reliable with JUnit/Mockito tests, Splunk logging and Prometheus/Grafana metrics.',
        ],
      },
    ],
    tech: ['Java', 'Spring', 'Kafka', 'React', 'TypeScript', 'MCP', 'RAG', 'Vector DB', 'Grafana'],
  },
  {
    company: 'Amazon',
    location: 'Seattle, WA',
    roles: [
      {
        title: 'Software Development Engineer Intern',
        period: 'May 2022 – Aug 2022',
        bullets: [
          'Built a fault-tolerant AWS service (Lambda, DynamoDB) processing 250k+ events/day at 99.95% uptime for 25,000+ enterprise customers.',
          'Automated operational workflows in Python, reducing backlog by 15% and saving 10+ engineering hours/week, with 90% unit test coverage.',
        ],
      },
    ],
    tech: ['AWS Lambda', 'DynamoDB', 'Python'],
  },
  {
    company: 'Tekion Corp',
    location: 'Bangalore, India',
    tag: 'Automotive Retail SaaS',
    roles: [
      {
        title: 'Software Engineer II',
        period: 'Jul 2019 – Jul 2021',
        bullets: [
          'Architected a scalable REST API layer for partner integrations with GM and Nissan, deploying containerized Spring Boot services on AWS EC2.',
          'Built Kafka-driven microservices and a data migration that improved processing speed 400% via parallel batch computing.',
          'Developed multi-channel notification services (email, SMS, push).',
        ],
      },
    ],
    tech: ['Spring Boot', 'Kafka', 'Docker', 'AWS EC2'],
  },
  {
    company: 'Dell EMC',
    location: 'Bangalore, India',
    roles: [
      {
        title: 'Software Engineer I',
        period: 'Aug 2018 – Jun 2019',
        bullets: [
          'Developed Java/Spring REST APIs for the VPLEX storage virtualization management server, plus Python automation suites for CI regression testing.',
        ],
      },
    ],
    tech: ['Java', 'Spring', 'Python'],
  },
]

export type Highlight = { title: string; org: string; metric: string; blurb: string; tags: string[] }

export const highlights: Highlight[] = [
  {
    title: 'Catalog Orchestration Engine',
    org: 'Walmart',
    metric: '650M+ events/day',
    blurb: 'Distributed DAG workflow engine with sub-second latency and <0.1% failure rate across 500+ live configurations.',
    tags: ['Java', 'Distributed Systems', 'Kafka'],
  },
  {
    title: 'Petabyte-scale Audit Pipeline',
    org: 'Walmart',
    metric: '100k peak TPS',
    blurb: 'Compliance-grade audit storage at 1.67 PB retention with 99.9% write availability over 1B+ daily events.',
    tags: ['Data Pipelines', 'Storage', 'Reliability'],
  },
  {
    title: 'Agentic Support Assistant',
    org: 'Walmart',
    metric: '40+ hrs/week saved',
    blurb: 'MCP-based assistant with RAG over docs and a vector DB of Slack history that auto-answers catalog support questions.',
    tags: ['MCP', 'RAG', 'LLMs'],
  },
  {
    title: 'Premium Payment Migration',
    org: 'Walmart · Excellence Award',
    metric: '$100K/day saved',
    blurb: 'Led the migration of premium payment logic to a new platform, from design through production rollout.',
    tags: ['Java', 'Spring', 'Ownership'],
  },
  {
    title: 'Fault-tolerant Serverless Service',
    org: 'Amazon',
    metric: '99.95% uptime',
    blurb: 'AWS Lambda + DynamoDB service handling 250k+ events/day for 25,000+ enterprise customers.',
    tags: ['AWS', 'Serverless', 'Python'],
  },
  {
    title: 'Partner Integration Layer',
    org: 'Tekion',
    metric: '400% faster migration',
    blurb: 'Kafka-driven REST integration layer for GM and Nissan, plus a parallel batch data migration.',
    tags: ['Kafka', 'Spring Boot', 'Docker'],
  },
]

export const skills: Record<string, string[]> = {
  languages: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL'],
  frameworks: ['Spring Boot', 'Spring', 'Hibernate', 'React'],
  apisAndCloud: ['REST', 'gRPC', 'Microservices', 'AWS (EC2, Lambda, S3)', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD'],
  dataAndMessaging: ['Apache Kafka', 'PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'Redis', 'Elasticsearch'],
  observability: ['Splunk', 'Prometheus', 'Grafana'],
  testing: ['JUnit', 'Mockito', 'Cypress', 'TDD'],
  ai: ['LLM integration', 'Agentic AI workflows', 'MCP', 'RAG', 'Vector databases', 'AI-assisted development'],
  practices: ['Agile/Scrum', 'Code Review', 'Git'],
}

export const education = [
  {
    school: 'University at Buffalo, SUNY',
    degree: 'Master of Science, Computer Science and Engineering',
    period: 'Aug 2021 – Dec 2022',
    location: 'Buffalo, NY',
  },
  {
    school: 'PES University',
    degree: 'Bachelor of Engineering, Computer Science',
    period: 'Aug 2014 – Jul 2018',
    location: 'Bangalore, India',
  },
]
