# 28 · SVG, Canvas and shaders

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

2701. Drive Canvas and WebGL production loops with requestAnimationFrame.
2702. Stop imperative drawing when visibilitychange reports hidden.
2703. Avoid duplicate frame subscriptions on resume.
2704. Disable the animated vector rendering path and verify that the resulting static graphic still communicates the diagram's essential information.
2705. Verify responsive sizing and constrain device pixel ratio.
2706. Use measured path length for stroke-dashoffset when drawing paths.
2707. Verify compatible path commands and corresponding points before morphing.
2708. Keep cursor lenses out of input hit testing.
2709. Verify reduced-motion stops decorative loops.
2710. Profile the actual paint or GPU cost before shipping.

## Stroke reveal

2711. Verify dash patterns use the same coordinate basis as the authored path length.
2712. Inspect the final join of a closed stroke for a visible gap.
2713. Check round caps do not show dots on a path intended to start completely hidden.
2714. Give disconnected subpaths their intended separate reveal order.
2715. Reverse a stroke reveal from its current visible extent.
2716. Test the start point of a circular reveal against the authored clock position.
2717. Confirm a non-scaling stroke stays legible when its viewBox is resized.
2718. Keep an arrowhead hidden until its associated segment reaches the tip.
2719. Measure a path again after replacing its geometry at runtime.

## Morph correspondence

2720. Normalize relative and absolute commands before establishing interpolation pairs.
2721. Pair corresponding corners by landmark identity on asymmetric shapes.
2722. Align winding direction for the two outer contours.
2723. Match each interior hole with its intended destination contour.
2724. Choose a shared seam before interpolating a closed loop.
2725. Verify both endpoints use the same fill rule for nested paths.
2726. Inspect intermediate silhouettes for self-intersections at concave corners.
2727. Use a deliberate transition fallback for incompatible contour counts.
2728. Compare the interpolated endpoint against the authored target silhouette.

## SVG coordinate systems

2729. Convert pointer coordinates with the inverse screen transformation of the target SVG.
2730. Account for letterboxing introduced by preserveAspectRatio in pointer mapping.
2731. Test a user-space clip on a translated child group.
2732. Verify objectBoundingBox clip coordinates remain valid on a non-square element.
2733. Expand the SVG filter region sufficiently to include the intended effect edge.
2734. Isolate gradient IDs between simultaneously mounted SVG instances.
2735. Check that a referenced mask still resolves in an embedded symbol instance.
2736. Choose luminance or alpha masking to match the supplied mask artwork.
2737. Keep the viewBox origin offset in the transform used by imported paths.

## Cursor lens

2738. Confine the lens reveal to the intended art layer using its clip path.
2739. Match the lens center to the pointer after document scrolling.
2740. Keep the magnified sample registered with the unmagnified content at the lens center.
2741. Clamp edge sampling to avoid exposing pixels outside the source image.
2742. Provide a tap-accessible detail view when no hover pointer exists.
2743. Remove the lens cleanly when its tracked pointer leaves the component.
2744. Ignore secondary pointers when one pointer owns the lens.
2745. Reset the lens position when the underlying image switches aspect ratio.
2746. Verify keyboard focus remains visible while the lens passes over a control.

## Canvas geometry

2747. Set the drawing-buffer aspect ratio from the canvas's measured content box.
2748. Reapply the logical drawing transform after resizing the canvas bitmap.
2749. Convert a canvas hit point back to scene coordinates before testing geometry.
2750. Match a draggable point's hit tolerance to its on-screen size at each zoom.
2751. Check center alignment of a stroked one-pixel grid at the target scale.
2752. Preserve the visible scene center when the canvas viewport changes dimensions.
2753. Use the actual backing-store dimensions when reading a selected pixel region.
2754. Keep the current pan offset out of coordinates stored for model editing.
2755. Bound oversized canvas exports before attempting bitmap allocation.

## Drawing state

2756. Reset the clipping region after rendering a clipped figure.
2757. Restore canvas globalAlpha before rendering opaque labels.
2758. Begin a fresh path for each independent shape that must not connect.
2759. Reset composite operation after an erasing pass.
2760. Clear the old dirty region when a moving sprite becomes smaller.
2761. Draw translucent overlays after the intended opaque background pass.
2762. Rebuild the drawing state after a context reset before repainting.
2763. Wait for required canvas fonts before caching measured label positions.
2764. Check antialiased edge colors after compositing a transparent sprite onto dark fill.

## Shader correctness

2765. Compile the shipped vertex and fragment shaders on the minimum declared WebGL target.
2766. Capture a shader link failure as a readable diagnostic with the program identifier.
2767. Bind each texture sampler to its intended texture unit before drawing.
2768. Use texture-coordinate orientation consistent with the uploaded image origin.
2769. Match the blend factors to the texture's alpha premultiplication setting.
2770. Handle zero-length vectors before normalizing shader input.
2771. Keep fragment calculations finite at the exact center of a radial effect.
2772. Inspect gradient banding on the supported low-precision shader path.
2773. Update resolution uniforms from the drawing buffer after a renderer resize.

## GPU resources

2774. Verify the target framebuffer is complete before its first draw.
2775. Resize framebuffer attachments when the render target size changes.
2776. Check large textures against the device's reported maximum dimension.
2777. Choose compatible texture wrapping for the actual WebGL version and texture dimensions.
2778. Delete replaced shader programs when switching effect presets.
2779. Release superseded texture handles after a live image change.
2780. Cancel scene rendering when the WebGL context is lost.
2781. Recreate scene resources following a restored WebGL context.
2782. Check repeated scene mounts do not accumulate unused buffer handles.

## Interaction playback

2783. Coalesce multiple pointer samples into one chosen render update per display callback.
2784. Advance a shader clock from elapsed time rather than frame count.
2785. Keep fixed-step simulation interpolation within the recorded state interval.
2786. Reset the animation time origin after a long pause to avoid a visible phase jump.
2787. Cancel the pending redraw when a one-shot scene is disposed before painting.
2788. Draw a fresh static frame after a theme token used by a stopped scene changes.
2789. Freeze at a deterministic approved phase when a continuous effect is disabled.
2790. Verify a replay restarts the procedural scene with its declared seed.
2791. Ignore an asynchronous texture arrival after its requesting scene has been replaced.

## Delivery verification

2792. Provide equivalent selectable text for essential lettering rendered into a canvas.
2793. Expose an accessible name describing the actual interactive graphic's purpose.
2794. Make interactive chart regions reachable through an accompanying semantic control list.
2795. Render a Canvas-unavailable fixture to confirm the explanatory content remains visible.
2796. Test permission for cross-origin image use before offering a canvas export.
2797. Verify a saved transparent PNG preserves the intended alpha channel.
2798. Compare a deterministic scene with its approved frame at the declared resolution.
2799. Read back one representative offscreen render to verify pass order.
2800. Check exported SVG references resolve independently of the surrounding document.
