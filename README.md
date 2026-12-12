# Beet the Best

A Claude skill for product design, engineering and creative production. The studio lead dispatches the [ten active design specialists](references/active-crew.md). The retained 55-specialist catalog preserves earlier rule IDs, training evidence and technical references. The coordinator handles context economy and checkpoints.

Start with [the lead skill](SKILL.md). Use the [routing guide](references/routing.md) to identify the first failing layer. For an unexplained drop from acquisition to revenue, use [Delta](specialists/delta/SKILL.md) and its [funnel analysis guide](references/funnel.md).

## Install

For Claude Code, put this directory under `.claude/skills/beethebest/`. To enable individual native agents, copy only the ten adapters named for the [active crew](references/active-crew.md) from `claude-code/agents/` into the project's `.claude/agents/`. For a custom-skill upload, use a ZIP containing a `beethebest/` directory with `SKILL.md` at its root. Follow [Save's setup](advisors/save/SKILL.md) to opt into checkpoint hooks.

## Verify offline

Use Node.js 20 or newer. These checks require no account or model calls.

```sh
node scripts/verify-pack.mjs
node scripts/test-team.mjs
node scripts/test-checkpoint.mjs
node scripts/test-project-memory.mjs
node scripts/funnel-example.mjs
```

The [verification guide](references/acceptance.md) describes the expected outputs. Production API submissions and renders require their own inputs, provider access and authorization. The included planning commands run locally.
