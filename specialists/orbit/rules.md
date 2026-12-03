# 36 · 3D cinematic production

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

3501. Measure a known reference object in scene coordinates and verify that its dimensions convert to the project's declared real-world units.
3502. Check delivery crop.
3503. Compare the camera axis at the establishing shot's exit with the next setup and verify that any direction reversal was specified in the storyboard.
3504. Render the approved establishing camera and verify that the main subject remains separable from its surrounding surfaces under the intended lights.
3505. Render the reference material beside the approved material sample under identical neutral lighting and compare the width of its highlight.
3506. Inspect frame pacing.
3507. Inspect the establishing camera at closest visible contact and verify that independently solid objects do not visibly penetrate each other.
3508. Inspect the fastest movement at delivery frame rate and verify that motion blur preserves the action cue named in the shot brief.
3509. Budget asset weight.
3510. Supply a still fallback for web embeds.

## Scene units

3511. Set the scene's unit conversion before importing dimensioned product assets.
3512. Verify a known product dimension against the scene ruler.
3513. Check physically based light falloff at the authored scene scale.
3514. Apply a consistent real-world scale to procedural texture coordinates.
3515. Keep depth-of-field focus distance in the camera's declared units.
3516. Check whether simulation gravity matches the scene unit convention.
3517. Inspect near clipping against the smallest intended close-up distance.
3518. Record the coordinate-axis convention for scene exchange.
3519. Compare the exported bounding box to the approved physical dimensions.

## Camera setup

3520. Verify the opening composition through the active render camera.
3521. Measure the hero object's screen coverage at the target aspect ratio.
3522. Keep the focus target on the critical product detail through a focus pull.
3523. Check whether focal-length animation distorts the approved product proportions.
3524. Find the lowest lens clearance above the scene floor on a dolly.
3525. Inspect camera roll at the start and end of an orbit.
3526. Keep the camera path outside opaque asset geometry.
3527. Check a portrait crop against the approved camera gate.
3528. Preserve intentional headroom when applying camera stabilization.

## Materials

3529. Assign distinct roughness to the specified polished and brushed surfaces.
3530. Inspect metallic highlights under a broad neutral light source.
3531. Verify normal-map channel orientation with a known raised detail.
3532. Load roughness textures as non-color data.
3533. Inspect a UV seam under the closest approved camera distance.
3534. Keep a physically thin transparent part visible against its final background.
3535. Verify material IDs remain distinct after mesh optimization.
3536. Check decal alignment on the shipping mesh's UV layout.
3537. Compare a product color reference under a documented neutral display transform.

## Lighting

3538. Keep the primary silhouette separable from the background.
3539. Measure the relative brightness of key and fill on the reference frame.
3540. Check the direction of cast shadows against the declared key light.
3541. Use shadow softness consistent with the portrayed source size.
3542. Inspect an HDR environment rotation against the approved reflection placement.
3543. Test contact shadow under the product's load-bearing points.
3544. Avoid unintended double shadows from duplicate imported lights.
3545. Inspect highlight clipping on the branded face of the object.
3546. Keep animated practical lights synchronized with their visible emissive surfaces.

## Geometry

3547. Check for coplanar faces causing flicker along the closest camera path.
3548. Verify a mesh intended for solid refraction has closed boundaries.
3549. Inspect vertex normals across a mirrored geometry seam.
3550. Preserve bevel highlights after reducing polygon count.
3551. Keep small embossed type legible in the nearest shot.
3552. Detect flipped winding on the exported single-sided mesh.
3553. Check a moving assembly's hinge pivot against its modeled hinge axis.
3554. Inspect the silhouette of the lowest allowed level of detail.
3555. Verify each detachable component retains its intended local origin.

## Simulation

3556. Bake a cloth simulation over the complete delivery frame interval.
3557. Check collision margins against the thinnest interacting object.
3558. Re-evaluate the first visible frame after changing simulation preroll.
3559. Verify a liquid surface respects container openings during a tilt.
3560. Inspect a rigid body for tunneling on its fastest impact.
3561. Check simulated hair no longer penetrates the collar at the approved pose.
3562. Record the random seed for an approved particle distribution.
3563. Confirm the same cache produces matching contact timing across render nodes.
3564. Preserve collision proxies with the scene when simulation must be reproducible.

## Render sampling

3565. Inspect a denoised fine texture for lost lettering.
3566. Check temporal shimmer on a glossy edge across consecutive frames.
3567. Compare a noisy shadow region against a higher-sample reference crop.
3568. Choose render sampling based on the noisiest approved shot.
3569. Inspect transparent layers for excessive ray-depth cutoff.
3570. Check specular fireflies on tiny high-intensity reflections.
3571. Verify changing the random seed does not move a persistent geometry artifact.
3572. Compare anti-aliasing along a diagonal silhouette at final resolution.
3573. Measure peak renderer memory on the most complex frame.

## Compositing

3574. Match input color spaces before combining render passes.
3575. Verify the beauty reconstruction against the reference beauty pass.
3576. Use consistent alpha association when compositing render elements.
3577. Check the object matte isolates the correct product variant.
3578. Inspect depth-based fog at transparent-object boundaries.
3579. Align shadow-catcher perspective with the photographed background.
3580. Keep bloom from obscuring legible interface markings.
3581. Check motion vectors align with the animated object's screen direction.
3582. Retain sufficient bit depth while grading a smooth background gradient.

## Animation delivery

3583. Export the intended frame range including the final approved pose.
3584. Check loop endpoints for an unintended duplicate hold frame.
3585. Preserve the agreed camera cut frame when transferring animation.
3586. Inspect motion blur on a fast rotation for directional consistency.
3587. Verify a turntable completes the promised angular coverage.
3588. Review the time spacing of product assembly steps at delivery frame rate.
3589. Ensure child components inherit the correct parent motion after export.
3590. Keep the object's contact point stationary during an intended in-place spin.
3591. Check start and end handles are available for the editor's transition.

## Web and exchange

3592. Confirm the optimized asset opens in the target viewer without external authoring tools.
3593. Check that linked textures resolve using package-relative paths.
3594. Measure transfer size of the compressed geometry payload.
3595. Verify an unsupported shader has an approved target-format material fallback.
3596. Inspect tangent-space normals in the final web renderer.
3597. Limit texture dimensions to the approved device profile.
3598. Keep the poster oriented consistently with the interactive first view.
3599. Check animation clip names remain distinguishable after format conversion.
3600. Capture a production-device render beside the approved reference frame.
