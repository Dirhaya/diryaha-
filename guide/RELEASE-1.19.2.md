# Ghars 1.19.2 — Soft cards with room between

Overview uses 18px rounded cards for money, weekly overview, charity, recent activity, expandable details and bottom tools. Quick expenses use smaller 14px rounded tiles.

Major sections have 16px spacing; shortcuts and utility buttons have 10–12px gutters. Internal padding separates text from card edges. Layouts use intrinsic heights, zero-minimum grid columns and amount wrapping rather than fixed card heights or overlapping positioned cards.

Larger-text shortcuts become two columns on small screens. At the largest text size the money breakdown and bottom tools stack when needed. This deliberately uses extra vertical space instead of crowding content.

Glossy glass remains available, with individual soft cards instead of an extra enclosing dashboard panel. Warm sand, Soft grey, Sage, Night and all font choices remain available. No settings or financial data are reset.

Automated layout-rule and financial regression tests are included. Physical iPhone and visual browser testing remain outstanding; test larger text and long amounts on a real iPhone before assuming the layout fits every case.
