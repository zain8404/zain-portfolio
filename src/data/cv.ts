// Exact content of Zain_Resume.pdf (uploaded 2026-12-08). Edit here to update the /resume page.
export const cv = {
  name: "Zain-Ul-Aabideen",
  title: "Full Stack MERN Developer",
  summary:
    "Full Stack MERN Developer with 1.5+ years of professional experience building scalable, production-ready SaaS platforms, CRMs, and real-time systems. Skilled in React, Node.js, TypeScript, MongoDB, and PostgreSQL, with strong experience in REST API design, unit testing, JWT authentication, real-time WebSockets, and third-party payment integrations. Known for delivering clean, high-performing products on schedule.",
  education: {
    degree: "BS Computer Science, University of Agriculture Faisalabad",
    year: "Graduated: 2024",
    coursework:
      "Data Structures & Algorithms, Database Systems, Software Engineering, Cloud Computing, Web Technologies, Network Security, Operating Systems, Object-Oriented Programming, Mobile App Development.",
  },
  skills: [
    ["Languages", "JavaScript (ES6+), TypeScript, SQL, HTML5, CSS3"],
    ["Frontend", "React.js, React Native, Expo, Redux Toolkit, TailwindCSS, MUI, Vite"],
    ["Backend", "Node.js, Express.js, RESTful APIs, WebSockets, Socket.io"],
    ["Databases", "MongoDB, PostgreSQL, Firebase, Redis"],
    ["Payments & Auth", "Stripe, JWT, OAuth 2.0, bcrypt, Google Auth"],
    ["Tools", "Git, GitHub, Swagger/OpenAPI, Postman, VS Code, Claude Code, Unit Testing"],
  ],
  experience: [
    {
      company: "Bugmonks • Lahore",
      dates: "04/2025 to Present",
      role: "Full-Stack Developer • Full Time",
      points: [
        "Built and shipped full-stack features every sprint with React.js, Node.js, Express.js, MongoDB, and PostgreSQL, and kept delivery on schedule across milestones.",
        "Sped up slow API endpoints by tuning queries, adding indexes, and caching frequently used data in Redis, so the app stayed responsive under heavy traffic.",
        "Built cross-platform React Native apps for iOS and Android with Expo, so the team could maintain one shared codebase instead of separate native builds.",
        "Worked closely with a cross-functional team using Git branching workflows, which cut down merge conflicts and made code reviews smoother.",
        "Built a payments setup covering Stripe subscriptions, one-time checkouts, and manual invoicing, all tied to one access layer so users only see the content they have paid for.",
        "Developed real-time features with Socket.io, including live messaging, online presence, and progress updates, so users always see fresh information without refreshing the page.",
        "Designed a RESTful API fully documented in Swagger, which made frontend integration quicker and helped new developers get up to speed fast.",
      ],
    },
    {
      company: "DevWolf • Lahore",
      dates: "02/2025 to 04/2025",
      role: "Full-Stack Developer • Full Time",
      points: [
        "Built and deployed a full-featured real estate SaaS platform with advanced filtering, property comparisons, saved listings, and application tracking.",
        "Integrated a Stripe payment gateway along with third-party document generation, which removed a large share of the manual paperwork.",
        "Added real-time WebSocket notifications and role-based access control across all user roles, with no unauthorised access issues after launch.",
        "Designed an admin panel for managing listings, tracking leads, handling approvals, and viewing analytics, which the ops team picked up from day one without extra training.",
      ],
    },
  ],
  projects: [
    {
      title: "Curriculum R-Trivial: Full-Stack SaaS Education Platform",
      stack: "React 19 | Redux Toolkit | TailwindCSS 4 | jsPDF | MongoDB | Redis | Stripe | Nodemailer | Multer | Cloudinary | Swagger | JWT",
      points: [
        "Built a SaaS platform for UK educators, aligned to the national curriculum, with drag and drop quiz and vocabulary builders and question banks that can be filtered by Key Stage, Year Group, Subject, and Topic.",
        "Set up a payments system with three channels: Stripe recurring subscriptions, one-time Checkout Sessions for lesson packs, and a manual invoice flow for institutional buyers, all managed through a single content access layer.",
        "Built a PDF export that runs entirely in the browser with jsPDF, offering paper size and orientation options, grid and list layouts, a mark scheme appendix, and several flashcard modes, with no server-side rendering needed.",
        "Designed a team structure that lets one subscriber share platform access with colleagues, with subscriptions passed down to team members and Mongoose virtual properties powering the team management screen.",
        "Delivered secure dual-token JWT authentication with Google OAuth, SHA-256 email verification, and silent background token refresh, so sessions stay smooth and safe for every user role.",
      ],
    },
    {
      title: "Lolo Platform: Hyper-Local Social & Business Discovery App",
      stack: "React Native (Expo) | TypeScript | Redux Toolkit | Node.js | MongoDB | Socket.io | JWT | Swagger | Expo Server SDK",
      points: [
        "Built a location-aware social discovery app using MongoDB 2dsphere geospatial indexes for fast proximity queries, letting users filter community content and businesses by an adjustable discovery radius.",
        "Developed a real-time messaging layer with Socket.io, including two-way communication, typing indicators, private rooms, and live presence that maps each user to their active socket connections.",
        "Implemented a dynamic accent color branding system where user and business color choices carry across map markers, borders, and UI accents, giving each account its own identity.",
        "Integrated Expo Server SDK push notifications and a community moderation and reporting workflow, keeping users engaged and content safe without manual admin work.",
      ],
    },
    {
      title: "InspecAI: AI-Powered Property Inspection Mobile App",
      stack: "React Native (Expo) | Expo Router | Node.js | Express.js | MongoDB | JWT | Stripe | OpenAI API | Google Maps API | EAS",
      points: [
        "Built the entire mobile app and backend from scratch as the sole developer for an international property inspection client, turning informal verbal requirements into a clear scope delivered across five milestones.",
        "Designed separate flows for Inspectors, Buyers, and Sellers with role-based access, plus a complete auth system covering signup, email verification, password reset, and JWT sessions.",
        "Created a guided room-by-room capture workflow with photo, video, and voice-note support, so inspectors can document a whole property quickly on site.",
        "Integrated the OpenAI API to analyze inspection data and generate defect reports, property health scores, and repair cost estimates, then used Google Maps to suggest top-rated local contractors for each issue.",
        "Implemented Stripe payments with webhook-based confirmation for report unlocking, along with Expo push notifications for scan, report, and payment updates.",
        "Generated professional PDF inspection reports from structured app data and managed the full EAS build and release pipeline for iOS and Android, through App Store and Google Play submission.",
      ],
    },
    {
      title: "Cheap Verifier: Email Verification SaaS (Frontend)",
      stack: "React | Vite | Redux Toolkit | Socket.io | Tailwind CSS | Axios | Recharts",
      points: [
        "Built a real-time bulk validation dashboard where Socket.io delivers live progress updates for large CSV uploads, so users no longer need to refresh the page to see job status.",
        "Designed an admin operations dashboard with Recharts visualizations showing server health stats, per-domain validation success rates, and queue depth, giving stakeholders a clear view of operations at a glance.",
        "Delivered three role-specific interfaces (Client, Administrator, Customer Service) with route-level access guards, so each user type only sees the tools and data that matter to their role.",
        "Implemented a versioned API credit and coupon management UI (v1/v1.1) that lets clients top up usage themselves and connect directly to API-based validation for their workflows.",
      ],
    },
  ],
};
