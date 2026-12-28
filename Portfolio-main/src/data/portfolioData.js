export const skills = [
  { name: 'HTML', category: 'Frontend', mark: '</>' },
  { name: 'Tailwind CSS', category: 'Frontend', mark: 'TW' },
  { name: 'JavaScript', category: 'Frontend', mark: 'JS' },
  { name: 'TypeScript', category: 'Frontend', mark: 'TS' },
  { name: 'React', category: 'Frontend', mark: 'R' },
  { name: 'Python', category: 'Backend', mark: 'Py' },
  { name: 'Django', category: 'Backend', mark: 'D' },
  { name: 'PostgreSQL', category: 'Database', mark: 'PG' },
  { name: 'MySQL', category: 'Database', mark: 'SQL' },
  { name: 'Git & GitHub', category: 'Version control', mark: 'GH' },
  { name: 'Docker', category: 'DevOps', mark: 'DK' },
  { name: 'CI/CD', category: 'DevOps', mark: 'CI' },
]

export const projects = [
  {
    title: 'Family Journal',
    description:
      'A database-backed family journal application built as a junior developer. It uses a React and Tailwind CSS interface with Python and PostgreSQL for the application and data layers.',
    image: '/work-database.svg',
    imageAlt: 'Illustration for the Family Journal database-backed application',
    technologies: ['React', 'Tailwind CSS', 'HTML', 'Python', 'PostgreSQL'],
    number: '01',
  },
  {
    title: 'Local Service Expert',
    description:
      'A local service discovery platform that helps customers find and compare verified service professionals in Gournadi. I developed the concept and personally verify providers and collect their service information.',
    image: '/local-service-expert.png',
    imageAlt: 'Hero section of the Local Service Expert web application',
    technologies: ['React', 'Tailwind CSS', 'HTML', 'JavaScript'],
    number: '02',
    projectUrl: 'https://localserviceexpart.vercel.app',
  },
]
