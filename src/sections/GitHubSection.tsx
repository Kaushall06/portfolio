import { Github, ExternalLink } from "lucide-react";
import { Section, SectionHeading } from "@/components/portfolio/SectionHeading";
import { Reveal } from "@/components/portfolio/Reveal";
import { github } from "@/data/portfolio";

export function GitHubSection() {
  return (
    <Section id="github" className="bg-surface/30">
      <SectionHeading
        eyebrow="GitHub"
        title={
          <>
            Proof of <span className="text-gradient">consistency</span>
          </>
        }
        description="Code lives in the open. Repositories are being published and linked here as they're cleaned up."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal direction="left">
          <div className="glass-panel h-full rounded-2xl p-6">
            <span className="grid size-11 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <Github className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-4 font-mono text-sm text-foreground/85">@{github.username}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Projects, hackathon builds and experiments — versioned, documented and public.
            </p>

            <p className="mt-6 font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
              Languages
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {github.languages.map((l) => (
                <li
                  key={l}
                  className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-foreground/80"
                >
                  {l}
                </li>
              ))}
            </ul>

            <a
              href={github.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-[0.97]"
            >
              <Github className="size-4" aria-hidden="true" /> Visit profile
            </a>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {github.repos.map((repo, i) => (
            <Reveal key={repo.name} delay={i * 70} direction={i % 2 === 0 ? "up" : "right"}>
              <article className="card-hover group flex h-full flex-col rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-mono text-sm font-semibold text-primary">{repo.name}</p>
                  {repo.placeholder ? (
                    <span className="rounded-full border border-border bg-surface-2 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-widest text-muted-foreground">
                      Soon
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {repo.description}
                </p>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
                    {repo.language}
                  </span>
                  {repo.url ? (
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="story-link inline-flex items-center gap-1 text-[11px] font-semibold text-primary"
                    >
                      <ExternalLink className="size-3" aria-hidden="true" /> Open
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
