# Ghars 1.21.0 — Motion and less repeated work

Page changes and newly opened sheets use short opacity/transform entrance animations. Button presses use subtle scale feedback. Save, close and lock actions are not delayed for exit animations, and balances are never animated through fictional intermediate values.

Reduce Motion disables entrance and press movement. Browsers without the animation API continue to work without these effects. No persistent GPU layers are requested. Glossy cards do not add per-card background blur.

Repeated AED formatting reuses Intl.NumberFormat instances. Tapping the already visible tab avoids rebuilding an unchanged page; a different state or day still triggers rendering. Keyboard/viewport resize events are grouped per animation frame, and unchanged dimensions do not rewrite CSS properties.

These changes reduce specific overhead; they do not make the app native, eliminate every full-page render, or force 120 Hz. Actual refresh rate and smoothness depend on device, browser, power settings and workload. Physical iPhone frame-rate and visual testing remain outstanding.

Automated tests cover formatter reuse/output, reduced motion, navigation and sheet animation, same-tab DOM retention, changed-data refresh and resize batching. Existing money, themes, fonts and backups retain their behaviour.
