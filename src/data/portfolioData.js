import pythonCert from "../assets/python.png";
import mlCert from "../assets/machinelearning.png";
import dlCert from "../assets/deeplearning.png";
import cvCert from "../assets/computervision.png";
import cleanCert from "../assets/datacleaning.png";
import ethicsCert from "../assets/AIethics.png";
import explainCert from "../assets/explain.png";

export const PROFILE = {
  name: "Aeriel Nathen",
  username: "aeriel",
  hostname: "arch-ai",
  role: "AI Research Engineer & Data Scientist",
  location: "West Jakarta, Indonesia",
  email: "aerielnath@gmail.com",
  linkedin: "https://www.linkedin.com/in/aerielnathen/",
  github: "https://github.com/atitiken",
  website: "https://aerieln.vercel.app",
  summary:
    "AI Research Engineer specializing in custom Vision Transformers, knowledge distillation on imbalanced medical datasets, and production enterprise AI systems. Bridging academic deep learning research with privacy-preserving on-premises LLM/RAG infrastructure and high-throughput clinical recommendation microservices.",
  education: {
    institution: "Binus University",
    location: "Jakarta, Indonesia",
    degree: "Undergraduate in Computer Science (Expected S.Kom.) — Specialization in Intelligence Systems",
    gpa: "3.73 / 4.00",
    period: "Aug 2023 – Feb 2027",
    coursework: [
      "Deep Learning & Computer Vision",
      "Artificial Intelligence Systems",
      "Data Structures & Algorithms",
      "Database & Distributed Data Systems",
      "Software Engineering",
    ],
  },
  languages: [
    { name: "Indonesian", level: "Native" },
    { name: "English", level: "Intermediate (Technical & Academic)" },
  ],
  neofetch: [
    { key: "OS", value: "Arch Linux x86_64 (Hyprland Rice)" },
    { key: "Host", value: "Binus CS Undergraduate — Intelligence Systems (Expected S.Kom. '27, GPA 3.73)" },
    { key: "Kernel", value: "PyTorch 2.x / CUDA / FastAPI / LiteLLM" },
    { key: "Focus", value: "Custom Vision Transformers & Agentic AI" },
    { key: "Shell", value: "zsh + tmux (aeriel@arch-ai)" },
    { key: "Location", value: "West Jakarta, Indonesia" },
  ],
};

export const TELEMETRY_TABS = {
  manifest: [
    {
      group: "vision_dl",
      pkg: "pytorch-vit-stack",
      items: ["PyTorch", "Vision Transformers", "Knowledge Distillation", "EfficientNet", "ResNet", "Grad-CAM", "OpenCV", "Tesseract OCR"],
    },
    {
      group: "ml_science",
      pkg: "tabular-timeseries",
      items: ["Scikit-learn", "XGBoost", "Prophet", "TensorFlow", "Keras", "NumPy", "Pandas", "SciPy"],
    },
    {
      group: "llm_agents",
      pkg: "onprem-agent-stack",
      items: ["FastMCP", "Ollama", "LiteLLM", "Llama-3", "Vector Database", "RAG / Text-to-SQL", "Adversarial Guardrails"],
    },
    {
      group: "infra_web",
      pkg: "prod-systems",
      items: ["Python", "C", "SQL (Data Lake & Relational)", "FastAPI", "React 19", "Tailwind CSS", "Docker", "MLflow", "Weights & Biases", "CI/CD"],
    },
  ],
  metrics: [
    { metric: "reflex_rules.latency", value: "< 0.08 ms", delta: "0% hallucination", spark: "▁▁▂▁▁▂▁▁" },
    { metric: "fastapi.k6_throughput", value: "153.6 req/s", delta: "293ms avg / 0% err", spark: "▃▄▆▇████" },
    { metric: "partitioned_db.ram_delta", value: "-83.3%", delta: "1.1B rows / 16 parts", spark: "██▆▄▃▂▂▁" },
    { metric: "cloud_finops.tco_cut", value: "~30% saved", delta: "multi-cloud sizing", spark: "▇▆▅▄▄▃▃▂" },
    { metric: "proposed_vit.tiny_params", value: "~9.60M", delta: "bf16 + 2D RoPE + DALI", spark: "▂▃▄▅▆▆▇█" },
    { metric: "peer_tutoring.reach", value: "15–20/wk", delta: "Algorithms & C/Python", spark: "▄▅▅▆▆▇▇▇" },
  ],
};

export const EXPERIENCE = [
  {
    id: "enterprise-intern",
    role: "Data Scientist & AI Engineer (Intern)",
    org: "Healthcare & Clinical Diagnostics Enterprise",
    division: "Enterprise Data & AI Division",
    location: "Jakarta, Indonesia",
    period: "Feb 2026 – Present",
    highlights: [
      "Engineered an AI-driven clinical lab interpreter system, shifting the product from a basic cross-sell recommender into a context-aware clinical assistant.",
      "Architected a Triple-Pillar clinical recommendation microservice (FastAPI + React 19 + 16-partition 1.1B-row relational database cutting memory by 83.3%), combining <0.08ms zero-hallucination clinical rules with 1325×1325 EASE collaborative filtering (153.6 req/s under k6 stress testing).",
      "Built an isolated on-premises agentic RAG & Text-to-SQL platform (FastMCP + Ollama + LiteLLM + Vector Database + Llama-3) backed by adversarial prompt-injection and jailbreak guardrails.",
      "Delivered multi-domain ML systems across churn prediction (XGBoost & statistical thresholding), hybrid Prophet+XGBoost forecasting (wMAPE), geospatial TAM-SAM-SOM expansion ROI, and 300+ DPI OpenCV/Tesseract contract OCR.",
      "Conducted multi-cloud FinOps TCO evaluations for AI workload deployment, reducing projected infrastructure cost by ~30%.",
    ],
  },
  {
    id: "ojki-intern",
    role: "Research Assistant (Intern)",
    org: "Otoritas Jasa Keuangan (OJKI)",
    division: "Regulatory & Financial Research",
    location: "Jakarta, Indonesia",
    period: "Aug 2025",
    highlights: [
      "Executed structured data collection, cleansing, and analytical processing to support regulatory and financial policy research initiatives.",
    ],
  },
  {
    id: "binus-ra",
    role: "Undergraduate Research Assistant",
    org: "Binus University (Penelitian Pemula Grant)",
    division: "School of Computer Science",
    location: "Jakarta, Indonesia",
    period: "Jan 2025 – Jan 2026",
    highlights: [
      'Appointed research member for "Deep Learning for Paddy Leaf Disease Detection and Classification Using the Paddy Doctor Dataset", culminating in an accepted IEEE/seminar publication.',
    ],
  },
];

export const ACTIVITIES = [
  {
    role: "Board Member — Second Secretary",
    org: "Bagi Dunia (NGO)",
    location: "Jakarta, Indonesia",
    period: "Sep 2025 – Present",
    details: [
      "Managed external communications and legal documentation workflows alongside the First Secretary.",
      "Executed sponsorship outreach strategies to fund community programs and directed the Public Relations team.",
    ],
  },
  {
    role: "Freshmen Leader & Partner",
    org: "Bina Nusantara University",
    location: "Jakarta, Indonesia",
    period: "Aug 2024 – Present",
    details: [
      "Mentored incoming university cohorts, fostering teamwork, leadership, and project management across campus orientation.",
    ],
  },
  {
    role: "Peer Tutor",
    org: "Independent",
    location: "Jakarta, Indonesia",
    period: "Nov 2023 – Present",
    details: [
      "Delivered personalized weekly tutoring in Algorithms & Programming to 15–20 undergraduate peers.",
    ],
  },
];

export const CV_MODEL_STAGES = [
  {
    id: "stem",
    step: "01",
    name: "Hybrid Conv Stem & Positional Encoding",
    shape: "[B, 3, 224, 224] -> [B, C, H/4, W/4]",
    summary:
      "Parallel ConvNeXt-style convolutional stem extracts fine-grained local edge inductive biases while preserving token geometry via 2D Rotary Position Embeddings (2D RoPE).",
    specs: ["Content-gated lateral fusion", "2D RoPE spatial grounding", "Zero patch-boundary blindspots"],
  },
  {
    id: "spatial",
    step: "02",
    name: "Multi-Scale Spatial Attention Block",
    shape: "[B, N, C] -> Linear-Cost Context Maps",
    summary:
      "Computes multi-scale spatial context with dilated key-value extraction, keeping quadratic self-attention overhead bounded on high-resolution imagery.",
    specs: ["Multi-scale dilated K/V extraction", "Lower FLOPs than dense ViT attention", "4-stage isotropic resolution flow"],
  },
  {
    id: "channel",
    step: "03",
    name: "Channel Covariance Mixing Sub-Layer",
    shape: "[B, C, N] -> Global Channel Affinity",
    summary:
      "Runs in near-parallel with spatial mixing to exchange global channel-wise feature semantics at resolution-linear complexity.",
    specs: ["Resolution-linear channel mixing", "Depthwise local patch interaction", "Near-parallel dual-branch fusion"],
  },
  {
    id: "train",
    step: "04",
    name: "FFN Head & High-Throughput Training Stack",
    shape: "~9.60M Params (Tiny Variant)",
    summary:
      "End-to-end training pipeline built from scratch in PyTorch with bfloat16 mixed precision and GPU-accelerated NVIDIA DALI data loading.",
    specs: ["~9.60M params (Tiny config)", "PyTorch bf16 AMP", "NVIDIA DALI pipeline"],
  },
];

export const PROJECTS = [
  {
    id: "proposed-cv-model",
    category: "research",
    badge: "IN PREP • CUSTOM ViT",
    title: "Proposed Computer Vision Model",
    subtitle: "4-Stage Isotropic Hybrid Vision Transformer (PyTorch)",
    period: "Aug 2025 – Present",
    summary:
      "Custom 4-stage isotropic hybrid CNN–Transformer architected from scratch in PyTorch. Pairs a parallel ConvNeXt-style stem with content-gated lateral fusion, dual near-parallel spatial/channel mixing, 2D RoPE, bf16 AMP, and NVIDIA DALI while holding the Tiny variant to ~9.60M parameters.",
    architecture:
      "Designed to solve the speed-vs-receptive-field bottleneck in compact Vision Transformers: dilated multi-scale spatial context reduces token-to-token quadratic cost while channel-wise covariance attention preserves global semantic coupling. Paper currently in preparation (proprietary model identifier masked).",
    stack: ["PyTorch", "2D RoPE", "bf16 AMP", "NVIDIA DALI", "Custom CUDA/ViT"],
    metrics: ["~9.60M params (Tiny)", "4-stage isotropic", "From-scratch PyTorch"],
    hasVisualizer: true,
    links: [],
  },
  {
    id: "paddy-isriti",
    category: "research",
    badge: "PUBLISHED • ISRITI 2025",
    title: "Paddy Leaf Image Classification Using EfficientNetB5",
    subtitle: "Realistic Augmentation Pipeline on 'Paddy Doctor' Dataset",
    period: "Jul 2025 – Aug 2025",
    summary:
      "Accepted at the 2025 8th International Seminar on Research of Information Technology and Intelligent Systems (ISRITI). Investigates domain-faithful augmentation strategies for multi-class agricultural leaf pathology under field lighting variance.",
    architecture:
      "Built under the Binus Penelitian Pemula research grant: pairs EfficientNetB5 transfer learning with realistic field augmentations (illumination shifts, crop/occlusions, color jitter) to improve generalization across imbalanced rice disease classes.",
    stack: ["PyTorch", "EfficientNetB5", "Computer Vision", "Augmentation"],
    metrics: ["ISRITI 2025 Accepted", "Binus Research Grant"],
    links: [],
  },
  {
    id: "tiny-vs-tinier",
    category: "research",
    badge: "PUBLISHED • ICCSCI 2025",
    title: "Tiny vs. Tinier: ViT-Tiny vs. Ensemble-Distilled Student",
    subtitle: "Imbalanced Bone Fracture Detection (Procedia Computer Science)",
    period: "Feb 2025 – May 2025",
    summary:
      "Accepted in Procedia Computer Science (ICCSCI 2025). Benchmarks baseline ViT-Tiny against a student Vision Transformer distilled from CNN teacher ensembles on heavily imbalanced clinical bone-fracture radiographs.",
    architecture:
      "Combines multi-architecture CNN teacher logit ensembles with knowledge distillation and imbalanced-class sampling, achieving higher F1 and Matthews Correlation Coefficient (MCC) while curbing clinically critical false negatives.",
    stack: ["Python", "PyTorch", "ViT-Tiny", "Knowledge Distillation", "Grad-CAM"],
    metrics: ["Procedia CS / ICCSCI 2025", "Higher F1 & MCC", "Lower False Negatives"],
    links: [
      {
        label: "GitHub Repo",
        url: "https://github.com/atitiken/Tiny-vs.-Tinier-Baseline-ViT-Tiny-vs.-Ensemble-Distilled-Student-on-Imbalanced-Fracture-Detection",
      },
    ],
  },
  {
    id: "triple-pillar-recsys",
    category: "enterprise",
    badge: "ENTERPRISE • PRODUCTION AI",
    title: "Triple-Pillar Clinical Recommendation Microservice",
    subtitle: "Deterministic Reflex Rules + EASE Autoencoder + 1.1B-Row Partitioned DB",
    period: "Feb 2026 – Sep 2026",
    summary:
      "Real-time diagnostic test recommendation engine for clinical front-desk workflows. Combines zero-hallucination deterministic clinical rules (<0.08ms) with a 1325×1325 EASE co-occurrence autoencoder and longitudinal patient reminders, backed by a 16-way hash-partitioned relational database.",
    architecture:
      "Replaced slow/hallucination-prone LLM rule checks (>1,500ms) with pure-Python clinical reflex logic (<0.08ms, 0% hallucination) + offline-trained EASE matrix + FastAPI (Pydantic v2, ThreadedConnectionPool, sliding-window rate limiter) + React 19 UI supporting 1,300+ catalog SKUs and fuzzy patient lookup across 11.6M profiles.",
    stack: ["FastAPI", "Partitioned SQL DB (1.1B rows)", "EASE Autoencoder", "React 19", "k6"],
    metrics: ["153.6 req/s (0% err)", "293ms avg latency", "-83.3% DB memory", "<0.08ms reflex engine"],
    links: [],
  },
  {
    id: "onprem-fastmcp-rag",
    category: "enterprise",
    badge: "ENTERPRISE • SECURITY & LLM",
    title: "On-Premises Agentic RAG & Text-to-SQL Platform",
    subtitle: "FastMCP + Ollama + LiteLLM + Vector DB + Adversarial Jailbreak Guardrails",
    period: "May 2026 – Aug 2026",
    summary:
      "Air-gapped internal AI platform running local tool-calling via FastMCP, LiteLLM routing, and Ollama models over local vector embeddings so zero patient records ever leave the corporate network.",
    architecture:
      "Evolved from early Llama-3/Groq + JayDeBeApi/JPype Text-to-SQL prototypes into a fully on-prem FastMCP + Ollama + LiteLLM gateway architecture. Hardened through structured adversarial red-teaming against prompt injection, jailbreaking, and system-prompt leakage.",
    stack: ["FastMCP", "Ollama", "LiteLLM", "Vector Database", "Llama-3", "Red-Teaming"],
    metrics: ["100% On-Prem Privacy", "LiteLLM Unified Gateway", "Prompt-Injection Hardened"],
    links: [],
  },
  {
    id: "geospatial-expansion",
    category: "enterprise",
    badge: "ENTERPRISE • GEOSPATIAL",
    title: "Location Intelligence & TAM-SAM-SOM Expansion Engine",
    subtitle: "Selenium QA + OpenRouteService Distance Matrix + National Health Data",
    period: "Jul 2026 – Aug 2026",
    summary:
      "Data-driven site feasibility platform identifying high-ROI whitespace territories for new physical clinical outlets by fusing verified branch coordinates, real road-network travel matrices, population density, and national health indicators.",
    architecture:
      "Scrapes and manually validates precise lat/lon coordinates, computes real road distances via OpenRouteService API, and enriches with demographic density + SATUSEHAT public health risk & clinician availability scores to compute regional TAM-SAM-SOM.",
    stack: ["Python", "Selenium", "OpenRouteService API", "Spatial Analytics", "Data Lake SQL"],
    metrics: ["Real Road Distance Matrix", "TAM-SAM-SOM Model", "National Health Enrichment"],
    links: [],
  },
  {
    id: "legal-matrix-ocr",
    category: "enterprise",
    badge: "ENTERPRISE • COMPUTER VISION",
    title: "Vendor Contract & Milestone Matrix OCR Pipeline",
    subtitle: "300+ DPI Poppler + Tesseract OCR + OpenCV Grid/Shaded-Cell Detection",
    period: "Sep 2026",
    summary:
      "Automated legal document auditing pipeline that parses multi-part scanned vendor contracts (SPK & addenda) to extract timeline matrices and verify deliverable scope compliance.",
    architecture:
      "Renders multi-page PDFs at 300+ DPI via Poppler, combines OpenCV morphological table-grid extraction and shaded-cell coordinate detection with Tesseract OCR to turn visual Gantt schedules into auditable structured JSON/CSV.",
    stack: ["OpenCV", "Tesseract OCR", "Poppler", "Python"],
    metrics: ["300+ DPI Extraction", "Shaded-Cell Detection", "Automated Scope Audit"],
    links: [],
  },
  {
    id: "hybrid-forecasting",
    category: "enterprise",
    badge: "ENTERPRISE • TIME-SERIES",
    title: "Hybrid Revenue & Visit Forecasting + Model Grand Prix",
    subtitle: "Prophet + XGBoost Residuals & 10-Architecture Benchmark",
    period: "Jun 2026",
    summary:
      "Multi-outlet patient visit and revenue forecasting framework comparing 10 ML/statistical architectures and resolving zero-denominator distortion using Weighted MAPE (wMAPE).",
    architecture:
      "Combines Prophet trend/seasonality decomposition with XGBoost residual modeling across hundreds of clinical outlets, evaluated via a standardized Model Grand Prix harness.",
    stack: ["Prophet", "XGBoost", "Python", "wMAPE", "Time-Series"],
    metrics: ["10-Model Benchmark", "Prophet + XGBoost Hybrid", "Zero-Denom Safe wMAPE"],
    links: [],
  },
  {
    id: "brain-tumor-clf",
    category: "archive",
    badge: "ARCHIVE • LIVE DEMO",
    title: "Brain Tumor Classification Web App",
    subtitle: "EfficientNet-B1 MRI Classifier Deployed on Streamlit",
    period: "2024 – 2025",
    summary:
      "End-to-end medical image classification model using EfficientNet-B1 in PyTorch to classify brain MRI scans across tumor categories, packaged with an interactive Streamlit inference UI.",
    architecture: "Transfer-learned EfficientNet-B1 backbone with preprocessing pipeline and live web upload inference.",
    stack: ["Python", "PyTorch", "EfficientNet-B1", "Streamlit", "Pandas"],
    metrics: ["Live Streamlit App", "Medical Imaging"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/atitiken/AOL_ML" },
      { label: "Live App", url: "https://aolaerielnat.streamlit.app/" },
    ],
  },
  {
    id: "staff-pose-detection",
    category: "archive",
    badge: "ARCHIVE • COMPUTER VISION",
    title: "Real-Time Staff Pose & Activity Monitoring",
    subtitle: "OpenCV + MediaPipe Ergonomic & Workflow Tracker",
    period: "2024",
    summary:
      "Real-time computer vision prototype tracking human skeletal keypoints via MediaPipe and OpenCV to analyze workstation activity and operational efficiency.",
    architecture: "Lightweight skeletal landmark inference pipeline running real-time frame analysis in Python.",
    stack: ["Python", "OpenCV", "MediaPipe"],
    metrics: ["Real-Time Landmarks"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/erilneten/AOL_AIhehehe" },
    ],
  },
];

export const DEVLOG_ENTRIES = [
  {
    id: "2026-11",
    hash: "HEAD -> main",
    date: "Oct – Nov 2026",
    title: "Active Research Scaling & Enterprise Production Hardening",
    context: "Proposed CV Model & Healthcare AI Division",
    categories: ["CV/ML", "AI/LLM", "DATA/MLOPS"],
    summary:
      "Continued training ablation studies and manuscript preparation for the Proposed Computer Vision Model alongside production stability hardening, monitoring, and iteration for deployed clinical AI and on-premises agent workflows.",
    bullets: [
      "Advancing experimental ablations and documentation for the 4-stage Proposed Computer Vision Model (~9.60M Tiny parameter budget).",
      "Maintaining and refining deployed FastAPI clinical recommendation endpoints and local agentic RAG tooling.",
    ],
    metrics: ["Ongoing Research", "Production Maintenance"],
  },
  {
    id: "2026-09",
    hash: "a9f4c12",
    date: "Sep 2026",
    title: "Triple-Pillar Recommendation Engine, 1.1B-Row DB Partitioning & Legal OCR",
    context: "Healthcare & Clinical Diagnostics Enterprise",
    categories: ["AI/LLM", "DATA/MLOPS", "CV/ML"],
    summary:
      "Shipped the full Triple-Pillar clinical recommendation microservice, scaled the relational database to 1.1 billion rows, modernized the React 19 UI, stress-tested at 153.6 req/s, and built an OpenCV/Tesseract contract matrix OCR auditor.",
    bullets: [
      "Engineered Triple-Pillar Recommendation Engine: pure-Python deterministic Clinical Reflex Rules (<0.08ms, 0% hallucination replacing >1.5s LLM checks) + 1325×1325 EASE collaborative autoencoder + longitudinal reminder.",
      "Designed 16-way hash-partitioned relational schema across 1.1B rows with compact 2-column composite indexes, cutting memory footprint by 83.3% and enabling fuzzy lookup across 11.6M patient profiles.",
      "Built FastAPI microservice (Pydantic v2, ThreadedConnectionPool, 60 req/min sliding-window limiter) paired with React 19 + Vite + Tailwind front-desk client (1,300+ debounced SKU search); k6 load testing hit 153.6 req/s, 293ms avg, 0% failure.",
      "Developed automated vendor contract (SPK/Addendum) audit pipeline using 300+ DPI Poppler + Tesseract OCR + OpenCV table/shaded-cell detection.",
    ],
    metrics: ["153.6 req/s k6", "1.1B Rows (-83.3% RAM)", "<0.08ms Reflex Rules", "300+ DPI OCR"],
  },
  {
    id: "2026-08",
    hash: "8c2b7e1",
    date: "Aug 2026",
    title: "On-Prem FastMCP + Ollama + LiteLLM Stack, Red-Teaming & TAM-SAM-SOM",
    context: "Healthcare & Clinical Diagnostics Enterprise",
    categories: ["AI/LLM", "SECURITY/GEO", "DATA/MLOPS"],
    summary:
      "Eliminated cloud patient-data exposure by building an air-gapped FastMCP + Ollama + LiteLLM + Vector DB architecture, executed adversarial chatbot red-teaming, and modeled expansion TAM-SAM-SOM with SATUSEHAT public health metrics.",
    bullets: [
      "Architected on-premises Model Context Protocol (FastMCP) + Ollama + LiteLLM unified gateway over vector embeddings for semantic RAG and Text-to-SQL without sending any bit of medical data to external APIs.",
      "Executed adversarial security red-teaming on internal medical chatbot prototypes (prompt injection, context jailbreaking, system-prompt leakage) and engineered layered input guardrails.",
      "Built TAM-SAM-SOM outlet expansion model integrating internal spatial matrices with SATUSEHAT Kemenkes clinician availability and public health risk indices (sanitation, nutrition, lifestyle).",
      "Optimized complex distributed Data Lake SQL CTE queries to profile monthly test-volume patterns across operational regions.",
    ],
    metrics: ["On-Prem FastMCP", "LiteLLM Gateway", "Adversarial Guardrails", "Vector RAG"],
  },
  {
    id: "2026-07",
    hash: "7d01a49",
    date: "Jul 2026",
    title: "Geospatial Scraping, Distance Matrices & Blank-Spot Expansion ROI",
    context: "Healthcare & Clinical Diagnostics Enterprise",
    categories: ["SECURITY/GEO", "DATA/MLOPS"],
    summary:
      "Pivoted into Location Intelligence to guide physical clinic expansion using automated Selenium coordinate scraping, manual QA validation, OpenRouteService road-distance matrices, and demographic density enrichment.",
    bullets: [
      "Built Selenium coordinate-extraction pipeline across outlet identifiers and enforced strict manual coordinate inspection before committing spatial records to the central Data Lake.",
      "Integrated OpenRouteService (ORS) API to calculate real road-network inter-outlet driving distance matrices (km).",
      "Enriched distance matrices with macro population count and density (people/km²) to isolate high-ROI whitespace expansion zones.",
    ],
    metrics: ["OpenRouteService API", "Selenium QA Pipeline", "Expansion ROI"],
  },
  {
    id: "2026-06",
    hash: "6e9a014",
    date: "Jun 2026",
    title: "End-to-End TAT Churn Deployment, Hybrid Forecasting & Filtered Cube Backups",
    context: "Healthcare & Clinical Diagnostics Enterprise",
    categories: ["CV/ML", "DATA/MLOPS"],
    summary:
      "Delivered Turnaround-Time (TAT) Churn AI end-to-end into Streamlit, benchmarked 10 forecasting models with Prophet+XGBoost and wMAPE, and fixed heavy weekly Data Lake sync bottlenecks via strict table filtering.",
    bullets: [
      "Operationalized TAT-Based Churn AI from concept and SQL extraction through hyperparameter tuning and interactive Streamlit deployment; re-labeled and retrained Historical Patient Churn pipelines.",
      "Designed Hybrid Revenue & Visit Forecasting (Prophet + XGBoost) across hundreds of clinics, creating a 10-architecture 'Model Grand Prix' and solving zero-denominator failures by switching from MAPE to Weighted MAPE (wMAPE).",
      "Re-engineered automated weekly Data Lake-to-local database backup scripts with strict table-level filtering after profiling structural bottlenecks, cutting sync latency and storage footprint.",
    ],
    metrics: ["10-Model Grand Prix", "Prophet + XGBoost", "wMAPE", "Weekly Sync Automated"],
  },
  {
    id: "2026-05",
    hash: "5b31d88",
    date: "May 2026",
    title: "Agentic AI Pivot, Local Text-to-SQL, Async NLP Summarizer & Golden Patient MDM",
    context: "Healthcare & Clinical Diagnostics Enterprise",
    categories: ["AI/LLM", "DATA/MLOPS"],
    summary:
      "Executed a strategic product pivot toward clinical AI interpretation, shipped an autonomous Llama-3 Text-to-SQL agent, accelerated chat summarization via async API-key rotation, and consolidated patient records via Jaro-Winkler.",
    bullets: [
      "Shifted core AI roadmap from transactional cross-sell recommendations to an Agentic Clinical Lab Interpreter aligned with clinical insight goals.",
      "Built autonomous Text-to-SQL agent powered by Llama-3 (Groq) + Streamlit + JayDeBeApi/JPype with enterprise network authentication and isolated local ETL staging.",
      "Refactored large-scale Doctor Chat Summarizer NLP pipeline to async/multithreaded Jupyter execution with a custom multi-key waterfall rotation handler to overcome LLM rate limits.",
      "Implemented Jaro-Winkler fuzzy matching and demographic verification for Master Data Management (Golden Patient) deduplication and supported on-prem GPU server procurement.",
    ],
    metrics: ["Llama-3 Text-to-SQL", "Async Key Waterfall", "Jaro-Winkler MDM", "On-Prem Procurement"],
  },
  {
    id: "2026-04",
    hash: "4a80f23",
    date: "Apr 2026",
    title: "Clinical AI Interpreter PoC, Data Lake Query Fixes & NSSM Service Deployment",
    context: "Healthcare & Clinical Diagnostics Enterprise",
    categories: ["AI/LLM", "DATA/MLOPS"],
    summary:
      "Integrated the EASE recommender beneath an interactive AI Lab Result Interpreter PoC, debugged partitioned Data Lake SQL cubes, built BI revenue-gap dashboards, and configured resilient NSSM background services.",
    bullets: [
      "Designed end-to-end PoC workflow for automated AI Lab Result Interpretation with database usage logging and background EASE recommendation support.",
      "Built custom local Python query library for programmatic Data Lake pulls, fixed Cartesian/partition anomalies in SQL dump queries, and shipped BI dashboards tracking Revenue Gap and specialty test performance.",
      "Configured always-on local service orchestration via NSSM (Non-Sucking Service Manager) for reliable stakeholder PoC demos.",
    ],
    metrics: ["Always-On NSSM", "Custom Query Lib", "BI Revenue Dashboards"],
  },
  {
    id: "2026-03",
    hash: "3c44b90",
    date: "Mar 2026",
    title: "Deterministic MDM Record Linkage & Explainable Statistical Churn Thresholds",
    context: "Healthcare & Clinical Diagnostics Enterprise",
    categories: ["DATA/MLOPS", "CV/ML"],
    summary:
      "Strengthened upstream single-source-of-truth medical test dimensions and replaced opaque black-box doctor churn models with transparent, statistically derived Recency thresholds.",
    bullets: [
      "Executed consolidation and normalization pipelines for Master Data Management (Golden Test ID) using deterministic record-linkage rules to eliminate duplicate revenue reporting anomalies.",
      "Analyzed historical inter-transaction gap distributions across clinician segments to replace arbitrary 30-day churn cutoffs with explainable, statistically grounded dynamic Recency thresholds.",
    ],
    metrics: ["Single Source of Truth", "Explainable Recency Thresholds"],
  },
  {
    id: "2026-02",
    hash: "2f19e05",
    date: "Feb 2026",
    title: "Enterprise Onboarding — Bio_ClinicalBERT MDM, EASE RecSys & ~30% Cloud FinOps Cut",
    context: "Healthcare & Clinical Diagnostics Enterprise",
    categories: ["AI/LLM", "CV/ML", "DATA/MLOPS"],
    summary:
      "Launched four foundational enterprise data science initiatives in month one: clinical NLP entity clustering, closed-form EASE recommendations, XGBoost RFM churn detection, and multi-cloud TCO FinOps optimization.",
    bullets: [
      "Built Bio_ClinicalBERT + Agglomerative Clustering pipeline with hierarchical Smart Tie-Breaker (Medoid Score -> Transaction Volume -> Root Word) to unify thousands of inconsistent medical test spellings into Golden IDs.",
      "Adopted closed-form Shallow Autoencoders (EASE) with offline training / online millisecond inference to solve sparse matrices and walk-in patient cold start.",
      "Developed proactive XGBoost + RFM silent-attrition classifier with VIP vs. Core risk thresholding for sales intervention.",
      "Conducted multi-cloud GPU/compute Total Cost of Ownership (FinOps) comparisons, cutting projected deployment infrastructure spend by ~30%.",
    ],
    metrics: ["Bio_ClinicalBERT", "Closed-Form EASE", "XGBoost + RFM", "~30% FinOps Savings"],
  },
  {
    id: "2025-h2",
    hash: "1d72a31",
    date: "Jul – Dec 2025",
    title: "ISRITI 2025 Acceptance, OJKI Internship, Proposed CV Model Start & NGO Leadership",
    context: "Academic Research, Financial Regulator & NGO",
    categories: ["CV/ML", "DATA/MLOPS"],
    summary:
      "Accepted paper at ISRITI 2025, completed regulatory data research internship at Otoritas Jasa Keuangan (OJKI), kicked off the custom 4-stage Proposed Computer Vision Model, and joined Bagi Dunia NGO board.",
    bullets: [
      "Paddy Leaf Image Classification Using EfficientNetB5 with Realistic Augmentation accepted at the 2025 8th International Seminar on Research of Information Technology and Intelligent Systems (ISRITI).",
      "Completed August 2025 Research Assistant internship at Otoritas Jasa Keuangan (OJKI), supporting financial/regulatory data collection and preprocessing.",
      "Began from-scratch PyTorch architecture design of the Proposed Computer Vision Model (Aug 2025) and assumed Second Secretary board leadership at Bagi Dunia NGO (Sep 2025).",
    ],
    metrics: ["ISRITI 2025 Paper", "OJKI Internship", "Proposed CV Model Init"],
  },
  {
    id: "2025-h1",
    hash: "0a10f8c",
    date: "Jan – Jun 2025",
    title: "ICCSCI 2025 Paper Acceptance & Binus Undergraduate Research Appointment",
    context: "Binus University — School of Computer Science",
    categories: ["CV/ML"],
    summary:
      "Appointed Undergraduate Research Assistant under Binus Penelitian Pemula grant and published comparative ViT-Tiny ensemble distillation research for imbalanced medical radiographs.",
    bullets: [
      "Appointed Jan 2025 under Penelitian Pemula Binus scheme for Deep Learning agricultural leaf disease detection.",
      'Authored "Tiny vs. Tinier: Baseline ViT-Tiny vs. Ensemble-Distilled Student on Imbalanced Fracture Detection" (Feb – May 2025), accepted in Procedia Computer Science (ICCSCI 2025).',
    ],
    metrics: ["Procedia CS / ICCSCI 2025", "ViT Distillation", "Penelitian Pemula"],
  },
];

export const CERTIFICATIONS = [
  {
    id: "python",
    title: "Python",
    issuer: "Kaggle Learn • 2025",
    link: "https://www.kaggle.com/learn/certification/aerielnathen/python",
    image: pythonCert,
    summary: "Core Python syntax, functions, loops, list comprehensions, and library workflows.",
  },
  {
    id: "intro-ml",
    title: "Intro to Machine Learning",
    issuer: "Kaggle Learn • 2025",
    link: "https://www.kaggle.com/learn/certification/aerielnathen/intro-to-machine-learning",
    image: mlCert,
    summary: "Decision trees, random forests, model validation, underfitting/overfitting tradeoffs.",
  },
  {
    id: "intermediate-ml",
    title: "Intermediate Machine Learning",
    issuer: "Kaggle Learn • 2025",
    link: "https://www.kaggle.com/learn/certification/aerielnathen/intermediate-machine-learning",
    image: null,
    summary: "Missing values, categorical encoding, sklearn pipelines, cross-validation, XGBoost, and leakage prevention.",
  },
  {
    id: "intro-dl",
    title: "Intro to Deep Learning",
    issuer: "Kaggle Learn • 2025",
    link: "https://www.kaggle.com/learn/certification/aerielnathen/intro-to-deep-learning",
    image: dlCert,
    summary: "Neural network architectures, SGD/Adam optimization, dropout, and batch normalization.",
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    issuer: "Kaggle Learn • 2025",
    link: "https://www.kaggle.com/learn/certification/aerielnathen/computer-vision",
    image: cvCert,
    summary: "Convolutional classifiers, feature extraction, sliding windows, and data augmentation.",
  },
  {
    id: "data-cleaning",
    title: "Data Cleaning",
    issuer: "Kaggle Learn • 2025",
    link: "https://www.kaggle.com/learn/certification/aerielnathen/data-cleaning",
    image: cleanCert,
    summary: "Handling missingness, scaling/normalization, date parsing, encoding, and fuzzy dedup.",
  },
  {
    id: "data-visualization",
    title: "Data Visualization",
    issuer: "Kaggle Learn • 2025",
    link: "https://www.kaggle.com/learn/certification/aerielnathen/data-visualization",
    image: null,
    summary: "Visual encodings, distributions, trends, and analytical plotting workflows.",
  },
  {
    id: "ml-explainability",
    title: "Machine Learning Explainability",
    issuer: "Kaggle Learn • 2025",
    link: "https://www.kaggle.com/learn/certification/aerielnathen/machine-learning-explainability",
    image: explainCert,
    summary: "Permutation importance, partial dependence plots, and SHAP value attributions.",
  },
  {
    id: "ai-ethics",
    title: "Intro to AI Ethics",
    issuer: "Kaggle Learn • 2025",
    link: "https://www.kaggle.com/learn/certification/aerielnathen/intro-to-ai-ethics",
    image: ethicsCert,
    summary: "Human-centered AI design, algorithmic fairness, bias identification, and model cards.",
  },
];
