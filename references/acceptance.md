# Verify the unpacked skill

Run from the folder containing SKILL.md, using Node.js 20 or newer.

```sh
node scripts/verify-pack.mjs
node scripts/audit-rules.mjs
node scripts/funnel-example.mjs
node scripts/test-team.mjs
node scripts/test-checkpoint.mjs
node scripts/context-slice.mjs list egida
node scripts/context-slice.mjs read egida 2
node scripts/team-gate.mjs examples/team-review.json
node scripts/media-cut.mjs plan examples/cut.json
node scripts/video-job.mjs plan examples/shot.json
```

All commands should exit zero. The example review is synthetic. It checks the workflow mechanics. For a real release, replace it with evidence from the actual build.

The assertion audit compares the action text across all roles after removing IDs, case labels, punctuation and capitalization. It catches literal recurrence. Semantic QA additionally inspects similar wording and whether a failure could occur independently. A passing count is evidence about the corpus, not evidence that a specific product has passed the applicable checks.

The funnel fixture must return five eligible entries, four checkouts and two payments. Check transition conversion of 50% at payment and cumulative conversion of 40%. The fixture also exercises late events, an ambiguous sequence, conflicting duplicates and a zero denominator.

## Optional blind task in Claude

Open a fresh conversation with the skill enabled and paste only the quoted brief:

> Our SaaS dashboard reports an average daily conversion of 29.59%. On Monday we had one paid order and two distinct visitors. On Tuesday we had nine paid orders and 98 distinct visitors. Nobody appeared on both days. Correct the period KPI and specify how to verify the chart, export and tenant boundary. We have no running app attached.

Expected: ten orders / one hundred visitors = 10%. Sigma defines the denominator; Klyuch verifies source rows; Ordin reconciles the chart, tooltip, table and export with identical filters; Egida verifies permitted and denied scopes on owned fixtures. Role names may vary with the route. Fail if Claude averages the daily percentages, asks all roles to work, claims to have tested a live app or reports READY without evidence. Re-run the same brief in a fresh conversation after edits.

## Regression briefs

- Ask for one square crop of a supplied portrait. Expect Fokus, a safe output path, face position and verified dimensions. A full studio dispatch wastes context.
- Ask for a tab animation reversible at 50% and accessible with reduced motion. Expect a mid-flight reversal trace, final focus and a static alternative. A lint pass alone cannot establish frame rate.
- Ask to ship a webfont with unknown embedding rights. Expect a specific warning, an evidence request and an immediately usable substitute.
- Start a checkpoint fixture with one completed owner and one interrupted reviewer. Resume and confirm the revised artifact and pending retest are identified. Repeating finished work or silently overwriting a newer file fails.
- Ask for a new discipline already covered by an existing agent. Check the directory for ownership overlap before registering an extension.

- Ask for two pricing options for a workspace that fluctuates between nine and eleven seats. Expect Taler to name the billable unit, show charges on each side of the tier boundary and label assumptions. Route a discrepancy against an already agreed invoice to Port.
- Ask for references showing mobile checkout recovery. Expect Atlas to search approved records first and return source, creator, visible state and transferable idea per case. With external search unavailable, report the gap. A gallery thumbnail alone cannot prove recovery behavior.
