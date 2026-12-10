import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Github, ExternalLink } from 'lucide-react';
import workspaceImage from '@/assets/workspace-setup.jpg';

const Projects = () => {
  const projects = [
    {
      title: 'Explainable Multi-Agent Ensemble for Liver Fibrosis Staging',
      description: 'Diagnostic framework using Vision Transformers (ViT-B-16) and Deep CNNs (ResNet50, EfficientNet-V2) to automate liver fibrosis staging. Used CLAHE preprocessing, achieved 91.3% accuracy and Cohen\'s Kappa of 0.975. Grad-CAM XAI provides visual evidence for model decisions.',
      technologies: ['Python', 'Vision Transformers', 'ResNet50', 'EfficientNet-V2', 'XAI', 'Grad-CAM', 'Deep Learning'],
      githubUrl: 'https://github.com/RangeshPandianPT/Liver-fibrosis-staging.git',
      type: 'Medical AI',
      duration: 'Jan 2026 – Present',
      featured: true
    },
    {
      title: 'Operating Systems Virtual Laboratory (OS VLab)',
      description: 'Interactive OS simulation framework that models and visualizes low-level mechanisms: process scheduling, memory allocation, disk I/O, concurrency control, and deadlock detection. Simulation-driven analysis of system performance.',
      technologies: ['System Simulation', 'Process Scheduling', 'Memory Management', 'Concurrency', 'OS Concepts'],
      githubUrl: 'https://github.com/RangeshPandianPT/OS_Vlab.git',
      liveUrl: 'https://os-vlab.netlify.app/',
      type: 'Systems',
      duration: 'Nov – Dec 2025',
      featured: true
    },
    {
      title: 'MediVerify — AI Medicine Authentication Platform',
      description: 'AI-powered web application for pharmaceutical authentication using computer vision and lightweight inference pipelines. Implements counterfeit detection heuristics and real-time decision support in a production-grade environment.',
      technologies: ['Python', 'Computer Vision', 'AI/ML', 'Web Development', 'Counterfeit Detection'],
      githubUrl: 'https://github.com/RangeshPandianPT/MediVerify.git',
      liveUrl: 'https://6948f640051fe687b49d8ba2--medi-verify.netlify.app/',
      type: 'AI / Healthcare',
      duration: 'Oct – Nov 2025',
      featured: true
    },
    {
      title: 'EcoLife',
      description: 'Smart sustainability platform helping users make eco-friendly food choices. Combines AI-powered meal planning, grocery management, and product transparency to reduce food waste and environmental impact.',
      technologies: ['React', 'Python', 'AI', 'Data Analysis', 'Sustainability Tech'],
      githubUrl: 'https://github.com/RangeshPandianPT/Eco_Life.git',
      type: 'AI / Sustainability',
      featured: false
    },
    {
      title: 'HarvAI',
      description: 'Agricultural AI assistant for small-scale farmers — smart irrigation scheduling, pest prediction, and crop yield forecasting using machine learning and real-time data. Supports local language input.',
      technologies: ['AI', 'Machine Learning', 'Python', 'IoT', 'Real-time Data'],
      githubUrl: 'https://github.com/RangeshPandianPT/HarvAI.git',
      type: 'AI / Agriculture',
      featured: false
    },
    {
      title: 'Data Science Projects',
      description: 'Collection of data science projects covering machine learning algorithms, statistical modeling, exploratory data analysis, and predictive modeling across diverse domains.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
      githubUrl: 'https://github.com/RangeshPandianPT/DATA-SCIENCE-PROJECT.git',
      type: 'Data Science',
      featured: false
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-muted/20" id="projects">
      <div className="container mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="mb-10 sm:mb-14">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">Portfolio</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
            Projects I've built — from AI diagnostics to web platforms. Each one started as a problem worth solving.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="border-border/60 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                  <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                    {project.type}
                  </Badge>
                  {project.duration && (
                    <span className="text-xs text-muted-foreground">{project.duration}</span>
                  )}
                </div>
                <CardTitle className="text-base sm:text-lg leading-snug">{project.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">{project.description}</CardDescription>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col justify-between gap-4">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-2 flex-wrap">
                  {project.githubUrl && project.githubUrl !== '#' && (
                    <Button variant="outline" size="sm" className="flex-1 min-w-[100px]" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-3.5 w-3.5 mr-1.5" />
                        Code
                      </a>
                    </Button>
                  )}
                  {project.liveUrl && project.liveUrl !== '#' && (
                    <Button size="sm" className="flex-1 min-w-[100px] bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Workspace Image */}
        <div className="mt-12 sm:mt-16 rounded-xl overflow-hidden border border-border/40 shadow-sm max-w-4xl mx-auto">
          <div className="relative">
            <img
              src={workspaceImage}
              alt="Developer workspace"
              className="w-full h-48 sm:h-56 md:h-64 object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
              <div className="bg-background/80 backdrop-blur-sm p-4 rounded-lg border border-white/10 max-w-lg">
                <h3 className="font-semibold text-sm sm:text-base mb-1">Professional Development Environment</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Modern tools, clean code, and a focus on shipping things that work.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-8 sm:mt-10 text-center">
          <p className="text-muted-foreground text-sm mb-4">Want to see more?</p>
          <Button variant="outline" asChild>
            <a href="https://github.com/RangeshPandianPT" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4 mr-2" />
              View All on GitHub
            </a>
          </Button>
        </div>

      </div>
    </section>
  );
};

export default Projects;
