// All the text on the site lives here. Edit this file to update your portfolio.

export const site = {
  url: "https://zain-portfolio-mocha.vercel.app", // change when you add a custom domain
  name: "Zain Ul Aabideen",
  shortName: "zain",
  role: "Full-Stack MERN Developer",
  location: "Lahore, Pakistan",
  email: "zaincodex0@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61577479986341",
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
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Stack", href: "#stack" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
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
