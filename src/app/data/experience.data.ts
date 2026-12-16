export interface ExperienceProject {
  /** Matches a slug in projects.data.ts. */
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  responsibilities: string[];
  diagram: 'zestbot' | 'mft';
}

export interface Role {
  company: string;
  title: string;
  location: string;
  period: string;
  intro: string;
  projects: ExperienceProject[];
}

export const experience: Role[] = [
  {
    company: 'Dhatvi Business Solutions Pvt Ltd',
    title: 'Software Engineer, Backend Development',
    location: 'Hyderabad',
    period: 'Oct 2025 – Oct 2026',
    intro:
      'My first full-time role: two production backends on two different stacks, from API design to containers and deployment.',
    projects: [
      {
        slug: 'zestbot-delivery-partner',
        name: 'ZestBot Delivery Partner',
        summary: 'Node.js backend for a rider app with two payment cycles.',
        stack: ['Node.js', 'Express.js', 'Prisma', 'PostgreSQL', 'React Native', 'Docker'],
        responsibilities: [
          'Built the REST APIs behind a React Native app for individual riders and in-house employees, supporting weekly and monthly payment cycles.',
          'Structured the backend as MVC, with routes, controllers and data models kept separate for maintainability and reuse.',
          'Implemented OTP/SMS authentication and the full onboarding flow: registration, profile creation, account activation.',
          'Designed the relational schemas for onboarding, slots and earnings with Prisma and PostgreSQL.',
          'Built slot-management APIs so riders can view, select and update their working hours.',
          'Engineered the earnings engine across 7 components: base pay, surge pricing, weather incentives, tips, joining bonuses, referral rewards and performance incentives.',
          'Containerized the services with Docker for consistent dev and deployment environments.',
        ],
        diagram: 'zestbot',
      },
      {
        slug: 'mft-onboarding-system',
        name: 'MFT: Field/Vendor Onboarding Management System',
        summary: 'Multi-role Spring Boot platform for vendor onboarding.',
        stack: [
          'Java 17',
          'Spring Boot',
          'Spring Data JPA',
          'PostgreSQL',
          'Spring Security',
          'Docker',
          'Azure',
        ],
        responsibilities: [
          'Contributed to a multi-role Spring Boot REST platform covering vendor onboarding, verification, correction, approval, attendance and reporting.',
          'Followed a layered architecture: controllers, DTOs, services, repositories and entities.',
          'Implemented RBAC for Executive, Team Lead, BPO, Manager, Admin and Reporter roles with Spring Security, JWT and custom authorization.',
          'Built the onboarding workflow (submission → BPO verification → correction requests → manager approval/rejection → resubmission → closure) and the attendance APIs.',
          'Secured authentication with a custom UserDetailsService, security filters, BCrypt, OTP-based forgot/reset password, global exception handling and CORS.',
          'Documented the APIs with Swagger/OpenAPI, containerized with Docker, and set up CI/CD with GitHub Actions deploying to Azure App Service.',
        ],
        diagram: 'mft',
      },
    ],
  },
];
