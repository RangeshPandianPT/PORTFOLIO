import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useSystemConfig } from "@/hooks/useSystemConfig";
import { ScrambleText } from "@/components/chrome/ScrambleText";

export const FooterSection: React.FC = () => {
  const { scrollToSection } = useSystemConfig();

  return (
    <footer className="relative z-10 border-t border-outline bg-void/90 py-10 lg:pb-24">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-10 lg:px-14">
        <div className="space-y-1.5 font-mono text-micro uppercase tracking-[0.22em]">
          <p className="text-accent">
            © {PROFILE.year} {PROFILE.name}
          </p>
          <p className="text-dim">
            {PROFILE.title} · {PROFILE.location}
          </p>
          <a
            href={`mailto:${PROFILE.email}`}
            data-cursor="hover"
            className="inline-flex items-center gap-2 pt-1 text-muted transition-colors hover:text-accent"
          >
            <Mail className="h-3 w-3" />
            <ScrambleText text={PROFILE.email} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection("home")}
          data-cursor="hover"
          className="inline-flex items-center gap-2 rounded border border-outline-2 bg-charcoal/80 px-4 py-2 font-mono text-micro uppercase tracking-[0.22em] text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
};
