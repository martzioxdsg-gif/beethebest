# 04 · Color and OKLCH

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

301. Use a named semantic token.
302. Measure contrast against adjacent colors.
303. Switch to dark mode and verify the inspected surface resolves to its approved dark-theme semantic token.
304. In a browser using the sRGB fallback, compare the rendered surface with the approved fallback swatch.
305. Read the surface's computed color and compare its converted OKLCH coordinates with the specified token using the project's rounding tolerance.
306. Check the forced-colors rendering.
307. Identify any out-of-gamut appearance shift.
308. Resolve the token through one source of truth.
309. Inspect the rendering over its actual background.
310. Check that color alone carries no essential meaning.

## Primary button

311. Measure the text against the button fill at rest.
312. Inspect the pressed fill against the surrounding panel.
313. Retain a distinct focus ring on the darkest CTA variant.
314. Check disabled text against its actual disabled fill for the project readability target.
315. Verify the selected state has a non-color cue.
316. When the border identifies the button boundary, compare its rendered contrast with each adjacent surface against the applicable contrast target.
317. Check white label contrast after reducing accent chroma.
318. Keep the primary action identifiable in grayscale.
319. Inspect the text on every stop beneath a gradient button.

## Alerts

320. Reserve destructive red for a destructive or failed state.
321. Give success a distinct icon shape.
322. Keep warning text readable on its tinted surface.
323. Check banner links separately from banner text.
324. Verify warning and information remain distinguishable under deuteranopia simulation.
325. Avoid applying reduced opacity to both alert fill and copy together.
326. Measure the dismiss icon on each alert variant.
327. Check the alert border against both neighboring surfaces.
328. Retain the semantic label when system colors override fills.

## Chart palette

329. Distinguish neighboring lines at their intersections.
330. Give missing values a separate encoding from zero.
331. Keep categorical colors stable after a filter change.
332. Center a diverging palette on the defined neutral value.
333. Check sequential lightness ordering survives grayscale conversion.
334. Reserve the highlight hue for the active series.
335. Test legend swatches against the plot background.
336. Measure annotation text over the densest data region.
337. Pair patterned fills with otherwise confusable categories.

## Dark theme

338. Keep elevated panels discernible from the base layer.
339. Measure secondary copy after theme inversion.
340. Avoid clipping the lightest chart line against the dark canvas.
341. Check the logo's optical weight on the dark surface.
342. Preserve photographic colors outside theme token transforms.
343. Identify disabled toggles without relying on a near-black track.
344. Inspect the active tab underline on the raised header.
345. Keep selection highlights readable behind editable text.
346. Verify neutral dividers survive display brightness reduction.

## Brand tokens

347. Map the campaign accent to a named semantic use.
348. Record the OKLCH coordinates for the approved hero color.
349. Check the sRGB fallback against the approved reference.
350. Verify gamut mapping preserves the intended hue family.
351. Separate product-category colors from status tokens.
352. Give inverse foreground its own contrast check.
353. Keep decorative accents out of error token aliases.
354. Document the allowed surface for each pale brand tint.
355. Compare mapped accent swatches on the supported output profiles.

## Media overlays

356. Measure the lowest contrast between the label foreground and the actual image pixels directly behind its glyph region.
357. Verify the scrim remains effective after portrait cropping.
358. Keep overlay controls recognizable on a near-black photograph.
359. Test caption text over the busiest frame in the approved clip.
360. Check transparent pixels over the actual page background.
361. Verify text stays readable before the poster loads.
362. Keep overlay selection visible after the underlying image changes.
363. Use a stable fallback backing for unpredictable user images.
364. Check the image credit against the final composited footer.

## Forms

365. Distinguish invalid and required states using text.
366. Check placeholder contrast against the editable fill.
367. Keep autofilled text readable under browser autofill color.
368. Measure focus borders on pale input backgrounds.
369. Check error text on both card and base surfaces.
370. Preserve cursor visibility on the darkest input theme.
371. On the native checked control, verify the checkmark remains distinguishable from its accent-colored fill.
372. Keep readonly and editable fields distinguishable.
373. Verify the selected option remains distinct in a native menu.

## System palettes

374. Retain visible control boundaries with forced colors enabled.
375. Use system highlight text for selected content when appropriate.
376. Verify icon-only controls survive background-image suppression.
377. Keep outline focus indicators visible in a forced palette.
378. Check a transparent border does not become a false error indicator.
379. Retain link recognition after user style overrides.
380. Expose the selected radio mark with system foreground colors.
381. Check disabled system controls on a high-contrast desktop.
382. Inspect SVG strokes that inherit currentColor after inversion.

## Print and export

383. Check the grayscale invoice preserves total hierarchy.
384. Keep colored chart areas distinguishable in monochrome output.
385. Verify exported PNGs include the intended background.
386. Compare CMYK proof accents with the authorized print sample.
387. Keep white-on-color labels readable when backgrounds are omitted.
388. Preserve the warning message when the badge tint disappears.
389. Verify colors in a downloaded PDF at actual page size.
390. Include a legend for heatmap intensity in printed reports.
391. Check translucent annotations on the flattened export.

## Interaction layers

392. Measure the focus ring outside a translucent dialog.
393. Keep the dragged item's boundary visible above the drop target.
394. Check hover links over selected table rows.
395. Distinguish a pressed chip from a permanently selected chip.
396. Verify the dropdown shadow is supplemental to its visible edge.
397. Check nested selection fills after alpha compositing.
398. Keep unread markers discernible on active navigation items.
399. Inspect disabled shortcuts inside a highlighted menu row.
400. Verify the overlay backdrop preserves readable foreground text.
