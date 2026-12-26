export const profile = {
  name: "Ajay Kumar R",
  role: "Generative AI Developer",
  headline:
    "Generative AI Developer | RAG | LLM Applications | Python | React.js",
  tagline: "I build RAG and LLM apps, from retrieval pipeline to user interface.",
  bio: "AI and Machine Learning graduate who builds Generative AI applications with Python and the Gemini API. Built an end-to-end Retrieval-Augmented Generation (RAG) assistant with document chunking, embeddings, vector similarity search, grounded answer generation and voice input. Also experienced in building full-stack and mobile applications with React.js, React Native, TypeScript and REST APIs.",
  location: "Puducherry, India",
  email: "ajayaiml2004@gmail.com",
  phone: "+91 6380751285",
  github: "https://github.com/ajayaiml2004-dot",
  githubLabel: "github.com/ajayaiml2004-dot",
  linkedin: "https://linkedin.com/in/ajay-kumar-630b42258",
  linkedinLabel: "linkedin.com/in/ajay-kumar-630b42258",
  photo: "ajay.jpg",
  resume: "Ajay_Kumar_R_GenAI_Developer_Resume.pdf",
} as const;

export type Project = {
  name: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "Handbook Assistant",
    subtitle: "RAG question-answering assistant with voice input and conversation memory",
    description:
      "A RAG app that answers typed or spoken questions using only your uploaded PDF handbook, with a React frontend and FastAPI backend.",
    highlights: [
      "Built an end-to-end RAG assistant that answers typed or spoken questions using only the uploaded PDF handbook.",
      "Implemented section-based chunking with an overlapping fallback (800 characters, 150 overlap) and ranked the top-K chunks using vectorized cosine similarity on normalized embeddings.",
      "Used separate batched document/query embeddings, a tunable similarity threshold to reject out-of-scope questions, and a grounded prompt limiting Gemini to retrieved context.",
      "Built the RAG pipeline manually first, then rebuilt it with LangChain and added conversation memory.",
      "Added a router that separates small talk from handbook questions.",
      "Used Gemini and also ran Qwen3.5 (2B) locally with Ollama; integrated Gemini speech-to-text for voice questions.",
      "Moved the UI from Streamlit to a React frontend with a FastAPI backend.",
      "Added caching, batched API calls, and session-history handling with duplicate-request protection.",
    ],
    tech: [
      "Python",
      "RAG",
      "Embeddings",
      "LangChain",
      "Gemini API",
      "Ollama",
      "Qwen3.5",
      "FastAPI",
      "React",
      "Streamlit",
      "NumPy",
      "pypdf",
    ],
    links: [
      {
        label: "View code on GitHub",
        href: "https://github.com/ajayaiml2004-dot/handbook-rag",
      },
    ],
  },
  {
    name: "Derm AI",
    subtitle: "Skin condition classification system",
    description:
      "Classifies images as Healthy Skin, Acne or Dermatitis, with Grad-CAM heatmaps to explain results.",
    highlights: [
      "Built an image classification system using ResNet18 to identify Healthy Skin, Acne and Dermatitis, with Grad-CAM heatmaps for explainability.",
      "Designed a risk-assessment scoring module for treatment recommendations and deployed a real-time backend with Flask and FastAPI.",
    ],
    tech: ["Python", "PyTorch", "ResNet18", "Grad-CAM", "Flask", "FastAPI"],
    links: [],
  },
  {
    name: "Task Management Application",
    subtitle: "Full-stack task manager",
    description:
      "A full-stack task manager with priorities, status filters and Google sign-in.",
    highlights: [
      "Developed a full-stack task manager with create, update and delete operations, status filters, and High/Medium/Low priorities.",
      "Built an Express.js REST API, managed state with Redux Toolkit and Redux Persist, and implemented Firebase Google Authentication with protected routes.",
    ],
    tech: [
      "React.js",
      "Redux Toolkit",
      "Redux Persist",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Firebase Authentication",
    ],
    links: [],
  },
  {
    name: "SocialGram",
    subtitle: "Instagram-inspired mobile application",
    description:
      "An Instagram-inspired mobile app with a home feed, stories, post interactions and gesture-based animations.",
    highlights: [
      "Developed a mobile app with a home feed, stories, and Like, Comment, Share and Bookmark features, plus bottom tab navigation and gesture-based animations.",
    ],
    tech: [
      "React Native",
      "TypeScript",
      "Expo Router",
      "Reanimated",
      "Gesture Handler",
    ],
    links: [
      {
        label: "View code on GitHub",
        href: "https://github.com/ajayaiml2004-dot/socialgram",
      },
    ],
  },
];

export const skillGroups: { label: string; items: string[] }[] = [
  {
    label: "Generative AI",
    items: [
      "RAG Pipelines",
      "LLMs",
      "Gemini API",
      "Qwen3.5",
      "Embeddings",
      "Semantic Search",
      "Cosine Similarity",
      "Document Chunking",
      "Prompt Engineering",
      "Speech-to-Text",
    ],
  },
  {
    label: "Languages",
    items: ["Python", "JavaScript (ES6+)", "TypeScript"],
  },
  {
    label: "AI/ML & Libraries",
    items: [
      "NumPy",
      "PyTorch (ResNet18)",
      "Grad-CAM",
      "pypdf",
      "Streamlit",
      "Flask",
      "FastAPI",
    ],
  },
  {
    label: "Frontend & Mobile",
    items: [
      "React.js",
      "React Native",
      "Expo",
      "Redux Toolkit",
      "Context API",
      "React Router",
      "React Navigation",
    ],
  },
  {
    label: "Backend & Auth",
    items: ["Node.js", "Express.js", "REST APIs", "Firebase Authentication"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Ollama", "Android Studio"],
  },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech), Artificial Intelligence & Machine Learning",
  institution: "Manakula Vinayagar Institute of Technology (MVIT), Puducherry",
  detail: "CGPA: 7.75",
  period: "2022–2026",
};

export const certifications: { name: string; issuer: string; year?: string }[] = [
  {
    name: "Oracle Certified Foundations Associate: Agentic AI",
    issuer: "Oracle",
    year: "2026",
  },
  {
    name: "Claude Code 101, Claude Platform 101, Claude 101, AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
  },
  {
    name: "IBM Data Science",
    issuer: "IBM",
  },
  {
    name: "Python and Artificial Intelligence",
    issuer: "Certiport",
  },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];
