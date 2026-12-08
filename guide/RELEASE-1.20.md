# Ghars 1.20.0 — Card balance on Home

The money summary includes a compact row showing the selected linked debit card's name and bank-account balance. Tap it to choose which card stays on Home. This preference is independent of the default payment account.

Until a card is chosen, Ghars uses the default-payment card if available, otherwise the first active linked card. Closed accounts' cards are excluded. With no linked cards, a small Link card action is shown instead.

This is the existing recorded bank balance, not a separate pot of money or a live bank connection. It is counted once in total money. When that bank holds goal reservations, the row also shows the amount available after goals. The main amount is still the recorded bank balance. Separate prepaid balances remain under Accounts.

The row respects Hide balances, font and theme preferences. The chosen card is retained in backups and after resetting money. Deleting an unused selected card/account clears the preference; undo restores it.

Automated tests cover privacy, selection, unchanged totals/default payment, reopening, validation, deletion/undo and encrypted backups. Physical iPhone visual testing remains outstanding.
