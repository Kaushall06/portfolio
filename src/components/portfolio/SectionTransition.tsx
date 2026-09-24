/** Layered wipe bands that peel away as a section scrolls into view. */
export function SectionTransition() {
  return (
    <div className="section-wipe" aria-hidden="true">
      <span className="wipe-band wipe-band-1" />
      <span className="wipe-band wipe-band-2" />
      <span className="wipe-band wipe-band-3" />
    </div>
  );
}
