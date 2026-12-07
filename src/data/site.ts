// All the text on the site lives here. Edit this file to update your portfolio.

export const site = {
  url: "https://zain-portfolio-mocha.vercel.app", // change when you add a custom domain
  name: "Zain Ul Aabideen",
  shortName: "zain",
  role: "Full-Stack MERN Developer",
  location: "Lahore, Pakistan",
  email: "zaincodex0@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61577479986341",
  github: "https://github.com/zain8404",
  linkedin: "https://www.linkedin.com/in/zain-ul-aabideen-dev",
  // Add these when ready; empty = hidden on the site
  fiverr: "",
  peopleperhour: "",
  bookCallUrl: "", // e.g. https://cal.com/your-name/15min
  formEndpoint: "https://formsubmit.co/ajax/zaincodex0@gmail.com",
  available: true,
  intro:
    "I build web apps, dashboards and SaaS products that help small businesses and startups save time and grow. So, what are we building together?",
  typing: [
    "Full-Stack MERN Developer",
    "I build Web Apps & SaaS",
    "Dashboards, CRMs & AI Automation",
    "Shopify & WordPress too",
  ],
};

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Services", href: "/#services" },
  { label: "FAQ", href: "/#faq" },
];

export const marquee = [
  "Web Apps",
  "Dashboards",
  "SaaS MVPs",
  "AI Automation",
  "Mobile Apps",
  "Shopify Stores",
  "WordPress",
];

export const about = {
  heading: "I turn messy business ideas into clean, working software.",
  paragraphs: [
    "I'm Zain, a Full-Stack developer working with React, Node.js, Express and MongoDB. I build the whole thing, from the database and API to the screen your customers actually use.",
    "I've been writing code for over six years and building professionally since 2025, working remotely with teams and clients abroad. I hold a BS in Computer Science.",
    "My focus is simple: software that's fast, easy to use, and actually saves you time and money.",
  ],
  stats: [
    { value: 6, suffix: "+", label: "years writing code" },
    { value: 10, suffix: "+", label: "core technologies" },
    { text: "24h", label: "reply time" },
    { text: "100%", label: "remote friendly" },
  ] as { value?: number; suffix?: string; text?: string; label: string }[],
};

export const services = [
  { title: "Custom Web Apps", text: "Full-stack web applications built around how your business really works." },
  { title: "Dashboards & CRMs", text: "Admin panels and dashboards that show your data clearly and keep your team organised." },
  { title: "SaaS MVPs", text: "Launch your idea fast with sign-up, payments (Stripe) and everything in between." },
  { title: "AI Automation", text: "AI chatbots and automated workflows that handle repetitive work for you." },
  { title: "Mobile Apps", text: "Cross-platform mobile apps for iOS and Android from one codebase." },
  { title: "Shopify & WordPress", text: "Online stores, custom e-commerce sites and WordPress websites that sell." },
];

export const stack = [
  "TypeScript", "JavaScript", "React", "React Native", "Redux",
  "Node.js", "Express", "NestJS", "MongoDB", "PostgreSQL", "Redis",
  "Stripe", "JWT Auth", "WebSockets", "Shopify", "WordPress",
];

export const process = [
  { title: "Discuss", text: "We talk about your goal, users and budget. You get a clear plan." },
  { title: "Design", text: "I map out screens and features so you see it before it's built." },
  { title: "Build", text: "Regular updates and demo links so you can follow every step." },
  { title: "Launch", text: "Deployed, tested and handed over, with support after launch." },
];

export const seo = {
  title: "Zain Ul Aabideen | Full-Stack MERN Developer (React, Node.js)",
  description:
    "Hire Zain Ul Aabideen, a Full-Stack MERN developer (React, Node.js, MongoDB) from Lahore, Pakistan. Custom web apps, SaaS MVPs, dashboards, CRMs, AI chatbots, Shopify and WordPress sites for startups and small businesses worldwide.",
  keywords: [
    "Zain Ul Aabideen", "MERN stack developer", "full stack developer", "React developer",
    "Node.js developer", "Next.js developer", "hire MERN developer", "freelance web developer",
    "SaaS developer", "dashboard development", "CRM development", "AI chatbot developer",
    "Shopify developer", "WordPress developer", "web developer Lahore", "remote developer Pakistan",
  ],
};

export const faqs = [
  { q: "What does Zain Ul Aabideen do?", a: "I'm a Full-Stack MERN developer. I build custom web apps, SaaS products, dashboards, CRMs, AI chatbots and automation, mobile apps, and Shopify or WordPress websites." },
  { q: "Which technologies do you use?", a: "Mainly React, Node.js, Express and MongoDB with TypeScript, plus NestJS, PostgreSQL, Redis, Stripe payments, JWT auth and WebSockets. For stores and simple sites I also use Shopify and WordPress." },
  { q: "Do you work with clients outside Pakistan?", a: "Yes. I'm based in Lahore, Pakistan and work remotely with clients and teams in other countries." },
  { q: "How do we start a project?", a: "Email me at zaincodex0@gmail.com or message me on Facebook with what you need. We discuss your goal and budget, then I send a clear plan before any work starts." },
];

export type Project = {
  slug: string;
  title: string;
  type: string;
  problem: string;
  role: string;
  stack: string[];
  highlights: string[];
  result: string;
  liveUrl?: string;
  githubUrl?: string;
  image?: string; // put a screenshot in /public/projects/ and write "/projects/name.png"
};

export const projects: Project[] = [
  {
    slug: "curriculum-r-trivial",
    title: "Curriculum R-Trivial",
    type: "Full-Stack SaaS · Education",
    problem: "UK teachers needed one place to build curriculum-aligned quizzes and vocabulary sets, sell lesson packs and give whole teams access.",
    role: "Full-stack developer: frontend, NestJS API, payments and auth.",
    stack: ["React 19", "Redux Toolkit", "TailwindCSS", "NestJS", "MongoDB", "Redis", "Stripe", "jsPDF", "Cloudinary", "JWT"],
    highlights: [
      "Drag-and-drop quiz and vocabulary builders with question banks filterable by Key Stage, Year Group, Subject and Topic.",
      "Three payment channels in one access layer: Stripe subscriptions, one-time lesson-pack checkout and manual invoices for schools.",
      "Client-side PDF export with paper size, orientation, layouts, mark-scheme appendix and flashcard modes.",
      "Team accounts: one subscriber can extend access to colleagues, with subscription inheritance.",
    ],
    result: "A complete SaaS with recurring billing, team access and secure Google sign-in, ready for schools and individual teachers.",
  },
  {
    slug: "lolo-platform",
    title: "Lolo Platform",
    type: "Mobile App · Social & Local Discovery",
    problem: "People wanted to discover nearby community posts and local businesses, and chat in real time, from one mobile app.",
    role: "Full-stack developer: React Native app, Node.js API and real-time layer.",
    stack: ["React Native (Expo)", "TypeScript", "Redux Toolkit", "Node.js", "MongoDB", "Socket.io", "JWT", "Expo Push"],
    highlights: [
      "Location-aware feed using MongoDB geospatial indexes with an adjustable discovery radius.",
      "Real-time messaging with typing indicators, private rooms and live online presence.",
      "Per-account accent-colour branding across map markers and UI.",
      "Push notifications plus a community moderation and reporting workflow.",
    ],
    result: "A cross-platform iOS and Android app with fast proximity search and live chat from one codebase.",
  },
  {
    slug: "realtime-chat",
    title: "Privacy-First Chat Platform",
    type: "Web App · Real-Time Communication",
    problem: "Most chat apps let anyone message you. This one needed zero unsolicited contact.",
    role: "Full-stack developer: architecture, backend, real-time engine and frontend.",
    stack: ["React", "Vite", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Socket.io", "Cloudinary"],
    highlights: [
      "Chat Request handshake: no conversation opens until both sides confirm.",
      "Instant message delivery with online/offline presence and live request status.",
      "Secure HTTP-only cookie sessions with silent token refresh.",
      "Avatars and cover images offloaded to Cloudinary CDN.",
    ],
    result: "A MERN chat app where unwanted messages are impossible by design, with seamless logins.",
  },
  {
    slug: "cheap-verifier",
    title: "Cheap Verifier",
    type: "SaaS Dashboard · Email Verification",
    problem: "Users uploading large email lists had no visibility while validation jobs ran, and admins couldn't see server health.",
    role: "Frontend developer: dashboards, real-time progress and role-based interfaces.",
    stack: ["React", "Vite", "Redux Toolkit", "Socket.io", "Tailwind CSS", "Recharts", "Axios"],
    highlights: [
      "Live progress for bulk CSV validation over Socket.io, with no page refreshing.",
      "Admin dashboard with charts for server health, per-domain success rates and queue depth.",
      "Three role-based interfaces: Client, Administrator and Customer Service.",
      "Self-serve API credits and coupon management.",
    ],
    result: "Customers see job progress live and admins get full operational visibility at a glance.",
  },
];

export const experience = [
  {
    company: "techBean",
    place: "Remote (Australia)",
    role: "Software Engineer · Full time",
    dates: "Aug 2025 – Present",
    points: [
      "Ship 3+ full-stack features per sprint with React, Node.js, Express, MongoDB and PostgreSQL.",
      "Cut API response times by 35% with query optimisation, indexing and Redis caching.",
      "Built 2 cross-platform React Native apps with Expo.",
    ],
  },
  {
    company: "Bugmonks",
    place: "Lahore",
    role: "Full-Stack Developer · Full time",
    dates: "Apr 2025 – Aug 2025",
    points: [
      "Built a MERN clinic management system handling 500+ appointments a month, with Stripe billing and email/SMS reminders.",
      "Role-based access for Admin, Doctor and Patient; 25+ Swagger-documented API endpoints.",
    ],
  },
  {
    company: "DevWolf",
    place: "Lahore",
    role: "Full-Stack Developer · Full time",
    dates: "Feb 2025 – Apr 2025",
    points: [
      "Built and deployed a real estate SaaS on AWS for a UAE client with 300+ listings.",
      "Integrated Stripe and PayPal payments and real-time WebSocket notifications.",
    ],
  },
];

export const education = {
  degree: "BS Computer Science",
  school: "University of Agriculture Faisalabad",
  year: "2024",
};

export const highlights = [
  { title: "Real-time features", text: "Live chat, presence, notifications and progress updates with Socket.io and WebSockets." },
  { title: "Payments that work", text: "Stripe subscriptions, one-time checkout, invoices and PayPal, wired to user access." },
  { title: "Secure by default", text: "JWT with refresh tokens, Google OAuth and role-based access for every user type." },
  { title: "AI integrations", text: "AI chatbots and automated workflows plugged into your existing site or app." },
  { title: "Production deployments", text: "Shipped to AWS and Vercel, with Swagger-documented APIs your team can pick up." },
];

// Add real client reviews here (from Fiverr, PeoplePerHour, LinkedIn...). Empty = section hidden.
export const testimonials: { quote: string; name: string; project: string; source?: string }[] = [];

// Fill in to show a pricing section. Empty = hidden.
export const pricing: { title: string; price: string; timeline: string; points: string[] }[] = [];
