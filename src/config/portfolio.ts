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
/*  Every fact below comes from the résumé (Nov 2026 copy). Lines marked      */
/*  `REVIEW:` are phrasing written for the site — edit them in your own words. */
/*  Never add numbers, titles or employers that you cannot back up.           */
/* -------------------------------------------------------------------------- */

export const profile = {
  firstName: "Purna Sri",
  lastName: "Jayachandra",
  /** Month your professional career started — drives the "years of experience" counter. */
  experienceStart: "2023-05",
  currentRole: { title: "Fullstack Engineer", company: "Infosec K2K", since: "2024-12" },

  roles: [
    "Full-Stack Developer",
    "Front-End Developer",
    "React & Next.js Developer",
    "MERN Stack Developer",
    "Angular Developer",
  ],

  // REVIEW: used by the simulated terminal (`mission`, `expertise`).
  mission: "Build fast, accessible, maintainable web experiences — from pixel to API.",
  coreStack: ["React", "Next.js", "Angular", "Node.js", "Express", "MongoDB"],

  // REVIEW: headline + tagline are site copy.
  headline: ["Crafting interfaces.", "Engineering APIs.", "Shipping what matters."],
  tagline: "From pixel-perfect UI to production-ready APIs.",
  summary:
    "Full-stack engineer at Infosec K2K, building modern, responsive and high-performance web applications with React, Next.js and Angular — backed by Node.js, Express and MongoDB.",

  about: {
    // REVIEW: written from the résumé; adjust the voice to sound like you.
    intro:
      "I'm a full-stack developer who cares about the details people actually feel — how an interface responds, how quickly a page loads, and how well a component holds up as a product grows.",
    body: "Over the past few years I've shipped products at two fast-paced startups, moving between Angular, React, Next.js and plain JavaScript on the front end, with Node.js, Express and MongoDB behind them.",
    journey: [
      {
        year: "2019",
        title: "Mechanical engineer by degree",
        text: "B.Tech in Mechanical Engineering from Sagi Rama Krishnam Raju Engineering College.",
      },
      {
        year: "2022",
        title: "Switched to software",
        text: "Joined NxtWave's Industry-Ready Certification programme in MERN full-stack development.",
      },
      {
        year: "2023",
        title: "First product role",
        text: "Fullstack Web Developer at DAI Labs (Gyde), Pune — Angular, React, EJS and Node.js.",
      },
      {
        year: "2024",
        title: "Now",
        text: "Fullstack Engineer at Infosec K2K, Hyderabad — modern web apps with React and Next.js.",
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
      "Design-to-code collaboration",
      "Full-stack JavaScript & TypeScript",
    ],
    focus:
      "Creating modern, responsive and high-performance web applications with React, Next.js and JavaScript at Infosec K2K.",
    // REVIEW
    goals:
      "Grow as a product-minded full-stack engineer — going deeper on TypeScript, Next.js and backend design so I can own features end to end.",
    strengths: [
      { title: "Pixel-perfect UI", text: "Turning designs into precise, responsive interfaces." },
      { title: "Reusable components", text: "Scalable building blocks that follow current standards." },
      { title: "Full-stack integration", text: "Seamless hand-off between UI and Node.js REST APIs." },
      { title: "Performance", text: "Optimising applications for a smoother user experience." },
      { title: "Collaboration", text: "Working closely with designers and backend teams." },
      { title: "Multi-framework", text: "Comfortable in React, Next.js, Angular, EJS and vanilla JS." },
    ],
    hobbies: ["Coding", "Chess", "Gym", "Badminton"],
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
    role: "Fullstack Engineer",
    location: "Hyderabad, India",
    start: "2024-12",
    end: null,
    kind: "work",
    summary:
      "Building modern, responsive and high-performance web applications with React, Next.js and JavaScript in a fast-paced startup.",
    responsibilities: [
      "Specialise in creating modern, responsive and high-performance web applications using React, Next.js and JavaScript.",
      "Develop scalable, reusable components that follow the latest web development standards and practices.",
      "Collaborate closely with designers and backend teams to implement intuitive, visually appealing user interfaces.",
    ],
    achievements: [
      "Delivering pixel-perfect implementations of designer-led interfaces.",
      "Enhancing application performance for improved user engagement.",
    ],
    stack: ["React", "Next.js", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "dai-labs",
    company: "DAI Labs Private Limited (Gyde)",
    monogram: "DL",
    role: "Fullstack Web Developer",
    location: "Pune, India",
    start: "2023-05",
    end: "2024-11",
    kind: "work",
    summary:
      "Delivered robust, scalable user interfaces and full-stack features for a digital adoption platform and an education product.",
    responsibilities: [
      "Delivered robust and scalable user interfaces using Angular, React and EJS in a dynamic startup environment.",
      "Contributed to full-stack development with Node.js and REST APIs, ensuring seamless integration between frontend and backend.",
      "Designed and implemented responsive, interactive web applications with vanilla JavaScript and Next.js.",
    ],
    achievements: [
      "Played a key role in optimising performance and enhancing the overall user experience.",
      "Worked across two products: the Gyde website and the Kidolearning & Kidoschool LMS.",
    ],
    stack: ["Angular", "React", "Next.js", "EJS", "JavaScript", "Node.js", "Express", "REST APIs", "MongoDB"],
    projects: ["gyde-website", "kido-learning-platform"],
  },
  {
    id: "nxtwave",
    company: "NxtWave Disruptive Technologies",
    monogram: "NW",
    role: "Internship · Industry-Ready Certification (MERN)",
    location: "India",
    start: "2022-08",
    end: "2023-04",
    kind: "training",
    summary: "Intensive, industry-ready programme in MERN full-stack web development.",
    responsibilities: [
      "Completed the Industry-Ready Certification (IRC) in MERN full-stack web development.",
    ],
    achievements: ["Earned the NxtWave Industry-Ready Certification."],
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
        usedIn: ["Infosec K2K", "DAI Labs (Gyde)", "Movify"],
      },
      {
        name: "Next.js",
        icon: "nextjs",
        description: "Production React apps with routing, rendering strategies and performance built in.",
        usedIn: ["Infosec K2K", "DAI Labs (Gyde)"],
      },
      {
        name: "Angular",
        icon: "angular",
        description: "Structured, module-based application front ends.",
        usedIn: ["DAI Labs (Gyde)", "Kidolearning & Kidoschool"],
      },
      {
        name: "Redux",
        icon: "redux",
        description: "Predictable shared state for larger React applications.",
        usedIn: ["Résumé skill"],
      },
      {
        name: "jQuery",
        icon: "jquery",
        description: "DOM scripting and enhancements on server-rendered pages.",
        usedIn: ["Résumé skill"],
      },
      {
        name: "Bootstrap",
        icon: "bootstrap",
        description: "Rapid, responsive layouts with a proven grid and components.",
        usedIn: ["Résumé skill"],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs and server-rendered pages that the UI can rely on.",
    items: [
      {
        name: "Node.js",
        icon: "nodejs",
        description: "JavaScript on the server for APIs and server-rendered views.",
        usedIn: ["DAI Labs (Gyde)", "Gyde website", "Kidolearning & Kidoschool", "Movify"],
      },
      {
        name: "Express",
        icon: "express",
        description: "Routing, middleware and REST endpoints.",
        usedIn: ["Gyde website", "Kidolearning & Kidoschool", "Movify"],
      },
      {
        name: "REST APIs",
        icon: "rest",
        description: "Clean request/response contracts between frontend and backend.",
        usedIn: ["DAI Labs (Gyde)"],
      },
      {
        name: "EJS",
        icon: "ejs",
        description: "Server-side templates rendered by Express.",
        usedIn: ["Gyde website", "Kidolearning & Kidoschool"],
      },
    ],
  },
  {
    id: "data",
    title: "Databases",
    blurb: "Data models that keep features simple to build.",
    items: [
      {
        name: "MongoDB",
        icon: "mongodb",
        description: "Document database behind the MERN projects.",
        usedIn: ["Gyde website", "Kidolearning & Kidoschool", "Movify"],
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
    id: "languages",
    title: "Languages",
    blurb: "The fundamentals everything else is built on.",
    items: [
      {
        name: "JavaScript",
        icon: "javascript",
        description: "Primary language across frontend and backend work.",
        usedIn: ["Infosec K2K", "DAI Labs (Gyde)", "Movify"],
      },
      {
        name: "TypeScript",
        icon: "typescript",
        description: "Typed JavaScript for safer, self-documenting code.",
        usedIn: ["Résumé skill"],
      },
      {
        name: "HTML",
        icon: "html",
        description: "Semantic, accessible markup.",
        usedIn: ["All projects"],
      },
      {
        name: "CSS",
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
        name: "GitHub",
        icon: "github",
        description: "Version control and collaboration.",
        usedIn: ["Daily"],
      },
      { name: "VS Code", icon: "vscode", description: "Primary editor.", usedIn: ["Daily"] },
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
  "Communication",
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
  "mongodb",
  "html",
  "css",
  "sass",
  "redux",
  "ejs",
  "bootstrap",
  "jquery",
  "sqlite",
  "python",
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
    id: "products",
    label: "Products & projects shipped",
    value: 3,
    note: "Gyde website · Kido LMS · Movify",
  },
  {
    id: "frameworks",
    label: "Frontend frameworks in production",
    value: 3,
    note: "React · Next.js · Angular",
  },
];

export const milestones: Milestone[] = [
  {
    date: "2019-09",
    title: "B.Tech, Mechanical Engineering",
    detail: "Sagi Rama Krishnam Raju Engineering College",
  },
  {
    date: "2022-08",
    title: "Started the MERN Industry-Ready Certification",
    detail: "NxtWave Disruptive Technologies",
  },
  {
    date: "2023-04",
    title: "Shipped Movify",
    detail: "A full-stack MERN app for exploring movies & TV shows",
  },
  { date: "2023-05", title: "Joined DAI Labs (Gyde)", detail: "Fullstack Web Developer · Pune" },
  {
    date: "2023-09",
    title: "Began Kidolearning & Kidoschool",
    detail: "Multi-user LMS with analytics, report cards and certificates",
  },
  { date: "2024-12", title: "Joined Infosec K2K", detail: "Fullstack Engineer · Hyderabad" },
];

/* -------------------------------------------------------------------------- */
/*  Credentials                                                               */
/* -------------------------------------------------------------------------- */

export const certifications: Certification[] = [
  {
    name: "Industry-Ready Certification — MERN Full-Stack Development",
    issuer: "NxtWave Disruptive Technologies",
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
    institution: "Sagi Rama Krishnam Raju Engineering College",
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
