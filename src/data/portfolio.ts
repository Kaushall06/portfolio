/**
 * Single source of truth for portfolio content.
 * Add certificates, achievements, projects and hackathons here — components
 * render whatever exists and gracefully handle empty/placeholder entries.
 */

// PDFs live in /public so they resolve on any server (local dev included).
const resumePdf = { url: "/Kaushal_Bhalerao_Resume_Main.pdf" };
const metaCert = { url: "/certs/Meta_Frontend_Development.pdf" };
const googleCert = { url: "/certs/Google_Foundation_of_cybersecurity.pdf" };
const cppCert = { url: "/certs/Coursera_MDSX8PVN8SE9.pdf" };
const osCert = { url: "/certs/Main.pdf" };
const deloitteCert = { url: "/certs/Deloitte_Cyber_Security.pdf" };
const cssCert = { url: "/certs/Hacker_Rank_CSS_Certificate_basic.pdf" };
const sihCert = { url: "/certs/SIH_2026_Certificate_Kaushal_Bhalerao.pdf" };
const inceptiaCert = { url: "/certs/Inceptia.pdf" };
const campusCrewCert = { url: "/certs/CampusCrew.pdf" };


export const personalInfo = {
  name: "Kaushal Bhalerao",
  initials: "KB",
  role: "Computer Science Student • Frontend Developer • UI/UX Enthusiast",
  headline: "I build digital experiences that turn ideas into products.",
  intro:
    "Computer Science student passionate about frontend development, AI/ML, Python, UI/UX, and building innovative technology solutions through projects, hackathons, and continuous learning.",
  statement:
    "I enjoy taking a real-world problem, understanding the people affected by it, designing a solution, and turning that idea into a working product — recently exploring AI/ML and building with Python.",
  availability: "Open to internships & opportunities",
  email: "bhaleraokaushal06@gmail.com",
  resumeUrl: resumePdf.url,
};

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/Kaushall06", icon: "github" as const },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kaushal-bhalerao-72541332b", icon: "linkedin" as const },
  { label: "Email", href: `mailto:${personalInfo.email}`, icon: "mail" as const },
];

export const aboutCards = [
  {
    emoji: "💻",
    title: "Developer",
    text: "Building responsive and interactive web experiences with React, and backend logic with Python.",
  },
  { emoji: "🎨", title: "Designer", text: "Focused on clean interfaces and user experience." },
  { emoji: "🚀", title: "Builder", text: "Turning ideas into functional prototypes, from scripts to full apps." },
  {
    emoji: "🌍",
    title: "Problem Solver",
    text: "Interested in AI/ML and technology that creates real-world impact.",
  },
];

export const aboutInterests = [
  "Software development",
  "Frontend engineering",
  "UI/UX",
  "AI & Machine Learning",
  "Python development",
  "Hackathons",
  "Real-world problem solving",
];

export type Skill = {
  name: string;
  category: string;
  description: string;
  projects: string[];
};

export const skillCategories: { category: string; skills: Skill[] }[] = [
  {
    category: "Frontend",
    skills: [
      {
        name: "HTML",
        category: "Frontend",
        description: "Semantic, accessible markup as the base of every interface.",
        projects: ["Rail Chikitsak", "Peer Skill Exchange"],
      },
      {
        name: "CSS",
        category: "Frontend",
        description: "Layout, responsive systems and motion without heavy libraries.",
        projects: ["Peer Skill Exchange"],
      },
      {
        name: "JavaScript",
        category: "Frontend",
        description: "Interaction logic, state handling and browser APIs.",
        projects: ["Rail Chikitsak"],
      },
      {
        name: "React",
        category: "Frontend",
        description: "Component-driven UIs with reusable, composable pieces.",
        projects: ["Rail Chikitsak", "Peer Skill Exchange"],
      },
      {
        name: "Tailwind CSS",
        category: "Frontend",
        description: "Design-token driven styling and fast UI iteration.",
        projects: ["Peer Skill Exchange"],
      },
    ],
  },
  {
    category: "Programming",
    skills: [
      {
        name: "Python",
        category: "Programming",
        description: "Scripting, data handling and AI-assisted prototypes.",
        projects: ["Rail Chikitsak"],
      },
      {
        name: "Java",
        category: "Programming",
        description: "Object-oriented fundamentals and problem solving.",
        projects: [],
      },
      {
        name: "C++",
        category: "Programming",
        description: "Data structures, algorithms and core CS foundations.",
        projects: [],
      },
    ],
  },
  {
    category: "Backend & Database",
    skills: [
      {
        name: "Django",
        category: "Backend & Database",
        description: "Server-side application logic and rapid API development.",
        projects: ["Peer Skill Exchange"],
      },
      {
        name: "REST APIs",
        category: "Backend & Database",
        description: "Designing and consuming clean HTTP interfaces.",
        projects: ["Rail Chikitsak"],
      },
      {
        name: "SQL",
        category: "Backend & Database",
        description: "Relational queries, joins and schema design.",
        projects: ["Peer Skill Exchange"],
      },
      {
        name: "DBMS",
        category: "Backend & Database",
        description: "Normalisation, indexing and transactional thinking.",
        projects: [],
      },
    ],
  },
  {
    category: "Tools",
    skills: [
      {
        name: "Git",
        category: "Tools",
        description: "Branching, versioning and clean commit history.",
        projects: ["Rail Chikitsak", "Peer Skill Exchange"],
      },
      {
        name: "GitHub",
        category: "Tools",
        description: "Collaboration, pull requests and project hosting.",
        projects: ["Rail Chikitsak"],
      },
      {
        name: "VS Code",
        category: "Tools",
        description: "Daily driver, tuned for fast iteration and debugging.",
        projects: [],
      },
      {
        name: "Jira",
        category: "Tools",
        description: "Sprint planning and issue tracking in team projects.",
        projects: [],
      },
    ],
  },
  {
    category: "Design",
    skills: [
      {
        name: "UI/UX",
        category: "Design",
        description: "Turning user needs into clear, usable interfaces.",
        projects: ["Rail Chikitsak", "Peer Skill Exchange"],
      },
      {
        name: "Responsive Design",
        category: "Design",
        description: "Interfaces that hold up from mobile to widescreen.",
        projects: ["Peer Skill Exchange"],
      },
      {
        name: "Wireframing",
        category: "Design",
        description: "Low-fidelity structure before pixels.",
        projects: [],
      },
      {
        name: "Prototyping",
        category: "Design",
        description: "Clickable flows to validate ideas quickly.",
        projects: ["Rail Chikitsak"],
      },
      {
        name: "User-centered Design",
        category: "Design",
        description: "Designing around the people affected by the problem.",
        projects: ["Rail Chikitsak"],
      },
    ],
  },
];

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  skills: string[];
  fileUrl?: string;
  verifyUrl?: string;
  placeholder?: boolean;
};

export const certifications: Certification[] = [
  {
    id: "meta-frontend",
    title: "Introduction to Front-End Development",
    issuer: "Meta · Coursera",
    issued: "Apr 2025",
    credentialId: "LZRKS3KJKALW",
    skills: ["HTML", "CSS", "JavaScript", "UI Basics"],
    fileUrl: metaCert.url,
    verifyUrl: "https://coursera.org/verify/LZRKS3KJKALW",
  },
  {
    id: "google-cybersecurity",
    title: "Foundations of Cybersecurity",
    issuer: "Google · Coursera",
    issued: "Nov 2024",
    credentialId: "XR9B9MTR0Q18",
    skills: ["Security Fundamentals", "Risk Management"],
    fileUrl: googleCert.url,
    verifyUrl: "https://coursera.org/verify/XR9B9MTR0Q18",
  },
  {
    id: "coursera-cpp",
    title: "Programming with C++",
    issuer: "Simplilearn · Coursera",
    issued: "Feb 2025",
    credentialId: "MDSX8PVN8SE9",
    skills: ["C++", "OOP", "Problem Solving"],
    fileUrl: cppCert.url,
    verifyUrl: "https://coursera.org/verify/MDSX8PVN8SE9",
  },
  {
    id: "intro-os",
    title: "Introduction to Operating Systems (Specialization, 4 courses)",
    issuer: "Codio · Coursera",
    issued: "Aug 2025",
    credentialId: "S0FQT861U4NQ",
    skills: ["Virtualization", "Memory Management", "Concurrency", "Persistence"],
    fileUrl: osCert.url,
    verifyUrl: "https://coursera.org/verify/specialization/S0FQT861U4NQ",
  },
  {
    id: "deloitte-cyber",
    title: "Cyber Job Simulation",
    issuer: "Deloitte · Forage",
    issued: "Jun 2025",
    credentialId: "zAwxz4hh8RyCg8RYM",
    skills: ["Cybersecurity", "Incident Analysis"],
    fileUrl: deloitteCert.url,
  },
  {
    id: "hackerrank-css",
    title: "CSS (Basic) Skill Certification",
    issuer: "HackerRank",
    issued: "Mar 2025",
    skills: ["CSS", "Responsive Layout"],
    fileUrl: cssCert.url,
  },
  {
    id: "sih-2026",
    title: "Smart India Internal Hackathon 2026 — Participation",
    issuer: "Pimpri Chinchwad University, Pune",
    issued: "Aug 2026",
    skills: ["Teamwork", "Rapid Prototyping", "Problem Solving"],
    fileUrl: sihCert.url,
  },
  {
    id: "inceptia-hackathon",
    title: "Inceptia Hackathon — Presentation Submission Round Participation",
    issuer: "PCCOE&R, Pimpri-Chinchwad, Pune",
    issued: "2026",
    skills: ["Ideation", "Pitching", "Team Collaboration"],
    fileUrl: inceptiaCert.url,
  },
  {
    id: "campuscrew-100k",
    title: "CampusCrew 100K Milestone Honor",
    issuer: "CampusCrew",
    issued: "Jun 2026",
    skills: ["Community", "Student Leadership"],
    fileUrl: campusCrewCert.url,
  },
];



export type Achievement = {
  id: string;
  title: string;
  org: string;
  date: string;
  description: string;
  category: string;
  emoji: string;
  proofUrl?: string;
  placeholder?: boolean;
};

/** Add real achievements here — never fabricate recognitions. */
export const achievements: Achievement[] = [
  {
    id: "ach-1",
    title: "Hackathon participation — add details",
    org: "Event / organizer",
    date: "Date",
    description: "Add the problem statement tackled and the outcome of the event.",
    category: "Hackathon",
    emoji: "🏆",
    placeholder: true,
  },
  {
    id: "ach-2",
    title: "Project milestone — add details",
    org: "College / self-driven",
    date: "Date",
    description: "Add what was shipped and who it was built for.",
    category: "Project",
    emoji: "🚀",
    placeholder: true,
  },
  {
    id: "ach-3",
    title: "Presentation / pitch — add details",
    org: "Event / organizer",
    date: "Date",
    description: "Add the idea presented and the audience it was pitched to.",
    category: "Presentation",
    emoji: "🎤",
    placeholder: true,
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  impact: string;
  flow: string[];
  categories: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    id: "rail-chikitsak",
    title: "Rail Chikitsak",
    subtitle: "AI-Assisted Railway Medical Emergency Response",
    problem:
      "Medical emergencies on long-distance trains are hard to report: passengers don't know who to contact, where they are, or how to describe the situation quickly.",
    solution:
      "Rail Chikitsak provides passengers with a one-tap medical SOS system that collects emergency context, triages it with AI, identifies the train and location, and routes the case to a medical responder.",
    features: [
      "One-tap medical SOS",
      "Emergency information collection",
      "Symptoms and emergency type",
      "Age, coach and seat information",
      "AI-assisted emergency triage",
      "Train / location identification",
      "Medical responder notification",
      "Automatic escalation when no responder accepts the case",
    ],
    tech: ["React", "JavaScript", "Python", "REST APIs", "UI/UX"],
    impact:
      "Turns a panicked, unstructured moment into a structured, routed request — reducing the time between an incident and a trained responder acknowledging it.",
    flow: ["Passenger", "SOS", "AI Triage", "Location", "Medical Responder", "Escalation"],
    categories: ["AI", "Frontend", "Hackathon", "UI/UX"],
  },
  {
    id: "peer-skill-exchange",
    title: "Peer Skill Exchange",
    subtitle: "Learn. Teach. Connect.",
    problem:
      "Students hold complementary skills but have no structured way to find each other — knowledge stays locked inside individual friend circles.",
    solution:
      "A platform where students publish what they can teach and what they want to learn, and a matching layer connects complementary pairs into real learning sessions.",
    features: [
      "Student profiles",
      "Skills and learning interests",
      "Smart skill matching",
      "Search and discovery",
      "Connections and requests",
      "Learning sessions",
      "Reviews and feedback",
    ],
    tech: ["React", "Django", "SQL", "Tailwind CSS", "Responsive Design"],
    impact:
      "Makes peer learning discoverable and reciprocal instead of accidental, with feedback closing the loop on session quality.",
    flow: ["I can teach", "You can learn", "Smart Match", "Exchange Skills"],
    categories: ["Full Stack", "Frontend", "UI/UX"],
  },
];

export const projectFilters = [
  "All",
  "Frontend",
  "AI",
  "UI/UX",
  "Hackathon",
  "Full Stack",
];

export type ProofItem = {
  tech: string;
  projects: number;
  certifications: number;
  repositories: number;
};

export const proofOfWork: ProofItem[] = [
  { tech: "React", projects: 3, certifications: 0, repositories: 0 },
  { tech: "JavaScript", projects: 2, certifications: 0, repositories: 0 },
  { tech: "Python", projects: 2, certifications: 0, repositories: 0 },
  { tech: "Tailwind CSS", projects: 2, certifications: 0, repositories: 0 },
  { tech: "Django", projects: 1, certifications: 0, repositories: 0 },
  { tech: "SQL", projects: 1, certifications: 0, repositories: 0 },
  { tech: "UI/UX", projects: 2, certifications: 0, repositories: 0 },
];

export type Hackathon = {
  id: string;
  event: string;
  problem: string;
  solution: string;
  role: string;
  tech: string[];
  team: string;
  result?: string;
  projectId?: string;
  link?: string;
  placeholder?: boolean;
};

export const hackathons: Hackathon[] = [
  {
    id: "hack-1",
    event: "Railway innovation hackathon — add event name",
    problem: "Medical emergencies on trains lack a fast, structured reporting path.",
    solution: "Rail Chikitsak — one-tap SOS with AI triage and responder routing.",
    role: "Frontend & UI/UX",
    tech: ["React", "JavaScript", "Python", "UI/UX"],
    team: "Team project",
    projectId: "rail-chikitsak",
    placeholder: true,
  },
];

export const hackathonProcess = ["Problem", "Research", "Idea", "Prototype", "Build", "Pitch"];

export const uxProcess = [
  "Research",
  "Understand",
  "Wireframe",
  "Design",
  "Prototype",
  "Test",
  "Improve",
];

export const uxCapabilities = [
  { title: "User Research", text: "Talking to the people who actually live with the problem." },
  { title: "User Flow", text: "Mapping the shortest honest path to the user's goal." },
  { title: "Wireframing", text: "Structure and hierarchy before any visual polish." },
  { title: "UI Design", text: "Consistent type, spacing and colour systems." },
  { title: "Prototyping", text: "Clickable flows that can be tested, not just admired." },
  { title: "Usability Testing", text: "Watching where people hesitate, then removing it." },
  { title: "Responsive Design", text: "One system that adapts from phone to desktop." },
];

export const journey = [
  { phase: "Starting", text: "Learning programming fundamentals." },
  { phase: "Exploring", text: "Learning web development and different technologies." },
  { phase: "Building", text: "Creating real projects." },
  { phase: "Competing", text: "Participating in hackathons and solving real-world problems." },
  { phase: "Growing", text: "Learning UI/UX, AI, and modern development practices." },
];

export type Repo = {
  name: string;
  description: string;
  language: string;
  url?: string;
  placeholder?: boolean;
};

export const github = {
  profileUrl: "https://github.com/Kaushall06",
  username: "Kaushall06",
  repos: [
    {
      name: "rail-chikitsak",
      description: "AI-assisted railway medical emergency response.",
      language: "JavaScript",
      placeholder: true,
    },
    {
      name: "peer-skill-exchange",
      description: "Student skill exchange and matching platform.",
      language: "Python",
      placeholder: true,
    },
  ] as Repo[],
  languages: ["JavaScript", "Python", "Java", "C++"],
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Projects", href: "#projects" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Contact", href: "#contact" },
];
