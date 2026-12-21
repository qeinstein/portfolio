import type { ProjectArtId } from "@/components/project-art";

export type Publication = {
  title: string;
  authors: string;
  journal: string;
  date: string;
  link: string;
  codeLink?: string;
  preview?: string;
  pdfLink?: string;
  summary: string;
};

export type Project = {
  id: ProjectArtId;
  title: string;
  tagline: string;
  language: string;
  repo: string;
  links?: { label: string; href: string }[];
  detail: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string;
};

const publications: Publication[] = [
  {
    title: "Structure, Association, and Decision Value: Representation-Based Difficulty Estimation for Adaptive Inference in African-Language NLI",
    authors: "Toheeb Ogunade",
    journal: "arXiv:2608.19003",
    date: "Aug 2026",
    link: "https://arxiv.org/abs/2608.19003",
    pdfLink: "https://arxiv.org/pdf/2608.19003",
    preview: "/publications/adaptive-inference.png",
    summary: "Can a model's internal representations tell us when it needs more computation? Across 15 African languages, none of the signals I tested beat always running the larger model. I also found test data overlap that makes some of the benchmark's languages unreliable for models trained on XNLI."
  },
  {
    title: "Context Collapse in LLMs: Semantic Interference vs. Context Length",
    authors: "Toheeb Ogunade",
    journal: "Published on Medium",
    preview: "/publications/context-collapse.png",
    date: "Mar 2026",
    link: "https://medium.com/@uqnautm/context-collapse-why-semantic-interference-breaks-llms-before-token-limits-do-ce48a23b29d2",
    codeLink: "https://github.com/qeinstein/context_collapse",
    summary: "Across 560 trials, about 4,000 words of random text cut accuracy by only 1.3 points, to 97.5%. Just 1,000 words of related but misleading text cut it to 82.5%."
  },
  {
    title: "A Matched Spectral Benchmark of Quantum Inspired Feature Maps",
    authors: "Toheeb Ogunade, Taofeek Kassim, Etinosa Osaro",
    journal: "arXiv:2605.24324",
    date: "May 2026",
    link: "https://arxiv.org/abs/2605.24324",
    pdfLink: "https://arxiv.org/pdf/2605.24324",
    preview: "/publications/quantum-feature-maps.png",
    summary: "An empirical study of amplitude, angle, and basis encodings against matched classical feature maps across ten datasets. It evaluates both predictive performance and representation geometry, finding that fixed quantum-inspired encodings alone do not provide a reliable advantage on classical data."
  }
];

const projects: Project[] = [
  {
    id: "velarix",
    title: "Velarix",
    tagline: "Keeps an AI agent's decisions tied to the facts behind them",
    language: "Go",
    repo: "https://github.com/qeinstein/velarix",
    detail: "If a fact changes, Velarix withdraws every conclusion that depended on it and blocks the actions that would have followed. Any decision can be traced back to its reasons, and the core checks don't rely on a language model."
  },
  {
    id: "long-context",
    title: "Long Context vs. Search",
    tagline: "When does a model need to read everything at once?",
    language: "Python",
    repo: "https://github.com/qeinstein/context-wsp",
    detail: "I hid 10 small programs in a 571,000-token codebase, written in a language I made up, and asked a model to rebuild them. Reading it all clearly beat searching, because search couldn't find all the pieces. Given only the right files, the model got nearly every operation right."
  },
  {
    id: "turboquant",
    title: "TurboQuant",
    tagline: "Shrinks the memory a language model uses for its context",
    language: "Python",
    repo: "https://github.com/qeinstein/TurboQuant",
    links: [{ label: "Follow-up study", href: "https://github.com/qeinstein/turbo-exp" }],
    detail: "My implementation of the TurboQuant paper. In a follow-up study, I tested whether spending more of that memory on error correction pays off. It doesn't: the same space is better spent storing the original values more precisely."
  },
  {
    id: "fluxxdraw",
    title: "FluxxDraw",
    tagline: "A shared whiteboard where you can draw a diagram or type it",
    language: "TypeScript",
    repo: "https://github.com/qeinstein/fluxxdraw",
    links: [{ label: "Website", href: "https://fluxxdraw.cv" }],
    detail: "The text and the drawing stay in sync, and it needs no account. Each drawing is a file on your own computer that carries its full version history, and even an exported image can be opened and edited again."
  },
  {
    id: "mem-queue",
    title: "mem-queue",
    tagline: "Helps Go services absorb sudden bursts of traffic",
    language: "Go",
    repo: "https://github.com/qeinstein/mem-queue",
    detail: "A lock-free, in-memory queue. Its memory is set aside up front, so a burst can't make it grow. You choose what happens when it fills up: reject new work, drop the oldest, or wait."
  }
];

const experience: Experience[] = [
  {
    company: "Moniepoint",
    role: "Software Engineering Intern, Fraud Monitoring",
    period: "Jun 2026 – Dec 2026",
    summary: "Built tracing and logging for the fraud monitoring team's services, so problems can be followed across systems and found faster."
  },
  {
    company: "NITDA ICT Hub",
    role: "Full-Stack & Backend Engineer",
    period: "May 2025 – Dec 2025",
    summary: "Built internal tools with React and Node.js, packaged services with Docker, and designed PostgreSQL databases."
  },
  {
    company: "Codetech IT",
    role: "Machine Learning Intern",
    period: "Jul 2024 – Dec 2024",
    summary: "Added AI services to client software and tuned supervised learning models."
  }
];

export const portfolio = {
  meta: {
    name: "Toheeb Ogunade",
    titles: "Foundational machine learning research",
    email: "ogunadetoheeb4@gmail.com",
    linkedin: "https://linkedin.com/in/toheeb-ogunade",
    github: "https://github.com/qeinstein",
    scholar: "https://scholar.google.com/citations?user=8e_L8i0AAAAJ&hl=en",
    x: "https://x.com/uqnautm"
  },
  publications,
  projects,
  experience
};
