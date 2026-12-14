export const PROFILE = {
  name: "Rangesh Pandian P.T.",
  shortName: "Rangesh",
  handle: "RANGESH.DEV",
  year: "2026",
  title: "Full Stack Developer | AI/ML Researcher",
  headlineTop: "Building Intelligent Systems.",
  headlineBottom: "Designing Digital Experiences.",
  heroIntro:
    "I'm Rangesh Pandian, a Full Stack Developer and AI/ML Researcher exploring the intersection of intelligent systems, computer vision, and modern web technologies.",
  aboutIntro:
    "I am a Computer Science and Engineering student at SRM Institute of Science and Technology, passionate about building intelligent applications, developing modern web experiences, and exploring practical applications of Artificial Intelligence and Machine Learning.",
  heroTags: ["AI / ML", "FULL STACK", "COMPUTER VISION", "AGENTIC AI"],
  email: import.meta.env.VITE_CONTACT_EMAIL || "rangeshpandian@gmail.com",
  location: "Chennai, IN",
  github: "https://github.com/RangeshPandianPT",
  linkedin: "https://www.linkedin.com/in/rangeshpandian-pt-428b04325/",
  resumeUrl: "https://drive.google.com/file/d/1wwKNrkzIQVHuwGnQWikw6KmW75lSz-IX/view?usp=sharing",
  legacyPortfolio: "https://rangesh-portfolio.netlify.app/",
  interests: [
    "Artificial Intelligence and Machine Learning",
    "Full Stack Web Development",
    "Deep Learning and Computer Vision",
    "Medical Imaging and Healthcare AI",
    "Agentic AI and AI Security",
    "GPU Accelerated Computing",
  ],

stats: {
  academicLevel: "3rd Year B.Tech Computer Science and Engineering",
  institution: "SRM Institute of Science and Technology",
  researchDomain: "Artificial Intelligence and Machine Learning",
  developmentFocus: "AI/ML Engineering, Full-Stack Development, and Software Engineering",
  currentRole: "AI Research Intern at IIT Madras Research Park (HTIC)",
  researchInterest: "Computer Vision, Deep Learning, Agentic AI, and LLM Systems",
},

};

export interface NavItem {
  index: string;
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { index: "01", id: "home", label: "Home" },
  { index: "02", id: "about", label: "About" },
  { index: "03", id: "experience", label: "Experience" },
  { index: "04", id: "research", label: "Research" },
  { index: "05", id: "projects", label: "Projects" },
  { index: "06", id: "opensource", label: "Open Source" },
  { index: "07", id: "skills", label: "Skills" },
  { index: "08", id: "achievements", label: "Achievements" },
  { index: "09", id: "contact", label: "Contact" },
];
