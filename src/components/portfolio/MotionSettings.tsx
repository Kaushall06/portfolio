import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Gauge, MousePointer2, Settings2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export type MotionIntensity = "full" | "balanced" | "minimal";

type MotionSettingsValue = {
  intensity: MotionIntensity;
  cursorEffects: boolean;
  reducedMotion: boolean;
  setIntensity: (value: MotionIntensity) => void;
  setCursorEffects: (value: boolean) => void;
  setReducedMotion: (value: boolean) => void;
};

const STORAGE_KEY = "kaushal-portfolio-motion";
const MotionSettingsContext = createContext<MotionSettingsValue | null>(null);

export function MotionSettingsProvider({ children }: { children: ReactNode }) {
  const [intensity, setIntensity] = useState<MotionIntensity>("balanced");
  const [cursorEffects, setCursorEffects] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const systemReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<{
          intensity: MotionIntensity;
          cursorEffects: boolean;
          reducedMotion: boolean;
        }>;
        if (["full", "balanced", "minimal"].includes(parsed.intensity ?? "")) {
          setIntensity(parsed.intensity ?? "balanced");
        }
        if (typeof parsed.cursorEffects === "boolean") setCursorEffects(parsed.cursorEffects);
        setReducedMotion(typeof parsed.reducedMotion === "boolean" ? parsed.reducedMotion : systemReduced);
      } else {
        setReducedMotion(systemReduced);
      }
    } catch {
      setReducedMotion(systemReduced);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset["motionIntensity"] = intensity;
    root.dataset["cursorEffects"] = cursorEffects ? "on" : "off";
    root.dataset["reducedMotion"] = reducedMotion ? "true" : "false";
    if (!ready) return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ intensity, cursorEffects, reducedMotion }),
    );
  }, [cursorEffects, intensity, ready, reducedMotion]);

  const value = useMemo(
    () => ({ intensity, cursorEffects, reducedMotion, setIntensity, setCursorEffects, setReducedMotion }),
    [cursorEffects, intensity, reducedMotion],
  );

  return <MotionSettingsContext.Provider value={value}>{children}</MotionSettingsContext.Provider>;
}

export function useMotionSettings() {
  const context = useContext(MotionSettingsContext);
  if (!context) throw new Error("useMotionSettings must be used inside MotionSettingsProvider");
  return context;
}

const levels: { value: MotionIntensity; label: string }[] = [
  { value: "full", label: "Full" },
  { value: "balanced", label: "Balanced" },
  { value: "minimal", label: "Minimal" },
];

export function MotionControl() {
  const { intensity, cursorEffects, reducedMotion, setIntensity, setCursorEffects, setReducedMotion } = useMotionSettings();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <div className="motion-control fixed bottom-5 left-5 z-50">
      {open ? (
        <div
          ref={panelRef}
          id="motion-settings-panel"
          role="dialog"
          aria-label="Motion settings"
          className="motion-panel mb-3 w-[min(21rem,calc(100vw-2.5rem))] rounded-2xl border border-border bg-surface/95 p-4 shadow-lg backdrop-blur"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Gauge className="size-4 text-primary" aria-hidden="true" /> Motion settings
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Choose how the portfolio moves.</p>
            </div>
            <Button type="button" variant="ghost" size="icon" className="-mr-2 -mt-2" aria-label="Close motion settings" onClick={() => setOpen(false)}>
              <X aria-hidden="true" />
            </Button>
          </div>

          <fieldset className="mt-4">
            <legend className="text-xs font-medium text-foreground">Animation intensity</legend>
            <div className="mt-2 grid grid-cols-3 rounded-lg border border-border bg-background p-1">
              {levels.map((level) => (
                <Button
                  key={level.value}
                  type="button"
                  size="sm"
                  variant={intensity === level.value ? "default" : "ghost"}
                  aria-pressed={intensity === level.value}
                  onClick={() => setIntensity(level.value)}
                  className="h-8 px-2"
                >
                  {level.label}
                </Button>
              ))}
            </div>
          </fieldset>

          <div className="mt-4 space-y-3 border-t border-border pt-4">
            <label className="flex cursor-pointer items-center justify-between gap-4 text-sm">
              <span className="flex items-center gap-2"><MousePointer2 className="size-4 text-primary" aria-hidden="true" /> Cursor effects</span>
              <Switch checked={cursorEffects} onCheckedChange={setCursorEffects} aria-label="Enable cursor effects" />
            </label>
            <label className="flex cursor-pointer items-center justify-between gap-4 text-sm">
              <span>Reduced motion</span>
              <Switch checked={reducedMotion} onCheckedChange={setReducedMotion} aria-label="Enable reduced motion" />
            </label>
          </div>
        </div>
      ) : null}

      <Button
        type="button"
        variant="outline"
        aria-label="Open motion settings"
        aria-expanded={open}
        aria-controls="motion-settings-panel"
        onClick={() => setOpen((value) => !value)}
        className="h-11 rounded-full bg-surface/95 px-4 shadow-md backdrop-blur"
      >
        <Settings2 aria-hidden="true" />
        <span>Motion</span>
      </Button>
    </div>
  );
}
