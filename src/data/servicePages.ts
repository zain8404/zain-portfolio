// Keyword-focused landing pages. Only real experience from the CV and projects.
export type ServicePage = {
  slug: string;
  keyword: string;
  title: string;        // <title>
  description: string;  // meta description
  h1: string;
  intro: string[];
  build: { title: string; text: string }[];
  projects: string[];   // project slugs from site.ts
  stack: string[];
  faqs: { q: string; a: string }[];
  offer?: { name: string; price: number; timeline: string; text: string };
};

export const servicePages: ServicePage[] = [
  {
    slug: "mern-stack-developer",
    keyword: "MERN Stack Developer",
    title: "Hire a MERN Stack Developer",
    description:
      "Hire a freelance MERN stack developer (MongoDB, Express, React, Node.js) in Lahore, remote worldwide. Web apps from database to deployment, 24h reply.",
    h1: "Hire a MERN Stack Developer",
    intro: [
      "I'm Zain, a Full-Stack MERN developer with 1.5+ years of professional experience. I build complete web apps with MongoDB, Express, React and Node.js: the database, the API, the admin panel and the screens your users see.",
      "You work with one developer who owns the whole stack, so there's no hand-off between a frontend and a backend team and nothing gets lost in between.",
    ],
    build: [
      { title: "Full-stack web apps", text: "React frontends backed by a Node.js and Express API and a MongoDB database, built around how your business actually works." },
      { title: "REST APIs", text: "Clean, documented APIs (Swagger) with JWT auth, refresh tokens and role-based access." },
      { title: "Real-time features", text: "Live chat, presence, notifications and progress updates with Socket.io." },
      { title: "Performance fixes", text: "Query tuning, MongoDB indexes and Redis caching to speed up slow endpoints." },
    ],
    projects: ["curriculum-r-trivial", "lolo-platform", "cheap-verifier"],
    stack: ["MongoDB", "Express", "React", "Node.js", "TypeScript", "Redux Toolkit", "Redis", "Socket.io", "JWT", "Swagger"],
    offer: { name: "Web App / SaaS", price: 499, timeline: "Typical timeline: 2-4 weeks", text: "Full-stack MERN web app with accounts, roles, payments and an admin panel." },
    faqs: [
      { q: "What is a MERN stack developer?", a: "A developer who builds web apps with MongoDB (database), Express (server framework), React (frontend) and Node.js (runtime). Because all four use JavaScript, one developer can build and maintain the whole app." },
      { q: "Can you work on an existing MERN project?", a: "Yes. I can add features, fix bugs, speed up slow APIs or clean up an existing codebase. Send me what you have and what you need." },
      { q: "Do you work with clients outside Pakistan?", a: "Yes. I work remotely with clients worldwide, including the US, UK and Australia." },
      { q: "How much does a MERN web app cost?", a: "A full web app or SaaS starts from $499 with a typical timeline of 2-4 weeks. Smaller fixes and features are quoted after I see the project. The price is agreed before work starts." },
      { q: "How fast do you reply?", a: "Within 24 hours. I work 100% remotely from Lahore, Pakistan." },
    ],
  },
  {
    slug: "saas-mvp-development",
    keyword: "SaaS MVP Development",
    title: "SaaS MVP Development Services",
    description:
      "SaaS MVP development from $199: sign-up, Stripe subscriptions, team accounts, dashboards and admin panel with React, Node.js and MongoDB. 1-2 weeks.",
    h1: "SaaS MVP Development",
    intro: [
      "Have a SaaS idea? I build the first working version: sign-up and login, subscriptions with Stripe, a user dashboard and an admin panel, so you can put it in front of real customers.",
      "I've built SaaS platforms with recurring billing, team accounts and real-time dashboards, and a US client on Fiverr gave a custom software MVP I built five stars.",
    ],
    build: [
      { title: "Auth & user accounts", text: "Email sign-up, Google sign-in, password reset and role-based access." },
      { title: "Billing", text: "Stripe subscriptions, one-time checkout and manual invoices, all tied to what each user can access." },
      { title: "Team accounts", text: "One subscriber can invite colleagues who inherit the subscription." },
      { title: "Dashboards & admin", text: "Charts, usage stats and an admin panel to manage users, plans and content." },
    ],
    projects: ["curriculum-r-trivial", "cheap-verifier"],
    stack: ["React", "Node.js", "Express", "MongoDB", "PostgreSQL", "Stripe", "Redis", "JWT", "Recharts"],
    offer: { name: "AI MVP / Prototype", price: 199, timeline: "Typical timeline: 1-2 weeks", text: "Your idea as a working product with sign-up, dashboard and core features, deployed live." },
    faqs: [
      { q: "What is a SaaS MVP?", a: "A Minimum Viable Product is the smallest version of your software that real customers can sign up for, pay for and use, so you can test the idea before building everything." },
      { q: "Can you add payments to my SaaS?", a: "Yes. I set up Stripe subscriptions, one-time payments and webhooks so access updates automatically when someone pays or cancels." },
      { q: "What happens after the MVP launches?", a: "I hand over the code and deployment, and I can keep improving the product as you get feedback from users." },
      { q: "How much does an MVP cost and how long does it take?", a: "An AI MVP or prototype starts from $199 and typically takes 1-2 weeks. A fuller web app or SaaS starts from $499 and typically takes 2-4 weeks." },
      { q: "Can you fix or finish an app I built with an AI tool?", a: "Yes. If you built a first version with Lovable, Bolt or a similar AI tool and it keeps breaking, I can review the code, fix bugs, auth and payments, and get it ready for real users." },
    ],
  },
  {
    slug: "react-nodejs-developer",
    keyword: "React.js & Node.js Developer",
    title: "React & Node.js Developer",
    description:
      "Freelance React and Node.js developer for web and mobile apps: React frontends, Node.js APIs and React Native apps for iOS and Android. Remote worldwide.",
    h1: "React.js & Node.js Developer",
    intro: [
      "I build fast, clean React frontends and the Node.js APIs behind them. With React Native and Expo, I also ship iOS and Android apps from the same JavaScript and TypeScript skills.",
      "I've taken a mobile app from informal requirements all the way to App Store and Google Play submission as the sole developer.",
    ],
    build: [
      { title: "React frontends", text: "Responsive interfaces with React, Redux Toolkit and Tailwind CSS that are quick and easy to use." },
      { title: "Node.js backends", text: "Express APIs with authentication, file uploads, payments and third-party integrations." },
      { title: "Mobile apps", text: "Cross-platform iOS and Android apps with React Native, Expo and push notifications." },
      { title: "AI features", text: "OpenAI-powered reports, scores and chatbots built into your app." },
    ],
    projects: ["inspecai", "lolo-platform", "cheap-verifier"],
    stack: ["React", "React Native (Expo)", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express", "OpenAI API", "Google Maps API"],
    faqs: [
      { q: "Do you build both web and mobile apps?", a: "Yes. I build web apps with React and mobile apps for iOS and Android with React Native, both talking to the same Node.js backend." },
      { q: "Can you publish my app to the App Store and Google Play?", a: "Yes. I've handled the EAS build and release pipeline and submitted an app to both stores." },
      { q: "Can you fix a broken React app or a Lovable app?", a: "Yes. I fix React and Node.js bugs, broken login and payments, and apps first built with AI tools like Lovable or Bolt that need a developer to make them production-ready." },
      { q: "Do you work remotely?", a: "Yes, 100% remotely from Lahore, Pakistan, with clients worldwide. I reply within 24 hours." },
      { q: "What are your starting prices?", a: "AI MVP from $199 (1-2 weeks) and a full web app or SaaS from $499 (2-4 weeks). Bug fixes are quoted after I see the issue." },
    ],
  },
  {
    slug: "custom-web-application-development",
    keyword: "Custom Web Application Development",
    title: "Custom Web App Development",
    description:
      "Custom web application development from $499: dashboards, CRMs, admin panels and business tools with React, Node.js and MongoDB. Typically 2-4 weeks.",
    h1: "Custom Web Application Development",
    intro: [
      "Spreadsheets and off-the-shelf tools only go so far. I build custom web applications, dashboards and CRMs that fit the way your business works, so your team spends less time on manual work.",
      "From real estate platforms with lead tracking to admin dashboards with live charts, I build tools that people actually use every day.",
    ],
    build: [
      { title: "Dashboards", text: "Live charts and reports that show what's happening in your business at a glance." },
      { title: "CRMs & lead tracking", text: "Manage leads, clients, approvals and follow-ups in one place." },
      { title: "Admin panels", text: "Control users, content, listings and permissions without touching code." },
      { title: "Automation", text: "Document generation, notifications and AI workflows that remove repetitive tasks." },
    ],
    projects: ["cheap-verifier", "curriculum-r-trivial", "inspecai"],
    stack: ["React", "Node.js", "Express", "MongoDB", "PostgreSQL", "Socket.io", "Recharts", "Stripe", "OpenAI API"],
    offer: { name: "Web App / SaaS", price: 499, timeline: "Typical timeline: 2-4 weeks", text: "Custom dashboard, CRM or business tool with accounts, roles and an admin panel." },
    faqs: [
      { q: "What is a custom web application?", a: "Software built specifically for your business, such as a dashboard, CRM, booking system or internal tool, instead of a generic product you have to work around." },
      { q: "How do we start?", a: "Tell me your goal, who will use it and your budget. I'll come back with a clear plan of screens and features before any building starts." },
      { q: "How much does a custom web application cost?", a: "A custom web app, dashboard or CRM starts from $499 and typically takes 2-4 weeks. The final price depends on features and is agreed before work starts." },
      { q: "Can it replace our spreadsheets?", a: "Usually yes. I build the dashboard, roles and reports around how your team already works, then your data lives in one place instead of scattered sheets." },
      { q: "Do you work with small businesses outside Pakistan?", a: "Yes. I work 100% remotely from Lahore, Pakistan with clients worldwide and reply within 24 hours." },
    ],
  },
{
    slug: "ai-chatbot-development",
    keyword: "AI Chatbot Development",
    title: "AI Chatbot Development Services",
    description:
      "AI chatbot for small businesses from $150, live in 3 days: answers questions 24/7, captures leads, 2-minute demo on your own site before you pay.",
    h1: "AI Chatbot Development for Small Businesses",
    intro: [
      "Customers ask the same questions every day. I build AI chatbots that answer them on your website, 24/7, using your own business information, and pass real leads to you.",
      "I've built OpenAI features into production apps, like auto-generated inspection reports, health scores and repair cost estimates in the InspecAI mobile app.",
    ],
    build: [
      { title: "Website chatbots", text: "A chat widget on your site that answers questions about your services, prices and hours." },
      { title: "Lead capture", text: "The bot collects name, email and what the visitor needs, and sends it straight to you." },
      { title: "AI inside your app", text: "OpenAI-powered reports, summaries and scores built into your web or mobile app." },
      { title: "Workflow automation", text: "Automate repetitive tasks like replies, document generation and notifications." },
    ],
    projects: ["inspecai", "curriculum-r-trivial"],
    stack: ["OpenAI API", "React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT"],
    offer: { name: "AI Chatbot Setup", price: 150, timeline: "Live in 3 days", text: "Chatbot trained on your business and added to your website, with a 2-minute demo on your own site before you pay." },
    faqs: [
      { q: "What can an AI chatbot do for my business?", a: "It answers common customer questions instantly, works around the clock and collects leads while you're busy, so fewer enquiries are missed." },
      { q: "Will the chatbot know about my business?", a: "Yes. It's set up with your own information, like services, prices, hours and FAQs, so its answers are about your business." },
      { q: "Can it work on my existing website?", a: "Yes. The chatbot is added to your current site as a small widget, whether it's WordPress, Shopify or a custom site." },
      { q: "How much does an AI chatbot cost and how fast is it live?", a: "AI chatbot setup starts from $150 and is live in 3 days. You get a 2-minute demo on your own site before you pay." },
      { q: "Can you build a chatbot for a clinic, like a dental practice?", a: "Yes. For clinics the chatbot answers treatment, price and opening-hours questions, captures appointment enquiries with name and contact details, and tells patients with an emergency to call the clinic directly." },
      { q: "What if the chatbot doesn't know an answer?", a: "It is set up to hand over to you instead of guessing, and it collects the visitor's details so you can follow up." },
    ],
  },
];
