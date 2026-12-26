# Steps for the owner: publish Still Good on the Chrome Web Store

Do these steps in order. Steps 1 and 2 can only be done by you, because they need your Google account and your card.

Files you need are in this folder:

- `still-good-chrome.zip` (the upload package, 117618 bytes, about 115 KB, version 1.7.0)
- `icon-128.png` and `icon-512.png`
- `screenshots/screenshot-1.jpg`, `screenshot-2.jpg`, `screenshot-3.jpg`
- `LISTING.md` (all listing text to copy)

## 1. Sign in with a Google account

1. Open https://chrome.google.com/webstore/devconsole in Chrome.
2. Sign in with your Google account.

Needs from you: your Google email and password. Turn on 2-Step Verification if it is not on yet.

## 2. Pay the one-time registration fee

1. Click the sign up link on the dashboard.
2. Pay the one-time $5 USD fee with a card.
3. Verify your developer email.
4. If the dashboard asks, complete the identity and address check.

Needs from you: a card for the fee and, if asked, an ID document. Only you can do this. Nobody else can pay it for you. Do not share your password or card details with anyone.

## 3. Create a new item and upload the zip

1. In the dashboard, click Add new item.
2. Click Choose file, pick `still-good-chrome.zip`, then click Upload.
3. Wait for the item page to open.

Needs from you: the `still-good-chrome.zip` file from this folder.

Note: the Chrome Web Store only accepts extension packages, so the zip has a small `manifest.json` at its root plus `background.js`. Clicking the Still Good toolbar icon opens the same app page from inside the package. The app works offline from the package.

## 4. Fill in the Store listing tab

Copy the text from `LISTING.md`.

1. Name: Still Good
2. Short description: the 132 character line from `LISTING.md`
3. Full description: the full description text
4. Category: Tools (or Health / Lifestyle if offered)
5. Language: English
6. Upload `icon-128.png` as the store icon.
7. Upload `screenshots/screenshot-1.jpg`, then `screenshot-2.jpg`, then `screenshot-3.jpg`.
8. Optional: upload `icon-512.png` or a promo tile if the dashboard shows a slot for it.

Needs from you: only clicks and file picks. The files are in this folder.

## 5. Fill in the Privacy tab

1. Single purpose: paste the single purpose line from `LISTING.md`.
2. Permission justification: write "No permissions are requested." The camera button opens the device camera through the browser's normal camera prompt on the page, and falls back to a photo picker. The manifest asks for no camera permission. Barcode scanning uses the browser's built-in BarcodeDetector when it exists; there is no extra permission.
3. Data usage: pick the answers that say the item collects no user data and uses no remote code. If the form asks about the optional camera, note that the photo and the user's own Google Gemini key go only to Google Gemini when the user takes a photo or a date photo, a barcode number goes to Open Food Facts with no key, and the key and saved data stay only on the device.
4. Privacy policy URL: leave empty, or paste the Still Good site link.

Needs from you: the answers above. They are true for this package.

## 6. Set visibility and submit

1. Open the Distribution tab.
2. Visibility: Public (everyone), or Unlisted if you only want people with the link to find it.
3. Regions: all regions. Pricing: free.
4. Click Submit for review.

Needs from you: the Submit click. Review can take a few hours to a few days. Watch your email for the result.

## 7. Check the package in Chrome before or after review (optional)

1. Unzip `still-good-chrome.zip` to a folder.
2. Open `chrome://extensions` in Chrome.
3. Turn on Developer mode.
4. Click Load unpacked and pick the unzipped folder.
5. Click the Still Good icon in the toolbar. Search cooked chicken, then tap the gear to open Settings and check the key, model, theme, text size and backup sections. Open My fridge, Favourites, Recent scans, To buy, the quiz and All tools from the home screen.
6. Turn off the internet and reload the app tab. Search, My fridge, the tool screens and Settings should still work. The camera, date scan and barcode scan should say they need the internet.

Needs from you: a desktop Chrome browser and a few clicks.

## 8. When you want to update later

1. Change the site files (`index.html`, `style.css`, `app.js`, `sw.js`).
2. Raise `CACHE_VERSION` in `sw.js` (now `still-good-v13`) so phones pick up the new files.
3. Raise `version` in `manifest.json` (now `1.7.0`), for example from `1.7.0` to `1.8.0`.
4. Rebuild the zip from the site files with the same 15 file names listed in `LISTING.md`.
5. Upload the new zip on the item page in the dashboard and submit again.

Needs from you: the dashboard steps. The code changes can be done by the coding agent.
