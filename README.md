# Caribou Cards

Offline card games. Capacitor Android app plus a PWA.

- `npm install` once
- `npm run android:add` first time only
- `npm run android:sync` builds everything and updates the Android project
- `npm run android:open` opens Android Studio

Put your square `icon.png` in `www/`. The build makes every icon size from it (without one, a stand-in caribou is used).
The PWA is served by GitHub Pages straight from main (Settings > Pages > Deploy from a branch > main, root). The root index.html redirects to www/index.html. Run `npm run build` (or `npm run android:sync`) before committing so www/css/app.css and www/icons/ are up to date.
