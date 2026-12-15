# Goldfish Review Report

**Target:** `C:/Users/xvsankit/Downloads/Website Agency/site/docs/design/section-modules.md` (`1-114`, full file; the file has 114 lines)

**Round:** 1 | **Standard:** `implementation-readiness-standard.md`

## Reviewer Status

| Reviewer | Status |
| --- | --- |
| `implementation_readiness` | completed (3 Blockers, 6 Majors, 7 Nits raw) |
| `codebase_details` | completed (0 Blockers, 8 Majors, 6 Nits raw) |

After deduplication there are 17 findings: 4 Blockers, 7 Majors and 6 Nits. When both reviewers raised the same issue, the report uses the higher severity. One finding (`codebase_details-1-1`) was raised from Major to Blocker because it hides the hero title from reduced-motion users. Both reviewers say the design is **not ready to implement**.

**Citations both reviewers confirmed as correct:**
- Every row of the ownership table (lines 85-100).
- Motion.js 8, 14-198, 40/52/62, 64, 86, 194 and 195.
- page.js 8-49, 52-58, 61-66, 68, 70-73, 75-79, 83 and 236-240.
- site.js 12-18, Showreel.js 9 and 35, SmoothScroll.js 8.
- globals.css 36, 97, 152 and 337.
- No section uses `pin`.
- The versions: Next 16.5.1 and gsap ^3.15.1.

## Prioritized Findings (Blockers -> Major -> Nits)

### implementation_readiness-1-1: Footer reusing `links` changes the rendered order - Severity: Blocker
* **Reviewer Lens:** `implementation_readiness`, `codebase_details` (as Major)
* **Affected Scope:** Lines 60, 66
* **Discrepancy Description**: `links` (page.js:68) is ordered Work, Services, Our brand, Stages, Questions. The footer (page.js:236-240) is ordered Work, Stages, Services, Our brand, Questions. If the Footer maps `links`, the footer order changes. That contradicts D6 ("changes no markup output") and fails the D7 screenshot check.
* **Rationale & Recommendation**: Choose one option and write it down. Either keep the footer's own literal list, or accept the new order and list it as an exception in D6.

### implementation_readiness-1-2: No file list and no migration phases - Severity: Blocker
* **Reviewer Lens:** `implementation_readiness`, `codebase_details` (as Major)
* **Affected Scope:** Lines 21-23, 79-102
* **Discrepancy Description**: The plan never lists the files to create, modify, move or delete. Open questions:
  - Does `src/components/Work.js` move to `src/sections/Work/`?
  - Do Logo.js, Showreel.js, Widgets.js and SmoothScroll.js stay in `src/components/`?
  - Is `src/sections/shared/` a real section folder?
  - Is the migration one change, or one section at a time? If it is one section at a time, each step must delete the matching Motion.js block, otherwise that animation runs twice.
* **Rationale & Recommendation**: Add a file table with one action per path. It should cover all 13 sections, `shared/Reveal.js`, `lib/motion.js`, page.js, globals.css, site.js, Logo.js, Showreel.js, SmoothScroll.js, Work.js, and the deletion of Motion.js. Then add phases:
  1. Create `lib/motion.js` and update its importers.
  2. Move one section per step, removing its Motion.js block and moving its CSS in the same step.
  3. Delete Motion.js and its wrapper.

  `npm run build` must pass at the end of each phase.

### implementation_readiness-1-3: Many globals.css rules have no stated owner - Severity: Blocker
* **Reviewer Lens:** `implementation_readiness`, `codebase_details` (M3, M8)
* **Affected Scope:** Lines 27-29
* **Discrepancy Description**: "Every rule for that section's selectors" leaves these rules without a home:
  - **Selector lists that span sections:** `.float p, .note p` (42), `.stage, .faq` (145), `.statement, .numbers, .services, .faq` and the matching `::before` list (312-313), `.numbers__grid, .bento` and `.service, .number` (303-304).
  - **Media blocks that mix sections:** 142-149, 151-154, 216 and 302-307.
  - **Shared classes missing from the keep list:** `.measured`, `.sys-row`, `.sys-input`, `.note__who`, `.logo`, `.logo__dot`, and the `.ui__*`/`.cal` widget family.
  - **CSS for components that are not sections:** Showreel (`.board`, `.reel*`: 59-60, 185-204, 228) and Work (322-383).
  - **Widget CSS used only by Services:** `.orbit`, `.icons`, `.browser`, `.code`, `.stack`.
  - **Dead rules:** `.wire*` (62-65).
* **Rationale & Recommendation**: Add a table that maps each globals.css selector or line range to its destination file. Name homes for the Logo and Showreel CSS, for example `src/components/Logo.css` and `src/components/Showreel.css`. State the split rule: a selector list is split into per-owner copies with the same declarations, in their original position. Say that `.wire*` stays in globals.css until the follow-up work.

### codebase_details-1-1: The import-order argument is backwards for rules that stay global - Severity: Blocker (raised from Major)
* **Reviewer Lens:** `codebase_details`, `implementation_readiness` (Nits 5 and 6)
* **Affected Scope:** Lines 29, 31, 66, 107
* **Discrepancy Description**: Section CSS loads after globals.css, so it beats any global rule of equal specificity, including global rules that come *later* than the section rule today. Following the plan literally causes these breaks:
  - **Hero title under reduced motion:** `@media (prefers-reduced-motion: reduce) { .js .hero__title { visibility: visible } }` (151-154) stays global. It then loses to `.js .hero__title { visibility: hidden }` (36), which moves to Hero.css. Under reduced motion no script shows the title, so it stays hidden.
  - **Nav transition:** `.nav { transition: none }` in the same block loses to Nav.css.
  - **Backgrounds:** the "shared lighting" rules for `.marquee` (317) and `.contact__panel` (316) lose to the base values at 108 and 126, so the Marquee and Contact backgrounds change.
  - **Responsive overrides:** the `max-width` overrides at 142-149, 216 and 302-307 lose the same way.
  - **Duplicate merging:** `.js .stages__head` at 99 (inside a media block) loses today to line 287. A naive merge that puts 99 after 287 changes the layout.
  - **Stale wording:** line 107 says the hero rule and its fallback stay "in globals.css", which is the setup that breaks.
* **Rationale & Recommendation**: State that every media-query and lighting rule for a section's selectors moves into that section's CSS, after its base rules, in today's order. Merged duplicates keep each property's winning value. Narrow "shared lighting rules" to the selector lists that really span sections. Reword line 107: the hide rule and its reduced-motion fallback move to Hero.css together.

### implementation_readiness-1-4: `MQ` exports do not cover the queries they claim to replace - Severity: Major
* **Reviewer Lens:** `implementation_readiness`, `codebase_details`
* **Affected Scope:** Lines 46-49
* **Discrepancy Description**: The exports do not match the existing queries:
  - Showreel.js:22 and SmoothScroll.js:14 test `(prefers-reduced-motion: reduce)` with `.matches`, the opposite of `MQ.motion`.
  - Motion.js:52 uses a combined wide-and-motion query, which neither export covers alone.
* **Rationale & Recommendation**: Add `MQ.reduce` (or specify `!matchMedia(MQ.motion).matches`). Define how the line 52 query is built: `` `${MQ.wide} and ${MQ.motion}` `` or a new `MQ.wideMotion`.

### implementation_readiness-1-5: `<Reveal>` interface undefined; `data-reveal` may be lost - Severity: Major
* **Reviewer Lens:** `implementation_readiness`, `codebase_details`
* **Affected Scope:** Line 39
* **Discrepancy Description**: The design does not say:
  - which props `Reveal` takes besides `as`
  - where the ref goes
  - whether it runs only under `MQ.motion`
  - whether it still renders `data-reveal`

  The last point matters because globals.css:155 `[data-reveal] { line-height: 1.15 }` is kept global. If the attribute is dropped, the line height of all six headings changes. Work.js:67 also uses `data-reveal` and is not mentioned.
* **Rationale & Recommendation**: Give the signature, for example `Reveal({ as: Tag = "h2", children, ...rest })`, rendering `<Tag ref={ref} data-reveal {...rest}>`. It uses `useGSAP` with `{ scope: ref }` inside `mm.add(MQ.motion)`. List the six call sites: page.js 140, 167, 183, 203, 217 and Work.js:67.

### implementation_readiness-1-6: `.motion-scope { display: contents }` has no CSS home - Severity: Major
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** Lines 29, 35
* **Discrepancy Description**: D3 depends on this rule, but no file is given that holds it.
* **Rationale & Recommendation**: Add it to the globals.css keep list, or set it with an inline `style`.

### implementation_readiness-1-7: Root-element access and the board target are ambiguous - Severity: Major
* **Reviewer Lens:** `implementation_readiness`, `codebase_details` (Nits 3 and 4)
* **Affected Scope:** Lines 37, 91
* **Discrepancy Description**: Two gaps:
  - **Line 37** covers only triggers. Nav.motion.js also needs the root `.nav` element as a *target* for `classList.toggle` (Motion.js:19-24), and a scoped `q(".nav")` cannot find it. Several other sections trigger on their own root too: `.hero`, `.statement`, `.numbers`, `.marquee`, `.faq`, `.contact`.
  - **Line 91**'s "wrapper's child" could mean `.reel-wrap` or the `display: contents` div.
* **Rationale & Recommendation**: Reword line 37: any use of the section's own root, as trigger or target, goes through `ref.current.parentElement`. Name the exact board lookup, for example `q(".reel-wrap")[0].firstElementChild`.

### implementation_readiness-1-8: Merged services data shape is unclear - Severity: Major
* **Reviewer Lens:** `implementation_readiness`, `codebase_details` (as Nit)
* **Affected Scope:** Line 59
* **Discrepancy Description**: `{ title, body, Visual }` suggests a component type, but today's visuals are JSX elements. The "Motion design" entry is also an inline composite (`.stack` with LineChart and Calendar, page.js:55). The design does not say where the list lives either.
* **Rationale & Recommendation**: State `visual: <element>` (or define a `MotionVisual` component) and say the list is a const in `src/sections/Services/Services.js`. Delete the comment at page.js:51.

### implementation_readiness-1-9: Verification tools and procedure are not specified - Severity: Major
* **Reviewer Lens:** `implementation_readiness`, `codebase_details` (as Nit)
* **Affected Scope:** Lines 72-75
* **Discrepancy Description**: The checks in D7 cannot be run as written:
  - `sloplint` is not in package.json and has no script.
  - No screenshot tool is named, and none is installed.
  - Nothing says to take the baseline screenshots before any code changes.
  - Scroll positions are not defined precisely.
* **Rationale & Recommendation**: Give the exact `sloplint` command and where it comes from. Name the screenshot method. Make "capture baseline" step 0. Define each position as a pixel offset, or as `scrollIntoView` plus a progress value.

### codebase_details-1-2: The skip link, `<main>` and the removed Motion root div have no owner - Severity: Major
* **Reviewer Lens:** `codebase_details`, `implementation_readiness` (as Nit)
* **Affected Scope:** Lines 21, 66
* **Discrepancy Description**: Three pieces of markup are not covered:
  - The skip link `a.skip` (page.js:84) belongs to no module.
  - `<main id="main">` (page.js:102/227) belongs to no module either.
  - Removing Motion's outer `<div>` (Motion.js:200) is a markup change, but D6 does not list it.
* **Rationale & Recommendation**: State that the skip link and `<main>` stay in page.js, with Fab and Footer outside `<main>` as they are today. Add the removed root div to the D6 exceptions.

### implementation_readiness-1-10: `.container` and `.lead` are listed under globals.css - Severity: Nit
* **Reviewer Lens:** `implementation_readiness`, `codebase_details`
* **Affected Scope:** Line 29
* **Discrepancy Description**: Both rules are in base.css (lines 17 and 10), which globals.css imports.
* **Rationale & Recommendation**: Say they stay in base.css.

### codebase_details-1-3: Import-order statement is inaccurate - Severity: Nit
* **Reviewer Lens:** `codebase_details`
* **Affected Scope:** Line 31
* **Discrepancy Description**: layout.js:2 imports SmoothScroll, which loads `lenis/dist/lenis.css` before globals.css (layout.js:4). So globals.css is not imported first.
* **Rationale & Recommendation**: Say "before any section CSS" instead of "first".

### implementation_readiness-1-11: `LETTERS` does not centralise the letter list - Severity: Nit
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** Line 102
* **Discrepancy Description**: Logo.js hard-codes its four `<g>` groups, so the list would still live in two places. The `(i - 1.5) * 28` offset (Motion.js:162) also depends on the letter order.
* **Rationale & Recommendation**: Render Logo's groups from `LETTERS`, or reword the claim.

### implementation_readiness-1-12: `useGSAP` import source and per-module `matchMedia` are not stated - Severity: Nit
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** Lines 43-49
* **Discrepancy Description**: The design does not say whether `*.motion.js` files import `useGSAP` from `@gsap/react` or from `lib/motion.js`. It also does not say that each module creates its own `gsap.matchMedia()`, which replaces today's shared `mm` (Motion.js:39). Stages needs two conditions: `MQ.wide` and `MQ.motion`.
* **Rationale & Recommendation**: State both.

### implementation_readiness-1-13: Scoping of string triggers is not addressed - Severity: Nit
* **Reviewer Lens:** `implementation_readiness`, `codebase_details` (listed as unverified)
* **Affected Scope:** Lines 35-37
* **Discrepancy Description**: String triggers (`.bento`, `.brand__grid`, `.tile--motion`, `.pv--norrow`) and `SplitText.create` targets rely on `useGSAP` scoping, which neither reviewer confirmed.
* **Rationale & Recommendation**: Pass triggers as elements from `q(...)[0]`, or confirm the scoping against the GSAP docs.

### codebase_details-1-4: Child-combinator risk is already settled - Severity: Nit
* **Reviewer Lens:** `codebase_details`
* **Affected Scope:** Line 108
* **Discrepancy Description**: The risk the design describes does not occur in today's CSS:
  - No `>` rule in globals.css targets the direct children of a section root. The only ones are `.reel__stage > *`, `.service > p`, `.work__text > p` and `.orbit > span`, all deeper than the wrapper.
  - `.marquee__row + .marquee__row` still matches because the rows stay siblings inside a single wrapper.
* **Rationale & Recommendation**: Replace the open risk with the verified result.

## Not checked by either reviewer
- No build was run and no rendering was checked.
- `jsconfig.json` was not checked for whether the `@/` alias covers `src/sections` and `src/lib`.
- Next 16's CSS ordering docs were not checked.
- GSAP's scoping of string `trigger` values was not confirmed.
- `tokens.css` was not opened by `codebase_details`.
