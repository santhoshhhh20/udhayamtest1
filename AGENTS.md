# AGENTS.md — UI/UX working rules

## Design principles
- Aim for a premium, clean experience with strong visual hierarchy and generous whitespace.
- Design mobile-first, then refine tablet and desktop layouts.

## Design tokens
- Keep colors, type scale, spacing, and corner radius in one design-tokens file.
- Do not hardcode design values in components; reference the shared tokens.

## Stack
- Use Next.js, TypeScript, Tailwind CSS, shadcn/ui, Motion, GSAP with ScrollTrigger, and Lenis.

## Motion
- Keep transitions between 150ms and 600ms.
- Animate only transform and opacity.
- Respect `prefers-reduced-motion` and provide an equivalent reduced-motion experience.

## Quality bar
- After every UI change, capture and inspect Playwright screenshots at 375px, 768px, and 1440px.
- Fix visual and responsive issues before considering the change finished.

## Accessibility
- Maintain WCAG AA contrast.
- Provide visible keyboard focus states and use semantic HTML.

## Memory
- Whenever the user corrects a design decision, add that correction here as a lasting rule.

- Keep the landing page limited to a centered UDHAYAM hero and navbar, with the crimson ink background. Remove MARVEL × branding; frame the title with realistic Spider-Man and Gwen themed hands. Use bold condensed typography and navbar hover feedback.

- Desktop: keep title lettering completely separated from both hands, place Gwen lower with her palm up in a receiving pose, and position CTAs lower in the hero. Apply these refinements only above 850px.
- Desktop title must be large and bold, centered in the gap between the hands; Gwen should reach toward Spider-Man with lifted fingers and a natural wrist, rather than an open serving-palm gesture.
- Desktop title uses the supplied curved silver-and-red vector lettering, with U aligned to Spider-Man fingertips and M aligned to Gwen fingertips; preserve a subtle staggered wave, disabled for reduced motion or Pause motion.
- Do not add a decorative corner spiderweb.


- Show KIT - Kalaignarkarunanidhi Institute of Technology and Coimbatore centered below the desktop navbar in simple white sans-serif text.
- Use dark crimson bevels and deep layered extrusion on the silver UDHAYAM title; keep Spider-Man web detailing confined to the U for a clear, readable accent.
- Show the full hero immediately, with no opening animation or skip and replay controls. Keep the title wave on hover only.
