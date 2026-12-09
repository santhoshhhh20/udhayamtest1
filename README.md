# Udhayam hero

Open `index.html` in a browser. A standalone responsive hero with no build step or external asset requests.

The hero uses bundled Anton lettering, an animated crimson WebGL ink background, and a transparent photographic hands asset generated with the built-in image tool. Spider-Man reaches from the left and Gwen from the right. Artwork: `assets/hero-hands.png`.

Asset prompt: two realistic superhero gloved forearms reaching inward in a Creation of Adam composition; red textured Spider-Man webbed glove on the left, white and black Gwen glove with magenta web detail on the right; cinematic fabric texture; empty transparent center and genuine alpha background.

`design-tokens.css` contains shared theme tokens. `hero.css` controls layout and hover effects. `ink.js` animates the shader; `hero.js` handles navigation, information panels, and motion controls.

Pass registration, event content, and contact destinations are pending. CTAs open labelled information panels until official destinations are supplied.

Run `node check-hero.cjs` to refresh the Playwright captures in `screenshots/` using the repo-local preview tool. The original page is preserved in `index.previous.html`.

Desktop refinement (above 850px): Bangers font with red comic edging; independently placed hands; a new generated Gwen palm-up receiving pose; CTAs at 76% of the hero height. Bangers and its OFL license are bundled under fonts/. Desktop verification captures are screenshots/desktop-{880,1024,1440,1920}.png. The receiving-hand asset was generated with the built-in image tool from a prompt for a realistic white/black Gwen glove with magenta wrist lining, an upward cupped palm, a forearm entering from the right, and a transparent background.

Latest desktop artwork: assets/gwen-reaching-hand-v2.png, created with the built-in image tool. Prompt: photorealistic Gwen glove with white woven fabric, black palm and magenta wrist lining; forearm from the right, fingers reaching up-left to hold another hand, natural wrist and five-finger anatomy, isolated transparent background. Desktop title is enlarged with a heavier Bangers weight and centered at 47% of hero height.

The desktop title now restores the reference's curved vector artwork rather than Bangers. Seven individually layered letterforms carry a brief staggered transform wave on hover. The U and M meet the hand endpoints while keeping all letterforms visible. Pause motion and reduced-motion preferences disable the wave.
