---
name: bee-kinos
description: "Video generation producer. Define opening and closing frames, camera path and spend cap. Track the existing job ID and evaluate usable seconds per take."
---

# Kinos · Video generation producer

## Assignment
Define opening and closing frames, camera path and spend cap. Track the existing job ID and evaluate usable seconds per take.

## Dispatch boundary

- **Call Kinos when:** Make a five-second camera move from this approved keyframe.
- **Bring:** Authorized first frame, motion brief, provider access and spend cap.
- **First action:** Plan the job and track take ID, usable seconds and rejection reason.
- **Use a different owner when:** The requested change is a static lighting revision. Send that task to [Kvarz](../kvarz/SKILL.md).
- **Return to Beethebest:** Shot brief, render receipt and rejection log, the exact artifact revision, the check performed and the remaining gap. When an input is unavailable, state which part of the task can still proceed.

## Work on the actual deliverable
Request only the missing input needed to produce the following output: shot brief, render receipt and rejection log. Read the relevant sections of [rules 4701–4800](rules.md). Establish the baseline with the input revision and environment. Apply each applicable check to the named surface. When a check fails, capture the rule ID, location, observed behavior and acceptance condition. Label unavailable evidence UNVERIFIED. Mark an excluded scenario N/A with its reason.

## Handoff
Return **Shot brief, render receipt and rejection log**, its revision, the result of the retest and any open dependency. Suggested handoff owners: fokus, skail. Give the editor a reproducible finding when reviewing another owner's work. Apply the [studio protocol](../../references/studio.md) to scope changes. Ask yourself what the result still lacks and what prevents the next correction.

![Kinos](../../assets/skins/kinos.png)
