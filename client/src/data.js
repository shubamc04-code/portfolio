import {
  SiJavascript,
  SiCplusplus,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
  SiDocker,
  SiGsap,
  SiThreedotjs
} from "react-icons/si";
import {
  FaHtml5,
  FaCss3Alt,
  FaAws,
  FaMobileAlt,
  FaPlug,
  FaDatabase,
  FaProjectDiagram,
  FaSyncAlt,
  FaLock,
  FaExchangeAlt,
} from "react-icons/fa";

export const PROFILE = {
  name: "Shubham Chouhan",
  title: "Full-Stack MERN Developer",
  email: "shubhamchouhan.gcsb@gmail.com",
  phone: "+91 9399140783",
  location: "Dewas, Madhya Pradesh, India",
  github: "https://github.com/shubamc04-code",
  linkedin: "https://www.linkedin.com/in/shubham-chouhan-7b6873313/",
  resume: "/Shubham_Chouhan_Resume.pdf",
};

export const NAV = [
  "Home",
  "About",
  "Skills",
  "Tools",
  "Projects",
  "Experience",
  "Education",
  "Contact",
];

export const SKILLS = [
  {
    group: "Programming Languages",
    items: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "C++", icon: SiCplusplus, color: "#00599C" },
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
    ],
  },

  {
    group : 'Animation ' , 
    items:[
    {name: 'GSAP', icon:  SiGsap, color: "#0AE448"},
    {name: 'THREEJS', icon: SiThreedotjs, color: "#FFFFFF"},
    ],
  },
  {
    group: "Frontend Development",
    items: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Responsive Web Design", icon: FaMobileAlt, color: "#8B5CF6" },
    ],
  },
  {
    group: "Backend Development",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "REST APIs", icon: FaPlug, color: "#3B82F6" },
    ],
  },
  {
    group: "Database",
    items: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "SQL (Basic)", icon: FaDatabase, color: "#F59E0B" },
    ],
  },
  {
    group: "Core Concepts",
    items: [
      {
        name: "Data Structures & Algorithms",
        icon: FaProjectDiagram,
        color: "#3B82F6",
      },
      { name: "CRUD Operations", icon: FaSyncAlt, color: "#8B5CF6" },
      {
        name: "Authentication & Authorization",
        icon: FaLock,
        color: "#10B981",
      },
      { name: "API Integration", icon: FaExchangeAlt, color: "#F472B6" },
    ],
  },
];

export const TOOLS = [
  {
    name: "Git",
    icon: SiGit,
    color: "#F05032",
    desc: "Version control for tracking changes and branching.",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "#FFFFFF",
    desc: "Code hosting, collaboration and project history.",
  },
  {
    name: "Postman",
    icon: SiPostman,
    color: "#FF6C37",
    desc: "Testing and debugging REST APIs.",
  },
  {
    name: "Docker",
    icon: SiDocker,
    color: "#2496ED",
    desc: "Containerising apps for consistent environments.",
  },
  {
    name: "AWS",
    icon: FaAws,
    color: "#FF9900",
    desc: "Cloud fundamentals for deploying applications.",
  },
];

// TODO: replace empty live/github strings with your real URLs. Buttons stay disabled until you do.
export const PROJECTS = [
  {
    id: "spendofy",
    name: "Spendofy",
    category: "Personal Finance & Expense Tracker",
    summary:
      "Track expenses, manage transactions and understand monthly spending habits.",
    description:
      "Spendofy is a full-stack personal finance management application designed to help users track their expenses, manage transactions and understand their monthly spending habits.",
    features: [
      "Secure user authentication",
      "Transaction CRUD operations",
      "REST API development",
      "MongoDB models for users, transactions, budgets, accounts and credit cards",
      "Interactive dashboards with charts and filters",
      "Categories and monthly spending insights",
      "CSV import/export",
      "Calendar-based transaction tracking",
      "Responsive user interface",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
    live: "",
    github: "",
    image: "../Screenshot 2026-12-15 181758.png", // image: put a screenshot path like '/spendofy.webp' to replace the preview
    preview: "finance",
  },
  {
    id: "Buddyiq.Ai",
    name: "Buddyiq.Ai",
    category: "AI Interview Preparation Platform",
    summary:
      "Resume analysis and mock interviews to help candidates improve their performance.",
    description:
      "InterviewIQ is an AI-powered interview preparation platform designed to help candidates improve their interview performance through resume analysis and mock interview functionality.",
    features: [
      "AI-powered resume analysis",
      "Mock interview functionality",
      "Google OAuth authentication",
      "Protected routes",
      "Custom authentication middleware",
      "REST APIs for interviews and resume analysis",
      "Interview history",
      "Performance reports",
    ],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Google OAuth",
      "Multer",
    ],
    live: "https://buddyiq-ai-client.onrender.com/",
    github: "https://github.com/shubamc04-code/BuddyIQ.AI",
    image: "../BuddyIq.AI.png",
    preview: "interview",
  },
  {
    id: "overlay-3d-commerce",
    name: "Overlay 3D Commerce",
    category: "3D E-commerce Experience",
    summary:
      "An immersive e-commerce experience combining interactive 3D visuals with scroll-driven animations.",
    description:
      "Overlay 3D Commerce is a MERN-stack e-commerce experience featuring Three.js product visuals and GSAP-powered scroll animations for a more engaging browsing journey.",
    features: [
      "Interactive 3D product visuals with Three.js",
      "Scroll-triggered animations powered by GSAP",
      "Immersive product browsing experience",
      "React-based frontend",
      "Node.js and Express.js backend",
      "MongoDB data storage",
    ],
    stack: [
      "React.js",
      "Three.js",
      "GSAP",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
    ],
    live: "",
    github: "https://github.com/shubamc04-code/overlayx-3d-commerce",
    image: "/overlay-3d.png",
    preview: "commerce",
  },
];

export const EXPERIENCE = {
  role: "Software Training & Web Designing Intern",
  company: "JobSense",
  points: [
    "Worked on responsive web interfaces using HTML, CSS and JavaScript.",
    "Practiced API integration and debugging.",
    "Improved UI/UX implementation.",
    "Used Git and GitHub for version control and project development.",
  ],
};

export const EDUCATION = [
  {
    title: "Bachelor of Technology",
    lines: [
      "Branch: Computer Science & Engineering",
      "Mahakal Institute of Technology (MIT), Ujjain",
      "University: R.G.P.V.",
    ],
    period: "August 2022 – July 2026",
  },
  {
    title: "Higher Secondary (12th)",
    lines: ["Model Higher Secondary School, Balgarh, Dewas"],
    period: "2022",
  },
  {
    title: "Secondary (10th)",
    lines: ["High School Mendaki Dhakad, Dewas"],
    period: "2020",
  },
];

export const CERTS = [
  "Fundamentals of C and C++ Programming",
  "Web Design – HTML, CSS, JavaScript (JobSense)",
  "JavaScript – Beginners to Advanced",
];
