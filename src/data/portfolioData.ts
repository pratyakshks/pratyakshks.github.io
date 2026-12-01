export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  bullets: string[];
  skills: string[];
  color: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  color: string;
}

export interface CertificationItem {
  issuer: string;
  title: string;
  description: string;
  badgeColor: string;
  icon: string;
}

export interface SkillCategory {
  category: "ai" | "data-cloud" | "languages" | "web";
  name: string;
  sub: string;
  icon: string;
  color: string;
}

export const portfolioData = {
  personal: {
    name: "Pratyaksh Kumar Singh",
    headline: "Software Engineer & AI/ML Specialist",
    subheadline: "Architecting Autonomous AI Agents, Custom MCP Servers, and Enterprise Data Pipelines.",
    bio: "Software Engineer at Nagarro with research credentials from IIT Kharagpur and IBM. Certified in Databricks GenAI, Databricks Data Engineering, and Azure AI. Passionate about building self-orchestrating AI agents and low-latency cloud data architectures.",
    email: "pratyakshsk12@gmail.com",
    location: "Dehradun, Uttarakhand, India",
    linkedin: "https://www.linkedin.com/in/pratyaksh-kumar-singh/",
    github: "https://github.com/pratyakshks",
    education: {
      institution: "University of Petroleum and Energy Studies",
      location: "Dehradun, Uttarakhand",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      specialisation: "Artificial Intelligence and Machine Learning",
      graduation: "May, 2025"
    }
  },
  metrics: [
    {
      metric: "35%",
      label: "Turnaround Reduction",
      badge: "GenAI & MCP",
      description: "Automated multi-tool engineering workflows using autonomous AI agents and custom Model Context Protocol (MCP) servers integrated with FastAPI microservices.",
      color: "cyan"
    },
    {
      metric: "25%",
      label: "Accuracy Improvement",
      badge: "LLM Tuning",
      description: "Engineered structured prompt engineering pipelines and domain-specific LLM fine-tuning, dramatically reducing hallucination rates across enterprise GenAI systems.",
      color: "indigo"
    },
    {
      metric: "50+ GB/d",
      label: "Azure ETL Pipelines",
      badge: "Big Data & Databricks",
      description: "Built end-to-end data lakes on Azure with PySpark & Databricks, optimizing query performance and lowering compute runtimes by 40%.",
      color: "sky"
    },
    {
      metric: "4+ Certs",
      label: "Global Accreditations",
      badge: "Credentials",
      description: "Certified by Databricks (GenAI & Data Engineer), Microsoft Azure (AI-102), AWS Academy, and top 5% merit in IIT Kharagpur AI4ICPS.",
      color: "emerald"
    }
  ],
  experiences: [
    {
      role: "Software Engineer",
      company: "Nagarro",
      period: "October 2026 - Present",
      type: "Full-Time",
      bullets: [
        "Architected and deployed autonomous AI agents and custom MCP (Model Context Protocol) servers integrated with FastAPI microservices, automating multi-tool orchestration and reducing manual engineering turnaround time by 35%.",
        "Engineered structured prompt engineering pipelines and performed domain-specific LLM fine-tuning, improving response accuracy by 25% and reducing hallucination rates across enterprise GenAI applications."
      ],
      skills: ["Autonomous AI Agents", "MCP Servers", "FastAPI", "LLM Fine-Tuning", "Python", "Prompt Engineering"],
      color: "#00f2fe"
    },
    {
      role: "Associate Software Engineer",
      company: "Nagarro",
      period: "July 2025 - October 2026",
      type: "Full-Time",
      bullets: [
        "Built & maintained end-to-end ETL/ELT data pipelines on Azure using Python, PySpark, and SQL, processing 50+ GB/day of structured and semi-structured data from multiple sources into Azure Data Lake / Azure SQL, improving data availability for analytics by 30%.",
        "Optimized PySpark transformations and SQL queries by implementing partitioning, caching, and efficient joins, reducing pipeline runtime by 40% and lowering compute cost on Azure Databricks while ensuring data quality and reliability."
      ],
      skills: ["Azure Databricks", "PySpark", "Azure Data Lake", "Azure SQL", "ETL/ELT", "Compute Optimization"],
      color: "#6366f1"
    },
    {
      role: "Research Intern",
      company: "Indian Institute of Technology (IIT), Kharagpur",
      period: "October 2024",
      type: "Research",
      bullets: [
        "Designed and implemented Generative Adversarial Networks (GANs) for synthetic image generation and built LLM-based applications using Retrieval-Augmented Generation (RAG) to improve domain-specific query relevance.",
        "Developed an Image Generator using GANs, showcasing advanced capabilities in deep learning and computer vision."
      ],
      skills: ["GANs", "RAG", "Computer Vision", "Deep Learning", "PyTorch", "Image Generation"],
      color: "#38bdf8"
    },
    {
      role: "Project Intern",
      company: "IBM",
      period: "June 2024 - July 2024",
      type: "Internship",
      bullets: [
        "Developed an ML framework using LSTM and CNN models for predictive maintenance, enabling real-time analysis of data points, which resulted in a 30% reduction in repair costs.",
        "Utilized TensorFlow and Scikit-learn to develop and train predictive models, achieving a 95% accuracy rate and reducing processing time by 30%, leveraging cutting-edge machine learning frameworks."
      ],
      skills: ["LSTM & CNN", "Predictive Maintenance", "TensorFlow", "Scikit-learn", "Python"],
      color: "#60a5fa"
    }
  ] as ExperienceItem[],
  projects: [
    {
      id: "fineease",
      title: "FineEase",
      subtitle: "Simplifying Financial Decisions",
      badge: "FinTech &bull; ML/NLP",
      description: "An intelligent banking platform leveraging Machine Learning and NLP to offer personalized financial recommendations for 500+ loan and account options.",
      highlights: [
        "Sentiment analysis of 1,000+ user reviews to dynamically rate banking products.",
        "Real-time market forecasting and automated financial advice engine.",
        "Interactive decision-making UI with high-precision EMI and amortisation calculator."
      ],
      tech: ["Flask", "Python", "Machine Learning", "NLP", "Scikit-Learn", "Sentiment Analysis"],
      githubUrl: "https://github.com/pratyakshks",
      color: "cyan"
    },
    {
      id: "face-detection",
      title: "Face Detection Attendance System",
      subtitle: "Real-Time Biometric Platform",
      badge: "Computer Vision",
      description: "An automated attendance tracking platform powered by real-time facial recognition, engineered to eliminate proxy attendance and manual logs.",
      highlights: [
        "Engineered custom Haar Cascade classifiers with custom lighting invariance.",
        "Boosted biometric identification accuracy by 40% across diverse environmental angles.",
        "Cut per-frame processing latency by 60% with multi-threaded image pipelines."
      ],
      tech: ["Java", "OpenCV", "Haar Cascade", "Multi-Threading", "Image Processing"],
      githubUrl: "https://github.com/pratyakshks",
      color: "indigo"
    },
    {
      id: "mcp-agent",
      title: "Autonomous Agent & MCP Ecosystem",
      subtitle: "Standardized Context & Tool Calling",
      badge: "Enterprise GenAI",
      description: "A production-grade Model Context Protocol (MCP) server architecture interfacing autonomous LLMs with backend microservices, SQL databases, and dev toolchains.",
      highlights: [
        "Asynchronous FastAPI microservice foundation with structured tool verification.",
        "Decreased multi-step developer turnaround time by 35% across autonomous workflows.",
        "Domain-tuned LLMs with structured prompt pipelines cutting hallucinations by 25%."
      ],
      tech: ["MCP", "FastAPI", "Python", "Docker", "Autonomous Agents", "RAG"],
      githubUrl: "https://github.com/pratyakshks",
      color: "emerald"
    }
  ] as ProjectItem[],
  skills: [
    { category: "ai", name: "Gemini & Claude", sub: "LLMs in Production", icon: "Bot", color: "text-cyan-400" },
    { category: "ai", name: "Groq & Llama", sub: "Low-Latency Inference", icon: "Zap", color: "text-amber-400" },
    { category: "ai", name: "Imagen 4", sub: "Synthetic Generation", icon: "Sparkles", color: "text-purple-400" },
    { category: "ai", name: "RAG & Embeddings", sub: "Semantic Search", icon: "GitMerge", color: "text-cyan-400" },
    { category: "ai", name: "Prompt Engineering", sub: "Structured Pipelines", icon: "Sliders", color: "text-cyan-400" },
    { category: "ai", name: "Agent Pipelines", sub: "MCP Tool Orchestration", icon: "Network", color: "text-cyan-400" },
    { category: "ai", name: "Evals & Guardrails", sub: "Safety & Abstention", icon: "ShieldCheck", color: "text-emerald-400" },
    { category: "ai", name: "LLM Fine-Tuning", sub: "Domain Adaptation", icon: "Sliders", color: "text-cyan-400" },
    { category: "ai", name: "PyTorch", sub: "Deep Learning", icon: "Flame", color: "text-orange-400" },
    { category: "ai", name: "TensorFlow", sub: "Neural Networks", icon: "Binary", color: "text-orange-400" },
    { category: "ai", name: "OpenCV", sub: "Computer Vision", icon: "Eye", color: "text-emerald-400" },
    { category: "ai", name: "Scikit-learn", sub: "Predictive Analytics", icon: "Activity", color: "text-blue-400" },
    
    { category: "data-cloud", name: "Azure Databricks", sub: "Lakehouse Engine", icon: "Flame", color: "text-red-400" },
    { category: "data-cloud", name: "PySpark", sub: "Distributed Computing", icon: "Zap", color: "text-amber-400" },
    { category: "data-cloud", name: "Microsoft Azure", sub: "ADLS & Azure SQL", icon: "Cloud", color: "text-sky-400" },
    { category: "data-cloud", name: "AWS Cloud", sub: "Cloud Foundations", icon: "CloudRain", color: "text-amber-500" },
    { category: "data-cloud", name: "Docker", sub: "Containerization", icon: "Box", color: "text-blue-400" },
    { category: "data-cloud", name: "Kubernetes", sub: "Container Orchestration", icon: "Boxes", color: "text-indigo-400" },
    { category: "data-cloud", name: "Snowflake", sub: "Data Warehousing", icon: "Snowflake", color: "text-sky-300" },
    { category: "data-cloud", name: "CI/CD & Jenkins", sub: "Automated DevOps", icon: "GitBranch", color: "text-purple-400" },

    { category: "languages", name: "Python", sub: "Core Language", icon: "Code2", color: "text-yellow-400" },
    { category: "languages", name: "TypeScript", sub: "Type-safe Frontend", icon: "FileCode", color: "text-blue-400" },
    { category: "languages", name: "Java", sub: "OOP & Systems", icon: "Coffee", color: "text-red-400" },
    { category: "languages", name: "SQL", sub: "Query Optimization", icon: "Terminal", color: "text-emerald-400" },
    { category: "languages", name: "C / C++", sub: "Algorithms & Low-level", icon: "Code", color: "text-sky-400" },
    { category: "languages", name: "Bash", sub: "Shell Automation", icon: "Terminal", color: "text-slate-300" },

    { category: "web", name: "FastAPI", sub: "Async Microservices", icon: "Zap", color: "text-emerald-400" },
    { category: "web", name: "Next.js & React", sub: "Modern App Router", icon: "Globe", color: "text-cyan-400" },
    { category: "web", name: "Django", sub: "Enterprise Python Web", icon: "Server", color: "text-emerald-500" },
    { category: "web", name: "Node & Express", sub: "Backend Services", icon: "Layers", color: "text-green-500" }
  ] as SkillCategory[],
  certifications: [
    {
      issuer: "Databricks",
      title: "Generative AI Associate",
      description: "Industry validation for generative AI architectures, embeddings, vector stores, and enterprise LLM application integration.",
      badgeColor: "text-red-400 bg-red-500/10 border-red-500/20",
      icon: "Award"
    },
    {
      issuer: "Databricks",
      title: "Data Engineer Associate",
      description: "Validation for building production-grade Delta Lakehouse pipelines, PySpark transformations, and data management workflows.",
      badgeColor: "text-red-400 bg-red-500/10 border-red-500/20",
      icon: "Database"
    },
    {
      issuer: "Microsoft Certified",
      title: "Azure AI Engineer Associate (AI-102)",
      description: "Certification for engineering AI solutions, Cognitive Services, Computer Vision, and OpenAI service integration on Azure.",
      badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/20",
      icon: "ShieldCheck"
    },
    {
      issuer: "AWS Academy Graduate",
      title: "AWS Academy Cloud Foundations",
      description: "Core cloud architecture validation covering computing, identity, security, storage, and networking on Amazon Web Services.",
      badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      icon: "Cloud"
    },
    {
      issuer: "IIT Kharagpur",
      title: "Top 5% Merit — AI4ICPS",
      description: "Awarded top percentile academic merit in cloud computing and machine learning competitions conducted by IIT Kharagpur.",
      badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      icon: "Trophy"
    },
    {
      issuer: "Udemy",
      title: "Reimagine Software Development Life Cycle (SDLC) with AI",
      description: "Advanced training in AI-driven software engineering, autonomous coding agents, LLM-accelerated prototyping, and intelligent CI/CD testing pipelines.",
      badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      icon: "Sparkles"
    }
  ] as CertificationItem[]
};
