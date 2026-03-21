import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'HTML', level: 95 },
        { name: 'CSS', level: 90 },
        { name: 'JavaScript', level: 88 },
        { name: 'React', level: 85 },
        { name: 'Tailwind CSS', level: 90 }
      ]
    },
    {
      title: 'Programming Languages',
      skills: [
        { name: 'C / C++', level: 95 },
        { name: 'Python', level: 85 },
        { name: 'Java', level: 75 }
      ]
    },
    {
      title: 'Backend & Database',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'SQL', level: 80 },
        { name: 'MongoDB', level: 75 },
        { name: 'Firebase', level: 80 }
      ]
    },
    {
      title: 'Tools & Frameworks',
      skills: [
        { name: 'GitHub', level: 88 },
        { name: 'Next.js', level: 80 },
        { name: 'Angular', level: 75 },
        { name: 'Tableau', level: 75 }
      ]
    }
  ];

  const additionalTech = [
    'Flutter', 'Express.js', 'REST APIs', 'Git',
    'Agile', 'Responsive Design', 'Data Visualization',
    'Machine Learning', 'Bootstrap'
  ];

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="mb-10 sm:mb-14">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">Skills</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Technologies & Tools
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
            A breakdown of the technologies I work with regularly and my proficiency in each.
          </p>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {skillCategories.map((category, categoryIndex) => (
            <Card
              key={categoryIndex}
              className="border-border/60 hover:border-primary/30 transition-colors duration-300 hover:shadow-sm"
            >
              <CardContent className="p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-primary uppercase tracking-wide mb-4">
                  {category.title}
                </h3>
                <div className="space-y-3.5">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-xs text-muted-foreground tabular-nums">{skill.level}%</span>
                      </div>
                      <div className="h-1 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-10 sm:mt-12">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">
            Also worked with
          </h3>
          <div className="flex flex-wrap gap-2">
            {additionalTech.map((tech, index) => (
              <Badge
                key={index}
                variant="outline"
                className="border-border/60 text-sm hover:border-primary/30 transition-colors duration-200"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-4 sm:gap-6 border border-border/60 rounded-xl p-5 sm:p-6 bg-muted/20">
          {[
            { value: '10+', label: 'Languages & Frameworks' },
            { value: '15+', label: 'Tools Used in Projects' },
            { value: '2+', label: 'Years Building Things' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;