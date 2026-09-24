const technologies = [
  "React",
  "Python",
  "AI / ML",
  "UI / UX",
  "Tailwind CSS",
  "Problem Solving",
  "GitHub",
  "Django",
  "Responsive Design",
];

export function TechTicker() {
  const loop = [...technologies, ...technologies];

  return (
    <div className="ticker-shell overflow-hidden border-y border-border bg-surface py-3" aria-label="Technology skills">
      <ul className="ticker-track flex w-max items-center" aria-hidden="true">
        {loop.map((technology, index) => (
          <li key={`${technology}-${index}`} className="flex items-center gap-6 pr-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {technology}
          </li>
        ))}
      </ul>
    </div>
  );
}