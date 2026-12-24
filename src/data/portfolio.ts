export const PROJECT_WIDGET_SLUGS = new Set([
  "gitdevhunt",
  "webhistory",
  "cardscope-india",
  "resourcevault",
  "bharat-job-alert",
  "documind",
  "scholarfinder",
  "tech-calendar",
]);

export function hasProjectWidget(slug: string): boolean {
  return PROJECT_WIDGET_SLUGS.has(slug);
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  slug: string;
  repoName?: string;
  name: string;
  eyebrow: string;
  category:
    | "Full-Stack"
    | "AI & ML"
    | "Python & Automation"
    | "Java & CLI"
    | "Frontend & Tools";
  shortDesc: string;
  longDesc: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  secondaryLinks?: ProjectLink[];
  featured: boolean;
  stars?: number;
  forks?: number;
  pushedAt?: string;
  topics?: string[];
  source?: "curated" | "github";
  language: string;
  architecture?: string[];
  metrics?: { label: string; value: string }[];
}

export const PROFILE = {
  name: "Saurabh Rajpoot",
  brandUpper: "SAURABH RAJPOOT",
  handle: "Saurabh1616",
  roleEyebrow: "SOFTWARE DEVELOPER · B.TECH CSE (AI & ML)",
  headline: "Saurabh Rajpoot",
  intro:
    "Engineering student & full-stack developer building production web platforms, AI document pipelines, and automated data systems. Focused on Next.js, TypeScript, Python, and scalable backend architecture.",
  location: "Bhopal, India",
  university: "VIT Bhopal University",
  degree: "B.Tech in Computer Science & Engineering (AI & ML)",
  email: "sprsaurabh4444@gmail.com",
  github: "https://github.com/Saurabh1616",
  linkedin: "https://www.linkedin.com/in/saurabhrajpoot08/",
  instagram: "https://www.instagram.com/oyeeee.saurabh/",
  domain: "https://saurabhcodes.vercel.app",
  customDomain: "https://saurabh1616.is-a.dev",
  availability: "Open for internships & software engineering roles",
};

export const KEY_METRICS = [
  {
    value: "27+",
    label: "Public GitHub repositories shipped",
  },
  {
    value: "17+",
    label: "Live deployments on Vercel, Render & Netlify",
  },
  {
    value: "173+",
    label: "Credit cards indexed in CardScope India",
  },
  {
    value: "VIT '29",
    label: "B.Tech CSE (AI & ML) · VIT Bhopal",
  },
];

export const TECH_STACK = [
  "TypeScript",
  "JavaScript",
  "Python",
  "Java",
  "C++",
  "Next.js",
  "React",
  "Node.js",
  "Express.js",
  "Flask",
  "Tailwind CSS",
  "PostgreSQL",
  "Supabase",
  "Prisma",
  "SQLite",
  "Scikit-learn",
  "Streamlit",
  "GitHub Actions",
  "Docker",
  "Vercel",
];

export const FOCUS_AREAS = [
  {
    title: "Full-Stack Web Platforms",
    description:
      "Designing Next.js App Router applications with TypeScript, PostgreSQL/Supabase, Prisma schemas, and deterministic business logic.",
    icon: "layers",
  },
  {
    title: "AI & Document Intelligence",
    description:
      "Building RAG pipelines, hybrid TF-IDF/BM25 local search, LLM orchestration (Gemini, Groq, Ollama), and predictive ML models.",
    icon: "sparkles",
  },
  {
    title: "Automated Data & Sync Pipelines",
    description:
      "Engineering Telegram scrapers, official .gov.in gazette verifiers, and scheduled GitHub Actions workflows that keep registries fresh.",
    icon: "cpu",
  },
  {
    title: "Developer & Web Exploration Tools",
    description:
      "Shipping GitHub intelligence workbenches, Wayback Machine browsers, VIT student portals, and zero-backend browser utilities.",
    icon: "terminal",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "interview-iq",
    repoName: "Interview-IQ",
    name: "Interview IQ",
    eyebrow: "REACT 19 / EXPRESS 5 / MONGODB / RAG",
    category: "AI & ML",
    shortDesc:
      "AI-powered full-stack interview prep platform running adaptive resume- and job-tailored mock interviews with phrase-level annotations, 6-criteria weighted scoring, STAR analysis, voice input, and PDF reports.",
    longDesc:
      "Interview IQ runs adaptive practice interviews tailored directly to a candidate's uploaded PDF resume and target job description. Built with React 19, TypeScript, Express 5, and MongoDB 8, it computes deterministic weighted scores across six criteria, adjusts difficulty dynamically on a 1–5 scale, highlights verbatim phrases with targeted feedback, and exports formatted PDF reports via PDFKit.",
    highlights: [
      "Deterministic 6-criteria weighted scoring (relevance, correctness, clarity, depth, communication, examples) with automatic 1–5 adaptive difficulty scaling",
      "Hybrid resume RAG retrieval using Gemini embeddings with MongoDB Atlas Vector Search, in-server cosine similarity, and keyword fallback",
      "Hardened HttpOnly JWT cookie rotation, Google OAuth, voice input (useSpeech), STAR behavioral breakdowns, PDFKit reports, and Zero-Key Demo Mode",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Express 5",
      "MongoDB",
      "Gemini API",
      "Groq",
      "Tailwind CSS 4",
      "Vitest",
    ],
    githubUrl: "https://github.com/Saurabh1616/Interview-IQ",
    liveUrl: "https://interviewiq-aihelp.onrender.com",
    featured: true,
    stars: 0,
    forks: 0,
    language: "TypeScript",
    metrics: [
      { label: "Scoring Rubric", value: "6 Criteria" },
      { label: "Difficulty", value: "1–5 Adaptive" },
      { label: "Demo Mode", value: "Zero API Key" },
    ],
    architecture: [
      "Unified AI provider interface (Gemini primary/fallback + optional Groq) enforcing Zod-validated JSON and verbatim quote verification",
      "Express 5 REST API with Mongoose 9 schemas, MongoDB GridFS PDF storage (or Cloudinary), Pino logging, and x-requested-with CSRF protection",
      "GitHub Actions CI running Vitest, React Testing Library, and Supertest suites against a live MongoDB 8 service container",
    ],
  },
  {
    slug: "casehorizon",
    repoName: "CaseHorizon",
    name: "CaseHorizon",
    eyebrow: "TYPESCRIPT / PYTHON / PUBLIC COURT DATA",
    category: "Full-Stack",
    shortDesc:
      "Public-record tracker analyzing how long Indian High Courts and the Supreme Court take to decide cases, paired with live legal news feeds, citation normalization, and browser-side case triage.",
    longDesc:
      "CaseHorizon turns open Indian judicial records into clear, login-free timelines and analytics. Combining a Python ingestion pipeline over AWS Open Data court judgment archives with live RSS/Atom aggregation from ~60 legal feeds and court YouTube channels, it surfaces median decision times, order PDFs, IPC/BNS/CrPC/BNSS citation converters, and client-side CSV stall-risk triage.",
    highlights: [
      "Tracks High Court and Supreme Court decisions from Dattam Labs' CC BY 4.0 open archives with median registration-to-decision timelines and order PDFs",
      "Live intelligence engine polling ~60 legal press, national news, High Court RSS feeds, and official court YouTube channels every 5 minutes",
      "Built-in IPC/BNS/CrPC/BNSS citation normalizer, clustered multi-publisher story ranking, and browser-only CSV case stall-risk triage",
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "Python",
      "AWS Open Data",
      "RSS/Atom Feeds",
      "Vercel",
    ],
    githubUrl: "https://github.com/Saurabh1616/CaseHorizon",
    liveUrl: "https://casehorizon.vercel.app",
    featured: true,
    stars: 0,
    forks: 0,
    language: "TypeScript",
    metrics: [
      { label: "Live Feeds", value: "~60 Sources" },
      { label: "Poll Cadence", value: "5 min" },
      { label: "Access", value: "No Login" },
    ],
    architecture: [
      "pipeline/sync_judgments.py summarizes ~190 MB of High Court & Supreme Court archives daily into compact judgments.json snapshots",
      "pipeline/sync_live_intelligence.py clusters reports across publishers and refreshes media_feed.json and youtube_feed.json",
      "Client-side CSV triage ranks custom case lists by stall risk with zero server uploads; verified by Python and Node test suites",
    ],
  },
  {
    slug: "gitdevhunt",
    name: "DevHunt (GitDevHunt)",
    eyebrow: "NEXT.JS / GITHUB API / MERMAID",
    category: "Full-Stack",
    shortDesc:
      "Discover viral & helpful GitHub repositories, inspect full repo intelligence (languages, contributors, commits, file tree), and visualize any codebase with interactive Mermaid GitDiagrams.",
    longDesc:
      "DevHunt turns GitHub repository discovery into an engineering intelligence workbench. It pairs curated GitHub radar presets (Viral, Rising 48h, Helpful DevTools, Hidden Gems) with interactive Mermaid flowchart diagrams, SVG export, and an AI/deterministic repository breakdown mode.",
    highlights: [
      "Live GitHub REST API radar with curated presets, language/topic filters, 10-minute caching, and rate-limit telemetry",
      "Interactive Mermaid GitDiagram generator with zoom/pan controls, node-to-file-tree navigation, and SVG export",
      "Full repository inspector covering contributors, commits, README viewer, file tree, and AI/offline explainer",
    ],
    stack: ["Next.js", "TypeScript", "GitHub REST API", "Mermaid", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/Saurabh1616/GitDevHunt",
    liveUrl: "https://gitdevhunt.vercel.app",
    featured: true,
    language: "TypeScript",
    metrics: [
      { label: "Radar Presets", value: "6 Feeds" },
      { label: "Diagrams", value: "Mermaid SVG" },
      { label: "Cache TTL", value: "10 min" },
    ],
    architecture: [
      "Same-origin API proxy with 10-minute in-memory caching and optional GITHUB_TOKEN 5,000 req/hr scaling",
      "Multi-provider AI breakdown (Gemini, Groq, OpenRouter, OpenAI) with deterministic README/metadata fallback",
      "Interactive flowchart TD architecture mapper linking diagram nodes directly to repository files",
    ],
  },
  {
    slug: "webhistory",
    name: "Internet Time Machine (WebHistory)",
    eyebrow: "TYPESCRIPT / VITE / WAYBACK API",
    category: "Frontend & Tools",
    shortDesc:
      "Travel through the history of the internet — browse real archived websites from the Internet Archive Wayback Machine spanning 1996 to 2026 with zero backend or API keys.",
    longDesc:
      "Internet Time Machine connects directly to the Internet Archive Wayback Machine's Sparkline, CDX, and Availability APIs via same-origin Vercel rewrites. Every capture date, timeline bar, and archived page comes straight from the Archive with sandboxed iframe isolation.",
    highlights: [
      "Integrates Wayback Sparkline, CDX search, and Availability endpoints across 30 years of web history (1996–2026)",
      "Same-origin /api/* rewrites in Vite & Vercel with no-referrer privacy policy and 1-hour sessionStorage cache",
      "Sandboxed if_ playback iframe preventing legacy frame-busting scripts from hijacking navigation",
    ],
    stack: ["TypeScript", "Vite", "Wayback Machine API", "Vercel Rewrites", "CSS3"],
    githubUrl: "https://github.com/Saurabh1616/WebHistory",
    liveUrl: "https://internettimemachine.vercel.app",
    featured: true,
    language: "TypeScript",
    metrics: [
      { label: "Archive Span", value: "1996–2026" },
      { label: "API Keys", value: "Zero" },
      { label: "Cache TTL", value: "1 Hour" },
    ],
    architecture: [
      "Vite dev proxy and Vercel production vercel.json rewrites bypass missing upstream CORS headers",
      "Automatic fallback from Wayback sparkline calendar endpoint to documented CDX API with 20s timeout & retry",
      "Sandboxed iframe without allow-top-navigation plus in-app session history back/forward controls",
    ],
  },
  {
    slug: "cardscope-india",
    name: "CardScope India",
    eyebrow: "NEXT.JS / TYPESCRIPT / SUPABASE",
    category: "Full-Stack",
    shortDesc:
      "An independent Indian credit card research and comparison platform featuring sourced card data, a deterministic rewards engine, transparent rankings, and a devaluation tracker.",
    longDesc:
      "CardScope India brings source-backed transparency to Indian credit card comparison. Built with Next.js, TypeScript, and a 21-table Supabase PostgreSQL schema with Row-Level Security, it models real-world caps, fee waivers, GST, forex markups, and milestone perks across 173+ cards.",
    highlights: [
      "Deterministic reward calculation engine modeling category caps, milestones, fee waivers, GST, and forex",
      "Side-by-side 2–4 card comparison matrix with best-in-row highlights and net-value charts",
      "21-table Supabase PostgreSQL schema with RLS, devaluation changelog, and explainable 0–5 ratings",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vitest"],
    githubUrl: "https://github.com/Saurabh1616/CardScopeIndia",
    liveUrl: "https://cardscopeindia.vercel.app",
    featured: true,
    language: "TypeScript / PLpgSQL",
    metrics: [
      { label: "Cards Indexed", value: "173" },
      { label: "DB Tables (RLS)", value: "21" },
      { label: "Best Categories", value: "20" },
    ],
    architecture: [
      "Tiered source verification rules (Tier 1 bank MITC/KFS documents vs reported metrics)",
      "Deterministic TypeScript reward & scoring library covered by Vitest unit suites",
      "Hourly revalidated Next.js static generation with Supabase fallback to typed seed",
    ],
  },
  {
    slug: "resourcevault",
    name: "ResourceVault",
    eyebrow: "NEXT.JS 16 / PRISMA / SECURITY",
    category: "Full-Stack",
    shortDesc:
      "A community-powered free learning & digital resources directory with a 16-model Prisma schema, SSRF-protected link health monitoring, duplicate detection, and multi-role moderation.",
    longDesc:
      "ResourceVault curates verified free developer and student resources with strict quality auditing. Powered by Next.js 16 App Router, TypeScript, Prisma, and SQLite/PostgreSQL, it includes HMAC-signed cookies, bcrypt auth, Zod validation, and an SSRF-safe endpoint health monitor.",
    highlights: [
      "16-model relational database covering profiles, verification audits, health pings, collections, and moderation logs",
      "SSRF-protected Link Health Monitor blocking localhost, 127.0.0.1, and private IP ranges",
      "Real-time URL normalization duplicate detection & 3-tool side-by-side comparison matrix",
    ],
    stack: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS v4", "Zod"],
    githubUrl: "https://github.com/Saurabh1616/ResourceVault",
    liveUrl: "https://resource-vault-zeta.vercel.app",
    featured: true,
    language: "TypeScript",
    metrics: [
      { label: "Prisma Models", value: "16" },
      { label: "Auth Flows", value: "4" },
      { label: "Security", value: "SSRF Guard" },
    ],
    architecture: [
      "Server Components & Route Handlers with HMAC-signed sessions and bcrypt password hashing",
      "Structured verification audit trail awarding Verified, Community, and Health badges",
      "Full Supabase PostgreSQL RLS migration script alongside zero-config SQLite local setup",
    ],
  },
  {
    slug: "bharat-job-alert",
    name: "Bharat Job Alert",
    eyebrow: "NEXT.JS 16 / PYTHON / AUTOMATION",
    category: "Python & Automation",
    shortDesc:
      "Centralized Indian Government Jobs Portal combining automated Telegram channel ingestion with official .gov.in gazette PDF verification and direct application links.",
    longDesc:
      "Bharat Job Alert eliminates clickbait from government recruitment discovery. A Python ingestion pipeline monitors Telegram job feeds, filters promotional noise, resolves official .gov.in / .nic.in / .res.in advertisement PDFs, and syncs verified vacancies into a Next.js 16 frontend.",
    highlights: [
      "Automated Python collector monitoring 205k+ member Telegram feeds with spam & noise filtering",
      "Official source verifier extracting .gov.in, .nic.in, and .res.in gazette PDFs & trust badges",
      "Multi-dimensional instant filtering by qualification, department, state, admit cards, and results",
    ],
    stack: ["Next.js 16", "TypeScript", "Python", "SQLite", "Tailwind CSS", "Telegram Scraper"],
    githubUrl: "https://github.com/Saurabh1616/BharatJobAlert",
    liveUrl: "https://bharatjobalert.vercel.app",
    featured: true,
    stars: 1,
    language: "TypeScript / Python",
    metrics: [
      { label: "Verification", value: ".gov.in PDF" },
      { label: "Sync Store", value: "SQLite + JSON" },
      { label: "Frontend", value: "Next.js 16" },
    ],
    architecture: [
      "Python telegram_collector.py extracts entities (title, org, vacancies, salary, dates)",
      "sync_portal.py persists deduplicated records to bharat_jobs.db and incremental JSON store",
      "Dynamic Next.js pages (/jobs/[id], /admit-cards, /results) and /api/jobs endpoints",
    ],
  },
  {
    slug: "documind",
    name: "DocuMind",
    eyebrow: "PYTHON / RAG / AI INTELLIGENCE",
    category: "AI & ML",
    shortDesc:
      "AI-powered document intelligence & RAG chat platform supporting PDF, DOCX, and TXT files with zero-setup offline TF-IDF/BM25 search alongside Gemini, Groq, and Ollama LLMs.",
    longDesc:
      "DocuMind turns dense papers, lecture notes, and corporate policies into queryable knowledge bases. It combines PyMuPDF/python-docx page-attributed chunking with both an offline TF-IDF/BM25 search engine (requiring zero API keys) and cloud/local LLM reasoning.",
    highlights: [
      "Page-attributed RAG chunking engine with PyMuPDF, python-docx, and cosine similarity retrieval",
      "Zero-Setup Local Mode using TF-IDF / BM25 offline QA plus unified Gemini, Groq & Ollama support",
      "Automated table extraction to CSV/JSON, multi-persona summarizers, and Anki flashcard generation",
    ],
    stack: ["Python", "Streamlit", "PyMuPDF", "TF-IDF / BM25", "Gemini API", "Docker"],
    githubUrl: "https://github.com/Saurabh1616/documind",
    featured: true,
    language: "Python",
    metrics: [
      { label: "Offline Mode", value: "Zero API Key" },
      { label: "Test Suites", value: "6 Pytest" },
      { label: "Exports", value: "CSV / Anki" },
    ],
    architecture: [
      "document_parser.py maps exact page boundaries across PDF, DOCX, and TXT uploads",
      "rag_engine.py runs sliding-window chunking and hybrid vector/BM25 retrieval",
      "study_tools.py & extractor.py generate flashcards, quizzes, glossaries, and CSV tables",
    ],
  },
  {
    slug: "scholarfinder",
    name: "ScholarFinder",
    eyebrow: "PYTHON / FLASK / MATCHING ENGINE",
    category: "AI & ML",
    shortDesc:
      "All-India scholarship discovery & weighted matching engine in Indian Rupees (₹) covering Central NSP, State DBTs, PMRF, and Corporate CSR grants.",
    longDesc:
      "ScholarFinder helps Indian students discover scholarships they actually qualify for. A weighted multi-criteria matching engine scores profiles (0–100%) against domicile, family income ceilings, CGPA/percentage, and academic stream, paired with a Kanban tracker and .ics deadline export.",
    highlights: [
      "60-second Match Wizard computing 0–100% eligibility scores with transparent factor breakdowns",
      "Application Tracker Kanban board (Saved, In Progress, Submitted, Awarded) with CSV & .ics export",
      "Institutional Partner Portal & REST API with 22 automated Pytest integration & matcher tests",
    ],
    stack: ["Python", "Flask", "SQLite", "JavaScript", "Pytest", "Docker"],
    githubUrl: "https://github.com/Saurabh1616/ScholarFinder",
    liveUrl: "https://myscholarfinder.vercel.app/",
    featured: true,
    stars: 1,
    language: "Python / HTML",
    metrics: [
      { label: "Match Score", value: "0–100%" },
      { label: "Test Cases", value: "22 Passed" },
      { label: "Currency", value: "INR ₹" },
    ],
    architecture: [
      "Weighted matcher.py evaluates income limits, state domiciles, category & academic cutoffs",
      "updater.py provides live feed sync for newly announced Central & State DBT schemes",
      "REST endpoints (/api/match, /api/scholarships, /api/export/scholarships) in Flask",
    ],
  },
  {
    slug: "tech-calendar",
    name: "Tech Calendar 2027",
    eyebrow: "JAVASCRIPT / GITHUB ACTIONS / .ICS",
    category: "Python & Automation",
    shortDesc:
      "Zero-dependency static calendar of 2027 tech conferences, hackathons, and expos across India and globally, kept fresh by a daily GitHub Actions RSS & API sync pipeline.",
    longDesc:
      "Tech Calendar 2027 delivers fast month-grid, agenda, and full-year views with zero build step. A scheduled Node.js GitHub Action runs daily at 06:07 IST to ingest open hackathons from Unstop & Devpost and conferences from dev.events while keeping curated data intact.",
    highlights: [
      "Daily GitHub Actions sync (sync-events.mjs) ingesting Unstop, Devpost, and dev.events RSS",
      "Month grid, agenda, and full-year heat strip with region, city, type, and topic filtering",
      "Browser-saved event stars, Google Calendar deep links, and filtered .ics calendar export",
    ],
    stack: ["JavaScript", "HTML5", "CSS3", "Node.js", "GitHub Actions", "Vercel"],
    githubUrl: "https://github.com/Saurabh1616/Tech_Calendar",
    liveUrl: "https://techcalendar.vercel.app",
    featured: true,
    language: "JavaScript",
    metrics: [
      { label: "Sync Cadence", value: "Daily 06:07" },
      { label: "Dependencies", value: "Zero" },
      { label: "Export", value: ".ics Feed" },
    ],
    architecture: [
      "events.json stores hand-verified events while auto-events.json receives automated daily diffs",
      "Keyboard navigation (← → months, / search, Esc close) and deep-linkable URL hashes",
      "Clean URLs, cache control, and security headers configured in vercel.json",
    ],
  },
  {
    slug: "vit-papers",
    name: "VIT-Papers",
    eyebrow: "ACADEMIC REPOSITORY / STATIC WEB",
    category: "Frontend & Tools",
    shortDesc:
      "Centralized previous-year question paper repository for VIT B.Tech courses helping students prepare for CAT and FAT exams across Vellore, Chennai, Bhopal, and AP campuses.",
    longDesc:
      "Built for VIT engineering students to quickly locate organized CAT-1, CAT-2, and FAT question papers by course code and semester without hunting through scattered drives.",
    highlights: [
      "Organized PYQ archive covering CAT and FAT assessments across all 4 VIT campuses",
      "Fast course lookup interface deployed on Netlify for instant mobile access before exams",
      "Community-appreciated open academic resource with GitHub stars and student contributions",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    githubUrl: "https://github.com/Saurabh1616/VIT-Papers",
    liveUrl: "https://saur08.netlify.app/",
    featured: false,
    stars: 2,
    language: "HTML / JS",
  },
  {
    slug: "sr-play",
    name: "SR-PLAY",
    eyebrow: "TAILWIND CSS / FUZZY SEARCH",
    category: "Frontend & Tools",
    shortDesc:
      "Dark-mode streaming directory & link aggregator dashboard built with Tailwind CSS and Vanilla JS featuring instant fuzzy search, category filtering, and local persistence.",
    longDesc:
      "SR-PLAY provides a fast, keyboard-friendly dark dashboard for indexing and discovering media streams with instant client-side fuzzy matching and local storage bookmarks.",
    highlights: [
      "Instant fuzzy search and multi-category filtering without backend latency",
      "Persistent user preferences and saved links stored in browser LocalStorage",
      "Responsive dark-mode dashboard crafted with Tailwind CSS and Vanilla JavaScript",
    ],
    stack: ["Tailwind CSS", "JavaScript", "HTML5", "Vercel"],
    githubUrl: "https://github.com/Saurabh1616/SR-PLAY",
    liveUrl: "https://srplay.vercel.app/",
    featured: false,
    language: "HTML / JS",
  },
  {
    slug: "fitclub-gym-website",
    name: "FitClub Gym Website",
    eyebrow: "RESPONSIVE UI / BMI CALCULATOR",
    category: "Frontend & Tools",
    shortDesc:
      "Modern dark-themed gym & fitness landing page featuring an interactive BMI calculator, photo gallery, tiered pricing tables, and lead capture modal.",
    longDesc:
      "A conversion-focused fitness website combining clean dark aesthetics with practical client-side tooling including real-time BMI computation and membership tier comparison.",
    highlights: [
      "Interactive BMI calculator with instant metric classification and health range feedback",
      "Responsive pricing matrix, trainer/facility gallery, and interactive lead modal",
      "Hosted live on Vercel & GitHub Pages with mobile-first Tailwind CSS layouts",
    ],
    stack: ["CSS3", "Tailwind CSS", "JavaScript", "Vercel"],
    githubUrl: "https://github.com/Saurabh1616/fitclub-gym-website",
    liveUrl: "https://fitclubgym07.vercel.app",
    featured: false,
    language: "CSS / JS",
  },
  {
    slug: "desi-boys-radio",
    repoName: "desi-boys-radio",
    name: "Desi Boys Radio",
    eyebrow: "JAVASCRIPT / YOUTUBE & SPOTIFY API / VERCEL",
    category: "Frontend & Tools",
    shortDesc:
      "Atmospheric Indian highway web radio player streaming 177+ Punjabi, Haryanvi, Desi Hip-Hop, and Bollywood tracks with full-song playback, crossfading scenes, and zero login required.",
    longDesc:
      "Desi Boys Radio pairs full-bleed North Indian highway scenes (Dusk, Dhaba, Rain) with a vinyl-dock playback engine that streams full-length songs via the YouTube IFrame API with automatic backup lookup, video mode, and official Spotify embeds. Serverless Vercel endpoints auto-sync new tracks from the curated Spotify playlist.",
    highlights: [
      "Full-song YouTube IFrame engine with automatic youtubeAltId backup, /api/youtube fallback, seek bar, shuffle, and Media Session controls",
      "Three atmospheric highway backgrounds (Dusk, Dhaba, Rain) with dedicated mobile artwork and smooth crossfade switching",
      "Edge-cached /api/playlist & /api/youtube Vercel endpoints, keyboard shortcuts, and searchable 177+ track catalog",
    ],
    stack: [
      "JavaScript",
      "YouTube IFrame API",
      "Spotify Embed",
      "Vercel Serverless",
      "CSS3",
    ],
    githubUrl: "https://github.com/Saurabh1616/desi-boys-radio",
    liveUrl: "https://desi-boys-radio.vercel.app",
    secondaryLinks: [
      {
        label: "Spotify Playlist",
        url: "https://open.spotify.com/playlist/17MfYXPoAPYwPn076NlOZR",
      },
    ],
    featured: false,
    stars: 0,
    forks: 0,
    language: "JavaScript",
    metrics: [
      { label: "Tracks", value: "177+" },
      { label: "Scenes", value: "3 Ambient" },
      { label: "Auth", value: "Zero Login" },
    ],
    architecture: [
      "Edge-cached serverless endpoints (/api/playlist, /api/youtube) pull newly added Spotify tracks and resolve embeddable video IDs",
      "SEO-ready semantic markup with MusicPlaylist & FAQPage JSON-LD, sitemap.xml, robots.txt, and web manifest",
      "Keyboard-first controls (Space, arrows, S shuffle, B scene, / search, M mute)",
    ],
  },
  {
    slug: "snorlax-price-drop-bot",
    repoName: "SnorlaxPriceDropBot",
    name: "Snorlax Price Drop Bot",
    eyebrow: "PYTHON / TELEGRAM BOT / E-COMMERCE ANALYTICS",
    category: "Python & Automation",
    shortDesc:
      "Production-ready Telegram price tracker & smart buying advisor for 8 major Indian e-commerce stores (Amazon.in, Flipkart, Meesho, Myntra, Ajio, Nykaa, Tata Cliq, Snapdeal) with 30-day charts and alerts.",
    longDesc:
      "Snorlax Price Drop Bot turns any Indian e-commerce link or search query into a 30-day pricing dossier with a 0–10 deal score, buy-vs-wait advice, festive sale drop probabilities, matplotlib PNG charts, EN/HI audio summaries, and continuous APScheduler monitoring for instant drop alerts.",
    highlights: [
      "Supports 8 Indian marketplaces plus Schema.org fallback with cross-platform /compare, 30-day stats, and Deal Score (0–10)",
      "Continuous APScheduler background monitoring (30–60 min intervals) for target price, % drop, and daily/weekly digests",
      "Force-subscribe with persistent 'Try Again' request replay, full English/Hindi UI, group watchlists, and Matplotlib PNG charts",
    ],
    stack: [
      "Python 3.12+",
      "Telegram Bot API",
      "APScheduler",
      "Matplotlib",
      "gTTS",
      "Render",
    ],
    githubUrl: "https://github.com/Saurabh1616/SnorlaxPriceDropBot",
    liveUrl: "https://t.me/PriceDrop08_AlertBot",
    secondaryLinks: [
      { label: "Channel @Snorlax08", url: "https://t.me/Snorlax08" },
      {
        label: "Health Check",
        url: "https://snorlax-price-drop-bot.onrender.com/health",
      },
    ],
    featured: false,
    stars: 0,
    forks: 0,
    language: "Python",
    metrics: [
      { label: "Stores", value: "8+ India" },
      { label: "Alert Cycle", value: "30–60 min" },
      { label: "Languages", value: "EN / हिन्दी" },
    ],
    architecture: [
      "Modular per-store parsers with Schema.org fallback and festive-calendar-aware 3–7 day drop probability engine",
      "Persists pending link/query requests across force-subscribe gates so 'Try Again' resumes automatically",
      "Shareable deal cards, Matplotlib price history PNGs, gTTS voice summaries, and CSV watchlist export",
    ],
  },
  {
    slug: "pdf-genbot",
    repoName: "PDF_GenBot",
    name: "Snorlax PDF Generator Bot",
    eyebrow: "PYTHON / TELEGRAM BOT / PILLOW",
    category: "Python & Automation",
    shortDesc:
      "Fast, privacy-first Telegram bot for converting images into clean PDFs and merging multiple PDF documents in memory, with optional combined QR bot hosting on a single Render service.",
    longDesc:
      "Snorlax PDF Generator Bot processes uploaded photos, JPEG/PNG/WebP files, and multi-PDF merge queues entirely in memory—respecting EXIF orientation, transparency, encrypted-file validation, and Render's 512 MB RAM budget. It also supports co-hosting the QR Code Generator Bot via /webhook/qr to save free-tier instance hours.",
    highlights: [
      "Converts photos/uncompressed images to PDF with Pillow EXIF/alpha handling and merges ordered PDF queues with validation",
      "Custom sanitized filenames via /done <name>, mixed-type upload guards, and persistent 'Try Again' force-subscribe flow",
      "Zero-disk in-memory processing with per-user TTL/size limits, JSON /health stats, and optional dual webhook hosting for QR Bot",
    ],
    stack: [
      "Python",
      "python-telegram-bot",
      "Pillow",
      "Webhooks",
      "Render",
    ],
    githubUrl: "https://github.com/Saurabh1616/PDF_GenBot",
    featured: false,
    stars: 0,
    forks: 0,
    language: "Python",
    metrics: [
      { label: "Storage", value: "In-Memory" },
      { label: "RAM Safe", value: "512 MB" },
      { label: "Multi-Bot", value: "PDF + QR" },
    ],
  },
  {
    slug: "qr-codegenbot",
    repoName: "QR_CodeGenBot",
    name: "QR Code Generator Bot",
    eyebrow: "PYTHON / TELEGRAM BOT / AUTOMATION",
    category: "Python & Automation",
    shortDesc:
      "Lightweight, fast Telegram bot that transforms any URL, plain text, or contact info into crisp, high-resolution scannable QR codes instantly.",
    longDesc:
      "A single-purpose Python Telegram bot engineered for speed and simplicity: send any link, note, or contact string and immediately receive a high-contrast QR code image ready for sharing or printing.",
    highlights: [
      "Generates crisp scannable QR codes from URLs, text notes, and contact payloads directly inside Telegram",
      "Lightweight webhook/polling architecture compatible with co-hosting inside PDF_GenBot on Render",
      "Fast stateless request handling designed for daily mobile sharing workflows",
    ],
    stack: ["Python", "Telegram Bot API", "qrcode", "Automation"],
    githubUrl: "https://github.com/Saurabh1616/QR_CodeGenBot",
    featured: false,
    stars: 0,
    forks: 0,
    language: "Python",
  },
  {
    slug: "img-compressor-08",
    repoName: "img_compressor_08",
    name: "Image Compressor 08",
    eyebrow: "HTML5 CANVAS / JAVASCRIPT / CLIENT-SIDE",
    category: "Frontend & Tools",
    shortDesc:
      "Lightweight zero-backend client-side image compression tool using HTML5 Canvas with interactive quality tuning and instant side-by-side preview.",
    longDesc:
      "Runs 100% locally in the browser using the HTML5 Canvas API so images never leave the user's device. Tune compression quality interactively, compare preview size savings immediately, and download optimized files in one click.",
    highlights: [
      "100% client-side HTML5 Canvas compression with zero server uploads or privacy exposure",
      "Interactive quality slider with real-time file-size comparison and instant preview",
      "Zero-dependency static deployment hosted live on Vercel",
    ],
    stack: ["HTML5", "Canvas API", "JavaScript", "CSS3", "Vercel"],
    githubUrl: "https://github.com/Saurabh1616/img_compressor_08",
    liveUrl: "https://imgcompressor08.vercel.app",
    featured: false,
    stars: 0,
    forks: 0,
    language: "HTML",
  },
  {
    slug: "vitbfac",
    repoName: "vitbfac",
    name: "VITBFac",
    eyebrow: "NODE.JS / EXPRESS / STUDENT PORTAL",
    category: "Full-Stack",
    shortDesc:
      "Faculty directory and student review portal for VIT Bhopal University built with Node.js and Express to help students make informed course choices.",
    longDesc:
      "Designed for the VIT Bhopal student community, VITBFac centralizes faculty profiles and structured course-instructor reviews inside a clean, searchable web portal powered by Node.js and Express.",
    highlights: [
      "Searchable faculty directory tailored specifically for VIT Bhopal University courses",
      "Student review portal enabling peer feedback ahead of FFCS course registration",
      "Built on Node.js and Express with fast live deployment on Vercel",
    ],
    stack: ["Node.js", "Express", "HTML5", "JavaScript", "Vercel"],
    githubUrl: "https://github.com/Saurabh1616/vitbfac",
    liveUrl: "https://vitbfac.vercel.app",
    featured: false,
    stars: 0,
    forks: 0,
    language: "HTML",
  },
  {
    slug: "vit-teacher",
    repoName: "vit-teacher",
    name: "VIT Teacher Lookup",
    eyebrow: "HTML / JAVASCRIPT / VIT TOOLING",
    category: "Frontend & Tools",
    shortDesc:
      "Fast web-based faculty information and course instructor lookup interface built for VIT Bhopal students.",
    longDesc:
      "A lightweight, responsive lookup tool that lets VIT students quickly search instructor details and course assignments without digging through spreadsheets.",
    highlights: [
      "Instant client-side filtering across faculty names and instructor details",
      "Mobile-friendly lookup interface built for quick FFCS reference",
      "Deployed live on Vercel with zero backend overhead",
    ],
    stack: ["HTML5", "JavaScript", "CSS3", "Vercel"],
    githubUrl: "https://github.com/Saurabh1616/vit-teacher",
    liveUrl: "https://vitbfaculty.vercel.app",
    featured: false,
    stars: 1,
    forks: 0,
    language: "HTML",
  },
  {
    slug: "gradeanalyzer",
    name: "GradeAnalyzer",
    eyebrow: "JAVA / ACADEMIC ANALYTICS",
    category: "Java & CLI",
    shortDesc:
      "Java-based student grade & class performance analyzer comparing student marks against class average, highest, and lowest benchmarks to generate structured reports.",
    longDesc:
      "GradeAnalyzer evaluates academic standing by computing statistical distributions across marks datasets and presenting clear comparative student performance reports.",
    highlights: [
      "Computes comparative metrics against class mean, maximum, and minimum thresholds",
      "Generates structured student performance summaries for quick academic review",
      "Clean Java statistical logic for classroom evaluation workflows",
    ],
    stack: ["Java", "Statistics", "OOP"],
    githubUrl: "https://github.com/Saurabh1616/GradeAnalyzer",
    liveUrl: "https://gradeanalyzer-liart.vercel.app",
    featured: false,
    language: "Java",
  },
  {
    slug: "java-vityarthi-project",
    name: "Java-VITyarthi-Project",
    eyebrow: "PURE JAVA SE / CLI ENGINE",
    category: "Java & CLI",
    shortDesc:
      "Modular CLI-based academic evaluation engine built in pure Java SE (JDK 11+) with zero external dependencies, parsing CSV records to compute credit-weighted GPAs.",
    longDesc:
      "Designed around clean object-oriented principles in pure JDK 11+, this engine ingests student course and credit CSV files, validates grade points, computes weighted GPAs, and outputs pass/fail standing.",
    highlights: [
      "Zero external dependencies — runs cleanly on standard Java SE (JDK 11+)",
      "Custom CSV parser handling course codes, credits, and university grading scales",
      "Modular architecture separating ingestion, GPA calculation, and CLI reporting",
    ],
    stack: ["Java SE 11+", "CSV Parser", "OOP", "CLI"],
    githubUrl: "https://github.com/Saurabh1616/Java-VITyarthi-Project",
    featured: false,
    language: "Java",
  },
  {
    slug: "student-success-predictor",
    name: "Student-Success-Predictor",
    eyebrow: "PYTHON / SCIKIT-LEARN / ML",
    category: "AI & ML",
    shortDesc:
      "Machine learning pass/fail predictor using logistic regression trained on study hours, attendance, and prior scores with feature scaling and probability output.",
    longDesc:
      "An interpretable supervised ML pipeline built with Python and scikit-learn. Features StandardScaler normalization, logistic regression classification, and interactive probability prediction.",
    highlights: [
      "Trains a scikit-learn LogisticRegression classifier with scaled numerical features",
      "Outputs exact pass probability estimates from user-provided study & attendance inputs",
      "Clean educational ML workflow demonstrating preprocessing, training, and inference",
    ],
    stack: ["Python", "Scikit-learn", "Logistic Regression", "NumPy/Pandas"],
    githubUrl: "https://github.com/Saurabh1616/Student-Success-Predictor",
    featured: false,
    language: "Python",
  },
  {
    slug: "leetcode",
    name: "LeetCode DSA Archive",
    eyebrow: "PYTHON / JAVA / ALGORITHMS",
    category: "Java & CLI",
    shortDesc:
      "Well-documented solutions to LeetCode Data Structures & Algorithms problems in Python and Java with optimal time and space complexity breakdowns.",
    longDesc:
      "An organized repository of algorithmic solutions spanning arrays, trees, graphs, dynamic programming, and sliding windows, complete with Big-O complexity annotations.",
    highlights: [
      "Dual-language implementations in Python and Java for interview readiness",
      "Optimal time and space complexity explanations accompanying each problem",
      "Covers core DSA patterns: graphs, DP, binary search, trees, and greedy algorithms",
    ],
    stack: ["Python", "Java", "Data Structures", "Algorithms"],
    githubUrl: "https://github.com/Saurabh1616/LeetCode",
    featured: false,
    language: "Python / Java",
  },
  {
    slug: "qr-codegen",
    name: "QR_CodeGen",
    eyebrow: "PYTHON / PILLOW / CLI UTILITY",
    category: "Python & Automation",
    shortDesc:
      "Lightweight Python QR Code generator encoding URLs, text, and contact payloads into crisp scannable QR graphics using qrcode and Pillow.",
    longDesc:
      "A fast, zero-bloat Python utility for encoding URLs, text, and email payloads into high-contrast QR codes via qrcode and Pillow.",
    highlights: [
      "Encodes arbitrary URLs, contact strings, and text payloads into PNG QR codes",
      "Built on Python qrcode and Pillow imaging libraries with clean CLI ergonomics",
      "Lightweight single-purpose tool for rapid offline QR generation",
    ],
    stack: ["Python", "Pillow", "qrcode", "CLI"],
    githubUrl: "https://github.com/Saurabh1616/QR_CodeGen",
    liveUrl: "https://qrcodegen-mocha.vercel.app",
    featured: false,
    language: "Python",
  },
  {
    slug: "digital-literacy",
    name: "Digital Literacy Toolkit",
    eyebrow: "CYBERSECURITY / PORTFOLIO / DOCS",
    category: "Frontend & Tools",
    shortDesc:
      "Comprehensive engineering literacy toolkit covering GitHub collaboration workflows, professional communication templates, and a UPI social-engineering cybersecurity case study.",
    longDesc:
      "A five-module academic & professional engineering toolkit combining web portfolio design, version control best practices, and actionable cybercrime prevention protocols.",
    highlights: [
      "In-depth case study analyzing UPI screen-mirroring fraud and 2FA prevention checklists",
      "Standardized GitHub pull-request & commit collaboration workflow guides",
      "Student digital portfolio and professional outreach communication handbook",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Markdown", "Git"],
    githubUrl: "https://github.com/Saurabh1616/Digital-Literacy",
    featured: false,
    language: "HTML / Docs",
  },
  {
    slug: "saurabh-dev",
    name: "saurabh.dev (This Portfolio)",
    eyebrow: "NEXT.JS 16 / TYPESCRIPT / TAILWIND",
    category: "Full-Stack",
    shortDesc:
      "Minimalist dark-first developer portfolio engineered with Next.js App Router, semantic Material-inspired surface tokens, interactive project labs, and Vercel deployment.",
    longDesc:
      "Built to showcase every public engineering project in one fast, accessible, responsive web experience with interactive architecture demos, printable web resume, and technical notes.",
    highlights: [
      "Alternating semantic surface hierarchy with instant Dark/Light mode persistence",
      "8 interactive project preview widgets demonstrating real system mechanics client-side",
      "Deployed live on Vercel (saurabhcodes.vercel.app) with is-a.dev custom domain configuration",
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Lucide React", "Vercel"],
    githubUrl: "https://github.com/Saurabh1616/saurabh.dev",
    liveUrl: "https://saurabhcodes.vercel.app",
    featured: false,
    language: "TypeScript",
  },
];

export const ARTICLES = [
  {
    slug: "deterministic-credit-card-rewards-engine",
    title: "Designing a Deterministic Credit Card Rewards Engine in TypeScript",
    date: "December 2026",
    readTime: "6 min read",
    summary:
      "How CardScope India models monthly category caps, milestone bonuses, fee waivers, GST, and forex markups without opaque magic numbers.",
    tags: ["TypeScript", "System Design", "Vitest", "FinTech"],
    content: [
      "Most credit card comparison sites show headline reward percentages without accounting for monthly caps, accelerated category exclusions, GST on annual fees, or point redemption ratios. When building CardScope India, the core design rule was determinism: given a monthly spend profile, the engine must return an exact, auditable rupee breakdown.",
      "Every card record in src/data/cards.ts separates verified Tier-1 bank MITC/KFS rules from unverified or reported numbers. Unknown values stay null and evaluate to ₹0 rather than silently inflating rankings. If fewer than 75% of a user's spend categories have verified rates for a card, the scoring engine refuses to rank it competitively.",
      "By isolating reward math inside pure TypeScript modules covered by Vitest unit tests, every edge case—like dynamic milestone thresholds or 18% GST on renewal fees—can be verified in milliseconds during CI builds before static pages are generated on Vercel.",
    ],
  },
  {
    slug: "offline-rag-document-intelligence-documind",
    title: "Building Zero-API-Key Offline Document RAG with TF-IDF & PyMuPDF",
    date: "November 2026",
    readTime: "5 min read",
    summary:
      "Why DocuMind pairs cloud LLMs (Gemini, Groq) with a local TF-IDF/BM25 retrieval pipeline so students can query PDFs with zero API keys.",
    tags: ["Python", "RAG", "TF-IDF", "PyMuPDF"],
    content: [
      "Students and researchers frequently need to inspect lecture notes or academic papers offline or without paid API quotas. DocuMind addresses this by splitting ingestion and retrieval cleanly from generation.",
      "During ingestion, PyMuPDF and python-docx extract text while preserving exact page numbers. A sliding-window chunker tags every chunk with its source page boundary so citations remain verifiable.",
      "When an API key is absent, DocuMind falls back to a built-in TF-IDF / BM25 cosine similarity ranker and extractive summarizer—delivering instant, cited answers locally while supporting drop-in upgrades to Gemini, Groq, or Ollama.",
    ],
  },
  {
    slug: "verifying-govt-job-feeds-against-official-sources",
    title: "Verifying Automated Recruitment Feeds Against Official .gov.in Gazettes",
    date: "November 2026",
    readTime: "4 min read",
    summary:
      "Filtering noise from high-volume Telegram job channels and resolving direct .gov.in / .nic.in application PDFs in Bharat Job Alert.",
    tags: ["Python", "Automation", "Next.js", "Data Pipelines"],
    content: [
      "Public job channels broadcast thousands of posts mixed with coaching ads, duplicate alerts, and clickbait redirects. Bharat Job Alert treats Telegram strictly as an early-warning signal rather than a source of truth.",
      "The Python collector strips promotional posts via rule-based spam filters, extracts structured entities (organization, vacancy counts, deadlines, salary), and resolves referenced URLs to check whether they terminate on .gov.in, .nic.in, or .res.in domains.",
      "Verified records receive an Officially Verified badge and sync into SQLite and incremental JSON snapshots served statically by Next.js 16.",
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: "2025 — Present",
    role: "Full-Stack & AI Systems Builder",
    organization: "Independent & Open Source Projects",
    location: "VIT Bhopal · Remote",
    description:
      "Architected and shipped 27+ public repositories spanning Next.js 16 platforms, React 19/Express 5 AI systems, Supabase/Prisma PostgreSQL schemas, Python RAG & Telegram automation bots, and live web utilities.",
    highlights: [
      "Built Interview IQ (adaptive AI mock interviews, 6-criteria rubric, hybrid RAG, PDF reports) and CaseHorizon (Indian court timeline & legal news intelligence).",
      "Built DevHunt (GitHub Radar + interactive Mermaid GitDiagrams) and Internet Time Machine (1996–2026 Wayback Machine browser).",
      "Built CardScope India (173+ cards, 21-table Supabase schema, Vitest-verified deterministic rewards engine).",
      "Engineered ResourceVault, Bharat Job Alert, ScholarFinder, and Snorlax Price Drop Bot combining ingestion/matching engines with live deployments.",
    ],
  },
  {
    period: "2025 — 2026",
    role: "Student Tooling & Campus Engineering",
    organization: "VIT Bhopal Student Ecosystem",
    location: "Bhopal, India",
    description:
      "Developed open academic utilities used by fellow B.Tech engineering students for exam preparation, GPA computation, and faculty discovery.",
    highlights: [
      "Launched VIT-Papers PYQ archive covering CAT & FAT papers across all 4 VIT campuses.",
      "Built Java-VITyarthi-Project (zero-dependency pure JDK 11+ CLI GPA evaluator) and GradeAnalyzer.",
      "Maintained a dual-language Python & Java LeetCode DSA repository with complexity analyses.",
    ],
  },
];
