/**
 * Centralized project registry.
 *
 * To add a new project:
 * 1. Add screenshots under `public/images/projects/<your-slug>/`.
 * 2. Append a new ProjectItem object to the `projects` array below.
 *    Both the homepage grid and `/projects/<your-slug>` detail route update automatically.
 */

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  placeholderLabel: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  category: string;
  featured?: boolean;
  shortDescription: string;
  technologies: string[];
  /** Optional hint displayed when technologies have not been filled in yet */
  technologiesPlaceholder?: string;
  liveUrl?: string;
  githubUrl?: string;
  thumbnail: {
    src: string;
    alt: string;
    placeholderLabel: string;
  };
  overview: string;
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  architectureOverview: string;
  challengesAndLearnings: string[];
  screenshots: ProjectScreenshot[];
  /** Marks entries whose details are intentionally left as editable placeholders */
  isEditableTemplate?: boolean;
}

export const projects: ProjectItem[] = [
  {
    slug: 'token-management',
    name: 'Token Management System',
    category: 'Web Application',
    featured: true,
    shortDescription:
      'A token and queue management application designed to simplify queue handling and provide an organized experience for users and administrators.',
    technologies: ['Web Application', 'Queue Workflow', 'Netlify'],
    liveUrl: 'https://token-manage.netlify.app/',
    githubUrl: 'https://github.com/u2403261-talha/Token-management',
    thumbnail: {
      src: '/images/projects/token-management-cover.png',
      alt: 'Token Management System cover interface',
      placeholderLabel: 'Token Management System — Cover Screenshot',
    },
    overview:
      'Token Management System is a web application built to streamline queue handling and token distribution. It provides a structured interface for issuing tokens, monitoring active queues, and keeping both visitors and administrators organized.',
    problemStatement:
      'Managing queues manually or across disconnected lists often leads to confusion, delays, and poor visibility for both people waiting in line and the staff coordinating them.',
    solution:
      'A focused token and queue management workflow that centralizes token generation, queue status tracking, and administrative queue progression inside a clean, accessible web interface.',
    keyFeatures: [
      'Organized token issuance and queue tracking workflow.',
      'Dedicated experience for end users and administrators.',
      'Responsive web layout deployed for quick access via Netlify.',
    ],
    architectureOverview:
      'Structured as a web application separating user-facing token views from administrative queue controls.',
    challengesAndLearnings: [
      'Designing an uncluttered queue interface that remains clear under rapid status updates.',
      'Structuring predictable state transitions between waiting, active, and completed tokens.',
      'Deploying and maintaining a live demo with clean build workflows.',
    ],
    screenshots: [
      {
        src: '/images/projects/token-management-screen-1.png',
        alt: 'Token Management System queue dashboard view',
        caption: 'Queue overview and active token display.',
        placeholderLabel: 'Screenshot 01 — Queue Overview',
      },
      {
        src: '/images/projects/token-management-screen-2.png',
        alt: 'Token Management System admin controls view',
        caption: 'Administrator queue controls view.',
        placeholderLabel: 'Screenshot 02 — Admin Controls',
      },
    ],
  },
  {
    slug: 'carepoint',
    name: 'CarePoint Clinic Management',
    category: 'Full-Stack Application',
    featured: true,
    shortDescription:
      'A clinic management application with separate patient, doctor and administrator workflows, appointment management, prescriptions and role-based access control.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Express.js',
      'Drizzle ORM',
      'PostgreSQL',
      'Firebase Authentication',
    ],
    liveUrl: 'https://doctorly.netlify.app/',
    githubUrl: 'https://github.com/u2403261-talha/carepoint-clinic-management',
    thumbnail: {
      src: '/images/projects/carepoint-cover.png',
      alt: 'CarePoint Clinic Management application interface',
      placeholderLabel: 'CarePoint Clinic Management — Cover Screenshot',
    },
    overview:
      'CarePoint Clinic Management is a full-stack web application designed to coordinate daily clinic operations across three distinct user roles: patients, doctors, and administrators. It brings appointment scheduling, prescription management, and access control into a unified system.',
    problemStatement:
      'Clinics coordinate sensitive workflows across patients booking visits, doctors managing consultations and prescriptions, and administrators overseeing schedules. Handling these responsibilities without clear role separation increases friction and risk of unauthorized access.',
    solution:
      'A full-stack application with role-based access control powered by Firebase Authentication, an Express.js API layer, and a PostgreSQL database managed with Drizzle ORM—providing tailored workflows for patients, doctors, and administrators.',
    keyFeatures: [
      'Separate workflows for patients, doctors, and clinic administrators.',
      'End-to-end appointment management across roles.',
      'Digital prescription creation and access.',
      'Role-based access control backed by Firebase Authentication.',
      'Type-safe relational data layer using Drizzle ORM and PostgreSQL.',
    ],
    architectureOverview:
      'The frontend is built with React, TypeScript, and Vite, communicating with an Express.js REST API backend. Identity and session verification use Firebase Authentication, while structured clinic records (users, roles, appointments, and prescriptions) are persisted in PostgreSQL through Drizzle ORM.',
    challengesAndLearnings: [
      'Enforcing role-based access control consistently across both client routes and Express.js API endpoints.',
      'Modeling relational schemas for patients, doctors, appointments, and prescriptions using Drizzle ORM and PostgreSQL.',
      'Maintaining clean TypeScript contracts between frontend views and backend handlers.',
    ],
    screenshots: [
      {
        src: '/images/projects/carepoint-screen-1.png',
        alt: 'CarePoint patient appointment workflow view',
        caption: 'Patient portal and appointment booking view.',
        placeholderLabel: 'Screenshot 01 — Patient Workflow',
      },
      {
        src: '/images/projects/carepoint-screen-2.png',
        alt: 'CarePoint doctor consultation and prescription workflow view',
        caption: 'Doctor schedule and prescriptions interface.',
        placeholderLabel: 'Screenshot 02 — Doctor & Prescriptions',
      },
      {
        src: '/images/projects/carepoint-screen-3.png',
        alt: 'CarePoint administrator management view',
        caption: 'Administrator overview and role management.',
        placeholderLabel: 'Screenshot 03 — Admin Console',
      },
    ],
  },
  {
    slug: 'aceskashmir',
    name: 'AcesKashmir',
    category: 'Business Website Concept',
    featured: false,
    shortDescription:
      'A self-initiated construction-business website concept designed as a client proposal to showcase residential and commercial construction services, visual project galleries, and direct inquiry pathways.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Motion', 'Lucide React', 'Netlify'],
    liveUrl: 'https://aceskashmir.netlify.app/',
    thumbnail: {
      src: '/images/projects/aceskashmir-cover.png',
      alt: 'AcesKashmir website cover view',
      placeholderLabel: 'AcesKashmir — Cover Screenshot',
    },
    overview:
      'AcesKashmir is a self-initiated construction-business website concept developed independently as a proposal to pitch a modern web presence to a construction firm in Kashmir. Built as a single-page responsive website, it demonstrates how a local construction and engineering business can present its company profile, organize its service offerings, display visual examples of completed and in-progress work, and give prospective customers straightforward ways to get in touch.',
    problemStatement:
      'Many local construction businesses rely primarily on offline referrals, word of mouth, and direct phone conversations. Without a structured web presence, prospective customers often lack a centralized place to review available construction and engineering services, browse visual examples of previous work, confirm office location details, or initiate an inquiry online.',
    solution:
      'This concept addresses that gap with a clean, business-oriented single-page layout tailored for the construction industry. Visitors can immediately see core services and contact options above the fold, move smoothly through company background, service categories, and a visual project showcase, and reach out via direct call, WhatsApp, email, an embedded location map, or a structured quote-request form.',
    keyFeatures: [
      'Fixed responsive navigation bar with scroll-aware styling, section anchor links, phone number display, a Contact Us CTA, and an animated mobile menu drawer.',
      'Hero landing section introducing the construction and engineering service scope with immediate Call Now (tel:) and WhatsApp (wa.me) actions.',
      'Company introduction section combining layered construction photography with core service highlights and a direct link to the services overview.',
      'Six-card construction services showcase covering residential projects, commercial projects, civil work, architectural design, interior and exterior work, and project management.',
      'Visual featured projects gallery in a responsive two-column grid displaying residential and interior work with hover-revealed project titles, categories, and subtle zoom transitions.',
      'Testimonials showcase section and a dedicated value-highlights band structured for building visitor confidence.',
      'Two-column contact section pairing a static quote-request form UI with direct phone, WhatsApp, email, office address details, social link, and a lazy-loaded Google Maps embed.',
    ],
    architectureOverview:
      'Implemented as a purely static frontend single-page application built with React and bundled with Vite, deployed on Netlify with no backend server, database, or custom API. Styling is handled with Tailwind CSS v4 using custom navy, charcoal, steel, and amber brand tokens alongside Google Fonts (Outfit and Inter), while Lucide React provides UI icons and Motion drives scroll-triggered reveal animations. The page is organized into modular section components (Navbar, Hero, About, Services, Highlights, Projects Gallery, Testimonials, Contact, and Footer) navigated via single-page hash anchors rather than a multi-page router. Service lists, project gallery items, and review entries are managed through static JavaScript data arrays paired with local image assets in the public directory, and external interactions rely on standard browser links (tel:, mailto:, wa.me) and a lazy-loaded Google Maps iframe; the quote form is currently a static frontend interface ready to be wired to a backend or form service if adopted.',
    challengesAndLearnings: [
      'Designing a trustworthy, business-focused visual hierarchy suitable for a construction company by balancing high-contrast navy sections, warm accent calls to action, and readable typography.',
      'Structuring multi-section business information—company introduction, six service areas, highlights, gallery, testimonials, and contact details—into a cohesive single-page flow without overwhelming visitors.',
      'Presenting construction and architectural photography cleanly across screen sizes using fixed aspect-ratio containers, layered About imagery, and hover-reveal overlays in the project gallery.',
      'Building a consistent responsive layout from mobile through desktop, including an animated mobile navigation drawer and adaptive multi-column grids for services, projects, and contact details.',
      'Designing clear, low-friction contact pathways by surfacing call and WhatsApp actions in the hero and header while organizing detailed address, map, and quote-request inputs in the contact section.',
    ],
    screenshots: [
      {
        src: '/images/projects/aceskashmir-screen-1.png',
        alt: 'AcesKashmir primary homepage view',
        caption: 'Primary view of AcesKashmir.',
        placeholderLabel: 'Screenshot 01 — Primary View',
      },
      {
        src: '/images/projects/aceskashmir-screen-2.png',
        alt: 'AcesKashmir secondary view',
        caption: 'Secondary view of AcesKashmir.',
        placeholderLabel: 'Screenshot 02 — Secondary View',
      },
    ],
  },
];

export function getOrderedProjects(): ProjectItem[] {
  return [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

export function getFeaturedProjects(): ProjectItem[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
