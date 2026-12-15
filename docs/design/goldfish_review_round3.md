# Goldfish Review Report: Round 3

**Target:** `C:/Users/xvsankit/Downloads/Website Agency/site/docs/design/section-modules.md` (`1-337`)

Both reviewers started fresh and did not see any earlier round report. Their baseline was `site/src` (app/page.js, layout.js, globals.css, tokens.css, base.css, site.js, components/*.js) and `site/package.json`. Each finding keeps the severity its reviewer gave it. Where both reviewers raised the same issue, the entry lists both severities.

## Reviewer Status

| Reviewer | Status |
| --- | --- |
| `implementation_readiness` | completed |
| `codebase_details` | completed |

**Totals after deduplication:** 1 Blocker, 7 Major, 5 Nit (13 findings).

## Prioritized Findings (Blockers -> Major -> Nits)

### codebase_details-3-1: Wrong reason for the `.float p` / `.ui__label` pair - Severity: Blocker (codebase_details), Nit (implementation_readiness)
* **Reviewer Lens:** `codebase_details`, also `implementation_readiness` (its Nit 1)
* **Affected Scope:** `Lines 334`
* **Discrepancy Description:** The doc says the two rules "style different elements". In fact `LineChart` and `BarChart` render `<p className="ui__label">` (Widgets.js:7, 18) inside `.float` divs (page.js:115-116). Both rules match those elements, and both set `font-size` and `color`.
* **Rationale & Recommendation:** The computed result does not change, because `.float p` (0,1,1) beats `.ui__label` (0,1,0). But the stated reason is false, and a reader who trusts it could edit either rule unsafely. codebase_details rates any contradiction of the code as a Blocker, while implementation_readiness rates it a Nit. Fix: reword the bullet to "`.float p` (0,1,1) beats `.ui__label` (0,1,0) on the chart labels inside `.float--line` and `.float--bars`."

### codebase_details-3-2: The appendix breaks D2 rule 1 by sending single-section rules to Widgets.css - Severity: Major
* **Reviewer Lens:** `codebase_details`
* **Affected Scope:** `Lines 53-57, 273, 274, 276, 278, 307, 311, 313`
* **Discrepancy Description:** D2 allows Widgets.css only for rules used by two or more sections, yet the appendix sends these single-section rules there:
  * `.cal*` (globals.css:244-246): Services only
  * `.ui__title`, `.ui--form`, `.ui--form .mini` (235-237): Stages only
  * `.orbit*`, `.icons*` (264-272): Services only
  * `.browser*`, `.code*` (274-284): Services only
  * `.sys-input` (56): Stages only
  * `.mini--off` (53): Stages only
  * `.sw--paper` (48): Stages only

  The reverse problem also exists. `.note__who` and `.sw*` go to Widgets.css, but Widgets.js does not render either of them.
* **Rationale & Recommendation:** The implementer gets two contradictory instructions for about 40 lines of CSS. Fix: reword rule 2 to "rules for classes rendered by a shared component go to that component's CSS whatever their use count; other multi-section rules go where the appendix lists them", and name `.note__who`, `.sw*`, `.sys-row` and `.mini*` as explicit exceptions.

### implementation_readiness-3-1: Phase 2 can break Motion.js at runtime, and the build will not catch it - Severity: Major
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** `Lines 216-218, 225-229`
* **Discrepancy Description:** `const mm = gsap.matchMedia()` is declared at Motion.js:39, inside the Stages block (32-49). The Work and Hero blocks use it at lines 52 and 62, and every block uses `q` (line 16). Phase 2 sets no section order. If Stages moves first, the page throws a ReferenceError and every remaining animation stops. The hero title then stays hidden. `npm run build` still passes. The doc also never says that its "today" line numbers shift after Phase 1 deletes lines 104-116.
* **Rationale & Recommendation:** Fix: state that Motion.js keeps `q` and `mm` (lines 16 and 39) until Phase 3, fix the Phase 2 section order, and note that the cited line numbers shift after Phase 1.

### implementation_readiness-3-2: The only check inside each phase is the build - Severity: Major
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** `Lines 208-219`
* **Discrepancy Description:** The screenshot comparison and lint run only in Phase 3, after about 13 Phase 2 steps. A build cannot catch runtime errors, cascade regressions or an animation that runs twice.
* **Rationale & Recommendation:** The standard requires each phase to leave the code testable. Fix: after each Phase 2 step, run D7 step 3 for that section's positions at 1280×800 and check that the console is clean.

### implementation_readiness-3-3: The file list is incomplete - Severity: Major
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** `Lines 159, 193-206`
* **Discrepancy Description:** D5 removes `services` from `src/site.js`, but `src/site.js` is not in the Files table. The row "create for each D1 module" implies `Footer.motion.js` and `Fab.motion.js`, yet nothing gives those sections an animation.
* **Rationale & Recommendation:** Fix: add `src/site.js | modify: remove services`, and list the motion files explicitly (Nav, Hero, Statement, Numbers, Stages, Work, Services, Brand, Marquee, FAQ, Contact), with none for Footer and Fab.

### implementation_readiness-3-4: Duplicate-rule merges are left to the implementer's judgement - Severity: Major
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** `Line 170` and appendix `lines 297, 305`
* **Discrepancy Description:** D6 says duplicates "are merged" where the result is the same, but the appendix names only two merges (210→16 and 228→59). Other duplicates also end up in a single file: `.nav__bar` 26/209, `.float` 41/221, `.footer` 134/299, `.faq*` 114-122/291-296, `.marquee` 108/317, `.contact__panel` 126/316 and `.stages__head` 73/286. Some of these depend on declaration order, for example `padding-block` versus `padding-bottom` on `.footer`.
* **Rationale & Recommendation:** Fix: either list every required merge in the appendix, or state "no merges except 210→16 and 228→59; all other rules move verbatim, in order".

### implementation_readiness-3-5: The lint step has no baseline and no plan for the waivers - Severity: Major
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** `Line 186` (and the waivers that stay in globals.css, `line 96`)
* **Discrepancy Description:** The waiver comments ("theme surfaces" and "theme motion") stay in globals.css, but the glow and motion CSS moves to the section files. If sloplint checks each file on its own, those files could FAIL. Nothing records whether today's globals.css already passes. The reviewer could not inspect sloplint.mjs.
* **Rationale & Recommendation:** Fix: run the lint in Phase 0 and record the result, and state whether the waiver lines are copied into each section CSS that holds glow or motion rules.

### implementation_readiness-3-6: The test plan does not cover the interactive behaviour that moves - Severity: Major
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** `Lines 176-187`
* **Discrepancy Description:** Still screenshots do not exercise:
  * the phone menu closing when a link is picked, and its listener being cleaned up (Motion.js:27-30, 195)
  * the nav coming back on scroll up
  * the showreel Pause/Play button and pausing off screen
  * Lenis being destroyed under reduced motion
  * headings revealing only once during the Phase 1 overlap
* **Rationale & Recommendation:** Fix: add a short manual checklist covering these five to D7 step 3, and check the menu at 375×812.

### codebase_details-3-3: The cross-file pair list is incomplete and includes pairs that do not need checking - Severity: Nit
* **Reviewer Lens:** `codebase_details`
* **Affected Scope:** `Lines 326-336`
* **Discrepancy Description:** The list leaves out `.card p` (Brand.css, 0,1,1) against `.measured` (globals.css, 0,1,0). Both match page.js:189 and both set `font-size`. This is not a tie, but it is a cross-file pair the list should record. Two listed pairs need no check: `.browser .mini` vs `.mini` sit in the same file, and `.lead` is in base.css, which is exempt. The reviewer found no missed tie.
* **Rationale & Recommendation:** Fix: add "`.card p` beats `.measured`", label line 329 as same-file, and mark the `.lead` half of line 330 as base.css (exempt).

### codebase_details-3-4: The `.work__card` lookup is cited at the wrong line - Severity: Nit
* **Reviewer Lens:** `codebase_details`
* **Affected Scope:** `Line 11`
* **Discrepancy Description:** The `.work__card` lookup is at Motion.js:53, which is outside the cited range 125-141.
* **Rationale & Recommendation:** Fix: cite "Motion.js:53, 125-141".

### codebase_details-3-5: The comment-moving rule puts misleading comments in new files - Severity: Nit (both reviewers)
* **Reviewer Lens:** `codebase_details`, also `implementation_readiness` (its Nit 3)
* **Affected Scope:** `Line 262`
* **Discrepancy Description:** "Comment lines move with the rule that follows them" causes three problems:
  * globals.css:207 ("Dark studio layer…") lands in Nav.css.
  * globals.css:309 ("Lighting, from outcrowd…") lands in Hero.css.
  * globals.css:141 ("Phones and tablets") heads a block that is split by section.
* **Rationale & Recommendation:** Fix: state that comments 141, 207 and 309 are dropped or rewritten in each destination.

### implementation_readiness-3-7: The font-load refresh has no phase and no exact code - Severity: Nit
* **Reviewer Lens:** `implementation_readiness`
* **Affected Scope:** `Lines 143, 202, 210-219`
* **Discrepancy Description:** The doc does not say which phase adds the refresh to SmoothScroll.js, where in the file it goes, or when Motion.js:194 is removed.
* **Rationale & Recommendation:** Fix: in Phase 1, add `document.fonts?.ready.then(() => ScrollTrigger.refresh())` inside SmoothScroll's existing `useEffect`, and delete Motion.js:194 in the same step.

## Verified correct (no finding)

codebase_details checked these and found them correct:
* **Appendix coverage:** every non-blank line of globals.css from 1 to 383 is assigned exactly once.
* **Appendix destinations:** all match the JSX, apart from codebase_details-3-2.
* **In-file ties:** the pairs at lines 70-76 are correct.
* **base.css ties:** the three ties at lines 82-84 are correct and complete.
* **Cited lines and versions:** every cited line in Motion.js, Showreel.js, SmoothScroll.js, page.js, site.js, globals.css and base.css is correct apart from codebase_details-3-4. The versions are Next 16.5.1 and GSAP 3.15.1.

implementation_readiness confirmed that no `>` rule targets a section root's direct children.

## Not checked (per reviewers)

* Whether Next 16 keeps the CSS import order in production builds when server and client components are mixed. Only the "no ties between files" analysis guards against reordering, and both reviewers found that analysis sound.
* What sloplint.mjs does. It lies outside the review context.
