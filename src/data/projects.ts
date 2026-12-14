export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  pipeline: string[];
  architectureHighlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "ai-agent-security-firewall",
    index: "01",
    title: "AI Agent Security Firewall",
    category: "Agentic AI · Security",
    shortDescription:
      "An intelligent security layer between AI agents and external tools, designed to detect malicious instructions, validate actions, prevent unauthorized execution, and maintain audit trails.",
    detailedDescription:
      "Intercepts tool-call payloads and agent reasoning steps at runtime to block prompt injection, privilege escalation, and unsafe external side effects before execution.",
    pipeline: ["Agent Prompt", "Firewall Gate", "Policy Check", "Audit Log", "Tool Exec"],
    architectureHighlights: [
      "Policy-driven action validation gate between LLM planners and tool executors",
      "Prompt-injection and malicious instruction detection pipeline",
      "Immutable structured audit trail for every intercepted agent action",
    ],
    technologies: ["Python", "LLMs", "AI Security", "Agentic AI"],
    githubUrl: "https://github.com/RangeshPandianPT/AgentFirewall",
  },
  {
    id: "verifiable-observability",
    index: "02",
    title: "Verifiable Observability",
    category: "AI Safety · Verification",
    shortDescription:
      "A runtime verification framework for evaluating reasoning consistency and constraint compliance in multi-turn LLM agents.",
    detailedDescription:
      "Tracks multi-turn agent state, checks invariant constraints across reasoning chains, and flags drift or policy violations during live execution.",
    pipeline: ["Multi-Turn Trace", "State Monitor", "Invariant Check", "Constraint Pass"],
    architectureHighlights: [
      "Multi-turn reasoning consistency evaluator with constraint assertions",
      "Real-time telemetry for agent tool calls and intermediate thoughts",
      "Automated benchmark suite for adversarial and edge-case agent behavior",
    ],
    technologies: ["Python", "LLMs", "Runtime Verification", "AI Safety"],
    githubUrl: "https://github.com/RangeshPandianPT/Verifiable-Observability-agentic-ai",
  },
  {
    id: "automated-liver-fibrosis-staging",
    index: "03",
    title: "Automated Liver Fibrosis Staging",
    category: "Medical Imaging · Deep Learning",
    shortDescription:
      "A transformer-based weighted soft voting ensemble for automated liver fibrosis staging using medical imaging.",
    detailedDescription:
      "Combines ConvNeXt V2, MedNeXt, DeiT, and ResNet-50 in a weighted soft-voting ensemble to classify METAVIR F0–F4 fibrosis stages with explainable visual attributions.",
    pipeline: ["Medical Scan", "4-Backbone Ensemble", "Soft Voting", "METAVIR F0–F4"],
    architectureHighlights: [
      "Hybrid CNN + Vision Transformer ensemble (ConvNeXt V2, MedNeXt, DeiT, ResNet-50)",
      "METAVIR F0–F4 clinical staging classification pipeline",
      "Published in IEEE Xplore with explainable AI interpretability",
    ],
    technologies: ["PyTorch", "ConvNeXt", "MedNeXt", "DeiT", "ResNet"],
    githubUrl: "https://github.com/RangeshPandianPT/Liver-fibrosis-staging",
    liveUrl: "https://ieeexplore.ieee.org/document/11708973",
  },
  {
    id: "adaptive-kg-rag",
    index: "04",
    title: "Adaptive Knowledge Graph-Enhanced RAG",
    category: "Knowledge Graphs · LLMs",
    shortDescription:
      "A knowledge graph-enhanced retrieval-augmented generation system for more reliable AI question answering.",
    detailedDescription:
      "Fuses structured entity-relation graph traversal with dense vector retrieval to reduce hallucinations and improve multi-hop reasoning accuracy.",
    pipeline: ["Query Router", "KG + Vector Retrieval", "Context Fusion", "Grounded Answer"],
    architectureHighlights: [
      "Hybrid graph + vector retrieval for multi-hop context assembly",
      "Adaptive query routing based on entity density and question complexity",
      "Grounded answer synthesis with traceable source context",
    ],
    technologies: ["Python", "RAG", "Knowledge Graphs", "LLMs"],
    githubUrl: "https://github.com/RangeshPandianPT",
  },
];
