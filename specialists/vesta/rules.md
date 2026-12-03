# 14 · Data and feedback states

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

1301. Check placeholder geometry against loaded geometry.
1302. Render a legitimate empty result.
1303. Withhold the list response until its configured deadline and verify that the loading state exits into the timeout state.
1304. Return a denied response from the list fixture and verify that previously visible protected rows disappear.
1305. Disconnect the list fixture from the network and verify that the display distinguishes offline status from a successful empty result.
1306. Retry after transient failure.
1307. Check late responses after navigation.
1308. Confirm stale results are identifiable when used.
1309. Check announcements for consequential updates.
1310. Verify success state with real data.

## Remote results

1311. Distinguish an unrequested remote query from a query returning no records.
1312. Keep the applied filter set visible with its empty result.
1313. Show partial results explicitly when only some requested sources respond.
1314. Label cached search results with their last refresh time.
1315. Retain a useful first page when loading a later page fails.
1316. Remove outdated result counts when a newer query is pending.
1317. Replace a loading-more sentinel with an end-of-results marker after the last page.
1318. Suppress a stale no-results announcement after a newer query succeeds.
1319. Render a fallback row when one result's supplemental metadata fails.

## Background import

1320. Show an accepted import as queued before the worker takes ownership.
1321. Expose rows processed separately from rows successfully imported.
1322. Present the rejected-row report when an import completes with partial success.
1323. Replace the cancellation request state with canceled only after worker confirmation.
1324. Explain a paused import's dependency when processing awaits user mapping.
1325. Keep an import awaiting review distinguishable from a completed commit.
1326. Expose a resumed job's existing progress after reconnecting.
1327. Clear the progress animation when an import enters a terminal failure state.
1328. Keep the previously imported record count stable when retrying rejected rows.

## Document editing

1329. Differentiate a local draft from a server-acknowledged revision.
1330. Mark an edit conflict before offering to overwrite remote content.
1331. Keep the local editing buffer visible while the server revision is inspected.
1332. Render a pending-save state until the write receives an acknowledgement.
1333. Reevaluate dirty state after reverting to the last saved value.
1334. Show read-only mode if edit permission is revoked mid-session.
1335. Preserve recoverable changes when auto-save is suspended by offline mode.
1336. Identify a deleted-elsewhere document instead of displaying a generic blank editor.
1337. Show a recovery outcome after a draft has been restored into an editable copy.

## Payment lifecycle

1338. Distinguish authorization holds from settled charges in transaction state.
1339. Expose an additional-authentication state while waiting for the payer to act.
1340. Keep a pending provider confirmation distinct from a hard decline.
1341. Use a reconciliation-pending state after an ambiguous payment timeout.
1342. Show partial refund amounts without labeling the entire order refunded.
1343. Keep a voided authorization distinct from a refunded capture.
1344. Refresh the purchase status when the payer returns from external authentication.
1345. Display a delayed settlement date when a supported payment remains processing.
1346. Present the latest authoritative payment state after a duplicated provider event.

## Dashboard data

1347. Render unavailable data differently from a measured zero.
1348. Show partially covered periods when one required day has not arrived.
1349. Label a stale indicator using the dataset's own freshness threshold.
1350. Keep a drilldown unavailable while its parent metric lacks source data.
1351. Identify a provisional metric before upstream reconciliation completes.
1352. Preserve the latest good reading when a live feed pauses under the product's retention policy.
1353. Expose a dataset version mismatch when tiles represent incompatible snapshots.
1354. Surface a permission-limited aggregate without revealing excluded values.
1355. Recompute a metric tile's status after its source finishes backfilling.

## Invited membership

1356. Show an unaccepted invitation separately from an active membership.
1357. Mark expired invitation state once its acceptance deadline passes.
1358. Display a pending role change while approval is outstanding.
1359. Remove edit actions when a member becomes suspended.
1360. Keep an invited person's resend action unavailable while resend is being processed.
1361. Distinguish voluntary departure from administrator removal in authorized audit views.
1362. Reevaluate workspace capabilities after a downgraded role is acknowledged.
1363. Reflect a revoked invitation when a previously opened invitation screen regains focus.
1364. Show successful membership activation only for the organization that accepted it.

## Downloads and exports

1365. Differentiate a generated report from a completed local download.
1366. Expose an export awaiting credentials as an actionable blocked state.
1367. Show a generation failure independently from a later transfer failure.
1368. Keep the original export entry visible while its replacement is generated.
1369. Mark a download URL expired according to its actual expiry timestamp.
1370. Present a file unavailable state when storage no longer contains a completed export.
1371. Display the proper partial-completion state for an export missing optional attachments.
1372. Stop download progress estimation when byte totals are unknown.
1373. Restore an interrupted transfer's progress from the source when resumable downloads are supported.

## Media processing

1374. Show a playable source separately from the status of its pending transcode.
1375. Distinguish a muted clip from a clip that contains no audio track.
1376. Offer a poster fallback while a preview representation is being prepared.
1377. Mark unsupported playback format distinctly from an unreachable media source.
1378. Keep one failed rendition from hiding alternate playable renditions.
1379. Expose incomplete caption generation while the video itself is ready.
1380. Replace transcoding progress with validation failure if the produced file cannot be decoded.
1381. Label a short preview separately from a full-length available master.
1382. Show an asset as removed after its source is deleted instead of retrying playback forever.

## Synchronization

1383. Distinguish a connected socket from a fully synchronized document.
1384. Show unsent local change count when the sync transport is interrupted.
1385. Record the last confirmed sync point before a reconnect attempt.
1386. Identify a user-action-required reconnect when integration credentials expire.
1387. Represent a missing prerequisite separately from an ordinary retryable sync failure.
1388. Clear the reconnect indicator once both transport and initial reconciliation succeed.
1389. Keep failed independent sync items discoverable after other items complete.
1390. Show a conflict-resolution state when concurrent edits cannot be merged automatically.
1391. Persist a queued change across reload if offline editing is advertised.

## Order fulfillment

1392. Distinguish a label-created shipment from a package handed to the carrier.
1393. Show separate fulfillment states for independently shipped line items.
1394. Keep an order awaiting pickup distinct from an order already collected.
1395. Mark a delayed shipment with the carrier's current known status.
1396. Show an awaiting-inspection state for a returned item received by the merchant.
1397. Preserve delivered items as delivered when another item in the order is canceled.
1398. Expose a backordered line separately from available lines in the same order.
1399. Attach a failed-delivery state to the correct delivery attempt.
1400. Move a return request into its final state only after the applicable refund or replacement outcome is recorded.
