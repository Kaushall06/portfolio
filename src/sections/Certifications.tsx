import { Link } from "@tanstack/react-router";
import { BadgeCheck, ExternalLink, FileText } from "lucide-react";
import { Section, SectionHeading } from "@/components/portfolio/SectionHeading";
import { Reveal } from "@/components/portfolio/Reveal";
import { certifications } from "@/data/portfolio";
import { PointerGlow } from "@/components/portfolio/PointerGlow";

export function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading
        eyebrow="Certifications"
        title={
          <>
            Proof of <span className="text-gradient">learning</span>
          </>
        }
        description="Verified coursework and credentials. Slots marked as pending are reserved for certificates being added — nothing here is invented."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 70} direction={i % 3 === 0 ? "left" : i % 3 === 2 ? "right" : "up"}>
            <PointerGlow>
            <article className="card-hover group flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="icon-lift grid size-10 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <BadgeCheck className="size-5" aria-hidden="true" />
                </span>
                {cert.placeholder ? (
                  <span className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    To be added
                  </span>
                ) : (
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                    Verified
                  </span>
                )}
              </div>

              <h3 className="mt-5 text-base font-semibold leading-snug">{cert.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {cert.issued}
                {cert.credentialId ? ` • ID ${cert.credentialId}` : ""}
              </p>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {cert.skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 text-[11px] text-foreground/80"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {cert.fileUrl ? (
                  <Link
                    to="/certificate/$id"
                    params={{ id: cert.id }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-xs font-semibold transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <FileText className="size-3.5" aria-hidden="true" /> View
                  </Link>
                ) : null}
                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-xs font-semibold transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <ExternalLink className="size-3.5" aria-hidden="true" /> Verify
                  </a>
                ) : null}
              </div>
            </article>
            </PointerGlow>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
