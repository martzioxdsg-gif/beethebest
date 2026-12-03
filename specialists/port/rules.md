# Port · Backend integration engineer

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Resource creation

4301. Specify the input schema.
4302. Specify the success schema.
4303. Version the contract.
4304. Specify measurement units.
4305. Define missing-field semantics.
4306. Before dispatching a resource mutation handler, require its router to attach the authorization decision for the resolved resource ID.
4307. Verify tenant scope.
4308. Validate input type.
4309. Enforce size bounds.
4310. Remove secrets from errors.
4311. Define retry semantics.
4312. Define transaction boundaries.
4313. Test version conflict.
4314. Cancel a resource-creation request before its documented cancellation boundary and verify the terminal outcome matches the API contract.
4315. Handle partial failure.
4316. Set a timeout.
4317. Bound response size.
4318. Include a trace identifier.
4319. Distinguish client errors from transient faults.
4320. Define pagination order.
4321. Test an empty result.
4322. Test a permitted request.
4323. Test a denied request.
4324. Record compatibility with existing callers.
4325. Deliver a verified contract example.

## Idempotent operations

4326. Bind an idempotency key to the canonical request content before accepting a retry.
4327. Return the original resource identity when an equivalent creation request is replayed.
4328. Reject reuse of a completed idempotency key with incompatible input.
4329. Keep simultaneous uses of the same idempotency key from creating two work items.
4330. Retain deduplication records long enough to cover the provider's documented retry window.
4331. Distinguish an in-progress operation from a completed operation in the retry response.
4332. Record the canonical outcome before exposing a successful idempotent response.
4333. Reconcile an indeterminate provider outcome before retrying an external charge.
4334. Keep idempotency namespaces separate for unrelated operation types.

## Pagination contracts

4335. Encode the final stable tiebreaker into a seek-pagination cursor.
4336. Reject a continuation cursor issued for a different filter set.
4337. Define the snapshot consistency seen by clients traversing several pages.
4338. Avoid duplicate rows when consecutive pages share the same primary sort value.
4339. Return a clear end-of-results marker on the last page.
4340. Validate that a requested page size above the cap cannot expand the database read.
4341. Preserve client-visible ordering when a backend sort key is nullable.
4342. Reject an expired pagination cursor with a restartable client outcome.
4343. Scope a cursor to the authorized organization recorded when it was issued.

## Conditional changes

4344. Return the new revision identifier with a successful versioned update.
4345. Require the documented precondition on modifications where lost updates are unacceptable.
4346. Reject a mismatched revision without updating dependent records.
4347. Preserve omitted properties during a partial update under the documented patch semantics.
4348. Interpret an explicit clear operation independently from a missing patch property.
4349. Treat a repeated removal according to the endpoint's published deletion semantics.
4350. Keep a tombstoned resource out of the default collection response.

## Storage

4351. Name the owners of both endpoints.
4352. Verify the external contract version.
4353. Define source of truth.
4354. Document authentication scope.
4355. Check request deadlines.
4356. Bound retry count.
4357. Use backoff for transient failures.
4358. Deduplicate repeat delivery.
4359. Verify event authenticity.
4360. Validate the payload schema.
4361. Record accepted event IDs.
4362. Test out-of-order delivery.
4363. Test partial outage.
4364. Define replay boundaries.
4365. Define reconciliation frequency.
4366. Compare counts with the authoritative source.
4367. Check mapping for unknown values.
4368. Test missing optional attributes.
4369. Cap batch size.
4370. Protect sensitive fields in logs.
4371. Document the dead-letter route.
4372. Verify tenant separation.
4373. Test recovery after reconnect.
4374. Record the last confirmed cursor.
4375. Assign an owner to reconciliation discrepancies.

## Conditional changes

4376. Validate a proposed state transition against the resource's recorded current state.
4377. Emit a state-change event only after the backing transaction commits.

## Asynchronous jobs

4378. Return a stable job locator for a request accepted into the work queue.
4379. Persist enough job metadata to resume polling after the initiating client disconnects.
4380. Keep job progress monotonic within one execution attempt.
4381. Distinguish an expired result artifact from a failed computation in the job response.
4382. Reject job cancellation once the irreversible completion boundary has passed.
4383. Record which partial outputs are valid when a batch completes with item errors.
4384. Verify a restarted worker does not reapply a committed job step.
4385. Ensure heartbeat expiry makes an abandoned job eligible for the documented recovery path.
4386. Keep internal worker diagnostics out of the public job summary.

## Provider reconciliation

4387. Preserve the original provider reference when importing a corrected settlement.
4388. Distinguish a provider reversal from a second negative purchase.
4389. Record the source stream position used for an incremental reconciliation run.
4390. Prevent a newer provider status from regressing to an older nonterminal state.
4391. Verify a partial provider refund maps to the correct original transaction.
4392. Pause retrieval at an explicit provider rate-limit reset when one is returned.
4393. Record unresolved external references for a targeted later reconciliation.
4394. Compare provider and local amounts in the same currency precision.
4395. Advance a synchronization watermark only after its batch is durably applied.

## Contract evolution

4396. Keep an additive response property compatible with a client that reads only known fields.
4397. Document the client behavior for a future enum member in a response.
4398. Retain the old contract's required fields for its advertised support period.
4399. Test a request produced by the previous supported SDK against the candidate endpoint.
4400. Version an incompatible change in timestamp meaning before deployment.
