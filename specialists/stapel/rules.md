# Stapel · Delivery engineer

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Web application

4401. Record source revision.
4402. Record the runtime version.
4403. Pin the dependency manifest.
4404. Document the build command.
4405. Verify configuration at startup.
4406. Separate deployment secrets.
4407. Build from a clean checkout.
4408. Record the artifact checksum.
4409. Run the release's documented smoke path in the target staging environment and verify its expected terminal result on the candidate build.
4410. Test startup with representative data.
4411. Verify asset loading.
4412. Measure readiness time.
4413. Check backward compatibility.
4414. Rehearse rollback in staging.
4415. Identify dependent migrations.
4416. Set a rollout stop criterion.
4417. Assign the stop decision.
4418. Deliver the tested artifact unchanged.
4419. Record the target environment.
4420. Verify the deployed version.
4421. Record switch time.
4422. Link smoke-test evidence.
4423. Record the previous deployable version.
4424. Verify health after a restart.
4425. Identify the support owner.

## Traffic switch

4426. Route a canary request through the public host to the intended backend pool.
4427. Keep the old pool addressable until the approved drain window ends.
4428. Verify a session created before the switch remains usable afterward.
4429. Allow an in-flight upload to finish during graceful shutdown.
4430. Exclude a starting instance from rotation until its readiness probe succeeds.
4431. Remove an unhealthy instance without removing the last healthy replica.
4432. Compare canary and control error ratios over matched traffic slices.
4433. Exercise the routing reversal independently of rebuilding the application.
4434. Check that a redirected callback still lands on the original canonical host.

## Schema rollout

4435. Deploy the additive schema before code writes the new column.
4436. Read a row written by the previous application revision using the new reader.
4437. Resume an interrupted backfill from its last committed cursor.
4438. Compare the backfilled row count with the eligible source population.
4439. Limit batch lock duration to the maintenance window budget.
4440. Verify two deployment runners cannot apply the same migration simultaneously.
4441. Exercise the old reader against rows written during the mixed-version window.
4442. Delay column removal until all deployed readers have moved off it.
4443. Record the last recoverable boundary before an irreversible conversion.

## Static delivery

4444. Retain previous hashed chunks for clients holding an older HTML shell.
4445. Publish new static assets before serving documents that reference them.
4446. Confirm a refreshed service worker can fetch its complete precache list.
4447. Recover a stale browser tab from a removed route without losing a saved draft.
4448. Check deployed CSS uses the target subpath for asset references.
4449. Verify the edge cache key separates the supported language variants.
4450. Serve the correct content type for an emitted JavaScript module.

## Database

4451. Define a user-facing health indicator.
4452. Set the evaluation window.
4453. Choose an alert threshold.
4454. Assign on-call ownership.
4455. Record escalation.
4456. Define a latency signal.
4457. Define an error signal.
4458. Define an exhaustion signal.
4459. Distinguish zero traffic from missing telemetry.
4460. Verify version tags.
4461. Link signals to a response procedure.

## Static delivery

4462. Test an uncached request at a second edge location following invalidation.

## Database

4463. Describe stabilization.
4464. Define recovery.
4465. Exercise recovery in staging.
4466. List affected dependencies.
4467. Set tolerable data loss.
4468. Verify backup availability.
4469. Measure restore time.
4470. Compare restored data with the reference.
4471. Record incident start.
4472. Document observed impact.
4473. Check a real user path.
4474. Assign the correction owner.
4475. Verify the signal after correction.

## Static delivery

4476. Verify a direct deep link receives its intended response after a CDN refresh.

## Background jobs

4477. Make the outgoing worker stop claiming jobs before shutdown.
4478. Allow a leased job to be reclaimed after worker loss in staging.
4479. Confirm an old worker can parse messages published during rollout overlap.
4480. Preserve a failed job's correlation ID in its dead-letter record.
4481. Put a ceiling on queue consumers when upstream quota is constrained.
4482. Simulate a feature rollback with jobs from the newer version still queued.
4483. Measure oldest pending job age during the ramp.
4484. Verify a canceled schedule cannot enqueue a second run after redeploy.
4485. Observe the queue returning to its normal depth after a bounded burst.

## Disaster rehearsal

4486. Restore to an isolated destination whose outbound integrations are disabled.
4487. Locate the last transaction included in the recovered snapshot.
4488. Confirm a restored object reference points to an available blob.
4489. Recover the required decryption material using the documented test procedure.
4490. Record how snapshot time differs from the requested recovery point.
4491. Exercise read-only service while a primary dependency is being recovered.
4492. Verify the restore operator can access the recovery instructions during an identity-provider outage.
4493. Check that a restored scheduler does not repeat completed notifications.
4494. Rebuild the search index from restored authoritative records.

## Operational safeguards

4495. Verify environment dry runs use the staging provider account.
4496. Reject a deployment manifest whose image digest differs from its approval record.
4497. Simulate a missing required environment variable before accepting traffic.
4498. Restrict a release token to the intended deployment namespace.
4499. Check the current certificate covers every promoted public hostname.
4500. Exercise certificate renewal on the staging termination point.
