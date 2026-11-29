export const PROFILE = {
  name: 'Narayan Lal Mali',
  firstName: 'Narayan',
  lastName: 'Lal Mali',
  brand: 'Narayan.dev',
  role: 'Full-Stack Developer | Problem Solver | Cloud Enthusiast',
  location: 'Jaipur, Rajasthan',
  phone: '+91-8302104624',
  email: 'narayansaini8302@gmail.com',
  gmailUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=narayansaini8302@gmail.com&su=Contact%20from%20Portfolio&body=Hi%20Narayan%2C%0A%0AI%20visited%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you.',
  githubUrl: 'https://github.com/narayansaini8302',
  linkedinUrl: 'https://linkedin.com/in/narayansaini8302',
  leetcodeUrl: 'https://leetcode.com/narayansaini8302',
  education: {
    institution: 'JECRC University, Jaipur',
    degree: 'B.Tech Computer Science & Engineering',
    shortDegree: 'B.Tech CSE',
    cgpa: '8.63',
  },
  aboutParagraphs: [
    "I'm a B.Tech Computer Science student at JECRC University, Jaipur, with a strong foundation in Data Structures, Algorithms, and Object-Oriented Programming.",
    'Proficient in C++, Python, and JavaScript, with hands-on experience in full-stack development, databases, and cloud computing.',
    "Certified in Google Cloud (GCP) with basic exposure to AWS. I'm passionate about problem-solving, clean coding practices, and modern software technologies.",
  ],
};

export const PROOF_STATS = [
  {
    value: '200',
    suffix: '+',
    label: 'DSA problems solved on LeetCode & GeeksforGeeks',
  },
  {
    value: '2',
    suffix: '×',
    label: 'Google Cloud certified (Foundations & Engineering)',
  },
  {
    value: '8.63',
    suffix: '',
    label: 'CGPA in B.Tech CSE at JECRC University, Jaipur',
  },
];

export const PERSPECTIVES = [
  {
    id: 'build',
    index: '01 / 03',
    label: 'Build',
    art: 'squares',
    artCaption: 'STRUCTURE',
    headline: 'Give an idea structure.',
    description:
      'Responsive full-stack web applications crafted with React, Next.js, Node.js, Django, and clean database architecture.',
    linkLabel: 'Explore the projects',
    href: '#work',
  },
  {
    id: 'solve',
    index: '02 / 03',
    label: 'Solve',
    art: 'circles',
    artCaption: 'ALGORITHMS',
    headline: 'Let clarity scale.',
    description:
      '200+ Data Structures & Algorithms problems solved across Arrays, Trees, Graphs, and Dynamic Programming in C++ and Python.',
    linkLabel: 'Explore the skill stack',
    href: '#skills',
  },
  {
    id: 'deploy',
    index: '03 / 03',
    label: 'Deploy',
    art: 'orbit',
    artCaption: 'CLOUD & DELIVERY',
    headline: 'Ship to the cloud.',
    description:
      '2× Google Cloud certified with hands-on AWS, Docker, Vercel, Render, PostgreSQL, and MongoDB production deployments.',
    linkLabel: 'Explore certifications',
    href: '#credentials',
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'rvision-ai',
    number: '01',
    category: 'AI & Full-Stack Engineering',
    domain: 'rvision-ai.vercel.app',
    period: 'FEB 2026 – APR 2026',
    footerCaption: 'AI CAREER PLATFORM · FEB 2026 – APR 2026',
    title: 'RVisionAI',
    description:
      'AI-powered career platform analyzing resumes & JDs via OpenAI API to identify skill gaps, generate interview questions, and create ATS-friendly resumes.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI API'],
    liveUrl: 'https://rvision-ai.vercel.app/',
    ctaLabel: 'Launch live demo',
  },
  {
    id: 'nexora',
    number: '02',
    category: 'Full-Stack Web Application',
    domain: 'nexora-frontend-pink.vercel.app',
    period: 'JUN 2025 – JUL 2025',
    footerCaption: 'FINANCE & ANALYTICS · JUN 2025 – JUL 2025',
    title: 'Nexora — Expense Tracker',
    description:
      'Full-stack expense tracker with JWT auth, multi-category budgeting, Chart.js analytics dashboard, and jsPDF report downloads.',
    tags: ['React.js', 'Django', 'PostgreSQL', 'JWT', 'Chart.js'],
    liveUrl: 'https://nexora-frontend-pink.vercel.app/',
    ctaLabel: 'Launch live demo',
  },
  {
    id: 'staffsync',
    number: '03',
    category: 'Workforce & Payroll Platform',
    domain: 'staff-sync-frontend-six.vercel.app',
    period: 'SEP 2026 – OCT 2026',
    footerCaption: 'WORKFORCE & PAYROLL · VERCEL + RAILWAY',
    title: 'StaffSync — Workforce & Payroll',
    description:
      'Full-stack workforce and payroll management platform for multi-client teams—featuring employee records, manual attendance tracking, salary processing, client management, and Puppeteer PDF generation for invoices, annexures, payslips, and joining letters.',
    tags: ['React.js', 'TypeScript', 'Express.js', 'Prisma', 'PostgreSQL', 'Redis'],
    liveUrl: 'https://staff-sync-frontend-six.vercel.app/',
    repoUrl: 'https://github.com/narayansaini8302/StaffSync',
    ctaLabel: 'Launch live demo',
  },
];

export const MORE_WORK_ROWS = [
  {
    index: '05 / FULL-STACK & CLOUD',
    title: '5+ Full-Stack & Cloud Builds',
    badge: 'VERCEL / RENDER',
    href: 'https://github.com/narayansaini8302',
    external: true,
  },
  {
    index: '06 / ALGORITHMIC PRACTICE',
    title: '200+ DSA Problems Solved',
    badge: 'LEETCODE / GFG',
    href: 'https://leetcode.com/narayansaini8302',
    external: true,
  },
];

export const SKILL_DISCIPLINES = [
  {
    id: 'frontend',
    index: '01 / FRONTEND ENGINEERING',
    title: 'Craft responsive interfaces.',
    summary:
      'Building fast, accessible, component-driven interfaces with modern React architectures, TypeScript safety, and utility-first styling.',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML5/CSS3', 'JavaScript', 'TypeScript'],
    steps: [
      { num: '01', label: 'Structure component hierarchy & state' },
      { num: '02', label: 'Style responsive layouts with precision' },
      { num: '03', label: 'Optimize rendering & user interactions' },
    ],
    linkLabel: 'See live frontend work',
    href: '#work',
  },
  {
    id: 'backend',
    index: '02 / BACKEND & APIS',
    title: 'Design reliable server logic.',
    summary:
      'Architecting REST and GraphQL services, JWT authentication flows, and AI integrations across Node.js, Express, and Django.',
    items: ['Node.js', 'Express.js', 'Django', 'Python', 'REST API', 'GraphQL'],
    steps: [
      { num: '01', label: 'Model domain entities & auth boundaries' },
      { num: '02', label: 'Expose clean REST & GraphQL endpoints' },
      { num: '03', label: 'Integrate third-party & AI APIs securely' },
    ],
    linkLabel: 'Explore RVisionAI & Nexora',
    href: '#work',
  },
  {
    id: 'cloud',
    index: '03 / DATABASE, CLOUD & TOOLS',
    title: 'Store, containerize, and ship.',
    summary:
      'Managing relational and document databases alongside cloud deployments, containerization, API testing, and modern developer tooling.',
    items: [
      'MongoDB',
      'PostgreSQL',
      'Google Cloud',
      'AWS',
      'Firebase',
      'Redis',
      'Git/GitHub',
      'Docker',
      'Vercel',
      'Postman',
      'VS Code',
      'Figma',
    ],
    steps: [
      { num: '01', label: 'Design schemas in PostgreSQL & MongoDB' },
      { num: '02', label: 'Verify payloads & containerize workflows' },
      { num: '03', label: 'Deploy continuously on GCP, Vercel & Render' },
    ],
    linkLabel: 'View Google Cloud credentials',
    href: '#credentials',
  },
  {
    id: 'dsa',
    index: '04 / DATA STRUCTURES & ALGORITHMS',
    title: '200+ problems solved.',
    summary:
      'Consistent algorithmic problem solving on LeetCode and GeeksforGeeks in C++ and Python, grounded in Object-Oriented Programming.',
    items: [
      'C++',
      'OOP',
      'Arrays',
      'Strings',
      'Linked Lists',
      'Trees',
      'Graphs',
      'Dynamic Programming',
      'Recursion',
      'Stacks',
      'Queues',
      'Hash Tables',
    ],
    steps: [
      { num: '01', label: 'Analyze constraints & time-space bounds' },
      { num: '02', label: 'Select optimal data structures & patterns' },
      { num: '03', label: 'Write clean C++ STL & edge-case safe code' },
    ],
    linkLabel: 'Open LeetCode profile',
    href: 'https://leetcode.com/narayansaini8302',
    external: true,
  },
];

export const EXPERIENCE = {
  role: 'Web Development Intern',
  company: 'InternPe',
  period: 'Jun 2025 – Jul 2025',
  bullets: [
    'Built and deployed responsive full-stack web applications on cloud platforms (Vercel/Render)',
    'Improved code quality, version control practices, and project delivery through real-world tasks',
    'Collaborated with team members to implement features and ensure seamless user experience',
  ],
};

export const TIMELINE_MILESTONES = [
  {
    year: '2024',
    title: 'C++ & OOP Foundations.',
    description:
      'Earned the C++ & OOP Certification from Great Learning Academy while strengthening core Data Structures and Algorithms at JECRC University, Jaipur.',
  },
  {
    year: 'JUN 2025',
    title: 'InternPe & Nexora.',
    description:
      'Completed Web Development Internship at InternPe deploying apps on Vercel & Render, and built Nexora — a full-stack Django & React expense tracker.',
  },
  {
    year: '2025',
    title: '2× Google Cloud & SIH.',
    description:
      'Earned both Google Cloud Computing Foundations and Google Cloud Engineering certificates, and competed in Smart India Hackathon (SIH) 2025.',
  },
  {
    year: '2026',
    title: 'RVisionAI & What Comes Next.',
    description:
      'Built RVisionAI with the MERN stack and OpenAI API to analyze resumes, map skill gaps, and generate ATS-ready resumes.',
  },
];

export const CREDENTIALS = [
  {
    id: 'gcp-foundations',
    category: 'certifications',
    badge: 'Certification',
    eyebrow: 'GOOGLE / CREDLY · 2025',
    title: 'Google Cloud Computing Foundations Certificate',
    subtitle:
      'Technical proficiency in cloud computing, IT infrastructure, cloud engineering, and cloud-native application development.',
    image: '/certificates/g1.jpeg',
    ctaLabel: 'Inspect certificate',
  },
  {
    id: 'gcp-engineering',
    category: 'certifications',
    badge: 'Certification',
    eyebrow: 'GOOGLE / CREDLY · 2025',
    title: 'Google Cloud Engineering Certificate',
    subtitle:
      'Cloud infrastructure expertise through the Google Cloud Career Launchpad program for cloud, solution architect, and DevOps workflows.',
    image: '/certificates/g2.jpeg',
    ctaLabel: 'Inspect certificate',
  },
  {
    id: 'cpp-oop',
    category: 'certifications',
    badge: 'Certification',
    eyebrow: 'GREAT LEARNING · 2024',
    title: 'C++ & OOP Certification',
    subtitle:
      'Completed C++ Programming & Object-Oriented Programming via Great Learning Academy (verify.mygreatlearning.com/SFQOWCLL).',
    image: '/certificates/cpp-cert.png',
    ctaLabel: 'Inspect certificate',
    verifyUrl: 'https://verify.mygreatlearning.com/SFQOWCLL',
  },
  {
    id: 'dsa-200',
    category: 'achievements',
    badge: 'Achievement',
    eyebrow: 'LEETCODE & GEEKSFORGEEKS',
    title: '200+ DSA Problems Solved',
    subtitle:
      'Solved 200+ algorithmic challenges covering arrays, strings, trees, graphs, linked lists, dynamic programming, and C++ STL.',
    stat: '200+',
    statLabel: 'PROBLEMS SOLVED',
    externalUrl: 'https://leetcode.com/narayansaini8302',
    ctaLabel: 'View LeetCode profile',
  },
  {
    id: 'sih-2025',
    category: 'achievements',
    badge: 'Achievement',
    eyebrow: 'NATIONAL HACKATHON · 2025',
    title: 'Smart India Hackathon (SIH) 2025',
    subtitle:
      "Participated in Smart India Hackathon (SIH) 2025 — India's largest national-level hackathon, collaborating under real-world problem statements.",
    stat: 'SIH 25',
    statLabel: 'NATIONAL LEVEL',
    ctaLabel: 'View experience & projects',
    scrollTo: '#work',
  },
];
