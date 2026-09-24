import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";

const SEQUENCE = "build";

export function EasterEgg() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let buffer = "";
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-SEQUENCE.length);
      if (buffer === SEQUENCE) setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Easter egg"
      className="fixed inset-0 z-70 grid place-items-center bg-background/80 p-5 backdrop-blur"
      onClick={() => setOpen(false)}
    >
      <div
        className="glow-border w-full max-w-md rounded-3xl bg-surface p-8 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="ml-auto grid size-8 place-items-center rounded-lg border border-border text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" />
        </button>
        <Sparkles className="mx-auto size-8 text-primary" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-semibold">You found it.</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Curiosity is the whole job. If you poked around long enough to type{" "}
          <span className="font-mono text-primary">build</span>, we&apos;d probably work well
          together.
        </p>
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-6 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Say hello
        </a>
      </div>
    </div>
  );
}
