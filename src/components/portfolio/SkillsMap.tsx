import { useEffect, useMemo, useRef } from "react";
import { skillCategories, type Skill } from "@/data/portfolio";
import { useMotionSettings } from "@/components/portfolio/MotionSettings";

type MapNode = {
  key: string;
  label: string;
  hub: boolean;
  anchor: { x: number; y: number; z: number };
  radius: number;
  phase: number;
  speed: number;
  tilt: number;
  plane: number;
  skill?: Skill;
  links: number[];
};

const PERSPECTIVE = 1500;

function buildNodes() {
  const skills = skillCategories.flatMap((c) => c.skills);
  const hubNames = ["Rail Chikitsak", "Peer Skill Exchange", "Foundations"];

  const hubs: MapNode[] = hubNames.map((name, i) => {
    const theta = (i / hubNames.length) * Math.PI * 2;
    return {
      key: `hub-${name}`,
      label: name,
      hub: true,
      anchor: { x: Math.cos(theta) * 265, y: i % 2 === 0 ? -60 : 62, z: Math.sin(theta) * 265 },
      radius: 0,
      phase: 0,
      speed: 0,
      tilt: 0,
      plane: 0,
      links: [],
    };
  });

  const counters = [0, 0, 0];
  const orbiters: MapNode[] = skills.map((skill, i) => {
    const linked = skill.projects
      .map((p) => hubNames.indexOf(p))
      .filter((idx) => idx >= 0);
    const links = linked.length ? linked : [2];
    const anchor = links.reduce(
      (acc, idx) => {
        const h = hubs[idx]!.anchor;
        return { x: acc.x + h.x / links.length, y: acc.y + h.y / links.length, z: acc.z + h.z / links.length };
      },
      { x: 0, y: 0, z: 0 },
    );
    const group = links[0]!;
    const n = counters[group]!++;
    return {
      key: skill.name,
      label: skill.name,
      hub: false,
      anchor,
      radius: links.length > 1 ? 118 : 142,
      phase: n * 1.1 + i * 0.17,
      plane: [0.72, -0.62, 0.9][group] ?? 0.7,
      speed: links.length > 1 ? 0.16 : 0.22,
      tilt: ((i % 5) - 2) * 26,
      skill,
      links,
      };
  });

  return { hubs, nodes: [...hubs, ...orbiters] };
}

export function SkillsMap({
  selected,
  onSelect,
}: {
  selected: Skill | null;
  onSelect: (s: Skill) => void;
}) {
  const { hubs, nodes } = useMemo(buildNodes, []);
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const { intensity, reducedMotion } = useMotionSettings();

  const edges = useMemo(() => {
    const list: { from: number; to: number }[] = [];
    nodes.forEach((n, i) => {
      if (n.hub) return;
      n.links.forEach((h) => list.push({ from: i, to: h }));
    });
    return list;
  }, [nodes]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = reducedMotion || intensity === "minimal";
    const fine = window.matchMedia("(pointer: fine)").matches;

    let width = el.clientWidth;
    let height = el.clientHeight;
    const onResize = () => {
      width = el.clientWidth;
      height = el.clientHeight;
    };
    window.addEventListener("resize", onResize);

    let targetRY = 0;
    let targetRX = 0;
    let ry = 0;
    let rx = 0;
    let t = 0;
    let visible = true;

    const onPointer = (e: PointerEvent) => {
      if (!fine) return;
      const r = el.getBoundingClientRect();
      const pointerScale = intensity === "full" ? 1 : 0.55;
      targetRY = ((e.clientX - r.left) / r.width - 0.5) * 1.1 * pointerScale;
      targetRX = ((e.clientY - r.top) / r.height - 0.5) * -0.55 * pointerScale;
    };
    const onLeave = () => {
      targetRY = 0;
      targetRX = 0;
    };
    el.addEventListener("pointermove", onPointer);
    el.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting;
      },
      { threshold: 0.05 },
    );
    io.observe(el);

    let scrollSpin = 0;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const progress = 1 - (r.top + r.height / 2) / window.innerHeight;
      scrollSpin = reduced ? 0 : progress * (intensity === "full" ? 0.9 : 0.5);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      raf = requestAnimationFrame(frame);
      if (!visible) return;

       if (!reduced) t += dt * (intensity === "full" ? 1 : 0.65);
      ry += (targetRY + scrollSpin - ry) * 0.07;
      rx += (targetRX + 0.32 - rx) * 0.07;

      const cx = width / 2;
      const cy = height / 2;
      const scaleBase = Math.max(0.6, Math.min(1, width / 980));
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      const projected: { x: number; y: number; s: number }[] = [];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]!;
        const a = n.phase + t * n.speed;
        const orbY = Math.sin(a) * n.radius * n.plane;
        const orbZ = Math.sin(a) * n.radius * Math.sqrt(Math.max(0, 1 - n.plane * n.plane));
        const px = (n.anchor.x + Math.cos(a) * n.radius) * scaleBase;
        const py = (n.anchor.y + orbY + n.tilt) * scaleBase;
        const pz = (n.anchor.z + orbZ) * scaleBase;

        const x1 = px * cosY + pz * sinY;
        const z1 = -px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const s = Math.min(1.16, PERSPECTIVE / Math.max(PERSPECTIVE - z2, 420));
        const sx = cx + x1 * s;
        const sy = cy + y2 * s;
        projected.push({ x: sx, y: sy, s });

        const node = nodeRefs.current[i];
        if (node) {
          node.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%) scale(${s.toFixed(3)})`;
          node.style.opacity = String(Math.min(1, Math.max(0.3, (s - 0.68) * 3.2)));
          node.style.zIndex = String(Math.round(s * 100));
        }
      }

      for (let i = 0; i < edges.length; i++) {
        const line = lineRefs.current[i];
        if (!line) continue;
        const a = projected[edges[i]!.from]!;
        const b = projected[edges[i]!.to]!;
        line.setAttribute("x1", a.x.toFixed(1));
        line.setAttribute("y1", a.y.toFixed(1));
        line.setAttribute("x2", b.x.toFixed(1));
        line.setAttribute("y2", b.y.toFixed(1));
        line.setAttribute("opacity", (Math.min(a.s, b.s) * 0.28).toFixed(2));
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onPointer);
      el.removeEventListener("pointerleave", onLeave);
    };
   }, [nodes, edges, intensity, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="skills-map"
      role="group"
      aria-label="Interactive 3D map of technologies orbiting the projects they were used in. The same skills are listed below as buttons."
    >
      <svg ref={svgRef} className="skills-map-svg" aria-hidden="true">
        {edges.map((e, i) => (
          <line
            key={`${e.from}-${e.to}`}
            ref={(node) => {
              lineRefs.current[i] = node;
            }}
            stroke="var(--color-primary)"
            strokeWidth="1"
          />
        ))}
      </svg>

      {nodes.map((n, i) => (
        <button
          key={n.key}
          type="button"
          tabIndex={-1}
          aria-hidden={n.hub ? "true" : undefined}
          data-active={!n.hub && selected?.name === n.label ? "true" : undefined}
          onClick={() => n.skill && onSelect(n.skill)}
          ref={(node) => {
            nodeRefs.current[i] = node;
          }}
          className={n.hub ? "map-node map-hub" : "map-node"}
        >
          {n.label}
        </button>
      ))}
    </div>
  );
}
