# 20 · Browser and release QA

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

1901. Run the primary user journey.
1902. Capture the key screen with representative content.

## Test environment

1903. Identify the exact browser engine version in a reproduced compatibility defect.

## Shared acceptance criteria

1904. Check visible focus.
1905. Exercise history navigation.
1906. Check the simplest cancellation route.
1907. Activate the principal CTA on the release build and verify it reaches the destination or business operation stated in the brief.
1908. Check missing asset behavior.
1909. Record unresolved findings by severity.
1910. Attach reproducible evidence for failures.

## Test environment

1911. Record whether a mobile check used a real device or emulation.
1912. Match the tested app revision to the release candidate fingerprint.
1913. Pin the fixture account role in a browser reproduction.
1914. Reset cookies to reproduce a genuine first visit.
1915. Record the active browser zoom for a geometry defect.
1916. Verify the production service worker version before reporting a cached-build regression.
1917. Record any nondefault browser flag needed to reproduce a failure.
1918. Keep browser-extension behavior separate from a clean-profile reproduction.

## History and lifecycle

1919. Test a direct deep link after opening a fresh browser session.
1920. Test Back from a detail page after its parent list was filtered.
1921. Verify a page restored from the back-forward cache reflects a completed sign-out.
1922. Refresh inside a nested route without losing the target resource.
1923. Open a middle-clicked product link in a new tab with the correct URL.
1924. Use browser Forward after a canceled navigation and inspect the resulting route.
1925. Confirm a fragment link scrolls to the target after delayed content loads.
1926. Verify duplicate-tab behavior for a form with unsaved data.
1927. Restore a suspended browser tab and check its session status.

## Touch devices

1928. Submit the last input with the mobile keyboard action key.
1929. Check that rotating a device preserves the focused form value.
1930. Reopen a drawer after the browser's address bar collapses.
1931. Pinch zoom the primary content and return to normal scale without trapping pan.
1932. Select and copy ordinary body text by touch.
1933. Check a long-press opens the intended native link actions.
1934. Reach the final form control with the on-screen keyboard visible.
1935. Test a horizontal swipe inside a vertically scrollable page on hardware.
1936. Check a safe-area inset on a real device with display cutouts.

## Desktop input

1937. Complete a menu choice using only the browser's standard keyboard events.
1938. Verify precision trackpad horizontal scroll in an overflowing table.
1939. Check that wheel scrolling over a nested panel reaches the expected scroll container.
1940. Dismiss an open suggestion popup with Escape while preserving typed input.
1941. Test a keyboard shortcut while a text editor has focus.
1942. Open and close a native select using the platform's standard keys.
1943. Use a mouse back button after a client-side navigation.
1944. Select a contiguous text range across two inline styled spans.
1945. Test pointer release outside a pressed control with actual browser input.

## Storage and permissions

1946. Run the core read-only flow with optional persistent storage unavailable.
1947. Recover visibly when a draft exceeds browser storage quota.
1948. Test the camera-denied path using a real browser permission decision.
1949. Verify a user who dismisses a permission prompt can resume the surrounding task.
1950. Test a copied-text action when clipboard access is denied.
1951. Check that a private-window session can complete the supported sign-in flow.
1952. Inspect the local result after clearing site data during an open app session.
1953. Confirm revoking a previously granted browser permission updates feature availability.
1954. Open an external-auth return URL with optional cookies blocked.

## Upload and download

1955. Upload a file with non-ASCII characters in its filename.
1956. Cancel the native file chooser without clearing the previous valid attachment.
1957. Choose the same local file twice after removing the first selection.
1958. Test multiple-file selection in a browser that supports the feature.
1959. Download a generated file and open it with the declared extension.
1960. Check the filename returned by the browser for a downloaded receipt.
1961. Test an interrupted upload at a known byte boundary.
1962. Verify the preview matches the selected local file after reopening the picker.
1963. Inspect browser behavior for a zero-byte upload against the declared product rule.

## Visual interoperability

1964. Compare a flex child with long unbroken text across supported engines.
1965. Check sticky positioning inside the actual overflow ancestor chain.
1966. Verify intrinsic sizing of an image inside a grid item in the smallest supported browser.
1967. Test the fallback when the target engine lacks the selected CSS feature.
1968. Inspect a 1px separator at a fractional browser zoom setting.
1969. Confirm the native date control displays the stored date in the target engine.
1970. Check a backdrop overlay in a browser without the preferred blur effect.
1971. Inspect SVG icon alignment after the browser changes page scale.
1972. Verify the real printed route respects the declared page breaks.

## Network recovery

1973. Return a slow first response and observe the loading state in the browser.
1974. Replace a requested image with a real 404 response and inspect the rendered fallback.
1975. Disconnect during a write and verify the browser exposes a retriable outcome.
1976. Restore connectivity without reloading and exercise the recovery control.
1977. Repeat the submission after a simulated lost response and inspect the order reference.
1978. Serve a stale HTML shell with an unavailable chunk and verify recovery guidance.
1979. Check the user-visible result of an expired asset URL.
1980. Navigate away during an in-flight download and observe the browser-managed result.
1981. Test a partial API outage where the surrounding page remains usable.

## Multiple contexts

1982. Change an account preference in one tab and inspect the other tab's refresh behavior.
1983. Sign out in a second tab before returning to a private view.
1984. Open distinct tenant links side by side and inspect their document titles.
1985. Verify a printable receipt opens for the intended order when another order is active.
1986. Test an external sign-in popup when popup opening is blocked.
1987. Close a payment-provider window before it returns control to the checkout tab.
1988. Reload a tab that was duplicated while a mutation was pending.
1989. Check two simultaneously open drafts save to their own document IDs.
1990. Open a shared URL in a browser profile without the original author's session.

## Release evidence

1991. Record minimal browser steps starting at a navigable URL.
1992. Attach the actual engine console error associated with a failed user action.
1993. Capture a screenshot before and after the triggering viewport change.
1994. Repeat an intermittent reproduction and record its observed frequency.
1995. Preserve the expected browser behavior alongside the recorded failure.
1996. Retest the original failing engine after the patch reaches the candidate build.
1997. Check an adjacent successful flow on another supported engine after a compatibility fix.
1998. Mark untested hardware combinations explicitly in the release matrix.
1999. Verify a previously failing reproduction against the exact artifact offered for release.

## Additional browser probes

2000. Check native browser find-in-page discovers a key heading in the delivered article.
