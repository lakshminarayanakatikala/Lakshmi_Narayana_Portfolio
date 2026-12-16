export type Icon3dKind = 'code' | 'layout' | 'server' | 'database' | 'layers' | 'tools' | 'shield' | 'messaging' | 'activity';

export interface SkillGroup {
  id: string;
  title: string;
  blurb: string;
  icon: Icon3dKind;
  items: string[];
  /** Bento layout hint on large screens. */
  size: 'sm' | 'md' | 'lg';
  /** Concepts are practices, not tools, so they are not counted as "technologies". */
  countAsTech: boolean;
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    blurb: 'The foundations I write in every day.',
    icon: 'code',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'HTML5', 'CSS3'],
    size: 'md',
    countAsTech: true,
  },
  {
    id: 'backend',
    title: 'Backend',
    blurb: 'Where I spend most of my time: APIs, auth and business logic.',
    icon: 'server',
    items: ['Node.js', 'Express.js', 'Spring', 'Spring Boot', 'REST APIs', 'JWT', 'MVC'],
    size: 'lg',
    countAsTech: true,
  },
  {
    id: 'frontend',
    title: 'Frontend',
    blurb: 'Responsive interfaces that stay simple to maintain.',
    icon: 'layout',
    items: ['Angular', 'React.js', 'Redux', 'Tailwind CSS', 'Responsive Design'],
    size: 'md',
    countAsTech: true,
  },
  {
    id: 'databases',
    title: 'Databases',
    blurb: 'Relational and document models, picked per use case.',
    icon: 'database',
    items: ['MongoDB', 'PostgreSQL', 'MySQL'],
    size: 'sm',
    countAsTech: true,
  },
  {
    id: 'orm',
    title: 'ORM / Persistence',
    blurb: 'Typed access to data on both stacks.',
    icon: 'layers',
    items: ['Mongoose', 'Prisma', 'Spring Data JPA', 'Hibernate'],
    size: 'sm',
    countAsTech: true,
  },
  {
    id: 'tools',
    title: 'Tools & DevOps',
    blurb: 'From commit to container to cloud.',
    icon: 'tools',
    items: [
      'Git',
      'GitHub',
      'GitHub Actions',
      'Docker',
      'Postman',
      'Swagger/OpenAPI',
      'Azure App Service',
      'Maven',
      'VS Code',
      'IntelliJ IDEA',
    ],
    size: 'lg',
    countAsTech: true,
  },
  {
    id: 'messaging',
    title: 'Messaging & Streaming',
    blurb: 'Decoupling services with queues and event streams.',
    icon: 'messaging',
    items: ['RabbitMQ', 'Kafka'],
    size: 'md',
    countAsTech: true,
  },
  {
    id: 'monitoring',
    title: 'Monitoring',
    blurb: 'Metrics and dashboards so problems show up early.',
    icon: 'activity',
    items: ['Prometheus', 'Grafana'],
    size: 'md',
    countAsTech: true,
  },
  {
    id: 'concepts',
    title: 'Concepts',
    blurb: 'The practices behind code that holds up.',
    icon: 'shield',
    items: [
      'RBAC',
      'API security',
      'Exception handling',
      'Microservices',
      'Agile/Scrum',
    ],
    size: 'lg',
    countAsTech: false,
  },
];

/** Real count derived from the data above. Never hand-typed. */
export const technologyCount = skillGroups
  .filter((g) => g.countAsTech)
  .reduce((n, g) => n + g.items.length, 0);

/** Marquee strip: text-only (official brand logos have their own trademark rules). */
export const marqueeItems: string[] = [
  'Node.js',
  'Express',
  'Spring Boot',
  'React',
  'Angular',
  'TypeScript',
  'Java',
  'PostgreSQL',
  'MongoDB',
  'Prisma',
  'Hibernate',
  'Docker',
  'Kafka',
  'RabbitMQ',
  'Prometheus',
  'Grafana',
  'GitHub Actions',
  'Azure',
  'Stripe',
  'Tailwind CSS',
  'JWT',
  'Swagger',
];