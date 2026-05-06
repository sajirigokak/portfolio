// Mock data for Sajiri Gokak's AI Portfolio
// This file holds all content - easy to swap with backend later

export const profile = {
  name: "Sajiri Gokak",
  initials: "SG",
  title: "AI Solutions Engineer & Prompt Specialist",
  tagline: "Designing production-ready GenAI systems — agents, RAG pipelines, and LLM evaluation frameworks that move from prototype to real operational impact.",
  location: "Boston, MA",
  email: "gokak.s@northeastern.edu",
  github: "https://github.com/sajirigokak",
  linkedin: "https://www.linkedin.com/in/sajiri-gokak",
  resumeUrl: "/Sajiri_Gokak_Resume.docx",
  photoUrl: "/sajiri-photo.png",
  availability: "Open to AI Engineer roles"
};

export const about = {
  headline: "Bridging business problems and AI systems.",
  paragraphs: [
    "I'm an AI Solutions Engineer with 3+ years of experience supporting enterprise applications and shipping production-grade GenAI features. My focus sits at the intersection of prompt engineering, RAG architectures, and LLM evaluation — turning vague requirements into measurable, reliable AI systems.",
    "I learn by building. From orchestrating multi-step LLM agents to grounding healthcare search in HIPAA-aware retrieval, I enjoy the messy, iterative work of taking an idea, prototyping fast, evaluating honestly, and hardening it for real users.",
    "Currently a Prompt Specialist at Barigo Holdings and a recent M.S. in Information Systems graduate from Northeastern University."
  ]
};

export const projects = [
  {
    id: "ai-wellness-coach",
    name: "AI Wellness Coach",
    period: "Nov 2025 — Jan 2026",
    status: "Production · Deployed on Vercel",
    statusTone: "live",
    summary: "A modular AI orchestration platform that turns wellness conversations into safe, grounded, and personalized coaching sessions.",
    purpose: "To explore how a single LLM-driven coach can blend retrieval grounding, safety gating, and real-time scoring without sacrificing latency or empathy. Designed as an end-to-end blueprint for production GenAI features.",
    role: "Sole AI engineer — designed the architecture, prompt orchestration layer, and deployment pipeline.",
    features: [
      "Modular AI orchestration pipeline supporting RAG, safety gating, scoring and persistence on Cloudflare Workers AI",
      "Structured prompt pipelines with safety constraints achieving 92% response quality consistency across varied user inputs",
      "Dynamic prompt routing with contextual grounding (RAG) reducing hallucinations by ~40%",
      "Production CI/CD on Vercel with automated builds and rollbacks",
      "Documented prompt strategies and evaluation rubrics for repeatable team handoff"
    ],
    tech: ["TypeScript", "Next.js 14", "OpenAI GPT-4", "LLaMA 3.1", "Supabase", "Cloudflare Workers AI", "Vercel", "RAG"],
    outcomes: [
      { metric: "92%", label: "Response quality consistency" },
      { metric: "~40%", label: "Hallucination reduction via RAG" },
      { metric: "100%", label: "CI/CD coverage with rollback" }
    ],
    accent: "mauve"
  },
  {
    id: "medi-query-x",
    name: "Medi Query-X",
    period: "Jul 2025 — Oct 2025",
    status: "Completed · HIPAA-aware prototype",
    statusTone: "complete",
    summary: "An AI-driven semantic search engine for healthcare FAQs — built around RAG, vector retrieval and a clean Streamlit interface.",
    purpose: "To make medical knowledge bases searchable in natural language while respecting HIPAA principles. The goal was a calm, accurate retrieval experience for non-technical users navigating dense medical content.",
    role: "Lead developer — built the retrieval pipeline, embeddings layer, and the front-end query experience.",
    features: [
      "Semantic search engine over MedFAQs using GPT-4, Ollama, Groq and Hugging Face embeddings",
      "Pinecone vector index optimized for low-latency retrieval at scale",
      "LangChain-based RAG pipeline with citation-backed answers",
      "Streamlit UI with conversational query handling and follow-ups",
      "Python backend with real-time embeddings and NLU-driven healthcare insights"
    ],
    tech: ["Python", "OpenAI GPT-4", "Ollama", "Groq", "Hugging Face", "LangChain", "Pinecone", "Streamlit"],
    outcomes: [
      { metric: "HIPAA", label: "Compliance-aware retrieval" },
      { metric: "Real-time", label: "Embedding & query latency" },
      { metric: "Citation", label: "Grounded answers with source trace" }
    ],
    accent: "slate"
  },
  {
    id: "movie-recommender",
    name: "Movie Recommendation System",
    period: "Jul 2024 — Aug 2024",
    status: "Completed · Research project",
    statusTone: "complete",
    summary: "Collaborative-filtering recommender exploring matrix factorization and neighborhood methods on 100k+ user-movie interactions.",
    purpose: "A foundational ML project to deeply understand recommender architectures — comparing SVD, KNN, and similarity-based approaches on cold-start and niche genre performance.",
    role: "Solo project — data engineering, modeling, evaluation, and write-up.",
    features: [
      "Processed 100k+ user-movie interactions with similarity metrics and matrix factorization",
      "Fine-tuned SVD parameters reducing RMSE by 18% — strong gains on cold-start users and niche genres",
      "Compared KNN-based collaborative filtering against latent-factor models with held-out evaluation",
      "Clustering and classification approaches for enterprise-style cold-start segmentation",
      "Reproducible Python pipeline with Pandas data prep and Surprise model training"
    ],
    tech: ["Python", "Surprise", "SVD", "KNN", "Pandas", "NumPy", "Scikit-learn"],
    outcomes: [
      { metric: "-18%", label: "RMSE improvement after tuning" },
      { metric: "100k+", label: "User-movie interactions modeled" },
      { metric: "Cold-start", label: "Lift on niche-genre prediction" }
    ],
    accent: "mauve"
  }
];

export const experience = [
  {
    company: "Barigo Holdings Inc.",
    role: "Prompt Specialist",
    period: "Jan 2026 — Present",
    location: "Remote",
    bullets: [
      "Designed and deployed production-grade prompt orchestration pipelines for LLM-powered internal tools, lifting response accuracy and task completion by 20–25% across operational workflows.",
      "Implemented RAG-based grounding strategies aligning model responses with curated documentation and knowledge sources.",
      "Authored reusable prompt standards and evaluation guidelines, cutting onboarding and handover time for new contributors by 30%.",
      "Optimized structured prompt templates with explicit constraints and output schemas, reducing hallucinations and inconsistent responses by 40% vs. baseline."
    ]
  },
  {
    company: "Tata Consultancy Services",
    role: "Software Developer",
    period: "Dec 2020 — Jul 2023",
    location: "India",
    bullets: [
      "Automated data pipelines across ERP, finance and supply-chain systems, enabling analytics and ML-ready datasets for downstream modeling.",
      "Pioneered ML-first data engineering practices — automated feature stores and versioned datasets — reducing model training time.",
      "Architected RESTful APIs and data exchange layers connecting enterprise systems, improving inter-system latency by 15%.",
      "Partnered with data scientists to define performance metrics, validate outputs, and iteratively deploy analytics solutions.",
      "Supported enterprise applications post-deployment — root-cause analysis, cross-functional coordination, compliance."
    ]
  }
];

export const education = [
  {
    school: "Northeastern University",
    degree: "M.S. in Information Systems",
    period: "Graduated May 2025",
    courses: ["Application Engineering Development", "Database Design & Management", "Data Science Engineering Methods & Tools", "Object Oriented Design", "User Experience Design / Testing", "Agile Methodologies", "Software Quality Control"]
  },
  {
    school: "Walchand Institute of Technology",
    degree: "B.E. in Information Technology",
    period: "Graduated May 2020",
    courses: ["Java Programming", "Information Systems", "Computer Networks", "Data Structures & Algorithms", "Database Management"]
  }
];

export const skillGroups = [
  {
    title: "LLM & Prompt Engineering",
    items: ["OpenAI GPT-4", "LLaMA 3.1", "Claude", "DeepSeek", "LangChain", "LlamaIndex", "RAG", "Prompt Engineering", "Prompt Chaining", "Safety Guardrails", "LLM Evaluation"]
  },
  {
    title: "Data & Analytics",
    items: ["PostgreSQL", "Supabase", "FAISS", "Pinecone", "SQL Server", "Pandas", "NumPy", "Statistical Validation", "Anomaly Detection"]
  },
  {
    title: "Backend & Web",
    items: ["Next.js 14", "React", "Node.js", "Streamlit", "REST APIs", "FastAPI"]
  },
  {
    title: "MLOps & Cloud",
    items: ["Vercel", "Cloudflare Workers AI", "Docker", "CI/CD", "Azure OpenAI", "Azure Cognitive Search", "AWS (EC2, S3, Lambda)"]
  },
  {
    title: "Compliance & Quality",
    items: ["Prompt Compliance Frameworks", "Evaluation Rubrics", "Knowledge Base Curation", "Healthcare / Regulated Domains"]
  },
  {
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "SAP ABAP"]
  }
];

// AI Engineer role mapping (generic, not company-specific)
export const jobFit = {
  intro: "How my experience maps directly to the core requirements of a modern AI Engineer role — building agents, shipping with frontier models, and turning ambiguous ideas into working systems.",
  matches: [
    {
      jd: "Build and deploy AI agents for internal tools and customer-facing use cases",
      mine: "Built and deployed prompt orchestration pipelines powering internal LLM tools at Barigo Holdings — lifted task completion across operational workflows."
    },
    {
      jd: "Experiment with frontier and open-source models (Claude, GPT, emerging frameworks)",
      mine: "Hands-on with GPT-4, Claude, LLaMA 3.1, DeepSeek, Ollama and Groq across three production / prototype projects."
    },
    {
      jd: "Rapidly prototype ideas, test performance, and iterate based on results",
      mine: "Designed evaluation rubrics and iterative prompt routing that meaningfully cut hallucinations and improved response consistency."
    },
    {
      jd: "Integrate AI models with APIs, workflows, and business systems",
      mine: "Architected REST APIs at TCS connecting ERP, finance and supply-chain systems; integrated LLM APIs with Supabase, Pinecone and Cloudflare Workers."
    },
    {
      jd: "Research and apply new AI tools, libraries, and agent frameworks as they emerge",
      mine: "Working knowledge of LangChain, LlamaIndex, RAG patterns, and vector databases — actively shipping with them."
    },
    {
      jd: "Strong programming skills, preferably Python",
      mine: "Python is my primary language — used across all three AI projects plus TypeScript / Next.js for the orchestration layer."
    },
    {
      jd: "High ownership · vague problems · minimal structure",
      mine: "Sole engineer on AI Wellness Coach end-to-end — from architecture to deployment, prompts to CI/CD."
    }
  ]
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "job-fit", label: "Job Fit" },
  { id: "contact", label: "Contact" }
];
