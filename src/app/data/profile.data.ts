import site from './site.json';

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  role: string;
  roles: string[];
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  linkedin: { label: string; href: string };
  github: { label: string; href: string };
  siteUrl: string;
  openToWork: boolean;
  pitch: string;
  summary: string;
  about: string[];
  experienceYears: number;
  /** Path under /public. TODO(you): replace the placeholder PDF with your real resume. */
  resumeHref: string;
  /** TODO(you): drop a photo into public/ (e.g. public/photo.jpg) and set e.g. '/photo.jpg'. Leave undefined to show the monogram avatar. */
  photo?: string;
  photoAlt: string;
  education: { degree: string; school: string; years: string; cgpa: string };
  /** TODO(you): add certifications as strings, e.g. 'Oracle Certified Associate, Java SE 17'. The card hides this list while empty. */
  certifications: string[];
}

export const profile: Profile = {
  name: 'Lakshmi Narayana Katikala',
  shortName: 'Lakshmi Narayana',
  initials: 'LN',
  role: 'Full-Stack Developer',
  roles: ['Full-Stack Developer', 'MERN', 'Spring Boot', 'REST APIs'],
  location: 'Hyderabad, India',
  email: 'lakshminarayanakatikala@gmail.com',
  phone: '+91 63057 55426',
  phoneHref: 'tel:+916305755426',
  linkedin: {
    label: 'linkedin.com/in/lakshminarayana-katikala',
    href: 'https://www.linkedin.com/in/lakshminarayana-katikala',
  },
  github: {
    label: 'github.com/lakshminarayanakatikala',
    href: 'https://github.com/lakshminarayanakatikala',
  },
  siteUrl: site.siteUrl,
  openToWork: true,
  pitch:
    'I build scalable REST APIs and clean web apps with Node.js, Spring Boot, React and Angular, with secure auth, payments and Docker-ready deployments built in.',
  summary:
    'Full-stack developer who builds scalable REST APIs and clean web apps with Node.js, Express, Spring Boot, React and Angular. Strong in JWT authentication, role-based access control, payment integration (Stripe), relational and document database design, and Docker-based deployment.',
  about: [
    "I'm a full-stack developer from Hyderabad who cares most about the parts of a product users never see but always feel: the API that answers cleanly, the login that keeps the right people in, the payment that goes through.",
    'I work across two stacks, MERN and Java with Spring Boot, so I can pick the one that fits the problem instead of the one I happen to know. Over the past year I have shipped backend systems for a delivery-partner platform and a multi-role vendor onboarding platform, and built my own e-commerce app end to end.',
    'I like code that is easy to read next month: layered architecture, documented endpoints, and containers that behave the same on every machine.',
  ],
  experienceYears: 1.1,
  resumeHref: '/Lakshmi-Narayana-Katikala-Resume.pdf',
  photo: '/profile.jpeg', // TODO(you): e.g. '/photo.jpg'
  photoAlt: 'Portrait of Lakshmi Narayana Katikala',
  education: {
    degree: 'B.Sc. Computer Science',
    school: 'Vagdevi Degree College',
    years: '2021 – 2024',
    cgpa: '8.76',
  },
  certifications: [], // TODO(you): add certifications if you have any
};

export interface NavLink {
  id: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
