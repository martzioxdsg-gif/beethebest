# 16 · Localization and content integrity

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

1501. Check long translations.
1502. Check RTL where supported.
1503. Check date and number formatting.
1504. Exercise font fallback.
1505. Verify copy against real state.
1506. Truncate a translated navigation label at the supported narrow width and verify that users can still obtain its full destination name.
1507. Check punctuation in the target locale.
1508. Check mixed-direction tokens.
1509. Verify screen reader reading language.
1510. Verify translation placeholders retain grammatical context.

## Quantity messages

1511. Use the target locale's plural category for zero items.
1512. Render the target language's dual form when it distinguishes two items.
1513. Verify decimal counts use the intended fractional plural category.
1514. Keep the displayed numeral consistent with the number used for plural selection.
1515. Render an exact-zero message when the approved copy defines one.
1516. Preserve grammatical case around an interpolated category name.
1517. Render a complete translated sentence when the subject's grammatical gender changes the verb.
1518. Check that a range of quantities uses the locale's range grammar.
1519. Keep the unit name consistent with an abbreviated numeric count.

## Dates and zones

1520. Render an instant near UTC midnight on the correct local calendar day.
1521. Keep a date-only birthday unchanged when the viewer changes timezone.
1522. Display distinct offsets for two repeated local times during the autumn clock change.
1523. Resolve an invalid spring-forward appointment time using the product's documented policy.
1524. Use the selected locale's first weekday in a monthly calendar.
1525. Disambiguate a numeric date when the destination market uses a different component order.
1526. Keep a leap-day event on February 29 in a supported leap year.
1527. Honor a user-selected 24-hour clock independently of the page language.
1528. Show the applicable timezone beside a cross-region event deadline.

## Prices and units

1529. Render a zero-minor-unit currency without spurious decimal places.
1530. Preserve supported three-decimal currency precision in billing details.
1531. Separate a currency code from the amount using locale-appropriate spacing.
1532. Disambiguate a dollar sign when multiple dollar currencies are offered.
1533. Retain the transaction currency after switching only the interface language.
1534. Use the locale's grouping pattern for an eight-digit integer.
1535. Use the appropriate localized decimal separator for a fractional measurement.
1536. Recompute the displayed value when converting measurement units.
1537. Keep invoice totals consistent after formatting a negative credit.

## Message assembly

1538. Allow a translator to reorder named placeholders.
1539. Keep an interpolated customer name intact when it includes punctuation.
1540. Render literal braces correctly in a message-format example.
1541. Escape user-provided text inserted into a translated rich message.
1542. Give link text its translated position within the surrounding sentence.
1543. Keep a translated imperative distinct from a noun sharing the same English spelling.
1544. Supply translator context for an isolated ambiguous label.
1545. Display the intended fallback message when a regional translation key is missing.
1546. Detect untranslated message keys in the rendered empty state.

## Right-to-left layout

1547. Mirror previous and next chevrons when they represent reading progression.
1548. Keep a media play symbol in its conventional orientation in RTL.
1549. Isolate a Latin email address embedded in an Arabic sentence.
1550. Keep the digits of a telephone extension in logical order in an RTL row.
1551. Anchor a direction-aware drawer on the product's intended logical edge.
1552. Align label and value columns according to document direction.
1553. Keep an RTL filename extension attached to the correct filename.
1554. Preserve alphabetical character order when copying mixed-direction text.
1555. Use direction-appropriate quotation marks around an embedded quotation.

## Input and names

1556. Accept a non-Latin personal name in the customer form.
1557. Preserve an intentional space in a compound surname.
1558. Allow a supported address format without a postal code.
1559. Keep country-specific postal-code leading zeros.
1560. Render apartment and street fields in the destination country's order.
1561. Use a locale-aware keyboard hint for a decimal-valued field.
1562. Preserve the original script of a customer-entered address on the receipt.
1563. Accept the supported locale's decimal character before validating an amount.
1564. Show a translated explanation for an unsupported delivery region.

## Search and ordering

1565. Use the approved locale collation for names containing accented letters.
1566. Apply the correct Turkish case mapping when normalizing search input.
1567. Keep canonically equivalent Unicode spellings discoverable under the same query.
1568. Treat numeric suffixes consistently in locale-aware natural filename sorting.
1569. Document whether the product search folds diacritics in the selected locale.
1570. Retain an accent in the displayed result after accent-insensitive matching.
1571. Highlight a matched substring without splitting a grapheme cluster.
1572. Handle an ideographic search term without assuming whitespace-separated words.
1573. Keep the selected sort order stable after the interface locale changes.

## Typography in translation

1574. Allow German compounds to wrap using the approved hyphenation policy.
1575. Prevent a Japanese closing punctuation mark from starting a line where prohibited.
1576. Keep a French number and its percent sign together.
1577. Preserve spaces required before French double punctuation in approved copy.
1578. Keep a composed emoji sequence intact at truncation boundaries.
1579. Use an ellipsis recognizable in the target writing system.
1580. Verify Arabic diacritics remain attached after styling translated text.
1581. Avoid uppercasing a translated title in scripts without case.
1582. Place a localized colon on the correct side of its field label.

## Locale switching

1583. Preserve the current product ID across a language switch.
1584. Update the root language attribute when the selected translation changes.
1585. Update localized breadcrumb labels after in-place locale switching.
1586. Keep an unsaved draft while translating the surrounding controls.
1587. Expose a recoverable fallback when an optional locale pack cannot load.
1588. Keep account language preference distinct from browser-detected language.
1589. Use regional fallback before the unrelated default language when the parent catalog exists.
1590. Persist an explicitly selected locale across a hard refresh.
1591. Navigate to the corresponding localized route when its slug differs.

## Translated artifacts

1592. Include currency and locale in the exported financial report metadata.
1593. Use the recipient's selected communication language for a receipt email.
1594. Resolve translated alt text for localized campaign images.
1595. Identify subtitles by the actual language of the selected track.
1596. Render translated PDF text with glyphs available in the embedded font.
1597. Use localized decimal formatting in the human-readable print view.
1598. Keep machine-readable API timestamps independent of display language.
1599. Localize the browser document title on a translated detail route.
1600. Remove the default-language promotional badge when no localized offer exists.
