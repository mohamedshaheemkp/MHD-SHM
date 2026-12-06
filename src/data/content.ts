/**
 * Single source of truth for portfolio copy, links, projects, and metadata.
 * Generated strictly from ./portfolio-content.md.
 * Missing links must remain `null` (never "#" or "").
 */

export interface CapabilityItem {
  area: string;
  focus: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  notes: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface MetricItem {
  label: string;
  value: string;
}

export interface EngineeringProject {
  id: string;
  title: string;
  category: string;
  period: string;
  kind: string;
  status: string;
  repoUrl: string | null;
  liveUrl: string | null;
  isNda: boolean;
  summary: string;
  details: string[];
  modelInfo: string | null;
  datasetInfo: string | null;
  metrics: MetricItem[] | null;
  metricsSourceNote: string | null;
  simulatedDemoNote: string | null;
  stack: string[] | null;
  visualPlaceholder: {
    label: string;
    aspectRatio: string;
    alt: string;
  } | null;
}

export interface DesignMention {
  id: string;
  title: string;
  category: string;
  period: string;
  context: string;
  status: string;
  summary: string;
  url: string | null;
  visualPlaceholder: {
    label: string;
    aspectRatio: string;
    alt: string;
  };
}

export interface AdditionalDesignItem {
  title: string;
  description: string;
}

export interface CertificateEntry {
  priority: number;
  title: string;
  issuerOrContext: string;
  date: string | null;
  isGrouped: boolean;
  courses: string[] | null;
  credentialUrl: string | null;
}

export interface PortfolioContent {
  identity: {
    name: string;
    handle: string;
    role: string;
    location: string;
    tagline: string;
    intro: string;
    voiceLine: string;
  };
  about: {
    bio: string;
  };
  capabilities: CapabilityItem[];
  stack: string[];
  experience: ExperienceItem[];
  education: EducationItem;
  links: {
    github: string;
    linkedin: string;
    resume: string;
    email: string | null;
    website: string | null;
  };
  engineeringProjects: EngineeringProject[];
  designSection: {
    mentions: DesignMention[];
    additionalWork: AdditionalDesignItem[];
  };
  certificates: CertificateEntry[];
}

export const portfolioContent: PortfolioContent = {
  identity: {
    name: "Mohamed Shaheem KP",
    handle: "MHD SHM KP",
    role: "AI Engineer & Developer / Graphic Designer",
    location: "Kerala, India. Available worldwide.",
    tagline:
      "I build at the intersection of AI, code, and visual design: turning ideas into systems, experiences, and things worth exploring.",
    intro:
      "I’m pursuing a dream of combining Design and AI development into a productive application.",
    voiceLine:
      "I build with curiosity, design with intent, and keep exploring until an idea becomes something real.",
  },
  about: {
    bio: "I build with code, design with intent, and explore the space between technology and creativity. My work moves between AI, software, graphic design, and visual experimentation. I like understanding how things work, breaking ideas apart, and rebuilding them into experiences that feel both purposeful and distinctive.",
  },
  capabilities: [
    {
      area: "AI / Machine Learning",
      focus: "Computer vision, ML systems, intelligent workflows",
    },
    {
      area: "Software / Automation",
      focus: "Python tools, workflows, file systems",
    },
    {
      area: "Frontend / Creative Development",
      focus: "React, responsive interfaces, interactive experiences",
    },
    {
      area: "Research / Experimentation",
      focus: "Data and intelligent systems",
    },
    {
      area: "Visual Design / Motion",
      focus: "Identity, graphics, cinematic visuals",
    },
  ],
  stack: [
    "Python (primary)",
    "React",
    "JavaScript",
    "Git/GitHub",
    "YOLOv9",
    "OpenCV",
    "Tkinter",
  ],
  experience: [
    {
      period: "Oct 2026 – Jan 2027 (ongoing)",
      role: "AI/ML Engineer Intern",
      organization: "Tann Mann Gaadi",
      notes: "3-month internship. Building Clothmate under NDA.",
    },
    {
      period: "Jun 26 – Jul 9, 2025",
      role: "Data Science Intern",
      organization: "PACE LAB, Kochi",
      notes: "Two-week internship",
    },
    {
      period: "2026 – Present",
      role: "AI Developer / Designer",
      organization: "Independent",
      notes: "AI, software, automation, frontend, graphic design, motion",
    },
    {
      period: "2024 – Present",
      role: "Graphic Designing",
      organization: "Independent",
      notes: "Visual identity, digital experiences, AI experimentation",
    },
  ],
  education: {
    degree: "B.Tech, Artificial Intelligence & Data Science",
    institution:
      "MEA Engineering College, Perinthalmanna (APJ Abdul Kalam Technological University)",
    period: "2022–2026",
  },
  links: {
    github: "https://github.com/mohamedshaheemkp",
    linkedin: "https://www.linkedin.com/in/mohamed-shaheem-91a895331",
    resume:
      "https://drive.google.com/file/d/1IMcCCQ8Ch6uWupQliFkJl0YXf-9XbNUi/view",
    email: null,
    website: null,
  },
  engineeringProjects: [
    {
      id: "agri-ai",
      title: "AgriAI",
      category: "AI / Computer Vision",
      period: "2025–2026",
      kind: "Personal project",
      status: "Completed",
      repoUrl: "https://github.com/mohamedshaheemkp/Agri-Ai",
      liveUrl: null,
      isNda: false,
      summary:
        "Computer vision for plant and crop analysis: live detection plus a decision-support dashboard (soil, weather, market, tasks modules) with a separate backend and frontend.",
      details: [
        "Pipeline: capture or provide plant imagery -> analyze -> identify conditions -> present in a monitoring interface.",
      ],
      modelInfo: "YOLOv9-C, 21 classes (8 pests, 12 diseases, 1 weed)",
      datasetInfo: "7,447 train / 1,886 val / 1,407 test images, 43 epochs",
      metrics: [
        { label: "mAP@0.5", value: "0.88" },
        { label: "Precision", value: "0.91" },
        { label: "Recall", value: "0.84" },
      ],
      metricsSourceNote: "Test-set metrics from the repository README.",
      simulatedDemoNote:
        "Simulated demo notice: confidence values shown in the dashboard’s Strawberry Leaf Spot demo come from a simulated run and are not field-validated.",
      stack: ["YOLOv9", "PyTorch", "FastAPI", "React", "Google Gemini"],
      visualPlaceholder: {
        label: "AgriAI — Detection & Monitoring Interface (Asset Pending)",
        aspectRatio: "16 / 10",
        alt: "Placeholder frame for AgriAI crop detection and monitoring dashboard screenshots",
      },
    },
    {
      id: "clothmate",
      title: "Clothmate",
      category: "Confidential (NDA)",
      period: "2026",
      kind: "Company project",
      status: "Under strict NDA",
      repoUrl: null,
      liveUrl: null,
      isNda: true,
      summary:
        "Applied AI tool developed during my internship at Tann Mann Gaadi. Details, screenshots, and code are confidential under NDA and available for discussion only where permitted.",
      details: [],
      modelInfo: null,
      datasetInfo: null,
      metrics: null,
      metricsSourceNote: null,
      simulatedDemoNote: null,
      stack: null,
      visualPlaceholder: null,
    },
    {
      id: "smart-folder-organiser",
      title: "Smart Folder Organiser",
      category: "Python / Automation",
      period: "2026",
      kind: "Personal project",
      status: "In progress",
      repoUrl: "https://github.com/mohamedshaheemkp/smart-folder-organizer",
      liveUrl: null,
      isNda: false,
      summary:
        "Desktop tool that organizes files in real time using filesystem event monitoring (no polling) and configurable routing rules.",
      details: [
        "Problem: downloads and working folders get cluttered, and manual sorting is repetitive.",
        "Features: duplicate handling, configurable mappings, logging, Tkinter UI for managing rules, recoverability-focused design.",
      ],
      modelInfo: null,
      datasetInfo: null,
      metrics: null,
      metricsSourceNote: null,
      simulatedDemoNote: null,
      stack: null,
      visualPlaceholder: {
        label: "Smart Folder Organiser — Desktop Rules UI (Asset Pending)",
        aspectRatio: "16 / 10",
        alt: "Placeholder frame for Smart Folder Organiser desktop application interface",
      },
    },
  ],
  designSection: {
    mentions: [
      {
        id: "revoro-mods",
        title: "Revoro Mods",
        category: "Brand Identity",
        period: "2025",
        context: "Revoro Mods UAE",
        status: "Stopped",
        summary:
          "Visual identity for an automotive modification brand: compact, bold wordmark, typography, and an energetic graphic language across digital media and automotive graphics.",
        url: null,
        visualPlaceholder: {
          label: "Revoro Mods — Brand Identity (Asset Pending)",
          aspectRatio: "4 / 3",
          alt: "Placeholder frame for Revoro Mods brand identity wordmark and presentation",
        },
      },
      {
        id: "royal-gryphon",
        title: "Royal Gryphon",
        category: "Motion / Visual Design",
        period: "2022",
        context: "YouTube channel branding",
        status: "Stopped",
        summary:
          "Character-driven identity combining fantasy imagery, dramatic lighting, strong silhouettes, and restrained atmospheric motion across stills and video.",
        url: null,
        visualPlaceholder: {
          label: "Royal Gryphon — Channel Identity & Motion (Asset Pending)",
          aspectRatio: "4 / 3",
          alt: "Placeholder frame for Royal Gryphon character-driven visual identity and motion",
        },
      },
    ],
    additionalWork: [
      {
        title: "Blue Flame",
        description: "Restaurant brand identity, plus logo-motion video.",
      },
      {
        title: "Masked Guy",
        description: "Poster design exploring unconventional trend-driven visuals.",
      },
      {
        title: "Motion Design",
        description: "Animation and motion experiments.",
      },
    ],
  },
  certificates: [
    {
      priority: 1,
      title: "One Million Prompters",
      issuerOrContext: "Dubai Future Foundation",
      date: null,
      isGrouped: false,
      courses: null,
      credentialUrl: null,
    },
    {
      priority: 2,
      title: "HP LIFE: AI for Business Professionals",
      issuerOrContext: "HP LIFE",
      date: "Jun 2026",
      isGrouped: false,
      courses: null,
      credentialUrl: null,
    },
    {
      priority: 3,
      title: "Anthropic (5 courses)",
      issuerOrContext: "Anthropic",
      date: null,
      isGrouped: true,
      courses: [
        "Claude 101",
        "Claude Code in Action",
        "AI Fluency Framework & Foundations",
        "AI Fluency Capabilities & Limitations",
        "Introduction to Agent Skills",
      ],
      credentialUrl: null,
    },
    {
      priority: 4,
      title: "AIDEN",
      issuerOrContext: "Power BI workshop",
      date: "Dec 2025",
      isGrouped: false,
      courses: null,
      credentialUrl: null,
    },
    {
      priority: 5,
      title: "Techmaghi",
      issuerOrContext: "AI with Python workshop",
      date: "Mar 2025",
      isGrouped: false,
      courses: null,
      credentialUrl: null,
    },
    {
      priority: 6,
      title: "Great Learning",
      issuerOrContext: "AI Fundamentals",
      date: "Jul 2024",
      isGrouped: false,
      courses: null,
      credentialUrl: null,
    },
  ],
};
