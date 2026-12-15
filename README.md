# KLIN Agency

A single-page website for KLIN, a studio that does branding, graphic design, motion design, web design and web development for SaaS startups. The page has scroll-driven animation throughout: smooth scrolling, headings that rise into view, a sticky stage section, stacked project cards and a live showreel.

The brand, copy and concept projects are placeholders. Swap in real details in `src/site.js` and the section files.

## Launch video

![KLIN launch video preview](docs/launch-video/preview.gif)

A 20-second launch film made from the site's own CSS and markup. The preview above is silent; [download the MP4](https://github.com/Itsharmankit/KLIn-Agency/raw/main/docs/launch-video/klin-launch.mp4) for 1080p with sound.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, JavaScript); the page is pre-rendered as static HTML
- [GSAP 3](https://gsap.com) with ScrollTrigger and SplitText, through `@gsap/react`
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling, driven by GSAP's ticker
- Plain CSS with design tokens, and the [Outfit](https://fonts.google.com/specimen/Outfit) font through `next/font`

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

## Layout

```
src/
  app/            layout, page (the list of sections), globals.css, tokens.css, base.css
  sections/       one folder per page section: markup, CSS, data and, where it animates, <Name>.motion.js
    shared/       MotionScope (runs a section's animation, scoped to that section) and Reveal (heading reveal)
  components/     shared pieces: Logo, Showreel, SmoothScroll, Widgets (the small UI mock-ups)
  lib/motion.js   GSAP setup and the shared media queries
  site.js         name, email, booking link, showreel path
```

Each section owns everything it needs, so one change touches one folder. A section's animation can only reach the elements inside that section.

## Customise

- **Brand details:** edit `src/site.js`. Leave `bookingUrl` empty to make the "Book a call" buttons open an email instead.
- **Showreel video:** put an `.mp4` in `public/` and set `showreel: "/showreel.mp4"`. Leave it empty to show the built-in animated reel instead.
- **Colours and type:** change the tokens in `src/app/tokens.css`.

## Accessibility and motion

- **Reduced motion:** the animation, smooth scrolling and the reel all stop when the visitor has turned on reduced motion.
- **No JavaScript:** the content stays readable with scripting turned off.
- **Keyboard:** every control has a visible focus style.

## Docs

- **`docs/design/section-modules.md`:** the design behind the one-module-per-section structure.
- **`docs/design/goldfish_review_round*.md`:** the three review rounds of that design.
