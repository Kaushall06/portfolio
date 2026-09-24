import { ChevronRight } from "lucide-react";

export function Flow({ steps, tone = "primary" }: { steps: string[]; tone?: "primary" | "muted" }) {
  return (
    <ol className="flow-sequence flex flex-wrap items-center gap-2">
      {steps.map((step, i) => (
        <li
          key={step}
          className="flow-step flex items-center gap-2"
          style={{ transitionDelay: `${180 + i * 130}ms` }}
        >
          <span
            className={
              tone === "primary"
                ? "rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-[11px] text-primary sm:text-xs"
                : "rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-muted-foreground sm:text-xs"
            }
          >
            {step}
          </span>
          {i < steps.length - 1 ? (
            <ChevronRight className="flow-arrow size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          ) : null}
        </li>
      ))}
    </ol>
  );
}
