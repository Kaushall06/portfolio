import { Link } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import { Section } from "@/components/portfolio/SectionHeading";
import { Reveal } from "@/components/portfolio/Reveal";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/portfolio/AnimatedCounter";
import { personalInfo, skillCategories, projects } from "@/data/portfolio";

const skillCount = skillCategories.reduce((n, c) => n + c.skills.length, 0);

export function Resume() {
  return (
    <Section id="resume">
      <Reveal>
        <div className="glow-border relative overflow-hidden rounded-3xl bg-surface p-8 sm:p-12">
          <div className="halo pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">Resume</p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                The full story, on <span className="text-gradient">one page</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Education, technical skills, projects and hackathon experience — formatted for
                recruiters and ready to download.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href={personalInfo.resumeUrl} download="Kaushal_Bhalerao_Resume.pdf">
                    <Download aria-hidden="true" /> Download resume
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/resume">
                    <FileText aria-hidden="true" /> View online
                  </Link>
                </Button>
              </div>
            </div>

            <dl className="grid grid-cols-3 gap-3">
              {[
                { label: "Projects", value: projects.length, suffix: "+" },
                { label: "Skills", value: skillCount, suffix: "+" },
                { label: "Domains", value: 3, suffix: "" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="stat-card rounded-2xl border border-border bg-surface-2/70 p-4 text-center"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 text-lg font-semibold text-primary">
                    <AnimatedCounter value={stat.value} />{stat.suffix}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
