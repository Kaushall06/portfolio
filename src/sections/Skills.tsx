import { useState } from "react";
import { Section, SectionHeading } from "@/components/portfolio/SectionHeading";
import { Reveal } from "@/components/portfolio/Reveal";
import { SkillsMap } from "@/components/portfolio/SkillsMap";
import { skillCategories, type Skill } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Skills() {
  const [active, setActive] = useState(skillCategories[0]!.category);
  const [selected, setSelected] = useState<Skill | null>(null);

  const current = skillCategories.find((c) => c.category === active) ?? skillCategories[0]!;

  return (
    <Section id="skills" className="bg-surface/30">
      <SectionHeading
        eyebrow="Skills"
        title={
          <>
            Tools I actually <span className="text-gradient">ship with</span>
          </>
        }
        description="Pick a category, then tap any skill to see how it was used and which projects prove it."
      />

      <Reveal className="mt-12" direction="scale">
        <SkillsMap selected={selected} onSelect={setSelected} />
      </Reveal>

      <Reveal className="mt-12">

        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap justify-center gap-2"
        >
          {skillCategories.map((cat) => (
            <button
              key={cat.category}
              role="tab"
              type="button"
              aria-selected={active === cat.category}
              onClick={() => {
                setActive(cat.category);
                setSelected(null);
              }}
              className={cn(
                "rounded-xl border px-4 py-2 text-[13px] font-semibold transition-all active:scale-[0.97]",
                active === cat.category
                  ? "border-primary/50 bg-primary/12 text-primary"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground",
              )}
            >
              {cat.category}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {current.skills.map((skill, i) => (
              <button
                key={skill.name}
                type="button"
                onClick={() => setSelected(skill)}
                style={{ transitionDelay: `${i * 30}ms` }}
                className={cn(
                  "card-hover rounded-2xl border bg-surface p-4 text-left active:scale-[0.98]",
                  selected?.name === skill.name
                    ? "border-primary/50 bg-primary/8"
                    : "border-border",
                )}
              >
                <p className="text-sm font-semibold">{skill.name}</p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {skill.description}
                </p>
                <p className="mt-3 font-mono text-[10.5px] uppercase tracking-widest text-primary">
                  {skill.projects.length
                    ? `${skill.projects.length} project${skill.projects.length > 1 ? "s" : ""}`
                    : "Foundational"}
                </p>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <aside className="glass-panel sticky top-28 rounded-2xl p-6">
            {selected ? (
              <>
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-primary">
                  {selected.category}
                </p>
                <h3 className="mt-3 text-2xl font-semibold">{selected.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {selected.description}
                </p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  Evidence
                </p>
                {selected.projects.length ? (
                  <ul className="mt-3 grid gap-2">
                    {selected.projects.map((p) => (
                      <li
                        key={p}
                        className="rounded-xl border border-border bg-surface-2 px-3.5 py-2 text-sm"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-muted-foreground">
                    Used in coursework and practice problems — no shipped project yet.
                  </p>
                )}
              </>
            ) : (
              <div className="py-6 text-center">
                <p className="text-sm font-semibold">Select a skill</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Every skill here is tied to something built. Choose one to see the proof.
                </p>
              </div>
            )}
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
