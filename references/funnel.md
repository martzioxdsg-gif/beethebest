# Funnel research and operating guide

Delta answers two decisions: where eligible journeys stop and which observation would identify why. Start with the business outcome. A visit, a payment authorization, money collected, a fulfilled order and a profitable retained account can describe five different events.

## Define the sequence

| Decision | What to write before calculation | Example |
|---|---|---|
| Counting unit | Person, account, application, order or subscription | For onboarding, two invited colleagues can activate one workspace. |
| Entry contract | Required first step, permitted alternate entries, inclusion period | A returning buyer can bypass the product tour. Record the route separately. |
| Progression | Exact consecutive events or ordered steps with intervening actions allowed | Reading delivery information between cart and payment can be legitimate. |
| Window | Start instant, deadline inclusivity, timezone, data cutoff | Exclude immature entrants when comparing fully observed 24-hour cohorts. |
| Identity | Which key stays constant across which stages | Combine checkout steps for one cart only when all required events carry its key. |
| Source of truth | Producer, event name, state predicate, data owner | A paid stage comes from confirmed payment state. The browser receipt view has its own diagnostic metric. |

GA4 distinguishes open and closed funnels and direct and indirect progression. Amplitude defines ordered, exact and any-order paths; its counting unit and property constraints affect the result. Inspect the configured report before comparing a dashboard with a warehouse query. [GA4 funnel exploration](https://support.google.com/analytics/answer/9327974) · [Amplitude ordering](https://amplitude.com/docs/analytics/charts/funnel-analysis/funnel-analysis-how-amplitude-computes) · [Amplitude property scope](https://amplitude.com/docs/analytics/charts/funnel-analysis/funnel-analysis-hold-properties-constant) · [Amplitude counting and time windows](https://amplitude.com/docs/analytics/charts/funnel-analysis/faq).

## Work a cohort before designing a fix

Run `node scripts/funnel-example.mjs` on the included [synthetic event set](../examples/funnel-cohort.json). The contract counts each entity's first eligible entry, allows intervening events and includes the hour-24 boundary. The observation cutoff is hour 72. Replayed IDs count once. Trusted sequence numbers resolve events with identical occurrence times.

| Stage | Mature entities | Lost since prior stage | Transition rate | Cumulative rate |
|---|---:|---:|---:|---:|
| View | 5 | — | — | 100% |
| Checkout | 4 | 1 | 80% | 80% |
| Paid | 2 | 2 | 50% | 40% |

One entrant is immature and one entity has no eligible entry. A checkout that occurred at hour six arrives at hour 80 and was unknown at cutoff. Each event can specify a sixth field for receipt hour; the fixture otherwise assumes immediate receipt. Of the two mature journeys stalled after checkout, one pays outside the window and the other has a payment timestamp preceding checkout. Median checkout-to-payment time for the two qualified converters is 13 hours. A support visit in between is valid.

For real investigations split the observed loss into mutually exclusive, evidence-backed buckets: confirmed decline, pending settlement, measurement discrepancy, deliberate cancellation, or unknown. Define precedence for overlapping signals and reconcile the bucket counts to the stage loss. These raw sequences do not establish a usability cause.

## Investigate four different products

| Product | Primary path and counting unit | First reconciliation | Repair owner after diagnosis |
|---|---|---|---|
| Ecommerce | Buyer or order: product view, cart, checkout, confirmed payment, fulfillment | Join server payment state to order ID; identify duplicate events, late confirmations, cancellations and refunds | Sota for price or checkout friction; Port for integration events |
| SaaS | Workspace: created, useful action, repeated use, paid, renewed | Check invited members, trial expiry, account merges and whether copied demo data fires activation | Tropa for onboarding steps; Stezhok for a reproduced implementation defect |
| Sales-assisted | Opportunity: qualified, demo attended, proposal, closed won, collected | Join CRM stage history by deal ID. Account for reentry, offline handling and lag between closing and collection | Yantar for offer fit; sales owner for response time or qualification |
| Subscription | Subscription period: eligible renewal, attempted, paid, retained | Separate failed collection and voluntary cancellation; use mature eligibility windows | Port for provider states; Sota for a verified cancellation-path problem |

Google's ecommerce event reference includes transaction and item details for purchase and refund. Stripe documents the server-side fulfillment path and delayed payment outcomes. CRM contact lifecycle and deal stages describe different objects; inspect the actual pipeline definition. [Google ecommerce events](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce) · [Stripe fulfillment](https://docs.stripe.com/checkout/fulfillment) · [HubSpot lifecycle stages](https://knowledge.hubspot.com/records/use-lifecycle-stages) · [HubSpot deal properties](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties).

## Decide what to test

List the absolute volume lost, the previous-stage denominator and a competing explanation. Compare equivalent mature cohorts across device, acquisition source and product version. Inspect failures in a permitted recording or observed task. Baymard's checkout research distinguishes browsing intent from remediable friction. Unexpected costs, account requirements and delivery uncertainty are hypotheses to test on the actual product. [Baymard checkout research](https://baymard.com/blog/cart-abandonment-rate).

For prioritization, estimate recovered eligible journeys × downstream completion probability × contribution per completion, less intervention cost. Use low and high assumptions. Example: recovering 20 checkouts with a 25% downstream completion rate and $40 contribution per fulfilled order projects $200 before intervention cost. Record the assumptions. Observed revenue comes from reconciled orders after the change.

For a controlled test, Sigma specifies assignment, success metric, quality guardrails and stopping rule before launch. Investigate unexpected allocation ratios before interpreting treatment effects. Keep refund, chargeback, lead quality and support burden visible when relevant. With low traffic, reproduce the friction and record the repair without estimating causal lift. [Microsoft Research on sample-ratio mismatch](https://www.microsoft.com/en-us/research/publication/diagnosing-sample-ratio-mismatch-in-online-controlled-experiments-a-taxonomy-and-rules-of-thumb-for-practitioners/).

## Decision record

Record the contract version, as-of timestamp, eligible entity, source coverage, per-stage counts, missing data, suspected cause, alternative explanation, evidence, owner and next retest. For an existing report, record the vendor settings and the warehouse query revision so a reviewer can reproduce the discrepancy. Record consent-limited coverage as unknown where appropriate.
