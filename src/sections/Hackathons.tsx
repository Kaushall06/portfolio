import { Users, ExternalLink } from "lucide-react";
import { Section, SectionHeading } from "@/components/portfolio/SectionHeading";
import { Reveal } from "@/components/portfolio/Reveal";
import { Flow } from "@/components/portfolio/Flow";
import { hackathonProcess, hackathons } from "@/data/portfolio";

export function Hackathons() {
  return (
    <Section id="hackathons">
      <SectionHeading
        eyebrow="Hackathons"
        title={
          <>
            Proof of <span className="text-gradient">problem solving</span>
          </>
        }
        description="Short deadlines, real constraints, working prototypes. This is how ideas get pressure-tested."
      />

        <Reveal className="mt-12" direction="scale">
        <div className="glass-panel rounded-2xl p-6">
          <p className="font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
            How I work in a hackathon
          </p>
          <div className="mt-4">
            <Flow steps={hackathonProcess} />
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {hackathons.map((h, i) => (
          <Reveal key={h.id} delay={i * 80} direction={i % 2 === 0 ? "left" : "right"}>
            <article className="card-hover flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold leading-snug">{h.event}</h3>
                {h.placeholder ? (
                  <span className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Details pending
                  </span>
                ) : null}
              </div>

              <dl className="mt-5 grid gap-4">
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
                    Problem
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {h.problem}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-widest text-primary">
                    Solution
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-foreground/85">
                    {h.solution}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
                    My role
                  </dt>
                  <dd className="mt-1.5 text-sm text-muted-foreground">{h.role}</dd>
                </div>
                {h.result ? (
                  <div>
                    <dt className="font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
                      Result
                    </dt>
                    <dd className="mt-1.5 text-sm text-muted-foreground">{h.result}</dd>
                  </div>
                ) : null}
              </dl>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {h.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-foreground/80"
                  >
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Users className="size-3.5" aria-hidden="true" /> {h.team}
                </span>
                <div className="flex gap-2">
                  {h.projectId ? (
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-xs font-semibold transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      View project
                    </a>
                  ) : null}
                  {h.link ? (
                    <a
                      href={h.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-xs font-semibold transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <ExternalLink className="size-3.5" aria-hidden="true" /> Event
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
