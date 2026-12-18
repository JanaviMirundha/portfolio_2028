export interface SocialLinkConfig {
  label: string;
  url: string | null;
  placeholderNote: string;
}

export interface StatItem {
  id: string;
  value?: number;
  decimals?: number;
  suffix?: string;
  displayText?: string;
  label: string;
  sublabel: string;
  icon: 'graduation' | 'code' | 'terminal' | 'award';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string | null;
  imageAlt: string;
  accentFrom: string;
  accentTo: string;
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  highlights: string[];
  stack: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  domain: string;
}

export interface AchievementItem {
  title: string;
  event: string;
  period: string;
  badge: string;
  tier: 'national' | 'finalist' | 'ranked';
}

export interface CodingProfileItem {
  platform: string;
  metric: string;
  detail: string;
  url: string | null;
}

export const PORTFOLIO_PROFILE = {
  brandName: 'Janavi Mirundha',
  fullName: 'Janavi Mirundha S A',
  role: 'AIML Undergraduate & Full-Stack Developer',
  college: 'Sri Eshwar College of Engineering',
  degree: 'B.E. Computer Science and Engineering (AI & ML)',
  headline: 'Turning Ideas into Intelligent Solutions.',
  description:
    'A passionate AIML student exploring the intersection of Artificial Intelligence, Computer Vision and Full-Stack Development. Always curious to learn, build and innovate.',
  email: 'janavimirundha.sa2024aiml@sece.ac.in',
  contactHeadline: "Have an idea? Let's build something meaningful.",
  socials: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/JanaviMirundha',
      placeholderNote: 'GitHub profile URL configured',
    } satisfies SocialLinkConfig,
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/janavimirundha/',
      placeholderNote: 'LinkedIn profile URL configured',
    } satisfies SocialLinkConfig,
  },
  floatingTechLabels: [
    'YOLOv8',
    'OpenCV',
    'React.js',
    'FastAPI',
    'NLP',
    'MERN Stack',
    'AWS EC2',
  ],
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;

export const STATS_DATA: StatItem[] = [
  {
    id: 'cgpa',
    value: 8.0,
    decimals: 1,
    label: 'CGPA',
    sublabel: 'CSE (AIML) Academic Standing',
    icon: 'graduation',
  },
  {
    id: 'skillrack',
    value: 650,
    suffix: '+',
    label: 'SkillRack Problems Solved',
    sublabel: 'Algorithmic & Coding Practice',
    icon: 'code',
  },
  {
    id: 'leetcode',
    value: 100,
    suffix: '+',
    label: 'LeetCode Problems',
    sublabel: 'Data Structures & Problem Solving',
    icon: 'terminal',
  },
  {
    id: 'salesforce',
    displayText: 'Salesforce Certified',
    label: 'Agentforce Specialist',
    sublabel: 'Salesforce Trailhead (2025)',
    icon: 'award',
  },
];

export const ABOUT_FOCUS_AREAS = [
  {
    title: 'Artificial Intelligence & Machine Learning',
    detail: 'Designing predictive models and intelligent NLP workflows for real-world problem solving.',
  },
  {
    title: 'Computer Vision',
    detail: 'Processing live visual streams with OpenCV and facial/optical state monitoring pipelines.',
  },
  {
    title: 'Object Detection',
    detail: 'Real-time spatial localization and bounding-box inference using YOLOv8 and Ultralytics.',
  },
  {
    title: 'Full-Stack Development',
    detail: 'Architecting responsive React interfaces backed by structured REST APIs and databases.',
  },
  {
    title: 'MERN Stack',
    detail: 'End-to-end JavaScript applications built across MongoDB, Express.js, React.js, and Node.js.',
  },
  {
    title: 'Cloud Technologies',
    detail: 'Production server deployment and process management with AWS EC2 and PM2.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for systems, algorithms, and ML',
    skills: ['C', 'C++', 'Python', 'Java'],
  },
  {
    id: 'ai-cv',
    title: 'AI & Computer Vision',
    subtitle: 'Intelligent perception, NLP, and detection pipelines',
    skills: ['Machine Learning', 'NLP', 'OpenCV', 'YOLOv8', 'Object Detection'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interactive, responsive web interfaces',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'RESTful APIs and server runtime architecture',
    skills: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational and document data modeling',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    id: 'cloud-tools',
    title: 'Cloud & Tools',
    subtitle: 'Deployment, process orchestration, and workflow tooling',
    skills: ['AWS EC2', 'PM2', 'Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'ai-scam-defender',
    index: '01',
    title: 'AI-Scam Defender',
    category: 'AI & Cybersecurity',
    description:
      'An AI-powered cybersecurity platform designed to identify phishing emails, scam messages, malicious URLs and fraudulent content.',
    highlights: [
      'Natural Language Processing pipeline to evaluate suspicious phrasing and social-engineering patterns in emails and messages.',
      'Machine Learning classification paired with URL and content inspection to flag potential phishing and fraud indicators.',
      'Interactive React.js and JavaScript interface backed by Python inference logic.',
    ],
    technologies: ['React.js', 'Python', 'NLP', 'Machine Learning', 'JavaScript'],
    image: '/images/project-ai-scam-defender.png',
    imageAlt: 'Cybersecurity lock and AI threat detection artwork for AI-Scam Defender',
    accentFrom: '#8B5CF6',
    accentTo: '#EC4899',
    githubUrl: 'https://github.com/JanaviMirundha',
    liveUrl: null,
  },
  {
    id: 'driver-drowsiness-detection',
    index: '02',
    title: 'AI-Based Driver Drowsiness Detection System',
    category: 'Computer Vision',
    description:
      'A real-time computer vision system that monitors eye states and triggers an audible alarm when prolonged eye closure is detected.',
    highlights: [
      'Continuous frame capture and eye-region localization using OpenCV and Haar Cascade classifiers.',
      'Tracks sustained eye closure thresholds across consecutive video frames to detect fatigue early.',
      'Triggers an immediate audible alert alongside a clean web interface built with HTML, CSS, and JavaScript.',
    ],
    technologies: ['Python', 'OpenCV', 'Haar Cascade', 'HTML', 'CSS', 'JavaScript'],
    image: '/images/project-drowsiness-new.png',
    imageAlt: 'Driver drowsiness detection interface showing facial and eye monitoring',
    accentFrom: '#A78BFA',
    accentTo: '#F472B6',
    githubUrl: 'https://github.com/JanaviMirundha',
    liveUrl: null,
  },
  {
    id: 'human-detection-yolov8',
    index: '03',
    title: 'Human Detection System using YOLOv8',
    category: 'Object Detection',
    description:
      'A real-time human detection system that identifies and localizes people using bounding boxes in video streams.',
    highlights: [
      'Leverages Ultralytics YOLOv8 object detection architecture for low-latency person class inference.',
      'Processes live and recorded video frames via OpenCV to render accurate spatial bounding boxes.',
      'Engineered in Python for reliable real-time frame-by-frame localization.',
    ],
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'Ultralytics'],
    image: '/images/project-human-detection.png',
    imageAlt: 'YOLOv8 human detection visualization with person and vehicle bounding boxes',
    accentFrom: '#7C3AED',
    accentTo: '#C4B5FD',
    githubUrl: 'https://github.com/JanaviMirundha',
    liveUrl: null,
  },
  {
    id: 'invoice-generator',
    index: '04',
    title: 'Invoice Generator',
    category: 'Full-Stack & Cloud',
    description:
      'A full-stack invoice management application with JWT authentication and REST APIs, deployed using AWS EC2 and PM2.',
    highlights: [
      'Secure user authentication and session handling implemented with JSON Web Tokens (JWT).',
      'Structured REST APIs built on Node.js and Express.js connected to MongoDB for invoice persistence.',
      'Responsive React.js client interface and cloud hosting configured on AWS EC2 managed via PM2.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AWS EC2', 'PM2'],
    image: '/images/project-invoice-generator.png',
    imageAlt: 'Invoice Generator application interface showing invoice creation and payment details',
    accentFrom: '#8B5CF6',
    accentTo: '#F472B6',
    githubUrl: 'https://github.com/JanaviMirundha',
    liveUrl: null,
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: 'MERN Stack Intern',
    company: 'Educentro',
    period: '2025',
    type: 'Internship',
    highlights: [
      'React component development for modular, responsive user interfaces.',
      'REST API integration connecting client views with backend application services.',
      'MongoDB database operations for structured schema modeling and CRUD workflows.',
      'End-to-end frontend and backend integration across full-stack features.',
      'Git and GitHub version control for collaborative branching and code management.',
      'Debugging, testing, and deployment experience in live project workflows.',
    ],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Git / GitHub'],
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    title: 'Salesforce Certified Agentforce Specialist',
    issuer: 'Salesforce Trailhead',
    year: '2025',
    domain: 'AI Agents & Cloud',
  },
  {
    title: 'Generative AI Course',
    issuer: 'IBM SkillBuild',
    year: '2025',
    domain: 'Generative AI',
  },
  {
    title: 'Basics of Data Structures and Algorithms using C and C++',
    issuer: 'Simplilearn',
    year: '2026',
    domain: 'Algorithms & C/C++',
  },
  {
    title: 'Java',
    issuer: 'NPTEL',
    year: '2025',
    domain: 'Object-Oriented Programming',
  },
  {
    title: 'Design Thinking',
    issuer: 'NPTEL',
    year: '2026',
    domain: 'Product & Systems Thinking',
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    title: 'Nominated Team',
    event: 'Smart India Hackathon',
    period: '2025–2026',
    badge: 'National Nomination',
    tier: 'national',
  },
  {
    title: 'Finalist',
    event: 'Odoo Hackathon',
    period: '2026',
    badge: 'Grand Finalist',
    tier: 'finalist',
  },
  {
    title: 'Fourth Place',
    event: 'Hack-O-Hertz Hackathon',
    period: '2026',
    badge: 'Top 4 Finish',
    tier: 'ranked',
  },
  {
    title: 'Top 200',
    event: 'Code Carnival Coding Competition',
    period: '2025',
    badge: 'Top 200',
    tier: 'ranked',
  },
  {
    title: 'Shortlisted',
    event: 'Selfie Hackathon',
    period: '2024',
    badge: 'Shortlisted',
    tier: 'finalist',
  },
];

export const CODING_PROFILES_DATA: CodingProfileItem[] = [
  {
    platform: 'SkillRack',
    metric: '650+ problems solved',
    detail: '9 certifications earned through consistent algorithmic practice',
    url: 'http://www.skillrack.com/profile/514635/16317865b5eb912f29fde1eab9da842070cad3b5',
  },
  {
    platform: 'HackerRank',
    metric: 'Java Basic Certified',
    detail: 'Verified proficiency in foundational Java programming',
    url: null,
  },
  {
    platform: 'LeetCode',
    metric: '100+ problems solved',
    detail: 'Focused on data structures, patterns, and interview readiness',
    url: 'https://leetcode.com/u/jmirundha028/',
  },
];
