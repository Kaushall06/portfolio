import { Section, SectionHeading } from "@/components/portfolio/SectionHeading";
import { Reveal } from "@/components/portfolio/Reveal";
import { aboutCards, aboutInterests, personalInfo } from "@/data/portfolio";

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title={
          <>
            More builder than <span className="text-gradient">bystander</span>
          </>
        }
        description={personalInfo.statement}
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {aboutCards.map((card, i) => (
          <Reveal key={card.title} delay={i * 70} direction={i % 2 === 0 ? "left" : "right"}>
            <article className="card-hover group h-full rounded-2xl border border-border bg-surface p-6">
              <span className="icon-lift inline-block text-2xl" aria-hidden="true">
                {card.emoji}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10" delay={120}>
        <div className="glass-panel rounded-2xl p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted-foreground">
            Currently interested in
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {aboutInterests.map((interest) => (
              <li
                key={interest}
                className="rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs font-medium text-foreground/85 transition-colors hover:border-primary/50 hover:text-primary sm:text-[13px]"
              >
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
