import { PROJECT_GITHUB_URLS } from "./projectsConfig";

/**
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * ---------------------------------------------------------------------------
 * Edit this file to update your personal details, links, profile photo,
 * resume PDF path, projects, certifications, and contact form endpoint.
 */

export const PERSONAL_INFO = {
  name: "Vankat Vamsi Buddi",
  initials: "VB",
  role: "Cybersecurity Student | Software Developer | Tech Enthusiast",
  availability: "Open to Internship Opportunities",
  location: "India",
  college: "KL University",
  degree: "B.Tech – Cybersecurity",
  expectedGraduation: "2029",
  cgpa: "8.91",
  phone: "9827500473",
  phoneHref: "tel:+919827500473",
  email: "vankatvamsi07@gmail.com",
  emailHref: "mailto:vankatvamsi07@gmail.com",

  /**
   * PROFILE PHOTO:
   * 1. Place your photo inside the `public/` folder (e.g., `public/profile.jpg`).
   * 2. Change `profileImage` below from `null` to `"/profile.jpg"`.
   */
  profileImage: `${import.meta.env.BASE_URL}profile.jpg`,
  profileImageAlt: "Vankat Vamsi Buddi portrait",

  /**
   * RESUME PDF:
   * 1. Place your final resume PDF at `public/resume.pdf`.
   * 2. Set `resumeAvailable` to `true` (or keep `resumePath: "/resume.pdf"`).
   */
  resumePath: `${import.meta.env.BASE_URL}resume.pdf`,
  resumeFileName: "Vankat_Vamsi_Buddi_Resume.pdf",
  resumeAvailable: true,

  /**
   * SOCIAL LINKS (Editable Placeholders):
   * Replace the `url` values with your actual GitHub and LinkedIn profiles
   * and set `isPlaceholder: false`.
   */
  socials: {
    github: {
      label: "GitHub",
      url: "https://github.com/Vankatvamsi",
      isPlaceholder: false,
    },
    linkedin: {
      label: "LinkedIn",
      url: "https://linkedin.com/in/your-linkedin-username",
      isPlaceholder: true,
    },
  },
};

export const HERO_CONTENT = {
  heading: "Hi, I'm Vankat Vamsi Buddi.",
  subheading: "Building technology. Solving problems. Exploring cybersecurity.",
  supportingText:
    "Cybersecurity undergraduate passionate about software engineering, intelligent applications, and practical problem-solving.",
  highlights: [
    "Cybersecurity Undergraduate",
    "Software Developer",
    "Machine Learning Explorer",
    "Problem Solver",
  ],
};

export const ABOUT_CONTENT = {
  intro:
    "I am a Cybersecurity undergraduate passionate about software development, problem-solving, machine learning, and building practical technology solutions. I enjoy exploring new technologies, developing useful applications, and solving real-world engineering challenges.",
  paragraphs: [
    "Currently pursuing my B.Tech in Cybersecurity at KL University, I combine a strong foundation in core computer science—data structures, algorithms, and systems—with hands-on software engineering.",
    "Beyond security fundamentals, I actively build across backend services, command-line tooling, and machine learning applications. Whether designing structured APIs, implementing graph and dynamic programming algorithms in Java, or leading a team at Smart India Hackathon, I focus on writing clean, purposeful software.",
  ],
  academicHighlights: [
    { label: "Degree", value: "B.Tech Cybersecurity" },
    { label: "Institution", value: "KL University" },
    { label: "CGPA", value: "8.91" },
    { label: "Expected Graduation", value: "2029" },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages used for systems, algorithms, and application logic.",
    skills: ["Python", "Java", "C"],
  },
  {
    id: "web-development",
    title: "Web Development",
    description: "Frontend interfaces and lightweight Python web backends.",
    skills: ["HTML", "CSS", "JavaScript", "Flask"],
  },
  {
    id: "data-and-tools",
    title: "Data & Tools",
    description: "Data querying, intelligent modeling, and version control workflows.",
    skills: ["SQL", "Machine Learning", "Git", "GitHub"],
  },
  {
    id: "core-knowledge",
    title: "Core Knowledge",
    description: "Foundational computer science and analytical engineering skills.",
    skills: ["Data Structures and Algorithms", "Problem-Solving"],
  },
];

/**
 * FEATURED PROJECTS
 * Technology tags are strictly aligned with each project's verified scope.
 * GitHub repository URLs are managed in `src/data/projectsConfig.js`.
 */
export const PROJECTS = [
  {
    id: "heatshield-ai",
    title: "HEATSHIELD AI",
    category: "Machine Learning & Analytics",
    summary:
      "Machine-learning project focused on identifying urban heat-risk patterns and supporting data-driven analysis of heat exposure and mitigation.",
    details: [
      "Applies machine learning to analyze urban heat-risk patterns across spatial and environmental indicators.",
      "Supports data-driven evaluation of heat exposure and potential mitigation strategies.",
      "Presented as Team Leader during the Smart India Hackathon.",
    ],
    tags: ["Machine Learning", "Data Analysis"],
    visualType: "heatshield",
    accent: "#EA580C",
    githubUrl: PROJECT_GITHUB_URLS["heatshield-ai"],
  },
  {
    id: "smartfactory",
    title: "SMARTFACTORY",
    category: "Algorithms & Industrial Analytics",
    summary:
      "Java-based industrial production analytics platform applying string matching, dynamic programming, and graph algorithms to machine and workflow analysis.",
    details: [
      "Built in Java to model and analyze industrial production machines and operational workflows.",
      "Applies string matching, dynamic programming, and graph algorithms to evaluate production sequences and dependencies.",
    ],
    tags: ["Java", "Dynamic Programming", "Graph Algorithms", "String Matching"],
    visualType: "smartfactory",
    accent: "#D97706",
    githubUrl: PROJECT_GITHUB_URLS.smartfactory,
  },
  {
    id: "shellforge",
    title: "SHELLFORGE",
    category: "Linux & CLI Learning",
    summary:
      "Interactive shell and CLI learning project focused on Linux command-line workflows, task execution, and guided problem-solving.",
    details: [
      "Provides an interactive environment for practicing Linux command-line workflows and task execution.",
      "Encourages structured, guided problem-solving inside shell-based environments.",
    ],
    tags: ["Linux", "Shell / CLI", "Task Execution"],
    visualType: "shellforge",
    accent: "#0F766E",
    githubUrl: PROJECT_GITHUB_URLS.shellforge,
  },
  {
    id: "crond",
    title: "CROND",
    category: "Systems & Task Scheduling",
    summary:
      "Task-scheduling daemon project for defining, triggering, and managing recurring jobs.",
    details: [
      "Implements a background scheduling daemon architecture for recurring job definitions.",
      "Handles job registration, trigger timing, and recurring execution management.",
    ],
    tags: ["Task Scheduling", "Daemon Architecture"],
    visualType: "crond",
    accent: "#B45309",
    githubUrl: PROJECT_GITHUB_URLS.crond,
  },
  {
    id: "bolosafe",
    title: "BOLOSAFE",
    category: "Safety & Communication",
    summary:
      "Safety-focused application project built around accessible communication and user protection workflows.",
    details: [
      "Designed to support clear communication and practical user safety workflows.",
      "Full source code and project documentation are available in the GitHub repository.",
    ],
    tags: ["Safety", "Communication", "Software Engineering"],
    visualType: "bolosafe",
    accent: "#C2410C",
    githubUrl: PROJECT_GITHUB_URLS.bolosafe,
  },
  {
    id: "pet-care",
    title: "PET-CARE",
    category: "Full-Stack Web Application",
    summary:
      "Web application for organizing pet-care information and routines using frontend forms and backend data handling.",
    details: [
      "Enables users to record and organize pet-care schedules and routines via clean frontend forms.",
      "Connects user input to backend data handling for structured record management.",
    ],
    tags: ["Web Application", "Frontend Forms", "Backend Data Handling"],
    visualType: "petcare",
    accent: "#E11D48",
    githubUrl: PROJECT_GITHUB_URLS["pet-care"],
  },
];

export const EDUCATION = [
  {
    id: "kl-university",
    degree: "B.Tech – Cybersecurity",
    institution: "KL Deemed to be University",
    location: "Vijayawada, Andhra Pradesh",
    period: "Expected Graduation: 2029",
    highlight: "CGPA: 8.91",
    current: true,
  },
  {
    id: "class-xii",
    degree: "Class XII (Higher Secondary)",
    institution: "Maharshi Gurukul Higher Secondary School",
    location: "Gunupur",
    period: "Completed",
    highlight: null,
    current: false,
  },
  {
    id: "class-x",
    degree: "Class X (Secondary)",
    institution: "Don Bosco English Medium School",
    location: "Muniguda",
    period: "Completed",
    highlight: null,
    current: false,
  },
];

export const CERTIFICATIONS = [
  {
    id: "nptel-dsa",
    title: "NPTEL – Data Structures and Algorithms Design",
    issuer: "IIT Kanpur",
    duration: "July–October 2026 • 12-week course",
    status: "Certificate awarded",
    verificationUrl: null, // Add your NPTEL verification URL here when ready
    certificateImage: null, // Place image in public/ and set path e.g. "/certs/nptel-dsa.png"
  },
  {
    id: "learntube-java",
    title: "Java Programming Course",
    issuer: "LearnTube",
    duration: "Course Completed",
    status: "Certificate",
    verificationUrl: null, // Add your LearnTube verification URL here when ready
    certificateImage: null, // Place image in public/ and set path e.g. "/certs/learntube-java.png"
  },
];

export const ACHIEVEMENTS = [
  {
    id: "sih-leader",
    title: "Smart India Hackathon – Team Leader",
    context: "HeatShield-AI Project",
    description:
      "Took responsibility for coordinating the team and presenting the HeatShield-AI project.",
  },
];

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

/**
 * CONTACT FORM CONFIGURATION:
 * No email backend is configured by default. To enable direct form submissions
 * without a custom backend, add a Formspree / Web3Forms endpoint URL below:
 * e.g. endpoint: "https://formspree.io/f/your-form-id"
 */
export const CONTACT_FORM_CONFIG = {
  endpoint: null,
};
