# Rangesh Pandian P. T. — Developer & AI/ML Research Portfolio

An interactive, dual-theme (Light & Dark) digital workspace and personal portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion, presenting the work of **Rangesh Pandian P. T.** — Full Stack Developer and AI/ML Researcher at **SRM Institute of Science and Technology**.

---

## Core Features

### Interactive Workspace Chrome
- **Initialization Preloader:** Animated `0%`–`100%` boot gate with explicit audio opt-in before entering the workspace.
- **Frosted-Glass Title Bar:** Scroll-reactive header (`backdrop-filter: blur`) displaying personal identity, live local clock (`Chennai, IN`), active section indicator, and quick controls.
- **Tactile Pull-Chain Theme Switch:** Physics-driven beaded pull-chain in the top-right corner with pendulum sway and snap recoil to toggle between **Light Mode** (default) and **Dark Mode**.
- **Command Palette (`Ctrl+K` / `⌘K`):** Keyboard-navigable launcher for jumping to any section, opening the Resume/IEEE Paper/GitHub/LinkedIn, copying the contact email, or switching themes.
- **System Configuration Panel:** Slide-out settings drawer (bottom sheet on mobile) with:
  - Light/Dark mode and 6 selectable accent signals (Monochrome, Cyan, Emerald, Amber, Rose, Violet) persisted in `localStorage`.
  - Built-in **Web Audio API** ambient synthesizer paired with a live animated sine-wave canvas toggle (`SND_ON` / `SND_OFF`).
  - Performance tier selector (`High`, `Medium`, `Saver`) that dynamically scales atmospheric overlays, animations, and custom cursor rendering.
- **Custom Cursor & Scramble Text:** Precision dot-and-ring pointer follower on desktop and character-scramble hover effects on interactive labels.

### Portfolio Sections
- **`[01] Hero & Developer Stats HUD`:** Expressive condensed display typography, pointer-reactive blended portrait with spring physics, direct CTAs (`Explore My Work`, `Get In Touch`, `Resume`), verified statistics, and a scrolling technical ticker.
- **`[02] Beyond The Code (About)`:** Split-column editorial narrative covering CSE foundations, GPU computing honors, medical imaging research, agentic AI security, and open-source work.
- **`[03] Experience`:** Structured timeline featuring **IIT Madras Research Park / HTIC** (AI Research Intern), **B&N Technologies** (Freelance Full Stack Developer), and **EduSkills** (AWS Cloud Architecture Virtual Internship).
- **`[04] Research & Publications`:** Highlights the IEEE Xplore publication (*Automated Liver Fibrosis Staging Using a Transformer-based Weighted Soft Voting Ensemble*) and runtime verification research (*Verifiable Observability*).
- **`[05] Featured Projects`:** Showcases *AI Agent Security Firewall*, *Verifiable Observability*, *Automated Liver Fibrosis Staging*, and *Adaptive Knowledge Graph-Enhanced RAG* with visual `ARCHITECTURE_FLOW` pipelines, expandable details, and repository links.
- **`[06] Open Source Contribution`:** Documents upstream contributions to **JupyterLab** (`jupyter/notebook#8015`) and **PyTorch Ignite** (`pytorch/ignite#3846`).
- **`[07] Skills & Expertise`:** Interactive domain-filterable matrix across 10 technical categories.
- **`[08] Academics & Achievements`:** B.Tech CSE at SRMIST Kattankulathur, Honors in GPU Accelerated Computing, IEEE publication, and research milestones.
- **`[09] Contact`:** Validated transmission form powered by **EmailJS** with honest status reporting and automatic `mailto:` fallback, plus direct links to Email, LinkedIn, GitHub, and Resume.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS, Custom CSS Tokens (`color-mix`, dual-mode variables) |
| Motion & Physics | Framer Motion (`useSpring`, `useScroll`, `useTransform`, `AnimatePresence`) |
| Icons | Lucide React |
| Email Delivery | EmailJS (`@emailjs/browser`) |

---

## Project Structure

```text
src/
├── assets/                 # Portrait & visual assets
├── components/
│   ├── About/              # Editorial About section
│   ├── Achievements/       # Education & milestones
│   ├── Contact/            # Validated EmailJS contact form & links
│   ├── Experience/         # Research & engineering timeline
│   ├── Footer/             # Minimal footer with direct email & scroll-to-top
│   ├── Hero/               # Hero stage, pointer-reactive portrait & HUD
│   ├── Navigation/         # Floating directory dock & audio waveform toggle
│   ├── OpenSource/         # Upstream open-source contributions
│   ├── Projects/           # Featured projects with architecture pipelines
│   ├── Research/           # IEEE publication & LLM safety research
│   ├── Skills/             # Filterable technical stack matrix
│   ├── SystemPanel/        # Theme, audio engine & performance tier controls
│   ├── chrome/             # Preloader, ViewportFrame, PullChainSwitch, CommandPalette, CustomCursor
│   └── ui/                 # Reusable UI primitives
├── data/                   # Structured content modules (profile, projects, research, skills, etc.)
├── hooks/                  # System configuration context & WebAudio synthesizer
├── lib/                    # Utility helpers
└── pages/                  # Main page & 404 route
```

---

## Local Development

### Prerequisites
- Node.js 18+ and npm

### Installation & Run
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

### EmailJS Configuration (Optional)
Create a `.env` file in the project root based on `.env.example`:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```
When `.env` is configured, the contact form switches from `MAILTO_FALLBACK` to `EMAILJS_READY`.

---

## Contact

- **Email:** `rangeshpandian@gmail.com`
- **GitHub:** [github.com/RangeshPandianPT](https://github.com/RangeshPandianPT)
- **LinkedIn:** [linkedin.com/in/rangeshpandian-pt-428b04325](https://www.linkedin.com/in/rangeshpandian-pt-428b04325/)
