export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    items: ['Python', 'C', 'Java', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['HTML', 'CSS', 'React', 'TypeScript'],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    items: ['Data Structures', 'Operating Systems', 'Computer Networks'],
  },
  {
    id: 'tools-platforms',
    title: 'Tools and Platforms',
    items: ['Git', 'GitHub', 'Vercel', 'Netlify'],
  },
];
