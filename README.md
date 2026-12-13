# Caribou Cards

Offline card games. Capacitor Android app plus a PWA.

- `npm install` once
- `npm run android:add` first time only
- `npm run android:sync` builds everything and updates the Android project
- `npm run android:open` opens Android Studio

Put your square `icon.png` in `www/`. The build makes every icon size from it (without one, a stand-in caribou is used).
The PWA publishes to GitHub Pages from `.github/workflows/pages.yml` (repo Settings > Pages > Source: GitHub Actions).
