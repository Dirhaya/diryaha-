# Ghars 1.22.1 — Fade out in place

The opening now holds the logo and quote at their current screen coordinates throughout the final fade. Its exit changes only the overlay opacity. The entire launch layer is removed before entrance styles or the page scroll lock can be released, avoiding a visible reset toward the upper-left corner during handoff.

The opening still lasts 3.4 seconds. Skip, Escape, Reduce Motion, setup, offline loading and passkey locking retain their behaviour. Regression checks cover the frozen content bounds and layer removal before page-layout restoration. Visual confirmation on the affected iPhone remains pending.
