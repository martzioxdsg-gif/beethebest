# EU website training brief

Use this English-language brief for sites that target EU users. Ask for the site type, product, audience, evidence for the offer, primary and secondary actions, country, language, currency, deployment target, controller details, providers and retention decisions. Use a labeled fictional fixture for training. A deployable client build needs real inputs. Dispatch only the relevant owners and show their names with one short task each.

## Build and evidence

- **Nord, Sota and Slovo** define the offer and the conversion path. In a short first-impression test ask who it is for, what value it offers and what to do next. Verify claims, ratings, guarantees and response times against supplied evidence. Test whether a sticky CTA or messenger adds utility without covering content or focus. Keep forms minimal. Use autocomplete and accept international input for the supported markets. Preserve the selected service, explain errors and show success only after backend acceptance.
- **Stezhok and Iris** deliver and inspect one complete semantic `index.html` with embedded CSS and JavaScript for the single-page variant. Exercise narrow and wide layouts, keyboard navigation, validation, focus, reduced motion and failure recovery. Use accessible state announcements. Keep service secrets and form processing in a separate server or worker. Keep the form usable without analytics consent. For a strict CSP, use hashes or server-issued nonces for any allowed inline blocks. If a target cannot support that setup, document the required asset split.
- **Mayak and Lokus** deliver unique descriptive metadata, logical headings, a production canonical URL, share cards and applicable structured data matching the visible facts. Use title and description length targets for editorial review. Add factual summaries, comparison tables and direct FAQ answers only where they solve a buyer question. Google Search no longer displays FAQ rich results and does not use `llms.txt` as a visibility signal. Deliver `robots.txt`, `sitemap.xml` and an optional `llms.txt` for explicitly identified consumers. Keep release placeholders out of public URLs and verify important pages and resources with the actual crawler policy. [Google Search AI guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Search documentation updates](https://developers.google.com/search/updates)
- **Relei and Port** inventory cookies, storage, vendors and network calls. Use equally visible accept, reject and configure controls. Separate necessary, analytics and marketing categories. Set optional categories off initially. Keep settings reachable from the footer. Save the choice, timestamp and policy version locally with minimal data. Restore it on reload and allow easy withdrawal. Draft the privacy, cookie and terms texts using real controller and processing details. Track the review status for each market and avoid asserting EU-wide legal clearance on a template. [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/) · [EDPB cookie-banner taskforce](https://www.edpb.europa.eu/documents/task-force-report/report-of-the-work-undertaken-by-the-cookie-banner-taskforce_en)
- **Sigma** gates `loadAnalyticsIfConsented()` on analytics consent. In the strict variant use Basic Consent Mode with the tag itself blocked until the relevant consent is granted. Marketing remains separate. Emit `view_pricing`, `select_plan`, `form_start`, `form_submit_success`, `messenger_click` and `faq_open` only with analytics consent. Keep personal data out of payloads. After revocation, stop future collection, apply supported tag updates, and clear accessible optional storage where appropriate. Test fresh, rejected, analytics-only, withdrawn and reloaded states through storage and network inspection. [Google Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode)
- **Egida and Port** review server validation, safe output, rate limits and secrets. Treat honeypots and time signals as supplementary measures and test fast autofill. If using Turnstile, add server verification and discuss the associated third-party processing. Deliver CSP, HSTS, framing, MIME sniffing, referrer and permissions policies for the selected hosting target. Verify headers on actual responses. Use the established release path for protected or payment features.
- **Tempo and Irida** measure the actual build. Discover the lead image early, set dimensions and lazy-load offscreen images. Keep a mobile lab score of 95+ as a target. Report lab conditions and field data availability separately. Audit keyboard, zoom, labels, contrast and focus against applicable WCAG 2.2 AA criteria. [Optimize LCP](https://web.dev/articles/optimize-lcp) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Release exercise

For a fictitious EU B2B inquiry page, submit the form before making any cookie choice, repeat after rejection, grant analytics alone and submit a successful inquiry, withdraw, reload and repeat. Expected evidence: a working form in each state, zero optional analytics and marketing requests before consent or after rejection, analytics but no marketing under analytics-only consent, no inquiry data in analytics, and no new optional tracking after withdrawal. Check that the actual server response determines success, then verify the rendered canonical, public sitemap and headers. In the launch checklist cover a server-side form endpoint, approved vendor settings, conditional GA4 setup and Search Console verification. Report missing evidence as unverified. This brief defines an exercise. No customer build or consent test ran during this training intake.

## Video intake

Video titles and author notes are discovery evidence. Cite a transcript segment or a watched timestamp before attributing a technique to a video. Recheck the unavailable items in later training.

| Link | Evidence available on 2026-12-04 |
|---|---|
| [x68ZPO8lJ4E](https://www.youtube.com/watch?v=x68ZPO8lJ4E) | Direct content unavailable. Pending review. |
| [Ivd-dxxPvLE](https://www.youtube.com/watch?v=Ivd-dxxPvLE) | Direct content unavailable. Pending review. |
| [q5UFK4ziDuE](https://www.youtube.com/watch?v=q5UFK4ziDuE) | YouTube title available. Animation lead. |
| [vLzxufFCVIk](https://www.youtube.com/watch?v=vLzxufFCVIk) | Direct content unavailable. Pending review. |
| [wSq5LFy8dJk](https://www.youtube.com/watch?v=wSq5LFy8dJk) | Direct content unavailable. Pending review. |
| [1PXFAFMgdns](https://www.youtube.com/watch?v=1PXFAFMgdns) | Direct content unavailable. Pending review. |
| [Qr3OMACe_6Y](https://www.youtube.com/watch?v=Qr3OMACe_6Y) | Third-party mention. Original content pending. |
| [m0pLlFmMAJs](https://www.youtube.com/watch?v=m0pLlFmMAJs) | YouTube title available. Claude Code website workflow lead. |
| [ZfYvv-0l9NA](https://www.youtube.com/watch?v=ZfYvv-0l9NA) | Third-party index links this ID to a Claude Code and Kling workflow. Original content pending. |
| [gXz9FGK9Ivs](https://www.youtube.com/watch?v=gXz9FGK9Ivs) | Direct content unavailable. Pending review. |
| [CRpYJIA4rhk](https://www.youtube.com/watch?v=CRpYJIA4rhk&t=12s) | Direct content unavailable. Pending review. |
| [FCfBaLhU1vs](https://www.youtube.com/watch?v=FCfBaLhU1vs) | Direct content unavailable. Pending review. |
| [H5YzNSF2j0U](https://www.youtube.com/watch?v=H5YzNSF2j0U) | Direct content unavailable. Pending review. |
| [4k7oZA1oZlw](https://www.youtube.com/watch?v=4k7oZA1oZlw) | Direct content unavailable. Pending review. |
| [jxTGZEcvtsU](https://www.youtube.com/watch?v=jxTGZEcvtsU) | Author post links the video to the anti-slop repository. Video transcript pending. |

- [Viktor Oddy](https://www.youtube.com/@ViktorOddy): Claude only. The [Claude 3D workflow listing](https://www.youtube.com/watch?v=LhvSQY5GT0o) is a lead. Keep other tool workflows from this channel out of this scope.
- [Self-Made Web Designer](https://www.youtube.com/@SelfMadeWebDesigner): channel identified. Individual evidence pending.
- [Zinho Automates](https://www.youtube.com/@zinhoautomates): channel access pending.
- [Daniel Agrici's anti-slop repository](https://github.com/AgriciDaniel/anti-slop/tree/7b2b0f4b1835d0a102878e5b9f70ae22f69b47c1): pinned research lead for claim review. [License by content type](https://github.com/AgriciDaniel/anti-slop/blob/7b2b0f4b1835d0a102878e5b9f70ae22f69b47c1/LICENSE-CONTENT). This brief links to the original and uses no upstream executable.
