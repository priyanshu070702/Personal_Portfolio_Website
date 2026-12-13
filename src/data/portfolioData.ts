export type RoleLens = "all" | "ai" | "backend" | "frontend";

export type ProjectCategory = "all" | "pinned" | "ai-agents" | "rag-search" | "fullstack-batch";

export interface RoleLensConfig {
  id: RoleLens;
  label: string;
  shortLabel: string;
  headline: string;
  summary: string;
  terminalTitle: string;
  terminalLines: { prefix: string; text: string; accent?: boolean }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  badge: string;
  summary: string;
  bullets: {
    text: string;
    lenses: Exclude<RoleLens, "all">[];
  }[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  pinnedOnGitHub: boolean;
  githubUrl?: string;
  language?: string;
  stars?: number;
  categories: Exclude<ProjectCategory, "all">[];
  lenses: Exclude<RoleLens, "all">[];
  summary: string;
  problemSolved: string;
  architectureFlow: string[];
  highlights: string[];
  techStack: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  lenses: Exclude<RoleLens, "all">[];
  description: string;
  skills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  description: string;
}

export const PROFILE = {
  name: "Priyanshu Dhapodkar",
  initials: "PD",
  role: "Software Engineer 2",
  company: "Fiserv India Pvt. Ltd.",
  location: "Pune, Maharashtra, India",
  email: "priyanshud070702work@gmail.com",
  phone: "+91 6268955512",
  github: "https://github.com/priyanshu070702",
  githubHandle: "priyanshu070702",
  linkedin: "https://www.linkedin.com/in/priyanshu-dhapodkar",
  education: {
    institution: "Vellore Institute of Technology (VIT)",
    degree: "Bachelor of Technology in Computer Science",
    period: "Oct 2020 – June 2024",
    location: "Vellore, India",
    cgpa: "8.34 / 10.0",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Computer Networks",
      "Databases",
      "Advanced Data Structures",
      "Web Development",
      "Image Processing",
    ],
  },
};

export const IMPACT_METRICS = [
  { value: "15+", label: "Spring Boot REST APIs & 20+ Orchestration Modules" },
  { value: "50+", label: "Multilingual UI Components Across 10+ Core Modules" },
  { value: "40+", label: "Production Defects Resolved (-30% Client Bugs)" },
  { value: "5+", label: "SDLC Stages Automated via Agentic AI & AST Pipelines" },
];

export const ROLE_LENSES: RoleLensConfig[] = [
  {
    id: "all",
    label: "All Systems",
    shortLabel: "Full-Stack + AI",
    headline: "Engineering production microservices, agentic AI pipelines, and scalable web interfaces.",
    summary:
      "Software Engineer 2 at Fiserv combining Java Spring Boot backend architecture, React/Next.js frontend craftsmanship, and production-grade LLM/RAG systems.",
    terminalTitle: "priyanshu@fiserv — system-overview",
    terminalLines: [
      { prefix: "role", text: "Software Engineer 2 @ Fiserv India (Aug 2024 – Present)" },
      { prefix: "ai/llm", text: "SDLC Agentic AI · LangGraph · Hybrid RAG · Google ADK", accent: true },
      { prefix: "backend", text: "Java · Spring Boot · Spring Batch · FastAPI · PostgreSQL" },
      { prefix: "frontend", text: "React.js · Next.js · TypeScript · react-i18next · Core Web Vitals" },
      { prefix: "cloud", text: "Docker · Kubernetes (AKS) · Azure AI Search · GitHub Actions" },
    ],
  },
  {
    id: "ai",
    label: "AI & Agents",
    shortLabel: "AI / LLM",
    headline: "Designing production-aware Agentic AI workflows, Hybrid RAG, and LLM guardrails.",
    summary:
      "Built multimodal JIRA/Confluence-to-AST automation at Fiserv alongside LangGraph ticket classifiers, ChromaDB hybrid search, Google ADK multi-agent systems, and Azure OpenAI RAG.",
    terminalTitle: "priyanshu@ai-systems — pipeline-trace",
    terminalLines: [
      { prefix: "agents", text: "LangGraph StateGraph · Google ADK Multi-Agent Handoffs", accent: true },
      { prefix: "rag", text: "BM25 + Vector + RRF · PyMuPDF4LLM · Azure AI Search" },
      { prefix: "safety", text: "PII Redaction · Injection Judge · Pydantic v2 Validation" },
      { prefix: "sdlc", text: "Multimodal Spec Ingestion -> AST Generation -> Build Gates", accent: true },
      { prefix: "models", text: "Azure OpenAI · Gemini 2.5 / 3.5 Flash · OpenAI API" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Cloud",
    shortLabel: "Backend",
    headline: "Architecting fault-tolerant Spring Boot microservices and high-volume batch systems.",
    summary:
      "Delivered 15+ REST APIs, 20+ orchestration services, chunk-oriented Spring Batch financial pipelines, FastAPI backends, and zero-downtime AKS CI/CD deployments.",
    terminalTitle: "priyanshu@backend — service-health",
    terminalLines: [
      { prefix: "java", text: "Spring Boot Microservices · 15+ Optimized REST APIs", accent: true },
      { prefix: "batch", text: "Spring Batch Chunk Execution · Retries · Quartz Scheduler" },
      { prefix: "python", text: "FastAPI · Async Scraping · SQLite & PostgreSQL Persistence" },
      { prefix: "security", text: "20+ Vulnerabilities Remediated · Build-Breaker Gates", accent: true },
      { prefix: "devops", text: "Docker · Azure Container Registry · AKS · GitHub Actions" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend & UI",
    shortLabel: "Frontend",
    headline: "Crafting high-performance React & Next.js apps with runtime internationalization.",
    summary:
      "Engineered a custom English–French i18n framework spanning 50+ UI components and 200+ translation keys, reduced client UI bugs by 30%, and built Core Web Vitals analyzers.",
    terminalTitle: "priyanshu@frontend — ui-metrics",
    terminalLines: [
      { prefix: "i18n", text: "React.js + react-i18next · 50+ Components · 200+ Keys", accent: true },
      { prefix: "perf", text: "Lazy-Loaded Assets · Core Web Vitals (LCP, CLS, TTI)" },
      { prefix: "stack", text: "Next.js · TypeScript · Redux · Tailwind CSS · Firebase" },
      { prefix: "quality", text: "40+ Prod Defects Fixed · -30% Client-Reported UI Issues", accent: true },
      { prefix: "apps", text: "SiteSync Dashboard · 3 Production Apps @ Brainvire" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "fiserv",
    company: "Fiserv India Pvt. Ltd.",
    role: "Software Engineer 2",
    period: "August 2024 – Present",
    location: "Pune, India",
    badge: "Current Role",
    summary:
      "Full-stack, backend microservices, and AI systems engineering across enterprise financial products and internal SDLC automation platforms.",
    bullets: [
      {
        text: "Architected an SDLC Agentic AI Automation Platform using Python and LLM pipelines to ingest textual and image-based requirements from JIRA and Confluence, automating 5+ SDLC stages including design docs, AST generation, scaffolded code, and automated test creation.",
        lenses: ["ai", "backend"],
      },
      {
        text: "Designed Java Spring Boot microservices and 20+ modular backend components orchestrating AI execution pipelines, stateful workflows, agent reasoning traces, and high-throughput financial transactions across 15+ optimized REST APIs.",
        lenses: ["backend", "ai"],
      },
      {
        text: "Engineered fault-tolerant Spring Batch pipelines with chunk-oriented execution, duplicate validation, configurable retries, archival, and structured logging for high-volume financial data workflows.",
        lenses: ["backend"],
      },
      {
        text: "Implemented automated AI quality gates, validation loops, and build-breaker security checks while remediating 20+ application security vulnerabilities across layers.",
        lenses: ["ai", "backend"],
      },
      {
        text: "Built a scalable custom multilingual React.js framework using react-i18next with 200+ translation keys and language code mapping, supporting dynamic English–French runtime localization across 50+ UI components and 10+ core modules.",
        lenses: ["frontend"],
      },
      {
        text: "Resolved 40+ high-priority production defects through full-stack debugging, cross-browser testing, and performance tuning — reducing client-reported issues by 30%.",
        lenses: ["frontend", "backend"],
      },
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring Batch",
      "Python",
      "LLMs & AST",
      "React.js",
      "react-i18next",
      "REST APIs",
      "JIRA/Confluence API",
      "Git",
    ],
  },
  {
    id: "brainvire",
    company: "Brainvire",
    role: "Software Engineer Intern",
    period: "February 2024 – July 2024",
    location: "Remote",
    badge: "6-Month Internship",
    summary:
      "Delivered responsive full-stack web applications with React.js and Firebase, focusing on interactive client-side rendering and API integration.",
    bullets: [
      {
        text: "Architected and delivered 3 responsive full-stack web applications using React.js, JavaScript, HTML5, CSS3, and Firebase.",
        lenses: ["frontend", "backend"],
      },
      {
        text: "Implemented dynamic client-side rendering, interactive UI components, and asynchronous API integrations to boost user engagement and responsiveness.",
        lenses: ["frontend"],
      },
      {
        text: "Executed end-to-end cross-browser testing, debugging, and performance optimization across client and server integrations.",
        lenses: ["frontend", "backend"],
      },
    ],
    stack: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Firebase", "REST APIs"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "support-ticket-classifier",
    title: "SupportTicketClassifier-LLM-LangGraph",
    subtitle: "Production-Aware AI Support Ticket Router & Guardrail Pipeline",
    year: "2026",
    pinnedOnGitHub: true,
    githubUrl: "https://github.com/priyanshu070702/SupportTicketClassifier-LLM-LangGraph",
    language: "Python",
    stars: 1,
    categories: ["pinned", "ai-agents"],
    lenses: ["ai", "backend"],
    summary:
      "Production-ready support ticket classification system built with LangGraph, Gemini 2.5 Flash, FastAPI, and Pydantic v2. Takes raw customer tickets and outputs validated team routing, priority, sentiment, and confidence with enterprise safety guardrails.",
    problemSolved:
      "Raw LLM calls fail silently in production due to PII leakage, prompt injection, non-deterministic schemas, and untracked token costs. This pipeline wraps classification in dedicated reliability modules.",
    architectureFlow: [
      "FastAPI Endpoint",
      "PII Redaction (Regex)",
      "LLM-as-a-Judge Injection Guard",
      "LangGraph StateGraph + Versioned Prompts",
      "Pydantic v2 Schema Validation + Tenacity Retry",
      "Token Cost Tracker & Safe Fallback",
    ],
    highlights: [
      "Modularized 8 production safety & observability components: structured output, schema validation, seed/temperature determinism, PII redaction, injection detection, prompt registry, cost calculator, and fallback retries.",
      "Outputs structured JSON covering issue category, assigned team, urgency priority, user sentiment, confidence score, reasoning, and human-review escalation flags.",
      "Includes a FastAPI REST layer, single-file interactive browser demo UI, and automated test suite.",
    ],
    techStack: [
      "Python 3.11+",
      "LangGraph",
      "LangChain",
      "Gemini 2.5 Flash",
      "FastAPI",
      "Pydantic v2",
      "Tenacity",
    ],
  },
  {
    id: "rag-hybrid-search",
    title: "RAG-Hybrid-Search",
    subtitle: "Modular Hybrid RAG Pipeline (BM25 + Vector + Reciprocal Rank Fusion)",
    year: "2026",
    pinnedOnGitHub: true,
    githubUrl: "https://github.com/priyanshu070702/RAG-Hybrid-Search",
    language: "Python",
    stars: 1,
    categories: ["pinned", "rag-search", "ai-agents"],
    lenses: ["ai", "backend"],
    summary:
      "Production-quality Retrieval-Augmented Generation pipeline built with Python, LangGraph, and ChromaDB. Combines structure-aware Markdown semantic chunking with hybrid BM25 + dense vector retrieval merged via Reciprocal Rank Fusion (RRF).",
    problemSolved:
      "Fixed-character chunking shatters code blocks and tables, while pure vector search misses exact symbol names. Semantic header chunking + BM25 + RRF preserves complete context and exact keyword recall.",
    architectureFlow: [
      "Markdown Docs",
      "Semantic Header Splitter (## / ### Gate)",
      "Sentence-Transformers + ChromaDB HNSW & BM25 Index",
      "Reciprocal Rank Fusion (RRF)",
      "LangGraph (retrieve -> build_prompt -> generate)",
      "Cited Answer / Refusal Guard",
    ],
    highlights: [
      "Implements side-by-side statistical comparison scripts proving fewer broken code blocks and tables vs. 500-char chunking.",
      "Fuses keyword BM25 rankings with dense ChromaDB HNSW vector similarity via Reciprocal Rank Fusion.",
      "Enforces strict grounding and non-hallucination refusal when answers are absent from indexed documentation.",
    ],
    techStack: [
      "Python",
      "LangGraph",
      "ChromaDB",
      "Sentence-Transformers",
      "BM25",
      "RRF",
      "OpenAI API",
    ],
  },
  {
    id: "ecommerce-multi-agent-adk",
    title: "Ecommerce_Multi_Agent_Workflow_using_ADK",
    subtitle: "Sequential Multi-Agent Shopping Assistant via Google ADK",
    year: "2026",
    pinnedOnGitHub: true,
    githubUrl: "https://github.com/priyanshu070702/Ecommerce_Multi_Agent_Workflow_using_ADK",
    language: "Python",
    stars: 1,
    categories: ["pinned", "ai-agents"],
    lenses: ["ai"],
    summary:
      "Multi-agent e-commerce assistant built with Google's Agent Development Kit (ADK) and Gemini 3.5 Flash. Splits shopping workflows across specialized sub-agents sharing persistent session state instead of a single monolithic prompt.",
    problemSolved:
      "Monolithic prompts degrade across multi-turn intake, catalog Q&A, cart updates, and checkout. Specialized agents with typed tools and shared session state keep each stage focused and reliable.",
    architectureFlow: [
      "ecommerce_agent (User Intake -> save_user_info)",
      "catalog_agent (Browsing & Cart -> save_cart)",
      "checkout_agent (Delivery -> save_shipping_address)",
      "order_summary_agent (Read-Only Receipt Synthesis)",
    ],
    highlights: [
      "Coordinates sequential parent–child handoffs across 4 dedicated ADK agents with scoped responsibilities.",
      "Persists user profile, cart items, pricing, and shipping address in ADK tool_context.state across transitions.",
      "Includes visual documentation and clean modular agent packages (ecommerce, catalog, checkout, order_summary).",
    ],
    techStack: ["Python", "Google ADK", "Gemini 3.5 Flash", "Multi-Agent Systems", "Session State"],
  },
  {
    id: "investor-intelligence-rag",
    title: "Investor_Intelligence_RAG",
    subtitle: "Enterprise Financial Report RAG & KPI Extraction Platform",
    year: "2025",
    pinnedOnGitHub: true,
    githubUrl: "https://github.com/priyanshu070702/Investor_Intelligence_RAG",
    language: "Python / FastAPI",
    stars: 1,
    categories: ["pinned", "rag-search", "fullstack-batch"],
    lenses: ["ai", "backend"],
    summary:
      "Enterprise RAG platform utilizing FastAPI, Azure OpenAI, and Azure AI Search to ingest multi-page annual financial reports, perform hybrid vector + metadata search, and persist normalized financial KPIs into Azure PostgreSQL.",
    problemSolved:
      "Analysts spend hours extracting Revenue, Net Income, and Cash Flow KPIs across dense annual reports. Automates PDF-to-Markdown parsing, semantic retrieval, structured KPI normalization, and cloud deployment.",
    architectureFlow: [
      "Annual Report PDF Upload",
      "PyMuPDF4LLM + LangChain Semantic Chunking",
      "Azure AI Search (Vector + Metadata Hybrid)",
      "Azure OpenAI Structured KPI Extraction",
      "Azure PostgreSQL + Investor Insights Dashboard",
      "Docker + GitHub Actions -> AKS",
    ],
    highlights: [
      "Combines PyMuPDF4LLM and LangChain semantic chunking with Azure AI Search hybrid vector indexing.",
      "Extracts and normalizes core financial KPIs (Revenue, Net Income, Cash Flow) into PostgreSQL for dashboard analytics and RAG Q&A.",
      "Containerized with Docker and deployed via automated GitHub Actions CI/CD to Azure Container Registry (ACR) and AKS.",
    ],
    techStack: [
      "FastAPI",
      "Python 3.12",
      "Azure OpenAI",
      "Azure AI Search",
      "PyMuPDF4LLM",
      "LangChain",
      "PostgreSQL",
      "Docker",
      "AKS",
    ],
  },
  {
    id: "startup-career-radar",
    title: "Startup-Career-Radar-AI-Tool",
    subtitle: "Automated Startup Career Crawler, Matcher & Referral Outreach Engine",
    year: "2026",
    pinnedOnGitHub: true,
    githubUrl: "https://github.com/priyanshu070702/Startup-Career-Radar-AI-Tool",
    language: "Python",
    stars: 1,
    categories: ["pinned", "fullstack-batch"],
    lenses: ["backend", "frontend"],
    summary:
      "Automated daily job-discovery and referral-outreach system that crawls startup career pages and 13+ embedded ATS platforms, scores openings against multi-track profiles, discovers HR/engineering contacts, syncs Gmail drafts via IMAP, and serves an interactive dashboard.",
    problemSolved:
      "Manually checking dozens of startup career pages and tailoring referral outreach wastes hours daily. Automates ATS discovery, experience-calibrated scoring, and duplicate-safe Gmail draft creation.",
    architectureFlow: [
      "Startups CSV",
      "Concurrent Career & ATS Crawler (Greenhouse, Lever, Ashby...)",
      "Track-Calibrated Matcher + People Finder",
      "4 Outreach Templates + IMAP Gmail Draft Sync",
      "SQLite State + Interactive Dashboard & Email Digest",
    ],
    highlights: [
      "Detects 13+ ATS platforms (Greenhouse, Lever, Ashby, Workable, Rippling, Wellfound, etc.) plus JSON-LD JobPosting & Playwright SPA fallback.",
      "Generates strictly <=200-char LinkedIn connection notes, follow-ups, and .eml drafts synced to Gmail [Gmail]/Drafts without duplicates.",
      "Serves a local HTTP dashboard with filters, 1-click copy, SQLite status tracking (NEW/SAVED/APPLIED/REFERRED), and macOS LaunchAgent scheduling.",
    ],
    techStack: ["Python", "SQLite", "Playwright", "IMAP/SMTP", "HTML/JS Dashboard", "macOS launchd"],
  },
  {
    id: "auto-job-scrapper-scheduler",
    title: "Auto-Job-Scrapper-Scheduler-AI-Tool",
    subtitle: "JobHunter AI — Multi-Board Aggregator, Digest & Auto-Apply Assistant",
    year: "2026",
    pinnedOnGitHub: true,
    githubUrl: "https://github.com/priyanshu070702/Auto-Job-Scrapper-Scheduler-AI-Tool",
    language: "Python / HTML",
    stars: 1,
    categories: ["pinned", "fullstack-batch"],
    lenses: ["backend", "frontend"],
    summary:
      "Multi-source tech job aggregator scraping LinkedIn Guest Search, Naukri, Remotive, RemoteOK, Arbeitnow, and Jobicy, scoring roles across custom resume profiles with SQLite deduplication, interactive HTML digests, and optional ATS/SMTP/Playwright auto-apply.",
    problemSolved:
      "Eliminates noisy, stale, or seniority-mismatched listings across fragmented job boards by unifying scraping, weighted scoring, deduplication, and multi-channel application workflows.",
    architectureFlow: [
      "Multi-Board Scrapers (LinkedIn, Naukri, Remotive, RemoteOK...)",
      "Weighted Multi-Profile & Seniority Filter",
      "SQLite Deduplication Engine",
      "Daily HTML Digest + Attached Interactive Dashboard",
      "Auto-Apply Engine (ATS APIs / SMTP / Playwright)",
    ],
    highlights: [
      "Integrates Naukri native API scraping with dynamic cryptographic token generation alongside global remote APIs and LinkedIn Guest search.",
      "Attaches a standalone interactive JobHunter_Apply_Dashboard HTML file with 1-click tailored cover letters and status persistence.",
      "Supports scheduled execution via GitHub Actions, macOS launchd, or cron.",
    ],
    techStack: ["Python", "SQLite", "Playwright", "GitHub Actions", "SMTP", "HTML/CSS/JS"],
  },
  {
    id: "sitesync",
    title: "SiteSync – AI Web Performance & Code Analyzer",
    subtitle: "Core Web Vitals Auditor & Semantic Code Context Optimizer",
    year: "2025",
    pinnedOnGitHub: false,
    categories: ["fullstack-batch", "ai-agents"],
    lenses: ["frontend", "ai", "backend"],
    summary:
      "AI-powered web performance auditing platform built with Next.js, Node.js, Redis, PostgreSQL, and Docker. Analyzes frontend routes via PageSpeed Insights and semantically chunks codebases so LLMs deliver component-level Core Web Vitals optimizations.",
    problemSolved:
      "Generic Lighthouse scores don't tell developers which React component caused LCP or CLS regressions. SiteSync pairs PageSpeed telemetry with semantically chunked source context.",
    architectureFlow: [
      "Next.js Dashboard (JWT Auth)",
      "Node.js API + Redis Task Queue",
      "PageSpeed Insights Telemetry (LCP, CLS, TTI)",
      "Semantic Frontend Code Chunker + Tagging",
      "OpenAI LLM Optimization Engine -> PostgreSQL",
    ],
    highlights: [
      "Built responsive Next.js dashboards featuring real-time audit progress trackers powered by a Redis task queue.",
      "Engineered a semantic code analysis pipeline that chunks and tags frontend codebases for precise LLM recommendations.",
      "Containerized full-stack architecture with PostgreSQL persistence, JWT authentication, and Docker.",
    ],
    techStack: [
      "Next.js",
      "React",
      "Node.js",
      "Redis",
      "PostgreSQL",
      "Docker",
      "OpenAI API",
      "Tailwind CSS",
    ],
  },
  {
    id: "sdlc-agentic-ai",
    title: "SDLC Agentic AI Automation Framework",
    subtitle: "Multimodal Spec-to-Code, AST & Security Gate Automation @ Fiserv",
    year: "2025",
    pinnedOnGitHub: false,
    categories: ["ai-agents"],
    lenses: ["ai", "backend"],
    summary:
      "Enterprise SDLC automation platform ingesting textual and image-based requirements from JIRA and Confluence to generate design docs, Abstract Syntax Trees (AST), scaffolded frontend/backend code, automated tests, and build-breaker security gates.",
    problemSolved:
      "Translating complex enterprise JIRA/Confluence specs into consistent code, tests, and security compliance is error-prone. Automates 5+ SDLC stages with full step-by-step reasoning traces.",
    architectureFlow: [
      "JIRA & Confluence Multimodal Ingestion (Text + Images)",
      "Python LLM Requirement & Design Agents",
      "AST Generation & Code Scaffolding",
      "Java Spring Boot Orchestration APIs",
      "Automated Test Creation + Security Build-Breaker Gate",
    ],
    highlights: [
      "Combines Python LLM pipelines with Java Spring Boot backend orchestration across 20+ modular backend components.",
      "Implements execution tracing and transparent logging so engineers can inspect agent decisions and AST logic generation.",
      "Enforces automated AI quality gates and security validations before code merge.",
    ],
    techStack: [
      "Python",
      "LLMs",
      "AST Processing",
      "Java Spring Boot",
      "JIRA API",
      "Confluence API",
    ],
  },
  {
    id: "collections-batch-processor",
    title: "Advanced Collections Payment Batch Processor",
    subtitle: "Fault-Tolerant High-Volume Financial Batch Microservice",
    year: "2025",
    pinnedOnGitHub: false,
    categories: ["fullstack-batch"],
    lenses: ["backend"],
    summary:
      "High-volume financial payment batch microservice built with Java, Spring Boot, Spring Batch, PostgreSQL, and Quartz Scheduler featuring chunk-oriented execution, duplicate validation, configurable retries, and downstream REST integrations.",
    problemSolved:
      "Financial collections workflows require zero data loss, idempotency, and graceful recovery under high throughput. Chunk-oriented Spring Batch pipelines guarantee deterministic processing and archival.",
    architectureFlow: [
      "Quartz Scheduled Trigger",
      "Spring Batch Chunk Reader & Duplicate Validator",
      "Processor + Configurable Retry / Fault Tolerance",
      "Downstream Payment REST Integration",
      "PostgreSQL Persistence & File Archival",
    ],
    highlights: [
      "Implemented chunk-based processing pipelines with duplicate validation, configurable retries, and fault-tolerant error handling.",
      "Optimized scheduled batch workflows via Quartz and structured operational logging.",
      "Integrated RESTful downstream services for reliable payment program execution.",
    ],
    techStack: ["Java", "Spring Boot", "Spring Batch", "PostgreSQL", "Quartz Scheduler", "REST APIs"],
  },
  {
    id: "enterprise-multilingual-framework",
    title: "Enterprise Multilingual Framework (i18n)",
    subtitle: "Runtime English–French Localization Architecture for 50+ UI Components",
    year: "2025",
    pinnedOnGitHub: false,
    categories: ["fullstack-batch"],
    lenses: ["frontend"],
    summary:
      "Enterprise-grade internationalization solution in React.js, Redux, and react-i18next that dynamically adapts UI text based on client geographical configuration with lazy-loaded translation assets.",
    problemSolved:
      "Hardcoded copy and monolithic translation bundles slow initial loads and create duplication. Evaluates 3+ architectural paradigms to deliver modular, lazy-loaded runtime localization.",
    architectureFlow: [
      "Client Geo Config",
      "Language Code Mapping + Redux State",
      "Lazy-Loaded Translation Asset Chunks",
      "200+ Modular Translation Keys",
      "50+ UI Components Across 10+ Core Modules",
    ],
    highlights: [
      "Architected a modular folder structure managing 200+ translation keys, language constants, and reusable localization hooks/modules.",
      "Evaluated 3+ architectural paradigms to lazy-load translation assets while preserving optimal initial page load times.",
      "Recognized by Fiserv Director & AVP for architectural execution and impact.",
    ],
    techStack: ["React.js", "Redux", "react-i18next", "JavaScript (ES6+)", "Lazy Loading"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-llm",
    title: "AI, LLMs & Agentic Systems",
    lenses: ["ai"],
    description: "Production agent orchestration, hybrid retrieval, guardrails, and AST code automation.",
    skills: [
      "LangGraph",
      "LangChain",
      "Google ADK",
      "Azure OpenAI",
      "Gemini API",
      "OpenAI API",
      "Hybrid RAG (BM25 + Vector + RRF)",
      "Azure AI Search",
      "ChromaDB",
      "Semantic Chunking",
      "PyMuPDF4LLM",
      "AST Processing",
      "PII Redaction & Guardrails",
      "Prompt Versioning",
    ],
  },
  {
    id: "backend-microservices",
    title: "Backend & Microservices",
    lenses: ["backend"],
    description: "High-throughput enterprise APIs, financial batch pipelines, and async Python services.",
    skills: [
      "Java",
      "Spring Boot",
      "Spring Batch",
      "Python",
      "FastAPI",
      "Node.js",
      "Express",
      "RESTful APIs",
      "Microservices Architecture",
      "JPA / Hibernate",
      "Quartz Scheduler",
      "Pydantic v2",
      "C++",
    ],
  },
  {
    id: "frontend-ui",
    title: "Frontend & UI Engineering",
    lenses: ["frontend"],
    description: "Modular React/Next.js applications, runtime i18n, and Core Web Vitals optimization.",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "react-i18next",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Core Web Vitals (LCP, CLS, TTI)",
      "Responsive Design",
      "Cross-Browser Debugging",
    ],
  },
  {
    id: "data-cloud",
    title: "Databases, Cloud & DevOps",
    lenses: ["backend", "ai"],
    description: "Containerized delivery, Kubernetes orchestration, relational & vector data stores.",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "MySQL",
      "SQLite",
      "Firebase",
      "Docker",
      "Kubernetes (AKS)",
      "Azure Container Registry",
      "GitHub Actions CI/CD",
      "Git & GitLab",
      "Maven",
      "JIRA / Confluence API",
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "youngest-mind",
    title: "Youngest Mind Achiever Award",
    issuer: "Fiserv India",
    description:
      "Honored as a top-performing engineering fresher for driving AI-driven automation and measurable technical impact.",
  },
  {
    id: "director-avp",
    title: "Director & AVP Appreciation",
    issuer: "Executive Leadership · Fiserv",
    description:
      "Formally commended by Director & AVP for architectural execution and leadership on the enterprise multilingual React framework.",
  },
  {
    id: "excellence-awards",
    title: "Multiple Excellence Awards",
    issuer: "Engineering Teams · Fiserv",
    description:
      "Recognized repeatedly for consistent delivery quality, 40+ production defect resolutions, and application security remediation.",
  },
];
