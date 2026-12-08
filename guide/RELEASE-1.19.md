# Ghars 1.19.0 — Open layout, fonts and themes

Overview now uses open sections and thin dividers instead of boxed cards. Quick expense icons have no tile backgrounds. The page shows quick expenses; total money, available cash and set aside; weekly overview; charity; and the latest three transactions in that order. With a weekly limit, the weekly summary shows spending and the amount left.

Pending amounts and Bank SMS stay available under quick entry. Accounts and detailed analysis are below recent activity, collapsed until requested. Backup, recurring and tracking remain at the bottom. Full goals and investment management remain in their existing tabs. The recurring Overview quote and goal-card previews are removed from the daily screen to reduce scrolling; the initial welcome is unchanged.

## Appearance

In Settings, Your space now offers four font styles:

- Original Ghars: the earlier device-local text font and lighter heading styling.
- Humanist: softer device-local sans-serif fonts.
- Book: traditional serif reading fonts.
- Ledger: evenly spaced monospace lettering.

Fonts work without downloads or third-party services. Exact letterforms depend on the fonts available on the device, and Arabic uses supported device fallbacks. Language and larger-text controls remain independent.

Themes are Warm sand, Soft grey, Sage and Night. Previously saved theme keys remain compatible: beige means Warm sand, grey means Soft grey, glass now means matte Sage, and night remains Night. Existing preferences are kept rather than silently forcing a new theme.

Appearance preferences persist after reopening and are included in backups. Resetting money keeps the font, theme, language and text-size choices. Older backups without a font preference use Original Ghars.

## Data and verification

No financial migration, reset or reclassification is performed. SMS inbox, charity accounting, goal-funded payments, budgets and investment history retain their behaviour.

Automated tests cover font validation, theme switching, backup roundtrips, reset preference retention, Overview section order and unchanged financial records. Physical iPhone and visual browser tests remain outstanding because a functioning browser executable was not available in this environment. Before relying on the update, check each font/theme at standard and larger text sizes, Arabic layout, quick-entry save, pending items, and offline reopening on an actual iPhone.
