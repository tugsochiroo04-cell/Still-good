# Chrome Web Store listing: Still Good

Copy the text below into the Chrome Web Store developer dashboard.
Write plain text only. Remove the quote marks.

## App name

Still Good

## Short description (max 132 characters)

Type a food, or scan a photo, date or barcode, and get a plain answer. Works offline. No account.

## Full description

Still Good answers one question fast: can I still eat this? It checks 314 foods, from everyday foods to Mongolian traditional foods like buuz, khuushuur, tsuivan, borts, aaruul, byaslag, airag and suutei tsai, plus familiar traditional dishes from around the world.

Type a food name, like cooked rice, chicken, milk, or pizza. You get a straight answer in plain English:

- Eat it
- Eat it soon
- Throw it out

Each answer shows:

- How long it keeps in the fridge, freezer and at room temperature
- "Can I refreeze it?" and "How to tell if it is bad"
- A "How to reheat this" line on cooked foods (74°C / 165°F, stir, once only)
- A pet warning where it applies ("Keep away from dogs and cats")
- A high-risk note for pregnancy or weak immunity where it applies
- A favourite star, Save to My fridge, I cooked this today, Send as message, and Report a wrong answer

The camera is its own screen. Tap the camera next to the search box and the live viewfinder opens straight away, with a big shutter, a guide frame and a Switch camera button. Check the photo, make it brighter if you like, then tap Use this photo. There are three camera modes:

- Food: Still Good asks Google Gemini to name the food and shows the answer card. Two or three foods in one photo show as chips you can pick from.
- Scan a date: photograph the best before or expiry date. Still Good reads the food name and the date, then says "Still good for 5 more days", "Expires today" or "Expired 3 days ago", and links to the normal food card.
- Barcode: scan a barcode with your phone's built-in barcode reader (when your browser has one). Still Good looks the product up in Open Food Facts, a free open food database with no key and no sign up, then checks the name in its own list.

The camera and date scan are optional and need the internet plus your own free Google Gemini API key. You type the key in Settings, never in the camera. The key is saved only on your device, and the key and the small photo (about 640 px, under 120 KB) go only to Google Gemini. Barcode scans go to Open Food Facts with no key. Without a key, the camera shows a short line and an Open settings button, and still lets you take a photo or pick one. Typing never needs a key or the internet.

Settings is a separate screen behind the gear in the top corner. It holds your key, photo model, theme (Auto, Light, Dark), text size (Normal, Big), reminders, backup and restore, clear my data, and About.

More tools, all free:

- My fridge: save a food with the day you opened or cooked it. Each food gets its own countdown, like "Eat in 2 days", "Eat today" or "Throw out now". Freeze it moves an item to a freezer list. Turn on a reminder for 1 day before or on the day.
- Eat first: a small card on the home screen shows the next item to eat from My fridge.
- Favourites and recent scans: star any food card, and reopen your last 20 photo, date and barcode results.
- To buy: a simple shopping list with add, tick and clear.
- Backup and restore: one text code holds My fridge, the freezer list, favourites, recent scans and the shopping list. Paste it on a new phone to bring your data back.
- Food days: pick or search any food and see its fridge days, freezer days and room time in a short, plain line.
- Sealed container days: how long 19 food groups last in the fridge in a sealed container, with plain day numbers and a clear note on when sealing helps.
- Packed lunch: the 2-hour rule for a lunchbox, ice packs and safe foods to pack warm.
- Use by and best before: what the dates on food packs mean, and what to write on home-cooked food.
- 1.8.0 adds 24 more tools: What should I eat?, Leftover makeover, Freezer diary, Power cut mode, Fridge temperature log, Meal prep planner, Can I eat this?, Food waste counter, Thaw and refreeze checker, Lunchbox timer, Party and picnic planner, Baby food, Ferment and pickle guide, Mongolian dairy guide, Fridge stacking guide, Seasonal food calendar, Storage hacks, Taste and smell test, Daily food safety minute, Emergency card, Label maker, Food and travel, Fridge dashboard, Recipe ratio helper.
- Out of the fridge timer: says safe or throw out with the 2-hour rule above 4°C (40°F) and the 1-hour rule above 32°C (90°F).
- Reheat helper, thaw guide, fridge and freezer temperatures, and a small note that a cheap fridge thermometer is worth it.
- Pets and food, and High risk foods (pregnancy and weak immunity).
- Ate something bad help: calm general advice on fluids, rest and when to see a doctor. This is not medical advice.
- Food safety myths: 15 common myths answered in one line each, supported by USDA and FDA sources.
- Power cut helper: the 4-hour rule, a full freezer vs a half-full freezer, the 40°F / 4°C line, and what to throw out.
- Where to keep it: fridge, freezer and cupboard lists in one look.
- Voice search, daily food safety tip, and a 10-question quiz with a score.
- Auto, light or dark look, big text mode, and Share the app.
- Long-press shortcuts on the app icon: Camera, My fridge, Browse and Quiz.
- Works offline after the first visit, with an install hint when the app can be installed.

Still Good works offline after the first visit for typing, browsing, My fridge, favourites, recent scans, the shopping list, backup and restore, and every tool screen. The camera, date scan, barcode scan and voice need the internet, and say so clearly when offline. There is no account, no sign up, no ads, and no tracking by the app. Your saved foods, settings and optional key are saved only on your own device.

When in doubt, throw it out.

A small note: These are general tips, not medical advice. Your food, fridge, and local rules may differ. If you are pregnant, unwell, or feeding someone who is very young, elderly, or has a weak immune system, be stricter.

## Single purpose

Still Good checks one food at a time and tells you whether it is safe to eat, how long it keeps, and how long it can sit out.

## Category and language

- Suggested category: Tools (choose Health or Lifestyle if the dashboard offers it and you prefer that)
- Language: English (United States)
- Pricing: Free

## Permissions and justification

The package requests no permissions and no host permissions.

- No special permissions: the app does not ask for any browser permission and does not read or change data on other websites. The camera button opens the device camera through the browser's normal camera prompt on the page, and falls back to a normal photo picker if the camera is blocked or missing. The manifest asks for no camera permission. Barcode scanning uses the browser's built-in BarcodeDetector when it exists; there is no extra permission.
- Storage: the app saves your recent foods, My fridge list, freezer list, favourites, recent scans, shopping list, theme, text size and optional Google Gemini API key in local storage on your device. This never leaves the device. It can be cleared with "Clear my data" in Settings, by clearing the extension's site data, or by removing the app.
- Host permissions: none. The app makes requests to other servers only in these optional cases: (1) if you add your own Google Gemini API key and take a photo in Food or Scan a date, the page sends that key and the small photo (about 640 px, under 120 KB) directly to Google Gemini (generativelanguage.googleapis.com) to name the food or read the date; (2) in Barcode mode, the barcode number goes to Open Food Facts (world.openfoodfacts.org), a free open food database, with no key. Nothing else is sent. Voice search uses the browser's own speech input when the user taps the microphone.
- Remote code: none. All HTML, CSS, JavaScript, data, and icons are inside the uploaded zip.
- Background script: one small file, background.js. It only opens the app page when you click the toolbar icon.

If the dashboard shows a permissions justification box, write:

> No permissions are requested.

## Privacy note

Still Good collects no data for the developer. Nothing is sent to the developer or any other server.

- No accounts, no sign up, no analytics, no ads, no tracking.
- No cookies.
- Saved foods, freezer list, favourites, recent scans, shopping list, reminders, theme, text size and quiz state are stored only in your browser on your own device.
- The app works offline for typing, browsing, My fridge and every tool screen, so it makes no network calls for those after the first load.
- Optional camera and date scan: if you paste your own Google Gemini API key in Settings and take a photo, the key is saved only on your device, and the key plus the small photo are sent only to Google Gemini to name the food or read the date. You can remove the key at any time.
- Optional barcode scan: the barcode number is sent to Open Food Facts (world.openfoodfacts.org). No key and no personal data is sent.
- Optional voice search: the browser's own speech service handles the microphone when you tap the microphone button. The app does not record or store audio.

If the dashboard asks for a privacy policy link, you can leave it empty, or use the help page (it has the same privacy note):
https://tugsochiroo04-cell.github.io/Still-good/

In the data usage section, answer:

- Does this item collect or use user data? No. The optional camera key and the photo are sent only to Google Gemini when the user takes a photo, and a barcode number is sent to Open Food Facts. Saved data stays on the device.
- Does it use remote code? No.
- Does it sell or transfer user data? No.

## Store assets

| Asset | File | Size | Notes |
| --- | --- | --- | --- |
| Store icon (required) | `icon-128.png` | 128 x 128 PNG | Same icon is in the zip |
| Large icon | `icon-512.png` | 512 x 512 PNG | Optional, for promo use |
| Screenshot 1: home search, Settings gear and the To buy card | `screenshots/screenshot-1.jpg` | 640 x 400 JPEG | Upload in this order |
| Screenshot 2: cooked chicken card with star, reheat line, bad signs and report | `screenshots/screenshot-2.jpg` | 640 x 400 JPEG | Upload in this order |
| Screenshot 3: the separate Settings screen with key, model, theme and text size | `screenshots/screenshot-3.jpg` | 640 x 400 JPEG | Upload in this order |

Why these sizes: the Chrome Web Store accepts screenshots of 1280 x 800 or 640 x 400 pixels only. 720 x 1280 is not an accepted size. The store shows all screenshots at 640 x 400, so the upload files are 640 x 400 JPEGs to keep the text clear.

Extra images in the workspace (not for upload, same screens):

- `screenshots-1280/screenshot-1.png` to `screenshot-3.png`: 1280 x 800 PNG
- `screenshots-phone/screenshot-1.png` to `screenshot-3.png`: 720 x 1280 phone PNG

## Upload package

`chrome-store/still-good-chrome.zip` (127,106 bytes, about 124 KB, 15 files). Version 1.8.0 adds 24 new tool screens (What should I eat?, Leftover makeover, Freezer diary, Power cut mode, Fridge temperature log, Meal prep planner, Can I eat this?, Food waste counter, Thaw and refreeze checker, Lunchbox timer, Party and picnic planner, Baby food, Ferment and pickle guide, Mongolian dairy guide, Fridge stacking guide, Seasonal food calendar, Storage hacks, Taste and smell test, Daily food safety minute, Emergency card, Label maker, Food and travel, Fridge dashboard, Recipe ratio helper) on top of the 1.7.0 tools (Food days, Sealed container days, Packed lunch, Use by and best before) and keeps the 314 foods from 1.6.0 and the 1.5.0 features: camera separate from Settings and the tools: Settings screen, Scan a date, Barcode scan, Eat first, Freeze it, favourites and Recent scans, backup and restore, big text, out of the fridge timer, thaw guide, ate something bad help, pet check, high-risk foods, reheat helper, signs it is bad, app shortcuts, shopping list, food safety myths, report a wrong answer, fridge and freezer temperatures, share the app.

The zip holds the whole app, so it works fully offline:

- `index.html`, `style.css`
- `foods-all.js` (all 314 foods and 5 safety checks in one file)
- `app.js`, `sw.js`
- `manifest.webmanifest`, `manifest.json`, `background.js`
- `icon.svg` and `icon-16.png` to `icon-512.png`

Steps to upload are in `STEPS.md`.
