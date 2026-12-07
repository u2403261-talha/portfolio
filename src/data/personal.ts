/**
 * Centralized personal configuration for Talha Rafiq's portfolio.
 * Update contact details, social URLs, WhatsApp number, profile photo, or resume path here.
 */

/**
 * Configure your WhatsApp number in international format without "+" or spaces
 * (e.g., "919876543210"). While set to the placeholder below, the WhatsApp
 * contact button stays disabled so visitors never hit a broken link.
 */
export const WHATSAPP_NUMBER = '916006625173';

export function isWhatsAppConfigured(number: string = WHATSAPP_NUMBER): boolean {
  const trimmed = number.trim();
  if (!trimmed) return false;
  if (/x/i.test(trimmed)) return false;
  return /^\d{10,15}$/.test(trimmed);
}

export function getWhatsAppUrl(number: string = WHATSAPP_NUMBER): string | null {
  if (!isWhatsAppConfigured(number)) return null;
  return `https://wa.me/${number.trim()}`;
}

export function getGmailComposeUrl(options?: {
  subject?: string;
  body?: string;
}): string {
  const base = `https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`;
  const params: string[] = [];
  if (options?.subject) {
    params.push(`su=${encodeURIComponent(options.subject)}`);
  }
  if (options?.body) {
    params.push(`body=${encodeURIComponent(options.body)}`);
  }
  return params.length > 0 ? `${base}&${params.join('&')}` : base;
}

export interface NavItem {
  id: string;
  label: string;
  emphasis?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'resume', label: 'Resume', emphasis: true },
  { id: 'contact', label: 'Contact' },
];

export const personalInfo = {
  brandMark: 'TALHA',
  name: 'Talha Rafiq',
  role: 'Software Developer | Full-Stack Developer',
  heroKicker: 'COMPUTER SCIENCE STUDENT & DEVELOPER',
  heroHeading: 'Building digital experiences through code.',
  heroSubheading:
    "I'm Talha Rafiq, a software developer focused on building modern web applications, solving practical problems and turning ideas into functional products.",
  locationShort: 'Srinagar, India',
  locationFull: 'Srinagar, India | Currently studying in Kochi, India',
  availability: 'Open to internship opportunities',
  footerTagline: 'Building useful things through code.',
  copyrightYear: 2026,

  /**
   * Drop your portrait at `public/images/profile/talha-profile.jpg`
   * (or update this path) to automatically replace the hero image placeholder.
   */
  profileImage: '/images/profile/talha-profile.jpg',
  profileImageAlt: 'Portrait of Talha Rafiq, Software Developer',

  /**
   * Place your resume PDF at `public/documents/Talha_Rafiq_Resume.pdf`.
   */
  resumePath: '/documents/Talha_Rafiq_Resume.pdf',
  resumeFileName: 'Talha_Rafiq_Resume.pdf',

  email: 'rafiqtalha5@gmail.com',
  socials: {
    github: 'https://github.com/u2403261-talha',
    linkedin: 'https://linkedin.com/in/talha-rafiq5',
  },

  aboutParagraphs: [
    "I'm a Computer Science Engineering student at Rajagiri School of Engineering & Technology with an interest in software development and full-stack engineering.",
    'I enjoy building applications that solve real-world problems, exploring new technologies and understanding how software works beyond the user interface.',
    'My development experience includes working with React, TypeScript, JavaScript, Node.js, databases and REST APIs. Through personal projects, I have gained practical experience with application architecture, authentication, database integration and responsive interface development.',
    "I'm continuously improving my technical skills and looking for opportunities to contribute to real-world software engineering projects.",
  ],

  aboutFacts: [
    { label: 'Degree', value: 'B.Tech Computer Science' },
    { label: 'College', value: 'Rajagiri School of Engineering & Technology' },
    { label: 'Graduation', value: '2028' },
    { label: 'Location', value: 'India' },
    { label: 'Focus', value: 'Full-Stack Development' },
  ],
} as const;
