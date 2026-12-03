# 30 · Reduced motion and release audit

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

2901. Exercise prefers-reduced-motion reduce.
2902. Replace nonessential displacement with immediate state or opacity crossfade.
2903. Cap reduced-mode crossfade at 120 ms.
2904. Exercise a live preference change.
2905. Verify the same final state in both motion modes.
2906. Verify no more than three flashes in any rolling one-second window.
2907. Verify no additional focus delay in reduced mode.
2908. Check equivalent interaction without motion cues.
2909. Check visible content if animation is cancelled.
2910. Save the audited result and evidence before delivery.

## Preference source

2911. Apply the reduced variant on the initial render before any entrance movement.
2912. Follow the system preference when a site-specific setting is unset.
2913. Persist an explicit site motion setting across supported navigation.
2914. Offer a way to restore the site setting to its system-following default.
2915. Record how an explicit override interacts with the platform preference.
2916. Check embedded content reads the preference in its own document.
2917. Remove the media-query listener when its component unmounts.
2918. Keep rendering functional when the preference API is unavailable.
2919. Exercise the reduced stylesheet with JavaScript disabled.

## Navigation

2920. Remove camera travel when following an in-page link in reduced mode.
2921. Skip page-slide choreography on browser Back.
2922. Present the destination heading without waiting for an exit tween.
2923. Keep scroll restoration meaningful when smooth scrolling is disabled.
2924. Move focus to the new route target after a reduced transition.
2925. Prevent a stopped navigation animation from hiding the previous page after cancellation.
2926. Allow the skip link to move directly to main content.
2927. Set a deterministic scroll position after interrupted anchor navigation.
2928. Verify the current-route indicator updates without traveling across the navigation bar.

## Gestures

2929. Provide a button alternative for a swipe-only dismissal.
2930. Give a drag-reordered item a keyboard move command.
2931. Replace elastic overscroll decoration without changing movement bounds.
2932. Stop inertial card rotation when the preference changes during drag.
2933. Show the selected snap point statically after a reduced drawer release.
2934. Keep drop-target identification available without pulsing.
2935. Present a reorder confirmation using its new position in text.
2936. Return canceled drag content to its source without a rebound in reduced mode.
2937. Preserve a predictable close action when a fling is disabled.

## Media loops

2938. Provide a reachable pause control for a nonessential moving banner.
2939. Hold a poster frame for a decorative autoplay loop in reduced mode.
2940. Ensure the pause control remains available while captions are showing.
2941. Keep a paused carousel paused after mouseout.
2942. Expose manual slide navigation when automatic rotation stops.
2943. Check pause persists when the user tabs across carousel items.
2944. Allow decorative animated-image content to use a still alternative.
2945. Verify a loop marked paused does not resume during a layout resize.
2946. Retain the product explanation in text when a motion demo is suppressed.

## Status feedback

2947. Represent an indeterminate wait with a persistent status label.
2948. Show the actual progress value without a sweeping arc.
2949. Replace a shake-based error cue with a visible field error.
2950. Communicate success without confetti.
2951. Keep the recording state identifiable when its blinking dot is static.
2952. Surface offline status when a bouncing connection indicator is removed.
2953. Keep the current process step readable with its animated connector disabled.
2954. Announce completed uploads once rather than on every visual progress update.
2955. Give a static destructive-confirmation state the same action labels as the animated path.

## Spatial scenes

2956. Disable pointer-driven depth offsets on the reduced hero scene.
2957. Freeze nonessential camera orbit at the approved product angle.
2958. Present section content in reading order when scroll pinning effects are suppressed.
2959. Remove background zoom from fixed hero imagery in reduced mode.
2960. Use a stable horizon in the reduced panorama fallback.
2961. Stop device-tilt-driven visual motion while reduced motion is active.
2962. Check all hotspots remain reachable on a still-view replacement.
2963. Restore document scrolling if immersive choreography is bypassed.
2964. Expose the scene's primary call to action without entering a moving camera sequence.

## Overlays

2965. Render the reduced drawer at its destination size on the first visible frame.
2966. Retain backdrop contrast after removing its blur progression.
2967. Keep background controls inert throughout a reduced modal session.
2968. Restore focus even when the reduced exit has zero duration.
2969. Confirm hidden dialogs leave the accessibility tree after instant closure.
2970. Keep a toast's dismiss control available when its countdown motion is hidden.
2971. Prevent toast stack compaction from moving other messages across the viewport in reduced mode.
2972. Keep the cancel action reachable before any reduced entrance crossfade finishes.
2973. Avoid relying on transitionend to release a zero-duration overlay.

## Typography

2974. Present an entire masked heading immediately in the reduced variant.
2975. Keep a static headline's accessible name in logical word order.
2976. Remove letter-by-letter timing from the reduced reading path.
2977. Preserve line breaks when kinetic text becomes static.
2978. Ensure reduced marquee text can be read from beginning to end.
2979. Keep ellipsized animated text expandable in its still variant.
2980. Avoid announcing both split decorative glyphs and their full-text equivalent.
2981. Stop a cursor-following typographic distortion when the system requests reduction.
2982. Show the final variable-font emphasis without oscillation in reduced mode.

## Flash safety

2983. Scan the cut between a loop's last and first frames for a flash.
2984. Count repeated light-dark reversals from overlapping effects on the composed output.
2985. Include rapid user retriggering in the rolling-window flash review.
2986. Review full-screen saturated-red transitions in the delivered video.
2987. Check the actual strobe sequence after frame-rate conversion.
2988. Inspect the combined flash from simultaneous alerts rather than each alert in isolation.
2989. Capture the highest-contrast theme when reviewing flicker.
2990. Include an alternate ad creative's flashing border in motion acceptance.
2991. Keep the examined clip and its sampling frame rate with the flash finding.

## Input and evidence

2992. Test a gesture-heavy screen using switch-style sequential focus.
2993. Verify a touch user's motion settings are respected without a hover event.
2994. Include a reduced-mode recording of the longest onboarding transition.
2995. Document the state reached when a user changes preference mid-exit.
2996. Compare input availability between standard and reduced loading states.
2997. Verify reduced-mode screenshots include the actual chosen preference.
2998. Test a live update while the screen reader's virtual cursor is reading content.
2999. Check keyboard access to the user's own motion toggle.
3000. Mark embedded motion as unresolved when the provider supplies neither controls nor an alternative.
