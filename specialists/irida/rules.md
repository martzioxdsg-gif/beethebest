# 15 · Accessibility semantics

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

1401. Inspect the built navigation in the accessibility tree and verify that its landmark is present with the expected role.

## Landmark navigation

1402. Expose the document's primary content through a main landmark.

## Shared acceptance criteria

1403. Check focus recovery.
1404. Check name from visible label.
1405. Verify role and state mapping.
1406. Check required contrast.
1407. At twice the default text size, complete the primary action using the keyboard without a clipped label concealing its purpose.
1408. Check forced colors.
1409. Verify an equivalent for pointer-only behavior.
1410. Test with an actual supported screen reader.

## Landmark navigation

1411. Give navigation landmarks with different destinations distinguishable names.
1412. Make the skip link visible when it receives focus.
1413. Move focus into the destination region when the skip link is activated.
1414. Expose a document title identifying the current task.
1415. Ensure the accessible heading sequence describes the page outline.
1416. Keep decorative dividers out of the heading list.
1417. Expose the current page marker on exactly its navigation link.
1418. Keep bypass navigation reachable before repeated site controls.

## Editable profile

1419. Associate each text control with its persistent field label.
1420. Include the visible field label in the editable control's accessible name.
1421. Expose the specific form error through the invalid field's description.
1422. Mark required input programmatically before form submission.
1423. Clear the invalid state once the corrected value is accepted.
1424. Group mutually exclusive choices under a shared accessible question.
1425. Expose password visibility as the current switch or button state.
1426. Make the error summary link focus the corresponding invalid field.
1427. Keep an example format available after the user types into the input.

## Composite widgets

1428. Place the active descendant inside the combobox's associated popup.
1429. Expose whether a combobox popup is currently expanded.
1430. Keep inactive tab panels out of sequential keyboard navigation.
1431. Expose exactly one selected tab within a single-select tablist.
1432. Set each tab panel's accessible name from its associated tab.
1433. Keep roving tabindex on a member that still exists after deletion.
1434. Allow Escape to close an open listbox popup without committing a new choice.
1435. Report a mixed parent checkbox as partially checked.
1436. Expose min and max values for a custom range control.

## Modal workflow

1437. Name the dialog using its actual displayed title.
1438. Move initial focus to a meaningful element inside an opened modal.
1439. Exclude inert background controls from the modal's focus sequence.
1440. Keep only the topmost modal interactive in a nested flow.
1441. Return focus to the initiating control when it still exists.
1442. Choose a logical surviving focus target after the initiating row is deleted.
1443. Make a dismissal control available without a pointer gesture.
1444. Preserve the visible focus indicator over the modal backdrop.
1445. Keep the focused dialog action visible when its footer is sticky.

## Status feedback

1446. Announce a background save result without moving input focus.
1447. Ensure one completed upload produces one completion announcement.
1448. Avoid announcing each individual animation frame of a progress bar.
1449. Expose an unknown progress total as indeterminate.
1450. Set the progress value to the same units as its announced maximum.
1451. Place queued status updates in their chronological order.
1452. Provide an accessible way to revisit an important notification after expiry.
1453. Do not announce placeholder skeleton characters as actual content.
1454. Keep a persistent form error discoverable after a transient alert expires.

## Structured content

1455. Associate each data-table cell with its applicable headers.
1456. Expose a table caption that identifies the dataset.
1457. Use list semantics for an ordered sequence of instructions.
1458. Keep a decorative image out of the accessible name of an adjacent text link.
1459. Describe the purpose of an image-only link in its accessible name.
1460. Attach an accessible explanation to an informative complex diagram.
1461. Keep an acronym's expansion reachable without hover.
1462. Expose the language change for a substantial foreign-language quotation.
1463. Preserve meaningful reading order when CSS columns collapse.

## Media player

1464. Provide captions synchronized with spoken content.
1465. Identify an off-screen speaker where the dialogue would otherwise be ambiguous.
1466. Make the captions toggle operable by keyboard.
1467. Expose the mute state after audio is toggled.
1468. Provide a keyboard path to the same seek position available by dragging.
1469. Return focus to the fullscreen toggle after leaving player fullscreen.
1470. Provide an alternative description when essential actions are visual only.
1471. Make a downloadable transcript link identify its language.
1472. Avoid starting audible playback solely because the player receives focus.

## Input alternatives

1473. Offer discrete controls for an essential drag-to-reorder action.
1474. Provide a single-pointer route to a task otherwise requiring a multipoint gesture.
1475. Allow an accidental press to be canceled before its consequential release action.
1476. Keep browser pinch zoom enabled on a touch-first page.
1477. Give voice-input users a unique spoken target for repeated destructive actions.
1478. Ensure a custom shortcut using a single letter can be disabled or remapped where required.
1479. Expose the same contextual commands through keyboard as through right-click.
1480. Keep a disabled custom control from changing application state by keyboard.
1481. Verify keyboard activation of a custom button fires its action once.

## Reading adaptations

1482. Keep all body copy available after a user increases word spacing.
1483. Preserve labels when a user stylesheet increases letter spacing.
1484. Retain complete paragraphs when paragraph spacing is increased.
1485. Allow user-selected fonts without clipping the last text line.
1486. Prevent horizontal page scrolling for an ordinary text article at 320 CSS pixels.
1487. Keep a focused item outside the area obscured by a cookie prompt.
1488. Expose a visible non-color cue for links embedded in body text.
1489. Keep selected controls recognizable when shadows are suppressed.
1490. Keep informative icons visible under forced foreground replacement.

## Accessible accounts

1491. Permit password managers to fill a sign-in form.
1492. Allow pasting into a one-time-code control.
1493. Provide an accessible alternative to a visual-only verification puzzle.
1494. Offer an extension before a nonessential session time limit expires.
1495. Preserve completed fields after an accessible reauthentication flow.
1496. Avoid requiring already supplied information again within the same process where reuse is available.
1497. Label alternate sign-in methods by their actual provider.
1498. Announce when a recovery code has been copied.
1499. Expose account-switcher items with distinguishable account names.

## Additional semantic probes

1500. Check that a live search announces its final result count only after the current query settles.
