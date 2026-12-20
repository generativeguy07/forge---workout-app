# FORGE — Personal Workout Tracker

A single-device, offline-first Progressive Web App built around the supplied **Strength and Muscle Plan — December 2026**.

## Run it locally
PWA install and service-worker offline caching require HTTPS or localhost. The easiest route:
1. Extract the ZIP.
2. On a computer with Python installed, open a terminal in this folder.
3. Run `python -m http.server 8000`.
4. Open `http://localhost:8000` in a browser.

To use on Android, host the folder on a private HTTPS origin you control, open it in Chrome, then choose **Install app** / **Add to Home screen**. For a strictly device-only setup, do not enable cloud sync or share the browser profile. A local-network server can also be used for testing, but installability may vary.

## Database and privacy
- Workout records are stored in the browser's **IndexedDB** database (`forge-training-db`).
- No account, analytics, external API, or cloud database is used.
- Service worker caches the app shell for offline use after the first successful load.
- Data belongs to the browser profile on this device. Clearing browser site data or uninstalling/resetting the browser may remove it.
- Use Settings → Export your data regularly to keep a backup.

## Included
- Today's scheduled workout and weekly overview
- Set-by-set rep / seconds entry and completion tracking
- Session history, streak, weekly count and activity summary
- Plan view, export/import JSON backup, clear local data
- Responsive dark UI and installable PWA shell

## Important
This is a local-first prototype, not a native Android APK. It runs as a web app and can be installed to the Android home screen. The plan content is transcribed from the uploaded PDF. The schedule begins with the standard Monday–Saturday split and Sunday rest; the app uses the device's current calendar date to choose the daily session.
