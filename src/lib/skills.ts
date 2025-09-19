// Minimal, extensible skills dictionary + aliases
export const SKILL_ALIASES: Record<string, string> = {
  js: 'JavaScript',
  'node.js': 'Node.js',
  nodejs: 'Node.js',
  ts: 'TypeScript',
  'reactjs': 'React',
  'react.js': 'React',
  'nextjs': 'Next.js',
  'tailwindcss': 'Tailwind CSS',
  'mongo': 'MongoDB',
  'postgres': 'PostgreSQL',
  'py': 'Python',
};

export const SKILLS = new Set<string>([
  // Languages
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C', 'C++', 'C#', 'Go', 'Rust', 'Kotlin', 'Swift', 'PHP', 'Ruby', 'SQL',
  // Frontend
  'React', 'Next.js', 'Vue', 'Nuxt', 'Angular', 'Tailwind CSS', 'Redux', 'Zustand', 'Vite',
  // Backend
  'Node.js', 'Express', 'FastAPI', 'Django', 'Flask', 'Spring Boot',
  // Databases
  'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite',
  // Cloud/DevOps
  'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'CI/CD', 'Git',
  // Data/ML
  'Pandas', 'NumPy', 'TensorFlow', 'PyTorch', 'scikit-learn',
  // Testing
  'Jest', 'Playwright', 'Cypress',
]);
