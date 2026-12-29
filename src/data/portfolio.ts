export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  impact: string;
  tags: string[];
  diagramType: "consensus" | "routing" | "erp" | "vision";
  bentoSpan: "wide" | "standard";
  architectureSummary: string;
  pipelineHighlights: string[];
  telemetrySpec: {
    runtime: string;
    latencyOrScale: string;
    protocol: string;
  };
  githubUrl?: string;
  demoUrl?: string;
  badge?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  context: string;
  detail: string;
  accent: "cyan" | "emerald";
}

export const PROFILE = {
  name: "ASVAT V.S.",
  role: "AI & Systems Engineer",
  affiliation: "CSBS @ Chennai Institute of Technology",
  statusPill: "Building the college ERP at L2M Labs",
  location: "Chennai, Tamil Nadu, India",
  linkedinUrl: "https://www.linkedin.com/in/asvat-vs/",
  githubHandle: "Asvat-007",
  githubUrl: "https://github.com/Asvat-007",
  email: "v.s.asvat007@gmail.com",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "convolve",
    code: "SYS-01",
    title: "Convolve",
    subtitle: "Emergency information retrieval",
    impact:
      "Searches medical and disaster response documents and shows the passages behind each answer.",
    tags: ["Python", "FastAPI", "Qdrant", "Streamlit"],
    architectureSummary:
      "I built Convolve for a competition where it reached Round 2. The interface pairs suggested steps with source previews so readers can check the underlying documents.",
    pipelineHighlights: [
      "Split PDF and JSON documents into passages and embed them with SentenceTransformers.",
      "Find relevant passages in Qdrant and use them as context for a language model served through Groq.",
      "Show source excerpts, relevance scores, and suggested emergency contacts in Streamlit.",
    ],
    githubUrl:
      "https://github.com/Asvat-007/Convolve-Disaster-Medical-Assistant",
    diagramType: "consensus",
    bentoSpan: "standard",
    telemetrySpec: {
      runtime: "Python",
      latencyOrScale: "Emergency information retrieval",
      protocol: "FastAPI · Qdrant · Streamlit",
    },
  },
  {
    id: "autonomous-threat-hunting-engine",
    code: "SYS-02",
    title: "Autonomous Threat-Hunting Engine",
    subtitle: "Anomaly detection",
    impact:
      "I worked in a team of two to build a platform that groups unusual activity across hosts into incidents for review.",
    tags: ["Python", "Kafka", "FastAPI", "scikit-learn", "NumPy"],
    architectureSummary:
      "The system scores incoming events, connects related alerts, and records response decisions. I focused on speeding up model scoring and dashboard queries.",
    pipelineHighlights: [
      "Ingest events through Kafka, preserve ordering per host, and prevent duplicate records.",
      "Check vectorized NumPy predictions against scikit-learn at model load. In local tests with SQLite and a simulated Kafka stream, scoring ran about 300× faster than individual scikit-learn calls.",
      "Use rollup tables and cursor pagination to reduce dashboard queries from seconds to milliseconds on 300,000 test events.",
    ],
    diagramType: "routing",
    bentoSpan: "standard",
    telemetrySpec: {
      runtime: "Python",
      latencyOrScale: "Anomaly detection",
      protocol: "Kafka · FastAPI · scikit-learn · NumPy",
    },
  },
  {
    id: "sociallens",
    code: "SYS-03",
    title: "SocialLens",
    subtitle: "Product discovery",
    impact:
      "Brings social posts about a product into one search view with matching content and links to the original posts.",
    tags: ["Python", "FastAPI", "Docker"],
    architectureSummary:
      "A product name starts a search across social platforms. The service gathers posts in one place so users can compare what each source says.",
    pipelineHighlights: [
      "Send the query through separate connectors for each platform.",
      "Filter matches by brand to reduce unrelated results.",
      "Use fallback searches when a connector cannot return results.",
    ],
    diagramType: "erp",
    bentoSpan: "standard",
    telemetrySpec: {
      runtime: "Python",
      latencyOrScale: "Product discovery",
      protocol: "FastAPI · Docker",
    },
  },
  {
    id: "de-disabled",
    code: "SYS-04",
    title: "De-Disabled",
    subtitle: "Accessible interaction",
    impact:
      "Helps people with limited mobility navigate media and select options using gaze and facial movements. Won CUK-CS AITHON 2026.",
    tags: ["React", "Node.js", "LSTM", "SQLite"],
    architectureSummary:
      "I built browser-based controls that use movement as input. The platform includes media navigation and a voting interface.",
    pipelineHighlights: [
      "Track gaze and head movements for hands-free navigation.",
      "Use an LSTM model to interpret facial movement over time.",
      "Translate recognized movements into selections in the web interface.",
    ],
    diagramType: "vision",
    bentoSpan: "standard",
    telemetrySpec: {
      runtime: "React",
      latencyOrScale: "Accessible interaction",
      protocol: "Node.js · LSTM · SQLite",
    },
  },
  {
    id: "lotus-gold-company",
    code: "SYS-05",
    title: "Lotus Gold Company",
    subtitle: "Bilingual business website",
    impact:
      "A website for a Mysuru gold buyer that lets visitors explore services and request a quote in English or Kannada.",
    tags: ["React", "JavaScript", "Vite"],
    architectureSummary:
      "The site brings service descriptions, answers to common questions, and store information into a single page.",
    pipelineHighlights: [
      "Switch between English and Kannada using a shared translation dictionary.",
      "Browse service information and customer reviews.",
      "Use the contact form or find the store on the map.",
    ],
    githubUrl: "https://github.com/Asvat-007/Lotus-Gold-Company-1-",
    diagramType: "consensus",
    bentoSpan: "standard",
    telemetrySpec: {
      runtime: "React",
      latencyOrScale: "Bilingual business website",
      protocol: "JavaScript · Vite",
    },
  },
  {
    id: "v-gaardan",
    code: "SYS-06",
    title: "V Gaardan",
    subtitle: "Restaurant website",
    impact:
      "A lightweight restaurant site with a menu preview, a full menu, and directions for visitors.",
    tags: ["HTML", "CSS"],
    architectureSummary:
      "I organized the restaurant’s information around three common questions. What’s on the menu, where is the restaurant, and how can I get in touch?",
    pipelineHighlights: [
      "Preview dishes on the homepage and open the full menu on a separate page.",
      "Jump directly to contact information or open the location page.",
    ],
    githubUrl: "https://github.com/Asvat-007/V-Gaardan",
    diagramType: "routing",
    bentoSpan: "standard",
    telemetrySpec: {
      runtime: "HTML",
      latencyOrScale: "Restaurant website",
      protocol: "CSS",
    },
  },
];
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "l2m",
    role: "Software Engineering Intern",
    company: "L2M Labs Pvt. Ltd.",
    period: "Sep 2026 – Present",
    location: "Chennai · On-site",
    current: true,
    summary:
      "I work on the college ERP system, from building new features to resolving issues in production.",
    deliverables: [
      "Connect React interfaces to Python services through a GraphQL API backed by PostgreSQL.",
      "Work with the team to release changes and investigate issues in the live system.",
    ],
    stack: ["GraphQL", "Python", "React", "PostgreSQL"],
  },
  {
    id: "brandswift",
    role: "Software Engineering Intern",
    company: "BrandSwift",
    period: "May – Jun 2026",
    location: "Engineering department",
    summary:
      "I replaced a manual data management process with an internal web application.",
    deliverables: [
      "Designed, built, and deployed a responsive full-stack application with the engineering team.",
      "Wrote Python scripts to automate repetitive data entry.",
    ],
    stack: ["Python", "Web development", "Automation"],
  },
  {
    id: "cit",
    role: "Homomorphic Encryption Intern",
    company: "Centre of Excellence",
    period: "Nov 2023 – Jan 2024",
    location: "Chennai Institute of Technology",
    summary:
      "I built a machine learning model that makes predictions on encrypted inputs while keeping sensitive data encrypted throughout the computation.",
    deliverables: [
      "Implemented encrypted arithmetic for inference using CKKS.",
      "Handled the keys used by the inference pipeline.",
    ],
    stack: ["Machine learning", "Homomorphic encryption", "CKKS"],
  },
];
export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "aithon",
    metric: "Winner",
    title: "CUK-CS AITHON 2026",
    context: "De-Disabled",
    detail:
      "Built hands-free media and voting controls using gaze and facial motion.",
    accent: "emerald",
  },
  {
    id: "convolve",
    metric: "Round 2",
    title: "Convolve 2026",
    context: "Disaster and Medical Safety Assistant",
    detail:
      "Connected generated answers to source passages from emergency reference documents.",
    accent: "cyan",
  },
  {
    id: "bajaj",
    metric: "Pre-finalist",
    title: "Bajaj Finserv Hackathon 2025",
    context: "Document retrieval",
    detail:
      "Split documents into searchable passages to ground language model responses in relevant text.",
    accent: "cyan",
  },
  {
    id: "coding",
    metric: "200+ solved",
    title: "Competitive programming",
    context: "LeetCode and CodeChef",
    detail:
      "Solved over 200 LeetCode problems. Contest ratings reached 1550 on LeetCode and 1060+ on CodeChef.",
    accent: "emerald",
  },
];
export const XRAY_TELEMETRY = [
  { label: "LOCATION", value: "Chennai, India" },
  { label: "BACKEND", value: "Python · GraphQL · FastAPI · Kafka" },
  { label: "ML", value: "Isolation Forest · LSTM · RAG" },
  { label: "DATA", value: "PostgreSQL · SQLite · Qdrant" },
  { label: "GITHUB", value: "github.com/Asvat-007" },
];
