# Ghars 1.18.0 — Pending amounts

Bank SMS now offers amount-only capture. English ADIB-shaped transaction wording is supported, including “Avl Bal is”. The available balance is ignored. Only amount, capture date and an import identifier are retained. No raw SMS, merchant, account digits or balance is stored.

Pending amounts do not affect balances, income, expenses or budgets. On a subsequent unlocked launch, an existing inbox is shown automatically when no onboarding/modal is blocking it. It remains accessible below quick entry. Choose Expense, Transfer between my accounts, or Income, review category/account/date, then save. Classification and inbox removal commit atomically; failed saves leave the item pending. Discard leaves all balances unchanged. Undo can restore classified or discarded items.

## Offline collection through Shortcuts

The inbox includes setup instructions for an optional Message automation. Match the ADIB sender where selectable and “Transaction of AED”. Stop for authentication, failed and pending messages. Use Match Text with the anchored pattern shown in the app, then Group 1 only. Generate a UUID, format capture date as yyyy-MM-dd, and append one newline-separated record to a chosen local text file:

```text
synthetic-001|2026-01-01|12.50
```

The parser accepts only id, date and AED decimal amount on each line. Open the existing installed Ghars app and choose Pending amounts → Import Shortcuts queue. Selecting the file is manual. Stable IDs prevent replay of already imported, classified or discarded rows. Different IDs representing the same payment still require duplicate review once type/account/date are chosen. Up to 1,000 rows per import, 1,000 pending items and 10,000 retained import IDs are supported. Do not regenerate IDs for previous lines.

Shortcuts must be configured on the user's phone. Local file append permissions, available folder choices and locked-phone execution must be tested there. No signed shortcut or automated background connection is installed. Ghars cannot silently read a Shortcuts-created file; eliminating manual file selection needs a native app or a server bridge, neither included in this release.

Capture dates are not bank transaction dates; correct them during review. Transfers between own accounts are not income/expenses. Salary included in an opening balance must not be added again. For a goal purchase use Spend from goal and discard its pending copy. Unknown/ambiguous amounts or unsupported messages must be entered manually; no amount is guessed.

Existing records are not reclassified. No reset or database upgrade is required. Encrypted backups include the inbox and replay identifiers. Use this version or newer for backups containing pending amounts. Reset clears pending items and replay IDs too; importing an old queue after a reset adds those rows again.

Tests cover synthetic ADIB-shaped messages, debit/credit amount extraction, unchanged balances until classification, expense/income/transfer handling, replay protection, invalid file rows, undo, encrypted backups and atomic storage failures. Physical iPhone/Shortcuts tests remain outstanding.

Official references: [Apple Message triggers](https://support.apple.com/guide/shortcuts/communication-triggers-apdd711f9dff/ios) and [Apple file/share actions](https://support.apple.com/en-asia/guide/shortcuts/apdaf74d75a5/ios).
