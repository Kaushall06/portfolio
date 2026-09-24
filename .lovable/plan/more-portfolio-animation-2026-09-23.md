# More Portfolio Animation

## What will change
- Add directional scroll reveals so cards enter with varied, staggered movement instead of one repeated fade.
- Animate project, certificate, skill, and contact icons/tags with restrained hover movement.
- Add count-up animation to the resume statistics when they enter view.
- Make the hackathon workflow animate step-by-step along its connecting line.
- Add a subtle moving highlight to important cards and buttons without changing the current light theme.

## Technical details
- Extend the existing CSS and IntersectionObserver system; no new animation library is needed.
- Respect reduced-motion settings and keep animations performant using opacity and transforms.
- Verify desktop and mobile layouts, interactions, console output, and the current build status.
