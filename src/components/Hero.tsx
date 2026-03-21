import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, MapPin, Phone, ChevronDown, Instagram, Code } from 'lucide-react';
import RangeshProfilePic from '/src/assets/rangesh-profile.jpeg';

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = ['Tech Enthusiast', 'Problem Solver'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-12 px-4 sm:px-6 lg:pt-24 lg:pb-16">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-6 lg:space-y-7 animate-fade-in-up order-2 lg:order-1">
            <div>
              <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">
                Building & Learning Every Day
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold mb-3 leading-tight">
                <span className="text-primary">RangeshPandian PT</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground font-medium mb-2">
                Aspiring Software Developer
              </p>
              <div className="h-7 mb-2">
                <p className="text-base sm:text-lg text-muted-foreground transition-all duration-500">
                  {roles[currentRole]}
                </p>
              </div>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
              Hey there! When I'm not coding, you'll find me experimenting with new frameworks or contributing to open-source projects.
              This portfolio showcases projects I've actually built and the journey behind each one.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <span>+91 8190901516</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="break-all">rangeshpandian@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Chennai, Tamil Nadu</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground transition-colors duration-200"
                onClick={() => scrollToSection('contact')}
              >
                Let's Chat
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-border hover:border-primary/50 hover:bg-primary/5 transition-colors duration-200"
                onClick={() => scrollToSection('projects')}
              >
                See My Work
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://github.com/RangeshPandianPT"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/rangeshpandian-pt-428b04325/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://leetcode.com/u/RANGESHPANDIAN/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="LeetCode"
              >
                <Code className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/_rangesh_07/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="mailto:rangeshpandian@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Content — Profile Image */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              <div className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border border-border/40 shadow-lg">
                <img
                  src={RangeshProfilePic}
                  alt="Rangesh Pandian PT"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-full shadow-md">
                Open to Work
              </div>
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16 lg:mt-20">
          <button
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            <span className="text-xs tracking-wider uppercase">Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
