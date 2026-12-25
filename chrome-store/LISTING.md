# Chrome Web Store listing: Still Good

Copy the text below into the Chrome Web Store developer dashboard.
Write plain text only. Remove the quote marks.

## App name

Still Good

## Short description (max 132 characters)

Type a food or snap a photo and get a plain answer. Works offline. No account.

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
- A short "Can I refreeze it?" line where it applies

Snap a photo instead: tap the camera next to the search box. The camera opens on the page with a big shutter button, a guide frame and a Switch camera button. Check the photo, make it brighter if you like, then tap Use this photo. Still Good asks Google Gemini to name the food and shows the same answer card. If there are two or three foods in the photo, you pick the right one. This part is optional and needs the internet plus your own free Google Gemini API key, which you paste into Camera and settings. The key is saved only on your device, and the small photo (about 640 px, under 120 KB) and key go only to Google Gemini. Without a key, the camera shows a short hint and typing still works as before.

More tools, all free:

- My fridge: save a food with the day you opened or cooked it. Each food gets its own countdown, like "Eat in 2 days", "Eat today" or "Throw out now", sorted by what to eat first. Turn on a reminder for 1 day before or on the day. You can also remove items or clear the list. Saved foods stay on your device.
- "I cooked this today": a one-tap save on cooked foods.
- Voice search: a small microphone button when your browser supports speech input.
- Browse all 159 foods with category chips (dairy, eggs, meat, fish, cooked leftovers, fruit, vegetables, bread and grains, pantry, sauces) and an A to Z jump bar.
- Power cut helper: the 4-hour rule, a full freezer vs a half-full freezer, the 40°F / 4°C line, and what to throw out.
- Where to keep it: fridge, freezer and cupboard lists in one look.
- Send as message: share a short plain-text answer with the link.
- Daily food safety tip and a short food safety quiz with 10 questions and a score.
- Auto, light or dark look. Auto follows your phone.
- Works offline after the first visit, with an install hint when the app can be installed.

Still Good works offline after the first visit for typing, browsing, My fridge and the quiz. There is no account, no sign up, no ads, and no tracking by the app. Your recent foods, saved foods, settings and optional camera key are saved only on your own device.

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

- No special permissions: the app does not ask for any browser permission and does not read or change data on other websites. The camera button opens the device camera through the browser's normal camera prompt on the page, and falls back to a normal photo picker if the camera is blocked or missing. The manifest asks for no camera permission.
- Storage: the app saves your last 5 checked foods, your My fridge list (food, date, reminder choice), your theme choice and your optional Google Gemini API key in local storage on your device. This never leaves the device. It can be cleared with "Clear all" in My fridge, by clearing the extension's site data, or by removing the app.
- Host permissions: none. The app makes no requests to other servers, with one optional exception: if you add your own Google Gemini API key and take a photo, the page sends that key and the small photo (about 640 px, under 120 KB) directly to Google Gemini (generativelanguage.googleapis.com) to name the food. Nothing else is sent. Without a key, no camera request is made. Voice search uses the browser's own speech input when the user taps the microphone.
- Remote code: none. All HTML, CSS, JavaScript, data, and icons are inside the uploaded zip.
- Background script: one small file, background.js. It only opens the app page when you click the toolbar icon.

If the dashboard shows a permissions justification box, write:

> No permissions are requested.

## Privacy note

Still Good collects no data for the developer. Nothing is sent to the developer or any other server.

- No accounts, no sign up, no analytics, no ads, no tracking.
- No cookies.
- Recent foods, saved foods, reminders, theme and quiz state are stored only in your browser on your own device.
- The app works offline for typing, browsing, My fridge and the quiz, so it makes no network calls after the first load.
- Optional camera: if you paste your own Google Gemini API key in Camera and settings and take a photo, the key is saved only on your device, and the key plus the small photo are sent only to Google Gemini to name the food. You can clear the key at any time.
- Optional voice search: the browser's own speech service handles the microphone when you tap the microphone button. The app does not record or store audio.

If the dashboard asks for a privacy policy link, you can leave it empty, or use the help page (it has the same privacy note):
https://tugsochiroo04-cell.github.io/Still-good/

In the data usage section, answer:

- Does this item collect or use user data? No. The optional camera key and the photo are sent only to Google Gemini when the user takes a photo. The saved foods and settings stay on the device.
- Does it use remote code? No.
- Does it sell or transfer user data? No.

## Store assets

| Asset | File | Size | Notes |
| --- | --- | --- | --- |
| Store icon (required) | `icon-128.png` | 128 x 128 PNG | Same icon is in the zip |
| Large icon | `icon-512.png` | 512 x 512 PNG | Optional, for promo use |
| Screenshot 1: home search, tip and tools | `screenshots/screenshot-1.jpg` | 640 x 400 JPEG | Upload in this order |
| Screenshot 2: cooked chicken answer with new actions | `screenshots/screenshot-2.jpg` | 640 x 400 JPEG | Upload in this order |
| Screenshot 3: browse list with categories and A to Z | `screenshots/screenshot-3.jpg` | 640 x 400 JPEG | Upload in this order |

Why these sizes: the Chrome Web Store accepts screenshots of 1280 x 800 or 640 x 400 pixels only. 720 x 1280 is not an accepted size. The store shows all screenshots at 640 x 400, so the upload files are 640 x 400 JPEGs to keep the text clear.

Extra images in the workspace (not for upload, same screens):

- `screenshots-1280/screenshot-1.png` to `screenshot-3.png`: 1280 x 800 PNG
- `screenshots-phone/screenshot-1.png` to `screenshot-3.png`: 720 x 1280 phone PNG

## Upload package

`chrome-store/still-good-chrome.zip` (76,962 bytes, about 75 KB, 15 files). Version 1.4.0 adds the live camera scanner, My fridge, reminders, quiz, guide screens, browse filters, voice search, themes and the install hint.

The zip holds the whole app, so it works fully offline:

- `index.html`, `style.css`
- `foods-all.js` (all 159 foods and 5 safety checks in one file)
- `app.js` (search, camera scanner, Gemini call, My fridge, quiz, screens, theme, install), `sw.js` (cache `still-good-v10`)
- `manifest.webmanifest`, `icon.svg`, `icon-16.png`, `icon-32.png`, `icon-48.png`, `icon-128.png`, `icon-192.png`, `icon-512.png`
- `manifest.json`, `background.js`

The camera needs the internet and the user's own free Google Gemini API key. The manifest has no new permissions.

Why the zip has `manifest.json` and `background.js`: the Chrome Web Store only accepts Chrome extension packages, and needs a `manifest.json` file in the root of the zip. A plain web manifest file (`manifest.webmanifest`) is not accepted by the store. The wrapper is small: `manifest.json` gives the name, icons, version, and a toolbar button. `background.js` opens the app page (`index.html`) in a new tab when you click the toolbar button. All app files still sit in the package, so the app works with no internet.

The live website and its installable web app are not changed by the wrapper. They still use `manifest.webmanifest` with PNG icons at https://tugsochiroo04-cell.github.io/Still-good/ .
