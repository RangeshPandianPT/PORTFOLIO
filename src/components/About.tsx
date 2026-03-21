import { Card, CardContent } from '@/components/ui/card';
import { Code, Users, Brain } from 'lucide-react';
import professionalWorkImage from '@/assets/professional-work.jpg';

const About = () => {
  const strengths = [
    {
      icon: Code,
      title: 'Soft Skills',
      description: 'Problem solving and clear communication across technical and non-technical audiences.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Comfortable working in agile teams — from standups to code reviews.'
    },
    {
      icon: Brain,
      title: 'Growth Mindset',
      description: 'Always learning, experimenting, and pushing beyond the comfort zone.'
    }
  ];

  const languages = [
    { name: 'English', level: 4 },
    { name: 'Tamil', level: 5 },
    { name: 'Japanese', level: 3 }
  ];

  const levelLabel = (level: number) => {
    if (level === 5) return 'Native';
    if (level === 4) return 'Fluent';
    if (level === 3) return 'Intermediate';
    return 'Basic';
  };

  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="mb-10 sm:mb-14">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">About Me</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            My Background & Journey
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
            A quick look at who I am, what I care about, and the skills I bring to the table.
          </p>
        </div>

        {/* Main Two-Col */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start mb-14">

          {/* Story */}
          <div className="space-y-5">
            <h3 className="text-xl font-bold">Full Stack Developer & Data Science Student</h3>
            <p className="text-base text-muted-foreground leading-relaxed">
              I'm a second-year B.Tech student in Computer Science at SRM Institute of Science and Technology,
              also pursuing a BS in Data Science from IIT Madras. I build real projects — not just coursework —
              and I've completed internships in AI/ML and cloud computing.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              I enjoy the full stack: from designing clean UIs to training ML models and deploying them.
              When something interests me, I build something with it — that's how most of my projects started.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                { label: 'Projects Built', value: '15+' },
                { label: 'Internships', value: '4' },
                { label: 'Languages Known', value: '3' },
                { label: 'Degrees Pursuing', value: '2' }
              ].map((stat) => (
                <div key={stat.label} className="border border-border/60 rounded-xl p-4">
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="rounded-xl overflow-hidden border border-border/40 shadow-sm">
            <img
              src={professionalWorkImage}
              alt="Developer working"
              className="w-full h-56 sm:h-64 lg:h-72 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Bottom Two-Col: Strengths + Languages */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Core Strengths */}
          <div>
            <h3 className="text-lg font-bold mb-5">Core Strengths</h3>
            <div className="space-y-4">
              {strengths.map((strength, index) => (
                <Card key={index} className="border-border/50 hover:border-primary/30 transition-colors duration-300">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary mt-0.5">
                        <strength.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{strength.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{strength.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Languages + Focus */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold mb-5">Languages</h3>
              <div className="space-y-5">
                {languages.map((language, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{language.name}</span>
                      <span className="text-muted-foreground">{levelLabel(language.level)}</span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-700"
                        style={{ width: `${(language.level / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">What I Focus On</h3>
              <ul className="space-y-2">
                {[
                  'Frontend development with React & modern tooling',
                  'Backend APIs and scalable architecture',
                  'Machine learning model development & deployment',
                  'Building responsive, accessible interfaces',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
