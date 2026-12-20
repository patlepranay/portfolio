import {
  azuga,
  Dashboard,
  Editor,
  NoImage,
  TCS,
  Telehealth,
  coddion,
  Ticket,
  url,
  rickshawmitra,
  inkroom,
  pgstatscli,
} from "@/assets";

/* ================================================================== */
/*  DATA                                                                */
/* ================================================================== */

const about = {
  overview1: `I am a dedicated and versatile full-stack developer with over 5 years of experience in designing and developing web applications, hybrid mobile apps, and other cutting-edge technologies. I have a strong background in various programming languages, frameworks, and emerging technologies, allowing me to create robust and scalable solutions across different platforms.`,
  overview2: `  I graduated with a B.Tech in Computer Science from the Government College of Engineering, Amravati, in 2021. My passion is centered on distributed systems, system design, and full-stack development. I enjoy pushing the limits of technology, constantly learning new tools and techniques to stay ahead in the field.  `,
  overview3: `  Driven by a commitment to excellence and a keen attention to detail, I aim to create impactful solutions that exceed expectations. I’m always eager to explore the latest advancements in technology, continuously growing my skills to deliver outstanding results in every project.`,
};

const projects = [
  {
    title: "coddion",
    description:
      "Developer trivia game where rarer correct answers score more points. Daily questions are generated and fact-checked by LLMs, running locally or through multiple cloud providers. Built with React, Vite and Supabase.",
    tags: ["react", "vite", "supabase"],
    image: coddion,
    deploy_link: "https://coddion.online/",
  },
  {
    title: "Rickshaw Mitra",
    description:
      "Shared auto-rickshaw booth management platform live in Pune as rickshawmitra.org (and its cab variant taximitra.org). Booths create trips, drivers accept and run them from an Android app with live location sharing, passengers track their ride by trip code, and booth admins manage drivers, approvals, fares and trip history. Built and maintained it for two years before handing it over to another maintainer. React + Capacitor client, Node.js, Express, MongoDB and Socket.IO backend.",
    tags: ["react", "capacitor", "nodejs", "express", "mongodb", "socket.io"],
    image: rickshawmitra,
    source_code_link: [
      "https://github.com/patlepranay/riksha-mitra-server",
    ],
    deploy_link: "https://rickshawmitra.org",
  },
  {
    title: "pg-stats-cli",
    description:
      "npm CLI that runs health checks on a PostgreSQL database and lists the problems by severity, with a suggested fix for each. Checks cache hit ratio, unused and duplicate indexes, seq-scan-heavy tables, bloat and vacuum health, locks and slow queries.",
    tags: ["npm", "nodejs", "postgresql", "cli"],
    image: pgstatscli,
    source_code_link: [
      "https://github.com/patlepranay/pg-stats-cli",
    ],
    deploy_link: "https://www.npmjs.com/package/pg-stats-cli",
  },
  {
    title: "Ink-room",
    description:
      "Turns an iPad into a live drawing pad for any laptop without an account or cloud server. Strokes go device to device over local Wi-Fi for near-real-time sync. Devices pair with a 4-digit code.",
    tags: ["typescript", "webrtc"],
    image: inkroom,
    deploy_link: "https://ink-room.netlify.app/",
  },
  {
    title: "Excalidraw Plus",
    description:
      "Excalidraw on your own server, with boards saved to a database and grouped into board books a team can share.",
    tags: ["nextjs", "postgresql", "docker"],
    image: NoImage,
    source_code_link: ["https://github.com/patlepranay/excalidraw-plus"],
  },
  {
    title: "Telehealth Consultation",
    description:
      "A web-based platform tailored for hospitals integrates a video calling feature for appointments and addresses the requirement for a centralized repository managing both appointment schedules and patient medical histories. The inclusion of a single-page application enhances the overall user experience, providing a seamless and efficient interface. ",
    tags: ["react", "express", "materialUI", "socket.io"],
    image: Telehealth,
    source_code_link: [
      "https://github.com/patlepranay/major-project-front",
      "https://github.com/patlepranay/major-project-back",
    ],
    deploy_link: "https://major-project-2021.netlify.app/",
  },
  {
    title: "Whatsapp Web Bulk Sender",
    description:
      "Application for web automation based on Python with a GUI, enabling users to send customized messages to thousands in a single operation. Ideal for replacing broadcast messages in Whatsapp, application offers a user-friendly interface for efficient communication.",
    tags: ["python", "tkinter", "selenium"],
    image: NoImage,
  },
  {
    title: "Realtime Note Editor",
    description:
      "Developed an intuitive online editor using NextJS, facilitating document publishing and secure note creation. Implemented a real-time database with Convex, integrated social media login through Clerk, and employed Shadcn and Tailwind for seamless UI components. Additionally, the editing functionality was optimized using BlockNote, resulting in a user-friendly platform with advanced features for a streamlined document creation experience..",
    tags: ["nextjs", "clerk", "tailwind", "blocknote"],
    image: Editor,
    source_code_link: ["https://github.com/patlepranay/notion"],
    deploy_link: "https://noteapp-mu.vercel.app/",
  },
  {
    title: "Ticket Booking Application",
    description:
      "An event booking and registration application that serves as a comprehensive platform for hosting events and facilitating ticket reservations. The application offers users a seamless experience to both organize and participate in events. To enhance user convenience, a secure payment gateway has been integrated, leveraging Stripe for efficient and reliable financial transactions..",
    tags: ["nextjs", "clerk", "prisma", "shadcn"],
    image: Ticket,
    source_code_link: ["https://github.com/patlepranay/event-manager"],
    deploy_link: "https://event-manager-khaki-zeta.vercel.app/",
  },
  {
    title: "Realtime React Dashboard",
    description:
      " Dynamic real-time data dashboard, showcasing information through visually appealing charts and graphs. This interactive platform not only provides a comprehensive view of data but also incorporates the capability to update information in real-time, thanks to the integration of Socket.IO. The user-friendly interface ensures a seamless experience for monitoring and analyzing data trends, making it a valuable tool for decision-makers and analysts alike.",
    tags: ["react", "express", "socket.io", "tremor", "shadcn"],
    image: Dashboard,
    source_code_link: [
      "https://github.com/patlepranay/react-dashboard-front",
      "https://github.com/patlepranay/react-dashboard-back",
    ],
    deploy_link: "https://react-live-dashboard.netlify.app/",
  },
  {
    title: "Url Shortner App",
    description:
      " Comprehensive URL Shortener Application capable of generating short URLs from long ones. The application offers the flexibility to customize short URLs. Additionally, it includes functionality for users to monitor the performance of their shortened links, providing valuable insights for thorough analysis",
    tags: ["react", "express", "zustand", "mongodb", "shadcn"],
    image: url,
    source_code_link: [
      "https://github.com/patlepranay/url-shortner-front",
      "https://github.com/patlepranay/url-shortner-back",
    ],
    deploy_link: "https://url-short-app.vercel.app/",
  },
];

const works = {
  title: `Selected things I've built and shipped, from developer tools to real-time apps.`,
};

const workExp = [
  {
    jobTitle: "Senior Software Engineer",
    companyName: "Azuga Telematics, Bangalore-Remote",
    date: `Nov 24 to Present`,
    details: [
      "Architected the real-time telematics analytics platform in React and Django, consolidating Power BI reports and custom APIs into a single responsive interface for fleet customers.",
      "Designed an event-driven, serverless ingestion pipeline on AWS Step Functions and Lambda with idempotent processing, retries and dead-letter handling to reliably ingest data from multiple third-party telematics providers.",
      "Scaled PostgreSQL for high-volume time-series data through partitioning, indexing strategy and query optimization, making critical queries up to 10x faster.",
      "Built versioned REST APIs with caching, pagination and rate limiting to keep dashboards responsive under growing load.",
      "Improved reliability and delivery with structured logging, monitoring and alerting on AWS CloudWatch, and automated CI/CD deployments.",
    ],
    icon: azuga,
  },
  {
    jobTitle: "System Engineer : Full Stack Developer",
    companyName: "Tata Consultancy Services, Pune",
    date: `Jul 21 to Oct 24`,
    details: [
      "Led an 8-member engineering team, owning technical design, code reviews and release planning across frontend, backend and database layers.",
      "Re-architected legacy desktop systems into React single-page applications backed by REST services, with reusable components shared across web and hybrid mobile apps.",
      "Built scalable REST APIs in Node.js and .NET Core with asynchronous processing on AWS SQS and Lambda and file storage on S3.",
      "Implemented token-based authentication and role-based access control to secure APIs and application features.",
      "Improved critical workflows by 40-60% through query optimization, indexing and database tuning on SQL Server and PostgreSQL.",
    ],
    icon: TCS,
  },
];

const lastUpdated = "20 Dec 2026";

const techStack = {
  languages: ["TypeScript", "JavaScript", "Python", "C#", "SQL"],
  frameworks: ["React", "NextJS", "Express", "Node JS", "Django", ".NET Core"],
  technologies: ["AWS", "Azure", "Docker", "Git", "Prisma"],
  misc: ["PostgreSQL", "MSSQL", "MongoDB", "Redis", "HTML5", "CSS", "Tailwind CSS"],
};

const allTech = Object.values(techStack).flat();

/* ================================================================== */
/*  SITE CONTENT — edit everything editable here.                       */
/*  Sections read from these exports; tweak copy in one place.          */
/* ================================================================== */

const resumeUrl = "/Pranay_Patle_Resume.pdf";

/* Public origin. Override with VITE_SITE_URL at build/deploy so the
   sitemap + canonical/OG URLs point at the real domain. */
const SITE_URL = (import.meta.env?.VITE_SITE_URL || "https://www.pranayhpatle.online").replace(/\/$/, "");

/* Absolute URL for social cards. logo.png is copied to public/ for a stable
   absolute URL. */
const ogImage = `${SITE_URL}/logo.png`;

/* Section ordering doubles as page order — nav, routing + sitemap follow this. */
const navItems = [
  { label: "Home", id: "home", path: "/" },
  { label: "About", id: "about", path: "/about" },
  { label: "Experience", id: "experience", path: "/experience" },
  { label: "Tech", id: "tech", path: "/tech" },
  { label: "Work", id: "projects", path: "/work" },
  { label: "Contact", id: "contact", path: "/contact" },
];

/* Per-route SEO — title/description/canonical-path used by <Seo> + sitemap. */
const seo = {
  home: {
    title: "Pranay Patle · Full-Stack Software Engineer",
    desc: "Pranay Patle is a full-stack software engineer building scalable web applications, real-time products and cloud systems.",
  },
  about: {
    title: "About · Pranay Patle — Full-Stack Engineer",
    desc: "5+ years designing and building web apps, hybrid mobile apps and distributed systems. B.Tech CSE, GCOE Amravati.",
  },
  experience: {
    title: "Experience · Pranay Patle — Full-Stack Engineer",
    desc: "Senior Software Engineer at Azuga Telematics and System Engineer at Tata Consultancy Services. Full-stack engineering experience.",
  },
  tech: {
    title: "Tech Stack · Pranay Patle",
    desc: "Languages, frameworks and tools I use daily — TypeScript, React, NextJS, Node, Django, PostgreSQL, AWS and more.",
  },
  projects: {
    title: "Work · Pranay Patle — Projects",
    desc: "Selected projects and builds by Pranay Patle — CLI tools, realtime apps, dashboards and full-stack products.",
  },
  contact: {
    title: "Contact · Pranay Patle",
    desc: "Have a role, an idea, or a tricky system-design problem? Reach out — pranayhpatle@gmail.com.",
  },
};

/* Section headings — eyebrow/index/title per section. */
const headings = {
  about: { index: "01", eyebrow: "Behind the code", title: "About Me" },
  experience: { index: "02", eyebrow: "Battle tested", title: "Career Log" },
  tech: { index: "03", eyebrow: "Weapons of choice", title: "Tech Arsenal" },
  works: { index: "04", eyebrow: "Things shipped", title: "Build Log" },
  contact: { index: "05", eyebrow: "Your move", title: "Let's Connect" },
};

/* Hero — giant name, kicker line, HUD stat strip, CTAs, bottom bar. */
const hero = {
  kicker: {
    prefix: "▸",
    role: "full-stack software engineer",
    divider: "//",
    extras: "web · cloud · ai",
  },
  firstName: "Pranay",
  lastName: "Patle",
  hud: [
    { value: "5+ yrs", text: " shipping products" },
    { sep: true },
    { text: "building things that scale" },
    { sep: true, hide: true },
    { text: "performance optimization", hide: true },
    { sep: true, hide: true },
    { text: "event-driven systems ", hide: true },
  ],
  scrollText: "build - ship - scale - repeat",
  metaText: "2D · 2026",
  cta: [
    { kind: "primary", label: "view work", href: "/work" },
    { kind: "outline", label: "contact me", href: "/contact" },
    { kind: "link", label: "resume ↗", href: resumeUrl, external: true },
  ],
};

/* About — quick-fact cards + focus-area chips. `icon` maps to a lucide
   component in the section: role → Cog, based → MapPin, education → GraduationCap. */
const aboutFacts = [
  { icon: "role", label: "Role", value: "Senior Software Engineer · Full Stack" },
  { icon: "based", label: "Based", value: "Remote · Bengaluru, India" },
  { icon: "education", label: "Education", value: "B.Tech CSE · GCOE Amravati, 2021" },
];
const focusAreas = [
  "Distributed systems",
  "System design",
  "Real-time apps",
  "Cloud",
  "Full-stack",
];

/* Tech groups — labels paired with techStack keys by order below. */
const techGroups = [
  { key: "languages", label: "Languages" },
  { key: "frameworks", label: "Frameworks" },
  { key: "technologies", label: "Technologies" },
  { key: "misc", label: "Tools & Data" },
];

/* Contact — copy + reach links. */
const contact = {
  intro: `Have a role, an idea, or a tricky system-design problem? My inbox is always open — let's build something great.`,
  email: "pranayhpatle@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pranayhpatle/" },
    { label: "Instagram", href: "https://www.instagram.com/campooter_ng_near/" },
    { label: "GitHub", href: "https://github.com/patlepranay" },
    { label: "LeetCode", href: "https://leetcode.com/u/pranay29/" },
  ],
  form: {
    nameLabel: "Your name",
    namePlaceholder: "Michael Scott",
    emailLabel: "Your email",
    emailPlaceholder: "michael@dundermifflin.com",
    messageLabel: "Message",
    messagePlaceholder: "World's Best Boss",
    submit: "Send message",
    sending: "Sending…",
  },
  phoneRequest: {
    label: "Request phone number",
    hint: "Shared on request",
    description:
      "Oh, you’d like my number? It’s not public, since I’ve seen what happens to numbers that are. Tell me who you are and why you want to call, and I’ll consider emailing it",
    reasonLabel: "Why do you need my number?",
    reasonPlaceholder: "A quick call about a role, a project, a referral…",
    submit: "Send request",
  },
};

/* Footer copy. */
const footer = {
  marker: "✱",
  builtWith: "built with",
  by: "by",
  name: "Pranay Patle",
  source: "Source",
  sourceHref: "https://github.com/patlepranay/developer_portfolio",
  updatedLabel: "Last updated",
};

export {
  workExp,
  about,
  projects,
  works,
  lastUpdated,
  techStack,
  allTech,
  resumeUrl,
  SITE_URL,
  ogImage,
  navItems,
  seo,
  headings,
  hero,
  aboutFacts,
  focusAreas,
  techGroups,
  contact,
  footer,
};
