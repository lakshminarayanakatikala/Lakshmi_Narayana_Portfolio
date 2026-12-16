export type VisualKind = 'zestbot' | 'mft' | 'freshbasket';

export interface ProjectDecision {
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  kicker: string;
  /** One-line pitch shown on cards. */
  pitch: string;
  role: string;
  context: 'Professional' | 'Personal';
  period?: string;
  tech: string[];
  /** Problem → What I built → Key features → Tech decisions → Result */
  problem: string;
  solution: string;
  features: string[];
  decisions: ProjectDecision[];
  result: string;
  /** TODO(you): add real numbers here when you have them (users, riders, requests/sec, deploy time…). Shown nowhere until you fill `metrics`. */
  metrics: { label: string; value: string }[];
  links: { github?: string; live?: string };
  /** Drop a real screenshot into public/ (e.g. '/images/zestbot.png'). When set, it replaces the coded mockup. */
  image?: string;
  imageAlt?: string;
  visual: VisualKind;
}

export const projects: Project[] = [
  {
    slug: 'zestbot-delivery-partner',
    title: 'ZestBot Delivery Partner',
    kicker: 'Delivery-partner platform · Backend',
    pitch: 'The backend that onboards riders, books their slots and works out what they earn.',
    role: 'Backend developer at Dhatvi Business Solutions',
    context: 'Professional',
    period: 'Oct 2025 – Oct 2026',
    tech: ['Node.js', 'Express.js', 'Prisma', 'PostgreSQL', 'React Native', 'Docker'],
    problem:
      'A delivery-partner app serves two very different kinds of rider, independent riders and in-house employees, on two payment cycles (weekly and monthly). Sign-in, onboarding, working hours and pay all have to line up, and pay itself has many moving parts.',
    solution:
      'I built the Node.js and Express REST API behind the React Native app: OTP/SMS sign-in, the full rider onboarding journey, slot management, and an earnings engine that turns rider activity into payouts.',
    features: [
      'OTP/SMS authentication',
      'Onboarding: registration, profile creation, account activation',
      'Slot APIs: riders view, select and update working hours',
      'Earnings engine with 7 payout components',
      'Weekly and monthly payment cycles',
      'Containerized with Docker',
    ],
    decisions: [
      {
        title: 'MVC with clear seams',
        body: 'Routes, controllers and data models live apart, so features stay easy to maintain and reuse instead of tangling together.',
      },
      {
        title: 'Prisma + PostgreSQL',
        body: 'Onboarding, slots and earnings are naturally relational, so I modelled them as typed relational schemas with Prisma on PostgreSQL.',
      },
      {
        title: 'One engine, seven components',
        body: 'Base pay, surge pricing, weather incentives, tips, joining bonuses, referral rewards and performance incentives all feed one earnings engine.',
      },
      {
        title: 'Docker for parity',
        body: 'Services run in containers so development and deployment environments behave the same.',
      },
    ],
    result:
      'One backend that carries a rider from the first OTP to a calculated payout, for both rider types and both payment cycles.',
    metrics: [
      // TODO(you): add real numbers, e.g. { label: 'Active riders', value: '...' }
    ],
    links: {
      // TODO(you): github: 'https://github.com/...', (company code may be private; leave empty then)
    },
    image: undefined,
    visual: 'zestbot',
  },
  {
    slug: 'mft-onboarding-system',
    title: 'MFT Onboarding System',
    kicker: 'Field/vendor onboarding · Backend',
    pitch: 'A role-aware Spring Boot platform that moves a vendor from first form to final approval.',
    role: 'Contributing backend developer at Dhatvi Business Solutions',
    context: 'Professional',
    period: 'Oct 2025 – Oct 2026',
    tech: [
      'Java 17',
      'Spring Boot',
      'Spring Data JPA',
      'PostgreSQL',
      'Spring Security',
      'Docker',
      'Azure',
    ],
    problem:
      'Onboarding vendors takes many hands: people who submit, teams who verify, managers who approve, admins and reporters who need visibility. Without a clear workflow and strict permissions, records stall or get touched by the wrong person.',
    solution:
      'I contributed to a Spring Boot REST platform that models the whole journey explicitly (form submission, BPO verification, correction requests, manager approval or rejection, resubmission, closure) and enforces who can do what with Spring Security and JWT. It also covers attendance and reporting APIs.',
    features: [
      'Six roles: Executive, Team Lead, BPO, Manager, Admin, Reporter',
      'Verification, correction, approval and resubmission workflow',
      'Attendance APIs and reporting',
      'OTP-based forgot/reset password',
      'Swagger/OpenAPI documentation',
      'CI/CD from GitHub Actions to Azure App Service',
    ],
    decisions: [
      {
        title: 'Layered architecture',
        body: 'Controllers, DTOs, services, repositories and entities each have one job, which keeps business rules out of the web layer.',
      },
      {
        title: 'RBAC at the framework level',
        body: 'Spring Security with JWT and custom authorization enforces role permissions in one place rather than scattering checks.',
      },
      {
        title: 'Security you can trust',
        body: 'A custom UserDetailsService, security filters and BCrypt password hashing, plus global exception handling and CORS configuration.',
      },
      {
        title: 'Documented and shippable',
        body: 'Swagger/OpenAPI documents every endpoint; Docker and GitHub Actions take the app to Azure App Service.',
      },
    ],
    result:
      'Each role works inside its own permissions, every application has a defined path to closure, and a commit can reach Azure through an automated pipeline.',
    metrics: [
      // TODO(you): add real numbers, e.g. { label: 'Roles supported', value: '6' } (already true) or usage numbers
    ],
    links: {},
    image: undefined,
    visual: 'mft',
  },
  {
    slug: 'freshbasket',
    title: 'FreshBasket',
    kicker: 'Full-stack MERN e-commerce · Personal project',
    pitch: 'A grocery store with two sides: a smooth path to checkout and a dashboard for sellers.',
    role: 'Personal project: design and full-stack development',
    context: 'Personal',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Stripe', 'Cloudinary'],
    problem:
      'Online grocery needs both sides to work: shoppers want a quick, clear route from browsing to a placed order, and sellers need to keep their catalogue and stock under control.',
    solution:
      'I built FreshBasket end to end as a MERN app with two role-based workflows, Customer and Seller, each with its own screens and permissions.',
    features: [
      'Customer: product browsing, category filters, cart, multiple delivery addresses, order placement',
      'Two payment options: Cash on Delivery and Stripe',
      'Seller dashboard: product management, stock updates, order tracking',
      'Cloudinary image uploads and email notifications',
    ],
    decisions: [
      {
        title: 'Two roles, one codebase',
        body: 'Customers and sellers share one API but see different workflows, gated by JWT authentication.',
      },
      {
        title: 'Stripe or cash',
        body: 'Shoppers can pay online with Stripe or choose Cash on Delivery, so checkout fits how people actually buy groceries.',
      },
      {
        title: 'Safe by default',
        body: 'Passwords are hashed, CORS is configured, and product images go to Cloudinary instead of the server.',
      },
    ],
    result:
      'A complete shop I built and own, covering browsing to payment on one side and stock to orders on the other.',
    metrics: [
      // TODO(you): add real numbers if you have them (products seeded, orders tested…)
    ],
    links: {
      // TODO(you): github: 'https://github.com/lakshminarayanakatikala/<repo>',
      // TODO(you): live: 'https://...'
    },
    image: undefined,
    visual: 'freshbasket',
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
