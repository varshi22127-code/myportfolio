// All your content lives here. Edit this file to update the website text.

export const EMAIL = 'varshi22127@gmail.com'

// Resume PDF lives in the public/ folder
export const RESUME_URL = '/Cheedella_Varshitha_Resume.pdf'

export const LINKEDIN_URL = 'https://www.linkedin.com/in/varshitha-cheedella-44b629391/'
export const GITHUB_URL = 'https://github.com/varshi22127-code'

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export const ABOUT_PARAGRAPHS = [
  "I'm a second-year Computer Science student specializing in Artificial Intelligence and Data Science at Siddhartha Academy of Higher Education. I'm an enthusiastic learner who enjoys exploring technology, understanding how things work, and turning ideas into practical solutions.",
  "I'm particularly interested in software development, cloud computing, and emerging technologies. I love experimenting with new tools, taking on challenges, and learning through hands-on experiences.",
  "I believe growth comes from curiosity, consistency, and collaboration. I enjoy connecting with people who share similar interests, exchanging ideas, and learning together. I'm excited to keep building my skills and contribute to technology that makes a meaningful difference.",
]

export const ABOUT_CARDS = [
  { label: 'Education', value: 'Bachelor of Technology', color: 'blue', icon: 'GraduationCap' },
  { label: 'Current Year', value: 'Second Year', color: 'red', icon: 'CalendarDays' },
  { label: 'Specialization', value: 'AI & Data Science', color: 'yellow', icon: 'Brain' },
  { label: 'Interests', value: 'Technology & Innovation', color: 'green', icon: 'Lightbulb' },
]

export const EDUCATION = [
  {
    level: 'Undergraduate',
    title: 'Bachelor of Technology',
    institution: 'Siddhartha Academy of Higher Education',
    color: 'blue',
    details: [
      { label: 'Specialization', value: 'Artificial Intelligence & Data Science' },
      { label: 'CGPA', value: '8.73' },
      { label: 'Status', value: 'Currently pursuing' },
    ],
  },
  {
    level: 'Intermediate',
    title: 'Intermediate',
    institution: 'Sri Chaitanya',
    color: 'green',
    details: [
      { label: 'Percentage', value: '93%' },
      { label: 'Year', value: '2025' },
    ],
  },
  {
    level: 'Schooling',
    title: 'Schooling',
    institution: 'Akshara International School',
    color: 'yellow',
    details: [
      { label: 'Percentage', value: '89.4%' },
      { label: 'Year', value: '2023' },
    ],
  },
]

export const SKILLS = [
  { category: 'Programming Languages', icon: 'Code2', color: 'blue', items: ['C', 'Python', 'Java'] },
  { category: 'Core Computer Science', icon: 'Cpu', color: 'red', items: ['Data Structures', 'Operating Systems'] },
  { category: 'Cloud Computing', icon: 'Cloud', color: 'yellow', items: ['Google Cloud Fundamentals'] },
  { category: 'Version Control', icon: 'GitBranch', color: 'green', items: ['Git', 'GitHub'] },
  {
    category: 'AI & Development Tools',
    icon: 'Sparkles',
    color: 'blue',
    items: ['ChatGPT', 'Gemini', 'GitHub Copilot', 'Cursor', 'Kiro'],
  },
  { category: 'Design & Productivity', icon: 'Palette', color: 'red', items: ['Canva'] },
]

// No links are added because none were provided.
// To add one later, add  link: 'https://...'  to a project and a button will appear.
export const PROJECTS = [
  {
    name: 'AI Exam Monitoring System',
    status: 'Prototype',
    color: 'blue',
    description:
      'An AI-based online exam monitoring system that uses webcam analysis to flag potentially suspicious behavior and generate warnings and integrity reports.',
    problemLabel: 'Problem',
    problem:
      'Online exams are growing, but manual invigilation is not scalable or reliable, and existing solutions can be costly and complex. This project explores an affordable automated approach.',
    tags: ['AI', 'Webcam Analysis', 'Integrity Reports'],
  },
  {
    name: 'FinGuard AI',
    status: 'Concept / Prototype',
    tagline: 'Think Before You Pay.',
    color: 'green',
    description:
      'An AI-powered financial safety concept that helps users spot potentially fraudulent payment activity before they complete a transaction, explaining risks in simple language.',
    problemLabel: 'Problem',
    problem:
      'Growing digital payments bring fake QR codes, fake UPI IDs, phishing links and scam requests, and users often lack tools to spot them before paying.',
    tags: ['AI', 'Fraud Awareness', 'Digital Payments'],
  },
  {
    name: 'VYOMA',
    status: 'SIH 2026 Internal Round Shortlist',
    tagline: 'Navigate Anywhere, Always.',
    title: 'AI/ML-Based Intelligent Dead Reckoning System for Seamless Navigation',
    color: 'red',
    description:
      'A navigation concept that keeps position tracking going when GPS/GNSS signals are lost or degraded. It uses smartphone motion sensors, AI-assisted motion estimation, GNSS and inertial fusion, filtering and map matching.',
    problemLabel: 'Problem Statement',
    problem:
      'Smart India Hackathon 2026 – Problem Statement 26168 – Smart Vehicles theme – Team PathFinderss.',
    tags: ['AI/ML', 'GNSS', 'Inertial Fusion', 'Map Matching'],
  },
  {
    name: 'Campus 360',
    status: 'In Progress',
    color: 'yellow',
    description:
      'Campus 360 is a project currently under development. We are exploring the concept and working on shaping its features and implementation. More details will be shared as the project evolves.',
    problemLabel: 'Problem',
    problem: 'Details will be shared as the project evolves.',
    tags: [],
  },
]

export const ACHIEVEMENTS = [
  {
    title: 'Smart India Hackathon 2026',
    icon: 'Trophy',
    color: 'yellow',
    lines: [
      { label: 'Project', value: 'VYOMA' },
      { label: 'Category', value: 'AI/ML-based navigation solution' },
      { label: 'Theme', value: 'Smart Vehicles' },
      { label: 'Achievement', value: 'Shortlisted for the internal round.' },
    ],
  },
  {
    title: 'Data Science Internship – Jyesta',
    icon: 'Briefcase',
    color: 'blue',
    lines: [
      { label: 'Summary', value: 'Completed a two-month online Data Science internship.' },
      { label: 'Duration', value: '10 June 2026 – 10 August 2026' },
      { label: 'Certificate issued', value: '12 August 2026' },
      { label: 'Recognition', value: 'Recognized for commitment, perseverance, and professionalism.' },
    ],
  },
]

// 👉 CERTIFICATE IMAGES
// Images are inside  public/images/certificates/  (already added).
// Battle of Brains has image: null, so it shows as "Image pending".
// When you get it, set image to e.g. '/images/certificates/battle-of-brains.jpg'
export const CERTIFICATES = [
  {
    title: 'Data Science Internship',
    org: 'Jyesta',
    date: '10 June 2026 – 10 August 2026',
    extra: 'Certificate issued: 12 August 2026',
    type: 'Internship completion certificate',
    image: '/images/certificates/jyesta-internship.png',
    color: 'blue',
  },
  {
    title: 'DEMUX 3.0',
    org: 'Year Zero, B V Raju Institute of Technology',
    date: '13–14 August 2026',
    extra: '24-hour national-level hackathon',
    type: 'Certificate of Participation',
    image: '/images/certificates/demux-3.png',
    color: 'red',
  },
  {
    title: 'TechSprint',
    org: 'Google Developer Group on Campus',
    date: '8 January 2026',
    extra: 'Siddhartha Academy of Higher Education',
    type: 'Certificate of Participation',
    image: '/images/certificates/techsprint.png',
    color: 'yellow',
  },
  {
    title: 'Git Bash 2026',
    org: 'Microsoft Learn Student Community',
    date: '22 March 2026',
    extra: 'Siddhartha Academy of Higher Education',
    type: 'Certificate of Participation',
    image: '/images/certificates/git-bash-2026.png',
    color: 'green',
  },
  {
    title: 'Battle of Brains',
    org: 'Details to be added',
    date: 'Date to be added',
    extra: '',
    type: 'Certificate details pending',
    image: null,
    color: 'blue',
  },
]
