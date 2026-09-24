import { useEffect, useRef, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail, Terminal } from "lucide-react";
import { personalInfo, socialLinks } from "@/data/portfolio";
import { useMotionSettings } from "@/components/portfolio/MotionSettings";

const iconMap = { github: Github, linkedin: Linkedin, mail: Mail };

const codeLines: { text: string; tone: "key" | "str" | "fn" | "cmt" | "base" }[] = [
  { text: "const kaushal = {", tone: "base" },
  { text: "  role: 'Frontend Developer',", tone: "str" },
  { text: "  stack: ['React', 'Python'],", tone: "str" },
  { text: "  focus: 'AI/ML + real problems',", tone: "str" },
  { text: "  ship: () => buildProduct(idea),", tone: "fn" },
  { text: "}", tone: "base" },
];

function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(0);
  const { intensity, reducedMotion } = useMotionSettings();
  const motionMinimal = reducedMotion || intensity === "minimal";

  useEffect(() => {
    if (motionMinimal) {
      setTyped(codeLines.length);
      return;
    }
    setTyped(0);
    const t = window.setInterval(() => {
      setTyped((n) => (n >= codeLines.length ? n : n + 1));
    }, intensity === "full" ? 320 : 460);
    return () => window.clearInterval(t);
  }, [intensity, motionMinimal]);

  useEffect(() => {
    const el = ref.current;
    if (!el || motionMinimal) return;
    const onScroll = () => {
      const y = window.scrollY;
      el.style.setProperty("--parallax-y", `${Math.min(y * 0.05, 40)}px`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [motionMinimal]);

  return (
    <div
      ref={ref}
      className="hero-depth relative transition-transform duration-200 will-change-transform"
      onPointerMove={(event) => {
        if (motionMinimal || !window.matchMedia("(pointer: fine)").matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        event.currentTarget.style.setProperty("--tilt-x", `${-y * 5}deg`);
        event.currentTarget.style.setProperty("--tilt-y", `${x * 7}deg`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--tilt-x", "0deg");
        event.currentTarget.style.setProperty("--tilt-y", "0deg");
      }}
    >
      <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-5">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <span className="size-2.5 rounded-full bg-destructive/70" />
          <span className="size-2.5 rounded-full bg-chart-5/70" />
          <span className="size-2.5 rounded-full bg-primary/80" />
          <span className="ml-2 font-mono text-[11px] text-muted-foreground">kaushal.tsx</span>
        </div>

        <pre className="mt-4 overflow-x-auto font-mono text-[11.5px] leading-6 sm:text-xs">
          <code>
            {codeLines.slice(0, typed).map((line, i) => (
              <div key={line.text} className="flex gap-3">
                <span className="select-none text-muted-foreground/50">{i + 1}</span>
                <span
                  className={
                    line.tone === "str"
                      ? "text-primary-glow"
                      : line.tone === "fn"
                        ? "text-chart-2"
                        : "text-foreground/85"
                  }
                >
                  {line.text}
                </span>
              </div>
            ))}
            <span className="ml-6 inline-block h-4 w-[7px] translate-y-[3px] bg-primary animate-caret" />
          </code>
        </pre>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-2/60 p-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Component
            </p>
            <div className="mt-2 h-2 w-3/4 rounded-full bg-primary/50" />
            <div className="mt-1.5 h-2 w-1/2 rounded-full bg-border" />
            <div className="mt-3 inline-flex rounded-lg bg-primary px-2.5 py-1 text-[10px] font-semibold text-primary-foreground">
              Ship it
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-2/60 p-3 font-mono text-[10.5px]">
            <p className="flex items-center gap-1.5 text-muted-foreground">
              <Terminal className="size-3" aria-hidden="true" /> terminal
            </p>
            <p className="mt-2 text-primary">$ npm run build</p>
            <p className="text-muted-foreground">✓ built in 1.24s</p>
            <p className="text-muted-foreground">✓ 0 type errors</p>
          </div>
        </div>
      </div>

      <div className="animate-float absolute -left-4 top-16 hidden rounded-xl border border-primary/30 bg-surface/90 px-3 py-2 font-mono text-[11px] text-primary backdrop-blur sm:block">
        React
      </div>
      <div
        className="animate-float absolute -right-3 bottom-24 hidden rounded-xl border border-border bg-surface/90 px-3 py-2 font-mono text-[11px] text-muted-foreground backdrop-blur sm:block"
        style={{ animationDelay: "1.4s" }}
      >
        AI / ML
      </div>
      <div
        className="animate-float absolute -bottom-4 left-10 hidden rounded-xl border border-border bg-surface/90 px-3 py-2 font-mono text-[11px] text-muted-foreground backdrop-blur sm:block"
        style={{ animationDelay: "2.6s" }}
      >
        Tailwind
      </div>
    </div>
  );
}

const extraRoles = ["UI / UX Enthusiast", "Problem Solver"];

function TypedRole() {
  const roles = [personalInfo.role, ...extraRoles];
  const [roleIdx, setRoleIdx] = useState(0);
  const [len, setLen] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const { intensity, reducedMotion } = useMotionSettings();
  const motionMinimal = reducedMotion || intensity === "minimal";

  useEffect(() => {
    if (motionMinimal) {
      setRoleIdx(0);
      setLen(roles[0]?.length ?? 0);
      setDeleting(false);
      return;
    }
    const full = roles[roleIdx] ?? "";
    let delay = 55;
    if (!deleting && len === full.length) delay = 2400;
    else if (deleting && len === 0) delay = 380;
    else if (deleting) delay = 26;

    const t = window.setTimeout(() => {
      if (!deleting && len < full.length) setLen(len + 1);
      else if (!deleting) setDeleting(true);
      else if (len > 0) setLen(len - 1);
      else {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }
    }, delay);
    return () => window.clearTimeout(t);
  }, [deleting, len, motionMinimal, roleIdx]);

  return (
    <span className="inline-block min-w-[16ch]" aria-label={personalInfo.role}>
      {roles[roleIdx]?.slice(0, len)}
      <span
        aria-hidden="true"
        className="animate-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-primary"
      />
    </span>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-5 pb-24 pt-32 sm:px-8 md:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="halo pointer-events-none absolute inset-x-0 top-0 h-[520px]" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
            <span className="animate-pulse-ring size-1.5 rounded-full bg-primary" />
            {personalInfo.availability}
          </span>

          <h1 className="name-reveal mt-6 font-display text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl" aria-label={personalInfo.name}>
            {personalInfo.name.split("").map((character, index) => (
              <span key={`${character}-${index}`} aria-hidden="true" style={{ animationDelay: `${180 + index * 42}ms` }}>
                {character === " " ? "\u00A0" : character}
              </span>
            ))}
          </h1>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-primary sm:text-sm">
            <TypedRole />
          </p>

          <p className="mt-7 max-w-xl text-xl font-medium leading-snug text-foreground/90 sm:text-2xl">
            <span className="text-gradient">{personalInfo.headline}</span>
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {personalInfo.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-glow px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-[0.97]"
            >
              View My Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary"
            >
              Let&apos;s Connect
            </a>
          </div>

          <ul className="mt-8 flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.icon === "mail" ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={link.label}
                    className="grid size-10 place-items-center rounded-xl border border-border bg-surface text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
