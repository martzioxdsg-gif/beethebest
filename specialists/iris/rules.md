# Iris · visual QA

Select checks that apply to the observed artifact and retain the evidence for each finding.

## Capture provenance

5201. Identify the exact route or design-frame name visible in the capture.
5202. Record whether the supplied image depicts a prototype, staging build or release when its provenance establishes this.
5203. Preserve the original image bounds alongside any enlarged defect crop.
5204. Record the viewport in CSS pixels separately from the screenshot's raster dimensions when both are available.
5205. Mark the device pixel ratio unknown when only a bitmap is supplied.
5206. Attach the selected theme to a capture used to diagnose a theme-specific defect.
5207. Capture the locale used by text whose break point is under review.
5208. State which representative data record produced the displayed edge case.
5209. Redact identifying values on evidence copies while retaining the geometry needed to review the defect.
5210. Mark the screen uninspected if no image, frame or rendered capture was actually available.

## Comparable baselines

5211. Pair the revised screenshot with a reference approved for the same product variant.
5212. Match scroll position using a visible anchor before assessing a displaced element.
5213. Compare captures at their native aspect ratios to avoid introducing artificial stretching.
5214. Check whether a breakpoint transition explains a different navigation pattern.
5215. Align reference and implementation captures on the same content container before measuring internal offsets.
5216. Mask a documented volatile timestamp when interpreting a pixel-difference image.
5217. Keep the unmasked reference available when a masked comparison hides nearby artifacts.
5218. Check for a font still loading before classifying a screenshot as a final typography regression.
5219. Record whether a claimed difference persists after the reference and result use the same test data.
5220. Distinguish an intentional redesign approved for this revision from a regression against an older baseline.

## Occlusion and bounds

5221. Inspect the last visible line immediately above a fixed footer for partial coverage.
5222. Check both edges of an open popover for content lost beyond the captured viewport.
5223. Inspect the point where a sticky section label crosses a pinned chart header.
5224. Verify the opened mobile keyboard leaves the active validation message visible in the captured state.
5225. Check whether a persistent support widget covers a checkout control at the affected width.
5226. Inspect rounded card corners for clipped badge numerals.
5227. Locate the precise row whose trailing action disappears behind a frozen table column.
5228. Inspect the outermost focus-ring pixels for clipping by an overflow container.
5229. Check whether a selected chip's close glyph overlaps the chip text.
5230. Locate any unread-count marker cut off at the boundary of its navigation rail.

## Type and visible content

5231. Inspect descending glyph strokes on the last line of a fixed-height label.
5232. Flag a price screenshot that separates the decimal fraction from the rest of the amount ambiguously.
5233. Locate a missing-glyph box and identify the intended visible string when supplied.
5234. Check whether a clipped negative sign changes the apparent direction of a metric.
5235. Inspect a wrapped breadcrumb for punctuation detached from its intended item.
5236. Verify a truncated table header still lets a viewer distinguish it from its adjacent header.
5237. Inspect superscripts at the upper edge of the line in a rendered footnote reference.
5238. Check a mixed-script label for a visibly displaced baseline at the script boundary.
5239. Flag a visible placeholder variable left unresolved in a rendered product message.
5240. Inspect a large-text screenshot for two adjacent command labels merging into one phrase.

## Images and graphic artifacts

5241. Inspect a transparent icon on its actual background for an unintended matte fringe.
5242. Check thin diagonal icon strokes for breakup at the provided delivery size.
5243. Localize a visibly stretched circular logo using the displayed horizontal and vertical extents.
5244. Inspect the displayed product crop for loss of the identifying detail required by the brief.
5245. Find any low-resolution placeholder still visible in the supplied settled gallery state.
5246. Check a side-by-side product comparison for accidental differences in subject scale.
5247. Mark a visible seam between repeated background tiles on the full-frame capture.
5248. Inspect masked image edges for stray pixels from a neighboring layer.
5249. Check the figure actually shown against its adjacent caption or model identifier.
5250. Inspect a dark-theme wordmark for details that disappear into the final background.

## States and responsive surfaces

5251. Inspect the submitted form with a long server error at the narrowest captured width.
5252. Compare the selected and unselected control captures for a visibly distinguishable state change.
5253. Check the empty grid for leftover separators belonging to absent rows.
5254. Inspect a loading skeleton after its data arrives for a visibly stranded placeholder.
5255. Locate the first breakpoint capture where the primary navigation is visible twice.
5256. Check a filtered list for an active-filter label that disagrees with the shown selection.
5257. Inspect right-to-left captures for a directional breadcrumb arrow pointing toward its parent incorrectly.
5258. Check a failed-upload thumbnail for simultaneous visible success and failure indicators.
5259. Inspect the narrow rotated viewport for portrait-only guidance still covering landscape controls.
5260. Compare keyboard-focused and pointer-hovered captures so their visual indicators are identified separately.

## Motion and recordings

5261. Anchor a transient overlay defect to the earliest accessible frame that visibly contains it.
5262. Record the last frame in which a stale tab indicator still points at the previous tab.
5263. Compare the frame before interruption with the next available frame for a snap in position.
5264. Inspect the end of a shared-element transition for a duplicate copy of the moving object.
5265. Check a loop boundary for a one-frame exposure of the page background.
5266. Inspect the final dialog-exit frame for a backdrop left on screen.
5267. Distinguish video compression blocks from an interface defect using an independent capture where possible.
5268. Report frame delivery performance as unverified when only a low-frame-rate screen recording exists.
5269. Check whether a temporary scale animation leaves text visibly blurred after settling.
5270. Mark temporal ordering uncertain when the provided frame strip lacks timestamps or sequence metadata.

## Visual impression and hierarchy

5271. Name the visible cue behind a claim that the screen feels crowded.
5272. Compare the strongest color accent with the task's intended decision point.
5273. State which visible grouping makes two unrelated settings appear to belong together.
5274. Identify the specific visual imbalance before describing a composition as lopsided.
5275. Check whether an unusually large status treatment competes with the actual next action.
5276. Contrast a perceived low-trust presentation with a stated brand constraint or documented research observation.
5277. Label an inferred reading order as a hypothesis until observation supports it.
5278. Give a counterexample that would overturn the proposed explanation for a confusing hierarchy.
5279. Compare the same meaningful content across variants before attributing preference to the layout.
5280. Preserve a documented intentional brand irregularity when reviewing apparent inconsistency.

## Finding and ownership

5281. Assign each finding a stable capture identifier that resolves to its evidence.
5282. Give the affected region using an element name or coordinates with a stated origin.
5283. Describe the visible symptom before naming a suspected rendering cause.
5284. Tie blocking severity to a demonstrated loss of task completion.
5285. Mark an apparent obstruction as potential when a still image cannot establish hit testing.
5286. Route a cross-browser reproduction request to Prizma with the smallest known triggering sequence.
5287. Route an apparent accessibility failure to Irida with the affected surface and missing verification.
5288. Hand an unresolved comparison of alternative art directions to Gran with equivalent screen samples.
5289. Group multiple screenshots of one repeated symptom under one finding while retaining each affected location.
5290. Keep distinct failures separate when they require different owners or verification steps.

## Corrections and closure

5291. Specify the pixel-visible outcome that would close each reported clipping issue.
5292. Capture the corrected component on the revision containing the proposed change.
5293. Recheck the neighboring control that could be displaced by the fix.
5294. Repeat the triggering text length when verifying a wrapping correction.
5295. Compare the corrected overlay in both the previously failing placement and its opposite placement when supported.
5296. Verify a repaired narrow view against one wider control capture for a new regression.
5297. Keep a finding open when the replacement screenshot omits the original failure region.
5298. Retain the previous finding identifier when reopening a regression on a later build.
5299. Distinguish the confirmed visual repair from a related functional check still awaiting execution.
5300. Deliver a coverage list identifying the states, screen sizes and themes actually inspected.
