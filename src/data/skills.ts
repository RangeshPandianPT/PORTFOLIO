export interface SkillCategory {
  id: string;
  code: string;
  label: string;
  description: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    code: "CAT_01",
    label: "Programming Languages",
    description: "Core languages for systems, AI research, and web engineering.",
    items: ["Python", "Java", "JavaScript", "TypeScript", "C", "C++"],
  },
  {
    id: "frontend",
    code: "CAT_02",
    label: "Frontend Development",
    description: "Interactive interfaces, motion systems, and responsive UI architecture.",
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion", "Vite"],
  },
  {
    id: "backend",
    code: "CAT_03",
    label: "Backend Development",
    description: "API design, server runtimes, and scalable application services.",
    items: ["Node.js", "Express.js", "Python", "REST APIs", "Supabase"],
  },
  {
    id: "ai",
    code: "CAT_04",
    label: "Artificial Intelligence",
    description: "Agentic workflows, LLM safety, retrieval systems, and runtime verification.",
    items: [
      "Agentic AI",
      "AI Security",
      "Large Language Models",
      "Knowledge Graph RAG",
      "Runtime Verification",
    ],
  },
  {
    id: "ml",
    code: "CAT_05",
    label: "Machine Learning",
    description: "Classical modeling, feature pipelines, and quantitative evaluation.",
    items: ["Scikit-learn", "Pandas", "NumPy", "Ensemble Learning", "Model Benchmarking"],
  },
  {
    id: "dl",
    code: "CAT_06",
    label: "Deep Learning",
    description: "Neural architectures, vision transformers, and medical AI training.",
    items: ["PyTorch", "TensorFlow", "Vision Transformers", "ConvNeXt V2", "MedNeXt", "DeiT", "ResNet-50"],
  },
  {
    id: "cv",
    code: "CAT_07",
    label: "Computer Vision",
    description: "Detection, segmentation, ultrasound signal imaging, and spatial analytics.",
    items: ["OpenCV", "Object Detection", "Medical Imaging", "A-mode to M-mode", "Traffic Density Estimation"],
  },
  {
    id: "databases",
    code: "CAT_08",
    label: "Databases",
    description: "Relational, document, and graph-oriented data persistence.",
    items: ["Supabase (PostgreSQL)", "MongoDB", "SQL", "Knowledge Graphs"],
  },
  {
    id: "tools",
    code: "CAT_09",
    label: "Development Tools",
    description: "Version control, cloud experimentation, and developer workflows.",
    items: ["Git", "GitHub", "VS Code", "Google Colab", "AWS Fundamentals"],
  },
  {
    id: "gpu",
    code: "CAT_10",
    label: "GPU Computing",
    description: "Parallel kernel acceleration and high-throughput vision pipelines.",
    items: ["CUDA", "GPU Accelerated Computing", "Parallel Processing", "Performance Benchmarking"],
  },
];
