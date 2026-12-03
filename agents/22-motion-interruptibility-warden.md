# 22 · Interruptibility and immediate feedback

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

2101. Accept the next valid input throughout motion.
2102. Show activation feedback strictly below 100 ms.
2103. Check a press target of active:scale-[0.97] when scale feedback is suitable.
2104. Reverse at the first animation frame.
2105. At half the modal's exit duration, request reopen and verify its first reopening frame continues from the displayed position.
2106. Reverse one frame before settlement.
2107. Preserve the current visual state at retarget.
2108. Ignore callbacks from cancelled runs.
2109. Verify the final state matches the last accepted intent.
2110. Verify lifecycle events occur once when input repeats.

## Modal reversal

2111. Reopen a closing modal from its trigger before the backdrop disappears.
2112. Keep the revived dialog mounted when the abandoned exit timer expires.
2113. Retain the dialog's current opacity when switching from exit to entrance.
2114. Cancel a pending focus return when the same dialog immediately reopens.
2115. Keep a single backdrop after three rapid close-open cycles.
2116. Allow Escape to close an opening dialog before its first text field receives focus.
2117. Clear the old exit listener before registering the new modal run.
2118. Verify interruption at tiny nonzero scale does not briefly render the full-size dialog.
2119. Keep modal contents attached to the latest dialog identity when a different trigger interrupts closure.

## Tabbed content

2120. Redirect a moving underline from the rendered location when a third tab is chosen.
2121. Keep the final chosen tab selectable while the previous panel fades out.
2122. Ignore a late panel-load callback belonging to an abandoned tab.
2123. Retain focus on the newest keyboard-selected tab when an older panel completes its exit.
2124. Expose the new tab's selection state before waiting for its indicator to settle.
2125. Replace the in-flight destination if navigation moves back to the original tab.
2126. Check that rapid arrow-key traversal commits only the panels allowed by the activation policy.
2127. Preserve each panel's scroll position when a quick tab switch is canceled.
2128. Avoid mounting two independent active panels when a tab switch is reversed.

## Drawer interaction

2129. Catch a settling drawer under the finger without moving its handle first.
2130. Derive the new drag offset from the currently displayed drawer position.
2131. Stop inertial drawer movement immediately when the user holds the handle.
2132. Let a second dismiss request share the first drawer closure outcome.
2133. Keep an interrupted drawer from restoring body scrolling while it remains modal.
2134. Accept an alternate snap-point selection during settling.
2135. Make a partially closing drawer's documented handle remain hittable.
2136. Detach the abandoned gesture's pointer listeners before a new pointer takes control.
2137. Retain the current drawer's focus trap after reopening from a closing drag.

## Menu and popover

2138. Allow a neighboring menu trigger to replace a menu that is still entering.
2139. Keep an interrupted submenu close from removing the newly opened sibling submenu.
2140. Switch the visual anchor immediately when a different popover trigger takes ownership.
2141. Honor an outside click during the menu's initial scale animation.
2142. Close a menu by keyboard while its items are still staggering in.
2143. Keep a reentered submenu active when the previous leave-delay timer expires.
2144. Transfer the menu's active item to the new menu after an interrupted switch.
2145. Ensure an interrupted popover dismissal does not consume the next trigger click.
2146. Cancel obsolete arrow positioning work when the popover anchor changes mid-flight.

## Interactive list

2147. Accept another reorder operation before neighboring rows finish settling.
2148. Base a drag restart on the row's rendered position after an interrupted reorder.
2149. Keep selection bound to the same record if a moving row crosses under the pointer.
2150. Cancel a pending removal animation when undo restores the same record.
2151. Interrupt a virtualized row's transition before that DOM node represents another record.
2152. Remove a stale drop marker when the user abandons a drag for keyboard reordering.
2153. Preserve the scroll anchor when restoring an item halfway through its collapse.
2154. Test rapid expand-collapse-expand on one row without collapsing its reopened details.
2155. Keep a neighboring delete action available during a list item's exit.

## Pressed controls

2156. Start press feedback on accepted pointer down before a network round trip.
2157. Release the pressed appearance on pointer cancellation even while the press tween is unfinished.
2158. Reset the correct pressed control after pointer capture moves elsewhere.
2159. Avoid a second press animation from a synthesized click following touch activation.
2160. Reverse a held keyboard press on keyup when the focused control is still shrinking.
2161. Show immediate local feedback for a valid submit while the server outcome is pending.
2162. Keep the hit area stable when the inner press surface scales down.
2163. Clear a stuck visual press when the window loses focus during activation.
2164. Distinguish repeated press feedback from repeated execution of a single accepted command.

## Undo and notifications

2165. Allow undo while a removable item's exit motion is still visible.
2166. Restore the same item revision that the undo action identifies.
2167. Keep a notification's action usable while the stack is reordering.
2168. Stop a countdown dismissal when the user starts interacting with its action.
2169. Prevent an old toast timer from dismissing replacement content that reused a visual slot.
2170. Move a promoted notification from its current translated position.
2171. Let a swipe interrupted by cancellation return the notification to its present stack order.
2172. Preserve an active undo opportunity when a second notification interrupts the first animation.
2173. Verify a completed undo prevents the abandoned removal callback from committing its change.

## Navigation changes

2174. Cancel a pending route entrance when browser Back selects a different destination.
2175. Retain the history position selected by the user after an interrupted route transition.
2176. Prevent a slow abandoned route from taking focus after its first paint.
2177. Resolve a deep link accepted during a page exit to its actual destination.
2178. Keep a navigable cancel route during an interruptible multi-step wizard transition.
2179. Discard a deferred scroll-to-top request from a superseded navigation.
2180. Preserve the destination hash if a second anchor link interrupts smooth scrolling.
2181. Release an outgoing view's event handlers after a route replacement completes.
2182. Replace a pending transition announcement with the title of the settled destination.

## Playback and preferences

2183. Pause an in-flight decorative animation when the user presses its pause control.
2184. Resume paused decorative playback from its saved progress where continuity is promised.
2185. Snap active spatial motion to the valid destination when reduced motion becomes enabled.
2186. Avoid resurrecting canceled motion when reduced motion is turned off again.
2187. Stop a drag preview if the operating system cancels the gesture during a preference change.
2188. Reconcile a suspended tab's state with the latest accepted intent on foreground return.
2189. Drop obsolete queued animation starts when rendering resumes after a long pause.
2190. Keep a media scrubber responsive when a pending seek animation is superseded.
2191. Cancel a hover-triggered entrance when keyboard focus takes over the same preview target.

## Timing evidence

2192. Measure pointer-down to first changed presented frame on the actual press target.
2193. Capture keyboard activation latency separately from pointer activation latency.
2194. Include a busy-main-thread trial when timing input feedback.
2195. Record both the reversal input timestamp and the displayed position immediately preceding reversal.
2196. Inspect the most delayed activation in a burst instead of reporting only the average.
2197. Test reversed motion at a non-keyframe offset chosen from the captured timeline.
2198. Compare the interrupted path's first visible displacement with the preceding frame's displacement.
2199. Verify a canceled animation promise is handled without an unhandled rejection.
2200. Exclude input rejected by an actual authorization or validity rule from the valid-input latency sample.
