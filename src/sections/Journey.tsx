import { useEffect, useRef, useState } from "react";
import { Section, SectionHeading } from "@/components/portfolio/SectionHeading";
import { Reveal } from "@/components/portfolio/Reveal";
import { journey } from "@/data/portfolio";

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = listRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh * 0.35;
      const passed = Math.min(Math.max(vh * 0.72 - rect.top, 0), total);
      setProgress(total > 0 ? passed / total : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <Section id="journey">
      <SectionHeading
        eyebrow="Journey"
        title={
          <>
            From fundamentals to <span className="text-gradient">shipping</span>
          </>
        }
        description="The path so far — and it's still moving."
      />

      <ol ref={listRef} className="relative mx-auto mt-14 max-w-3xl border-l border-border pl-8">
        <span
          aria-hidden="true"
          className="absolute -left-px top-0 h-full w-px origin-top bg-gradient-to-b from-primary via-primary to-primary-glow"
          style={{ transform: `scaleY(${progress})` }}
        />
        {journey.map((step, i) => (
          <Reveal as="li" key={step.phase} delay={i * 90} className="relative pb-8 last:pb-0">
            <span
              data-reveal
              className="dot-pop absolute -left-[41px] top-1 grid size-5 place-items-center rounded-full border-2 border-background bg-primary font-mono text-[9px] font-bold text-primary-foreground"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <h3 className="text-lg font-semibold text-primary">{step.phase}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
