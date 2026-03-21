import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { GraduationCap, Calendar, MapPin, Award, ExternalLink } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      field: 'Computer Science and Engineering',
      institution: 'SRM Institute of Science and Technology',
      location: 'Chennai, India',
      duration: '2024 – 2028',
      status: 'Pursuing',
      highlights: [
        'Focused on Software Development and Data Science',
        'Relevant Coursework: Data Structures, Algorithms, Web Development',
        'Active in coding competitions and tech events'
      ]
    },
    {
      degree: 'Bachelor of Science (BS)',
      field: 'Data Science',
      institution: 'Indian Institute of Technology, Madras',
      location: 'Chennai, India',
      duration: 'Sep 2025 – Oct 2029',
      status: 'Pursuing',
      highlights: [
        'Prestigious IIT curriculum in Data Science',
        'Advanced coursework in Machine Learning and Statistics',
        'Research focus in AI and Data Analytics'
      ]
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      field: 'Computer Science',
      institution: 'Fairlands A Foundation School',
      location: 'Theni',
      duration: '2022 – 2024',
      status: 'Completed',
      highlights: [
        'Specialized in Computer Science and Mathematics',
        'Strong foundation in programming and logic'
      ]
    }
  ];

  const certifications = [
    {
      title: 'Full Stack Web Development',
      issuer: 'Multiple Platforms',
      year: '2025',
      skills: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
      link: 'https://drive.google.com/drive/folders/1wsS697trbYpm25r25858TX9lYW_u-fmV'
    },
    {
      title: 'Data Science Fundamentals',
      issuer: 'Online Certification',
      year: '2025',
      skills: ['Python', 'NumPy', 'Pandas', 'Data Visualization'],
      link: 'https://drive.google.com/drive/folders/1wspB_B1Vdg65H0ddZqHmiOfbYLHSqEYt'
    },
    {
      title: 'Job Simulation Project',
      issuer: 'Industry Experience',
      year: '2025',
      skills: ['Real-world Application', 'Problem Solving', 'Industry Standards'],
      link: 'https://drive.google.com/drive/folders/1FEoTYMcbEGWumTaU6ZPJe9vkksGEbUq0'
    }
  ];

  return (
    <section id="education" className="py-16 sm:py-20 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="mb-10 sm:mb-14">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">Academic</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Education & Certifications
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
            My academic background and the courses and certifications that have shaped my skill set.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 sm:mb-16">

          {/* Education */}
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold mb-5">
              <GraduationCap className="h-5 w-5 text-primary" />
              Formal Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <Card key={index} className="border-border/60 hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-md">
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <Badge
                        variant={edu.status === 'Pursuing' ? 'default' : 'secondary'}
                        className={edu.status === 'Pursuing' ? 'bg-primary/10 text-primary border-primary/20 font-medium' : ''}
                      >
                        {edu.status}
                      </Badge>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{edu.duration}</span>
                      </div>
                    </div>

                    <h4 className="font-bold mb-0.5">{edu.degree}</h4>
                    <p className="text-sm text-muted-foreground font-medium mb-1">{edu.field}</p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm text-muted-foreground mb-3">
                      <span>{edu.institution}</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {edu.location}
                      </span>
                    </div>

                    <ul className="space-y-1">
                      {edu.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <span className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold mb-5">
              <Award className="h-5 w-5 text-primary" />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <Card key={index} className="border-border/60 hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-md">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <h4 className="font-bold text-sm sm:text-base">{cert.title}</h4>
                        <p className="text-sm text-muted-foreground">{cert.issuer} · {cert.year}</p>
                      </div>
                      <Badge variant="outline" className="text-xs flex-shrink-0">{cert.year}</Badge>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {cert.skills.map((skill, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {cert.link && (
                      <Button variant="outline" size="sm" className="w-full text-xs" asChild>
                        <a href={cert.link} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                          View Certificate
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}

              {/* Philosophy note */}
              <div className="p-4 border border-border/60 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">Continuous Learning</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  I believe learning doesn't stop in the classroom. Currently expanding into cloud computing, DevOps, and advanced AI topics.
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  <Badge variant="outline" className="text-xs">Self-Motivated</Badge>
                  <Badge variant="outline" className="text-xs">Tech Enthusiast</Badge>
                  <Badge variant="outline" className="text-xs">Problem Solver</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { value: '2028', label: 'Expected Graduation' },
            { value: '3+', label: 'Certifications' },
            { value: 'CSE', label: 'Specialization' },
            { value: '4+', label: 'Years of Study' }
          ].map((stat, i) => (
            <div key={i} className="border border-border/60 rounded-xl p-4 text-center">
              <div className="text-xl sm:text-2xl font-bold text-primary">{stat.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
