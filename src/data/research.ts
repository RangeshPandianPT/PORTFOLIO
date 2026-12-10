export interface ResearchPaper {
  id: string;
  index: string;
  status: string;
  venue: string;
  title: string;
  abstract: string;
  highlights: string[];
  technologies: string[];
  link?: string;
  linkLabel?: string;
}

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "liver-fibrosis-ieee",
    index: "PUB_01",
    status: "Published · IEEE Xplore",
    venue: "IEEE Publication",
    title:
      "Automated Liver Fibrosis Staging Using a Transformer-based Weighted Soft Voting Ensemble",
    abstract:
      "A multi-architecture deep learning ensemble combining convolutional and Vision Transformer backbones for automated METAVIR F0–F4 liver fibrosis staging from medical imaging, paired with explainable AI visualization.",
    highlights: [
      "Multi-backbone ensemble integrating ConvNeXt V2, MedNeXt, DeiT, and ResNet-50",
      "METAVIR F0–F4 multi-class fibrosis staging classification",
      "Transformer-based weighted soft voting ensemble methodology",
      "Explainable AI (XAI) saliency and clinical interpretability for medical imaging",
    ],
    technologies: [
      "PyTorch",
      "ConvNeXt V2",
      "MedNeXt",
      "DeiT",
      "ResNet-50",
      "Vision Transformers",
      "Explainable AI",
    ],
    link: "https://ieeexplore.ieee.org/document/11708973",
    linkLabel: "View IEEE Publication",
  },
  {
    id: "verifiable-observability",
    index: "RES_02",
    status: "Research · Agentic AI Safety",
    venue: "Runtime Verification & LLM Security",
    title:
      "Verifiable Observability: Runtime Verification of Reasoning Consistency and Constraint Compliance in Multi-Turn LLM Agents",
    abstract:
      "A runtime verification framework designed to continuously monitor multi-turn LLM agents, validating reasoning trace consistency, enforcing policy constraints, and detecting adversarial prompt injections in real time.",
    highlights: [
      "Continuous LLM agent monitoring across multi-turn reasoning trajectories",
      "Formal runtime verification of reasoning consistency and state transitions",
      "Deterministic constraint compliance checking before tool invocation",
      "Malicious prompt detection and structured agent behavior evaluation",
    ],
    technologies: [
      "Python",
      "LLMs",
      "Runtime Verification",
      "Agentic AI",
      "AI Security",
      "Observability",
    ],
  },
];
