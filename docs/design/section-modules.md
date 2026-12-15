# Design: one module per page section

Status: decided (grilling round 1, 2026-12-15). Revised after Goldfish review rounds 1-3. The review was accepted at round 3, without converging. Built 2026-12-15.

How the build departed from this plan:
- The CSS was split in one scripted pass rather than section by section.
- D7 step 3 was done by machine instead of by eye. A computed-style and geometry fingerprint of every classed element was compared at 1280, 1024, 900 and 375: no differences. A motion probe compared transform, opacity and state for 25 element groups at 21 scroll positions: no differences beyond known transition noise.
- Sloplint was run on all CSS joined in load order, because its stamp and focus rules apply to the whole page: 0 FAIL, the same as the baseline.
Scope: `src/` of the KLIN single-page site. Stack: Next.js 16 App Router; GSAP 3.15 with ScrollTrigger and SplitText; `@gsap/react` `useGSAP`; Lenis.

## Problem

`src/components/Motion.js` holds every scroll animation on the page in one `useGSAP` closure (lines 14-198). It wraps the whole page (`src/app/page.js:83`) and finds its targets by class name. Its real interface is about 45 class names that other files own:

- page sections in `page.js` (`.hero__title`, `.stage`, `.service`, `.faq__item` and others)
- `Work.js` internals (`.work__card`, `.work__visual`, `.pv`, `.pv-pellin__paid`, `.pv-norrow__route`, `.pv-keelby__chart span`; Motion.js:53, 125-141)
- `Logo.js` internals (`.logo__k/l/i/n/dot`; Motion.js:161-169, repeated in `Showreel.js`)
- `Showreel.js`'s root `.board` (Motion.js:86)

Renaming a class in any of those files breaks an animation without any error. Understanding one section means reading up to four files:

- its markup (`page.js` or a component)
- its CSS (spread through `globals.css`)
- its animation (`Motion.js`)
- sometimes its data (`site.js`)

## Decisions

### D1. Every section is its own module

Each module renders its markup and owns its CSS, data and animation. The modules are:

- Nav, Hero, Statement, Numbers, Stages
- Work (already exists)
- Services, Brand, Marquee, FAQ, Contact, Footer
- Fab, the floating Book-a-call link

`page.js` keeps only three things:

- the skip link
- the `<main id="main">` element
- the modules in page order: Nav first, then the sections inside `<main>`, then Fab and Footer

`Motion.js` is deleted.

Files go under `src/sections/<Name>/`:

- `<Name>.js`
- `<Name>.css`
- `<Name>.motion.js`, where the section animates

### D2. Plain CSS next to each module, class names unchanged

Class names stay the same, so the markup and before/after screenshots can be compared directly. No CSS Modules. `<Name>.js` imports `<Name>.css`.

Where each `globals.css` rule goes:

1. **A rule whose selectors only match one section's elements** moves to that section's CSS file.
2. **Shared rules go to a shared file:**
   - `globals.css` takes page-wide pieces.
   - `components/Widgets.css`, `Logo.css` and `Showreel.css` take every class their component renders, even when only one section uses that component. This takes precedence over rule 1.
   - `Widgets.css` also takes the shared atoms that appear in more than one section's own markup: `.note__who`, `.sw*`, `.sys-row` and `.mini*`.
3. **A selector list that spans sections** (for example `.statement, .numbers, .services, .faq { … }`) is split into one rule per section, with the declarations unchanged.
4. **A media block that mixes sections** is split the same way. Each part moves inside the same `@media` condition.

The appendix maps every `globals.css` line to its destination.

**Cascade rule.** Section CSS loads after `globals.css`, so the order between files changes. To keep behaviour identical:

- Every rule that matches a section's selectors moves into that section's CSS together, keeping its current relative order. That includes its `@media` blocks, the reduced-motion rules and the lighting rules.
- No rule for a section's selector is left behind in `globals.css`.

This matters most for `.js .hero__title`:

- Today the base rule (globals.css:36) and the reduced-motion rule that shows the title again (globals.css:152) are both in `globals.css`, and the second one wins.
- Both move to `Hero.css` in that same order, so the second one still wins.

Two more pairs tie inside the file they move to, so their order there must be kept:

- `.nav.is-hidden` (line 25) before `.nav:focus-within` (line 208), in Nav.css
- `.js .stages__head` (line 99) before `.js .stages__head, .stages__head` (line 287), in Stages.css

**Ties between files.** Some files change their load order relative to each other: section CSS against `globals.css`, `Widgets.css`, `Logo.css` and `Showreel.css`. A moved rule must not have the same specificity as a rule in one of those files that sets the same property on the same element. If two rules tie, the winner depends on load order, which this change alters.

`base.css` is exempt, because it loads first both before and after the change. That makes three ties against it safe:

- `.faq` vs `.container` (base.css:17)
- `.service > p` vs `p:not([class])` (base.css:12)
- `.work__text > p` vs `p:not([class])` (base.css:12)

The appendix records the pairs checked.

**Load order.**

1. `layout.js` imports `SmoothScroll` (which imports `lenis/dist/lenis.css`), then `globals.css`.
2. Shared component CSS (`Widgets.css`, `Logo.css`, `Showreel.css`) loads when its component is first imported.
3. Each section imports the components it uses before its own `<Name>.css`. A section's CSS therefore comes after any shared CSS it uses.

`globals.css` keeps:

- the Hallmark stamp and the imports
- `.btn*`, `.skip`, `.measured`, `.pill`, `.section-head`, `[data-reveal]`
- the new `.motion-scope { display: contents; }`
- `.wire*` (dead), until the dead-CSS follow-up

`.container` and `.lead` stay in `base.css`, unchanged.

### D3. Markup stays on the server; one small client motion module per section

`<Name>.js` stays a server component. Where the section animates, it wraps its root element's children in `<NameMotion>` from `<Name>.motion.js`. That module:

- is `"use client"`
- renders `<div ref={ref} className="motion-scope">`
- runs one `useGSAP` call with `{ scope: ref }`

Element lookups:

- **Inside the section:** `const q = gsap.utils.selector(ref)`. Triggers and SplitText targets are always passed as elements, `q(sel)[0]` or `q(sel)`, never as selector strings. That way no target depends on how GSAP scopes strings.
- **The section root itself:** always `ref.current.parentElement`. Examples are Nav toggling `is-hidden` on `<header class="nav">`, and `trigger: ".stages"` becoming that element.

Section headings use one shared client module:

- **Location:** `src/sections/shared/Reveal.js`
- **Interface:** `<Reveal as="h2" className?>{text}</Reveal>`
- **Output:** renders the given tag with `data-reveal` (so the `[data-reveal] { line-height: 1.15 }` rule still applies) and a ref
- **Behaviour:** runs the line reveal now at Motion.js:105-116, behind `MQ.motion`
- **Call sites (six):** Stages, Work, Services, Brand, FAQ, Contact
- **Migration:** all six headings move to `<Reveal>` in Phase 1, in the same step that deletes Motion.js:104-116, so no heading animates twice.

### D4. One shared motion module

`src/lib/motion.js` registers `useGSAP`, `ScrollTrigger` and `SplitText` once and exports:

- `gsap`, `ScrollTrigger`, `SplitText`, and `useGSAP` (re-exported from `@gsap/react`)
- `MQ.wide = "(min-width: 60rem) and (min-height: 40rem)"`
- `MQ.motion = "(prefers-reduced-motion: no-preference)"`
- `MQ.reduce = "(prefers-reduced-motion: reduce)"`

Combined queries are written as `` `${MQ.wide} and ${MQ.motion}` ``; this replaces Motion.js:52. Each `*.motion.js` creates its own `gsap.matchMedia()` inside its `useGSAP` callback, and `useGSAP` reverts it on unmount.

Every `*.motion.js` imports from this module, and so do `Showreel.js` and `SmoothScroll.js`. Today:

- plugin registration is repeated three times (Motion.js:8, Showreel.js:9, SmoothScroll.js:8)
- the media queries are typed out at Motion.js:40, 52 and 62, Showreel.js:22 and SmoothScroll.js:14

The CSS `@media (min-width: 60rem) and (min-height: 40rem)` rules stay in CSS, with a comment naming `MQ.wide`.

The refresh after fonts load (Motion.js:194) moves to `SmoothScroll.js`, which already wraps the page and runs once.

### D5. Data lives in the section that renders it

| Data | Today | Moves to |
|---|---|---|
| `stages` | page.js:8-49 | Stages |
| `numbers` | page.js:61-66 | Numbers |
| `marquee` | page.js:70-73 | Marquee |
| `faq` | page.js:75-79 | FAQ |
| `services` and `visuals` | site.js:12-18 and page.js:52-58 | Services (see below) |
| `links` | page.js:68 | Nav |

- `services` and `visuals` merge into one list at the top of `src/sections/Services/Services.js`: `services = [{ title, body, visual: <Strategy /> }, …]`. `visual` holds a JSX element, as today, and the match by position goes away.
- The Footer keeps its own link list (page.js:236-240), because its order (Work, Stages, Services, Our brand, Questions) differs from the nav's. Merging the two lists is follow-up work.

`site.js` keeps `site` (name, email, bookingUrl, showreel) and `bookHref`.

### D6. Behaviour stays the same

This refactor changes no styling or timing. Markup output changes in only two ways:

- Motion's page-wide `<div>` wrapper is removed.
- `display: contents` wrapper divs are added inside each animated section root.

No CSS targets the removed wrapper, and no `>` rule targets a section root's direct children, so neither change alters which elements CSS rules select.

Rules move verbatim and in their current order. Only two are merged: line 210 into line 16 (`.btn--sm`), and line 228 into line 59 (`.board`). Every other duplicate selector stays as separate rules, in order, until the dead-CSS follow-up.

Hard-coded counts are left as they are and recorded as follow-up work: `320vh` for three stages, the `--n` card offsets, and `(i-1)*8` in the showreel.

### D7. Checked with screenshots, not a test framework

0. **Baseline, before any edit.**
   - Run `npm run build`, then `npx next start -p 3123`.
   - Before capturing, press the showreel's Pause button. It loops forever otherwise.
   - In the browser pane at 1280×800, capture these positions:
     - for each of `#top`, `.statement`, `.numbers`, `#work` and each `.work__card`, `#services`, `#brand`, `.marquee`, `#faq`, `#contact`: call `el.scrollIntoView()`, wait 1.5 s, take a screenshot
     - stages at p = 0, 0.5 and 1, where `const s = document.querySelector("#stages")`: `scrollTo(0, s.offsetTop + (s.offsetHeight - innerHeight) * p)`
   - Repeat at 900×800, which is below the 60rem breakpoint.
   - Repeat at 375×812.
   - Repeat at 1280×800 with reduced motion emulated.
1. **Build.** `npm run build` passes, with route `/` static.
2. **Lint.** `node C:/Users/xvsankit/.claude/skills/hallmark/scripts/sloplint.mjs <every .css under src> --genre modern-minimal` reports 0 FAIL.
3. **Compare.** Capture the same positions again. Compare each new screenshot with its baseline by eye, side by side, at full size. Any visible difference fails the check. A refactor that is meant to change nothing does not need a pixel-diff tool. The console shows no errors.
4. **Behaviour checklist.** Screenshots cannot show these, so check each by hand:
   - At 375×812, the phone menu closes when a link is picked.
   - The nav hides on scroll down and returns on scroll up.
   - The showreel's Pause/Play button toggles the reel, and the reel pauses when scrolled off screen.
   - With reduced motion emulated, smooth scrolling is off (Lenis is destroyed).
   - Each heading reveals once, and does not replay on scroll back up.

The stamp and its waivers stay at the top of `globals.css`, which is the entry stylesheet the stamp describes. They are not copied into section files.

No test framework is added.

## Files and phases

| Path | Action |
|---|---|
| `src/lib/motion.js` | create |
| `src/sections/shared/Reveal.js` | create |
| `src/sections/<Name>/<Name>.js` and `.css` | create for each D1 module |
| `src/sections/<Name>/<Name>.motion.js` | create for Nav, Hero, Statement, Numbers, Stages, Work, Services, Brand, Marquee, FAQ and Contact. Footer and Fab do not animate. |
| `src/site.js` | remove `services` (it moves to Services) |
| `src/components/Work.js` | move to `src/sections/Work/Work.js`, and add `Work.css` and `Work.motion.js` |
| `src/components/Widgets.css`, `Logo.css`, `Showreel.css` | create, imported by their components |
| `src/components/Logo.js` | keep; export `LETTERS` (see the Logo note below) and import `Logo.css` |
| `src/components/Showreel.js` | keep; import from `lib/motion.js`, and import `Showreel.css` and `Widgets.css` (it uses `.sw` and `.mini`) |
| `src/components/SmoothScroll.js` | keep; import from `lib/motion.js` and take over the font-load refresh |
| `src/components/Widgets.js` | keep; import `Widgets.css` |
| `src/components/Motion.js` | delete in phase 3 |
| `src/app/page.js` | reduce to what D1 lists |
| `src/app/globals.css` | reduce to what D2 lists |

Each phase ends with `npm run build` passing.

1. **Phase 0:** capture the D7 baseline, and run the D7 lint once to record the starting result.
2. **Phase 1:**
   - Add `lib/motion.js`, `Reveal.js` and the shared CSS files.
   - Cut the shared rules from `globals.css` in the same step that creates their new file.
   - Point `Showreel.js` and `SmoothScroll.js` at `lib/motion.js`.
   - In SmoothScroll's existing `useEffect`, add `document.fonts?.ready.then(() => ScrollTrigger.refresh())`. Delete Motion.js:194 in the same step.
   - Wrap all six headings in `<Reveal>` and delete Motion.js:104-116.
3. **Phase 2, one section per step:**
   - Create the section module and move its CSS and data, cutting that CSS from `globals.css` in the same step.
   - In the same step, delete that section's block from `Motion.js`, so no animation runs twice. Find each block by its comment, not by its line number, because the line numbers shift after Phase 1.
   - Keep `q` (Motion.js:16) and `mm` (Motion.js:39) in Motion.js until Phase 3. Every block uses them, and `mm` is declared inside the Stages block. When Stages moves out, the `const mm = gsap.matchMedia()` line stays behind.
   - After each step, run that section's D7 step 3 comparison and check the console. The build alone does not catch runtime errors.
4. **Phase 3:** delete `Motion.js`, trim `page.js` and `globals.css`, then run D7 steps 1-3.

## Ownership moves

Line numbers are from `Motion.js` today.

| Motion.js lines | Behaviour | New owner |
|---|---|---|
| 18-30, 195 | nav hide on scroll, phone menu close | `Nav.motion.js` (root through `ref.current.parentElement`) |
| 32-49 | active stage from scroll progress (also under reduced motion) | `Stages.motion.js` |
| 118-122 | stage progress bar | `Stages.motion.js` |
| 51-60 | concept cards shrink as the next stacks | `Work.motion.js` |
| 124-141 | Pellin, Norrow and Keelby visual motion | `Work.motion.js` |
| 63-83 | hero title split, entrance, float parallax | `Hero.motion.js` |
| 85-89 | showreel board scale-in | `Hero.motion.js` (see below) |
| 91-102 | statement character scrub | `Statement.motion.js` |
| 104-116 | heading line reveals | `Reveal.js` |
| 143-147 | service cards fly in | `Services.motion.js` |
| 149-152 | numbers fly in | `Numbers.motion.js` |
| 154-169 | brand tile wipe, logo spread | `Brand.motion.js` |
| 171-178 | marquee rows | `Marquee.motion.js` |
| 180-184 | FAQ pop-in | `FAQ.motion.js` |
| 186-190 | contact panel scale | `Contact.motion.js` |
| 194 | refresh after fonts load | `SmoothScroll.js` |

- **Showreel board.** The target is `q(".reel-wrap")[0].firstElementChild`, which is Showreel's root `<figure>`. Hero owns `.reel-wrap`, so it never names a class inside Showreel.
- **Logo letters.** `Logo.js` exports `LETTERS = ["k", "l", "i", "n"]`, placed next to its hand-drawn letter groups. The groups keep their `logo__<letter>` classes, and Logo's markup is unchanged. `Brand.motion.js` and `Showreel.js` build their selectors from `LETTERS`, so the list lives in Logo.js and nowhere else.

## Risks

- **Trigger order.** ScrollTrigger works out start and end positions in creation order. Each section's `useGSAP` runs in its own effect, and React runs child effects in tree order, which is page order. No section uses `pin`, so positions do not depend on order. The refresh after fonts load re-measures everything once the last section has mounted.
- **Hero title visibility.** CSS hides `.hero__title` until JS shows it. Today Motion.js:64 shows it, and that line moves to `Hero.motion.js`. The reduced-motion rule that shows it with no JS animation moves with it, under the D2 cascade rule.
- **Ties between files.** If a moved rule had the same specificity as a rule in a file whose load order changes (D2), its result would depend on load order. The appendix lists the pairs that were checked.

## Follow-up work, not in this change

- Take counts from the data (`320vh`, `--n`, showreel tile offsets): architecture review candidate 3.
- Replace Showreel's `ref.current.toggle` with a reducer: candidate 4.
- Delete dead CSS and tokens, including `.wire*` (globals.css:62-65): the rest of candidate 2.
- Merge the nav and footer link lists once their order is agreed.

## Appendix: where each globals.css rule goes

Line numbers are from `globals.css` today. Comment lines move with the rule that follows them. The exceptions are comments 141, 207 and 309, which introduce blocks that get split: each destination gets its own short comment instead.

| Lines | Rules | Destination |
|---|---|---|
| 1-8 | stamp, waivers, imports | globals.css |
| 10-21 | `.btn*`, `.skip`, `.measured` | globals.css |
| 24-30 | `.nav`, `.nav__bar`, `.nav__mark`, `.nav__links` | Nav.css |
| 33-38 | `.hero*`, `.js .hero__title` | Hero.css |
| 40-41 | `.floats`, `.float` | Hero.css |
| 42 | `.float p, .note p` | split: `.float p` → Hero.css, `.note p` → Stages.css |
| 44 | `.note` | Stages.css (only the stage shot uses `class="note"`) |
| 45 | `.note__who` | Widgets.css (used in Hero's `.float--note` and in Stages) |
| 47-48 | `.sw*` | Widgets.css (used in Hero, Stages and Showreel) |
| 49 | `.specimen` | Stages.css |
| 51-53 | `.mini*` | Widgets.css (used in Stages, Showreel and inside `.browser`) |
| 54-55 | `.chip*` | Stages.css |
| 56-57 | `.sys-*` | Widgets.css (the `SignUp` and `Browser` widgets use them, as does the Stages shot) |
| 59-60 | `.board`, `.board__head` | Showreel.css |
| 62-65 | `.wire*` (dead) | globals.css, until the dead-CSS follow-up |
| 68-69 | `.statement*` | Statement.css |
| 72-94 | `.stages*`, `.stage*`, `.shot*`, `.mark*`, `.toggle` | Stages.css |
| 96-105 | wide `@media` for stages | Stages.css |
| 108-111 | `.marquee*` | Marquee.css |
| 114-122 | `.faq*` | FAQ.css |
| 125-131 | `.contact*` | Contact.css |
| 134-139 | `.footer*` | Footer.css |
| 142-149 | `max-width: 60rem` block | split by section: `.nav__links` → Nav, `.floats` → Hero, `.stage` → Stages, `.faq` → FAQ, `.shot` → Stages, `.contact__panel` → Contact, `.footer` → Footer |
| 151-154 | reduced-motion block | split: `.js .hero__title` → Hero.css, `.nav` → Nav.css |
| 155 | `[data-reveal]` | globals.css |
| 158-159 | `.logo`, `.logo__dot` | Logo.css |
| 160-161 | `.nav__mark`, `.nav__mark .logo` | Nav.css |
| 162 | `.footer__mark .logo` | Footer.css |
| 165-183 | `.brand*`, `.tile*`, `.poster*`, `.card*`, brand `@media` | Brand.css |
| 186-204 | `.reel*`, no-script rule | Showreel.css |
| 208-209 | `.nav:focus-within`, `.nav__bar` | Nav.css |
| 210 | `.btn--sm` radius | globals.css, merged into line 16 |
| 211-215 | `.nav__menu*` | Nav.css |
| 216 | `max-width: 60rem` block | split: `.nav__menu` → Nav.css, `.contact__panel` → Contact.css |
| 218-219 | `.hero`, `.hero::before` | Hero.css |
| 220 | `.pill` | globals.css |
| 221 | `.float` | Hero.css |
| 222 | `.float .ui` | Hero.css |
| 223-227 | `.float--*` | Hero.css |
| 228 | `.board` | Showreel.css, merged with 59 |
| 230 | `.statement` | Statement.css |
| 232-246 | `.ui*`, `.bars*`, `.line*`, `.cal*` | Widgets.css |
| 248-252 | `.numbers*`, `.number*` | Numbers.css |
| 254 | `.section-head` | globals.css |
| 255-262 | `.services`, `.bento`, `.service*` | Services.css |
| 264-272 | `.orbit*`, `.icons*` | Widgets.css (`Strategy` and `Marks` widgets) |
| 273 | `.stack` | Services.css |
| 274-284 | `.browser*`, `.code*` | Widgets.css (`Browser` and `Code` widgets) |
| 286-289 | `.stages__head`, `.stages__track`, `.shot--system .bars span` | Stages.css |
| 291-296 | `.faq*` | FAQ.css |
| 298 | `.fab` | Fab.css |
| 299-301 | `.footer*` | Footer.css |
| 302-307 | `max-width: 40rem` block | split: `.numbers__grid`, `.number` → Numbers; `.bento`, `.service` → Services; `.footer__mail` → Footer; `.nav__bar` → Nav |
| 310-311 | `.reel-wrap` | Hero.css |
| 312-313 | lighting selector lists | split per section: Statement, Numbers, Services, FAQ |
| 314-315 | `.stages__pin` lighting | Stages.css |
| 316 | `.contact__panel` lighting | Contact.css |
| 317-320 | `.marquee` lighting | Marquee.css |
| 323-383 | `.work*`, `.pv*` and their `@media` | Work.css |

**Cross-file pairs checked.** Each moved rule that touches an element also styled from another file is more specific than the other rule or sets different properties:

- `.float .ui` (0,2,0) beats `.ui` (0,1,0).
- `.browser .mini` beats `.mini`. Both are in Widgets.css.
- `.card .measured` and `.contact__panel .lead` beat `.measured` and `.lead`.
- `.card p` (0,1,1) beats `.measured` (0,1,0) on the business card's email line.
- `.service:last-child .code` beats `.code`.
- `.nav__mark .logo`, `.footer__mark .logo`, `.tile--logo .logo`, `.tile--motion .logo`, `.card .logo` and `.reel__logo .logo` beat `.logo`.
- `.tile--logo .logo__dot` beats `.logo__dot`.
- `.float p` (0,1,1) beats `.ui__label` (0,1,0) on the chart labels inside the hero floats.
- No check needed: `.browser .mini` vs `.mini` (same file), and the three base.css pairs in D2 (base.css loads first).
- `.shot--system .bars span` beats `.bars span`.
- `.contact__panel h2` sets `font-size` and `max-width`. `[data-reveal]` sets only `line-height`.
