import { useState } from "react";
import { Github, ExternalLink, Target, Lightbulb } from "lucide-react";
import { Section, SectionHeading } from "@/components/portfolio/SectionHeading";
import { Reveal } from "@/components/portfolio/Reveal";
import { projectFilters, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { PointerGlow } from "@/components/portfolio/PointerGlow";

export function Projects() {
  const [filter, setFilter] = useState("All");
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <Section id="projects" className="bg-surface/30">
      <SectionHeading
        eyebrow="Projects"
        title={
          <>
            Proof of <span className="text-gradient">execution</span>
          </>
        }
        description="Each project starts from a real problem and ends in a working product. Filter by what you care about."
      />

      <Reveal className="mt-12">
        <div className="flex flex-wrap justify-center gap-2">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "rounded-xl border px-4 py-2 text-[13px] font-semibold transition-all active:scale-[0.97]",
                filter === f
                  ? "border-primary/50 bg-primary/12 text-primary"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6">
        {visible.map((project, i) => (
          <Reveal key={project.id} delay={i * 80} direction={i % 2 === 0 ? "left" : "right"}>
            <PointerGlow>
            <article className="glass-panel card-hover shine-sweep overflow-hidden rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold sm:text-3xl">{project.title}</h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-primary">
                    {project.subtitle}
                  </p>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {project.categories.map((c) => (
                    <li
                      key={c}
                      className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 text-[11px] text-muted-foreground"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid gap-5 lg:grid-cols-2">
                <div>
                  <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
                    <Target className="size-3.5" aria-hidden="true" /> Problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-widest text-primary">
                    <Lightbulb className="size-3.5" aria-hidden="true" /> Solution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                    {project.solution}
                  </p>
                </div>
              </div>

              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {project.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span
                      className="mt-1.5 size-1 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    {f}
                  </li>
                ))}
              </ul>


              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                <ul className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-foreground/80"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold transition-colors hover:border-primary/50 hover:text-primary active:scale-[0.97]"
                    >
                      <Github className="size-3.5" aria-hidden="true" /> Code
                    </a>
                  ) : null}
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-[0.97]"
                    >
                      <ExternalLink className="size-3.5" aria-hidden="true" /> Live demo
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
            </PointerGlow>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
