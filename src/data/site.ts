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
  fiverr: "https://www.fiverr.com/zain_dev_pro",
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
  { label: "Reviews", href: "/#reviews" },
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
    "I have 1.5+ years of professional experience building SaaS platforms, CRMs and real-time systems, including apps for international clients. I hold a BS in Computer Science.",
    "My focus is simple: software that's fast, easy to use, and actually saves you time and money.",
  ],
  stats: [
    { text: "1.5+", label: "years professional experience" },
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
  "TypeScript", "JavaScript", "React", "React Native", "Expo", "Redux Toolkit", "Tailwind CSS",
  "Node.js", "Express", "MongoDB", "PostgreSQL", "Redis", "Firebase", "Socket.io",
  "Stripe", "JWT & OAuth", "OpenAI API", "Swagger", "Unit Testing", "Shopify", "WordPress",
]

export const process = [
  { title: "Discuss", text: "We talk about your goal, users and budget. You get a clear plan." },
  { title: "Design", text: "I map out screens and features so you see it before it's built." },
  { title: "Build", text: "Regular updates and demo links so you can follow every step." },
  { title: "Launch", text: "Deployed, tested and handed over, with support after launch." },
];

export const seo = {
  title: "Zain Ul Aabideen | MERN Stack Developer",
  description:
    "MERN stack developer in Lahore (React, Node.js, MongoDB) building SaaS MVPs, dashboards, CRMs and AI chatbots. Remote worldwide, replies in 24h.",
  keywords: [
    "Zain Ul Aabideen", "MERN stack developer", "full stack developer", "full stack web developer", "React.js developer", "SaaS MVP development", "custom web application development",
    "Node.js developer", "React Native developer", "hire MERN developer", "freelance web developer",
    "SaaS developer", "dashboard development", "CRM development", "AI chatbot developer",
    "Shopify developer", "WordPress developer", "web developer Lahore", "remote developer Pakistan",
  ],
};

export const faqs = [
  { q: "What does Zain Ul Aabideen do?", a: "I'm a Full-Stack MERN developer. I build custom web apps, SaaS products, dashboards, CRMs, AI chatbots and automation, mobile apps, and Shopify or WordPress websites." },
  { q: "Which technologies do you use?", a: "Mainly React, Node.js, Express and MongoDB with TypeScript, plus React Native, PostgreSQL, Redis, Stripe payments, JWT auth, Socket.io and the OpenAI API. For stores and simple sites I also use Shopify and WordPress." },
  { q: "Do you work with clients outside Pakistan?", a: "Yes. I'm based in Lahore, Pakistan and work remotely with clients and teams in other countries." },
  { q: "How do we start a project?", a: "Email me at zaincodex0@gmail.com or message me on Facebook with what you need. We discuss your goal and budget, then I send a clear plan before any work starts." },
  { q: "What are your starting prices?", a: "AI Chatbot Setup from $150, live in 3 days. AI MVP / Prototype from $199, typically 1-2 weeks. Web App / SaaS from $499, typically 2-4 weeks. Final price depends on scope and is agreed before work starts." },
  { q: "Can you fix an existing or AI-built app?", a: "Yes. I can review an existing React or Node.js app, including apps first built with AI tools like Lovable or Bolt, fix bugs and broken auth or payments, and get it ready for real users." },
  { q: "How fast do you reply?", a: "Within 24 hours. I'm based in Lahore, Pakistan and work 100% remotely with clients worldwide." },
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
  images?: { src: string; alt: string }[]; // screenshot gallery (first image is shown large)
};

export const projects: Project[] = [
  {
    slug: "fixlane",
    title: "Fixlane",
    type: "Own Product · Field Service SaaS",
    problem: "Small HVAC, plumbing and electrical businesses still run their day on phone calls, whiteboards and Google Calendar, so jobs get double-booked, missed or never invoiced.",
    role: "Solo developer: product design, frontend, backend, database, auth, payments and deployment.",
    stack: ["Next.js", "React", "TypeScript", "MongoDB", "Mongoose", "Zod", "Stripe", "Resend", "Vitest"],
    highlights: [
      "Owner dashboard with today's jobs, unassigned work, overdue invoices and revenue at a glance.",
      "Drag-and-drop weekly schedule to assign and reschedule jobs across technicians.",
      "Mobile technician app: today's route, Google Maps directions, tap to call, checklist and customer signature before a job can be completed.",
      "Invoices from completed jobs with tax and terms, print/PDF, email to the customer and Stripe \"Pay now\" that marks them paid by webhook.",
      "Multi-tenant accounts with Owner, Dispatcher and Technician roles, email invites and password reset; every business's data is kept separate.",
    ],
    result: "A working field-service product with a live demo anyone can try, clean typed code and 54 automated tests.",
    liveUrl: "https://fixlane-psi.vercel.app",
    images: [
      { src: "/projects/fixlane-dashboard.webp", alt: "Fixlane owner dashboard with today's jobs and revenue" },
      { src: "/projects/fixlane-schedule.webp", alt: "Fixlane drag-and-drop weekly technician schedule" },
      { src: "/projects/fixlane-invoice.webp", alt: "Fixlane invoice created from a completed job" },
      { src: "/projects/fixlane-tech.webp", alt: "Fixlane technician mobile app showing today's jobs" },
    ],
  },
  {
    slug: "curriculum-r-trivial",
    title: "Curriculum R-Trivial",
    type: "Full-Stack SaaS · Education",
    problem: "UK teachers needed one place to build curriculum-aligned quizzes and vocabulary sets, sell lesson packs and give whole teams access.",
    role: "Full-stack developer: frontend, API, payments and auth.",
    stack: ["React 19", "Redux Toolkit", "TailwindCSS", "Node.js", "MongoDB", "Redis", "Stripe", "jsPDF", "Cloudinary", "JWT"],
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
    slug: "inspecai",
    title: "InspecAI",
    type: "AI Mobile App · Property Inspection",
    problem: "An international property inspection client needed inspectors to document whole properties on site and turn them into clear, paid reports.",
    role: "Sole developer: built the entire mobile app and backend from scratch, across five milestones.",
    stack: ["React Native (Expo)", "Expo Router", "Node.js", "Express", "MongoDB", "OpenAI API", "Google Maps API", "Stripe", "JWT", "EAS"],
    highlights: [
      "Separate flows for Inspectors, Buyers and Sellers with role-based access and full auth (signup, email verification, password reset).",
      "Guided room-by-room capture with photo, video and voice notes.",
      "OpenAI analyses inspection data to generate defect reports, property health scores and repair cost estimates; Google Maps suggests top-rated local contractors.",
      "Stripe payments with webhook confirmation to unlock reports, plus push notifications and professional PDF reports.",
    ],
    result: "Taken from informal verbal requirements to App Store and Google Play submission, with the full EAS build and release pipeline.",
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
    company: "Bugmonks",
    place: "Lahore",
    role: "Full-Stack Developer · Full time",
    dates: "Apr 2025 – Present",
    points: [
      "Ship full-stack features every sprint with React, Node.js, Express, MongoDB and PostgreSQL, on schedule across milestones.",
      "Sped up slow API endpoints with query tuning, indexes and Redis caching so the app stays responsive under heavy traffic.",
      "Built cross-platform React Native apps for iOS and Android with Expo from one shared codebase.",
      "Built a payments setup with Stripe subscriptions, one-time checkout and manual invoicing tied to one access layer.",
      "Real-time messaging, presence and progress updates with Socket.io; RESTful APIs fully documented in Swagger.",
    ],
  },
  {
    company: "DevWolf",
    place: "Lahore",
    role: "Full-Stack Developer · Full time",
    dates: "Feb 2025 – Apr 2025",
    points: [
      "Built and deployed a full-featured real estate SaaS with advanced filtering, comparisons, saved listings and application tracking.",
      "Integrated Stripe payments and third-party document generation, removing a large share of manual paperwork.",
      "Real-time WebSocket notifications and role-based access, plus an admin panel for listings, leads, approvals and analytics.",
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
  { title: "Payments that work", text: "Stripe subscriptions, one-time checkout, and manual invoices, all wired to user access." },
  { title: "Secure by default", text: "JWT with refresh tokens, Google OAuth and role-based access for every user type." },
  { title: "AI integrations", text: "OpenAI-powered features like auto-generated reports, scores and chatbots, built into your app." },
  { title: "Shipped to production", text: "Apps released to the App Store and Google Play, with Swagger-documented APIs and unit tests." },
];

// Add real client reviews here (from Fiverr, PeoplePerHour, LinkedIn...). Empty = section hidden.
export const testimonials: { quote: string; name: string; project: string; source?: string }[] = [
  {
    quote: "Exceptional developer. Built a beautiful, clean, and fast custom software MVP exactly to my specifications. Great communication throughout the process and an incredibly smooth handover of the code and deployment. Highly recommended.",
    name: "danbruton",
    project: "Custom software MVP",
    source: "Fiverr · United States · ★★★★★",
  },
  {
    quote: "Excellent quality and responsiveness.",
    name: "danbruton",
    project: "Development & MVP",
    source: "Fiverr · United States · ★★★★★",
  },
  {
    quote: "Excellent, highly recommended",
    name: "danbruton",
    project: "Development & MVP",
    source: "Fiverr · United States · ★★★★★",
  },
];

// Fill in to show a pricing section. Empty = hidden.
export const pricing: { title: string; price: string; timeline: string; points: string[] }[] = [
  {
    title: "AI Chatbot Setup",
    price: "from $150",
    timeline: "Live in 3 days",
    points: [
      "Chatbot trained on your business, added to your website",
      "Answers customer questions day and night",
      "2-minute demo on your own site before you pay",
    ],
  },
  {
    title: "AI MVP / Prototype",
    price: "from $199",
    timeline: "Typical timeline: 1–2 weeks",
    points: [
      "Your idea turned into a working product people can use",
      "Sign-up, dashboard and core features",
      "Deployed live, with clean code handed over",
    ],
  },
  {
    title: "Web App / SaaS",
    price: "from $499",
    timeline: "Typical timeline: 2–4 weeks",
    points: [
      "Full product: accounts, roles, payments and admin panel",
      "Stripe billing wired to user access",
      "Tested, documented and ready for real customers",
    ],
  },
];
