export const profile = {
  name: 'Amogh Shrivastav',
  email: 'amoghdev8021@gmail.com',
  github: 'https://github.com/amogh8021',
  linkedin: 'https://www.linkedin.com/in/amogh-shrivastav-45a6b0346/',
  resumeUrl: '/resume/Amogh_resume.pdf',
};

export const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const skillGroups = [
  { name: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'REST APIs'] },
  { name: 'Data & deployment', items: ['PostgreSQL', 'MySQL', 'Flyway', 'Docker Compose', 'GitHub Actions'] },
  { name: 'Frontend & testing', items: ['React', 'TypeScript', 'Tailwind CSS', 'JUnit', 'Mockito'] },
];

type Project = {
  name: string;
  category: string;
  summary: string;
  contribution: string;
  screenshot: { src: string; alt: string };
  stack: string[];
  highlights: { title: string; description: string }[];
  source?: string;
  demo?: string;
};

export const pulse: Project = {
  name: 'Pulse',
  category: 'API monitoring and rate limiting',
  summary: 'A dashboard for checking API availability, tracking response times, and investigating outages.',
  contribution: 'I built the Spring Boot monitoring API, PostgreSQL data model, and React workspace.',
  screenshot: {
    src: '/projects/pulse/dashboard.jpg',
    alt: 'Pulse sample dashboard showing monitor health, a response-time chart, and recent checks.',
  },
  stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'React', 'Docker'],
  highlights: [
    { title: 'Scheduled checks', description: 'Run on demand or on a schedule and record latency and response status.' },
    { title: 'Incident recovery', description: 'Open and resolve incidents after configurable failure and recovery thresholds.' },
    { title: 'Rate limiting', description: 'Protect the API with a fixed-window limiter that returns HTTP 429 and Retry-After.' },
  ],
  source: 'https://github.com/amogh8021/Pulse--API-monitoring-and-rate-limiting',
  demo: 'https://amogh8021.github.io/Pulse--API-monitoring-and-rate-limiting/',
};

export const otherProjects: Project[] = [
  {
    name: 'Bookstore',
    category: 'Full-stack e-commerce',
    summary: 'A React storefront and admin dashboard for browsing books, managing carts and orders, and maintaining the catalog.',
    contribution: 'I built the catalog, cart, order, and admin APIs and connected them to the React interface.',
    screenshot: {
      src: '/projects/bookstore/shop.png',
      alt: 'Bookstore storefront with book listings.',
    },
    stack: ['Java 17', 'Spring Boot', 'React', 'MySQL', 'Docker'],
    highlights: [
      { title: 'Catalog search', description: 'Filter and paginate book results.' },
      { title: 'Customer and admin roles', description: 'Use Spring Security and JWT to protect role-specific workflows.' },
    ],
    source: 'https://github.com/amogh8021/Bookstore',
  },
  {
    name: 'PoshanSetu',
    category: 'College team project · In progress',
    summary: 'A team-built nutrition management platform for Anganwadi workers, administrators, and parents.',
    contribution: 'I contributed to Spring Boot role-based workflows and helped connect the React application to backend and ML services.',
    screenshot: {
      src: '/projects/poshansetu/login.png',
      alt: 'PoshanSetu sign-in screen for its nutrition management platform.',
    },
    stack: ['Java', 'Spring Boot', 'React', 'JWT'],
    highlights: [
      { title: 'Role-based workflows', description: 'Support separate access for administrators, workers, and parents.' },
      { title: 'Service integration', description: 'Connect the application to the team’s machine-learning services.' },
    ],
  },
];
