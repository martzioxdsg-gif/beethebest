# 27 · Overlay and toast choreography

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

2601. Compute transform-origin from the trigger or pointer where anchored.
2602. Check origin after collision flipping.
2603. Check the anchor after viewport resize.
2604. Verify correct initial focus or non-stealing announcement behavior.
2605. Verify keyboard dismissal when applicable.
2606. Verify focus restoration or preservation after dismissal.
2607. Check stacking order against adjacent overlays.
2608. Use scale and Y offset for background toast cards.
2609. Prevent hidden overlay content receiving focus.
2610. Exercise re-entry while exit is playing.

## Anchored geometry

2611. Resolve the anchor from the actual activating trigger when several controls open the same popover.
2612. For keyboard activation without pointer coordinates derive the reveal point from the trigger bounds.
2613. Convert a pointer's viewport coordinates into the popover's local coordinate space before setting the reveal point.
2614. Clamp an arrow to the straight portion of its panel edge when the anchor lies near a rounded corner.
2615. Place a top-facing arrow on the lower edge when the panel opens above its anchor.
2616. Choose the preferred logical inline alignment correctly for RTL content.
2617. Account for a scaled ancestor when positioning a portaled panel.
2618. Recompute anchored placement when asynchronously loaded options change the panel's height.
2619. Dismiss or re-anchor a dependent popover when virtualization recycles its trigger for a different record.

## Dismissal routing

2620. Give Escape to the innermost open submenu before dismissing its parent menu.
2621. Keep a pointer-down inside the panel from becoming an outside-dismiss solely because pointer-up lands outside.
2622. Ensure a click on the trigger that opened a popover cannot also be consumed as an outside click in the same event.
2623. Treat a portaled calendar belonging to a form dialog as inside the dialog's dismissal boundary.
2624. For an explicitly blocking dialog test that a backdrop click leaves the confirmation pending.
2625. Stop a dismissed overlay's pointer sequence from activating a control directly beneath it.
2626. Keep a child's close button from inadvertently activating its ancestor's dismiss handler.
2627. When Escape cancels text composition ensure it does not simultaneously close the editing dialog.
2628. Verify a canceled dismissal leaves the dialog's existing form values intact.

## Focus ownership

2629. For a destructive confirmation with a safe default place initial focus on the intended safe choice.
2630. For a long informational dialog focus a visible heading when focusing the footer would scroll past its content.
2631. Wrap reverse keyboard traversal from the first modal control to the last available control.
2632. Keep modal focus containment intact when the currently focused field becomes disabled.
2633. Restore a closed submenu's focus to its parent menu item before further arrow-key navigation.
2634. After deleting the opening row direct focus to the next surviving row or documented list fallback.
2635. When a child dialog closes keep the parent dialog's background inertness in force.
2636. Permit keyboard traversal out of a nonmodal tool palette where interaction with the document is part of the task.
2637. On modal close remove containment listeners before the restored control receives the next Tab key.

## Toast queue

2638. Give each notification instance a stable key so a newer arrival cannot inherit a previous toast's timer.
2639. Keep repeated updates to one background operation in a single notification when they share an event identity.
2640. Preserve the remaining lifetime of a queued toast while it is not shown.
2641. Start an undo action's stated availability window when its toast actually becomes actionable.
2642. Pause an expiring notification while keyboard focus is on its action.
2643. After resuming a paused toast continue from its remaining duration rather than its original lifetime.
2644. Remove a dismissed middle toast without reordering older surviving notifications.
2645. Expose an operable way to inspect notifications hidden behind the collapsed stack.
2646. Cancel a toast's pending timeout when the user has permanently dismissed that instance.

## Notification semantics

2647. Announce a routine save success once through the polite notification channel.
2648. Keep a repeated progress percentage from flooding the live region on every animation frame.
2649. Expose a notification's terminal failure as a distinct state from its preceding progress update.
2650. Give an undo control an accessible name that identifies the action being reversed.
2651. Provide a persistent recovery surface for an essential error that outlives its toast.
2652. Keep an incoming toast from moving focus away from a form field during typing.
2653. After a user activates a toast action send focus to the resulting task when that task opens a dialog.
2654. Prevent visually duplicated stack previews from creating duplicate live announcements.
2655. Retain a notification's full message in its details when the collapsed preview truncates it.

## Drawer detents

2656. Place the drawer's bottom controls above the actual device safe-area inset.
2657. Prevent a sheet's close gesture from claiming a downward drag while its inner list can still scroll upward.
2658. Restore the inner scroller's position when reopening a drawer configured to preserve its content.
2659. Keep the expanded detent within the available visual viewport when the software keyboard opens.
2660. Clamp a previously selected drawer detent to a valid remaining detent after orientation changes.
2661. Make every essential drawer destination reachable without requiring a drag gesture.
2662. Verify the collapsed sheet reveals the specifically promised preview content at the narrowest supported width.
2663. Remove the departing drawer's scrim hit target precisely when underlying controls become interactive again.
2664. Ensure the handle and header action do not both respond to one pointer release.

## Tooltip behavior

2665. Expose the tooltip's descriptive relationship on the owning control.
2666. Keep a tooltip that repeats a visible label out of the control's accessible name computation.
2667. Leave focus on the triggering element when a noninteractive tooltip opens by keyboard.
2668. Keep a pointer-opened tooltip visible while the pointer traverses the intended gap to its text.
2669. After keyboard dismissal suppress immediate reopening until the trigger condition resets.
2670. Send interactive tooltip-like content through a popover pattern with reachable controls.
2671. Reposition a tooltip when a multi-line trigger wraps into a new line box.
2672. Keep a touch explanation available through an explicit control on devices without hover.
2673. Clear a pending tooltip delay when the owning row disappears before display.

## Modal document isolation

2674. Preserve the original document scroll position when an approved modal scroll lock is released.
2675. Avoid shifting the background's centered layout when its scrollbar gutter disappears.
2676. Block background controls from assistive traversal for the full lifetime of a modal interaction.
2677. Leave dialog-related portals available when isolating sibling application roots.
2678. Restore inert attributes to their pre-dialog values on sibling roots.
2679. Avoid unlocking the document when one of two stacked modals closes.
2680. Keep the active dialog reachable when a background skip link is invoked during modal display.
2681. Remove detached backdrop elements following rapid route unmount while a dialog is open.
2682. Ensure a panel taller than the viewport has a scrollable path to its final action.

## Overlay transition lifecycle

2683. Keep the overlay node mounted until its final required exit frame has been rendered.
2684. Guard an old exit-completion callback against unmounting a newly opened instance.
2685. Retarget an opening popover from its present scale when the anchor changes before entrance completes.
2686. Update the trigger's expanded state in response to accepted visibility changes even during a reversed transition.
2687. Prevent a fading panel from accepting a second destructive confirmation after the first has been committed.
2688. Ensure the no-animation path still completes teardown when no transitionend event will fire.
2689. Release a captured pointer if the overlay unmounts while its handle is pressed.
2690. Keep backdrop opacity continuous when a closing child dialog reveals a still-open parent scrim.
2691. Apply content-size changes during entrance without restarting the panel from its invisible initial frame.

## Overlay integration fixtures

2692. Open an anchored panel inside a clipped table and verify its intended actions remain outside the clipping region.
2693. Keep a menu opened from a fixed header aligned while its underlying page scrolls.
2694. Anchor a context menu opened by keyboard to the focused cell rather than the last pointer location.
2695. Ensure a select popup opened in a modal remains in front of that modal's backdrop.
2696. Constrain a corner-anchored menu to the visual viewport after browser pinch zoom.
2697. Keep toast action targets outside the floating support widget's occupied rectangle.
2698. Resolve simultaneous menu and dialog requests to the explicit overlay owner chosen by the triggering action.
2699. When browser history owns a dialog route verify Back removes that route exactly once.
2700. Verify a deep-linked dialog can close to a valid screen when no originating trigger exists.
