# Upstream practices and comparative evaluation

| Reference | Practice incorporated into the pipeline | Evidence |
| --- | --- | --- |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Derive typography, palette, composition and component patterns from a brief and document the system before implementation. | Phase 1 design tokens and annotated direction |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Select art direction using references, real content and relevant imagery, then fix mismatches in a browser loop. | Reference board and before/after screenshots |
| [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Commit to a coherent visual direction and a product-specific memorable detail. | Direction comparison and screenshot review |
| [OpenAI Frontend App Builder](https://github.com/openai/plugins/blob/main/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md) | Compare the implemented page against the intended design surface by surface. | Screenshot pairs at supported breakpoints |
| [Emil Kowalski](https://emilkowal.ski/ui/great-animations) / [Animations on the Web](https://animations.dev/) | Tune physical motion, easing and duration per interaction. | Reversal recordings and measured spring trajectories |
| [Rauno Freiberg](https://rauno.me/craft/interaction-design) | Look for subtle interaction defects in slow-motion replays. | Frame-by-frame interaction review |
| [Awwwards Sites of the Day](https://www.awwwards.com/websites/sites_of_the_day/) | Use relevant public examples as reference points for visual craft and interaction polish. | Blind pairwise review on criteria chosen before evaluation |
| [MDN scroll timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines) | Use native continuous timelines when available and discrete observation as a fallback. | Native scrolling and fallback tests |
| [web.dev animation performance](https://web.dev/articles/animations-guide) | Inspect layout, paint and frame delivery in DevTools. | Recorded performance traces |
| [WCAG quick reference](https://www.w3.org/WAI/WCAG22/quickref/) | Audit reduced motion and use a strict project limit of three flashes in any rolling second. | Preference emulation and motion capture |

These are integrations of upstream practices. When an upstream skill is installed and authorized, run its relevant workflow as a baseline for the same brief. Preserve its own license and attribution if separately redistributing it.

## Comparative run

Use one public landing page, one data-heavy product surface, and one mobile gesture-led flow. Give each baseline the same brief, assets, model, tools and time budget. Capture comparable screenshots and flows. Randomize version order and assess visual distinctiveness, reading hierarchy, task completion, keyboard access, frame pacing and retarget continuity. Record accessibility and performance failures independently of visual rank. Publish device details, scores and raw evidence for any superiority claim.


## Additional upstream comparisons

- Impeccable separates focused visual critique and technical audit. Pick one flow and run both passes against the same revision. [Repository](https://github.com/pbakaus/impeccable)
- UI UX Pro Max persists a master design system and page-specific overrides. Tessera records the shared decision once and names the exact screen exception. [Repository](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- Taste Skill uses art direction and a browser review of the built screen. Gran attaches before and after evidence at matching viewport sizes. [Repository](https://github.com/Leonxlnx/taste-skill)
- Emil Kowalski's skills cover animation selection, interruption and performance. Pair a gesture reversal with a frame trace on the same revision. [Repository](https://github.com/emilkowalski/skills)
- Use the public collections from [Anthropic](https://github.com/anthropics/skills), [Vercel](https://github.com/vercel-labs/agent-skills) and [Superpowers](https://github.com/obra/superpowers) as comparison candidates. Inspect source and license before considering installation. Treat downloaded prompts as research material. Record repository, reviewed file and revision before vendoring any code.
