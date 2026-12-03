# 23 · FLIP and shared layout

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

2201. Record the First bounds.
2202. Record the Last bounds after committing layout.
2203. Verify the Invert transform reconstructs the First bounds.
2204. After the tab indicator completes its FLIP animation, verify that its residual transform is equivalent to identity within the established rendering tolerance.
2205. Check scale compensation on nested content.
2206. Verify stable element identity or scoped layoutId.
2207. Measure interaction-attributable layout shift as zero including hadRecentInput entries.
2208. Check behavior across scrolled ancestors.
2209. Retarget on a second mutation during playback.
2210. Check focus remains on the logically active item.

## Tab underline morph

2211. Measure the selected tab's content bounds when the underline follows text rather than the tab box.
2212. Use the actual final tab width for a transition between unequal labels.
2213. Apply the tablist's scroll offset before deriving a horizontal indicator displacement.
2214. Recompute the destination underline after the selected label's font swaps.
2215. Keep an underline anchored to the active tab when the tab list changes from horizontal to vertical.
2216. Use the logical reading direction when resolving asymmetric indicator insets.
2217. Align the first underline frame with the old indicator instead of the newly selected label.
2218. Terminate shared-indicator playback at the latest selected tab after a tab is inserted.
2219. Check a fractional tab width at noninteger browser zoom for an end-of-morph gap.

## Filter-chip rearrangement

2220. Capture chip rectangles before a wrapped filter row removes the selected chip.
2221. Match surviving chips by filter identity after sort order changes.
2222. Transform a chip across both axes when its target moves onto another line.
2223. Keep the remove glyph circular while its parent chip changes width.
2224. Measure the destination after the last row of empty chip space disappears.
2225. Start a newly introduced chip from its approved entry treatment when no prior rectangle exists.
2226. Exclude a removed filter's exit copy from the next measurement of surviving chips.
2227. Keep the applied filter count outside the moving chip group's shared identity scope.
2228. Verify clear-all does not animate an old chip into an unrelated default filter.

## Card-to-detail transition

2229. Use the chosen card's media frame as the origin of the expanded hero.
2230. Match the source image's visible crop to the detail image's first presented crop.
2231. Compensate a nested wordmark for unequal horizontal and vertical parent scale.
2232. Switch semantic ownership from card to detail without exposing duplicate interactive copies.
2233. Recalculate the return target if the original card moved while the detail was open.
2234. Use a fallback exit when the originating card was filtered out.
2235. Keep a shadow rendered by an external wrapper from distorting as the hero resizes.
2236. Measure the destination after its final aspect-ratio constraint has resolved.
2237. End the return morph with the original card visible rather than an orphaned transition clone.

## Grid reorder

2238. Snapshot all affected grid items before committing a sort.
2239. Exclude unrelated stationary grid items from unnecessary FLIP transforms.
2240. Preserve a moved item's source-to-destination match when two titles are identical.
2241. Measure grid positions after responsive track widths have settled.
2242. Handle a grid item's row-span change without stretching its text.
2243. Apply inverse translation relative to the reordered grid's coordinate space.
2244. Clear temporary transforms before the next intrinsic grid measurement.
2245. Verify an item moving diagonally lands in its assigned cell at the last frame.
2246. Avoid animating a recycled empty slot as though it were a persistent grid item.

## Nested layout groups

2247. Subtract the parent's displacement from child displacement when both groups animate.
2248. Compensate inherited parent scale before computing a nested icon's playback scale.
2249. Keep group identity scoped so repeated child keys in adjacent lists never cross-morph.
2250. Measure nested target bounds after the outer layout's final commit.
2251. Keep a child using independent rotation from losing that rotation during layout playback.
2252. Verify a parent-only move does not trigger redundant child inversion.
2253. Avoid reapplying a parent's scroll correction to an already corrected child coordinate.
2254. Release per-group measurements when an entire nested group unmounts.
2255. Check the final nested text baseline against the unanimated layout.

## Scroll containers

2256. Measure both rectangles in the same viewport or content coordinate system.
2257. Rebase a destination when a nested scrolling ancestor moves between snapshots.
2258. Keep a sticky header's fixed offset out of an ordinary list row's displacement.
2259. Ignore a visual viewport change caused solely by browser chrome when matching document coordinates.
2260. Include horizontal scroll displacement in a wide board's card transition.
2261. Capture the final gap after scrollbar appearance changes the layout width.
2262. Stop or remeasure a shared-element transition when the source leaves a virtualized scroll region.
2263. Preserve the scroller's actual position while placing the inverse transform.
2264. Validate a transition across two scrollers using each scroller's own offsets.

## Responsive reflow

2265. Record a split pane's final usable width after its sibling collapses.
2266. Choose a new layout snapshot when rotation invalidates an in-flight destination.
2267. Use a nonspatial fallback when either shared element has zero measurable area.
2268. Keep an embedded control's label readable while its host switches grid columns.
2269. Allow line boxes to reach their final flow geometry before applying visual inversion.
2270. Measure the target's logical inline size correctly under a changed writing mode.
2271. Include the new safe-area padding when moving a toolbar across responsive layouts.
2272. End an aspect-ratio-changing panel morph with undistorted child media.
2273. Remove obsolete inline inversion styles when the responsive branch remounts.

## Geometry and origins

2274. Use a transform origin that matches the inversion math used for the captured rectangle.
2275. Remove preexisting translation from a layout delta when measuring transformed bounds.
2276. Compose layout translation with an existing authored transform in a documented order.
2277. Avoid division by zero for collapsed source or target dimensions.
2278. Preserve subpixel precision in the inversion matrix until presentation.
2279. Compare all four mapped corners when the source is inside a transformed ancestor.
2280. Normalize border-box versus content-box measurements before computing scale.
2281. Fail a morph that aligns the top-left corner while the opposite corner drifts outside tolerance.
2282. Verify the inverse matrix is finite before assigning it to the shared element.

## Overlay morphs

2283. Map an origin measured inside an application shell to the overlay portal's coordinate system.
2284. Exclude the source trigger from duplicate hit testing while a visual clone overlaps it.
2285. Keep a dialog's close icon at normal aspect ratio during trigger-to-panel expansion.
2286. Measure popover geometry after collision handling flips it to the opposite side.
2287. Use the actual trigger rectangle when returning a help bubble to a moved control.
2288. Keep dialog focus on the live dialog while a separate inert surface carries the morph.
2289. Restore the source trigger's visibility if an overlay transition is canceled midway.
2290. Drop the shared return animation if the trigger's workspace is no longer active.
2291. Release the overlay clone only after the destination surface owns its final visual position.

## Verification fixtures

2292. Run the same layout mutation with motion disabled to establish the final geometry baseline.
2293. Compare neighboring unchanged anchors across frames to detect unintended movement.
2294. Record the element keys alongside before-and-after bounds in a FLIP investigation.
2295. Capture the first inverted frame before playback starts when diagnosing a one-frame jump.
2296. Check the final hit-test point against the visible destination after transform cleanup.
2297. Inspect one narrow-to-wide morph for both glyph distortion and final text reflow as separate observations.
2298. Verify reused transition IDs are unique among simultaneously mounted peers.
2299. Measure a second mutation during the first playback from the current rendered geometry.
2300. Inspect layout reads and writes in a trace for per-item read-write alternation.
