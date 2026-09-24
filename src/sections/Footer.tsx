import { Github, Linkedin, Mail } from "lucide-react";
import { navLinks, personalInfo, socialLinks } from "@/data/portfolio";

const iconMap = { github: Github, linkedin: Linkedin, mail: Mail };

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40 px-5 py-12 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <a href="#home" className="inline-flex items-center gap-2">
            <img
              src="/logo.png"
              alt="KB logo"
              width={36}
              height={36}
              className="size-9 rounded-xl object-contain"
            />
            <span className="font-display text-base font-semibold">{personalInfo.name}</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {personalInfo.headline}
          </p>
          <ul className="mt-5 flex gap-2">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.icon === "mail" ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={link.label}
                    className="grid size-9 place-items-center rounded-xl border border-border bg-surface text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
            Sections
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
        <p className="font-mono text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} {personalInfo.name}. Built with React & Tailwind.
        </p>
        <p className="font-mono text-[11px] text-muted-foreground">
          Psst — try typing <span className="text-primary">build</span>
        </p>
      </div>
    </footer>
  );
}
