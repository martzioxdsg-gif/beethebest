# 18 · Performance baseline

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

1701. Record the device and browser.
1702. Measure on a representative device.
1703. Compare a cold run with a warm run.
1704. Identify the longest blocking task.
1705. Inspect the initial-route network trace and flag a duplicate transfer of identical bytes that has no documented functional dependency.
1706. Measure layout shift where relevant.
1707. Check under network throttling.
1708. Check resource cleanup.
1709. Measure the interaction delay where relevant.
1710. Save the trace alongside the result.

## Document discovery

1711. Compare the arrival time of the HTML first byte against the route budget.
1712. Ensure the critical hero image URL can be discovered from the initial HTML when server-rendered.
1713. Confirm the first visible text paints before optional chat initialization.
1714. Check that a noncritical analytics script does not block HTML parsing.
1715. Start the primary stylesheet request before loading below-the-fold media.
1716. Inspect the redirect count before the canonical landing page returns HTML.
1717. Verify the chosen viewport is declared before responsive resource selection.
1718. Measure time from navigation start to the first user-readable result.
1719. Identify the final largest-contentful element using its recorded selector.

## Hero media delivery

1720. Avoid lazy loading the actual above-the-fold LCP candidate.
1721. Serve a responsive candidate appropriate to rendered width and device pixel ratio.
1722. Keep thumbnail and hero image URLs distinct when their transfer budgets differ.
1723. Verify the generated image's MIME type matches the fetched resource.
1724. Reserve the hero's intrinsic aspect ratio before image decode.
1725. Compare decoded image dimensions against the pixel area actually displayed.
1726. Ensure preloading the hero does not cause a second fetch for a different candidate.
1727. Measure the delay from hero download completion to its first visible paint.
1728. Place only the first visible slide in the initial high-priority image set.

## Interaction traces

1729. Separate input delay from event-handler time when diagnosing a slow click.
1730. Measure the presentation delay between handler completion and visual feedback.
1731. Identify the specific event responsible for the slowest tested interaction.
1732. Profile keyboard input during an active background list refresh.
1733. Confirm the search field echoes a keystroke before its deferred results update.
1734. Locate an expensive synchronous serialization inside a submit handler using its stack.
1735. Test whether debouncing the remote search still renders local input immediately.
1736. Compare the first and subsequent expansion of the same collapsed tree.
1737. Verify a measurement endpoint includes the frame showing the interaction result.

## Bundle composition

1738. Keep editor-only code out of the landing route's initial execution path.
1739. Identify duplicate copies of a library by inspected bundle module paths.
1740. Confirm a lazy-loaded panel requests its chunk on first use.
1741. Check that revisiting a loaded panel reuses its downloaded code.
1742. Compare compressed transfer size with uncompressed main-thread parse cost.
1743. Verify production bundles exclude development-only runtime diagnostics.
1744. Record the largest code contribution to the route budget by module.
1745. Measure the cost of a new dependency against the immediately preceding build.
1746. Verify an optional feature can fail to load without repeated chunk-download loops.

## Long result lists

1747. Keep mounted row count bounded during a long virtualized scroll.
1748. Retain the focused item or explicitly transfer focus before recycling its row.
1749. Measure list commit time against the configured frame budget.
1750. Confirm offscreen row thumbnails defer their actual network requests.
1751. Avoid rebuilding unchanged rows on a single-row selection.
1752. Compare search latency at both median and upper-bound record counts.
1753. Keep a cached height measurement valid only for its matching row width.
1754. Check whether a rapid filter sequence triggers work for superseded result sets.
1755. Profile scroll to the final record after thousands of earlier rows have been recycled.

## Fonts and text

1756. Count font transfers for the approved landing-page language subset.
1757. Exclude a bold face request when no above-the-fold text uses it.
1758. Verify the font response permits reuse on the next same-origin route.
1759. Measure invisible-text duration when font download is deliberately delayed.
1760. Identify the exact text element that moves at webfont substitution.
1761. Check whether preload and CSS font requests share credentials mode.
1762. Confirm fallback text remains visible if the font origin is unavailable.
1763. Measure headline reflow when moving from fallback to approved font metrics.
1764. Budget the combined transfer of separately loaded variable font subsets.

## Memory retention

1765. Compare retained DOM node counts after repeated dialog open-close cycles.
1766. Find detached chart containers in a post-navigation heap snapshot.
1767. Confirm a removed canvas releases its per-instance application references.
1768. Check that a canceled file preview releases its object URL.
1769. Count global event listeners before and after repeated widget remounts.
1770. Verify old dataset buffers become collectible after changing workspaces.
1771. Limit growth of an in-memory thumbnail cache under unique-image browsing.
1772. Check inactive polling timers cease firing after the final subscriber leaves.
1773. Repeat the same idle interval before comparing post-GC heap baselines.

## Network and caching

1774. Inspect cache-control behavior for versioned static assets on a warm visit.
1775. Confirm changing an asset fingerprint fetches the new file after deploy.
1776. Measure waterfall serialization caused by an unnecessary dependent fetch.
1777. Coalesce simultaneous identical read requests within the same authorization scope.
1778. Check that an aborted navigation stops spending bandwidth on disposable requests where supported.
1779. Record response-body bytes separately from transfer overhead in the network budget.
1780. Test stale-while-revalidate behavior using a response older than its freshness window.
1781. Verify an error retry sequence respects the project's backoff ceiling.
1782. Measure the total transferred bytes required for one completed user task.

## Rendering cost

1783. Identify a forced style or layout flush immediately following a DOM write.
1784. Batch geometry reads before geometry writes in a measured hot loop.
1785. Determine which subtree repaints when a single row updates.
1786. Check paint bounds during movement of a sticky header.
1787. Measure the effect of an expensive visual filter on the target mobile device.
1788. Profile the GPU memory cost of simultaneously promoted large layers.
1789. Verify removing an offscreen animation reduces frame work in the trace.
1790. Check that measuring the layout itself does not run once per inactive frame.
1791. Profile the first visible redraw after returning from a background tab.

## Measurement validity

1792. Record the exact production build identifier alongside each benchmark.
1793. Discard runs whose background task or thermal state violates the agreed protocol.
1794. Summarize repeated samples with the prespecified statistic.
1795. Use the same cache state in both sides of an optimization comparison.
1796. Separate lab measurements from field observations in a release report.
1797. Tie a performance regression threshold to its user-facing route.
1798. Report field measurements with their observation window and sample size.
1799. Label an unavailable performance API as unsupported in the evidence.
1800. Compare equivalent content payloads before attributing a speedup to code.
