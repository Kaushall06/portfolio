# Portfolio motion controls

## What will change
- Add a visible floating motion button that opens a compact, keyboard-accessible settings panel.
- Let visitors choose **Full**, **Balanced**, or **Minimal** animation intensity.
- Add separate switches for cursor effects and reduced-motion behavior.
- Remember each visitor’s choices on their device and respect their system reduced-motion preference by default.

## Behavior
- Apply settings globally to reveals, section wipes, ticker, typing, parallax, hover movement, counters, and the interactive skills map.
- Reduced motion will stop looping and spatial effects, reveal content immediately, disable smooth scrolling, and keep all information usable.
- Cursor effects can be turned off independently without disabling other animation.

## Technical details
- Create one shared motion settings provider and control panel.
- Expose the chosen mode through document data attributes and a CSS duration scale.
- Update JavaScript-driven effects to react immediately when settings change.
- Validate keyboard interaction, persistence, desktop/mobile layout, and reduced-motion behavior.
