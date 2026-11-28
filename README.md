# Pack Delve

A backpack auto-battler / dungeon crawler for phones (portrait, touch). Original game, built with plain HTML + JavaScript.

- Play in a browser: https://bbbobgaming.github.io/pack-delve/
- All numbers live in `game-data.js` (plain text). Thai text in `lang-th.js`.
- Art: free CC0 packs, see `CREDITS.md`. Design notes: `DESIGN.md`.
- Every push to `main` republishes the game; the Android app downloads changed files automatically.

Run locally: `powershell -File serve.ps1 -Port 8765`, then open http://localhost:8765

## Android app
`android/` is a small WebView app with the game built in. On launch it checks GitHub Pages and downloads changed
game files automatically. Build: `cd android && gradlew.bat assembleDebug` (needs Android Studio's JDK and SDK).
