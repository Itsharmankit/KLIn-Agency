Status: resolved (all 12 fixes applied, covering 13 findings; 0 contested, 0 escalated, 0 declined). Review loop ended after round 3 by the user's choice, not converged.

# Goldfish Annotated Review Report

**Target:** `docs/design/section-modules.md` (full file) · Round 3 · Reviewers: implementation_readiness (completed), codebase_details (completed)

Round verdict: not clean (1 Blocker, 7 Majors). Full reviewer text: `docs/design/goldfish_review_round3.md`.

**Churn flag:**
- Finding 1 is at the scope of round 2's fix 10. That fix added the false claim, and reverting it to a specificity statement resolves the finding.
- Finding 2 reopens round 2's fix 4. Widgets.css has now been redrawn in three rounds.

Both are wording-level detail in the CSS appendix, and the reviewers confirmed the plan itself in every round.

## Prioritized Findings & AI Suggestions

### [Issue 1] [`codebase_details`] - Severity: Blocker (implementation_readiness: Nit)
*   **Affected Scope:** Appendix pairs, the `.float p` line
*   **Discrepancy Description:** `.float p` and `.ui__label` style the same elements: the chart labels inside `.float`. The outcome is safe, but the stated reason is false.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Change the line to: "`.float p` (0,1,1) beats `.ui__label` (0,1,0)."

### [Issue 2] [`codebase_details`] - Severity: Major
*   **Affected Scope:** D2 rule 2, Appendix Widgets.css rows
*   **Discrepancy Description:** Rule 1 says a rule used by one section moves to that section, but several classes rendered only inside a widget component are sent to Widgets.css. Also, `.note__who` and `.sw*` are not rendered by Widgets.js at all.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Reword rule 2 as: "Classes rendered by a shared component (Widgets.js, Logo.js, Showreel.js) go to that component's CSS, even when one section uses the component. Classes written in more than one section's markup (`.note__who`, `.sw*`, `.sys-row`, `.mini*`) also go to Widgets.css, as shared atoms."

### [Issue 3] [`implementation_readiness`] - Severity: Major
*   **Affected Scope:** Phases
*   **Discrepancy Description:** `mm` (Motion.js:39) is declared in the Stages block and used by later blocks, and `q` (Motion.js:16) is shared by all blocks. Moving Stages out first breaks the page at runtime even though the build still passes. Cited line numbers also shift after Phase 1.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Add to Phase 2: "Keep `q` and `mm` in Motion.js until Phase 3. Find each block by its comment, not by line number, because the line numbers shift after Phase 1."

### [Issue 4] [`implementation_readiness`] - Severity: Major
*   **Affected Scope:** Phases
*   **Discrepancy Description:** The only check within each phase is the build.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** After each Phase 2 step, compare that section's screenshots with the baseline (D7 step 3) and check the console.

### [Issue 5] [`implementation_readiness`] - Severity: Major
*   **Affected Scope:** Files table
*   **Discrepancy Description:** `src/site.js` has no row in the files table, and "create for each D1 module" implies motion files for Footer and Fab, which have no animation.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Add the row "`src/site.js`: remove `services`". List the motion files: Nav, Hero, Statement, Numbers, Stages, Work, Services, Brand, Marquee, FAQ and Contact.

### [Issue 6] [`implementation_readiness`] - Severity: Major
*   **Affected Scope:** D6 merges
*   **Discrepancy Description:** Merging duplicate rules is left to judgement.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Replace the merge sentence in D6 with: "Rules move verbatim and in their current order. Only two are merged: 210 into 16, and 228 into 59."

### [Issue 7] [`implementation_readiness`] - Severity: Major
*   **Affected Scope:** D7 lint, stamp waivers
*   **Discrepancy Description:** The lint step has no baseline, and the stamp waivers stay in globals.css while the CSS they cover moves out.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Make linting part of Phase 0. State that the waivers stay in globals.css, which is the stamp's file. Hallmark reads the stamp once per stylesheet set.

### [Issue 8] [`implementation_readiness`] - Severity: Major
*   **Affected Scope:** D7
*   **Discrepancy Description:** Screenshots cannot show five behaviours.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Add a manual checklist to D7 step 3:
    *   The phone menu closes when a link is picked (375×812).
    *   The nav returns on scroll up.
    *   The showreel's Pause/Play button works, and the reel pauses off screen.
    *   Under reduced motion, smooth scroll is off.
    *   Headings reveal once.

### [Issue 9-12] Nits, all PROPOSE FIX
*   **9:** add `.card p` vs `.measured` to the checked pairs, and label the same-file pair and the base.css pairs as "no check needed".
*   **10:** cite "Motion.js:53, 125-141" for the Work internals.
*   **11:** comments 141, 207 and 309 introduce blocks that get split. Rewrite them per destination.
*   **12:** in Phase 1, add `document.fonts?.ready.then(() => ScrollTrigger.refresh())` to SmoothScroll's existing `useEffect`, and delete Motion.js:194 in the same step.
