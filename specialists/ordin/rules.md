# 17 · Data visualization

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

1601. Verify unit labels.
1602. Ask a reviewer to read one marked trend point and compare the reported value with its source row at that scale.
1603. Insert a missing sample in a trend fixture and verify the chart does not convert it into a measured zero.
1604. Compare the trend chart's displayed axis endpoints with the range policy recorded for that metric.
1605. Verify tooltip access without mouse.
1606. Check equivalent nonvisual data.
1607. Verify color differentiation.
1608. Check narrow viewport legibility.
1609. Verify value formatting.
1610. Trace one displayed value back to its source.

## Period conversion

1611. Compute period conversion from summed eligible numerator and denominator when populations are disjoint.
1612. Deduplicate returning people across days when the metric counts distinct visitors.
1613. Exclude refunded orders when the documented metric counts settled nonrefunded orders.
1614. Display an undefined conversion when the denominator is zero.
1615. Keep filtered-out tenants out of both conversion operands.
1616. Align numerator and denominator to the same reporting timezone.
1617. Disclose that a partial current day has incomplete traffic.
1618. Match the displayed conversion percentage to the unrounded calculation before final formatting.
1619. Keep the selected conversion cohort unchanged when opening its drilldown.

## Time series

1620. Place irregularly sampled values at their actual timestamps.
1621. Break a line across an interval explicitly marked unobserved.
1622. Keep a recorded zero on the baseline as a real observation.
1623. Order samples chronologically before connecting them.
1624. Aggregate duplicate timestamps using the declared reducer.
1625. Mark the beginning of a forecast distinctly from measured history.
1626. Show the last complete bucket when the final bucket is still open.
1627. Preserve the calendar duration of a bucket during timezone changes.
1628. Prevent cumulative series from resetting at pagination boundaries.

## Ranked categories

1629. Sort descending bars by the same numeric value shown in labels.
1630. Break ties using the documented secondary key.
1631. Include a meaningful Other total when truncating to top categories.
1632. Keep bar lengths proportional to the displayed magnitude on a linear scale.
1633. Place negative bars on the opposite side of zero from positive bars.
1634. Keep the category label attached to its bar after sorting.
1635. Explain the selection basis for a top-N comparison.
1636. Include zero-valued named categories when the brief requires a complete roster.
1637. Use one comparison period for all ranked categories.

## Distribution views

1638. Make adjacent histogram bins use a documented shared-edge inclusion convention.
1639. Include the largest observed value in the final histogram bin.
1640. Represent unequal-width bins by area when the plot claims probability density.
1641. Specify whether the boxplot whiskers represent range or an outlier rule.
1642. Plot an actual outlier separately when the legend describes such marks.
1643. Use the agreed percentile method on a small known sample.
1644. Avoid displaying a median as an arithmetic mean.
1645. Show the number of observations behind a distribution summary.
1646. Keep independently filtered distributions on comparable axes when comparing spread.

## Stacked composition

1647. Make each 100-percent stack sum to the full whole before label rounding.
1648. Keep stack order consistent with legend order.
1649. Separate negative components from the positive stack baseline.
1650. Compute each composition share using the denominator for that specific group.
1651. Resolve a stack with zero total without drawing an invented share.
1652. Explain any hidden categories that contribute to a displayed total.
1653. Prevent stack segment labels from appearing in neighboring segments.
1654. Align an absolute-total overlay with the correct stack category.
1655. Expose each underlying component in the stack's data table.

## Interactive exploration

1656. Make a brushed range update the stated filter interval.
1657. Keep the active series selection synchronized between legend and chart.
1658. Clear a pinned data annotation when its record leaves the filtered dataset.
1659. Clamp pan bounds to the chart's disclosed data domain.
1660. Reset a zoomed chart to its original configured range.
1661. Use a stable record key for point selection after sorting.
1662. Display interval endpoints for a tooltip that summarizes a time bucket.
1663. Keep a comparison reference line registered to its actual numerical threshold.
1664. Update point counts when a legend filter changes the rendered sample.

## Maps and geography

1665. Normalize a population-rate choropleth by the documented population denominator.
1666. Distinguish a region with no data from the lowest observed rate.
1667. Match geographic keys to the correct administrative boundary version.
1668. Label aggregation units used in a regional map.
1669. Apply the same color breaks to maps displayed side by side for comparison.
1670. Locate a known reference coordinate inside its expected region.
1671. Use a point marker rather than coloring an entire area for a point event.
1672. Identify suppressed small-cell values without exposing private counts.
1673. Include the map's units and bin boundaries in its legend.

## Uncertainty and estimates

1674. Label a confidence band with its stated coverage level.
1675. Keep the estimate between its declared lower and upper interval bounds.
1676. Distinguish a prediction interval from uncertainty about a mean.
1677. Identify the source of a modeled estimate beside the chart.
1678. Preserve open-ended upper intervals without inventing finite caps.
1679. Avoid connecting error bars as if they were successive observations.
1680. Show the effective sample size for a survey estimate where supplied.
1681. Identify an imputed point separately from a measured point.
1682. Use the documented direction for asymmetric error bars.

## Export reconciliation

1683. Match the CSV row count to the visible filtered population before pagination.
1684. Retain exact base units in a machine-readable chart export.
1685. Include the applied reporting interval in an exported chart title.
1686. Keep hidden private series excluded from downloaded data.
1687. Escape category text containing a delimiter in tabular export.
1688. Reflect a changed aggregation level in the exported header.
1689. Keep the displayed series identity attached to its accessible table column.
1690. Preserve signed values when copying chart data into a spreadsheet.
1691. Reconcile the selected observation against a source row by stable ID.

## Specialized scales

1692. Reject nonpositive data on a positive-only log scale with visible handling.
1693. Place equal multiplicative ratios at equal distances on a log axis.
1694. Keep a signed diverging heatmap centered on the declared reference.
1695. Distinguish percentage-point differences from relative-percent changes in a delta label.
1696. Identify the measurement units on both enabled axes of a dual-axis chart.
1697. Identify the normalization baseline for an indexed series.
1698. Use equal units per axis when comparing geometric slopes is an explicit task.
1699. Keep a truncated magnitude axis visibly disclosed where such truncation is approved.
1700. Include the actual bin threshold when a color scale uses quantiles.
