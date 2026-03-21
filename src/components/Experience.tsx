import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, TrendingUp, Code, Brain } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: 'EduSkills Foundation',
      position: 'Google AI-ML Intern',
      duration: 'Jan 2026 – Present',
      location: 'Remote',
      type: 'Internship',
      description: 'Developing and evaluating Machine Learning models using Python. Applying data preprocessing and supervised learning techniques as part of the Google AI-ML Virtual Internship program.',
      technologies: ['Python', 'Machine Learning', 'Data Preprocessing', 'Supervised Learning', 'Google AI'],
      icon: Brain
    },
    {
      company: 'EduSkills Foundation',
      position: 'AWS Cloud Virtual Intern',
      duration: 'Oct 2025 – Dec 2025',
      location: 'Remote',
      type: 'Internship',
      description: 'Gained hands-on experience with AWS services including EC2, S3, and IAM. Focused on cloud fundamentals, infrastructure management, and security basics.',
      technologies: ['AWS', 'EC2', 'S3', 'IAM', 'Cloud Security'],
      icon: TrendingUp
    },
    {
      company: 'Coding Ninjas 10x SRM',
      position: 'Technical Team Member',
      duration: 'Oct 2025 – Present',
      location: 'SRM University, Chennai',
      type: 'Team Member',
      description: 'Web Developer on the technical team — building and maintaining the club website, implementing event sign-ups, and creating interactive features for members.',
      technologies: ['Web Development', 'Full-Stack', 'Team Collaboration'],
      icon: Code
    },
    {
      company: 'Edunet Foundation',
      position: 'Green Skills using AI Technologies',
      duration: 'Jul 2025 – Aug 2025',
      location: 'Bengaluru, India',
      type: 'Internship',
      description: 'Worked on sustainable AI solutions with a focus on environmentally conscious technology development. Built AI pipelines aligned with green computing principles.',
      technologies: ['Artificial Intelligence', 'Machine Learning', 'Green Technology'],
      icon: Brain
    }
  ];

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="mb-10 sm:mb-14">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">Career</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Professional Experience
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
            A timeline of internships and roles where I've contributed to real projects.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line — only on lg+ */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8 lg:space-y-12">
            {experiences.map((exp, index) => {
              const IconComponent = exp.icon;
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative flex flex-col lg:flex-row lg:gap-10 ${isLeft ? '' : 'lg:flex-row-reverse'}`}
                >
                  {/* Timeline Dot — desktop only */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 z-10 w-10 h-10 bg-background border-2 border-primary/40 rounded-full items-center justify-center">
                    <IconComponent className="w-4 h-4 text-primary" />
                  </div>

                  {/* Card */}
                  <div className={`w-full lg:w-5/12 ${isLeft ? 'lg:ml-auto lg:pr-12' : 'lg:mr-auto lg:pl-12'}`}>
                    <Card className="border-border/60 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-md">
                      <CardContent className="p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <Badge variant="secondary" className="text-xs">
                            {exp.type}
                          </Badge>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{exp.duration}</span>
                          </div>
                        </div>

                        <h3 className="text-base sm:text-lg font-bold mb-1">{exp.position}</h3>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground mb-3">
                          <span className="font-medium text-primary">{exp.company}</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {exp.location}
                          </span>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {exp.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {exp.technologies.map((tech, i) => (
                            <Badge key={i} variant="outline" className="text-xs border-border/60">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden lg:block w-5/12" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Status Footer */}
        <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 sm:p-6 border border-border/60 rounded-xl bg-muted/30">
          <div className="flex-1">
            <h3 className="font-semibold mb-1">Currently open to new opportunities</h3>
            <p className="text-sm text-muted-foreground">Looking for internships and full-time roles in software engineering, data science, or AI/ML.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="border-primary/30 text-primary">Available</Badge>
            <Badge variant="outline">Remote Friendly</Badge>
            <Badge variant="outline">Ready to Start</Badge>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
