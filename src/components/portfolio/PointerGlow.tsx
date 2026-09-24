import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useMotionSettings } from "@/components/portfolio/MotionSettings";

export function PointerGlow({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { cursorEffects, reducedMotion } = useMotionSettings();

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element || !cursorEffects || reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onPointerMove={move} className={cn("pointer-glow h-full", className)}>
      {children}
    </div>
  );
}
