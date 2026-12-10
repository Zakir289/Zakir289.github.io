/**
 * Single source of truth for the portfolio's resume content.
 * Edit this file to update the Experience, Skills and home pages.
 */

export type Role = {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

export const headline = "Full Stack & AI Engineer";

export const intro =
  "I'm a full-stack engineer with 12+ years of experience building enterprise platforms and taking startup products from scratch to launch. I work across Node.js, Python (FastAPI), TypeScript and React, and I build Generative AI systems — RAG, LLM orchestration and agents — with evals to measure quality.";

export const stats = [
  { value: "12+", label: "years shipping software" },
  { value: "3", label: "AI assistants in production" },
  { value: "80%", label: "of developers use Compass" },
  { value: "70–80%", label: "of staff use Hermes" },
  { value: "900K+", label: "customers reached by Premier Upgrade" },
];

export const experience: Role[] = [
  {
    title: "Software Engineer (Tech Lead)",
    company: "Sberbank",
    location: "Bengaluru",
    start: "Jul 2025",
    end: "Present",
    summary:
      "Platform team for a large micro-frontend banking application, plus the team's AI assistants.",
    highlights: [
      "Developed the platform shell that loads 30+ micro-frontends at runtime with Webpack Module Federation — config-driven routing, permission-gated modules and a shared toast and error SDK.",
      "Built Hermes, an AI accountant assistant in the platform header that answers staff questions on banking policies, approvals and account setup with source citations; adopted by 70–80% of users.",
      "Developed Compass, a developer assistant over Storybook docs using a Python (FastAPI) RAG pipeline with LangChain, LangGraph, pgvector hybrid search, re-ranking, guardrails and CI evals; used by 80% of developers.",
      "Built the shared UI component library used across all micro-frontends, including a charting wrapper library.",
      "Built customer onboarding end to end — multi-step forms for individual, corporate and financial-institution customers on Node.js (Express) and PostgreSQL, with Kafka-driven approval notifications.",
    ],
    tech: [
      "Node.js",
      "Express",
      "React",
      "TypeScript",
      "Module Federation",
      "PostgreSQL (pgvector)",
      "Kafka",
      "Kubernetes",
      "LangChain",
      "LangGraph",
      "LLM Evals",
    ],
  },
  {
    title: "Senior Software Engineer",
    company: "Wells Fargo",
    location: "Chennai",
    start: "Dec 2020",
    end: "Jul 2025",
    summary:
      "Customer banking features and an AI assistant for marketing campaigns.",
    highlights: [
      "Led the design and build of an AI chat assistant for marketing campaigns with Vercel AI, Fastify, LLaMA 4 and Qdrant — prompt optimization, caching and an event-driven architecture for secure, low-latency answers.",
      "Built the Premier Account Upgrade module from the ground up, reaching over 900K potential customers.",
      "Engineered the Account Closure module, raising online closure success from 30% to 70% and reducing load on offline banking.",
      "Developed the Account Switch section and refactored the bankers and advisors contact section on Account Summary.",
      "Mentored engineers moving legacy jQuery and class-based code to functional React components.",
    ],
    tech: [
      "Node.js",
      "React",
      "Redux",
      "TypeScript",
      "Fastify",
      "Vercel AI",
      "LLaMA 4",
      "Qdrant",
      "Jest",
      "Cypress",
      "Jenkins",
    ],
  },
  {
    title: "Lead Software Engineer",
    company: "Informatica",
    location: "Bengaluru",
    start: "Jul 2019",
    end: "Oct 2020",
    summary: "MDM.Next — clean, connected customer master data.",
    highlights: [
      "Worked on MDM.Next, giving business managers consistent customer master data for decisions and CRM.",
      "Led the build of the Layout module from scratch, letting users configure fields for any entity with complex data.",
    ],
    tech: [
      "Java",
      "Spring",
      "React",
      "Redux",
      "TypeScript",
      "Elasticsearch",
      "AWS",
    ],
  },
  {
    title: "Senior Software Engineer",
    company: "Happay (MakeMyTrip)",
    location: "Bengaluru",
    start: "Feb 2018",
    end: "Jul 2019",
    summary: "Travel and expense management.",
    highlights: [
      "Initiated and led the team that delivered the Happay Travel module from scratch — policy-aware travel booking with a full approval cycle.",
      "Developed the complete Hotels module for worldwide, policy-compliant hotel booking.",
    ],
    tech: [
      "Java",
      "Spring",
      "React",
      "Node.js",
      "Elasticsearch",
      "AWS",
      "Docker",
    ],
  },
  {
    title: "Development Engineer",
    company: "Pramati Technologies",
    location: "Chennai",
    start: "May 2015",
    end: "May 2016",
    summary: "Quantiply — a productivity tool for data scientists.",
    highlights: [
      "Built the common UI for creating, processing and visualizing large data sets, raising team productivity by over 35%.",
      "Integrated Kibana for custom visualizations and owned deployments and production defects.",
    ],
    tech: ["Java", "Spring", "Node.js", "Angular", "MySQL", "Elasticsearch"],
  },
  {
    title: "Member Technical Staff",
    company: "Zoho",
    location: "Chennai",
    start: "May 2012",
    end: "Jun 2014",
    summary: "Zoho Analytics — online reporting and BI.",
    highlights: [
      "Designed multi-category charts in graphical and tabular views and enhanced Tabular Reports.",
      "Rewrote the JavaScript automation scripts for report generation and helped customers write data queries.",
    ],
    tech: ["Java", "Spring", "Struts", "JavaScript", "jQuery"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI / LLM",
    items: [
      "Generative AI",
      "Agentic AI",
      "Multi-agent workflows",
      "MCP",
      "RAG architecture",
      "LLM orchestration",
      "Tool calling",
      "LangChain",
      "LangGraph",
    ],
  },
  {
    group: "LLMOps & AI tooling",
    items: [
      "LLM evals",
      "LLM observability (Langfuse, LangSmith)",
      "Cost & latency optimization",
      "Prompt-injection guardrails",
      "Responsible AI",
      "Claude Code, Cursor",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express",
      "Python",
      "FastAPI",
      "Fastify",
      "TypeScript",
      "REST",
      "GraphQL",
      "gRPC",
      "JWT / OAuth",
    ],
  },
  {
    group: "Architecture",
    items: [
      "System design",
      "Microservices",
      "Micro-frontends (Module Federation)",
      "Scalability",
      "Performance optimization",
    ],
  },
  {
    group: "Databases & messaging",
    items: ["PostgreSQL (pgvector)", "MongoDB", "Redis", "Kafka"],
  },
  {
    group: "Frontend",
    items: ["React", "JavaScript", "Redux", "Webpack", "Component libraries"],
  },
  {
    group: "DevOps & testing",
    items: [
      "Docker",
      "Kubernetes",
      "Jenkins",
      "CI/CD",
      "AWS",
      "Jest",
      "Cypress",
    ],
  },
  {
    group: "Leadership",
    items: ["Tech leadership", "Mentorship", "Design-to-delivery ownership"],
  },
];

export const education = {
  degree: "Bachelor of Technology, Computer Science",
  school: "JNTU Anantapur",
  years: "2007 – 2011",
};
