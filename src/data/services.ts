export type ServiceIconName =
  | 'Layout'
  | 'Layers'
  | 'Server'
  | 'Database'
  | 'ShieldCheck'
  | 'Smartphone';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
}

export const services: ServiceItem[] = [
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    description:
      'Building responsive and interactive interfaces using React, JavaScript and TypeScript.',
    icon: 'Layout',
  },
  {
    id: 'full-stack-web-development',
    title: 'Full-Stack Web Development',
    description:
      'Developing complete web applications with frontend, backend, APIs and databases.',
    icon: 'Layers',
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    description:
      'Implementing server-side logic, REST APIs and application functionality.',
    icon: 'Server',
  },
  {
    id: 'database-integration',
    title: 'Database Integration',
    description:
      'Working with relational and NoSQL databases to manage application data.',
    icon: 'Database',
  },
  {
    id: 'authentication-authorization',
    title: 'Authentication & Authorization',
    description:
      'Implementing authentication systems, user management and role-based access control.',
    icon: 'ShieldCheck',
  },
  {
    id: 'responsive-website-development',
    title: 'Responsive Website Development',
    description:
      'Creating clean websites that work across desktop, tablet and mobile devices.',
    icon: 'Smartphone',
  },
];
