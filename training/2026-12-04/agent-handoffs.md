# Agent training: analytics and motion handoffs

Scope: improve skill coordination. These cases are dry-run dispatch exercises.

## Sigma, Port and Relei: consent changes during a form submission

Sigma owns the event dictionary and checks what reaches the measurement stream. Port owns form acceptance and the consent enforcement that gates analytics delivery. Relei requires independent evidence for the combined behavior before release. Read the site's approved consent policy before selecting a tag setup. For an explicit no-optional-requests policy, a denied default in Advanced Consent Mode is insufficient because it can still transmit cookieless signals. Use the site-approved strict setup and check requests across the handoff. [Google Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode)

Exercise the same successful form submission in three states. Measure analytics eligibility when the event would be emitted and confirm delivery remains gated. For a strict policy that excludes pre-consent activity, do not replay excluded submissions after consent.

| Case | Expected product result | Expected optional analytics events |
|---|---|---:|
| Declined before submission | Show server-confirmed success | 0 |
| Granted before submission and still granted on completion | Show server-confirmed success | 1 |
| Granted at start and withdrawn before server confirmation | Show server-confirmed success | 0 |

## Impuls, Tisha and Hertz: rapid reversal with reduced motion

Impuls owns a responsive state transition and starts from the actual current state. Tisha reviews the reduced-motion behavior. Hertz profiles the applicable animated path. The reduced-motion variant must preserve input feedback, focus and final state. A spatial press effect can become an immediate color or outline change. The normal-motion profile still needs the applicable frame evidence. The reduced-motion check is a studio requirement. WCAG 2.3.3 on interaction animation is Level AAA. [W3C explanation](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)

| Case | Observable pass condition |
|---|---|
| Normal motion, reopen while closing | The visible transition retargets from its current state. Focus ends inside the open dialog. |
| Reduced motion, close and reopen rapidly | The final dialog is open, focus is inside it and no spatial press or transition runs. |

These cases follow the practice of examining collaborating parts together. Neither fixture requires a running site. Runtime evidence must come from the eventual implementation. [Google Testing Blog](https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html)
