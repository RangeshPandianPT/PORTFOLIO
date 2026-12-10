export interface AchievementItem {
  id: string;
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
}

export const EDUCATION = {
  degree: "B.Tech in Computer Science and Engineering",
  institution: "SRM Institute of Science and Technology, Kattankulathur",
  status: "3rd Year Undergraduate",
  specialization: "Honors in GPU Accelerated Computing",
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "honors-gpu",
    index: "01",
    category: "Academic Honors",
    title: "Honors in GPU Accelerated Computing",
    subtitle: "SRM Institute of Science and Technology",
    description:
      "Pursuing specialized academic honors in GPU Accelerated Computing alongside the core B.Tech Computer Science and Engineering curriculum.",
  },
  {
    id: "ieee-pub",
    index: "02",
    category: "Research Publication",
    title: "IEEE Xplore Published Researcher",
    subtitle: "Document ID: 11708973",
    description:
      "Co-authored and published peer-reviewed research on Automated Liver Fibrosis Staging using a Transformer-based Weighted Soft Voting Ensemble.",
  },
  {
    id: "htic-research",
    index: "03",
    category: "Research Experience",
    title: "AI Research Intern at HTIC / IIT Madras Research Park",
    subtitle: "Medical Imaging & Ultrasound AI",
    description:
      "Selected to work on applied ultrasound signal processing, A-mode to M-mode image representation, and deep learning artery detection workflows.",
  },
  {
    id: "opensource-engineering",
    index: "04",
    category: "Engineering & Open Source",
    title: "Full Stack & AI Systems Builder",
    subtitle: "GitHub · Industry Freelance",
    description:
      "Delivered production ERP software for B&N Technologies and built open-source AI security, verifiable observability, and CUDA vision systems.",
  },
];
