# 08 · Component contracts

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

701. Define semantic markup.
702. Render the button without optional props and verify that its visible label matches the documented default example.
703. Tab from the preceding control to the button and verify the visible focus indicator is not clipped by its container.
704. Check disabled or unavailable behavior.
705. Press Space on a focused enabled button and verify that its documented activation event fires once.
706. Tap an enabled button once on a touch device and verify that one intended activation reaches its handler.
707. Render the longest supported button label and verify that no glyph is covered by its trailing icon.
708. Switch the button between supported themes and verify that its foreground/background pair uses the approved tokens for each theme.
709. Verify lifecycle cleanup.
710. Verify the documented public API.

## Number stepper

711. Increment a stepped value from its declared minimum offset.
712. Disable the decrement control at the inclusive lower bound.
713. Parse a pasted fractional value using the declared precision.
714. Keep the emitted numeric value free of binary rounding tails at the display precision.
715. Handle an empty editing buffer without emitting a fabricated zero.
716. Stop auto-repeat when the pointer leaves a held step button.
717. Preserve a controlled stepper's displayed value after the parent rejects an update.
718. Expose the units outside the editable number string.
719. Retain caret position when formatting is deferred until blur.

## Combobox contract

720. Keep keyboard highlight distinct from the committed option.
721. Close the suggestions list after selection when configured for single choice.
722. Ignore duplicate options sharing the same stable key or surface a development error.
723. Preserve the typed query when the highlighted result disappears.
724. Update the active descendant only to an option present in the DOM.
725. Commit a free-form entry only in the documented free-entry mode.
726. Use the selected option's key as the submitted value.
727. Show the clearing affordance only when clearing is permitted.
728. Suppress option acceptance while an input method composition is active.

## Disclosure panel

729. Connect the disclosure trigger to its own panel ID.
730. Keep the expanded state synchronized with externally controlled open state.
731. Retain form values inside a collapsed panel when persistence is promised.
732. Allow several panels to stay open in multi-expand mode.
733. Keep exactly the documented selection count in mandatory-single mode.
734. Exclude collapsed panel descendants from sequential keyboard navigation.
735. Keep nested disclosure activation from toggling its ancestor.
736. Expose the disclosure title as a discoverable heading where it introduces a section.
737. Restore the trigger as focus owner if collapsing removes the focused control.

## File picker

738. Return the selected file list in selection order where ordering is part of the contract.
739. Permit reselection of the same file after explicit removal.
740. Reject excess selections without silently replacing earlier accepted files.
741. Keep a file's display name separate from its storage identifier.
742. Render a removal action for each removable attachment.
743. Keep the drop zone's drag highlight active while moving across its child nodes.
744. Show per-file validation results after a mixed-validity drop.
745. Treat canceling the system chooser as leaving the selection unchanged.
746. Release local preview object URLs when a file is removed.

## Range control

747. Expose separate minimum and maximum thumbs in a dual-ended range.
748. Prevent thumb crossing when ordering is constrained.
749. Move a focused thumb by the documented keyboard step.
750. Announce a formatted value such as a price alongside its numeric position.
751. Use the nearest permitted tick for a snapped drag release.
752. Allow the track endpoint to select the exact maximum.
753. Preserve the active thumb identity when both thumbs coincide.
754. Respect reversed visual direction without reversing the stored endpoints.
755. Cancel a range drag without committing a partial selection where commit-on-release is promised.

## Tabs component

756. Maintain a single selected tab in a single-panel tab set.
757. Honor manual activation by keeping arrow navigation from changing panels.
758. Make Home move to the first enabled tab when supported.
759. Choose a surviving neighbor when the selected tab is removed.
760. Associate each tab panel with its controlling tab by a unique identifier.
761. Keep disabled tabs out of activation while following the documented focus policy.
762. Retain panel-local state when keep-mounted mode is enabled.
763. Scroll the newly selected tab into view in an overflowing tab strip.
764. Expose vertical orientation when arrow behavior follows a vertical layout.

## Data grid component

765. Keep row selection bound to record keys after sorting.
766. Render the selection checkbox's mixed state for a partial page selection.
767. Emit the documented sort direction on a second header activation.
768. Exclude non-selectable rows from select-all counts.
769. Keep a column-resize grip from triggering header sorting.
770. Preserve the width of pinned columns during horizontal scrolling.
771. Expose row actions independently of primary row selection.
772. Honor the controlled page index after data shrinks below the current page.
773. Supply logical row positions for virtualized grid rows.

## Date selection

774. Use a stable date-only value for a date-only picker.
775. Prevent activation of days outside the enabled date interval.
776. Restore the displayed month to the selected date when reopening if promised.
777. Keep weekday headings aligned with the configured week start.
778. Render adjacent-month days with their actual year and month.
779. Reject an unavailable end date after the start date changes.
780. Handle February 29 using the selected year.
781. Keep a draft range distinct from a committed range before Apply.
782. Do not clear the selected date merely because the preview month changed.

## Toast component

783. Assign a stable key so an update can replace the matching toast.
784. Pause the dismiss timer while the toast's action has keyboard focus.
785. Keep persistent notifications outside automatic timeout logic.
786. Expose a deterministic order when multiple notifications arrive together.
787. Invoke a toast action callback once per accepted activation.
788. Remove a dismissed toast's interactive descendants from the focus sequence.
789. Group duplicate messages only when the deduplication key matches.
790. Keep an undo affordance available for the full advertised undo interval.
791. Return the documented dismissal reason to the caller.

## Navigation menu component

792. Open a submenu from its owning item rather than from a neighboring item.
793. Keep menu checkbox values stable when the menu closes.
794. Expose the submenu relationship on the owning item.
795. Skip separators during arrow-key item traversal.
796. Return focus one menu level on submenu Escape.
797. Treat an item with a link destination as a navigable link.
798. Match typeahead against the visible item text.
799. Allow a disabled menu item to follow the component's documented focus convention without activating.
800. Clear stale typeahead input after its configured interval.
