export interface SocialLink {
  id: 'github' | 'linkedin' | 'portfolio';
  label: string;
  handle: string;
  href: string;
  bgGradient: string;
  textColor: string;
}

export interface AboutPoint {
  id: string;
  text: string;
}

export interface TechGroup {
  title: string;
  skillIconsUrl: string;
  alt: string;
  items: string[];
}

export interface ProjectItem {
  title: string;
  href?: string;
  description: string;
  technologies?: string[];
  badges?: string[];
  note?: string;
  featured?: boolean;
}

export const PROFILE_META = {
  repoPath: 'Jay208mane/Jay208mane',
  name: 'Jay Mane',
  role: 'MERN Stack Developer',
  tagline: 'Building modern web experiences with passion and purpose — one project at a time.',
  bannerSrc: './banner.png',
  bannerAlt: 'Jay Mane - MERN Stack Developer',
  traits: ['Problem Solver', 'Full-Stack Thinker', 'Tech Enthusiast', 'Chess Player'],
  bioSnippet: `const jay = {
  role: "MERN Stack Developer",
  focus: ["Full-Cycle Web Apps", "REST APIs", "Auth & Databases", "AI Integration"],
  stack: ["MongoDB", "Express.js", "React", "Node.js", "TypeScript"],
  currentlyExploring: "Practical AI-powered features for real-world products",
  mindset: "Dream Big, Code Bigger",
  openTo: "Collaborations on meaningful development projects",
};`,
  closingTitle: 'Thanks for stopping by! If something caught your eye, feel free to star a repo or say hello.',
  closingTagline: 'Keep learning. Keep building. Keep growing.',
  typingSvgUrl:
    'https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=23&duration=2600&pause=900&color=00E5FF&center=true&vCenter=true&multiline=false&width=680&height=46&lines=MERN+Stack+Developer+%F0%9F%9A%80;Full-Stack+Thinker+%26+Problem+Solver;Building+AI-Powered+Web+Applications;Innovate+%E2%80%A2+Automate+%E2%80%A2+Grow',
  activityGraphUrl:
    'https://github-readme-activity-graph.vercel.app/graph?username=Jay208mane&bg_color=070A14&color=94A3B8&line=6366F1&point=00E5FF&area=true&area_color=A855F7&hide_border=false&border_color=312E81&title_color=00E5FF&custom_title=Contribution%20Activity%20Graph',
  snakeSvgUrl:
    'https://raw.githubusercontent.com/Jay208mane/Jay208mane/output/github-contribution-grid-snake-dark.svg',
  snakeWorkflowPath: '.github/workflows/snake.yml',
  snakeFallbackTitle: 'Contribution Snake Animation Not Generated Yet',
  snakeFallbackNote:
    'Create .github/workflows/snake.yml (already added to this repo and included inside the collapsible Maintainer Note in README.md) and run it once on GitHub Actions to publish the output branch.',
  statsUrl:
    'https://github-readme-stats.vercel.app/api?username=Jay208mane&show_icons=true&bg_color=070A14&title_color=00E5FF&icon_color=A855F7&text_color=E2E8F0&border_color=312E81&rank_icon=github&cache_seconds=86400',
  topLangsUrl:
    'https://github-readme-stats.vercel.app/api/top-langs/?username=Jay208mane&layout=compact&bg_color=070A14&title_color=00E5FF&text_color=E2E8F0&border_color=312E81&cache_seconds=86400',
  streakUrl:
    'https://streak-stats.demolab.com?user=Jay208mane&background=070A14&border=312E81&stroke=6366F1&ring=00E5FF&fire=A855F7&currStreakLabel=00E5FF&sideLabels=E2E8F0&currStreakNum=FFFFFF&sideNums=FFFFFF&dates=94A3B8',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'Jay208mane',
    href: 'https://github.com/Jay208mane',
    bgGradient: 'linear-gradient(135deg, #00E5FF 0%, #38BDF8 100%)',
    textColor: '#04060d',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Connect',
    href: 'https://www.linkedin.com/in/jay-mane-82497a294/',
    bgGradient: 'linear-gradient(135deg, #4F46E5 0%, #6366F1 100%)',
    textColor: '#ffffff',
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    handle: 'Live Site',
    href: 'https://jay-mane-portfolio-2003.onrender.com/',
    bgGradient: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
    textColor: '#ffffff',
  },
];

export const ABOUT_POINTS: AboutPoint[] = [
  {
    id: 'mern',
    text: 'Focused on full-cycle web application development using the MERN stack and modern TypeScript tooling.',
  },
  {
    id: 'backend',
    text: 'Strong interest in REST APIs, relational & NoSQL databases, authentication, and clean backend logic.',
  },
  {
    id: 'ai',
    text: 'Exploring AI-powered features and practical ways to embed them into everyday workflows.',
  },
  {
    id: 'learning',
    text: 'Always learning, shipping, and sharpening craft through hands-on projects.',
  },
  {
    id: 'collab',
    text: 'Open to collaborating on impactful web & automation projects.',
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    title: 'Frontend Development',
    skillIconsUrl: 'https://skillicons.dev/icons?i=html,css,js,react,ts,vite,tailwind,nextjs&theme=dark',
    alt: 'HTML, CSS, JavaScript, React, TypeScript, Vite, Tailwind CSS and Next.js',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Next.js'],
  },
  {
    title: 'Backend, Databases & Cloud',
    skillIconsUrl:
      'https://skillicons.dev/icons?i=nodejs,express,mongodb,postgres,prisma,php,firebase&theme=dark',
    alt: 'Node.js, Express, MongoDB, PostgreSQL, Prisma, PHP and Firebase',
    items: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Prisma', 'PHP', 'Firebase'],
  },
  {
    title: 'Tools & Languages',
    skillIconsUrl: 'https://skillicons.dev/icons?i=git,github,postman,python,vscode&theme=dark',
    alt: 'Git, GitHub, Postman, Python and VS Code',
    items: ['Git', 'GitHub', 'Postman', 'Python', 'VS Code'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    title: 'School Management System',
    href: 'https://github.com/Jay208mane/School_Management_System',
    description:
      'End-to-end school platform for Std 1st–10th featuring 4-role access (Admin, Clerk, Teacher, Parent), admissions, GR numbering, attendance, homework, AI-assisted question paper generation & checking, class rank calculation, and fee receipts.',
    badges: ['Full-Stack', 'AI Powered'],
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL (Neon)',
      'Prisma 7',
      'Gemini API',
    ],
    featured: true,
  },
  {
    title: 'Innovista Automation',
    href: 'https://github.com/Jay208mane/Innovista_Automation',
    description:
      'Automation-focused web application built with React.js to streamline workflows and eliminate repetitive manual tasks, with planned integration of Vite, Firebase Auth, Cloud Firestore, and Firebase Storage.',
    badges: ['Automation', 'In Progress'],
    technologies: [
      'React.js',
      'Vite (planned)',
      'Firebase',
      'Cloud Firestore (planned)',
    ],
    featured: true,
  },
];

export const MORE_PROJECTS: ProjectItem[] = [
  {
    title: 'VEDASTRA',
    description:
      'AI-focused application exploring conversational and intelligent features.',
    note: 'Repo coming soon',
  },
  {
    title: 'Developer Portfolio',
    href: 'https://jay-mane-portfolio-2003.onrender.com/',
    description:
      'Personal showcase featuring projects, web development skills, and contact info.',
  },
];
