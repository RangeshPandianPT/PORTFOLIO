export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "htic-iitm",
    index: "01",
    role: "AI Research Intern",
    organization: "IIT Madras Research Park / HTIC",
    type: "Research Internship",
    period: "Active / Research",
    summary:
      "Conducting applied deep learning and medical imaging research focused on automated ultrasound signal interpretation and vascular detection.",
    highlights: [
      "Ultrasound signal processing and A-mode to M-mode image representation pipelines",
      "AI-based artery detection across clinical ultrasound sequences",
      "Object detection model experimentation, training, and evaluation",
      "End-to-end deep learning workflows for medical imaging diagnostics",
    ],
    technologies: [
      "PyTorch",
      "Computer Vision",
      "Object Detection",
      "Signal Processing",
      "Medical Imaging",
      "Python",
    ],
  },
  {
    id: "bn-tech",
    index: "02",
    role: "Freelance Full Stack Developer",
    organization: "B&N Technologies",
    type: "Freelance Engineering",
    period: "Industry Project",
    summary:
      "Architected and delivered a production-grade MERN + Supabase Enterprise Resource Planning platform with integrated AI-agent automation.",
    highlights: [
      "MERN-based ERP application architecture and full-stack implementation",
      "Supabase integration for structured data persistence and real-time sync",
      "REST API development for client and project management modules",
      "Payment tracking, inventory control, and employee operations workflows",
      "AI-agent automation integration for operational task assistance",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Supabase",
      "REST APIs",
      "Agentic AI",
    ],
  },
  {
    id: "future-interns",
    index: "03",
    role: "Full Stack Developer Intern",
    organization: "Future Interns",
    type: "Engineering Internship",
    period: "Internship",
    summary:
      "Built responsive web applications spanning modern frontend interfaces and scalable backend service endpoints.",
    highlights: [
      "Full-stack application development with modular component architecture",
      "Frontend UI implementation and state management",
      "Backend API routing, validation, and database integration",
    ],
    technologies: ["React.js", "JavaScript", "Node.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "eduskills-aws",
    index: "04",
    role: "AWS Cloud Architecture Virtual Internship",
    organization: "EduSkills",
    type: "Cloud Architecture",
    period: "Virtual Internship",
    summary:
      "Completed structured training and architectural labs covering core AWS cloud infrastructure, networking, and scalable deployment patterns.",
    highlights: [
      "Cloud architecture fundamentals and fault-tolerant system design",
      "Core AWS compute, storage, and IAM infrastructure concepts",
      "Security best practices and cloud-native service orchestration",
    ],
    technologies: ["AWS", "Cloud Architecture", "IAM", "Infrastructure", "Networking"],
  },
];
