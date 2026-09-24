# Signature Portfolio Animation Upgrade

## Experience
- Add a custom cursor-following highlight on desktop that reacts to links and cards without blocking clicks.
- Turn the hero code window into a subtle interactive depth scene that tilts toward the pointer and settles smoothly.
- Introduce a looping, edge-to-edge technology ticker between major sections for continuous visual rhythm.
- Add character-by-character entrance animation to the main name and selected section titles.
- Give project and certificate cards a pointer-following border glow, layered depth, and animated tags.
- Add scroll-linked section transitions and a small floating “back to top” control that appears after the hero.

## Motion quality
- Keep the current light palette and typography unchanged.
- Use restrained timing so the portfolio remains professional rather than game-like.
- Disable cursor, tilt, continuous, and large-motion effects when reduced motion is requested.
- Limit pointer-driven effects to devices with precise pointers; mobile receives lighter touch-safe reveals.

## Technical details
- Build with React state/hooks, CSS transforms, custom properties, and the existing IntersectionObserver setup.
- Add reusable motion wrappers rather than duplicating event logic across sections.
- Verify desktop and mobile layouts, keyboard interaction, reduced-motion behavior, console output, and build status.
