# Goldfish Review Report (Round 2)

**Target:** `C:/Users/xvsankit/Downloads/Website Agency/site/docs/design/section-modules.md` (lines 1-301, full file)

Both reviewers were fresh. They had only the target, their persona and standard, and the GoldfishContext (`src/app/*`, `src/site.js`, `src/components/*.js`, `package.json`). Neither was given the round 1 report.

## Reviewer Status

| Reviewer | Status |
| --- | --- |
| `implementation_readiness` | completed (0 Blockers, 5 Majors, 4 Nits as reported) |
| `codebase_details` | completed (0 Blockers, 5 Majors, 6 Nits as reported) |

Severities are given exactly as each reviewer reported them. Where both reviewers raised the same issue, the finding is listed once and shows both severities.

**What both reviewers confirmed is accurate:**
- every Motion.js line reference (8, 14-198, 40, 52, 62, 64, 86, 105-116, 125-141, 161-169, 194, 195, and every ownership-table row)
- Showreel.js:9 and :22, SmoothScroll.js:8 and :14
- page.js:8-49, 52-58, 61-79, 83 and 236-240
- site.js:12-18
- every globals.css range in the appendix, apart from the overlaps listed below
- the six Reveal call sites
- that no section uses `pin`
- the stack versions in package.json
- the specificity and property claims of each pair already listed at lines 294-300

## Prioritized Findings (Blockers -> Major -> Nits)

No Blockers.

### codebase_details-2-1: The cross-file tie rule is broken, and the checked list misses ties. Severity: Major (codebase_details: Major; implementation_readiness: Major)
* **Reviewer Lens:** `codebase_details`, `implementation_readiness`
* **Affected Scope:** Lines 73, 225, 292-300
* **Discrepancy Description**: Line 73 says a moved rule must never tie with a rule in another file that sets the same property on the same element. These ties exist:
  - `.faq` `max-width` (globals.css:291, 0,1,0, moving to FAQ.css) ties with `.container` `max-width` (base.css:17, 0,1,0). Both match `<section class="faq container">` at page.js:202.
  - `.service > p` `max-width` (globals.css:259, 0,1,1, moving to Services.css) ties with `p:not([class])` `max-width` (base.css:12, 0,1,1).
  - `.work__text > p` `max-width` (globals.css:329, 0,1,1, moving to Work.css) ties with the same base.css:12 rule.

  None of them changes the rendering, because base.css loads through globals.css:8 and so always comes before section CSS. But the "must never" rule fails as written.
* **Rationale & Recommendation**: Reword line 73 so that it forbids only ties between files whose relative order changes: section CSS against the rules left in globals.css, or against Widgets.css, Logo.css and Showreel.css. Add the three base.css pairs to the checked list and note that they are safe because base.css loads first.

### codebase_details-2-2: Appendix rows overlap, and two of them give conflicting destinations. Severity: Major (codebase_details: Major; implementation_readiness: Nit)
* **Reviewer Lens:** `codebase_details`, `implementation_readiness`
* **Affected Scope:** Lines 267-272
* **Discrepancy Description**:
  - Row "208-216 → Nav.css" includes line 210, which row 268 sends to globals.css (`.btn--sm`).
  - The same row includes line 216, which row 269 splits so that part goes to Contact.css.
  - Row "218-219, 221-227" includes line 222, which also has its own row (same destination, so this one is harmless).
* **Rationale & Recommendation**: Use ranges that do not overlap: "208-209, 211-215" for row 267 and "218-219, 221, 223-227" for row 270.

### codebase_details-2-3: The D2 keep list leaves out `.wire*`, which the appendix keeps. Severity: Major (codebase_details: Major; implementation_readiness: Nit)
* **Reviewer Lens:** `codebase_details`, `implementation_readiness`
* **Affected Scope:** Lines 77-81, 182, 193, 231, 251
* **Discrepancy Description**: The keep list at lines 77-81 leaves out `.wire*` (globals.css:62-65). Appendix row 251 keeps it, and the follow-up at line 231 defers its deletion. Read literally, "reduce to what D2 lists" (lines 182 and 193) deletes it now.
* **Rationale & Recommendation**: Add `.wire*` (dead, kept until the follow-up) to the D2 keep list.

### codebase_details-2-4: Widgets.css receives single-section selectors, against D2 rule 1, and Showreel depends on it without importing it. Severity: Major (codebase_details: Major; implementation_readiness: Major)
* **Reviewer Lens:** `codebase_details`, `implementation_readiness`
* **Affected Scope:** Lines 53-56, 245-249, 279
* **Discrepancy Description**:
  - `.note` and `.note p` (globals.css:42, 44) match only Stages (page.js:16). The hero float uses `float--note` (page.js:118), so only `.note__who` is shared. Line 246's claim "used in Hero and Stages" is wrong.
  - `.chip*` (globals.css:54-55) is used only in Stages (page.js:43).
  - `.stack` (globals.css:273) is used only in Services (page.js:55).
  - `.sw*` and `.mini*` are also rendered by Showreel.js:81 and :83, so row 247's "Hero, Stages" is incomplete. Showreel never imports Widgets.js, so its styling depends on another module loading Widgets.css (implementation_readiness).
* **Rationale & Recommendation**: Either apply rule 1 (`.note`, `.note p` and `.chip*` to Stages.css, `.stack` to Services.css), or define Widgets.css as shared widget primitives as an explicit exception and have Showreel.js import Widgets.css. Fix the usage notes in rows 246 and 247.

### codebase_details-2-5: Wrong file named for the Lenis CSS import. Severity: Major (codebase_details: Major; implementation_readiness: Nit)
* **Reviewer Lens:** `codebase_details`, `implementation_readiness`
* **Affected Scope:** Line 75
* **Discrepancy Description**: `layout.js` does not import `lenis/dist/lenis.css`. SmoothScroll.js:6 does, and layout.js imports SmoothScroll at line 2 and then `./globals.css` at line 4. The effective order is the same.
* **Rationale & Recommendation**: Write "layout.js imports SmoothScroll.js (which imports `lenis/dist/lenis.css`) and then `globals.css`."

### implementation_readiness-2-1: Phase 2 makes the section headings animate twice. Severity: Major
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** Lines 98-104, 187-192, 209
* **Discrepancy Description**: Motion.js:105-116 runs `q("[data-reveal]")` across the whole page and is shared by six sections, so it is not "that section's block". Once the first section's heading becomes `<Reveal>`, which still renders `data-reveal`, Motion.js also matches it. Motion's parent effect runs after Reveal's child effect, so the heading is split and animated a second time. The build still passes, so the phase checkpoint does not catch it.
* **Rationale & Recommendation**: Say when lines 104-116 leave Motion.js. Either switch all six headings to `<Reveal>` in one dedicated step and delete 104-116 in that step, or narrow Motion's selector during the transition (for example `[data-reveal]:not([data-reveal-owned])`).

### implementation_readiness-2-2: The `LETTERS` mapping in Logo.js is left undesigned. Severity: Major (implementation_readiness: Major; codebase_details: Nit)
* **Reviewer Lens:** `implementation_readiness`, `codebase_details`
* **Affected Scope:** Line 219
* **Discrepancy Description**: Logo.js:6-23 renders four `<g>` groups with different shapes, and `logo__dot` sits inside `logo__i`. Rendering the groups "by mapping over" `LETTERS` needs a per-letter shape structure that the doc does not specify. If it is built wrong, the SVG output changes, which D6 forbids.
* **Rationale & Recommendation**: Specify the structure, for example `SHAPES = { k: …, l: …, i: …, n: … }` rendered with `LETTERS.map`, with the dot kept inside `i`. Or keep the markup as it is and only export `LETTERS` for building selectors.

### implementation_readiness-2-3: The screenshot check cannot be carried out as written. Severity: Major
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** Lines 157-166
* **Discrepancy Description**:
  - "They match the baseline" names no diff tool or tolerance, and "the browser pane" is not a defined tool.
  - The `#top` capture includes the Showreel timeline, which repeats forever (Showreel.js:26, `repeat: -1`), so two runs will not match.
  - `stagesTop` and `stagesHeight` are not defined.
  - Lenis smoothing (`lerp: 0.09`) affects scroll timing under normal motion.
  - The `max-width: 60rem` blocks (globals.css:142-149, 216) are not exercised at 1280 or 375 alone.
* **Rationale & Recommendation**:
  - Name the capture tool (for example Playwright `page.screenshot`) and a pixel-diff threshold.
  - Pause or seek the showreel before capturing.
  - Give concrete scroll expressions (for example `document.querySelector('.stages').offsetTop`).
  - Optionally add a viewport between 40rem and 60rem wide, and a no-JS capture for globals.css:204.

### codebase_details-2-6: The Logo cross-file pair list is incomplete. Severity: Nit
* **Reviewer Lens:** `codebase_details`
* **Affected Scope:** Line 298
* **Discrepancy Description**: `.tile--motion .logo` (globals.css:182) is missing from the list of rules that beat `.logo`. `.tile--logo .logo__dot` (globals.css:173, 0,2,0, in Brand.css) against `.logo__dot` (globals.css:159, 0,1,0, `fill`, in Logo.css) is not listed. Both win on specificity.
* **Rationale & Recommendation**: Add both pairs for completeness.

### codebase_details-2-7: The `.float p` against `.ui__label` pair is missing. Severity: Nit
* **Reviewer Lens:** `codebase_details`
* **Affected Scope:** Lines 292-300
* **Discrepancy Description**: `.float p` (globals.css:42, 0,1,1, moving to Hero.css) overrides `font-size` and `color` on `.ui__label` (globals.css:233, 0,1,0, moving to Widgets.css) inside the hero charts (page.js:115-116, Widgets.js:7 and 18). It wins on specificity but is not listed.
* **Rationale & Recommendation**: Add it to the checked pairs.

### codebase_details-2-8: Load order of the shared CSS files is not stated. Severity: Nit
* **Reviewer Lens:** `codebase_details`
* **Affected Scope:** Lines 63, 73
* **Discrepancy Description**: The doc never says where Widgets.css, Logo.css and Showreel.css load relative to section CSS. The reviewer found no tie between them today.
* **Rationale & Recommendation**: State that this order is not fixed and that the check for ties against these files was done.

### codebase_details-2-9: Ties inside one destination file need their order kept. Severity: Nit
* **Reviewer Lens:** `codebase_details`
* **Affected Scope:** Lines 68-71, 151
* **Discrepancy Description**: Two pairs tie inside the file they move to, and the later rule wins today:
  - `.nav.is-hidden` (globals.css:25) against `.nav:focus-within` (globals.css:208): both 0,2,0, both set `transform`.
  - `.js .stages__head` in the wide `@media` (globals.css:99) against globals.css:287: both 0,2,0, both set `grid-template-columns`.

  The D6 merge of duplicates must keep this order.
* **Rationale & Recommendation**: Name both pairs next to the hero-title example.

### codebase_details-2-10: Comment lines are not mapped in the appendix. Severity: Nit (codebase_details: Nit; implementation_readiness: Nit)
* **Reviewer Lens:** `codebase_details`, `implementation_readiness`
* **Affected Scope:** Lines 234-290
* **Discrepancy Description**: The comment lines at globals.css 23, 32, 67, 71, 107, 113, 124, 133, 141, 157, 164, 185, 207, 309 and 322 are in no row. Every rule line is covered.
* **Rationale & Recommendation**: Add one sentence saying that section comments move with the rule that follows them.

### codebase_details-2-11: The list of Work.js internals is incomplete. Severity: Nit
* **Reviewer Lens:** `codebase_details`
* **Affected Scope:** Line 11
* **Discrepancy Description**: The list leaves out `.work__card` (Motion.js:53) and `.work__visual` (Motion.js:125).
* **Rationale & Recommendation**: Add them.

### implementation_readiness-2-4: Wording problems in the files table and phases. Severity: Nit
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** Lines 179, 188, 193
* **Discrepancy Description**: Line 179 says Widgets.js is edited "as D4 and the Logo note describe", but neither applies; its only change is `import "./Widgets.css"`. Phase 1 adds the shared CSS files without saying whether their rules are cut from globals.css then or only in the Phase 3 trim.
* **Rationale & Recommendation**: Say "cut from globals.css in the same step" for Phases 1 and 2, and narrow the Phase 3 trim to whatever is left. Correct the Widgets.js note.

## Not checked by either reviewer

- How Next 16 orders CSS chunks between layout CSS and page or client-component CSS (the assumption at line 63).
- Whether a `gsap.matchMedia()` created inside `useGSAP` is reverted on unmount (line 115).
- How the `display: contents` wrappers behave at runtime, for example with sticky positioning in Stages.
