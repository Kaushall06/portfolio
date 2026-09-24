import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMotionSettings } from "@/components/portfolio/MotionSettings";

export function MotionEffects() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);
  const { cursorEffects, reducedMotion } = useMotionSettings();

  useEffect(() => {
    const precisePointer = window.matchMedia("(pointer: fine)").matches;
    const cursor = cursorRef.current;
    if (!precisePointer || reducedMotion || !cursorEffects || !cursor) return;

    const move = (event: PointerEvent) => {
      cursor.style.setProperty("--cursor-x", `${event.clientX}px`);
      cursor.style.setProperty("--cursor-y", `${event.clientY}px`);
      cursor.dataset["visible"] = "true";
    };
    const leave = () => {
      cursor.dataset["visible"] = "false";
    };
    const over = (event: PointerEvent) => {
      const target = event.target;
      cursor.dataset["active"] = target instanceof Element && Boolean(target.closest("a, button, .card-hover")) ? "true" : "false";
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerover", over);
    };
  }, [cursorEffects, reducedMotion]);

  useEffect(() => {
    const update = () => setShowTop(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor-aura" aria-hidden="true" />
      <Button
        type="button"
        size="icon"
        variant="outline"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })}
        className={`back-to-top fixed bottom-5 right-5 z-40 rounded-full bg-surface/90 shadow-md backdrop-blur transition-all duration-300 ${showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
      >
        <ArrowUp aria-hidden="true" />
      </Button>
    </>
  );
}
