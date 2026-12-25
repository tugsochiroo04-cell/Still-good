# Chrome Web Store listing: Still Good

Copy the text below into the Chrome Web Store developer dashboard.
Write plain text only. Remove the quote marks.

## App name

Still Good

## Short description (max 132 characters)

Type a food and get a plain answer: eat it, eat it soon, or throw it out. Works offline.

## Full description

Still Good answers one question fast: can I still eat this?

Type a food name, like cooked rice, chicken, milk, or pizza. You get a straight answer in plain English:

- Eat it
- Eat it soon
- Throw it out

Each answer shows:

- How long it keeps in the fridge
- How long it can sit at room temperature
- One simple tip to keep it safe

You can also snap a photo: tap the camera next to the search box, take a photo of the food, and Still Good asks Google Gemini to name it, then shows the same answer card. This part is optional. It needs the internet and your own free Google Gemini API key, which you paste into Camera and settings. The key is saved only on your device, and the small photo and key go only to Google Gemini. Without a key, the camera shows a short hint and typing still works as before.

It covers 159 foods and 5 quick safety checks. Each food has its own fridge time, and a freezer time where it helps. You can also browse the full list, check foods you looked at recently, and share a link to any answer.

Still Good works offline after the first visit for typing and browsing. There is no account, no sign up, no ads, and no tracking by the app. Your recent foods and your optional camera key are saved only on your own device.

When in doubt, throw it out.

A small note: These are general tips, not medical advice. Your food, fridge, and local rules may differ. If you are pregnant, unwell, or feeding someone who is very young, elderly, or has a weak immune system, be stricter.

## Single purpose

Still Good checks one food at a time and tells you whether it is safe to eat, how long it keeps in the fridge, and how long it can sit out.

## Category and language

- Suggested category: Tools (choose Health or Lifestyle if the dashboard offers it and you prefer that)
- Language: English (United States)
- Pricing: Free

## Permissions and justification

The package requests no permissions and no host permissions.

- No special permissions: the app does not ask for any browser permission. It does not read or change data on other websites. The camera button uses a standard file picker, so no camera permission is requested.
- Storage: the app saves the last 5 foods you checked in local storage on your device. This is only for the Recently checked chips. It never leaves the device. It can be cleared by clearing the extension's site data or by removing the app. If you add your own Google Gemini API key in Camera and settings, that key is also saved in local storage on your device only.
- Host permissions: none. The app makes no requests to other servers, with one optional exception: if you add your own Google Gemini API key and take a photo, the page sends that key and the small photo (shrunk to about 512 px) directly to Google Gemini (generativelanguage.googleapis.com) to name the food. Nothing else is sent. Without a key, no camera request is made.
- Remote code: none. All HTML, CSS, JavaScript, data, and icons are inside the uploaded zip.
- Background script: one small file, background.js. It only opens the app page when you click the toolbar icon.

If the dashboard shows a permissions justification box, write:

> No permissions are requested.

## Privacy note

Still Good collects no data for the developer. Nothing is sent to the developer or any other server.

- No accounts, no sign up, no analytics, no ads, no tracking.
- No cookies.
- The last few foods you checked are stored only in your browser on your own device.
- The app works offline for typing and browsing, so it makes no network calls after the first load.
- Optional camera: if you paste your own Google Gemini API key in Camera and settings and take a photo, the key is saved only on your device, and the key plus the small photo are sent only to Google Gemini to name the food. You can clear the key at any time.

If the dashboard asks for a privacy policy link, you can leave it empty, or use the help page (it has the same privacy note):
https://tugsochiroo04-cell.github.io/Still-good/

In the data usage section, answer:

- Does this item collect or use user data? No. The optional camera key is stored only on the device and is sent only to Google Gemini when the user takes a photo.
- Does it use remote code? No.
- Does it sell or transfer user data? No.

## Store assets

| Asset | File | Size | Notes |
| --- | --- | --- | --- |
| Store icon (required) | `icon-128.png` | 128 x 128 PNG | Same icon is in the zip |
| Large icon | `icon-512.png` | 512 x 512 PNG | Optional, for promo use |
| Screenshot 1: home search | `screenshots/screenshot-1.jpg` | 640 x 400 JPEG | Upload in this order |
| Screenshot 2: Cooked chicken answer | `screenshots/screenshot-2.jpg` | 640 x 400 JPEG | Upload in this order |
| Screenshot 3: browse list | `screenshots/screenshot-3.jpg` | 640 x 400 JPEG | Upload in this order |

Why these sizes: the Chrome Web Store accepts screenshots of 1280 x 800 or 640 x 400 pixels only. 720 x 1280 is not an accepted size. The store shows all screenshots at 640 x 400, so the upload files are 640 x 400 JPEGs to keep the text clear.

Extra images in the workspace (not for upload, same screens):

- `screenshots-1280/screenshot-1.png` to `screenshot-3.png`: 1280 x 800 PNG
- `screenshots-phone/screenshot-1.png` to `screenshot-3.png`: 720 x 1280 phone PNG

## Upload package

`chrome-store/still-good-chrome.zip` (58,203 bytes, about 57 KB, 15 files). Version 1.3.0 adds the optional camera button and the camera key box.

The zip holds the whole app, so it works fully offline:

- `index.html`, `style.css`
- `foods-all.js` (all 159 foods and 5 safety checks in one file)
- `app.js` (search, camera button, settings box, photo shrink), `sw.js`
- `manifest.webmanifest`, `icon.svg`, `icon-16.png`, `icon-32.png`, `icon-48.png`, `icon-128.png`, `icon-192.png`, `icon-512.png`
- `manifest.json`, `background.js`

The camera needs the internet and the user's own free Google Gemini API key. The manifest has no new permissions, because the camera button uses a normal file picker.

Why the zip has `manifest.json` and `background.js`: the Chrome Web Store only accepts Chrome extension packages, and needs a `manifest.json` file in the root of the zip. A plain web manifest file (`manifest.webmanifest`) is not accepted by the store. The wrapper is small: `manifest.json` gives the name, icons, version, and a toolbar button. `background.js` opens the app page (`index.html`) in a new tab when you click the toolbar button. All app files still sit in the package, so the app works with no internet.

The live website and its installable web app are not changed by the wrapper. They still use `manifest.webmanifest` with PNG icons at https://tugsochiroo04-cell.github.io/Still-good/ .
