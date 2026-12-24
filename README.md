# Currum (by schlerium)
Carrom-only app, package `com.schlerium.play.crm`, split from Veloux (Abstrum/temp401). Version `100.2.<run>`.

- Build: push, then download `currum-apk` in Actions. Add secrets KEYSTORE_BASE64, KEYSTORE_PASSWORD, KEY_ALIAS, KEY_PASSWORD.
- Web app: `app/src/main/assets/`. Global scripts, so tag order in index.html matters.
- Game: `games/carrom/` (`rules.js` rules and mode vote, `visuals/controls.js` input and vote button, `engine.js` physics).
- Pages, FAQ: `system/pages/pages.js`. Intro: `system/intro/intro.js` + `#intro` in index.html.
- Quartz and shared globals: `system/core/currum.js`. Quartz = 10 x wins (cloud `carromW`), so there is no new Firestore field. A shop will need a stored "spent" value and a rules update.
- Rooms: `system/multiplayer/`, topics `schlerium/currum/v1/`. Accounts: same Firebase as Veloux, `system/account/`.
