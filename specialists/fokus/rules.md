# Fokus · Crop and trim specialist

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Portrait crop

4101. Read source orientation.
4102. Record input width.
4103. Record input height.
4104. Apply metadata rotation.
4105. Choose the output aspect ratio.
4106. Locate the focal point in coordinates.
4107. Verify the face or object remains visible.
4108. Preserve gaze room.
4109. Inspect edge tangencies.
4110. Mark expendable peripheral content.
4111. Keep the crop inside source bounds.
4112. Preserve subject proportions.
4113. Check remaining resolution.
4114. Inspect the text overlay area.
4115. Review the story at delivery size.
4116. Retain the original separately.
4117. Record reproducible crop coordinates.
4118. Check the export color profile.
4119. Verify requested transparency.
4120. Check for unintended bars.
4121. Open the export.
4122. Verify output dimensions.
4123. Compare variants on a contact sheet.
4124. Check platform file-size limits.
4125. Link the export to the source version.

## Raster crop geometry

4126. Convert a crop specified in display percentages to pixel edges using the oriented image dimensions.
4127. Round the right edge independently of the left edge when reconstructing a fractional crop rectangle.
4128. Verify a source with non-square pixels produces the requested display aspect ratio.
4129. Scale a crop preview against its image content rectangle after subtracting letterbox padding.
4130. Keep a mirrored camera preview from reversing the exported crop position.
4131. Clamp a one-pixel overshoot at the source edge before passing integer crop coordinates to the encoder.
4132. Reject a zero-width crop even when the requested height is valid.
4133. Keep the approved landmark at its intended position after an asymmetric trim.
4134. Match crop units between the edit manifest and the rendering tool.

## Chroma and scaling

4135. Align subsampled chroma boundaries to the requirements of the selected output pixel format.
4136. Check high-contrast edges for color bleed after chroma subsampling.
4137. Avoid upscaling an already enlarged proxy when the original master is available.
4138. Inspect fine repeating fabric for aliasing at the final resized dimensions.
4139. Check the output for sharpening halos around a contrasting product edge.
4140. Verify a circular reference detail remains circular after aspect conversion.
4141. Inspect diagonal lines for stair-stepping after a large size reduction.
4142. Compare detail at 100% pixel view before approving a twice-resampled derivative.
4143. Check letterboxed source material for baked-in bars before applying the intended active-image crop.

## Temporal boundaries

4144. Calculate the cut interval from presentation timestamps when the source has variable frame rate.
4145. Preserve the intended source frame when converting a frame-number cue to a fractional frame rate.
4146. Check drop-frame timecode conversion across a skipped minute-boundary label.
4147. Verify an in point on a scene change starts on the approved side of that cut.
4148. Prevent stream-copy seeking from retaining visible pre-roll before an exact action cue.
4149. Keep a one-frame insert from disappearing during frame-rate conversion.
4150. Verify reverse playback uses the intended source endpoint as its first visible frame.

## Product shot

4151. Identify the source clip.
4152. Read duration.
4153. Determine the time base.
4154. Record the in point.
4155. Record the exclusive out point.
4156. Verify positive duration.
4157. Keep the out point within the source.
4158. Inspect the first decoded frame.
4159. Inspect the final retained frame.
4160. Align the boundary with visible action.
4161. Listen to the opening.
4162. Listen to the ending.
4163. Verify audiovisual sync.
4164. Remove audible boundary clicks.
4165. Preserve necessary audio tails.
4166. Account for keyframes in frame-accurate cuts.
4167. Retain required audio tracks.
4168. Select the output container.
4169. Check platform codec support.
4170. Use a separate output name.
4171. Compare duration with the edit list.
4172. Review the neighboring cut.
4173. Check subtitle offsets.
4174. Record the source timecode.
4175. Play the export in the target player.

## Temporal boundaries

4176. Check a freeze-frame hold contains exactly the requested number of output frames.
4177. Exclude the duplicate seam frame when exporting a seamless loop whose endpoints show the same image.

## Track preservation

4178. Map the approved language track by stream identity when the source lists commentary first.
4179. Retain stereo channel order after extracting a cropped excerpt.
4180. Preserve the source audio sample rate when the brief requires a bit-compatible audio handoff.
4181. Check a silent source produces a valid video-only export when no soundtrack is requested.
4182. Carry the approved accessibility audio track into each required regional deliverable.
4183. Identify subtitle cues that span the cut and trim their displayed interval to the retained clip.
4184. Remove chapter markers pointing outside the new program duration.
4185. Verify subtitle coordinates remain within the active picture after a letterbox crop.
4186. Confirm desynchronized source audio is corrected by the approved offset before trimming.

## Multi-format reframing

4187. Keep a demonstrator's hands and tool contact point visible in the vertical tutorial cut.
4188. Keep both comparison samples visible in the square evidence crop.
4189. Reframe a moving subject at the moment it reverses direction rather than tracking only its opening position.
4190. Keep recorded interface dialogs inside the crop when they open near a screen edge.
4191. Hold framing steady across consecutive shots intended to depict one continuous workspace.
4192. Place a product serial number outside the platform's persistent overlay region.
4193. Mark a new crop for review when subject motion leaves the approved tracking envelope.
4194. Compare the thumbnail selected from the cropped clip with the clip's actual opening composition.
4195. Keep the visual target visible during the entire duration of an on-screen pointer callout.

## Export evidence

4196. Record pixel format next to output dimensions in the derivative manifest.
4197. Compare the rendered clip's decoded frame count with its delivery schedule.
4198. Inspect a previously interlaced source for combing after vertical cropping.
4199. Preserve the field order through an interlaced delivery when that format is requested.
4200. Check the encoded video's rotation tag no longer double-rotates a physically rotated picture.
