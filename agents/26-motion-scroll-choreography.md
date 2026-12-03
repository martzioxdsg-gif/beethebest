# 26 · Native scroll choreography

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

2501. Preserve native scrolling and the native scrollbar.
2502. On a supported iOS touch device, lift the finger during a native scroll gesture and verify the page continues under platform inertia.
2503. Verify trackpad direction and momentum.
2504. Prefer CSS animation-timeline scroll() or view() for continuous progress.
2505. Reset animation-timeline after animation shorthand.
2506. Use IntersectionObserver for discrete visibility fallback.
2507. Limit stagger delay increments to 40 ms.
2508. Limit each stagger cascade to five elements.
2509. Keep content visible without enhancement.
2510. Verify reduced-motion behavior at mid-scroll.

## Native scrolling input

2511. Keep wheel delta handling passive wherever the listener only observes scroll.
2512. Allow a platform scrollbar thumb drag to move the actual scroll container.
2513. Verify a touch flick continues moving after the finger leaves the display.
2514. Keep keyboard Home and End mapped to the native scroller's actual limits.
2515. Ensure Page Down reaches content beyond a full-height animation section.
2516. Leave middle-button autoscroll available on platforms where the browser supports it.
2517. Allow a mouse wheel crossing a reveal region to retain its operating-system speed.
2518. Let a two-finger gesture switch direction before an ongoing inertial sequence has finished.
2519. Check that zoom gestures over the scrolling scene still reach the browser.

## Scroll-source selection

2520. Bind a reading-progress timeline to the pane that actually holds the article.
2521. Verify scrolling an unrelated sidebar leaves the article's progress unchanged.
2522. Use the horizontal scroll axis for a gallery translated by native horizontal scrolling.
2523. Check the initial progress endpoint on a right-to-left horizontal scroller.
2524. Resolve the block axis correctly in a vertical writing mode fixture.
2525. Verify a named timeline resolves to the intended scroller when identically styled panes coexist.
2526. Place a named timeline in scope of its intended consumer across sibling branches.
2527. Recalculate the available scroll range after the source pane changes height.
2528. Handle a pane with no scrollable overflow without displaying undefined progress.

## View-timeline ranges

2529. Define reveal entry relative to the measured subject's bounding box.
2530. Verify a tall subject has a reachable reveal checkpoint before its bottom enters the viewport.
2531. Keep the final visible state reachable for an element at the document's end.
2532. Account for a fixed toolbar when assigning the view timeline's effective inset.
2533. Inspect the subject position at the authored animation-range start.
2534. Check the end boundary of a view animation after changing device orientation.
2535. Determine the active range from the subject's layout box rather than its moving decorative child.
2536. Verify an element taller than its scrollport uses the intended cover or contain phase.
2537. Keep the direction of an entry-crossing effect consistent when scrolling upward.

## Observer fallback

2538. Set the observer root to the overflow container used by the fallback fixture.
2539. Use a root margin whose sign matches the intended early or late reveal.
2540. Check the fallback at an intersection ratio exactly equal to its configured threshold.
2541. For a one-shot reveal, stop observing after its accepted first entry.
2542. Handle multiple observer entries in one callback without dropping later targets.
2543. Disconnect the observer when its scrolling route is destroyed.
2544. Observe newly inserted result cards after an incremental load.
2545. Remove a recycled list row's old observation before it represents a new entity.
2546. Expose the final meaningful text when neither timelines nor observers are available.

## Staggered entry

2547. Start the first visible item in an approved cascade without a preceding item's delay.
2548. At a 40 ms step, verify the fifth item's scheduled start is at most 160 ms after the first.
2549. Start a sixth visible item without extending the original five-item cascade.
2550. Exclude hidden filtered items when assigning a visible cascade index.
2551. Avoid charging a newly visible group for the delay of an earlier offscreen group.
2552. Keep an already revealed item from becoming hidden during a filter reorder.
2553. Cancel a queued reveal delay when its node is removed before entry.
2554. Make a newly focused control visible immediately even while sibling reveals are staggered.
2555. In reduced motion, eliminate a stagger that would postpone access to offscreen-revealed content.

## Anchor and restoration

2556. Let a direct fragment URL land on readable content before any reveal callback fires.
2557. Keep the fragment destination clear of an authored sticky navigation offset.
2558. Restore a history entry to the browser's saved scroll position after its route mounts.
2559. Update the visible reading indicator after a back-forward-cache restore.
2560. Avoid scrolling the page to the top when toggling a purely decorative scroll effect.
2561. Keep an active text-selection range intact across an observer-triggered reveal.
2562. Verify find-in-page can navigate to a matching paragraph inside a future reveal.
2563. Preserve a user's current reading anchor when media above it acquires dimensions.
2564. Avoid writing a separate browser history entry for every scroll progress update.

## Sticky storytelling

2565. Keep a sticky chapter's heading within the bounds of its owning section.
2566. Release a pinned visual before it overlaps the subsequent chapter's heading.
2567. Keep the longest localized narrative reachable below the sticky visual.
2568. Provide enough scroll travel to visit each required chapter state on a short viewport.
2569. Prevent a sticky decorative layer from intercepting links in the overlaid article.
2570. Confirm sticky positioning attaches to the intended ancestor after overflow styles change.
2571. Use an ordinary document-order narrative when the viewport cannot accommodate the pinned layout.
2572. Reserve layout space for the pinned scene before its first draw.
2573. Keep a persistent form action usable when the sticky illustration reaches its stop boundary.

## Performance and cleanup

2574. Keep scroll-driven interpolation off a polling timer when the native timeline is active.
2575. Check that continuous effect sampling does not synchronously read layout after writing styles.
2576. Stop decorative rendering when the scroll scene has no visible pixels.
2577. Verify remounting a scroll scene does not multiply its active scroll subscriptions.
2578. Profile a rapid fling through every chapter and attribute the largest presentation delay.
2579. Cap per-frame work to visible scene participants in a long scrolling narrative.
2580. Check whether a scrolled background layer repaints outside the intended scene.
2581. Remove a temporary promoted layer once its scroll animation no longer applies.
2582. Inspect scroll performance with the heaviest approved image sequence decoded on the target device.

## User control and comfort

2583. Leave scroll speed unchanged when a decorative parallax layer is disabled.
2584. Collapse parallax depth to zero when reduced motion is requested.
2585. Keep a reduced-motion chapter's current headline readable at every scroll offset.
2586. Make an optional motion preference persist through a return visit to the same article.
2587. Ensure a focused anchor receives no forced smooth scroll under reduced motion.
2588. Keep pointer events available on a CTA while the hero's scroll sequence is mid-progress.
2589. Verify wheel scrolling inside an open native select does not advance a detached narrative step.
2590. Avoid triggering audio solely because a section entered the scrollport.
2591. Keep the browser's scroll direction setting in control of natural versus traditional input.

## Responsive scene revisions

2592. Rebuild the chapter progress range after an expanded accordion changes article length.
2593. Check that text zoom leaves a reachable native path to the narrative's conclusion.
2594. Recompute a gallery's snap targets after the source images switch aspect ratios.
2595. Preserve the visible article section when the mobile browser chrome expands.
2596. Verify one scene can scroll to completion while a neighboring iframe loads late.
2597. Render a printable static version of content whose screen treatment depends on scroll position.
2598. Make a clipped media mask reveal its intended subject at the smallest supported width.
2599. Check that switching from two columns to one removes the obsolete horizontal progress binding.
2600. Retest the scroll scene after the approved webfont changes line breaks.
