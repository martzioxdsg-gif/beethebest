# 24 · Gesture drag and inertial settling

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

2301. Define axis intent before consuming movement.
2302. Verify native cross-axis scrolling.
2303. Track velocity using timestamped samples.
2304. Test fast short flick with the expected destination.
2305. Test slow long drag with the expected destination.
2306. Apply bounded rubber-band resistance at custom drag limits.
2307. Drag the drawer beyond its original handle and verify pointer capture ends after release.
2308. Reset cleanly on pointercancel.
2309. Check reverse flick sign and units.
2310. Offer an equivalent action without drag.

## Pointer sampling

2311. Preserve a stationary press as zero release speed when the last movement predates the gesture's sampling window.
2312. Discard a motion sample whose timestamp goes backward before estimating release velocity.
2313. Handle two positions with the same timestamp without producing an infinite launch speed.
2314. Use the latest confirmed pointer position rather than a predicted sample for the final snap decision.
2315. Keep a single pointer stream from counting both a coalesced sample and its duplicate dispatch endpoint twice.
2316. Convert the observed motion into the drag container's coordinate system before comparing it with local snap thresholds.
2317. Bound velocity estimates from a single extreme event gap by the documented release policy.
2318. Measure release speed over a time interval rather than a fixed number of frames on a variable-refresh display.
2319. Reset the velocity history when the controlling pointer changes between separate drags.

## Snap point selection

2320. At rest between two stops, choose the documented nearest reachable snap point.
2321. After a directional flick from an exact midpoint, select the stop in the direction of release.
2322. Filter a disabled intermediate stop from the set of candidate destinations.
2323. Collapse coincident snap points before choosing a nearest destination.
2324. Keep the selected snap index in range when a layout change removes the last stop.
2325. Test a gesture just below the configured flick threshold against the distance-based branch.
2326. Test an equality case at the configured swipe-distance threshold against the documented inclusive or exclusive rule.
2327. After a drag reverses near release, resolve the destination from the release motion rather than the earliest displacement.
2328. Preserve the current stop when both release speed and displacement fall inside the intentional dead zone.

## Elastic bounds

2329. Keep overscroll continuous where raw movement first reaches the resistance boundary.
2330. Measure two equal increments beyond a custom edge and verify the farther increment moves the surface less.
2331. Reverse direction from an overscrolled position and verify motion immediately follows the pointer back.
2332. Keep the stored logical scroll extent unchanged while the drawn edge stretches.
2333. On release outside the allowed domain, return to a legal resting position without persisting an out-of-range value.
2334. At a content extent smaller than the viewport, disable custom travel along that collapsed axis.
2335. Apply resistance only to the overshooting portion when one pointer sample crosses a boundary.
2336. Recalculate the resisting boundary when the content extent shrinks during a drag.
2337. Use one elastic effect at a nested edge so application and platform resistance do not visibly compound.

## Direct manipulation

2338. Preserve the initial finger-to-object offset when grabbing away from the object's center.
2339. Apply the pointer delta once when a dragged element is already inside a scaled parent.
2340. Keep the grabbed point under the finger when an ancestor scrolls during the gesture.
2341. Rebase the gesture origin after an allowed geometry change without teleporting the object.
2342. Ignore an additional finger's coordinate updates while a single-pointer item drag is active.
2343. When a drag begins on a control inside a movable card, honor the declared control-versus-card precedence.
2344. Keep a pointer movement below the drag activation slop eligible for an ordinary tap.
2345. Suppress the synthetic activation following a successful drag when it would open the dragged item.
2346. Allow a deliberate text selection in an editable area without starting the surrounding card drag.

## Drawer and scroll coexistence

2347. Let vertical content scroll continue while the drawer body still has scrollable content above its top edge.
2348. Start a downward sheet drag from scrollable content only after the agreed top-edge handoff condition.
2349. Keep a drag from the dedicated sheet handle independent of the inner list's scroll offset.
2350. After an upward sheet drag reaches its expanded stop, allow the next eligible movement to scroll the content.
2351. Avoid translating the underlying page when a user is actively dragging only the sheet's handle.
2352. Recompute the collapsed sheet target when the visible viewport changes because the keyboard opens.
2353. Keep a sheet's selected stable detent after a device rotation that changes its pixel height.
2354. Test a sheet with no scrollable children so its handle remains usable.
2355. Prevent a horizontally scrolling gallery inside the sheet from inadvertently lowering the sheet on a shallow diagonal gesture.

## Dismissible notifications

2356. Leave an unrelated notification's translation unchanged while swiping the active toast.
2357. Commit removal to the same toast ID if the stack reorders during its swipe.
2358. Pause a timed toast's expiry while the user is actively manipulating it.
2359. Restore the toast's remaining timeout after an unsuccessful manual dismissal.
2360. Disable swipe-to-dismiss for a notification marked persistent by its interaction contract.
2361. Keep the dismiss threshold proportional to the active card when the toast width changes across breakpoints.
2362. Return a canceled toast to its exact stack slot after another toast is inserted behind it.
2363. Keep toast action buttons tappable after an unsuccessful swipe attempt.
2364. Remove the dragged toast exactly once when its outgoing transition and timeout would otherwise finish together.

## Reorder interaction

2365. Move the insertion indicator only after crossing the configured neighbor boundary.
2366. Base reorder placement on the dragged item's stable identity after a neighboring item is inserted.
2367. Exclude a non-droppable group header when calculating the next insertion index.
2368. Stop edge autoscroll when the pointer leaves the list's activation zone.
2369. Recompute hovered drop targets while edge autoscroll moves the list under a stationary pointer.
2370. Restore the original ordering when a reorder session is explicitly canceled.
2371. Keep the dragged item's visual placeholder at the measured item height in a variable-height list.
2372. Report the final ordering only after a valid drop has committed.
2373. Reject a drop into a disabled group without leaving a gap in either list.

## Inertial continuation

2374. Compute the first inertial position from the actual release position.
2375. Seed any decay animation with the observed release velocity along the accepted axis.
2376. Stop an unconstrained inertial track when its documented low-speed resting condition is reached.
2377. Cap a fling at the reachable end when the projected free-decay destination lies outside its domain.
2378. Verify two redraw schedules with the same timestamps yield equivalent inertial position at the same elapsed time.
2379. Catch a moving carousel at its displayed position when a second drag starts during deceleration.
2380. Use the retained in-bounds velocity when transitioning from a free drag to the intended snap spring.
2381. Avoid integrating a long background-tab pause as one visible leap when gesture motion resumes.
2382. End the inertial animation's frame subscription once the object is settled.

## Coordinate conventions

2383. Map a physical rightward drag to the documented logical direction in RTL navigation.
2384. Project pointer travel onto the track direction for a rotated slider.
2385. Account for device pixel ratio only once when feeding CSS-pixel deltas into a canvas control.
2386. Use the same coordinate basis for a drop target's bounds and the pointer hit test.
2387. Check the card's swipe distance against its current displayed width rather than its source image width.
2388. Keep vertical page displacement independent of horizontal carousel progress after axis lock.
2389. Allow a browser-reserved edge navigation gesture where the product's interaction contract defers to the browser.
2390. Snap to the last actual item rather than an empty gap when carousel items have different widths.
2391. Keep a mirrored camera preview from reversing an unrelated page gesture direction.

## Termination and recovery

2392. Clear the active drag state when pointer capture is unexpectedly lost.
2393. Stop a pending drag activation timer when its initiating pointer is released.
2394. Restore the ordinary cursor after dragging outside the application window and returning.
2395. Leave no fixed drag ghost behind if the source item is removed during its gesture.
2396. Roll back a rejected remote reorder to the last confirmed logical sequence.
2397. On reduced-motion activation during a release, resolve to the already chosen destination without replaying the swipe.
2398. Keep focus on a surviving logical neighbor after a keyboard-equivalent dismissal removes the focused item.
2399. Expose a committed drag value to the component's consumer exactly once per completed change.
2400. After an interrupted gesture is cleaned up, start a new drag without inheriting the canceled pointer identifier.
