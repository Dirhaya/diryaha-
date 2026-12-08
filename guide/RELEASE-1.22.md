# Ghars 1.22.0 — Opening animation

Each full app launch opens with a warm ivory screen, the approved sapling mark, غرس, and Sheikh Zayed's words. The stem draws in, the leaves and joined Arabic name appear gently, and the quote fades in underneath. The complete sequence takes 3.4 seconds, including a 350 ms fade into the actual app. Skip intro and Escape finish immediately. Returning to an already open app does not replay it.

The published excerpt is:

> ما غرسناه بالأمس بدأ اليوم يؤتي ثماره

Source: [Emirates News Agency (WAM), “دراسة بعنوان / زايد الانسان”, 2 November 2005](https://www.wam.ae/ar/article/hsyqwssq-%D8%AF%D8%B1%D8%A7%D8%B3%D8%A9-%D8%A8%D8%B9%D9%86%D9%88%D8%A7%D9%86-%D8%B2%D8%A7%D9%8A%D8%AF-%D8%A7%D9%84%D8%A7%D9%86%D8%B3%D8%A7%D9%86). This is an exact excerpt from a longer statement on women's progress in the UAE, rather than the complete statement or a new finance quotation.

Reduce Motion displays the same composition without movement or the exit fade. Both Arabic fonts are bundled locally, with the font license in `public/fonts/NOTO-LICENSE.txt`. The complete launch assets are in the atomic offline cache. The overlay never reads or writes device records. On unlocked launches, storage initialization overlaps the animation; setup and pending-amount dialogs wait until it ends. On locked launches, financial storage is not read until verified unlock. Lock events and startup storage failures dismiss the opener immediately.

The previous one-time Begin screen is bypassed when the new opener is available, avoiding a repeated quote. Existing setup, names and money records are preserved. The old welcome remains a fallback if the opening script is unavailable. The preview builder now embeds all current styles, scripts and launch fonts so its output remains self-contained and non-persistent.

Validation: 330 automated checks pass, including timing, skip, Escape, reduced motion, interrupted opening, setup order, pending inbox, locked startup, unchanged saved records and offline cache resolution. JavaScript syntax and standalone-preview asset checks pass. Browser visual inspection and physical iPhone testing remain outstanding.

After GitHub Pages deploys, use Settings → Check for updates, apply the ready update when prompted, then fully close and reopen the app. Settings should report version 1.22.0. Updating the app does not require clearing device data or reinstalling it.
