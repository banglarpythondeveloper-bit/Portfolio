export const skills = [
  { name: 'HTML', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'Python', category: 'Backend' },
  { name: 'Django', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'MySQL', category: 'Database' },
  { name: 'Git & GitHub', category: 'Version control' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'CI/CD', category: 'DevOps' },
]

export const projects = [
  {
    title: 'Family Journal',
    description:
      'A database-backed family journal application built as a junior developer. It uses a React and Tailwind CSS interface with Python and PostgreSQL for the application and data layers.',
    image: '/family-journal-thumbnail.svg',
    imageAlt: 'Modern Family Journal website interface concept with Journal, Memories, Family, and Timeline navigation',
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
