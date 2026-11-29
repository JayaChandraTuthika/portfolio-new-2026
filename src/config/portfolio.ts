import type {
  Certification,
  EducationEntry,
  ExperienceEntry,
  LearningGoal,
  Metric,
  Milestone,
  SkillCategory,
} from "@/types";

/* -------------------------------------------------------------------------- */
/*  CONTENT POLICY                                                            */
/*  Every fact below comes from the résumé (updated Nov 2026). Lines marked   */
/*  `REVIEW:` are phrasing written for the site — edit them in your own words. */
/*  Never add numbers, titles or employers that you cannot back up.           */
/* -------------------------------------------------------------------------- */

export const profile = {
  firstName: "Purna Sri",
  lastName: "Jayachandra",
  /** Month your professional career started — drives the "years of experience" counter. */
  experienceStart: "2023-05",
  currentRole: { title: "Full Stack Engineer", company: "Infosec K2K", since: "2024-12" },

  roles: [
    "Full Stack Developer",
    "Front-End Developer",
    "React & Next.js Developer",
    "MERN Stack Developer",
    "Angular Developer",
  ],

  // REVIEW: used by the simulated terminal (`mission`, `expertise`).
  mission: "Build fast, accessible, maintainable web experiences — from pixel to API.",
  coreStack: ["React", "Next.js", "Angular", "TypeScript", "Node.js", "Express", "PostgreSQL", "MongoDB"],

  // REVIEW: headline + tagline are site copy.
  headline: ["Crafting interfaces.", "Engineering APIs.", "Shipping what matters."],
  tagline: "From pixel-perfect UI to production-ready APIs.",
  summary:
    "Full stack developer with 3+ years of experience designing and shipping modern, responsive and high-performance web applications for fast-growing startups — React, Next.js and Angular on the front end, Node.js, Express, PostgreSQL and MongoDB behind them.",

  about: {
    // REVIEW: written from the résumé; adjust the voice to sound like you.
    intro:
      "I'm a full stack developer who cares about the details people actually feel — how an interface responds, how quickly a page loads, and how well a component holds up as a product grows.",
    body: "Over the past 3+ years I've shipped products for fast-growing startups: a multi-user LMS, a digital adoption product website, an OSINT and threat-intelligence platform, a centralised auth microservice, a football club website with its own CMS, and a digital media platform — taking features from design hand-off to production.",
    journey: [
      {
        year: "2022",
        title: "Started with MERN",
        text: "Industry Ready Certification internship at NxtWave in MERN full stack web development.",
      },
      {
        year: "2023",
        title: "Full Stack Web Developer",
        text: "DAI Labs (Gyde), Pune — worked on the Gyde website and the Kidolearning & Kidoschool LMS with Angular, React, EJS, Node.js and MongoDB.",
      },
      {
        year: "2024",
        title: "Full Stack Engineer",
        text: "Joined Infosec K2K, Hyderabad — working on Horizon, an OSINT & threat-intelligence platform, with Next.js, Node.js and PostgreSQL.",
      },
      {
        year: "2025 – now",
        title: "Platforms & services",
        text: "AUTH-MS, a centralized auth microservice, and the Morecambe FC website & CMS — Next.js, React, Express and PostgreSQL.",
      },
    ],
    // REVIEW
    philosophy:
      "Build in components, think in systems. Reusable pieces, clear contracts between front end and back end, and performance treated as a feature rather than an afterthought.",
    // REVIEW
    approach: [
      { step: "Understand", text: "Start from the user and the design intent." },
      { step: "Compose", text: "Break the UI into reusable, well-named components." },
      { step: "Integrate", text: "Wire it to clean REST APIs and a sensible data model." },
      { step: "Refine", text: "Measure, optimise and polish until it feels right." },
    ],
    // REVIEW
    interests: [
      "Reusable component systems",
      "Web performance",
      "Authentication & access control",
      "Design-to-code collaboration",
    ],
    focus:
      "Architecting and developing modern, responsive web applications with React, Next.js and JavaScript at Infosec K2K — from design hand-off to production-ready UI.",
    // REVIEW
    goals:
      "Grow as a product-minded full stack engineer — going deeper on TypeScript, Next.js and backend design so I can own features end to end.",
    strengths: [
      { title: "Pixel-perfect UI", text: "Translating designs into precise, intuitive interfaces." },
      { title: "Reusable components", text: "Scalable building blocks that keep the UI consistent." },
      { title: "Full stack integration", text: "Seamless data flow between UI and Node.js REST APIs." },
      { title: "Performance", text: "Faster, smoother experiences that keep users engaged." },
      { title: "Auth & access control", text: "Authentication, authorization and Auth.js." },
      { title: "Collaboration", text: "Partnering closely with designers and backend teams." },
    ],
    hobbies: ["Coding", "Chess", "Gym", "Badminton", "Gaming"],
    languages: ["English", "Hindi", "Telugu"],
  },
} as const;

/* -------------------------------------------------------------------------- */
/*  Experience                                                                */
/* -------------------------------------------------------------------------- */

export const experience: ExperienceEntry[] = [
  {
    id: "infosec-k2k",
    company: "Infosec K2K",
    monogram: "IK",
    role: "Full Stack Engineer",
    location: "Hyderabad, India",
    start: "2024-12",
    end: null,
    kind: "work",
    summary:
      "Architecting and developing modern, responsive web applications with React, Next.js and JavaScript in a fast-paced startup.",
    responsibilities: [
      "Architect and develop modern, responsive web applications with React, Next.js and JavaScript, taking features from design hand-off to production-ready UI.",
      "Engineer scalable, reusable UI components aligned with the latest web standards.",
      "Partner with designers and backend engineers to translate mockups into intuitive, pixel-perfect interfaces and integrate them cleanly with backend services.",
      "Optimize application performance for faster, smoother user experiences.",
    ],
    achievements: [
      "Reusable components keep the interface consistent and make new features faster to build.",
      "Performance work that drives higher user engagement.",
    ],
    stack: [
      "React",
      "Next.js",
      "JavaScript",
      "Auth.js",
      "shadcn/ui",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
    ],
    // REVIEW: add "sikh-channel" here if it was also built at Infosec K2K.
    projects: ["horizon-osint-platform", "auth-ms", "morecambe-fc"],
  },
  {
    id: "dai-labs",
    company: "DAI Labs Private Limited (Gyde)",
    monogram: "DL",
    role: "Full Stack Web Developer",
    location: "Pune, India",
    start: "2023-05",
    end: "2024-11",
    kind: "work",
    summary:
      "Built user interfaces and full stack features for Gyde's digital adoption platform and its education products.",
    responsibilities: [
      "Developed robust, scalable user interfaces with Angular, React and EJS for Gyde's digital adoption platform and its education products.",
      "Contributed to building Kidolearning & Kidoschool, a multi-user LMS featuring analytics, report card generation and certificate issuance, using Angular, Node.js and MongoDB.",
      "Built full stack features with Node.js, Express.js and REST APIs, ensuring seamless data flow between frontend and backend.",
      "Designed and implemented responsive, interactive web applications using Vanilla JavaScript and Next.js.",
    ],
    achievements: ["Played a key role in performance optimization and UX improvements across products."],
    stack: ["Angular", "React", "Next.js", "EJS", "JavaScript", "Node.js", "Express", "REST APIs", "MongoDB"],
    projects: ["kido-learning-platform", "gyde-website"],
  },
  {
    id: "nxtwave",
    company: "NxtWave Disruptive Technologies",
    monogram: "NW",
    role: "Internship · Industry Ready Certification (MERN)",
    location: "India",
    start: "2022-08",
    end: "2023-04",
    kind: "training",
    summary: "Industry Ready Certification (IRC) programme in MERN full stack web development.",
    responsibilities: [
      "Completed the Industry Ready Certification (IRC) in MERN full stack web development.",
    ],
    achievements: ["Earned the NxtWave Industry Ready Certification."],
    stack: ["MongoDB", "Express", "React", "Node.js", "JavaScript"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Skills — only what is listed on the résumé. No percentages.               */
/* -------------------------------------------------------------------------- */

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Interfaces that are responsive, accessible and fast.",
    items: [
      {
        name: "React",
        icon: "react",
        description: "Component-driven UIs with hooks and reusable building blocks.",
        usedIn: ["Infosec K2K", "DAI Labs (Gyde)", "Morecambe FC"],
      },
      {
        name: "Next.js",
        icon: "nextjs",
        description: "Production React apps with routing, rendering strategies and performance built in.",
        usedIn: ["Horizon", "Morecambe FC", "Sikh Channel", "DAI Labs (Gyde)"],
      },
      {
        name: "Angular",
        icon: "angular",
        description: "Structured, module-based application front ends.",
        usedIn: ["Kidolearning & Kidoschool", "DAI Labs (Gyde)"],
      },
      {
        name: "shadcn/ui",
        icon: "shadcn",
        description: "Accessible, composable UI components built on Radix.",
        usedIn: ["Horizon"],
      },
      {
        name: "Bootstrap",
        icon: "bootstrap",
        description: "Rapid, responsive layouts with a proven grid and components.",
        usedIn: ["Résumé skill"],
      },
      {
        name: "jQuery",
        icon: "jquery",
        description: "DOM scripting and enhancements on server-rendered pages.",
        usedIn: ["Résumé skill"],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs and services the UI can rely on.",
    items: [
      {
        name: "Node.js",
        icon: "nodejs",
        description: "JavaScript on the server for APIs, services and server-rendered views.",
        usedIn: [
          "Horizon",
          "AUTH-MS",
          "Morecambe FC",
          "Sikh Channel",
          "Kidolearning & Kidoschool",
          "Gyde website",
        ],
      },
      {
        name: "Express.js",
        icon: "express",
        description: "Routing, middleware and REST endpoints.",
        usedIn: ["Horizon", "AUTH-MS", "Morecambe FC", "Kidolearning & Kidoschool", "Gyde website"],
      },
      {
        name: "REST APIs",
        icon: "rest",
        description: "Clean request/response contracts between frontend and backend.",
        usedIn: ["Infosec K2K", "DAI Labs (Gyde)"],
      },
    ],
  },
  {
    id: "data",
    title: "Databases & ORM",
    blurb: "Data models that keep features simple to build.",
    items: [
      {
        name: "PostgreSQL",
        icon: "postgresql",
        description: "Relational database behind the newer platforms.",
        usedIn: ["Horizon", "AUTH-MS", "Morecambe FC", "Sikh Channel"],
      },
      {
        name: "MongoDB",
        icon: "mongodb",
        description: "Document database behind the MERN products.",
        usedIn: ["Kidolearning & Kidoschool", "Gyde website"],
      },
      {
        name: "Prisma ORM",
        icon: "prisma",
        description: "Type-safe database access and schema migrations.",
        usedIn: ["AUTH-MS"],
      },
      {
        name: "SQLite",
        icon: "sqlite",
        description: "Lightweight, file-based relational storage.",
        usedIn: ["Résumé skill"],
      },
    ],
  },
  {
    id: "auth",
    title: "Auth & Security",
    blurb: "Who can sign in, and what they're allowed to do.",
    items: [
      {
        name: "Auth.js (NextAuth.js)",
        icon: "authjs",
        description: "Authentication for Next.js applications.",
        usedIn: ["Horizon", "Sikh Channel"],
      },
      {
        name: "Authentication & Authorization",
        icon: "lock",
        description: "Sign-in flows and permission checks enforced on the server.",
        usedIn: ["AUTH-MS", "Horizon"],
      },
      {
        name: "Access Control",
        icon: "shieldcheck",
        description: "Configurable, role-based access across multiple applications.",
        usedIn: ["AUTH-MS"],
      },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    blurb: "The fundamentals everything else is built on.",
    items: [
      {
        name: "JavaScript",
        icon: "javascript",
        description: "Primary language across frontend and backend work.",
        usedIn: ["Infosec K2K", "DAI Labs (Gyde)"],
      },
      {
        name: "TypeScript",
        icon: "typescript",
        description: "Typed JavaScript for safer, self-documenting code.",
        usedIn: ["Résumé skill"],
      },
      { name: "HTML5", icon: "html", description: "Semantic, accessible markup.", usedIn: ["All projects"] },
      {
        name: "CSS3",
        icon: "css",
        description: "Layouts, responsive design and polish.",
        usedIn: ["All projects"],
      },
      {
        name: "Sass",
        icon: "sass",
        description: "Structured, reusable stylesheets.",
        usedIn: ["Résumé skill"],
      },
      {
        name: "EJS",
        icon: "ejs",
        description: "Server-side templates rendered by Express.",
        usedIn: ["Kidolearning & Kidoschool", "Gyde website"],
      },
      {
        name: "Python",
        icon: "python",
        description: "Scripting and general-purpose programming.",
        usedIn: ["Résumé skill"],
      },
    ],
  },
  {
    id: "tools",
    title: "Tooling",
    blurb: "The everyday workbench.",
    items: [
      {
        name: "Git & GitHub",
        icon: "github",
        description: "Version control and collaboration.",
        usedIn: ["Daily"],
      },
      { name: "VS Code", icon: "vscode", description: "Primary editor.", usedIn: ["Daily"] },
      { name: "Vite", icon: "vite", description: "Fast front-end build tooling.", usedIn: ["Morecambe FC"] },
      { name: "npm", icon: "npm", description: "Package management and scripts.", usedIn: ["Daily"] },
      {
        name: "Postman",
        icon: "postman",
        description: "Designing and testing REST APIs.",
        usedIn: ["API work"],
      },
      {
        name: "Chrome DevTools",
        icon: "chrome",
        description: "Debugging, profiling and performance work.",
        usedIn: ["Daily"],
      },
      {
        name: "Figma",
        icon: "figma",
        description: "Reading designs and collaborating with designers.",
        usedIn: ["Design hand-off"],
      },
    ],
  },
];

export const softSkills = [
  "Problem-solving",
  "Adaptability",
  "Time management",
  "Teamwork & collaboration",
  "Creativity",
] as const;

/** The tech strip under the hero. Keys from src/lib/icons.ts. */
export const marqueeTech = [
  "react",
  "nextjs",
  "angular",
  "typescript",
  "javascript",
  "nodejs",
  "express",
  "postgresql",
  "mongodb",
  "prisma",
  "shadcn",
  "html",
  "css",
  "sass",
  "ejs",
  "bootstrap",
  "jquery",
  "vite",
  "github",
  "postman",
  "figma",
] as const;

/* -------------------------------------------------------------------------- */
/*  Impact — verifiable counts only. Set value to null to hide a metric.      */
/* -------------------------------------------------------------------------- */

export const metrics: Metric[] = [
  {
    id: "years",
    label: "Years shipping production web apps",
    value: "auto-years",
    suffix: "+",
    note: "Since May 2023",
  },
  { id: "startups", label: "Product startups", value: 2, note: "DAI Labs (Gyde) · Infosec K2K" },
  {
    id: "projects",
    label: "Professional projects",
    value: 6,
    note: "Horizon · AUTH-MS · Morecambe FC · +3",
  },
  {
    id: "frameworks",
    label: "Frontend frameworks in production",
    value: 3,
    note: "React · Next.js · Angular",
  },
];

export const milestones: Milestone[] = [
  { date: "2023-05", title: "Joined DAI Labs (Gyde)", detail: "Full Stack Web Developer · Pune" },
  {
    date: "2023-09",
    title: "Began Kidolearning & Kidoschool",
    detail: "Multi-user LMS with analytics, report cards and certificates",
  },
  { date: "2024-12", title: "Joined Infosec K2K", detail: "Full Stack Engineer · Hyderabad" },
  {
    date: "2024-12",
    title: "Started Horizon",
    detail: "Real-time OSINT & cyber threat intelligence platform",
  },
  {
    date: "2025-01",
    title: "Started AUTH-MS",
    detail: "Centralized authentication & authorization microservice",
  },
  {
    date: "2025-10",
    title: "Started the Morecambe FC platform",
    detail: "Official club website with an integrated CMS",
  },
];

/* -------------------------------------------------------------------------- */
/*  Credentials                                                               */
/* -------------------------------------------------------------------------- */

export const certifications: Certification[] = [
  {
    name: "Industry Ready Certification (IRC) — MERN Full Stack Web Development",
    issuer: "NxtWave Disruptive Technologies (Internship)",
    credentialId: "2WVO9W3L2D",
    url: "https://certificates.ccbp.in/intensive/irc?id=2WVO9W3L2D",
    period: "Aug 2022 – Apr 2023",
    status: "earned",
  },
];

/**
 * Continuous learning. Leave empty to hide the block.
 * Only list things you are genuinely working on — they are never shown as earned.
 * Example: { name: "Advanced TypeScript", detail: "Generics & type-level patterns" }
 */
export const learning: LearningGoal[] = [];

export const education: EducationEntry[] = [
  {
    institution: "Sagi Ramakrishnam Raju Engineering College",
    qualification: "Bachelor of Technology — Mechanical Engineering",
    period: "2015 – 2019",
    grade: "70%",
  },
  {
    institution: "Sri Chaitanya Junior College, Rajahmundry",
    qualification: "Intermediate — MPC (Maths, Physics, Chemistry)",
    period: "2013 – 2015",
    grade: "92.3%",
  },
  {
    institution: "Nivedita Kishore Vihar High School",
    qualification: "Secondary School Certificate (SSC)",
    period: "2013",
    grade: "90%",
  },
];
