import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, Github } from 'lucide-react';

const ProjectCaseStudies = () => {
  const caseStudies = [
    {
      title: 'Explainable Multi-Agent Ensemble for Liver Fibrosis Staging',
      problem: 'Manual histopathological staging of liver fibrosis is time-consuming, subjective, and prone to inter-observer disagreement — making early diagnosis inconsistent.',
      solution: 'Built a multi-agent ensemble using Vision Transformers (ViT-B-16) and Deep CNNs (ResNet50, EfficientNet-V2) with CLAHE preprocessing and Grad-CAM XAI to automate staging with interpretable visual evidence.',
      impact: [
        { metric: '99.05% accuracy', description: 'on histopathological image classification' },
        { metric: "Cohen's Kappa 0.975", description: 'significantly reducing inter-observer disagreement' }
      ],
      technologies: ['Python', 'Vision Transformers', 'ResNet50', 'EfficientNet-V2', 'XAI', 'Grad-CAM', 'Deep Learning'],
      githubUrl: 'https://github.com/RangeshPandianPT/Liver-fibrosis-staging.git',
      liveUrl: ''
    },
    {
      title: 'Operating Systems Virtual Laboratory (OS VLab)',
      problem: 'OS concepts like scheduling, memory allocation, and deadlock detection are difficult to understand without hands-on simulation — most learning is purely theoretical.',
      solution: 'Architected an interactive simulation framework that visualizes process scheduling, memory allocation strategies, disk I/O, concurrency control, and deadlock detection in real time.',
      impact: [
        { metric: 'Interactive', description: 'visualization of 5+ core OS mechanisms' },
        { metric: 'Simulation-driven', description: 'analysis of system performance and synchronization' }
      ],
      technologies: ['System Simulation', 'Process Scheduling', 'Memory Management', 'Concurrency', 'OS Concepts'],
      githubUrl: 'https://github.com/RangeshPandianPT/OS_Vlab.git',
      liveUrl: 'https://os-vlab.netlify.app/'
    },
    {
      title: 'MediVerify — AI Medicine Authentication Platform',
      problem: 'Counterfeit pharmaceuticals are a global health risk, yet most verification methods are manual, slow, and not accessible at the point of sale.',
      solution: 'Designed and deployed an AI-powered web app using computer vision-based image analysis and lightweight inference pipelines to authenticate medicines in real time.',
      impact: [
        { metric: 'Real-time', description: 'counterfeit detection using computer vision inference' },
        { metric: 'Production-grade', description: 'deployment with privacy-aware verification workflows' }
      ],
      technologies: ['Python', 'Computer Vision', 'AI/ML', 'Web Development', 'Counterfeit Detection'],
      githubUrl: 'https://github.com/RangeshPandianPT/MediVerify.git',
      liveUrl: ''
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="mb-10 sm:mb-14">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">Deep Dive</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Project Breakdown</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
            A closer look at key projects — the problem, the approach, and the outcome.
          </p>
        </div>

        <div className="space-y-6">
          {caseStudies.map((study, index) => (
            <Card key={index} className="border-border/60 hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-md">
              <CardContent className="p-6 sm:p-8 space-y-7">

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold">{study.title}</h3>

                {/* Problem & Solution */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Problem</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{study.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Solution</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{study.solution}</p>
                  </div>
                </div>

                {/* Impact */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Results</h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {study.impact.map((item, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 border border-border/60 rounded-lg bg-background">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-sm">{item.metric}</div>
                          <div className="text-xs text-muted-foreground mt-0.5">{item.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Technologies</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {study.technologies.map((tech, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">{tech}</Badge>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3 pt-1">
                  {study.githubUrl && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={study.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-3.5 w-3.5 mr-1.5" />
                        Source Code
                      </a>
                    </Button>
                  )}
                  {study.liveUrl && (
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                      <a href={study.liveUrl} target="_blank" rel="noopener noreferrer">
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

      </div>
    </section>
  );
};

export default ProjectCaseStudies;
