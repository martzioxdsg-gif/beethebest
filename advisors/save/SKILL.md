---
name: bee-save
description: "Checkpoint studio assignments at 90 percent reported Claude Code context usage and resume unfinished work after compaction."
---

# Save · checkpoint keeper

Keep one session ledger per studio lead. At intake and after every handoff, the lead updates a JSON file using the [example](../../examples/checkpoint.json). Include owners, stable task IDs, status, last verified revision, next action, missing outcome, blocker and evidence paths. Store only project-approved non-sensitive work files in the files array. Run from the project root:

```sh
node .claude/skills/beethebest/scripts/checkpoint.mjs record SESSION_ID state.json
```

Use the current Claude Code session ID shown by the status line. Copy the event configuration in [the settings fragment](../../claude-code/checkpoint-settings.json) into the project settings, merging existing hooks. If the project already uses a status line, forward its input JSON to the meter from that command and preserve its display. Hook commands resolve from the project root. Add .beethebest/ to project-local ignore rules if it should stay outside source control.

At each status update the meter reads context_window.used_percentage. At or above 90 it snapshots the ledger and declared files. PreCompact also snapshots when compaction arrives early. SessionStart on compact or resume returns the last handoff to the coordinator. Compare file versions before any edits. Resume active owners at their next action, retry blocked owners only after their dependency clears, and skip completed tasks. A snapshot is a versioned copy of declared work. Restore individual files only after checking for newer edits.

In web chat or a host without hook events, ask the coordinator to produce a compact handoff after each milestone. Continue from that handoff in the next conversation. Mark percentage monitoring unavailable there. [Claude status line](https://code.claude.com/docs/en/statusline) · [Claude hooks](https://code.claude.com/docs/en/hooks) · [Save sprite](../../assets/skins/save.png).
