# Ghars 1.22.2 — Expense keyboard positioning

Mobile sheets now move their bottom edge above the software keyboard, rather than only shrinking their maximum height while staying anchored underneath it. Visual-viewport resize and scroll events share the existing animation-frame batching, including Safari viewport panning. Keyboard-open sheets omit the extra bottom safe-area padding. If the focused field moves out of view, only the sheet scrolls enough to reveal it.

Forms finish inserting the calculator and other content before focusing the requested input once with preventScroll. A mobile sheet that will open the keyboard does not also animate its position. Quick expense no longer focuses its amount field a second time. Desktop sheet entrance motion and calculator access remain available.

336 automated checks pass, including keyboard opening/closing, viewport offsets, focus visibility, single amount-field focus, no mobile entrance transform, calculator placement and unchanged saved records. These checks simulate browser APIs; physical iPhone visual confirmation is still required. Confirm the amount, payment account and Save expense control remain reachable when opening Quick expense, changing fields and dismissing/reopening the keyboard.

Update using Settings → Check for updates, apply the update, then reopen Ghars. Settings should report 1.22.2.
