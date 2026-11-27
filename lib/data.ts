export interface ProjectLink {
  readonly label: string;
  readonly href: string;
  readonly demo?: boolean;
}

export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly proofPoints?: readonly string[];
  readonly tech: string;
  readonly tags: readonly string[];
  readonly github: string;
  readonly links?: readonly ProjectLink[];
  readonly images?: readonly string[];
  readonly imageAlts?: readonly string[];
  readonly pipeline?: readonly string[];
  readonly metric?: string;
  readonly note?: string;
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "behive",
    title: "BeHive",
    subtitle: "AI-Powered Honeybee Hive Monitoring",
    description:
      "Built an AI-enabled thermal monitoring system for honeybee colonies using ESP32, Raspberry Pi 5, LoRa, and sensors. Developed an edge-AI anomaly detection system to identify abnormal hive temperature patterns and enable data transmission.",
    proofPoints: [
      "Built an AI-enabled thermal monitoring system using ESP32, Raspberry Pi 5, LoRa, and sensors",
      "Developed an edge-AI anomaly detection system to identify abnormal hive temperature patterns",
      "Enabled telemetry transmission across TensorFlow, FastAPI, Docker, React, and Android",
    ],
    tech: "Python, Raspberry Pi, ESP32, LoRa, TensorFlow, FastAPI, Docker, React, Android",
    tags: ["Python", "Raspberry Pi 5", "ESP32", "LoRa", "TensorFlow", "FastAPI", "Docker", "React", "Android"],
    github: "https://github.com/sudhish-rithvik?tab=repositories",
    links: [
      { label: "GitHub Profile", href: "https://github.com/sudhish-rithvik?tab=repositories" },
    ],
    images: [
      "/assets/projects/project_behive.png",
    ],
    imageAlts: [
      "BeHive AI-Powered Honeybee Hive Monitoring dashboard preview",
    ],
    metric: "IEEE HardwAIre Finalist · Edge-AI thermal anomaly detection",
  },
  {
    id: "alphatime",
    title: "AlphaTime",
    subtitle: "AI-Powered Stock Market Entry Assistant",
    description:
      "Built an AI stock analysis platform combining market news, technical indicators, and sentiment analysis. Developed AI Entry Scoring and VWAP-based monitoring for BUY/WAIT/AVOID recommendations.",
    proofPoints: [
      "Combined market news, technical indicators, and sentiment analysis in one engine",
      "Developed AI Entry Scoring and VWAP-based monitoring",
      "Delivered real-time BUY / WAIT / AVOID entry recommendations",
    ],
    tech: "Python, FastAPI, React.js, PostgreSQL, Scikit-learn",
    tags: ["Python", "FastAPI", "React.js", "PostgreSQL", "Scikit-learn"],
    github: "https://github.com/sudhish-rithvik?tab=repositories",
    links: [
      { label: "GitHub Profile", href: "https://github.com/sudhish-rithvik?tab=repositories" },
    ],
    images: [
      "/assets/projects/project_alphatime.png",
    ],
    imageAlts: [
      "AlphaTime AI-Powered Stock Market Entry Assistant dashboard preview",
    ],
    metric: "AI Entry Scoring · VWAP monitoring · BUY/WAIT/AVOID signals",
  },
  {
    id: "fintrust",
    title: "FinTrust",
    subtitle: "Privacy-First Data Sharing Platform",
    description:
      "Built a privacy-first data sharing platform with Python, Flask, ReactJS, and MySQL for secure, consent-based data exchange. Ensured compliance with GDPR, PSD2, and CCPA while enhancing real-time fraud detection.",
    proofPoints: [
      "Built secure, consent-based data exchange with Python, Flask, ReactJS, and MySQL",
      "Ensured regulatory compliance with GDPR, PSD2, and CCPA",
      "Enhanced real-time fraud detection across REST API workflows",
    ],
    tech: "Python, Flask, ReactJS, MySQL, REST APIs",
    tags: ["Python", "Flask", "ReactJS", "MySQL", "REST APIs"],
    github: "https://github.com/sudhish-rithvik/Fintrust-payment-gateway",
    links: [
      { label: "View Source", href: "https://github.com/sudhish-rithvik/Fintrust-payment-gateway" },
    ],
    images: [
      "/assets/projects/project_fintrust.png",
    ],
    imageAlts: [
      "FinTrust Privacy-First Data Sharing Platform preview",
    ],
    metric: "GDPR / PSD2 / CCPA compliant · Real-time fraud detection",
  },
  {
    id: "ai-billing",
    title: "AI Automated Billing System",
    subtitle: "Smart Edge-Vision Retail Checkout",
    description:
      "Selected for Sony Aitrios Hackathon 2025; built prototype using Python, React, MongoDB, Raspberry Pi, and IMX500. Implemented AI-based product detection, live invoicing, QR generation, and payment gateway for seamless transactions.",
    proofPoints: [
      "Selected for Sony AITRIOS Hackathon 2025 (Top 7)",
      "Built prototype using Python, React, MongoDB, Raspberry Pi, and Sony IMX500",
      "Implemented AI product detection, live invoicing, QR generation, and payment gateway",
    ],
    tech: "React + Vite, JavaScript, Python, MongoDB",
    tags: ["React + Vite", "JavaScript", "Python", "MongoDB", "Raspberry Pi", "IMX500"],
    github: "https://github.com/sudhish-rithvik/AI-Automated-Billing-System",
    links: [
      { label: "View Source", href: "https://github.com/sudhish-rithvik/AI-Automated-Billing-System" },
    ],
    images: [
      "/assets/projects/project_aibilling.png",
    ],
    imageAlts: [
      "AI Automated Billing System prototype preview",
    ],
    metric: "Top 7 (Sony AITRIOS Hackathon 2025) · Edge IMX500 checkout",
  },
  {
    id: "transport-optimizer",
    title: "Transport Optimizer Rural Areas",
    subtitle: "AI-Driven Public Transit Optimization",
    description:
      "Comprehensive full-stack web application designed to optimize public transportation in rural areas. The system leverages AI and ML predictions to provide bus scheduling, route optimization, and passenger demand forecasting.",
    proofPoints: [
      "Built a full-stack web application to optimize public transportation in rural areas",
      "Leveraged AI and ML predictions for passenger demand forecasting",
      "Provided automated bus scheduling and dynamic route optimization",
    ],
    tech: "React, JavaScript, HTML, CSS, Python, MongoDB",
    tags: ["React", "JavaScript", "HTML", "CSS", "Python", "MongoDB"],
    github: "https://github.com/sudhish-rithvik/Transport-Optimizer-Rural-Areas",
    links: [
      { label: "View Source", href: "https://github.com/sudhish-rithvik/Transport-Optimizer-Rural-Areas" },
    ],
    images: [
      "/assets/projects/project_transport.png",
    ],
    imageAlts: [
      "Transport Optimizer Rural Areas platform preview",
    ],
    metric: "ML demand forecasting · Bus scheduling & route optimization",
  },
];

export const FEATURED_PROJECTS: readonly ProjectItem[] = PROJECTS;
export const SECONDARY_PROJECTS: readonly ProjectItem[] = [];

export interface ExperienceRole {
  readonly title: string;
  readonly type?: string;
  readonly period: string;
}

export interface ExperienceEntry {
  readonly id: string;
  readonly company: string;
  readonly duration: string;
  readonly logo: string;
  readonly roles: readonly ExperienceRole[];
  readonly details: string;
}

export const EXPERIENCES: readonly ExperienceEntry[] = [
  {
    id: "fintech-coe",
    company: "FinTech Centre of Excellence · COE-Chennai Institute of Technology",
    duration: "Jul 2025 – Present · 1 yr 5 mos",
    logo: "/assets/logos/logo_cit.png",
    roles: [
      { title: "Developer", type: "Full-time", period: "Jul 2025 – Present · 1 yr 5 mos" },
    ],
    details: "Chennai, Tamil Nadu, India · On-site",
  },
  {
    id: "picabord",
    company: "PICABORD Technologies (Pvt.) Ltd.",
    duration: "Dec 2025 – Sep 2026 · 10 mos",
    logo: "/assets/logos/logo_picabord_v2.png",
    roles: [
      { title: "Project Lead", type: "Internship", period: "Dec 2025 – Sep 2026 · 10 mos" },
    ],
    details: "Chennai, Tamil Nadu, India · Hybrid",
  },
  {
    id: "coffee-houses",
    company: "Coffee Houses CIT",
    duration: "Sep 2024 – Sep 2026 · 2 yrs 1 mo",
    logo: "/assets/logos/logo_coffeehouses.jpg",
    roles: [
      { title: "Secretary", period: "Aug 2025 – Sep 2026 · 1 yr 2 mos" },
      { title: "Media and Designing Lead", period: "Mar 2025 – Aug 2025 · 6 mos" },
      { title: "Designer", period: "Sep 2024 – Mar 2025 · 7 mos" },
    ],
    details: "Chennai, Tamil Nadu, India",
  },
  {
    id: "flex",
    company: "Flex",
    duration: "Nov 2025 – Dec 2025 · 2 mos",
    logo: "/assets/logos/logo_flex.png",
    roles: [
      { title: "AIML Developer", type: "Internship", period: "Nov 2025 – Dec 2025 · 2 mos" },
    ],
    details: "Chennai, Tamil Nadu, India · On-site",
  },
  {
    id: "rane-group",
    company: "Rane Group",
    duration: "Apr 2025 – May 2025 · 2 mos",
    logo: "/assets/logos/logo_rane_v2.png",
    roles: [
      { title: "Software Engineer", type: "Internship", period: "Apr 2025 – May 2025 · 2 mos" },
    ],
    details: "Chennai, Tamil Nadu, India · On-site",
  },
] as const;

export const EDUCATION = {
  institution: "Chennai Institute of Technology",
  degree: "Bachelor of Engineering (B.E) - Computer Science and Engineering",
  period: "2024 – 2028",
  logo: "/assets/logos/logo_cit.png",
  description:
    "Focusing on core computer science, software engineering, data structures, AI/ML, and edge systems.",
} as const;

export const VOLUNTEERING = [
  { role: "Vice President", org: "Coffee Houses - The Literature Club, CIT" },
  { role: "Web/App Development Team", org: "Takshashila'26 · National Techno Cultural Festival" },
  { role: "Event Coordinator", org: "Hackerz'25 · National Level Technical Symposium" },
] as const;

export const ACHIEVEMENTS = [
  {
    id: "ach-ieee-hardwaire",
    status: "Top 10 Worldwide / Second Nationwide",
    title: "IEEE HardwAIre Challenge",
    subtitle: "IEEE Hart",
    description:
      "BeHive: AI-powered system for real-time beehive health monitoring and early anomaly detection.",
    tags: ["Edge AI", "ESP32", "Raspberry Pi 5", "LoRa"],
  },
  {
    id: "ach-sony-aitrios",
    status: "Top 7",
    title: "Sony AITRIOS Hackathon",
    subtitle: "Sony · AITRIOS · IITM Pravartak · Nasscom Deeptech · Cunomial",
    description:
      "Smart AI Automated Billing System (Top 7). Edge-vision checkout using Raspberry Pi, IMX500, React, and MongoDB.",
    tags: ["Sony IMX500", "Raspberry Pi", "React", "MongoDB"],
  },
  {
    id: "ach-imobilothon",
    status: "Finalist · Top 25",
    title: "i.Mobilothon 5.0",
    subtitle: "Volkswagen Group Digital Solutions [India]",
    description:
      "DriveSync: Connecting vehicles to protect every road user. Stood as Finalist (Top 25).",
    tags: ["Mobility", "Connected Vehicles", "Safety"],
  },
  {
    id: "ach-mumbaihacks",
    status: "Finalist",
    title: "MumbaiHacks 2025",
    subtitle: "MumbaiHacks · Tech Entrepreneurs Association of Mumbai · Made in Mumbai",
    description:
      "Sentinel Trust: banking-security architecture for Zero-Trust Digital Banking (Finalist).",
    tags: ["Zero-Trust", "FinTech", "API Security"],
  },
] as const;

export interface SkillEntry {
  readonly name: string;
  readonly code: string;
  readonly category: "Languages" | "Frameworks & AI" | "Databases & Edge" | "Concepts & Tools";
}

export const SKILLS_CATALOG: readonly SkillEntry[] = [
  { name: "Python", code: "PY", category: "Languages" },
  { name: "Java", code: "JV", category: "Languages" },
  { name: "JavaScript", code: "JS", category: "Languages" },
  { name: "C++", code: "C+", category: "Languages" },
  { name: "SQL", code: "SQ", category: "Languages" },

  { name: "React.js", code: "RE", category: "Frameworks & AI" },
  { name: "Node.js", code: "ND", category: "Frameworks & AI" },
  { name: "Flask", code: "FL", category: "Frameworks & AI" },
  { name: "FastAPI", code: "FA", category: "Frameworks & AI" },
  { name: "PyTorch", code: "PT", category: "Frameworks & AI" },
  { name: "TensorFlow", code: "TF", category: "Frameworks & AI" },
  { name: "Scikit-learn", code: "SK", category: "Frameworks & AI" },
  { name: "OpenCV", code: "CV", category: "Frameworks & AI" },
  { name: "Tesseract OCR", code: "OC", category: "Frameworks & AI" },

  { name: "MySQL", code: "MY", category: "Databases & Edge" },
  { name: "MongoDB", code: "MG", category: "Databases & Edge" },
  { name: "SQLite", code: "SL", category: "Databases & Edge" },
  { name: "Supabase", code: "SB", category: "Databases & Edge" },
  { name: "Docker", code: "DK", category: "Databases & Edge" },
  { name: "ESP32", code: "ES", category: "Databases & Edge" },
  { name: "Raspberry Pi", code: "RP", category: "Databases & Edge" },
  { name: "LoRa", code: "LR", category: "Databases & Edge" },

  { name: "DSA", code: "DS", category: "Concepts & Tools" },
  { name: "OOP", code: "OO", category: "Concepts & Tools" },
  { name: "DBMS", code: "DB", category: "Concepts & Tools" },
  { name: "API Security", code: "AS", category: "Concepts & Tools" },
  { name: "OAuth", code: "OA", category: "Concepts & Tools" },
  { name: "Git", code: "GT", category: "Concepts & Tools" },
  { name: "GitHub", code: "GH", category: "Concepts & Tools" },
  { name: "Leadership", code: "LD", category: "Concepts & Tools" },
  { name: "Problem Solving", code: "PS", category: "Concepts & Tools" },
  { name: "Technical Communication", code: "TC", category: "Concepts & Tools" },
] as const;

export type ExperienceItem = (typeof EXPERIENCES)[number];
export type AchievementItem = (typeof ACHIEVEMENTS)[number];
