# 09 · Responsive layout

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

801. At 320 CSS pixels wide, verify that horizontal overflow does not hide the header's primary navigation control.
802. Test at the widest supported width.
803. Increase browser zoom to 200% and verify that the header's main navigation can still be opened.
804. Check intermediate widths around the mode switch.
805. Verify the tab order across breakpoints.
806. Check portrait and landscape.
807. Check safe-area insets where relevant.
808. Verify long unbroken content.
809. Verify horizontal overflow handling.
810. Check with browser toolbars and virtual keyboard where applicable.

## Responsive navigation

811. Keep the active destination visible after moving from a rail to a drawer.
812. Release any drawer-imposed body scroll constraint when switching to desktop navigation.
813. Prevent mobile and desktop menu copies from both remaining tabbable.
814. Preserve the user's current workspace in the compact switcher.
815. Keep a wrapped site name outside the menu toggle's target.
816. Return from a narrow open menu to the corresponding desktop destination after resizing.
817. Maintain a visible route to destinations moved into overflow.
818. Check menu anchoring after a tablet enters split-screen.
819. Allow the final mobile navigation item to scroll above the home indicator.

## Responsive comparison

820. Preserve feature-to-plan associations when a wide table becomes stacked cards.
821. Keep the same comparison units on both sides of the layout switch.
822. Show plan identity before individual features on a narrow stacked comparison.
823. Confine table panning to the table container when scrolling is intentional.
824. Keep the sticky row-heading column narrower than the available comparison viewport.
825. Preserve billing-period selection when pricing cards rearrange.
826. Provide access to lower-priority comparison columns in the compact view.
827. Prevent a sticky comparison header from obscuring the first row at high zoom.
828. Test unequal plan-name lengths at the exact card wrap boundary.

## Dashboard layout

829. Move secondary widgets below the primary decision widget before shrinking the primary chart below readability.
830. Let a chart remeasure after its parent sidebar collapses.
831. Keep paired KPI labels with the values they describe after grid reordering.
832. Avoid stretching a short metric tile to the width of a full dashboard row unless specified.
833. Keep a date-range selector reachable in the compact dashboard header.
834. Verify aspect-ratio changes preserve visibility of the chart's end labels.
835. Retain the selected dashboard tab after device rotation.
836. Preserve the user's open drilldown when a split panel becomes a full page.
837. Keep an expanded dashboard notice from hiding the first actionable metric.

## Item editor

838. Move the inspector to a reachable compact control when side-by-side panels no longer fit.
839. Keep the document canvas usable after an on-screen keyboard opens.
840. Preserve unsaved text across an editor layout-mode change.
841. Keep the active text insertion point visible inside a shortened editing pane.
842. Wrap editor toolbar groups at command boundaries.
843. Prevent a resized inspector from leaving the canvas with zero usable width.
844. Keep undo history intact after moving controls into mobile overflow.
845. Expose a compact replacement for desktop-only hover handles.
846. Check the focused editor command remains visible when a tablet window narrows.

## Media gallery

847. Use portrait-specific artwork when the wide crop removes the main subject.
848. Reserve the correct aspect ratio before a narrow gallery image loads.
849. Keep video controls within the displayed video bounds after rotation.
850. Preserve lightbox image identity when gallery column count changes.
851. Avoid downloading a desktop-sized hero for a genuinely small supported slot.
852. Give the thumbnail strip an independent overflow boundary on narrow screens.
853. Retain full-image access when labels move below thumbnails.
854. Recompute responsive image sizes after a persistent sidebar changes available width.
855. Keep panorama panning independent of the page's vertical scroll.

## Product detail

856. Keep variant selection above the purchase action in the mobile reading sequence.
857. Expose product details moved out of a wide side panel.
858. Keep the selected quantity when a sticky purchase bar appears.
859. Prevent a fixed purchase bar from covering the final product option.
860. Render the same final price in the compact purchase bar and full summary.
861. Ensure the zoomed product image can close in a short landscape viewport.
862. Limit thumbnail columns before each item becomes indistinguishable.
863. Put long size labels on multiple lines before hiding available variants.
864. Verify the product identifier remains visible after a translated title wraps.

## Form reflow

865. Stack related address fields in the intended entry sequence at narrow widths.
866. Keep validation messages within their field's layout column.
867. Place compact field hints below inputs before shrinking inputs beyond usability.
868. Preserve the billing address checkbox's association when columns collapse.
869. Keep an expanded password requirement list inside the form's reading column.
870. Check the final submit control above a mobile keyboard with browser chrome visible.
871. Allow a native date picker to open without horizontal page overflow.
872. Keep an error-summary link aligned with its field after landscape reflow.
873. Maintain entered digits when a payment form switches to its compact layout.

## Component containers

874. Test an embedded card in a narrow parent on a wide viewport.
875. Trigger the compact toolbar according to usable container space when embedded.
876. Verify a nested grid reflows independently of its outer grid.
877. Avoid container-query feedback loops when child content changes a container's intrinsic size.
878. Keep the fallback layout usable where container queries are unsupported.
879. Respect the parent writing mode when choosing inline-size breakpoints.
880. Verify a resizable panel can cross its component breakpoint in both directions.
881. Constrain an iframe embed to the width of its actual host column.
882. Keep intrinsic min-content width from forcing a flex child outside its parent.

## Browser and device chrome

883. Keep fixed footer controls above the device's bottom inset.
884. Prevent a notched landscape edge from covering the main navigation action.
885. Use a visible viewport measure for an overlay that must fit during keyboard display.
886. Avoid jumping an input away during mobile address-bar collapse.
887. Keep tappable controls clear of a fold hinge where segmented layout is supported.
888. Test a short landscape viewport with persistent browser controls shown.
889. Allow image-viewer close controls to remain reachable under standalone app chrome.
890. Prevent full-height panels from growing indefinitely as virtual keyboard geometry updates.
891. Preserve the scrolled item when a mobile browser toolbar reappears.

## Large displays and embeds

892. Bound reading width independently of a large external monitor's width.
893. Keep stretched hero images within the approved maximum crop.
894. Limit the maximum usable width of a modal content column.
895. Use an expanded grid only when actual content can fill its columns.
896. Prevent excessive gutters from isolating labels from related controls on ultrawide screens.
897. Test the site inside a constrained preview frame as well as a full browser tab.
898. Keep global notices aligned with the main content on an ultrawide display.
899. Anchor floating page actions to the intended content region on large canvases.
900. Verify the last row of a fluid card grid does not expand beyond the chosen card width.
