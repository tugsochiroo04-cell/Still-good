# Still Good — is it still good?

A free, light food-safety site. Type a food, or scan a photo, a date or a barcode. Get a plain answer: eat it, eat it soon, or throw it out.

Live site: https://tugsochiroo04-cell.github.io/Still-good/

No accounts, no ads, no tracking. No libraries, no frameworks, no paid services. The site files sit at the repo root and are plain HTML, CSS and JavaScript.

## Food data

- 314 foods plus 5 quick safety checks, in `foods-all.js`. Version 1.6.0 adds 155 new foods and keeps all 164 old entries as they were.
- `foods-all.js` is about 181 KB raw (about 36 KB gzipped). It is one plain JS file with no library, so the first load stays light.
- Each food has a fridge time, a freezer time where it helps, a room time and a tip.
- Times follow USDA FoodKeeper and FDA / FoodSafety.gov storage charts (fridge at 40°F / 4°C or below, freezer at 0°F / -18°C or below).

## Traditional foods and Mongolian foods (new in 1.6.0)

- The list now has **314 foods** in 11 browse categories. No new category was added.
- **Mongolian traditional foods:** buuz (steamed dumplings), khuushuur (fried meat pastries), tsuivan (fried noodles with meat), khuurga (meat and rice fry-up), khorkhog (meat and stone stew), sharsan mak (boiled mutton), bodog (meat and offal stew), guriltai shul (noodle soup), makh shul (meat soup), borts soup, bansh (dumplings in broth), suutei budaa (milk rice), boortsog (fried dough biscuits), ul boov (Mongolian biscuits), gambir (fried flatbread), borts (dried meat), aaruul (dried curd), eezgii (dried cheese curds), aarts (dried curd), byaslag (Mongolian soft cheese), urum (clotted cream), khailmag (milk toffee cream), tarag (fermented milk), airag (fermented mare’s milk), suutei tsai (milk tea) and tsagaan idee (dairy platter).
- **Nearby and world traditional foods:** momo, pierogi, pelmeni, khinkali, jiaozi, manti, samosa, empanada, tamales, biryani, pilaf, jollof rice, nasi goreng, jambalaya, congee, pho, miso soup, borscht, tom yum, minestrone, goulash, tagine, gumbo, butter chicken, tandoori chicken, beef rendang, chicken adobo, tteokbokki, bibimbap, kimbap, chana masala, shakshuka, pad thai, carbonara, spaghetti bolognese, fish and chips, shashlik, falafel, dolma, cabbage rolls, naan, pita, flatbread, baguette, focaccia, injera, dosa, idli, boortsog, baklava, halva, Turkish delight, mochi, dango, flan, churros, kefir, labneh, skyr, feta, halloumi, paneer, brie, blue cheese, kimchi, sauerkraut, kombucha and more.
- Every new food has a fridge line, a freezer line, a room-temperature line, a summary and a tip. Each one is searchable by plain names and common Latin-letter spellings (for example `khuushuur` and `huushuur`, `suutei tsai` and `mongolian milk tea`).
- **Note on home-made dishes:** many traditional dishes are home-made and have no official storage chart. For those, the fridge, freezer and room times follow the standard cooked-food rule used by USDA / FoodSafety.gov: 3–4 days in the fridge, 2–3 months in the freezer, and no more than 2 hours at room temperature. The same note is in the food data file.

## Camera and Settings are separate (new in 1.5.0)

- The **camera button** opens the live viewfinder straight away. The camera screen holds only camera things: Food / Scan a date / Barcode modes, viewfinder, guide frame, shutter, Switch camera, Pick a photo, Close and the review step (Use this photo, Retake, Make it brighter).
- With no key saved, the camera screen shows one short line and an **Open settings** button, and still lets you take or pick a photo. There is no key box, model box or theme in the camera.
- A **Settings** gear button sits in the top corner. It opens a real settings screen: Google Gemini key, photo model, theme (Auto / Light / Dark), text size (Normal / Big), reminders, backup and restore, clear my data, and About with the version.
- The key is typed only in Settings. It lives only in `localStorage` (`still-good:gemini-key`).

## Camera modes

- **Food**: Google Gemini returns short JSON `{ "foods": [ { "name": "...", "confidence": "high|medium|low" } ] }`. The card shows an "I see: ..." line, chips when there are 2 or 3 foods, and closest-food chips plus Type it instead / Use "name" when a name is not in the list.
- **Scan a date**: Gemini reads the food name and the best before / use by date as JSON `{ "food": "...", "date": "YYYY-MM-DD" }`. The app says "Still good for 5 more days", "Expires today" or "Expired 3 days ago", then shows the normal food card. A plain message appears when the date is not readable.
- **Barcode**: uses the browser's `BarcodeDetector` when it exists, then looks the code up in Open Food Facts (free, no key, no sign up) at `world.openfoodfacts.org/api/v2/product/<code>.json?fields=product_name,brands`. The product name runs through the normal food lookup. Clear messages when the browser cannot scan barcodes, when offline, when the barcode is not found, and when the lookup fails. The Gemini key is never sent to Open Food Facts.
- Photo encode: about 640 px on the long side, stepped JPEG quality until the file is at most about 118 KB.
- Models: `gemini-3.8-flash` first, then `gemini-3.5-flash-lite`, then `gemini-helium` on 404 or 503. The photo model can be changed in Settings.
- Safety: the shutter and spinner never stick; the stream stops on scan end, page hide and close.

## What the site does

- Search with typo hints, close-food chips, recent foods, Pick one, share links, and Browse all 314 foods.
- Browse all: 11 category filter chips, an A to Z jump bar, and the 5 safety checks.
- Card extras on every food card: a favourite star, "Can I refreeze it?", "How to tell if it is bad", a pet warning where it applies ("Keep away from dogs and cats"), a high-risk note for pregnancy or weak immunity, a reheat line on cooked foods, Save to My fridge, I cooked this today, Send as message, and Report a wrong answer.
- My fridge: save a food with the day you opened or cooked it. Each item shows its own fridge time, a countdown (Eat in N days / Eat today / Throw out now), a Freeze it button, remove, and Clear all. Saved on the phone only.
- Freezer list: foods moved with Freeze it, with their freezer time, and Use it / remove.
- Eat first card: a small home card that shows the next item to eat from My fridge. It hides when My fridge is empty.
- Reminders: after saving, pick "1 day before", "On the day" or "No reminder". Uses the phone's notifications when allowed (only while the page is open), and always shows a Today list in My fridge.
- Favourites and Recent scans: the star saves foods; Recent scans keeps the last 20 photo, date and barcode results so you can reopen them.
- Shopping list (To buy): add, tick and clear items, saved on the phone, with a small home card.
- Backup and restore: one `SG1-...` text code holds My fridge, the freezer list, favourites, recent scans and the shopping list. Paste it back on a new phone or after clearing data.
- Text size: Normal or Big, saved on the phone (`still-good:text-size`).
- Out of the fridge timer: enter the temperature and hours; says safe or throw out with the 2-hour rule above 4°C (40°F) and the 1-hour rule above 32°C (90°F).
- **Food days (new in 1.7.0):** pick or search any of the 314 foods and see its fridge days, freezer days and room time as short pills, like "3–4 days", "2–3 months", "2 hours max". A row of everyday foods shows first, and there is a note that these are typical times.
- **Sealed container (new in 1.7.0):** how long 19 food groups last in the fridge in a sealed container, and in the freezer in a sealed bag or box. Each row gives plain day numbers and says clearly when sealing helps. Short answer: sealing rarely adds days; it keeps food fresher and keeps smells and drips in. Home-made dishes follow the USDA cooked-food rule.
- **Packed lunch (new in 1.7.0):** the 2-hour rule for a lunchbox, what an ice pack gives you (about 4–5 hours), and which foods are safe to pack warm.
- **Use by and best before (new in 1.7.0):** what use-by, best-before, sell-by and freeze-by dates mean, and what to write on your own boxes.
- The four new tools sit under **All tools** in a new "Days in the fridge" group. The home screen is unchanged.

## New tools in 1.8.2

- **What should I eat?** lists saved fridge items sorted by what to eat first and suggests one.
- **Leftover makeover**: type what you have, get simple safe ideas, plus a reheat line.
- **Freezer diary**: what you froze and the date to eat it by.
- **Power cut mode**: a timer that shows which foods are still safe at each hour.
- **Fridge temperature log**: save today's fridge and freezer reading and warn if above safe.
- **Meal prep planner**: a week of safe meals with fridge days.
- **Can I eat this?** wizard: a few taps about smell, look, time out and storage, then a clear safe or throw answer.
- **Food waste counter**: how many items you saved from the bin and a money estimate, on the phone only.
- **Thaw and refreeze checker**: pick the food and how it was thawed, get a plain answer.
- **Lunchbox timer**: set a time, see when food stops being safe.
- **Party and picnic planner**: how long food can sit out, ice packs, a countdown.
- **Baby food**: how long baby food and puree keeps, heating and bottle safety.
- **Ferment and pickle guide**: home-made pickles, kefir, yogurt and airag.
- **Mongolian dairy guide**: aaruul, eezgii, byaslag, tarag, airag, urum, suutei tsai and more.
- **Fridge stacking guide**: where each food should sit and what should not be next to what.
- **Seasonal food calendar**: what is in season this month and what keeps well.
- **Storage hacks**: short list of simple tricks that work.
- **Taste and smell test**: why you cannot taste to check if food is bad.
- **Daily food safety minute**: one tip a day with a next button.
- **Emergency card**: what to do if the fridge is off for hours, with a share button.
- **Label maker**: type a food and date, get a short label to write on the box.
- **Food and travel**: how long food keeps in a car, camping or on a hot day.
- **Fridge dashboard**: what is in my fridge right now, sorted soonest first.
- **Recipe ratio helper**: simple safe leftovers and portions.
- **Food waste counter**, **fridge dashboard** and the other new tools sit under **All tools** in clear groups. The home screen is unchanged.
- Reheat helper: 74°C (165°F) all the way through, stir halfway, reheat once only. A short line sits on every cooked food card.
- Thaw guide: fridge, cold water, microwave, and never on the counter, with rough times.
- Ate something bad help: calm general advice (fluids, rest, when to see a doctor, and sooner for babies, older people and pregnant people) with a "not medical advice" line. Based on FDA / FoodSafety.gov and WHO general advice, cited in a code comment.
- Pets screen and High risk foods screen: lists of the foods in our data with pet dangers (chocolate, grapes and raisins, onion and garlic, xylitol, cooked bones, alcohol, caffeine, raw yeast dough) and high-risk notes (deli meat, soft cheese, raw sprouts, raw fish, unpasteurised milk, runny eggs).
- Food safety myths: 15 common myths, one line each, with sources.
- Fridge and freezer temperature screen: 4°C / 40°F and -18°C / 0°F, with a note that a cheap fridge thermometer is worth it.
- Share the app: in Settings > About (share sheet, or copy the link).
- Report a wrong answer: opens the mail app with a filled subject and body (food name, what the app said, page link), or copies the text if no mail app opens.
- Power cut helper: 4-hour rule for a closed fridge, full freezer ~48 hours vs half-full ~24 hours, the 40°F / 4°C line, and throw-out / safe-to-keep lists.
- Where to keep it: one page with fridge, freezer and cupboard lists.
- Food safety quiz: 10 questions with a short "why" after each answer and a score with Try again.
- Daily tip: one short tip under the search box, picked by the date. No new requests.
- Voice search: microphone button next to the search box when the browser has the Web Speech API. Hidden when not supported.
- Theme: Auto, Light or Dark, saved on the phone (`still-good:theme`).
- Install and offline: install hint banner and header button, an offline badge, and a note that saved foods and the key stay on the phone. Slash `/` focuses the search box at any time.
- App shortcuts: the PWA manifest offers Camera, My fridge, Browse and Quiz on a long press of the app icon (`?open=camera`, `?open=fridge`, `?browse=1`, `?open=quiz`).
- Offline: service worker `still-good-v16` caches the page, CSS, JS, data and icons. Typing, browse, every tool screen, My fridge, favourites, history, shopping list, backup and restore work offline. The camera, date scan, barcode scan and voice need the internet, and say so clearly.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup, header gear, home cards, dialogs, scanner overlay with modes |
| `style.css` | All styles, light and dark (`html[data-theme="dark"]`), big text (`html[data-text="big"]`) |
| `app.js` | Search, camera modes, Gemini and Open Food Facts calls, fridge, freezer, favourites, history, shop, backup, quiz, all screens, theme, text size, install |
| `foods-all.js` | Food data (314 foods + 5 checks): 164 older entries as they were, plus 155 new foods from 1.6.0 |
| `sw.js` | Service worker, cache `still-good-v13` |
| `manifest.webmanifest` | Web app manifest with 4 shortcuts |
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
- `still-good:freezer` — freezer list
- `still-good:favourites` — starred food ids
- `still-good:recent-scans` — last 20 photo, date and barcode results
- `still-good:shopping` — To buy list
- `still-good:theme` — `auto`, `light` or `dark`
- `still-good:text-size` — `normal` or `big`
- `still-good:install-dismissed` — install banner dismissed
- `still-good:waste` — food waste counter (saved and thrown counts)
- `still-good:fridge-temp` — saved fridge and freezer temperature readings

## Privacy

Everything stays on the device except three optional requests:

1. If a Gemini key is saved and the user takes a photo in Food or Scan a date, the key and the small JPEG go only to Google Gemini (`generativelanguage.googleapis.com`) to name the food or read the date.
2. In Barcode mode, the barcode number goes to Open Food Facts (`world.openfoodfacts.org`). No key and no personal data is sent.
3. Voice search uses the browser's own speech service when the microphone button is tapped.

Nothing else is sent. Use "Clear my data" in Settings to erase saved data; "Remove key" erases the key.

## Release steps

1. Edit the site files at the repo root.
2. Bump `CACHE_VERSION` in `sw.js` (now `still-good-v16`) so phones pick up new files.
3. Bump `version` in `manifest.json` (now `1.8.2`) for the Chrome Web Store.
4. Rebuild the zips from `still-good/`:
   - Chrome zip (15 files): `index.html`, `style.css`, `app.js`, `sw.js`, `foods-all.js`, `manifest.webmanifest`, `manifest.json`, `background.js`, `icon.svg`, `icon-16.png`, `icon-32.png`, `icon-48.png`, `icon-128.png`, `icon-192.png`, `icon-512.png`
   - Netlify zip (13 files): the same list without `manifest.json` and `background.js`
5. Update the sizes in `chrome-store/LISTING.md` and `chrome-store/STEPS.md` if the zips changed.
6. Push to `main`. GitHub Pages publishes from the repo root.
