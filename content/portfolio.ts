// Everything the site says about Sanyam lives here. The page and the figure's
// answers both read from this file, so nothing else needs editing.

/** One slide in a project's film. A `video` plays through, then the slides move on; `image` doubles as its poster. */
export type Shot = { image?: string; video?: string; alt: string; caption: string };

/**
 * A question the figure offers while a project is open. `label` is the button; a typed
 * question that contains any of `keys` gets the same `answer`. Keep answers to a few lines.
 */
export type Question = { label: string; keys: string[]; answer: string };

export type Project = {
  title: string;
  /** Names must match the skill names below for skill highlighting to find this project. */
  skills: string[];
  summary: string;
  problem: string;
  built: string;
  status: string;
  /** Leave out until it's written; the page skips it and the figure says so. */
  hard?: string;
  /** Add these once the project is deployed; each appears on the page as soon as it is set. */
  liveUrl?: string;
  sourceUrl?: string;
  image?: string;
  shots: Shot[];
  questions: Question[];
};

const skillGroups = [
  { label: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL", "Java", "C/C++"] },
  { label: "Backend", items: ["FastAPI", "Flask", "Node.js", "Express.js", "REST APIs"] },
  { label: "Frontend", items: ["React", "Vite"] },
  { label: "Databases", items: ["MongoDB", "MySQL", "ChromaDB"] },
  { label: "Data and AI", items: ["Data processing", "Log ingestion", "Ollama", "LLM integration", "AI agents", "Embeddings", "Vector search"] },
  { label: "Security", items: ["API security testing", "Access control", "JWT", "SSRF protection"] },
  { label: "Automation and testing", items: ["Selenium WebDriver", "PowerShell", "End-to-end testing", "Debugging"] },
  { label: "Systems and tools", items: ["Linux", "Windows", "macOS", "Git", "GitHub", "Postman", "AWS EC2", "Docker", "Chromium"] },
];

const email = "sanyamsingh0205@gmail.com";

export const portfolio = {
  name: "Sanyam Singh",
  role: "Software engineer",
  city: "India",
  intro:
    "I build reliable backend services in Python, along with REST APIs, cross-platform automation and locally hosted LLM integrations. The soft one in the scarf is me.",
  focus: "backend services, automation and AI-assisted information retrieval",
  // The answers a recruiter screens for, shown on the first screen.
  facts: [
    { label: "Last role", value: "Software Development Engineer I, Teleperformance, until Nov 2026" },
    { label: "Focus", value: "Python backend, automation, LLM integration" },
    { label: "Based in", value: "India" },
    { label: "Education", value: "B.Tech in IT, Amity University. CGPA 8.15/10" },
  ],
  skillGroups,
  skills: "Python, FastAPI, Node.js, SQL and MongoDB, plus LLM integration with Ollama and vector search",
  experience: [
    {
      title: "Software Development Engineer I",
      where: "Teleperformance",
      when: "Jul 2025 – Nov 2026",
      note: "Cross-platform network monitoring in Python and PowerShell, backend workflows for device telemetry and logs, and locally hosted LLM workflows for natural-language investigation of device data.",
    },
    {
      title: "Business Intern",
      where: "BT Group",
      when: "Jan 2025 – Jul 2025",
      note: "Root-cause analysis of enterprise connectivity and performance incidents across routers, switches and firewalls.",
    },
    {
      title: "Web Developer Intern",
      where: "ReKart Innovation",
      when: "May 2024 – Aug 2024",
      note: "Built a MERN purchase-order application with vendor management, backend APIs and PDF generation.",
    },
  ],
  education: [
    { title: "Major Certification in Artificial Intelligence", where: "Indian Institute of Technology Ropar", when: "Nov 2024 – Jun 2026" },
    { title: "B.Tech in Information Technology", where: "Amity University, CGPA 8.15/10", when: "2021 – 2025" },
  ],
  certifications: [
    "NPTEL: Introduction to Machine Learning",
    "Cisco CCNAv7: Introduction to Networks; Switching, Routing and Wireless Essentials; Enterprise Networking, Security and Automation",
  ],
  email,
  /** A LinkedIn or GitHub row only appears while its href is set. */
  contact: [
    { label: "Based in", value: "India", href: "" },
    { label: "LinkedIn", value: "sanyam-singh0205", href: "https://www.linkedin.com/in/sanyam-singh0205" },
    { label: "GitHub", value: "Sanyam0205", href: "https://github.com/Sanyam0205" },
  ],
  resumeUrl: "/Sanyam_Singh_Resume.pdf",
  /** Link to this site's source, shown in the "how he's built" note when set. */
  sourceUrl: "",
  projects: [
    {
      title: "breakAPI",
      skills: ["Node.js", "JavaScript", "REST APIs", "API security testing", "Access control", "JWT", "SSRF protection", "End-to-end testing"],
      summary: "Checks APIs you own, or are authorized to test, for security weaknesses such as broken access control and cross-account data exposure.",
      problem: "APIs can ship with broken access control, authentication gaps, IDOR/BOLA exposure and unsafe input handling, and testing for these needs real guardrails.",
      built: "A dependency-free Node.js scanner that imports OpenAPI and Postman specs and runs configuration, authentication, authorization, input and rate-limit checks. No test runs until consent is recorded and the target is in approved scope.",
      status: "Working, with a built-in demo lab: plant flaws in a simulated multi-tenant SaaS API, scan it, and compare what was planted with what was found. 28 end-to-end tests, and a retest reports each finding as fixed, still open or new.",
      hard: "Making a scanner safe to run. Every request goes through one guarded client that enforces consent, exact host scope, proof of control, budgets and stop conditions.",
      sourceUrl: "https://github.com/Sanyam0205/BreakAPI",
      image: "/projects/breakapi-results.jpg",
      shots: [
        { video: "/projects/breakapi.mp4", image: "/projects/breakapi-lab.jpg", alt: "Screen recording of breakAPI's demo lab: five flaws are planted in a sandbox API, a scan runs, and the planted-versus-detected table and a critical finding are shown.", caption: "Plant five flaws, scan, see what it caught" },
        { image: "/projects/breakapi-lab.jpg", alt: "breakAPI simulation playground with checkboxes for flaws to plant, grouped by test category.", caption: "Choose which flaws to plant in a sandbox API" },
        { image: "/projects/breakapi-results.jpg", alt: "Completed scan showing planted versus detected: every planted flaw found and no false alarms on patched ones.", caption: "Planted vs detected, checked against ground truth" },
        { image: "/projects/breakapi-finding.jpg", alt: "A critical finding, a JWT signed with a guessable secret, with impact, fix and evidence, above the request log.", caption: "Every finding with impact, fix and evidence" },
      ],
      questions: [
        { label: "Can I try it?", keys: ["try", "demo", "live", "play with", "use it"], answer: "Yes, on your own computer: it needs only Node.js 22, and the README has the steps. The demo lab scans a practice API, so you don\'t need a target. It isn\'t hosted right now; the video shows a full run." },
        { label: "How does it stay safe?", keys: ["safe", "consent", "guard", "scope", "legal", "permission", "authoriz"], answer: "Nothing runs without recorded consent and an exact host scope. Every request goes through one guarded client with proof of control, request budgets and stop conditions, and DELETE is never sent." },
        { label: "What does it check?", keys: ["check", "test for", "scan for", "look for", "detect", "vulnerab", "find"], answer: "Configuration and CORS, exposed files, authentication and JWT flaws, cross-account access (IDOR/BOLA), input handling and rate limits, plus opt-in synthetic writes for validation and business logic." },
        { label: "How do you know it works?", keys: ["accura", "false", "know it works", "prove", "reliab"], answer: "The playground plants known flaws and scores planted against detected, so misses and false alarms both show up. There are also 28 end-to-end tests." },
        { label: "What can it import?", keys: ["import", "openapi", "swagger", "postman", "spec"], answer: "OpenAPI 3 and Swagger 2 specs, Postman v2 collections, or a plain list of endpoints like GET /users/{id}." },
        { label: "Any dependencies?", keys: ["dependen", "framework", "library", "npm"], answer: "None. It's a plain Node.js 22 server and a vanilla JavaScript single-page app, with no build step." },
      ],
    },
    {
      title: "GiggleGig",
      skills: ["TypeScript", "Node.js", "React", "Vite", "SQL", "Python", "AI agents", "LLM integration"],
      summary: "A job search that runs itself on my own computer. Upload a resume once and it finds roles, drops the ones that don't fit, checks they're still open and writes tailored CVs, but never sends or submits anything. Built on the open-source career-ops engine.",
      problem: "A job search means watching many boards, judging each role, tailoring a CV and keeping track of it all, every day.",
      built: "A Node and SQLite orchestrator around career-ops, with a three-screen React desk. Every few hours it reads curated job boards and 80+ company career pages, applies my rules, has agents review what's left, and prepares fact-checked one-page CVs for the best one or two a day.",
      status: "Built for my own search. It runs locally on my own AI plan with no logins, so there's no public demo. The video and screenshots use sample data.",
      hard: "Letting it run on its own without overstepping. It searches and drafts unattended, but agents get a narrow tool allowlist, sending and deleting are blocked in code, and applying is always my click.",
      sourceUrl: "https://github.com/Sanyam0205/GiggleGig",
      image: "/projects/gigglegig-tile.jpg",
      shots: [
        { video: "/projects/gigglegig.mp4", image: "/projects/gigglegig-jobs.jpg", alt: "Screen recording of GiggleGig with sample data: a job is turned down with a reason, another is opened, a tailored CV and its reviews are read, a job is marked as applied, then the Applied and Settings screens and the dark theme.", caption: "From the day's short list to an application" },
        { image: "/projects/gigglegig-jobs.jpg", alt: "Jobs screen: six roles, each with a fit score, company, place, pay and a one-line reason, and buttons to apply, tailor a CV or turn it down.", caption: "Jobs: at most ten, all open, each with a reason" },
        { image: "/projects/gigglegig-cv.jpg", alt: "A tailored CV open beside the job list, with scores from three reviewers and a requirement the resume does not claim.", caption: "A tailored CV, its three reviews and the gap it won't hide" },
        { image: "/projects/gigglegig-applied.jpg", alt: "Applied screen: one application with no news for 70 days, one interview, and the applications waiting for a reply.", caption: "Applied: who has replied and who has gone quiet" },
        { image: "/projects/gigglegig-settings.jpg", alt: "Settings screen: how often it searches, the resume, the rules a job must meet, and a table of boards with how many good matches each gave.", caption: "Settings: my rules, and which boards earn their place" },
      ],
      questions: [
        { label: "Does it apply for you?", keys: ["apply for", "submit", "send", "on its own", "automatic"], answer: "No. It searches and drafts by itself, then stops. Apply checks the job is still open and opens the real page; I submit it, and I send any message myself." },
        { label: "Where does it look?", keys: ["where does it look", "find job", "source", "board", "platform", "linkedin", "naukri"], answer: "Smaller, curated places: Wellfound, Y Combinator, Instahyre, Hirist, Arc.dev, Himalayas, startup boards from Peak XV, Lightspeed, Accel and Antler, and 80+ company career pages. LinkedIn, Naukri and Indeed are off: too much noise for too few matches." },
        { label: "How does it score roles?", keys: ["score", "rank", "rate", "evaluat", "triage", "fit"], answer: "Rules on years, place, pay and title drop the misses before any AI runs. Then an agent reads the full posting and scores it against my profile. Jobs I turn down, and why, shape the next review." },
        { label: "Are the CVs truthful?", keys: ["cv", "truth", "honest", "fact", "tailor", "make up", "invent"], answer: "Yes. Each CV uses only facts from my resume and is fact-checked against it, then read by three reviewer agents: an ATS parser, a recruiter and a hiring manager." },
        { label: "Why isn't it online?", keys: ["online", "live", "demo", "host", "deploy", "try it"], answer: "It runs on my machine on my own AI plan, and the desk has no logins by design, so it shouldn't face the internet. The video shows the real app with sample data." },
        { label: "What does it cost to run?", keys: ["cost", "price", "token", "expensive", "money"], answer: "At API prices, a quick review is about $0.02 for eight roles, a full evaluation about $0.40 and a tailored CV about $1.50. It prepares at most two CVs a day by itself." },
      ],
    },
    {
      title: "PrintsBee",
      skills: ["Python", "FastAPI", "REST APIs", "SQL", "TypeScript", "Docker"],
      summary: "Runs a small 3D-print shop: filament stock that updates itself after each print, reorder alerts, product costing, ideas and customer orders.",
      problem: "A home print business loses track of filament. Nobody weighs spools after every print, so colours run out mid-job and prices are guessed.",
      built: "Three Python services in one Docker container: a bridge that reads the printer's cloud history and deducts the grams used, a Telegram bot for alerts, forecasts and ideas, and the inventory app. The inventory app started as a fork of an open-source, MIT-licensed spool manager; the bridge, bot, forecast, costing and orders are what I added.",
      status: "Working at home on a Bambu Lab A1. Automatic deduction still runs in dry-run mode while I check it against real prints. The video and screenshots use sample data.",
      hard: "Never taking the wrong amount off a spool. Failed prints, a material mismatch or an unclear loaded spool all go to manual review, and prints from before the first run are never deducted.",
      sourceUrl: "https://github.com/Sanyam0205/PrintsBee",
      image: "/projects/printsbee-tile.jpg",
      shots: [
        { video: "/projects/printsbee.mp4", image: "/projects/printsbee-dashboard.jpg", alt: "Screen recording of PrintsBee with sample data: a finished 76.8 gram print is deducted from the loaded spool, an idea is costed, and a delivered order becomes a sale.", caption: "From a finished print to a sale" },
        { image: "/projects/printsbee-dashboard.jpg", alt: "Dashboard showing filament in stock, its value, colours running low and how many days each colour will last.", caption: "Stock, value and what runs out next" },
        { image: "/projects/printsbee-prints.jpg", alt: "Prints page: each print with its grams and the spool it was deducted from, and one unfinished print marked for review.", caption: "Every print, and the spool it came from" },
        { image: "/projects/printsbee-ideas.jpg", alt: "Ideas page: product cards with the cost per piece, a suggested price and whether the loaded spool is enough.", caption: "What a piece costs and what to charge" },
        { image: "/projects/printsbee-orders.jpg", alt: "Orders page with sales, revenue, profit and unpaid totals above open orders and the sales log.", caption: "Orders, sales and profit" },
      ],
      questions: [
        { label: "How does it know what was used?", keys: ["know what", "deduct", "grams", "weigh", "track", "used"], answer: "The bridge polls the printer's cloud history. When a print finishes, its sliced weight comes off the one spool marked as loaded." },
        { label: "What if a print fails?", keys: ["fail", "cancel", "wrong", "mistake", "review"], answer: "Nothing is deducted. The cloud reports the full sliced weight even for a cancelled print, so it goes to review with an estimate and I pick the amount." },
        { label: "How does it price a product?", keys: ["cost", "price", "charge", "profit", "margin"], answer: "Filament, electricity, an allowance for failed prints and packaging give a cost per piece, then a markup gives a suggested price. It also checks that the loaded spool is enough." },
        { label: "What does the bot do?", keys: ["bot", "telegram", "alert", "notif", "remind"], answer: "It warns when a colour is running low, reports finished and failed prints, reminds us of due orders, and saves product links or screenshots as ideas." },
        { label: "What did you build yourself?", keys: ["yourself", "fork", "open source", "open-source", "original", "your part"], answer: "The bridge, Telegram bot, stock forecast, costing, ideas and orders. The inventory app started as a fork of an open-source spool manager, which I extended." },
        { label: "Can I try it?", keys: ["try", "demo", "live", "online", "host"], answer: "There's no public demo, because it's tied to my printer and has no logins. The code is on GitHub and runs with Docker." },
      ],
    },
  ] as Project[],
};
