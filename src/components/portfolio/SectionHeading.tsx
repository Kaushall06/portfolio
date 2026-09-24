import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { SectionTransition } from "./SectionTransition";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">{eyebrow}</p>
      <span
        data-reveal
        aria-hidden="true"
        className="heading-line mx-auto mt-3 block h-px w-14 bg-primary/50"
      />
      <h2 className="mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

export function Section({
  id,
  children,
  className = "",
  transition = true,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  transition?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden px-5 py-24 sm:px-8 md:py-32 ${className}`}
    >
      {transition ? <SectionTransition /> : null}
      <div data-reveal className="section-depth mx-auto w-full max-w-6xl">
        {children}
      </div>
    </section>
  );
}

