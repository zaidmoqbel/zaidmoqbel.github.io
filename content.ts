/**
 * Everything the site says lives in this file.
 * Edit text, projects and links here; the desktop, the terminal, the
 * quick view page and the search metadata all update from it.
 */

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  /** "featured" shows at the top of Projects, "other" goes in the folder. */
  group: "featured" | "other";
  summary: string;
  status: string;
  stack: string[];
  problem?: string;
  built?: string[];
  results?: string[];
  next?: string;
  links: Link[];
  /** Put the file in public/projects. Leave out if you have no image. */
  image?: {
    src: string; alt: string; width: number; height: number;
    /** Optional taller version, shown on phones instead. */
    narrow?: { src: string; width: number; height: number };
  };
  /** Bullets for the résumé. Projects without them stay off it. */
  resume?: string[];
};

export const profile = {
  name: "Zaid Moqbel",
  headline: "Backend & AI Engineer",
  tagline:
    "I look for repetitive work that AI can take over, then build the solution.",
  location: "Amman, Jordan",
  availability: "Available now",
  email: "zaidmoqbel01@gmail.com",
  /** Shown on the résumé and CV. */
  website: "https://zaidmoqbel.github.io",
  github: "https://github.com/zaidmoqbel",
  /** Leave empty to hide LinkedIn everywhere. */
  linkedin: "https://www.linkedin.com/in/zaid-moqbel",
  cv: "/cv/Zaid-Moqbel-CV.pdf",
  languages: ["Arabic", "Turkish", "English"],
  bio: [
    "I'm a computer engineer in Amman who builds backends and AI tools. I look for repetitive work that AI can take over, then build the solution.",
    "My projects tend to start with something that annoyed me. Constant notifications became Command Horizon. Job hunting by hand became a pipeline that does the reading for me. Reviewing AI-generated code at MenaDevs taught me the other half of the job: checking whether the AI is actually right.",
  ],
  facts: [
    "Debugs in three languages, complains in Arabic.",
    "Survived five years of engineering school in Turkey, powered by çay.",
    "Built a focus app because he kept getting distracted.",
    "Got tired of job hunting, so he automated it.",
  ],
  resumeSummary:
    "Computer Engineering graduate who builds backend systems and AI tools. Evaluated AI-generated code at MenaDevs and worked with core banking systems at Arab Bank. Built a local RAG system with its own benchmark, a Windows productivity app, and a live marketplace.",
};

export const projects: Project[] = [
  {
    slug: "command-horizon",
    name: "Command Horizon",
    group: "featured",
    summary:
      "A Windows app that protects deep work by holding back notifications that can wait.",
    status: "Graduation project, built solo",
    stack: ["C#", ".NET 8", "WinUI 3", "Windows App SDK", "OAuth", "REST APIs"],
    problem:
      "Developers lose focus switching between email, GitHub, Jira and whatever just popped up in the corner of the screen.",
    built: [
      "A live focus score based on typing and mouse activity, idle time and window switching.",
      "Deep Work mode, which lets important notifications through, holds the rest, and replays them when you finish.",
      "Gmail, GitHub and Jira widgets in one dashboard.",
      "Privacy by design: it counts key presses but never reads what you type, and keeps tokens in Windows PasswordVault.",
    ],
    results: ["A complete working app, designed and built alone. Not measured with outside users yet."],
    links: [{ label: "Code on GitHub", href: "https://github.com/zaidmoqbel/command-horizon" }],
    image: {
      src: "/projects/command-horizon.svg",
      alt: "Diagram of how Command Horizon works. Typing, mouse, idle time and window switching produce a focus score, which turns on Deep Work mode. During Deep Work, each Windows notification is checked against your rules: important ones show right away, the rest are held and replayed when Deep Work ends. The dashboard also has Gmail, GitHub and Jira widgets, with tokens kept in Windows PasswordVault.",
      width: 1200,
      height: 720,
      narrow: { src: "/projects/command-horizon-tall.svg", width: 600, height: 1600 },
    },
    resume: [
      "Built a Windows app that scores focus from activity signals and holds non-urgent notifications during deep work.",
      "Integrated Gmail, GitHub and Jira through REST APIs and OAuth, with tokens kept in Windows PasswordVault.",
    ],
  },
  {
    slug: "local-rag",
    name: "Local RAG",
    group: "featured",
    summary:
      "Ask questions about your own documents, get answers with citations, and keep every file on your machine.",
    status: "Working, with a published benchmark",
    stack: ["Python", "FastAPI", "Streamlit", "Chroma", "Ollama", "BM25"],
    problem:
      "It is easy to build a document chatbot that sounds right. It is harder to know how often it is right.",
    built: [
      "Ingestion for PDF, Markdown and text files, with dense, keyword and hybrid search.",
      "Answers that cite their source passages, and a refusal when no valid citation backs the answer.",
      "A 45-question benchmark that scores retrieval, correctness, faithfulness and refusals.",
    ],
    results: [
      "Hybrid search put a correct source in the top 5 for every answerable question, up from 97.1% with dense search alone.",
      "It declined every question the documents could not answer.",
      "Answer correctness averaged 2.9 out of 5, as scored by a local model.",
    ],
    next: "Retrieval is strong and answer quality is not there yet, so the generation step is what I'm improving.",
    links: [
      { label: "Code on GitHub", href: "https://github.com/zaidmoqbel/local-rag-evaluation" },
      { label: "Watch the demo", href: "https://github.com/zaidmoqbel/local-rag-evaluation#demo" },
    ],
    image: {
      src: "/projects/local-rag.webp",
      alt: "Local RAG answering a question about json.loads, with the cited source and a table of retrieval scores",
      width: 860,
      height: 800,
    },
    resume: [
      "Built a local question-answering system with cited answers and dense, keyword and hybrid search.",
      "Wrote a 45-question benchmark: hybrid search found a correct source in the top 5 for every answerable question.",
    ],
  },
  {
    slug: "haulplan",
    name: "Haulplan",
    group: "featured",
    summary:
      "A trip planner for truck drivers that turns a route into a schedule that follows US driving-hour rules, with printable daily logs.",
    status: "Live, built for a full-stack assessment",
    stack: ["Python", "Django", "React", "Leaflet", "OSRM", "Docker"],
    problem:
      "US truck drivers must fit every trip inside strict limits on driving hours, breaks and rest, and keep a log of every day.",
    built: [
      "A scheduling engine for the 11-hour, 14-hour and 70-hour limits, with breaks, fuel stops and restarts.",
      "Road routing on an interactive map, with cached and rate-limited calls to the public map services.",
      "Daily log sheets that export to PDF.",
      "Automated checks on every push with GitHub Actions.",
    ],
    results: ["Deployed and open to try. The free server can take a moment to wake up."],
    links: [
      { label: "Open the live app", href: "https://haulplan.onrender.com/" },
      { label: "Code on GitHub", href: "https://github.com/zaidmoqbel/haulplan" },
    ],
    image: {
      src: "/projects/haulplan.webp",
      alt: "Haulplan showing a planned route from Chicago to Dallas with distance, driving time and rest",
      width: 1280,
      height: 800,
    },
    resume: [
      "Built a Django and React trip planner that schedules driving, breaks and rest within US hours-of-service limits.",
    ],
  },
  {
    slug: "job-hunt-assistant",
    name: "Job-Hunt Assistant",
    group: "featured",
    summary:
      "Ranks job postings in Amman against my CV with a local AI model, sends the best ones to Telegram, and prepares the application when I ask.",
    status: "In daily use on my own machine",
    stack: ["Python", "FastAPI", "n8n", "Ollama", "PostgreSQL", "pgvector", "Docker", "Telegram"],
    problem:
      "Reading job boards every day is slow, and most postings don't fit.",
    built: [
      "Reads job alerts from Gmail, pulls out each posting with a local model, and removes duplicates.",
      "Scores every job in three steps: hard filters, similarity to my CV with pgvector, then a judgement by the local model that must come back as valid JSON.",
      "Sends a Telegram digest with Apply and Skip buttons. Apply prepares a cover letter, form answers and a ready email, which I check and send myself.",
      "Cover letters reuse lines from my CV word for word, so they can't invent experience.",
      "Runs entirely on my PC in Docker, so my CV never goes to a cloud AI service.",
    ],
    results: [
      "Working on real LinkedIn alerts from Gmail, with matches arriving in Telegram.",
      "Covered by unit tests and end-to-end tests against a real Postgres database.",
    ],
    next: "Score quality isn't measured yet. Next I'll label 30 to 50 real postings and check how well the scores rank them.",
    links: [{ label: "Code on GitHub", href: "https://github.com/zaidmoqbel/job-hunt-assistant" }],
    resume: [
      "Built a local job matcher with FastAPI, n8n, Ollama and pgvector that scores postings against a CV and sends matches to Telegram.",
      "Prepares applications on request, with cover letters limited to the CV's own lines. Covered by unit and end-to-end tests.",
    ],
  },
  {
    slug: "montajak",
    name: "MONTAJAK",
    group: "featured",
    summary: "A marketplace where content creators find and hire video editors.",
    status: "Live, early stage, built solo",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Dodo Payments", "Vercel"],
    problem:
      "Creators need editors whose style fits their work, and editors need somewhere to show it.",
    built: [
      "Accounts, database, file storage and payments, end to end.",
      "Editor profiles with work samples, reviews and direct messages.",
      "Row-level security in PostgreSQL, so the database itself controls who can read each record.",
      "A test guide covering front end, back end and security, with findings graded by severity.",
    ],
    results: ["Launched and open to the public. The code is private."],
    links: [{ label: "Visit montajak.app", href: "https://montajak.app" }],
    image: {
      src: "/projects/montajak.webp",
      alt: "MONTAJAK home page with the headline Where great content finds its cut",
      width: 1280,
      height: 800,
    },
    resume: [
      "Built and launched a full-stack marketplace with accounts, storage, messaging, payments and row-level security.",
    ],
  },
  {
    slug: "android-malware-detection",
    name: "Android malware detection",
    group: "other",
    summary: "A machine-learning pipeline that classifies Android apps using the NATICUSdroid dataset.",
    status: "Machine-learning project",
    stack: ["Python", "Machine learning"],
    links: [],
  },
  {
    slug: "expense-tracker",
    name: "Expense tracker",
    group: "other",
    summary: "An Android app for recording income and spending.",
    status: "University project",
    stack: ["Flutter", "Dart", "MySQL"],
    links: [{ label: "Code on GitHub", href: "https://github.com/zaidmoqbel/money-expense-application" }],
  },
  {
    slug: "unity-2d-game",
    name: "2D game",
    group: "other",
    summary: "A 2D game made in Unity.",
    status: "Unity project",
    stack: ["Unity", "C#"],
    links: [],
  },
  {
    slug: "unity-vr",
    name: "VR project",
    group: "other",
    summary: "A virtual reality project made in Unity.",
    status: "Course project",
    stack: ["Unity", "C#"],
    links: [],
  },
];

export const experience = [
  {
    role: "AI Engineer (monthly contract)",
    org: "MenaDevs",
    place: "Amman, Jordan",
    dates: "Sep 2026 – Dec 2026",
    points: [
      "Evaluated AI-generated code for correctness, completeness and fit with the requirements.",
      "Found bugs, missing changes and failure cases, and compared alternative implementations.",
      "Reviewed commit messages and pull request descriptions for accuracy and test coverage.",
    ],
  },
  {
    role: "Application Specialist Intern",
    org: "Arab Bank",
    place: "Amman, Jordan",
    dates: "Jul 2025 – Sep 2025",
    points: [
      "Worked with core banking systems, including SWIFT, CLIQ and ATM architecture.",
      "Queried data across backend, microservice and middleware layers with SQL and MSSQL.",
      "Worked with Angular and TypeScript in an enterprise team, using Jira and Jenkins CI/CD.",
    ],
  },
];

export const education = {
  degree: "B.Sc. Computer Engineering",
  school: "Yalova University",
  place: "Yalova, Turkey",
  dates: "2021 – 2026",
};

/** usedIn: a project slug, or plain text such as "Arab Bank". */
export const skills: { group: string; items: { name: string; usedIn: string[] }[] }[] = [
  {
    group: "Backend",
    items: [
      { name: "C# / .NET", usedIn: ["command-horizon"] },
      { name: "Python", usedIn: ["local-rag", "job-hunt-assistant", "haulplan", "android-malware-detection"] },
      { name: "Django", usedIn: ["haulplan"] },
      { name: "FastAPI", usedIn: ["local-rag", "job-hunt-assistant"] },
      { name: "REST APIs", usedIn: ["command-horizon", "local-rag", "job-hunt-assistant", "haulplan"] },
      { name: "OAuth", usedIn: ["command-horizon"] },
      { name: "C++", usedIn: [] },
    ],
  },
  {
    group: "AI",
    items: [
      { name: "Evaluating AI output", usedIn: ["MenaDevs", "local-rag"] },
      { name: "Retrieval (RAG)", usedIn: ["local-rag"] },
      { name: "Local models (Ollama)", usedIn: ["local-rag", "job-hunt-assistant"] },
      { name: "Workflow automation (n8n)", usedIn: ["job-hunt-assistant"] },
      { name: "Machine learning", usedIn: ["android-malware-detection"] },
    ],
  },
  {
    group: "Data",
    items: [
      { name: "SQL", usedIn: ["Arab Bank", "montajak"] },
      { name: "Microsoft SQL Server", usedIn: ["Arab Bank"] },
      { name: "PostgreSQL / Supabase", usedIn: ["job-hunt-assistant", "montajak"] },
      { name: "MySQL", usedIn: ["expense-tracker"] },
      { name: "Vector search (pgvector, Chroma)", usedIn: ["job-hunt-assistant", "local-rag"] },
    ],
  },
  {
    group: "Apps and web",
    items: [
      { name: "WinUI 3", usedIn: ["command-horizon"] },
      { name: "TypeScript", usedIn: ["montajak", "Arab Bank"] },
      { name: "JavaScript", usedIn: ["haulplan"] },
      { name: "React / Next.js", usedIn: ["montajak", "haulplan"] },
      { name: "Angular", usedIn: ["Arab Bank"] },
      { name: "Vue / Nuxt", usedIn: ["University web project"] },
      { name: "Flutter / Dart", usedIn: ["expense-tracker"] },
      { name: "Unity", usedIn: ["unity-2d-game", "unity-vr"] },
    ],
  },
  {
    group: "Tools and security",
    items: [
      { name: "Git and GitHub", usedIn: ["MenaDevs", "command-horizon", "haulplan"] },
      { name: "Jira", usedIn: ["Arab Bank"] },
      { name: "Jenkins CI/CD", usedIn: ["Arab Bank"] },
      { name: "Docker", usedIn: ["job-hunt-assistant", "haulplan"] },
      { name: "Linux and networking basics", usedIn: ["Self-study"] },
      { name: "Security basics", usedIn: ["Self-study"] },
    ],
  },
];

export const site = {
  title: "Zaid Moqbel, Backend & AI Engineer in Amman",
  description:
    "Portfolio of Zaid Moqbel, a backend and AI engineer in Amman, Jordan. C#, .NET, Python, local AI and RAG. Explore it as a desktop, or read the one-page version.",
};

export const projectBySlug = (slug?: string) => projects.find((p) => p.slug === slug);
