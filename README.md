# Still Good — is it still good?

A free, light food-safety site. Type a food or scan a photo. Get a plain answer: eat it, eat it soon, or throw it out.

Live site: https://tugsochiroo04-cell.github.io/Still-good/

No accounts, no ads, no tracking. No libraries, no frameworks, no paid services. The site files sit at the repo root and are plain HTML, CSS and JavaScript.

## Food data

- 159 foods plus 5 quick safety checks, in `foods-all.js`.
- Each food has a fridge time, a freezer time where it helps, a room time and a tip.
- Times follow USDA FoodKeeper and FDA / FoodSafety.gov storage charts (fridge at 40°F / 4°C or below, freezer at 0°F / -18°C or below).

## What the site does

- Search with typo hints, close-food chips, recent foods, Pick one, share links, and Browse all 159 foods.
- Browse all: category filter chips, an A to Z jump bar, and the 5 safety checks.
- Camera scanner: live in-page camera view (rear camera by default), a big shutter button, Switch camera when the phone has a front camera, a guide frame and "Center the food, fill the frame". If the live camera is blocked or missing, the same button falls back to a photo picker.
- Review step: small preview with Use this photo, Retake, and Make it brighter (canvas filter).
- Photo size: about 640 px on the long side, stepped JPEG quality until the file is under about 120 KB.
- Photo answer: Google Gemini returns short JSON `{ "foods": [ { "name": "...", "confidence": "high|medium|low" } ] }`. The card shows an "I see: ..." line, chips when there are 2 or 3 foods, and the usual closest-food chips plus Type it instead / Use "name" when a name is not in the list.
- Photo models: `gemini-3.8-flash` first, then `gemini-3.5-flash-lite`, then `gemini-helium` on 404 or 503. The model box in settings can change the first one.
- Camera key: saved only on the phone in localStorage (`still-good:gemini-key`). It is sent only to Google Gemini (`x-goog-api-key` header). Never commit a key.
- My fridge: save a food with the day you opened or cooked it. Each item shows its own fridge time, a plain countdown (Eat in N days / Eat today / Throw out now), sorting by what to eat first, remove, and Clear all. Saved on the phone only (`still-good:fridge`).
- Reminders: after saving, pick "1 day before", "On the day" or "No reminder". Uses the phone's notifications when allowed (only while the page is open), and always shows a Today list in My fridge. No server.
- "I cooked this today": one-tap save on cooked foods. "Save to My fridge" opens a small date picker, default today.
- Can I refreeze it? A short line on each answer card where it applies.
- Send as message: copies or shares a short plain-text answer with the link (phone share sheet when present).
- Voice search: microphone button next to the search box when the browser has the Web Speech API. Hidden when not supported. Typing never depends on it.
- Power cut helper: 4-hour rule for a closed fridge, full freezer ~48 hours vs half-full ~24 hours, the 40°F / 4°C line, and throw-out / safe-to-keep lists.
- Where to keep it: one page with fridge, freezer and cupboard lists.
- Food safety quiz: 10 questions with a short "why" after each answer and a score with Try again.
- Daily tip: one short tip under the search box, picked by the date. No new requests.
- Theme: follows the phone's dark setting by default (Auto), or pick Light or Dark in Camera and settings (`still-good:theme`).
- Install and offline: install hint banner and header button when the browser allows install (hidden when installed or dismissed), an offline badge when there is no internet, and a note that saved foods and the camera key stay on the phone.
- Offline: service worker `still-good-v10` caches the page, CSS, JS, data and icons. Typing, browse, My fridge and the tool screens work offline. The camera needs the internet.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup, dialogs, scanner overlay, settings |
| `style.css` | All styles, light and dark (`html[data-theme="dark"]`) |
| `app.js` | Search, camera scanner, Gemini call, My fridge, quiz, screens, theme, install |
| `foods-all.js` | Food data (159 foods + 5 checks) |
| `sw.js` | Service worker, cache `still-good-v10` |
| `manifest.webmanifest` | Web app manifest for install |
| `manifest.json`, `background.js` | Chrome Web Store wrapper (no new permissions) |
| `icon*.png`, `icon.svg` | Icons |
| `netlify.toml` | Netlify static settings (`publish = "."`) |
| `still-good-netlify.zip` | Netlify Drop zip (13 site files at the zip root) |
| `chrome-store/` | Store kit: `LISTING.md`, `STEPS.md`, zip, icons, screenshots |

## Storage keys (phone only)

- `still-good:recent-foods` — last 5 checked foods
- `still-good:gemini-key` — optional Google Gemini key
- `still-good:gemini-model` — optional first photo model
- `still-good:fridge` — saved foods, dates and reminders
- `still-good:theme` — `auto`, `light` or `dark`
- `still-good:install-dismissed` — install banner dismissed

## Privacy

Everything stays on the device except one optional request: if a camera key is saved and the user takes a photo, the key and the small JPEG go only to Google Gemini (`generativelanguage.googleapis.com`) to name the food. Nothing else is sent. Use "Clear all" in My fridge to erase saved foods.

## Release steps

1. Edit the site files at the repo root.
2. Bump `CACHE_VERSION` in `sw.js` (now `still-good-v10`) so phones pick up new files.
3. Bump `version` in `manifest.json` (now `1.4.0`) for the Chrome Web Store.
4. Rebuild the zips from the site files:
   - Chrome zip (15 files): `index.html`, `style.css`, `app.js`, `sw.js`, `foods-all.js`, `manifest.webmanifest`, `manifest.json`, `background.js`, `icon.svg`, `icon-16.png`, `icon-32.png`, `icon-48.png`, `icon-128.png`, `icon-192.png`, `icon-512.png`
   - Netlify zip (13 files): the same list without `manifest.json` and `background.js`
5. Update the sizes in `chrome-store/LISTING.md` and `chrome-store/STEPS.md` if the zips changed.
6. Push to `main`. GitHub Pages publishes from the repo root.
