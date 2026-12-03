# 13 · Forms and validation

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

1201. Verify native type or semantic equivalent.
1202. Check keyboard affordance.
1203. Associate visible label.
1204. Associate error if present.
1205. Retain input after recoverable failure.
1206. Change a text field from its declared initial value, activate reset and verify that the field returns to that initial value.
1207. Check autofill where applicable.
1208. Check longest supported input.
1209. Test mobile keyboard where relevant.
1210. Check duplicate submission policy.

## Address fields

1211. Enable address-line entry for countries without a postal-code requirement.
1212. Accept a supported postal code containing a leading zero.
1213. Preserve dependent locality text when it does not match an autocomplete suggestion.
1214. Clear an invalid administrative region when the country changes.
1215. Keep apartment identifiers separate from the street number in submitted data.
1216. Offer manual address entry when lookup returns no candidate.
1217. Preserve the user's choice between mailing and billing addresses.
1218. Display the country-specific region label for the selected address country.
1219. Allow correction of a suggested address before saving it.

## Money and quantity

1220. Interpret decimal input using the active locale's separator.
1221. Retain a meaningful negative sign while the user is still editing a permitted negative quantity.
1222. Reject a quantity outside the product's permitted order increment.
1223. Distinguish an empty amount from a deliberate zero.
1224. Show the effective currency beside an editable monetary amount.
1225. Prevent a percentage field from silently treating 25 as 0.25 unless its contract defines that conversion.
1226. Accept a pasted amount only after applying the field's declared grouping rules.
1227. Use monetary precision appropriate to the selected currency.
1228. Surface the exact permitted range when a discount exceeds the configured maximum.

## Names and identity

1229. Accept a single-part legal name where the product's identity contract permits it.
1230. Preserve apostrophes in entered family names.
1231. Keep a preferred display name separate from the legal billing name.
1232. Accept spaces in a surname without interpreting them as a second person.
1233. Avoid forcing title case on user-entered personal names.
1234. Prevent a chosen honorific from silently setting unrelated profile attributes.
1235. Allow the applicant to review transliterated identity text before submission.
1236. Explain a legal-name requirement beside the field where it applies.
1237. Keep an optional middle-name field optional in both client and server validation.

## Password and code entry

1238. Allow authorized password-manager insertion into the password field.
1239. Keep password visibility toggling from clearing the entered value.
1240. Expose applicable password requirements before a rejected submission.
1241. Keep a leading zero in a one-time code.
1242. Distribute a pasted full verification code correctly in a segmented field.
1243. Allow backspace from an empty code segment to reach the prior segment.
1244. Identify the expired-code recovery action at the verification form.
1245. Preserve the intended account identifier after a verification code expires.
1246. Use the current-password autocomplete purpose only for the existing password.

## Scheduling fields

1247. Validate a range end against the chosen start on the same form.
1248. Show the booking timezone where the user enters a time.
1249. Distinguish local calendar dates from instants in the submitted model.
1250. Identify a local time that does not exist during a clock change.
1251. Resolve an ambiguous repeated local time using an explicit offset or choice.
1252. Allow a supported overnight shift to end on the following calendar day.
1253. Keep a date-only birthday unchanged when submitted from another timezone.
1254. Use the current availability response to reject a newly booked slot.
1255. Display the latest permitted booking date before the user visits an unavailable month.

## Attachment forms

1256. Show the configured maximum for one attachment before selection.
1257. Validate the aggregate attachment size when multiple files share a limit.
1258. Preserve previously accepted attachments when a later selection is invalid.
1259. Show which attachment failed if a multi-file upload partially succeeds.
1260. Allow a failed upload to be retried without resubmitting successful attachments.
1261. Update the submitted attachment list immediately after an attachment is removed.
1262. Keep file-selection errors separate from later server scanning outcomes.
1263. Block final submission while a required attachment is still uploading.
1264. Provide an input method other than dragging a file onto a drop zone.

## Dependent fields

1265. Do not submit hidden conditional values when the form contract excludes them.
1266. Clear obsolete child choices after changing a parent selector.
1267. Restore a dependent text field only when its saved value still applies.
1268. Tell the user why a conditional required field appeared.
1269. Keep a tax identifier editable only for the applicable entity type.
1270. Apply validation to the currently selected delivery method's fields.
1271. Retain shared fields when the user switches between two contact methods.
1272. Expose a valid path forward when a dependent options request fails.
1273. Remove a hidden validation error from the visible error summary.

## Draft and validation

1274. Keep a saved draft's schema version with its field values.
1275. Recover supported draft fields after a compatible schema change.
1276. Identify which conflicting field changed when a server revision rejects a stale edit.
1277. Do not display required-field errors for pristine optional steps.
1278. Preserve the current field while an unrelated asynchronous validation resolves.
1279. Attach a server-side error to the correct repeated field instance.
1280. Expose a form-wide validation error that has no single field target.
1281. Clear an obsolete uniqueness error after the accepted replacement value is verified.
1282. Mark a draft as saved only after the persistence layer acknowledges it.

## Repeating field groups

1283. Assign a stable identity to each added line item.
1284. Keep a surviving line's values when an earlier line is deleted.
1285. Update repeated labels with meaningful item context.
1286. Prevent deleting the last required row when the form requires one.
1287. Reorder item values together with their associated errors.
1288. Focus the first editable field in a newly added repeater row when addition requests entry.
1289. Return focus to a surviving control after a repeater row is removed.
1290. Keep per-row calculated totals synchronized with the row quantity.
1291. Validate duplicate entries across the repeated group when duplicates are prohibited.

## Submission contract

1292. Associate a delayed server response with the actual form submission revision.
1293. Keep the user's edits made after submission distinct from the submitted snapshot.
1294. Show a confirmation identifier only when the create operation succeeds.
1295. Preserve field-level server diagnostics after an unsuccessful final submit.
1296. Make a supported cancel action clear about whether an accepted submission can still complete.
1297. Reenable the submit action after a recoverable request error.
1298. Use the intended submit button's action when a form has multiple submission commands.
1299. Verify implicit Enter chooses the documented default form action.
1300. Prevent a secondary help control inside a form from submitting it.
