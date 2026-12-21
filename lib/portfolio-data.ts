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
  title: string;
  kind: string;
  language: string;
  repo: string;
  links?: { label: string; href: string }[];
  summary: string;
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
    title: "Velarix",
    kind: "AI agents",
    language: "Go",
    repo: "https://github.com/qeinstein/velarix",
    summary: "A reasoning engine that keeps an AI agent's decisions tied to the facts behind them. When a fact changes, Velarix withdraws the conclusions that depended on it and blocks actions based on them, and it can show why any decision was made."
  },
  {
    title: "TurboQuant",
    kind: "Model compression",
    language: "Python",
    repo: "https://github.com/qeinstein/TurboQuant",
    links: [{ label: "Follow-up study", href: "https://github.com/qeinstein/turbo-exp" }],
    summary: "An implementation of the TurboQuant paper, which shrinks the memory a language model uses to keep track of its context, by about 4.7 times in my setup. In a follow-up study, I tested whether spending more of that memory on error correction pays off, and found that it doesn't."
  },
  {
    title: "Long Context vs. Search",
    kind: "Language model evaluation",
    language: "Python",
    repo: "https://github.com/qeinstein/context-wsp",
    summary: "When does a model need to read everything at once? I hid 10 small programs in a 571,000-token codebase written in a language I made up, then asked a model to rebuild them. Reading the whole codebase got 68% of the operations right. The best search method I built got 38%."
  },
  {
    title: "FluxxDraw",
    kind: "Web app",
    language: "TypeScript",
    repo: "https://github.com/qeinstein/fluxxdraw",
    links: [{ label: "Website", href: "https://fluxxdraw.cv" }],
    summary: "A collaborative whiteboard that needs no account. Drawings are saved as files on your own computer with their full version history, and you can edit a diagram as text or on the canvas while the two stay in sync."
  },
  {
    title: "mem-queue",
    kind: "Systems",
    language: "Go",
    repo: "https://github.com/qeinstein/mem-queue",
    summary: "A lock-free, in-memory queue that helps Go services absorb sudden bursts of traffic. Its memory use is fixed, and you choose what happens when it fills up: reject new work, drop the oldest, or wait."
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
