# 34 · SQL and data integrity

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

3301. Check constraints against invariants.
3302. Verify parameter binding.
3303. Write a user record with a missing optional attribute and verify the stored value follows the schema's declared null or default behavior.
3304. Verify duplication policy.
3305. Check transaction boundaries.
3306. Inspect query plans on representative data.
3307. Check database privileges.
3308. Verify migration recovery.
3309. Check retry idempotency.
3310. Test with pre-existing records.

## Money ledger

3311. Store charged amounts using the currency's declared precision.
3312. Verify the fixture total after rounding line items under the agreed policy.
3313. Keep a refund associated with its originating transaction.
3314. Reconcile opening balance plus movements with the closing balance.
3315. Reject ledger entries lacking the required currency code.
3316. Keep exchange-rate provenance with a converted amount.
3317. Distinguish a voided authorization from a settled reversal.
3318. Enforce the chosen uniqueness key for a processor transaction.
3319. Preserve historical charged price after catalog prices change.

## Tenant boundaries

3320. Include tenant identity in a tenant-local uniqueness constraint.
3321. Constrain a child row to a parent within the same tenant.
3322. Apply tenant predicates before constructing shared aggregates.
3323. Test the application role against the deployed row policy in a fixture database.
3324. Check that a service role has only the documented database grants.
3325. Scope a tenant export to its validated membership snapshot.
3326. Verify moving a project cannot leave children assigned to the previous tenant.
3327. Use tenant-qualified lookup keys for external IDs reused by customers.
3328. Keep a missing tenant context from selecting unrestricted records.

## Concurrent checkout

3329. Commit inventory decrement and order reservation as one unit.
3330. Use a conditional update that prevents negative available stock.
3331. Check affected-row count before confirming a successful reservation.
3332. Release expired holds under a documented time boundary.
3333. Handle a losing optimistic-write version as a conflict.
3334. Preserve the accepted order ID across a retried checkout transaction.
3335. Use deterministic lock ordering for a multi-item reservation.
3336. Check two simultaneous claims for the final unit produce one winner.
3337. Record the durable outbox entry in the same commit as the order change.

## Temporal records

3338. Store a timezone-aware instant for a globally ordered event.
3339. Represent a birthday as a date rather than a midnight UTC instant.
3340. Use half-open period boundaries for adjacent reporting windows.
3341. Test the local calendar day containing a daylight-saving transition.
3342. Choose a deterministic tie breaker for equal event timestamps.
3343. Reject overlapping active periods when the contract allows only one.
3344. Preserve the effective date independently of the ingestion timestamp.
3345. Check which version applies exactly at the boundary between two editions.
3346. Verify historical queries use a declared as-of timestamp.

## Pagination

3347. Include the ordering tuple in a keyset cursor.
3348. Choose a unique final sort key when display names repeat.
3349. Use the same collation for cursor comparisons and ordering.
3350. Specify whether null sort keys appear first or last.
3351. Reject cursors belonging to a different filter set.
3352. Test paging when a row is deleted between requests.
3353. Keep a cursor's direction consistent when moving backward.
3354. Bound the maximum page size in the query layer.
3355. Compare concatenated fixture pages against the full ordered result.

## Schema changes

3356. Backfill a nullable replacement column before requiring it.
3357. Check old readers remain compatible during a rolling release.
3358. Verify the new index has the planned column order.
3359. Record measured lock duration on a representative migration fixture.
3360. Use a stable checkpoint for a resumable backfill.
3361. Count invalid records before enabling a stricter constraint.
3362. Keep rename compatibility until all dependent consumers have migrated.
3363. Estimate temporary disk headroom before rebuilding a large table.
3364. Rehearse data recovery when a schema downgrade cannot reconstruct dropped values.

## Relationship integrity

3365. Declare the intended deletion action for each foreign key.
3366. Enforce one active primary address per account where required.
3367. Prevent a self-referencing category from becoming its own immediate parent.
3368. Detect a cycle before committing a hierarchy reparent.
3369. Distinguish a missing optional parent from an orphaned required relationship.
3370. Keep a join table pair unique when repeated membership is invalid.
3371. Check a parent deletion leaves the expected audit lineage.
3372. Preserve association history when replacing a current membership.
3373. Verify a composite foreign key maps corresponding column types.

## Analytics grain

3374. State whether a dashboard row represents a user, an event or an order.
3375. Aggregate child line items before joining to one-row-per-order measures.
3376. Use distinct visitor identity for the agreed conversion denominator.
3377. Reconcile an aggregate with a hand-calculated mixed-size cohort.
3378. Separate source nulls from zeros in a mean.
3379. Count missing dimension keys in a distinct unknown bucket where specified.
3380. Check cohort assignments are stable across the selected reporting window.
3381. Use weighted totals when combining unequal daily conversion populations.
3382. Verify late-arriving facts update only the intended reporting intervals.

## Database performance

3383. Compare estimated and actual row counts on the slowest plan node.
3384. Test index selection with both common and rare filter values.
3385. Check whether a sort spills under expected data volume.
3386. Measure a prepared statement using representative parameter distributions.
3387. Inspect repeated child lookups for an N+1 access pattern.
3388. Verify a partial index predicate matches the shipped query.
3389. Record rows examined relative to rows returned for a selective lookup.
3390. Check bulk imports avoid per-row commits when batching is permitted.
3391. Track write overhead after adding an index to a write-heavy table.

## Operational recovery

3392. Verify a restored fixture database reaches the expected schema version.
3393. Match restored critical table counts with the recovery manifest.
3394. Confirm a restored identity sequence exceeds existing primary keys.
3395. Check that restored constraints are enabled under the target engine.
3396. Verify backup retention satisfies the declared recovery window.
3397. Measure recovery point from the last durable transaction restored.
3398. Test application login against an isolated restored database.
3399. Record the exact failed batch boundary after an interrupted import.
3400. Reconcile replayed event IDs before restarting downstream consumers.
