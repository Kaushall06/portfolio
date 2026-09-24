import { useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Section, SectionHeading } from "@/components/portfolio/SectionHeading";
import { Reveal } from "@/components/portfolio/Reveal";
import { personalInfo, socialLinks } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const iconMap = { github: Github, linkedin: Linkedin, mail: Mail };

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(160, "Email is too long"),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more (10+ characters)")
    .max(1200, "Message is too long"),
});

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const fieldClass =
  "mt-2 w-full rounded-xl border bg-surface-2 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/60";

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setErrors({});
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setValues({ name: "", email: "", message: "" });
      toast.success("Message ready to send", {
        description: `Thanks ${parsed.data.name.split(" ")[0]} — reach me directly at ${personalInfo.email}.`,
      });
    }, 700);
  };

  return (
    <Section id="contact" className="bg-surface/30">
      <SectionHeading
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build <span className="text-gradient">something</span>
          </>
        }
        description="Open to internships, collaborations and hackathon teams. Say hello."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.25fr]">
        <Reveal direction="left">
          <div className="glass-panel h-full rounded-2xl p-6 sm:p-8">
            <p className="font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
              Direct
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-3 block break-all text-lg font-semibold text-primary hover:underline"
            >
              {personalInfo.email}
            </a>

            <p className="mt-8 font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
              Elsewhere
            </p>
            <ul className="mt-3 grid gap-2">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon];
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.icon === "mail" ? undefined : "_blank"}
                      rel="noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
                    >
                       <Icon className="icon-nudge size-4" aria-hidden="true" />
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
              <span className="animate-pulse-ring size-1.5 rounded-full bg-primary" />
              {personalInfo.availability}
            </p>
          </div>
        </Reveal>

        <Reveal delay={100} direction="right">
          <form
            onSubmit={onSubmit}
            noValidate
            className="glass-panel rounded-2xl p-6 sm:p-8"
            aria-label="Contact form"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-xs font-semibold text-foreground/85">
                  Name
                </label>
                <input
                  id="name"
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className={cn(fieldClass, errors.name ? "border-destructive" : "border-border")}
                />
                {errors.name ? (
                  <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="email" className="text-xs font-semibold text-foreground/85">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={cn(fieldClass, errors.email ? "border-destructive" : "border-border")}
                />
                {errors.email ? (
                  <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="text-xs font-semibold text-foreground/85">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                placeholder="What would you like to build together?"
                aria-invalid={Boolean(errors.message)}
                className={cn(
                  fieldClass,
                  "resize-y",
                  errors.message ? "border-destructive" : "border-border",
                )}
              />
              {errors.message ? (
                <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={sending}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-glow px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] disabled:opacity-60"
            >
              <Send className="size-4" aria-hidden="true" />
              {sending ? "Sending…" : "Send message"}
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
