# Design specialization and mastery

Use these levels to match the scope of a design decision. A level describes the agent's remit. Mark earned project quality separately, based on the current artifact.

| Level | Scope | Minimum evidence |
|---|---|---|
| 1 — Study | A single decision or untested draft | Real content, working assumptions and one acceptance task |
| 2 — Build | A functional solution to the named task | Primary path and one failure or edge state |
| 3 — Specialist | A complete craft deliverable | Tested variants at delivery size and a repeatable comparison |
| 4 — Senior | A deliverable that holds across states, devices or content | Realistic stress inputs, review evidence and a retested correction |
| 5 — Principal | A direction or workflow spanning multiple surfaces | All relevant gates, independent review and a side-by-side comparison at equivalent scope |

## Designer assignments

| Specialist | Assigned level | Owns | Evidence required at their level |
|---|---:|---|---|
| [Aoi](../specialists/aoi/SKILL.md) | 5 | Art direction across a brand | Compare two original directions with identical product content and show the approved direction on two distinct surfaces. |
| [Kado](../specialists/kado/SKILL.md) | 4 | Composition and hierarchy | Mark the reading order and compare narrow and wide layouts after removing decorative elements. |
| [Runa](../specialists/runa/SKILL.md) | 4 | Typography | Show real copy, fallback, narrow wraps and multilingual glyphs in a live specimen. Record embedding rights. |
| [Chroma](../specialists/chroma/SKILL.md) | 4 | Color and contrast | Show semantic color pairs and measured contrast for interactive states and overlays. |
| [Maai](../specialists/maai/SKILL.md) | 3 | Density and spacing | Compare normal and dense states with realistic data and visible controls at minimum width. |
| [Luma](../specialists/luma/SKILL.md) | 3 | Image editing and crop direction | Compare crops at delivery sizes with subject placement, legibility and source rights recorded. |
| [Slovo](../specialists/slovo/SKILL.md) | 4 | Interface language | Show what users expect before an action and what actually happens after it, including errors. |
| [Bloki](../specialists/bloki/SKILL.md) | 4 | Component design | Demonstrate the component under keyboard input and all applicable states before promoting it to the shared library. |
| [Vuey](../specialists/vuey/SKILL.md) | 4 | Responsive behavior | Capture both sides of each affected reflow boundary with the same content and show the primary action remains available. |
| [Tessera](../specialists/tessera/SKILL.md) | 5 | Design system architecture | Show one token change propagating across components and document exceptions and migration impact. |
| [Tropa](../specialists/tropa/SKILL.md) | 5 | End-to-end product journeys | Demonstrate the primary task and recovery at handoffs with completion evidence. |
| [Vektor](../specialists/vektor/SKILL.md) | 4 | Information architecture | Test whether people can locate a target from the nav and recover from a wrong branch. |
| [Forma](../specialists/forma/SKILL.md) | 4 | Forms and recovery | Show keyboard completion, validation, a failed submission with data preserved and verified success. |
| [Vesta](../specialists/vesta/SKILL.md) | 4 | Product states | Map transitions and review idle, loading, empty, stale and error states that actually apply. |
| [Irida](../specialists/irida/SKILL.md) | 5 | Accessibility review | Retest keyboard, accessible names, contrast and focus visibility on the current revision. |
| [Lingva](../specialists/lingva/SKILL.md) | 4 | Localization and script direction | Inspect realistic translated, long and mixed-direction content in supported locales. |
| [Ordin](../specialists/ordin/SKILL.md) | 5 | Data visualization | Reconcile chart, tooltip and accessible values against one verified dataset and show empty and extreme values. |
| [Flippa](../specialists/flippa/SKILL.md) | 4 | Layout transitions | Capture the transition across two element sizes and verify continuity and stable layout. |
| [Silla](../specialists/silla/SKILL.md) | 4 | Kinetic typography | Show the same heading in animated and static variants with legible line breaks and stable layout. |
| [Rill](../specialists/rill/SKILL.md) | 4 | Scroll choreography | Compare native wheel or touch input and the effect disabled at reduced motion. |
| [Origo](../specialists/origo/SKILL.md) | 4 | Overlay behavior | Trace trigger origin, dismissal and focus return under rapid reopen. |
| [Tisha](../specialists/tisha/SKILL.md) | 5 | Motion accessibility review | Demonstrate a reduced-motion path with equivalent input, state and focus. |
| [Orbit](../specialists/orbit/SKILL.md) | 5 | 3D art direction | Compare compositions and deliver a frame with readable silhouette, depth and lighting on target. |
| [Plyush](../specialists/plyush/SKILL.md) | 4 | Mascot design | Show the character at target sizes and angles with distinct silhouette and consistent features. |
| [Sota](../specialists/nektar/SKILL.md) | 5 | Conversion design | Verify the CTA-to-confirmation flow and document the expected conversion signal and test design. |
| [Gran](../specialists/gran/SKILL.md) | 5 | Independent art critique | Compare anonymous directions against the same criteria, rank corrections and review the revised artifact. |
| [Iris](../specialists/iris/SKILL.md) | 5 | Visual QA | Mark screen and state evidence, then retest defects at the same viewport and revision conditions. |
| [Atlas](../specialists/atlas/SKILL.md) | 4 | Design reference curation | Trace a reference to its maker and observed state and turn the observation into a prototype decision. |

## Maximum-quality review

1. Set the target audience, artifact, primary task, supported surfaces and decision criteria. Use the same content and device conditions across variants. Compare the chosen direction with a relevant reference and the prior revision. Follow the [benchmark protocol](benchmark.md).
2. Rate each applicable dimension separately from 1 to 5 using the evidence levels above: product fit and originality, hierarchy and copy, usability and recovery, system consistency, and implementation fidelity. Mark missing evidence UNVERIFIED. Retain the smallest visible or measurable difference supporting the score.
3. Award project Level 5 only when every applicable dimension earns Level 5 and required accessibility, rights, performance and release checks pass. Record project-specific exceptions with the responsible reviewer and retest. Check that sticky elements and dialogs preserve keyboard focus visibility on the rendered screen. [WCAG 2.2](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum)
4. Give each finding a single editor. Aoi owns the chosen creative direction. Gran supplies independent comparison. Iris reports and retests concrete visual defects. Irida owns accessibility evidence. For an overlapping issue, retain the blocking constraint and give the original editor the acceptance test. For a dashboard, Ordin owns encoding and Klyuch or Sigma verifies values. Apply the [studio protocol](studio.md).
5. In the first response list only the active agents, with the level and the task on one line. Example: **Runa · L4** — verify the heading with real copy at the narrowest supported width. Keep the requested work moving even when the ultimate quality level is still unverified.
