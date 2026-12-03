# 19 · Application state integrity

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

1801. Exercise rapid repeated actions.
1802. Exercise cancellation when available.
1803. Verify a late response cannot overwrite newer state.
1804. Verify identity survives reorder.
1805. Fail one member of a multi-item optimistic edit and verify that successful siblings retain their confirmed values.
1806. Verify duplicate action semantics.
1807. Check recovery after reload where applicable.
1808. Verify cleanup after unmount.
1809. Check behavior when switching context mid-operation.
1810. Record the expected source of truth.

## Optimistic transactions

1811. Bind an optimistic insertion to a temporary ID until its server ID arrives.
1812. Replace the temporary ID without duplicating the inserted entity.
1813. Restore the previous field value on a rejected optimistic update.
1814. Leave independently confirmed fields unchanged during rollback.
1815. Reconcile an optimistic total with the authoritative server-rounded amount.
1816. Show a pending marker until the server actually confirms the edit.
1817. Keep an optimistic mutation pending across a harmless list reorder.
1818. Remove a rejected optimistic delete tombstone when restoring the row.
1819. Resolve two overlapping mutations using the product's documented revision policy.

## Concurrent reads

1820. Reject a stale search payload whose query token no longer matches the input.
1821. Retain the latest selected category when an earlier category fetch completes last.
1822. Merge paginated results by entity identity instead of arrival order.
1823. Discard a refresh response from a previously active account.
1824. Key filtered cache entries by every parameter that changes the result.
1825. Preserve the current loading state while a superseded request aborts.
1826. Prevent a read started before deletion from resurrecting the deleted entity.
1827. Ensure a late validation response cannot mark a newly edited field valid.
1828. Associate background refresh errors with the resource that actually failed.

## Draft lifecycle

1829. Persist only the documented draft fields at the autosave boundary.
1830. Keep an unsaved draft distinct from the last published revision.
1831. Restore a recovered draft to the correct document identity.
1832. Ask for conflict resolution when the remote revision changed since draft creation.
1833. Clear the saved draft after an acknowledged publish.
1834. Leave the draft recoverable after a failed publish request.
1835. Preserve local edits made during an in-flight autosave.
1836. Keep staged attachments tied to the correct draft version.
1837. Remove expired draft metadata when the underlying document is permanently removed.

## Route state

1838. Hydrate applied filters from a deep link before fetching filtered data.
1839. Serialize a selected record by stable ID in the shareable URL.
1840. Restore sort direction when browser Back returns to a list.
1841. Replace transient typing history entries when the contract calls for one search history step.
1842. Remove invalid route parameters using the documented fallback state.
1843. Keep a direct detail route usable without a preloaded list selection.
1844. Retain the current route when retrying a failed background read.
1845. Avoid writing a duplicate history entry when selecting the already active tab.
1846. Restore the saved scroll anchor only after the referenced item exists.

## Realtime delivery

1847. Ignore an already applied stream event using its event identifier.
1848. Detect gaps in monotonically increasing stream sequence numbers.
1849. Reconcile a reconnect gap against the authoritative snapshot.
1850. Apply an update to its entity even if list sorting changed during delivery.
1851. Discard a realtime event from an unsubscribed tenant channel.
1852. Preserve deletion precedence over an older update message.
1853. Resume from the acknowledged stream cursor after reconnect.
1854. Keep a disconnected indicator visible until subscription recovery is confirmed.
1855. Avoid counting a local optimistic action twice when its server echo arrives.

## Offline changes

1856. Label an offline mutation as queued until remote acknowledgement.
1857. Replay queued dependent mutations in their documented causal order.
1858. Persist an idempotency key alongside a retriable queued change.
1859. Show a recoverable conflict if a queued edit targets a removed record.
1860. Keep one rejected queue item from silently discarding unrelated queued edits.
1861. Clear sensitive local queue entries when their owner's session is removed.
1862. Separate offline cached content from freshly confirmed server content.
1863. Cancel a queued create when the user explicitly discards its unsent draft.
1864. Recompute derived totals once an offline queue has finished reconciling.

## Multi-step workflows

1865. Persist the last valid wizard step after its inputs pass validation.
1866. Invalidate dependent answers when a prerequisite answer changes.
1867. Restore the previous completed step without resubmitting its side effect.
1868. Keep a skipped optional step distinct from a failed mandatory step.
1869. Expose the server-assigned submission reference after final confirmation.
1870. Do not advance the wizard when a required upload only begins.
1871. Allow correction of a rejected final submission without resetting unrelated steps.
1872. Prevent a completed workflow from reentering its payment state on refresh.
1873. Restore the selected branch when reopening a saved conditional workflow.

## Selections and batches

1874. Remove a deleted entity from the active multi-selection.
1875. Keep select-all semantics explicit when only one page is loaded.
1876. Limit a bulk operation to the IDs in its confirmed selection snapshot.
1877. Retain failed items for retry after a partially successful bulk action.
1878. Clear success indicators only for the items affected by a new operation.
1879. Recompute the master checkbox after a child is deselected.
1880. Keep selection count consistent when two pages share a repeated item.
1881. Restore selection to stable item identities after an acknowledged undo.
1882. Drop selection of any record the current role can no longer view.

## Identity and sessions

1883. Clear private view caches before rendering a newly selected organization.
1884. Keep one user's preferences out of another user's session-local state.
1885. Invalidate capability-dependent controls after a server-confirmed role change.
1886. Prevent an in-flight privileged result from rendering after logout.
1887. Expire an old account's queued notifications on identity switch.
1888. Close document subscriptions keyed to the previous account at sign-out.
1889. Preserve anonymous cart merge behavior according to its declared ownership rule.
1890. Handle session expiry during save without reporting the document as published.
1891. Bind persisted workspace preferences to the workspace that owns them.

## State reconstruction

1892. Recompute derived badges from restored entities after deserialization.
1893. Migrate a previous-version persisted state fixture to the current schema.
1894. Recover gracefully from a malformed optional preference value.
1895. Retain meaningful user-assigned item order after state migration.
1896. Initialize a newly introduced state field with its documented default.
1897. Keep ephemeral transport handles out of serialized application snapshots.
1898. Check that replaying a reducer action log reproduces the same final state.
1899. Reset a disposed component's transient state when mounting a different entity.
1900. Reject an invalid state transition from a terminal workflow status.
