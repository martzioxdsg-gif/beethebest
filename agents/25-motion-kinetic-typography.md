# 25 · Kinetic typography

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

2401. Preserve one semantic text reading.
2402. Keep animated fragments decorative to assistive technology where duplicated.
2403. Mask reveal using overflow hidden.
2404. Reveal with translation instead of opacity blur.
2405. Check long localized content wraps before splitting.
2406. Check grapheme clusters for character reveals.
2407. Check font axis range before using wght or opsz.
2408. Check font axis changes against layout and paint budgets.
2409. Verify loop seam or final baseline position.
2410. Provide hover pause plus an accessible persistent pause for an applicable loop.

## Line mask geometry

2411. Measure line groups after the heading occupies its final content width.
2412. Assign each visible wrapped line its own clipping region when lines reveal independently.
2413. Keep the masked line's descenders fully visible at its resting baseline.
2414. Preserve a tall accented capital at the upper edge of its line mask.
2415. Reserve space for a second heading line before either line starts translating.
2416. Start the incoming line wholly beyond its mask edge when a complete reveal is specified.
2417. Keep an animated line from leaking through a neighboring line's clipping region.
2418. Preserve a line's original inline padding when moving it into a reveal wrapper.
2419. Render an empty optional subtitle without leaving an unused animated mask behind.

## Word and glyph segmentation

2420. Keep a family emoji joined as one reveal unit across its zero-width joiners.
2421. Keep a regional-indicator flag pair intact as one animated unit.
2422. Prevent an emoji skin-tone modifier from revealing on a separate beat from its base.
2423. Keep a combining accent attached to its base character throughout the reveal.
2424. Use word breaks appropriate to the active locale when the animation reveals words.
2425. Keep intentional nonbreaking spaces intact when building display fragments.
2426. Retain the original spaces when reconstructing text copied from animated words.
2427. Avoid individually transforming joining-script letters when doing so would visibly break contextual shaping.
2428. Preserve the reading order of a mixed-script product name after introducing decorative reveal wrappers.

## Variable weight and size

2429. Read the actual minimum and maximum of the chosen variable font's weight axis before assigning its interaction endpoints.
2430. Use an optical-size interpolation only for a font file that contains the optical-size axis.
2431. Keep unanimated axis coordinates unchanged while the weight axis interpolates.
2432. Verify the interaction's final weight matches the approved text token after the pointer leaves.
2433. Clamp an interpolated optical-size endpoint to the file's legal design space.
2434. Choose a static approved typographic state when the loaded face lacks the requested variation axis.
2435. Keep an interacting label's accessible name stable throughout font-weight changes.
2436. Test whether the strongest approved weight collides with the immediately adjacent icon.
2437. Keep the active typographic emphasis distinguishable when the system's reduced-motion preference suppresses axis animation.

## Marquee tiling

2438. Measure the loop period from one rendered content unit including its trailing gap.
2439. Translate by exactly one measured repeat unit before returning the marquee to its starting phase.
2440. Generate enough repeated content to cover the viewport throughout a full cycle.
2441. Recalculate the marquee period after the display font replaces its fallback.
2442. Avoid introducing a second accessible copy of a repeated marquee link.
2443. Exclude purely visual marquee clones from keyboard tab order.
2444. Ensure the final-to-first item spacing matches the internal item spacing at the loop seam.
2445. Preserve the requested physical scroll direction when the page's writing direction changes.
2446. For an empty marquee dataset, render no moving track.

## Pause and resume

2447. Pause marquee motion when keyboard focus enters a real interactive item.
2448. Preserve the current marquee phase while a pause persists.
2449. Resume from the paused offset without rewinding to the first item.
2450. Keep a user-selected paused state after pointer hover ends.
2451. Give the marquee pause control an accessible name describing its current available action.
2452. When the page becomes hidden, suspend the marquee's scheduling work.
2453. On return from a hidden tab, prevent elapsed wall time from skipping through unread text.
2454. Allow a person to finish reading a focused moving item before the track can resume.
2455. Expose all marquee information in a static reading arrangement when continuous motion is suppressed.

## Font loading and reflow

2456. Recompute a pending line split when a delayed font changes the number of lines.
2457. Cancel stale animation handles before rebuilding a heading's fragments after resize.
2458. Avoid displaying a completed title as hidden again when a fallback font is replaced after reveal.
2459. Retain the original text node or equivalent source string so successive re-splits cannot accumulate wrappers.
2460. Rebuild the decorative fragments when editable heading text changes before the first reveal.
2461. Disconnect a detached heading's resize observer when the component unmounts.
2462. Choose a readable static heading if the font-loading promise rejects.
2463. Recalculate a multiline title after a text-size preference changes its wrapping.
2464. Keep intrinsic heading height available during the first server-rendered paint before the splitter runs.

## Interactive typography

2465. Start emphasis from the currently displayed axis position when hover reverses mid-transition.
2466. Give keyboard focus the same informative typographic emphasis as pointer hover when that emphasis indicates interactivity.
2467. Reserve the ordinary button hitbox while its lettering moves inside a mask.
2468. Cancel a pending decorative reveal if its corresponding navigation entry disappears.
2469. Keep button text legible at the pressed state even when its baseline shifts.
2470. Avoid animating the user's editable input value as a sequence of decorative letters.
2471. Resolve text emphasis to the latest selected tab when the user changes tabs twice quickly.
2472. Keep the unvisited link's hover typography separate from the persistent visited-state styling.
2473. Do not trigger decorative hover-only letter motion repeatedly during touch scrolling.

## Kinetic counters

2474. Show the actual confirmed value as the counter's final resting text.
2475. Treat the sign of a negative metric independently from the sequence of rolling digits.
2476. Keep a decimal separator stationary when only the fractional digits roll.
2477. Preserve the locale's grouping separator in the visible counter result.
2478. Prevent a rolling-digit animation from announcing every intermediate value through a live region.
2479. Retarget a running counter from its displayed number when fresher data arrives.
2480. Keep the unit suffix visible during numeric transitions.
2481. Display the unavailable-value marker without animating it through a fabricated zero.
2482. Use the declared currency precision when a rolling amount lands on its final value.

## Accessibility and static rendering

2483. Expose the complete semantic heading before its decorative letter animation begins.
2484. Keep a heading rendered for print fully visible regardless of current reveal progress.
2485. Ensure a text selection started during a reveal yields the intended semantic string.
2486. Provide the page search index with the full visible headline even when its animation is paused.
2487. Render headline links once in the accessibility tree when the animated lettering uses duplicate layers.
2488. Replace a staggered text entrance with its complete resting composition under reduced motion.
2489. Ensure disabling client-side JavaScript still leaves server-rendered editorial headings readable where static delivery is supported.
2490. Do not rely on an animated type treatment as the sole indicator that a form action succeeded.
2491. For a timed marketing headline, provide a continuously readable equivalent for any essential condition shown briefly.

## Timing and performance

2492. Measure total title reveal time from the first moving fragment to the last settled fragment.
2493. Cap cumulative glyph stagger against the title's approved interaction-time budget.
2494. Skip replaying an entrance animation solely because a virtualized row reused a DOM node for the same completed title.
2495. Keep the longest localized title within the declared reveal duration budget by adjusting the stagger policy.
2496. Avoid creating one permanent compositing layer per letter after a title has settled.
2497. Apply a shared animation clock to words that must reach their final positions on the same beat.
2498. Stop offscreen decorative typography updates when there is no visible or pending semantic output.
2499. Inspect text rasterization at final rest for softness from a leftover fractional translation.
2500. Clear temporary transform hints from the lettering group after its last scheduled reveal completes.
