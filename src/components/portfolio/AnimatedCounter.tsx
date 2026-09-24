import { useEffect, useRef, useState } from "react";
import { useMotionSettings } from "@/components/portfolio/MotionSettings";

export function AnimatedCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const { intensity, reducedMotion } = useMotionSettings();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reducedMotion || intensity === "minimal") {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        const startedAt = performance.now();
        const duration = intensity === "full" ? 1100 : 700;
        const tick = (now: number) => {
          const progress = Math.min((now - startedAt) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.7 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [intensity, reducedMotion, value]);

  return <span ref={ref}>{display}</span>;
}
