# Ghars 1.17.0 — Simpler layout and SMS assistance

Overview starts with quick expense buttons and Add entry. Goal cards and detailed analysis are collapsed until requested. Recent activity remains visible; backup, tracking and recurring tools remain at the bottom.

The interface uses system fonts, simpler page titles, quieter surfaces and less blur. Settings offers Clean white (stored under the existing grey theme), Night, Frosted glass and Warm beige. Existing theme preferences and financial records are preserved. Frosted glass limits blur to navigation rather than applying it to every card. Reduced-motion and reduced-transparency preferences are respected.

## Bank SMS

Tap Bank SMS below quick entry, paste one completed AED purchase alert, and review the suggested amount. Explicitly choose the paying account, actual date and category before saving. Duplicate review and normal ledger safeguards still apply. Goal-funded purchases must use Spend from goal instead.

Parsing is local. Raw SMS text, merchant names, card digits and balances are not uploaded or stored in financial records. Only the reviewed amount, selected account, date and category are recorded. Never paste authentication messages. Known OTP/PIN/password wording and common transfer, refund, pending, failed and foreign-currency messages are rejected. Ambiguous amounts are not guessed.

This is conservative English purchase-message support, not verified coverage of every ADIB SMS format. Exact ADIB compatibility needs a redacted example and device testing. Unsupported alerts should be entered manually.

## Optional Shortcuts setup

Ghars does not read incoming messages and cannot silently save SMS purchases in the background. In iPhone Shortcuts, use a Message trigger restricted to the ADIB sender where selectable and purchase-specific wording. Start with confirmation enabled. Exclude authentication messages, transfers, refunds and uncompleted purchases.

An optional shortcut can copy a matching purchase alert to the clipboard and show a generic reminder. Open the existing installed Ghars icon, paste in Bank SMS and review. Do not put SMS content in URLs, emails, notifications or cloud automation services. Clipboard contents can become available to other Apple devices through Universal Clipboard; prefer a Local Only clipboard option where offered, or avoid this route if that sharing is unacceptable.

Shortcuts must be configured on the user's iPhone. No shortcut or bank integration has been installed by this release. Automation controls and locked-phone behaviour vary by iOS version. Safari and an installed web app can have separate records; use the existing installed app.

Official references:

- [Apple Message triggers](https://support.apple.com/guide/shortcuts/communication-triggers-apdd711f9dff/ios)
- [Apple automatic execution](https://support.apple.com/en-gb/guide/shortcuts/apd602971e63/ios)
- [ADIB SMS banking](https://www.adib.ae/en/personal/services/sms-banking)
- [Apple Universal Clipboard](https://support.apple.com/en-gb/102430)

## Verification

289 automated tests passed, including SMS rejection cases, review-before-save, duplicate protection and cached offline assets. Visual browser testing could not run because the available Chromium installation lacked its executable. Physical iPhone and real ADIB SMS testing remain outstanding. Verify a backup before updating; check the new layout in each theme, Arabic/larger text, and an anonymised purchase draft before relying on SMS assistance.
