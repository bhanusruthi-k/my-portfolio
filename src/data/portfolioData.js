export const PROFILE = {
  name: 'Karadi Bhanu Sruthi',
  displayName: 'KARADI BHANU SRUTHI',
  monogram: 'KBS',
  headline: 'Aspiring Software Engineer | Python Developer | Full-Stack Developer',
  availability: 'Open to Internship & Fresher Opportunities',
  intro:
    'Computer Science and Engineering student passionate about building practical software solutions and user-focused web applications. Experienced in developing projects using Python, JavaScript, React, and SQL.',
  location: 'Nellore, Andhra Pradesh, India',
  email: 'bhanusruthi500@gmail.com',
  resumePath: '/Karadi_Bhanu_Sruthi_Resume.pdf',
  resumeFileName: 'Karadi_Bhanu_Sruthi_Resume.pdf',
  socials: {
    github: 'https://github.com/bhanusruthi-k',
    linkedin: 'https://www.linkedin.com/in/karadi-bhanu-sruthi-a22888321',
    leetcode: 'https://leetcode.com/u/bhanusruthi/',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT = {
  paragraphs: [
    'I am currently pursuing a Bachelor of Engineering in Computer Science and Engineering at R.M.K. College of Engineering and Technology, graduating in 2027. My primary focus is building reliable backend services and clean, responsive full-stack web applications.',
    'Through internships and independent projects, I have worked across Python, Django, Flask, Java, Spring Boot, React.js, and relational databases. Alongside software engineering, I am continuously strengthening my fundamentals in Data Structures, Algorithms, and problem-solving.',
  ],
  highlights: [
    { label: 'Degree', value: 'B.E. CSE (2023 – 2027)' },
    { label: 'Primary Focus', value: 'Python & Full-Stack Engineering' },
    { label: 'Internships', value: 'Infosys Springboard & Valise Tech' },
    { label: 'DSA Practice', value: '150+ LeetCode Problems Solved' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    icon: 'Code2',
    skills: ['Python', 'JavaScript', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: 'Layout',
    skills: ['HTML', 'CSS', 'React.js'],
  },
  {
    title: 'Backend',
    icon: 'Server',
    skills: ['Django'],
  },
  {
    title: 'Tools & Platforms',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'PyCharm'],
  },
  {
    title: 'Core Computer Science',
    icon: 'Cpu',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
    ],
  },
];

export const EXPERIENCES = [
  {
    role: 'Infosys Springboard Intern',
    company: 'Infosys Springboard',
    period: 'July 2026 – September 2026',
    type: 'Team Full-Stack Internship',
    stack: ['Java', 'Spring Boot', 'React.js', 'PostgreSQL'],
    points: [
      'Contributed to TripNest, a team-based full-stack Trip Management System.',
      'Worked with Java, Spring Boot, React.js, and PostgreSQL across application layers.',
      'Implemented features for budget tracking, expense management, trip planning, and itinerary management.',
      'Collaborated closely with team members on frontend and backend API integration.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Valise Technologies',
    period: 'May 2025 – July 2025',
    type: 'Frontend Internship',
    stack: ['HTML', 'CSS', 'JavaScript'],
    points: [
      'Developed responsive web interfaces using HTML, CSS, and JavaScript.',
      'Built an E-commerce website, Calculator, and Tic-Tac-Toe game.',
      'Applied core frontend development concepts to deliver clean, functional web applications.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'tripnest',
    title: 'TripNest – Trip Management System',
    subtitle: 'Full-Stack Travel Planning & Expense Platform',
    featured: true,
    category: 'Full-Stack',
    technologies: [
      'Java',
      'Spring Boot',
      'React.js',
      'PostgreSQL',
      'Spring Security',
      'JWT',
      'Tailwind CSS',
    ],
    description:
      'A team-based full-stack trip management platform built to simplify travel planning, itinerary scheduling, group collaboration, and budget analytics.',
    features: [
      'JWT authentication & role-based access (Traveler, Group Admin, Administrator)',
      'Trip creation, status management & date-wise itinerary activity scheduling',
      'Budget tracking, categorized expense management & Chart.js spending analytics',
      'Group collaboration with member invitations, join requests & notifications',
      'Destination & attraction discovery with scheduled trip reminders',
    ],
    githubUrl:
      'https://github.com/bhanusruthi-k/Travel-Planning-Trip-Management-Platform-Shruthi',
    liveUrl: null,
  },
  {
    id: 'placement-portal',
    title: 'Placement Preparation Portal',
    subtitle: 'Structured Technical & Aptitude Study Platform',
    featured: true,
    category: 'Backend & Web',
    technologies: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS'],
    description:
      'A Flask and SQLite web application designed to help students organize and navigate curated placement preparation resources across core interview tracks.',
    features: [
      'Dedicated study tracks for DSA, Aptitude, Programming Languages, and Web Development',
      'SQLite topics database storing categorized subjects, descriptions, and study links',
      'Clean route-based Flask views (/dsa, /aptitude, /programming, /webdev)',
      'Curated topic roadmaps linking to LeetCode, IndiaBIX, roadmap.sh, and MDN',
    ],
    githubUrl: 'https://github.com/bhanusruthi-k/Placement_Preparation_Portal',
    liveUrl: 'https://placement-preparation-portal-tu3w.onrender.com',
  },
  {
    id: 'mini-search-engine',
    title: 'Mini Google Search Engine',
    subtitle: 'Web Crawler, SQLite Indexer & TF-IDF Ranker',
    featured: true,
    category: 'Information Retrieval',
    technologies: ['Python', 'Flask', 'BeautifulSoup', 'SQLite', 'TF-IDF'],
    description:
      'A custom search engine implementing automated web scraping, SQLite document indexing, and TF-IDF relevance scoring behind a clean Flask search UI.',
    features: [
      'Web crawler using Requests and BeautifulSoup to extract and index webpage text',
      'Persistent SQLite storage (pages table) across crawled technical & CS sites',
      'Custom TF-IDF ranking combining term frequency, URL match weighting, and IDF',
      'Interactive Flask search interface displaying ranked URLs and relevance scores',
    ],
    githubUrl: 'https://github.com/bhanusruthi-k/Mini_search_engine',
    liveUrl: null,
  },
  {
    id: 'notebooklm-clone',
    title: 'NotebookLM Clone',
    subtitle: 'AI-Powered Document Research Assistant',
    featured: false,
    category: 'AI & Django',
    technologies: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'AI', 'LLM'],
    description:
      'An AI-powered research assistant that allows users to upload documents and interact conversationally with their content.',
    features: [
      'Document uploads for source ingestion',
      'Document-based question answering',
      'Context-aware answer generation using LLMs',
      'Automated document summarization',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'job-recommendation',
    title: 'Job Recommendation System',
    subtitle: 'Resume Parsing & Career Matching App',
    featured: false,
    category: 'Python & Django',
    technologies: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript'],
    description:
      'A web-based job recommendation application that extracts and processes resume information to recommend relevant job opportunities based on user profiles.',
    features: [
      'Resume upload and validation workflow',
      'Automated resume text extraction',
      'Structured profile & skill information processing',
      'Relevant job recommendations aligned with user profiles',
    ],
    githubUrl: null,
    liveUrl: null,
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering – Computer Science and Engineering',
    institution: 'R.M.K. College of Engineering and Technology',
    period: '2023 – 2027',
    score: 'CGPA: 7.68 / 10',
    status: 'Pursuing',
  },
  {
    degree: 'Higher Secondary (Class XII)',
    institution: 'Sri Vivekananda Junior College',
    period: '2021 – 2023',
    score: '97%',
    status: 'Completed',
  },
  {
    degree: 'Secondary (Class X)',
    institution: 'Sri Vivekananda High School',
    period: '2020 – 2021',
    score: '100%',
    status: 'Completed',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Oracle Certified Java Foundation Associate',
    issuer: 'Oracle',
    focus: 'Java Fundamentals & Object-Oriented Programming',
  },
  {
    title: 'Software Testing',
    issuer: 'NPTEL',
    focus: 'Verification, Validation & Testing Methodologies',
  },
  {
    title: 'TCS iON Career Edge – Young Professional',
    issuer: 'TCS iON',
    focus: 'Professional Communication & Workplace Readiness',
  },
];

export const ACHIEVEMENTS = [
  {
    metric: '150+',
    title: 'LeetCode Problems Solved',
    description:
      'Strengthened problem-solving and Data Structures and Algorithms skills through consistent coding practice.',
    linkLabel: 'View LeetCode Profile',
    linkUrl: 'https://leetcode.com/u/bhanusruthi/',
  },
];

