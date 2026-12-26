/* ============================================================
Still Good — app code
Search, photo scanner, My fridge, quiz, guide screens and more.
============================================================ */
(function () {
"use strict";
const STATUS = {
eat: { label: "Eat it", icon: "check", hint: "Fine to eat now, if it has been stored right." },
soon: { label: "Eat it soon", icon: "clock", hint: "Still safe now, but not for long." },
toss: { label: "Throw it out", icon: "trash", hint: "Not worth the risk. When in doubt, throw it out." }
};
const STOP_WORDS = new Set([
"a", "an", "the", "is", "it", "its", "still", "good", "to", "eat", "can", "i", "my",
"this", "that", "some", "of", "safe", "ok", "okay", "if", "am", "are", "was", "were",
"do", "does", "should", "what", "about", "for", "with", "and", "or", "in", "on", "at",
"please", "any", "more", "edible"
]);
const ICONS = {
check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.3 4.3L19 7"/></svg>',
clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14M9 7V4.8h6V7M7 7l.8 12h8.4L17 7M10 11v5M14 11v5"/></svg>',
spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',
fridge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="3" width="13" height="18" rx="2.2"/><path d="M5.5 10h13M9 6.2v2M9 13v3"/></svg>',
freezer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2v17.6M4.4 7.6l15.2 8.8M19.6 7.6 4.4 16.4M12 6.6 9.9 4.8M12 6.6l2.1-1.8M12 17.4l-2.1 1.8M12 17.4l2.1 1.8"/></svg>',
room: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M18.5 5.5l-1.4 1.4M6.9 17.1 5.5 18.5"/></svg>',
bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.2 18h5.6M10 21h4M12 3a6.2 6.2 0 0 0-3.5 11.3c.7.5 1.1 1.2 1.1 2V17h4.8v-.7c0-.8.4-1.5 1.1-2A6.2 6.2 0 0 0 12 3z"/></svg>',
doubt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.6 2.6 0 1 1 4 2.2c-.9.6-1.6 1.1-1.6 2.2"/><circle cx="12" cy="17.1" r=".9" fill="currentColor" stroke="none"/></svg>',
search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.6 4.6"/></svg>',
book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h6.5a2 2 0 0 1 2 2V19a2 2 0 0 0-2-2H4zM20 5.5h-6.5a2 2 0 0 0-2 2V19a2 2 0 0 1 2-2H20z"/></svg>',
dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="9" r="1.1" fill="currentColor" stroke="none"/><circle cx="9" cy="15" r="1.1" fill="currentColor" stroke="none"/></svg>',
share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.8M8 7.5l4-4 4 4M5.5 12.5v5.2a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-5.2"/></svg>',
download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 10.5l4.5 4.5 4.5-4.5M5 19.5h14"/></svg>',
eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',
send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v10.5H9.5L4 20z"/><path d="M8 10h8M8 12.8h5"/></svg>',
cook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5h16v4.8a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M2.5 10.5h19M8 6.6c0-1 .8-1.3.8-2.3M11.7 6.6c0-1 .8-1.3.8-2.3M15.4 6.6c0-1 .8-1.3.8-2.3"/></svg>',
x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/></svg>',
star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.4 2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8L6.6 20l1-6L3.3 9.8l6-.9z"/></svg>',
calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.8h17M8 3v3.5M16 3v3.5"/></svg>',
flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 21V4M5.5 4.5h12l-2.2 4 2.2 4h-12"/></svg>',
cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.2l2.1 10.5h10.2L19.5 7H6.2M8.8 19.5h.1M16.2 19.5h.1"/></svg>'
};
const RECENT_KEY = "still-good:recent-foods";
const KEY_STORAGE = "still-good:gemini-key";
const MODEL_STORAGE = "still-good:gemini-model";
const FRIDGE_KEY = "still-good:fridge";
const THEME_KEY = "still-good:theme";
const INSTALL_KEY = "still-good:install-dismissed";
const FAV_KEY = "still-good:favourites";
const SCANS_KEY = "still-good:recent-scans";
const FREEZER_KEY = "still-good:freezer";
const SHOP_KEY = "still-good:shopping";
const TEXT_KEY = "still-good:text-size";
const WASTE_KEY = "still-good:waste";
const FRIDGTEMP_KEY = "still-good:fridge-temp";
const POWER_TIMER_KEY = "still-good:power-timer";
const LUNCH_TIMER_KEY = "still-good:lunch-timer";
const APP_VERSION = "1.8.2";
const APP_URL = "https://tugsochiroo04-cell.github.io/Still-good/";
const REPORT_EMAIL = "tugsochiroo04@gmail.com";
const BACKUP_PREFIX = "SG1-";
const DATE_PROMPT = "You read a best before, use by or expiry date and the food name from a package photo for a food-safety app. Reply with JSON only. No sentences. No markdown. Use this shape: {\"food\":\"milk\",\"date\":\"2027-01-05\"}. Rules: food is the product or food name in 1 to 4 common English words. date is the printed best before, use by or expiry date, written as YYYY-MM-DD. If you can read only a month and year, use the last day of that month. If several dates are printed, pick the best before, use by or expiry date, not the packing date. If there is no readable date, reply {\"food\":\"\",\"date\":\"\"}.";
const DEFAULT_MODEL = "gemini-3.8-flash";
const FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-helium"];
const PHOTO_MAX = 640;
const PHOTO_MAX_BYTES = 118000;
const PHOTO_PROMPT = "You name food in a photo for a food-safety app. Reply with JSON only. No sentences. No markdown. Use this shape: {\"foods\":[{\"name\":\"cooked rice\",\"confidence\":\"high\"}]}. Rules: list the foods you can see, best guess first, up to 3. Name the exact food in 1 to 4 common English words. If you can see it, say raw, cooked, or opened (for example \"raw chicken\" or \"opened milk\"). If a food looks moldy or spoiled, say so in the name. Read a brand or label only to name the food. confidence is high, medium, or low. If there is no food in the photo, reply {\"foods\":[]}.";
const DAILY_TIPS = [
"Put cooked food in the fridge within 2 hours. On a hot day above 90°F (32°C), make it 1 hour.",
"Cooked rice keeps 4–6 days in the fridge. Cool it fast and keep it covered.",
"Your fridge should be 40°F (4°C) or below. A cheap fridge thermometer takes the guesswork out.",
"Thaw frozen food in the fridge, not on the counter.",
"Split big pots of soup or stew into shallow containers so they cool fast.",
"Reheat leftovers until steaming hot all the way through. Only reheat once.",
"A full freezer stays cold longer in a power cut: about 48 hours. A half-full one: about 24.",
"Leftovers keep 3–4 days in the fridge. Write the date on the lid.",
"Raw meat goes on the bottom shelf, so its juices cannot drip on other food.",
"You can refreeze meat that thawed in the fridge, as long as it still feels cold.",
"Smell is not a safety test. When in doubt, throw it out.",
"Cut fruit and vegetables keep 3–4 days in the fridge. Keep them covered.",
"Keep raw and cooked food apart. Use a clean board for each.",
"Cool food fast, then put it in the fridge. Do not leave it on the stove overnight."
];
const els = {
input: document.getElementById("food-search"),
form: document.getElementById("search-form"),
clear: document.getElementById("clear-btn"),
note: document.getElementById("search-note"),
hero: document.getElementById("hero"),
result: document.getElementById("result"),
popular: document.getElementById("popular"),
favPopular: document.getElementById("fav-popular"),
firstHint: document.getElementById("first-hint"),
browseDialog: document.getElementById("browse-dialog"),
browseBody: document.getElementById("browse-body"),
cameraBtn: document.getElementById("camera-btn"),
cameraInput: document.getElementById("camera-input"),
cameraNote: document.getElementById("camera-note"),
voiceBtn: document.getElementById("voice-btn"),
dailyTipText: document.getElementById("daily-tip-text"),
settingsBox: document.getElementById("settings-box"),
keyInput: document.getElementById("key-input"),
keySave: document.getElementById("key-save"),
keyClear: document.getElementById("key-clear"),
keyStatus: document.getElementById("key-status"),
modelInput: document.getElementById("model-input"),
offlinePill: document.getElementById("offline-pill"),
offlinePillText: document.getElementById("offline-pill-text"),
installBanner: document.getElementById("install-banner"),
installBannerBtn: document.getElementById("install-banner-btn"),
installBannerClose: document.getElementById("install-banner-close"),
fridgeCount: document.getElementById("fridge-count"),
toast: document.getElementById("toast"),
screenDialog: document.getElementById("screen-dialog"),
screenBody: document.getElementById("screen-body"),
screenTitle: document.getElementById("screen-title"),
screenKicker: document.getElementById("screen-kicker"),
scanner: document.getElementById("scanner"),
scanTitle: document.getElementById("scanner-title"),
scanClose: document.getElementById("scanner-close"),
scanStage: document.getElementById("scanner-stage"),
scanVideo: document.getElementById("scanner-video"),
scanPreview: document.getElementById("scanner-preview"),
scanGuide: document.getElementById("scanner-guide"),
scanHint: document.getElementById("scanner-hint"),
scanFallback: document.getElementById("scanner-fallback"),
scanChoose: document.getElementById("scanner-choose"),
scanLiveControls: document.getElementById("scanner-live-controls"),
scanReviewControls: document.getElementById("scanner-review-controls"),
scanSwitch: document.getElementById("scanner-switch"),
scanFileBtn: document.getElementById("scanner-file-btn"),
scanShutter: document.getElementById("scanner-shutter"),
scanRetake: document.getElementById("scanner-retake"),
scanBrighter: document.getElementById("scanner-brighter"),
scanUse: document.getElementById("scanner-use"),
settingsBtn: document.getElementById("settings-btn"),
homeCards: document.getElementById("home-cards"),
scanKeynote: document.getElementById("scanner-keynote"),
scanBarcodeMsg: document.getElementById("scanner-barcode-msg"),
scanBarcodeTitle: document.getElementById("scanner-barcode-title"),
scanBarcodeNote: document.getElementById("scanner-barcode-note")
};
/* ---------- Small helpers ---------- */
function slugify(text) {
return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function escapeHtml(value) {
return String(value).replace(/[&<>"']/g, function (ch) {
return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
});
}
function normalizeText(text) {
return String(text)
.toLowerCase()
.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
.replace(/[’']/g, "")
.replace(/&/g, " and ")
.replace(/[^a-z0-9]+/g, " ")
.trim()
.replace(/\s+/g, " ");
}
function tokenizeQuery(normalized) {
return normalized.split(" ").filter(function (word) {
return word && !STOP_WORDS.has(word);
});
}
function pad2(n) {
return n < 10 ? "0" + n : "" + n;
}
function todayStr() {
const d = new Date();
return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
}
function parseDateStr(str) {
const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || ""));
if (!m) return null;
const d = new Date(+m[1], +m[2] - 1, +m[3], 12, 0, 0);
return isNaN(d.getTime()) ? null : d.getTime();
}
function startOfDay(ms) {
const d = new Date(ms);
d.setHours(0, 0, 0, 0);
return d.getTime();
}
function dayDiff(targetMs, fromMs) {
return Math.round((startOfDay(targetMs) - startOfDay(fromMs)) / 86400000);
}
function formatDay(ms) {
try {
return new Date(ms).toLocaleDateString(undefined, { day: "numeric", month: "short" });
} catch (error) {
return new Date(ms).toDateString();
}
}
function findFood(id) {
return FOODS.find(function (food) { return food.id === id; }) || null;
}
/* Damerau-Levenshtein distance (optimal string alignment): counts a swapped pair as one typo. */
function editDistance(a, b) {
const m = a.length;
const n = b.length;
const d = [];
for (let i = 0; i <= m; i++) {
d[i] = [i];
}
for (let j = 0; j <= n; j++) {
d[0][j] = j;
}
for (let i = 1; i <= m; i++) {
for (let j = 1; j <= n; j++) {
const cost = a[i - 1] === b[j - 1] ? 0 : 1;
let value = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
value = Math.min(value, d[i - 2][j - 2] + 1);
}
d[i][j] = value;
}
}
return d[m][n];
}
function typoLimit(length) {
if (length <= 3) return 0;
if (length <= 5) return 1;
if (length <= 8) return 2;
return 3;
}
/* Score one name or alias against a query. Higher is better. */
function scoreTerm(q, qWords, term) {
if (!term) return { score: 0, fuzzy: false };
if (term === q) {
return { score: 1320 + Math.min(term.length, 40), fuzzy: false };
}
if (q.length >= 2 && term.startsWith(q)) {
return { score: 1060 + Math.round(70 * q.length / term.length), fuzzy: false };
}
const termWords = term.split(" ");
const used = new Set();
let matched = 0;
let fuzzyMatched = 0;
let ratioSum = 0;
for (const qw of qWords) {
let found = -1;
let fuzzyHere = false;
/* Exact word, prefix of a word, or a simple plural ("eggs" -> "egg"). */
for (let i = 0; i < termWords.length; i++) {
if (used.has(i)) continue;
const tw = termWords[i];
if (tw === qw || tw.startsWith(qw) || ((qw === tw + "s" || qw === tw + "es") && tw.length >= 3)) {
found = i;
break;
}
}
/* Typo match on a single word ("chiken" -> "chicken"). */
if (found === -1 && qw.length >= 4) {
const limit = typoLimit(qw.length);
if (limit > 0) {
let bestD = limit + 1;
for (let i = 0; i < termWords.length; i++) {
if (used.has(i)) continue;
const tw = termWords[i];
if (tw.length < 3) continue;
if (Math.abs(tw.length - qw.length) > limit) continue;
const dist = editDistance(qw, tw);
if (dist <= limit && dist < bestD) {
bestD = dist;
found = i;
fuzzyHere = true;
}
}
}
}
if (found !== -1) {
used.add(found);
matched++;
if (fuzzyHere) fuzzyMatched++;
const matchedWord = termWords[found];
ratioSum += Math.min(qw.length, matchedWord.length) / Math.max(qw.length, matchedWord.length);
}
}
if (matched > 0) {
const coverage = matched / qWords.length;
const ratio = ratioSum / matched;
const lengthBonus = 50 * (matched / termWords.length);
if (matched === qWords.length) {
return {
score: 920 + Math.round(80 * ratio) + Math.round(lengthBonus) - (fuzzyMatched * 70),
fuzzy: fuzzyMatched > 0
};
}
return {
score: Math.round(420 * coverage + 100 * ratio + (110 * matched / termWords.length)),
fuzzy: false
};
}
/* Whole-phrase typo match ("cookd rice" -> "cooked rice"). */
if (q.length >= 4) {
const limit = typoLimit(q.length);
if (limit > 0 && Math.abs(term.length - q.length) <= Math.max(limit, 2)) {
const dist = editDistance(q, term);
if (dist <= limit) {
return {
score: Math.round(470 - (dist * 55) + (40 * Math.min(q.length, term.length) / Math.max(q.length, term.length))),
fuzzy: true
};
}
}
}
return { score: 0, fuzzy: false };
}
/* ---------- Food data setup ---------- */
FOODS.forEach(function (food) {
food.id = food.id || slugify(food.name);
food.kind = food.kind === "check" ? "check" : "food";
food.normName = normalizeText(food.name);
food.normAliases = [food.name].concat(food.aliases || []).map(normalizeText);
});
const FOOD_COUNT = FOODS.filter(function (food) { return food.kind === "food"; }).length;
document.querySelectorAll("[data-food-count]").forEach(function (node) {
node.textContent = String(FOOD_COUNT);
});
function searchFoods(rawQuery) {
const q = normalizeText(rawQuery);
if (!q) return { results: [], qWords: [], q: q };
const qWords = tokenizeQuery(q);
if (!qWords.length) return { results: [], qWords: [], q: q };
const results = [];
FOODS.forEach(function (food, index) {
let best = { score: 0, fuzzy: false, term: "" };
food.normAliases.forEach(function (term) {
const scored = scoreTerm(q, qWords, term);
if (scored.score > best.score) {
best = { score: scored.score, fuzzy: scored.fuzzy, term: term };
}
});
if (best.score > 0) {
results.push({ entry: food, score: best.score, fuzzy: best.fuzzy, term: best.term, index: index });
}
});
results.sort(function (a, b) {
if (b.score !== a.score) return b.score - a.score;
return b.index - a.index;
});
return { results: results, qWords: qWords, q: q };
}
function suggestFoods(rawQuery) {
const q = normalizeText(rawQuery);
const qWords = tokenizeQuery(q).filter(function (w) { return w.length >= 3; });
if (!qWords.length) return [];
const scored = [];
FOODS.forEach(function (food, index) {
if (food.kind === "check") return;
let hits = 0;
qWords.forEach(function (qw) {
const found = food.normAliases.some(function (term) {
return term.split(" ").some(function (tw) {
if (tw === qw || tw.indexOf(qw) === 0 || qw.indexOf(tw) === 0) return true;
const lim = typoLimit(Math.max(qw.length, tw.length));
return lim > 0 && Math.abs(tw.length - qw.length) <= lim && editDistance(qw, tw) <= lim;
});
});
if (found) hits++;
});
if (hits > 0) scored.push({ food: food, score: hits * 10 + (hits === qWords.length ? 5 : 0), index: index });
});
scored.sort(function (a, b) { return b.score - a.score || b.index - a.index; });
return scored.slice(0, 3).map(function (s) { return s.food; });
}
/* ---------- Recent foods and shareable links ---------- */
function getRecent() {
try {
const raw = window.localStorage.getItem(RECENT_KEY);
const list = raw ? JSON.parse(raw) : [];
if (!Array.isArray(list)) return [];
return list.map(function (name) {
return FOODS.find(function (food) { return food.name === name; });
}).filter(Boolean).slice(0, 5);
} catch (error) {
return [];
}
}
function rememberRecent(name) {
try {
const raw = window.localStorage.getItem(RECENT_KEY);
let list = raw ? JSON.parse(raw) : [];
if (!Array.isArray(list)) list = [];
list = [name].concat(list.filter(function (item) { return item !== name; })).slice(0, 5);
window.localStorage.setItem(RECENT_KEY, JSON.stringify(list));
} catch (error) {
/* Private mode or full storage: skip quietly. */
}
}
function syncUrl(name) {
try {
const hash = window.location.hash;
if (name) {
window.history.replaceState(null, "", "?q=" + encodeURIComponent(name) + hash);
} else {
window.history.replaceState(null, "", window.location.pathname + hash);
}
} catch (error) {
/* Older browsers: the page still works without a link. */
}
}
/* ---------- Toast ---------- */
let toastTimer = 0;
function showToast(message) {
if (!els.toast) return;
els.toast.textContent = message;
els.toast.hidden = false;
clearTimeout(toastTimer);
toastTimer = setTimeout(function () { els.toast.hidden = true; }, 3200);
}
/* ---------- Theme: Auto, Light or Dark ---------- */
function getThemePref() {
try {
const value = window.localStorage.getItem(THEME_KEY);
return value === "dark" || value === "light" ? value : "auto";
} catch (error) {
return "auto";
}
}
function applyTheme(pref) {
const dark = pref === "dark" || (pref === "auto" && !!(window.matchMedia && window.matchMedia("(prefers-color-scheme:dark)").matches));
document.documentElement.dataset.theme = dark ? "dark" : "light";
const meta = document.getElementById("theme-color");
if (meta) meta.setAttribute("content", dark ? "#111c17" : "#f3f1e4");
document.querySelectorAll("[data-theme-set]").forEach(function (button) {
button.setAttribute("aria-pressed", button.dataset.themeSet === pref ? "true" : "false");
});
}
function setThemePref(pref) {
try {
window.localStorage.setItem(THEME_KEY, pref);
} catch (error) {
/* Private mode: the choice still applies for this visit. */
}
applyTheme(pref);
}
/* ---------- Daily tip ---------- */
function setDailyTip() {
if (!els.dailyTipText) return;
const now = new Date();
const day = Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000);
els.dailyTipText.textContent = DAILY_TIPS[Math.abs(day) % DAILY_TIPS.length];
}
/* ---------- My fridge storage ---------- */
function loadFridge() {
try {
const raw = window.localStorage.getItem(FRIDGE_KEY);
const list = raw ? JSON.parse(raw) : [];
if (!Array.isArray(list)) return [];
return list.filter(function (item) { return item && item.id && item.foodId; });
} catch (error) {
return [];
}
}
function saveFridge(list) {
try {
window.localStorage.setItem(FRIDGE_KEY, JSON.stringify(list));
} catch (error) {
/* Private mode or full storage: the list still shows for this visit. */
}
updateFridgeCount();
}
function updateFridgeCount() {
if (!els.fridgeCount) return;
const count = loadFridge().length;
els.fridgeCount.textContent = String(count);
els.fridgeCount.hidden = count === 0;
renderHomeCards();
}
/* Turn the food's fridge time into a number of days. Use the shortest time it mentions. */
function fridgeDays(food) {
const text = String(food.fridge || "");
if (/^same day/i.test(text)) return 0;
const re = /(\d+(?:\.\d+)?)\s*(?:[–—-]\s*(\d+(?:\.\d+)?)\s*)?(hour|day|week|month|year)s?/gi;
const mult = { hour: 1 / 24, day: 1, week: 7, month: 30, year: 365 };
let best = null;
let m;
while ((m = re.exec(text)) !== null) {
const n = parseFloat(m[1]);
const unit = mult[m[3].toLowerCase()];
if (!isFinite(n) || !unit) continue;
const days = n * unit;
if (!isFinite(days)) continue;
if (best === null || days < best) best = days;
}
if (best === null) return null;
if (best < 1) return 0;
return Math.min(365, Math.round(best));
}
function fridgeInfo(item, now) {
const food = findFood(item.foodId);
const startMs = parseDateStr(item.startedAt) || now;
const days = food ? fridgeDays(food) : null;
const left = days === null ? null : days - dayDiff(now, startMs);
const label = left === null
? "Check the date on the pack"
: left < 0
? "Throw out now"
: left === 0
? "Eat today"
: "Eat in " + left + " day" + (left === 1 ? "" : "s");
const tone = left === null ? "" : left < 0 ? "toss" : left <= 1 ? "soon" : "eat";
return { startMs: startMs, days: days, left: left, label: label, tone: tone, sortKey: left === null ? 9999 : left };
}
function methodLabel(item) {
return item.method === "cooked" ? "Cooked" : item.method === "opened" ? "Opened" : "Saved";
}
function addFridgeItem(foodId, dateStr, method) {
const list = loadFridge();
const now = Date.now();
let item = list.find(function (it) { return it.foodId === foodId && it.startedAt === dateStr; });
if (item) {
item.method = method;
item.addedAt = now;
} else {
item = {
id: "f" + now.toString(36) + Math.random().toString(36).slice(2, 6),
foodId: foodId,
startedAt: dateStr,
method: method,
reminderDays: null,
addedAt: now,
notifiedOn: ""
};
list.push(item);
}
saveFridge(list);
return item;
}
function isReminderDue(item, now) {
const info = fridgeInfo(item, now);
if (info.left === null) return false;
return info.left <= 0 || (item.reminderDays != null && info.left <= item.reminderDays);
}
function notifyDue() {
if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
const list = loadFridge();
const today = todayStr();
let changed = false;
list.forEach(function (item) {
if (item.notifiedOn === today) return;
const food = findFood(item.foodId);
if (!food || !isReminderDue(item, Date.now())) return;
const info = fridgeInfo(item, Date.now());
try {
new Notification("Still Good", { body: food.name + ": " + info.label + ".", tag: "still-good-" + item.id });
item.notifiedOn = today;
changed = true;
} catch (error) {
/* Some browsers need a service worker for notifications. The Today list still works. */
}
});
if (changed) saveFridge(list);
}
/* ---------- Card builders ---------- */
function doubtMarkup() {
return '<p class="doubt">' + ICONS.doubt + '<span>When in doubt, throw it out.</span></p>';
}
function idleCard(options) {
const opts = options || {};
const pillIcon = opts.pillIcon === "search" ? ICONS.search : ICONS.spark;
const pillLabel = opts.pillLabel || "Ready when you are";
const mark = opts.mark || "?";
const markClass = opts.markClass ? " idle__mark--text" : "";
const title = opts.title || "What’s in your fridge?";
const body = opts.body || "Type a food in the box above. We’ll give you a straight answer and tell you how long it keeps.";
const action = opts.hideActions
? ""
: '<div class="idle__actions">' +
(opts.buttonLabel
? '<button class="btn" type="button" data-action="browse">' + ICONS.book + escapeHtml(opts.buttonLabel) + "</button>"
: "") +
(opts.showRandom
? '<button class="btn btn--ghost" type="button" data-action="random">' + ICONS.dice + "Pick one for me</button>"
: "") +
"</div>";
return (
'<article class="answer answer--idle">' +
'<div class="answer__top">' +
'<span class="status-pill">' + pillIcon + escapeHtml(pillLabel) + "</span>" +
'<span class="answer__kind">Food check</span>' +
"</div>" +
'<div class="idle">' +
'<div class="idle__mark' + markClass + '" aria-hidden="true">' + escapeHtml(mark) + "</div>" +
"<h2>" + escapeHtml(title) + "</h2>" +
"<p>" + escapeHtml(body) + "</p>" +
action +
"</div>" +
relatedMarkup(opts.suggestions || [], opts.suggestionLabel || "Closest foods:") +
relatedMarkup(opts.recent || [], "Recently checked:") +
(opts.extra || "") +
doubtMarkup() +
"</article>"
);
}
function relatedMarkup(foods, label) {
if (!foods.length) return "";
return (
'<div class="related" aria-label="Other possible matches">' +
'<span class="related__label">' + escapeHtml(label || "Also check:") + '</span>' +
foods.map(function (food) {
return (
'<button class="chip" type="button" data-query="' + escapeHtml(food.name) + '">' +
'<span class="chip__emoji" aria-hidden="true">' + food.emoji + "</span>" +
escapeHtml(food.name) +
"</button>"
);
}).join("") +
"</div>"
);
}
const COOKED_SET = new Set([
"Pizza", "Soup", "Leftovers", "Oatmeal", "Mashed potatoes", "Cooked potatoes", "Roasted vegetables",
"Rice dishes", "Noodles", "Fried rice", "Stir-fry", "Curry", "Stew", "Gravy", "Broth", "Dumplings",
"Baked beans", "Canned soup", "Canned vegetables", "Pancakes", "Waffles", "Muffins", "Pie", "Custard",
"Pudding", "Meatballs", "Chili", "Canned food (opened)", "Egg salad", "Chicken nuggets", "Taco meat",
"Pulled pork", "Meatloaf", "Refried beans", "Macaroni and cheese", "Lasagna", "Casserole", "Quiche",
"Stuffing", "Lentils", "Quinoa", "Tuna salad", "Chicken salad", "Burrito", "Rotisserie chicken"
]);
function isCookedFood(food) {
if (food.kind === "check") return false;
if (COOKED_SET.has(food.name)) return true;
return /^(cooked|roast|rotisserie|fried|stir|grilled|baked|mashed|hard-boiled|hard boiled|soft-boiled|smoked|refried|roasted)\b/i.test(food.name) || /\bcooked\b/i.test(food.name);
}
function refreezeText(food) {
if (food.kind === "check") return "";
const name = normalizeText(food.name);
if (food.status === "toss") return "No. Once it is past its time, freezing will not make it safe.";
if (/^raw /.test(name)) return "Only if it thawed in the fridge and still feels cold. Throw it out if it sat out.";
if (isCookedFood(food)) return "Yes, if it has been out of the fridge for less than 2 hours.";
if (food.freezer) return "Yes, if it still feels cold and smells normal.";
return "Not a good idea. Freezing changes the texture, and it will not undo time out of the fridge.";
}
function answerCard(result, related) {
const food = result.entry;
const status = STATUS[food.status] || STATUS.eat;
const label = food.label || status.label;
const hint = result.fuzzy
? "Closest match for “" + (els.input.value.trim() || food.name) + "”."
: (food.hint || status.hint);
const kindLabel = food.kind === "check" ? "Safety check" : "Food check";
const cooked = isCookedFood(food);
const refreeze = refreezeText(food);
const fav = isFav(food.id);
const pet = petDanger(food);
const risk = riskNote(food);
const bad = badCue(food);
let extras = "";
if (cooked && food.kind === "food") {
const reheat = reheatNote(food);
extras += '<p class="refreeze card-info card-info--reheat"><span class="refreeze__icon" aria-hidden="true">' + ICONS.cook + "</span><span><strong>How to reheat this:</strong> " + escapeHtml(reheat) + ' <button class="inline-link" type="button" data-action="open-screen" data-screen="reheat">Reheat help</button></span></p>';
}
if (bad) {
extras += '<p class="card-info card-info--bad"><strong>How to tell if it is bad:</strong> ' + escapeHtml(bad) + "</p>";
}
if (pet) {
extras += '<p class="card-info card-info--pet"><strong>Keep away from dogs and cats.</strong> ' + escapeHtml(pet) + ' <button class="inline-link" type="button" data-action="open-screen" data-screen="pets">Pets</button></p>';
}
if (risk) {
extras += '<p class="card-info card-info--risk"><strong>High risk:</strong> ' + escapeHtml(risk) + ' <button class="inline-link" type="button" data-action="open-screen" data-screen="risk">High risk foods</button></p>';
}
const actions = '<div class="card-actions">' +
(food.kind === "food"
? '<button class="btn btn--sm" type="button" data-action="fridge-open">' + ICONS.fridge + "Save to My fridge</button>" +
(cooked ? '<button class="btn btn--sm btn--ghost" type="button" data-action="cook-now">' + ICONS.cook + "I cooked this today</button>" : "") +
'<button class="btn btn--sm btn--ghost" type="button" data-action="send-text">' + ICONS.send + "Send as message</button>"
: "") +
'<button class="btn btn--sm btn--ghost" type="button" data-action="report">' + ICONS.flag + "Report a wrong answer</button>" +
"</div>" + (food.kind === "food" ? '<div class="fridge-panel" id="fridge-panel" hidden></div>' : "");
return (
'<article class="answer answer--' + food.status + '" data-food="' + food.id + '">' +
'<div class="answer__top">' +
'<span class="status-pill">' + ICONS[status.icon] + escapeHtml(label) + "</span>" +
'<span class="answer__meta">' +
'<span class="answer__kind">' + kindLabel + "</span>" +
'<button class="share-btn star-btn' + (fav ? " is-on" : "") + '" type="button" data-action="fav" data-food="' + food.id + '" aria-pressed="' + (fav ? "true" : "false") + '" aria-label="' + (fav ? "Remove from favourites" : "Save to favourites") + '" title="Favourite">' + ICONS.star + "</button>" +
'<button class="share-btn" type="button" data-action="share" aria-label="Share this answer" title="Share this answer">' + ICONS.share + "</button>" +
"</span>" +
"</div>" +
'<div class="answer__head">' +
'<span class="answer__emoji" aria-hidden="true">' + food.emoji + "</span>" +
'<div class="answer__heading">' +
'<h2 class="answer__title">' + escapeHtml(food.name) + "</h2>" +
'<p class="answer__hint">' + escapeHtml(hint) + "</p>" +
"</div>" +
"</div>" +
'<p class="answer__summary">' + escapeHtml(food.summary) + "</p>" +
'<dl class="storage">' +
'<div class="storage__row"><dt>' + ICONS.fridge + "Fridge</dt><dd>" + escapeHtml(food.fridge) + "</dd></div>" +
(food.freezer ? '<div class="storage__row"><dt>' + ICONS.freezer + "Freezer</dt><dd>" + escapeHtml(food.freezer) + "</dd></div>" : "") +
(food.room ? '<div class="storage__row"><dt>' + ICONS.room + "Room temperature</dt><dd>" + escapeHtml(food.room) + "</dd></div>" : "") +
"</dl>" +
(refreeze
? '<p class="refreeze"><span class="refreeze__icon" aria-hidden="true">' + ICONS.freezer + "</span><span><strong>Can I refreeze it?</strong> " + escapeHtml(refreeze) + "</span></p>"
: "") +
extras +
'<p class="tip"><span class="tip__icon" aria-hidden="true">' + ICONS.bulb + "</span><span><strong>Good to know:</strong> " + escapeHtml(food.tip) + "</span></p>" +
actions +
doubtMarkup() +
"</article>" +
relatedMarkup(related)
);
}
function fridgeDoneHtml(item) {
const food = findFood(item.foodId);
if (!food) return "";
const info = fridgeInfo(item, Date.now());
let rem = "";
if (item.reminderDays != null) {
rem = '<p class="fridge-panel__set">Reminder on this phone: ' + (item.reminderDays === 0 ? "on the day" : item.reminderDays + " day" + (item.reminderDays === 1 ? "" : "s") + " before") + ".</p>";
}
return (
'<div class="fridge-panel__done" data-item="' + escapeHtml(item.id) + '">' +
'<p class="fridge-panel__saved"><strong>Saved to My fridge:</strong> ' + escapeHtml(food.name) + " (" + methodLabel(item).toLowerCase() + " " + formatDay(info.startMs) + "). " + escapeHtml(info.label) + ".</p>" +
rem +
'<div class="fridge-panel__remind"><span class="fridge-panel__label">Remind me</span>' +
'<button class="chip" type="button" data-action="fridge-remind" data-days="1">1 day before</button>' +
'<button class="chip" type="button" data-action="fridge-remind" data-days="0">On the day</button>' +
'<button class="chip" type="button" data-action="fridge-remind" data-days="">No reminder</button>' +
'<button class="chip" type="button" data-action="open-screen" data-screen="fridge">Open My fridge</button>' +
"</div></div>"
);
}
/* ---------- Render ---------- */
function setNote(html) {
els.note.innerHTML = html || "";
}
function swapIn(html) {
els.result.innerHTML = html;
}
function render(options) {
const opts = options || {};
const raw = els.input.value;
const trimmed = raw.trim();
els.clear.hidden = trimmed.length === 0;
els.hero.classList.toggle("has-result", trimmed.length > 0);
if (!trimmed) {
setNote("");
swapIn(idleCard({ showRandom: true, recent: getRecent() }));
return;
}
const search = searchFoods(raw);
if (!search.q || !search.qWords.length) {
setNote("");
swapIn(idleCard({
pillLabel: "Almost there",
mark: "?",
title: "What food are you checking?",
body: "Add a food name, like “rice” or “milk”, and we’ll take it from there."
}));
return;
}
if (search.q.length < 2) {
setNote("");
swapIn(idleCard({
pillLabel: "Keep typing",
mark: "…",
markClass: true,
title: "Type at least two letters.",
body: "A food name like “ri” for rice or “mi” for milk will do."
}));
return;
}
if (search.results.length === 0) {
setNote("");
const suggestions = suggestFoods(raw);
swapIn(idleCard({
pillLabel: "No match yet",
pillIcon: "search",
mark: "?",
title: "We don’t have “" + trimmed + "” yet.",
body: suggestions.length
? "We could not find that food. Pick a close match below, or browse the full list."
: "Try a simpler food name like “rice”, “milk”, or “chicken”. Or browse the full list and tap a food.",
buttonLabel: "Browse all " + FOOD_COUNT + " foods",
suggestions: suggestions,
suggestionLabel: "Closest foods:"
}));
return;
}
const best = search.results[0];
const aboutLeftovers = search.q.indexOf("leftover") !== -1;
const related = aboutLeftovers ? [] : (best.entry.related || []).map(function (name) {
return FOODS.find(function (food) { return food.name === name; });
}).filter(function (food) {
return food && food.kind === "food" && food.id !== best.entry.id;
}).slice(0, 3);
if (best.fuzzy) {
setNote('Did you mean <button class="inline-link" type="button" data-query="' + escapeHtml(best.entry.name) + '">' + escapeHtml(best.entry.name) + "</button>?");
} else {
setNote("");
}
rememberRecent(best.entry.name);
syncUrl(best.entry.name);
swapIn(answerCard(best, related));
if (opts.scroll) {
scrollToResult();
}
}
function scrollToResult() {
/* Jump straight to the card. This stays quick on slower phones. */
els.result.scrollIntoView({ block: "start" });
}
function setQuery(value, options) {
clearTimeout(renderTimer);
els.input.value = value;
render(options || {});
}
function pickRandomFood() {
const foods = FOODS.filter(function (food) { return food.kind === "food"; });
if (!foods.length) return;
const food = foods[Math.floor(Math.random() * foods.length)];
setQuery(food.name, { scroll: true });
}
function copyText(text) {
if (navigator.clipboard && navigator.clipboard.writeText) {
return navigator.clipboard.writeText(text);
}
return new Promise(function (resolve, reject) {
try {
const area = document.createElement("textarea");
area.value = text;
area.setAttribute("readonly", "");
area.style.position = "fixed";
area.style.top = "-1000px";
document.body.appendChild(area);
area.select();
const ok = document.execCommand("copy");
document.body.removeChild(area);
if (ok) resolve(); else reject(new Error("copy"));
} catch (error) {
reject(error);
}
});
}
function shareAnswer() {
const titleNode = document.querySelector(".answer__title");
const name = titleNode ? titleNode.textContent : "";
const text = "Is it still good? Check " + (name || "this food") + ".";
const url = window.location.href;
if (navigator.share) {
navigator.share({ title: "Is it still good?", text: text, url: url }).catch(function () {});
return;
}
copyText(url).then(function () {
setNote("Link copied. Send it to whoever needs it.");
}).catch(function () {
setNote("Could not copy the link. Copy it from the address bar.");
});
}
function answerPlainText() {
const card = els.result.querySelector(".answer[data-food]");
if (!card) return "";
const food = findFood(card.dataset.food);
if (!food) return "";
const status = STATUS[food.status] || STATUS.eat;
let text = "Is it still good? " + food.name + " — " + (food.label || status.label) + ".\n";
if (food.fridge) text += "Fridge: " + food.fridge + "\n";
if (food.freezer) text += "Freezer: " + food.freezer + "\n";
if (food.room) text += "Room: " + food.room + "\n";
text += "When in doubt, throw it out.\n" + window.location.href;
return text;
}
function sendAsMessage() {
const text = answerPlainText();
if (!text) return;
if (navigator.share) {
navigator.share({ title: "Is it still good?", text: text }).catch(function () {});
return;
}
copyText(text).then(function () {
showToast("Message copied. Paste it in any chat or SMS.");
}).catch(function () {
showToast("Could not copy. Use the share button at the top of the card.");
});
}
/* ---------- Browse dialog: categories and A to Z ---------- */
const BROWSE_CATS = ["Dairy", "Eggs", "Meat & protein", "Fish & seafood", "Cooked leftovers", "Fruit", "Vegetables", "Bread & grains", "Pantry & snacks", "Sauces & drinks", "Safety checks"];
function browseCategory(food) {
if (food.kind === "check" || food.group === "Quick safety checks") return "Safety checks";
const name = food.normName || normalizeText(food.name);
const group = food.group;
if (/\begg/.test(name)) return "Eggs";
if (group === "Meat, fish & protein") return /fish|salmon|tuna|shrimp|prawn|crab|sushi|lobster|mussel|oyster|sardine|mackerel|trout|herring|cod|kipper/.test(name) ? "Fish & seafood" : "Meat & protein";
if (group === "Dairy & eggs") return "Dairy";
if (group === "Rice, pasta & leftovers") return "Cooked leftovers";
if (group === "Fruit & vegetables") return /fruit|avocado|banana|apple|orange|berr|grape|melon|pineapple|juice|smoothie|mango|peach|pear|kiwi|plum|cherr|pomegranate|apricot|fig|papaya/.test(name) ? "Fruit" : "Vegetables";
if (group === "Bread, snacks & sweets") return /bread|bagel|tortilla|pancake|waffle|muffin|cracker|popcorn|cereal|doughnut|biscuit|boortsog|ul boov|gambir|naan|pita|baguette|brioche|cornbread|injera|focaccia|arepa|crumpet|dosa|idli/.test(name) ? "Bread & grains" : "Pantry & snacks";
if (group === "Condiments & drinks") return "Sauces & drinks";
return "Pantry & snacks";
}
let browseBuilt = false;
let browseFilter = "All";
function browseItemHtml(food) {
const isCheck = food.kind === "check";
return (
'<button class="browse__item' + (isCheck ? " browse__item--check" : "") + '" type="button" data-food="' + food.id + '">' +
'<span class="browse__emoji" aria-hidden="true">' + food.emoji + "</span>" +
"<span>" + escapeHtml(food.name) + "</span>" +
"</button>"
);
}
function buildBrowseList() {
els.browseBody.innerHTML =
'<div class="browse__filters" role="group" aria-label="Food categories">' +
["All"].concat(BROWSE_CATS).map(function (cat) {
return '<button class="browse__filter" type="button" data-action="browse-filter" data-filter="' + escapeHtml(cat) + '" aria-pressed="' + (browseFilter === cat ? "true" : "false") + '">' + escapeHtml(cat) + "</button>";
}).join("") +
'</div><div class="browse__jump" id="browse-jump" aria-label="Jump to letter"></div><div class="browse__list" id="browse-list"></div><p class="browse__foot">Tap any food to see its answer.</p>';
browseBuilt = true;
renderBrowseList();
}
function renderBrowseList() {
const listEl = document.getElementById("browse-list");
const jumpEl = document.getElementById("browse-jump");
if (!listEl) return;
const foods = FOODS.filter(function (food) {
if (browseFilter === "All") return food.kind === "food";
if (browseFilter === "Safety checks") return food.kind === "check";
return food.kind === "food" && browseCategory(food) === browseFilter;
}).slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
const checks = browseFilter === "All"
? FOODS.filter(function (food) { return food.kind === "check"; }).sort(function (a, b) { return a.name.localeCompare(b.name); })
: [];
const letters = [];
let html = "";
let current = "";
foods.forEach(function (food) {
const letter = (food.name.replace(/^[^A-Za-z]+/, "").charAt(0) || "#").toUpperCase();
if (letter !== current) {
if (current) html += "</div></section>";
current = letter;
letters.push(letter);
html += '<section class="browse__letter" data-letter="' + escapeHtml(letter) + '"><h3 class="browse__letter-head">' + escapeHtml(letter) + '</h3><div class="browse__grid">';
}
html += browseItemHtml(food);
});
if (current) html += "</div></section>";
if (checks.length) {
letters.push("S");
html += '<section class="browse__letter" data-letter="S"><h3 class="browse__letter-head">Safety checks</h3><p class="browse__hint">Start here if something was left out or looks wrong.</p><div class="browse__grid">' +
checks.map(browseItemHtml).join("") + "</div></section>";
}
listEl.innerHTML = html || '<p class="browse__hint">No foods in this group yet.</p>';
const uniq = letters.filter(function (letter, i) { return letters.indexOf(letter) === i; });
jumpEl.innerHTML = uniq.map(function (letter) {
return '<button class="browse__jump-btn" type="button" data-action="browse-letter" data-letter="' + escapeHtml(letter) + '">' + escapeHtml(letter) + "</button>";
}).join("");
}
function openBrowse() {
if (!browseBuilt) buildBrowseList();
if (typeof els.browseDialog.showModal === "function") {
if (!els.browseDialog.open) els.browseDialog.showModal();
} else {
els.browseDialog.setAttribute("open", "");
}
document.documentElement.classList.add("modal-open");
els.browseBody.scrollTop = 0;
}
function closeBrowse() {
if (typeof els.browseDialog.close === "function") {
if (els.browseDialog.open) els.browseDialog.close();
} else {
els.browseDialog.removeAttribute("open");
}
}
/* ---------- Tool screens: My fridge, power cut, guide, quiz ---------- */
let activeScreen = "";
let quizState = null;
function notifBlockHtml() {
if (typeof Notification === "undefined") {
return '<p class="sheet-note">Phone notifications are not available in this browser. The Today list below still shows what to eat first.</p>';
}
const perm = Notification.permission;
if (perm === "granted") return '<p class="sheet-note">Phone reminders are on. We remind you when a saved food reaches its day. The Today list below works even without reminders.</p>';
if (perm === "denied") return '<p class="sheet-note">Reminders are blocked in your browser settings. No problem: the Today list below still shows what to eat first.</p>';
return '<div class="remind-on"><p class="sheet-note">Reminders show on this phone only while Still Good is open. No server is used. The Today list below works even without them.</p><button class="btn btn--sm" type="button" data-action="notif-on">Turn on reminders</button></div>';
}
function fridgeItemHtml(row) {
const item = row.item;
const food = row.food;
const info = row.info;
let rem = "";
if (item.reminderDays != null) {
rem = '<span class="fridge-item__rem">Reminder: ' + (item.reminderDays === 0 ? "on the day" : item.reminderDays + " day" + (item.reminderDays === 1 ? "" : "s") + " before") + "</span>";
}
return (
'<li class="fridge-item fridge-item--' + (info.tone || "plain") + '">' +
'<span class="fridge-item__emoji" aria-hidden="true">' + food.emoji + "</span>" +
'<div class="fridge-item__main">' +
'<strong class="fridge-item__name">' + escapeHtml(food.name) + "</strong>" +
'<span class="fridge-item__meta">' + methodLabel(item) + " " + formatDay(info.startMs) + "</span>" +
'<span class="fridge-item__time">' + escapeHtml(food.fridge) + "</span>" +
rem +
'<span class="fridge-item__count">' + escapeHtml(info.label) + "</span>" +
'<div class="fridge-item__acts"><button class="fridge-item__act" type="button" data-action="fridge-freeze" data-id="' + escapeHtml(item.id) + '">' + ICONS.freezer + "Freeze it</button></div>" +
"</div>" +
'<button class="fridge-item__del" type="button" data-action="fridge-del" data-id="' + escapeHtml(item.id) + '" aria-label="Remove ' + escapeHtml(food.name) + '">' + ICONS.x + "</button>" +
"</li>"
);
}
function fridgeScreenHtml() {
const now = Date.now();
const rows = loadFridge().map(function (item) {
return { item: item, food: findFood(item.foodId), info: fridgeInfo(item, now) };
}).filter(function (row) { return row.food; });
rows.sort(function (a, b) {
return (a.info.sortKey - b.info.sortKey) || (b.item.addedAt - a.item.addedAt);
});
const today = rows.filter(function (row) {
return row.info.left !== null && (row.info.left <= 0 || (row.item.reminderDays != null && row.info.left <= row.item.reminderDays));
});
let html = notifBlockHtml();
html += '<section class="sheet-sec fridge-today"><h3 class="sheet-sub">Today</h3>';
if (today.length) {
html += '<ul class="today-list">' + today.map(function (row) {
return '<li class="today-item"><span aria-hidden="true">' + row.food.emoji + "</span> " + escapeHtml(row.food.name) + " <strong>" + escapeHtml(row.info.label) + "</strong></li>";
}).join("") + "</ul>";
} else {
html += '<p class="sheet-note">Nothing needs eating today.</p>';
}
html += "</section>";
if (rows.length) {
html += '<div class="fridge-head"><h3 class="sheet-sub">All saved foods (' + rows.length + ")</h3>" +
'<button class="fridge-clear" type="button" data-action="fridge-clear">Clear all</button></div>' +
'<ul class="fridge-list">' + rows.map(fridgeItemHtml).join("") + "</ul>";
} else {
html += '<div class="sheet-empty"><p><strong>Nothing saved yet.</strong></p><p class="sheet-note">Check a food and tap “Save to My fridge”. Each saved food gets its own countdown, so you know what to eat first. Tap “I cooked this today” on cooked foods for a one-tap save.</p><button class="btn btn--sm" type="button" data-action="close-screen">Check a food</button></div>';
}
html += freezerSectionHtml();
html += '<p class="sheet-note sheet-foot">Saved foods live only on this phone. Nothing is sent to a server. Reminders show only while Still Good is open.</p>';
return html;
}
function powerScreenHtml() {
return (
'<p class="sheet-lead">Keep the doors closed. Every time you open them, cold air escapes. The food is usually safe for a while. Then you need to check.</p>' +
'<div class="guide-cards">' +
'<div class="guide-card"><span class="guide-card__big">4 hours</span><h3>Fridge, door closed</h3><p>Food in the fridge stays cold for about 4 hours. After that, it can spoil.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">48 hours</span><h3>Full freezer</h3><p>A full freezer keeps food frozen for about 48 hours. A half-full freezer: about 24 hours. Group food together to help it stay cold.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">40°F / 4°C</span><h3>The safety line</h3><p>Throw out food that got warmer than 40°F (4°C) for more than 2 hours. If the fridge food still feels cold like a fridge, it is usually fine.</p></div>' +
"</div>" +
'<h3 class="sheet-sub">Throw it out if it was above 40°F (4°C) for over 2 hours</h3>' +
'<ul class="plain-list">' +
"<li>Cooked rice, pasta, meat, fish and other leftovers</li>" +
"<li>Raw or cooked meat, chicken and fish</li>" +
"<li>Milk, soft cheese, cream and yogurt</li>" +
"<li>Shell eggs that got warm</li>" +
"<li>Cut fruit, cut vegetables, salads and deli meat</li>" +
"<li>Anything that looks, smells or feels wrong. Your nose is not a test.</li>" +
"</ul>" +
'<h3 class="sheet-sub">Safe to keep</h3>' +
'<ul class="plain-list">' +
"<li>Hard cheese, butter and jam</li>" +
"<li>Whole fruit and uncut vegetables</li>" +
"<li>Bread, chips, crackers and nuts</li>" +
"<li>Cans, jars and bottles that were unopened</li>" +
"<li>Frozen food that still has ice crystals or is 40°F (4°C) or colder</li>" +
"</ul>" +
'<p class="sheet-note">When the power comes back, check the temperature. If you are not sure, throw it out. You can refreeze food only if it still has ice crystals or it stayed 40°F (4°C) or colder.</p>' +
'<div class="sheet-actions"><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="guide">Where to keep it</button><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="quiz">Try the quiz</button></div>'
);
}
function guideScreenHtml() {
return (
'<p class="sheet-lead">The main rules in one look: fridge at 40°F (4°C) or below, freezer at 0°F (-18°C) or below, cupboard cool and dry.</p>' +
'<div class="guide-list">' +
'<section class="guide-sec"><h3>' + ICONS.fridge + "Fridge — 40°F (4°C) or below</h3>" +
'<ul class="plain-list">' +
"<li>Milk: until the printed date unopened. 5–7 days after opening.</li>" +
"<li>Eggs: 3–5 weeks from the day you buy them.</li>" +
"<li>Raw meat and fish: 1–2 days, on the bottom shelf.</li>" +
"<li>Cooked leftovers: 3–4 days, in a covered container. Cooked rice: 4–6 days.</li>" +
"<li>Cut fruit and vegetables: 3–4 days, covered.</li>" +
"<li>Opened sauces and jars: follow the label. Most keep about a month.</li>" +
"<li>Put food in the fridge within 2 hours. Above 90°F (32°C), make it 1 hour.</li>" +
"</ul></section>" +
'<section class="guide-sec"><h3>' + ICONS.freezer + "Freezer — 0°F (-18°C) or below</h3>" +
'<ul class="plain-list">' +
"<li>Raw chicken: about 9 months for pieces, 1 year for a whole bird.</li>" +
"<li>Raw meat: 4–12 months for steaks and roasts, 3–4 months for mince.</li>" +
"<li>Cooked meals and leftovers: 2–4 months.</li>" +
"<li>Bread and bagels: up to 3 months, sliced.</li>" +
"<li>Freeze food in small portions. Write the date on the bag.</li>" +
"<li>Thaw in the fridge. You can refreeze meat if it thawed in the fridge and still feels cold.</li>" +
"</ul></section>" +
'<section class="guide-sec"><h3>' + ICONS.room + "Cupboard — cool, dry and dark</h3>" +
'<ul class="plain-list">' +
"<li>Bread and bagels: a sealed bag on the counter. The fridge dries them out.</li>" +
"<li>Whole fruit and vegetables: bananas, tomatoes, potatoes and onions like a cool spot.</li>" +
"<li>Nuts, seeds, honey, oil, soy sauce and syrup: sealed, away from heat.</li>" +
"<li>Cans, jars and unopened bottles: a cool, dry cupboard. Use by the label date.</li>" +
"<li>Once opened, many jars and cans need the fridge. Check the answer card.</li>" +
"</ul></section>" +
"</div>" +
'<div class="sheet-actions"><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="power">Power cut helper</button><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="fridge">My fridge</button></div>'
);
}
const QUIZ = [
{ q: "How long does cooked rice keep in the fridge?", a: ["1 day", "4–6 days", "2 weeks", "Until it smells off"], correct: 1, why: "Cooked rice keeps 4–6 days in the fridge. Cool it fast and keep it covered." },
{ q: "Raw chicken in the fridge. How long until you cook or freeze it?", a: ["1–2 days", "5–7 days", "2 weeks", "1 month"], correct: 0, why: "Raw chicken keeps 1–2 days in the fridge. Freeze it for longer." },
{ q: "A power cut. The fridge door stays closed. How long does food stay cold?", a: ["About 4 hours", "About 24 hours", "About 2 days", "It stays cold until the power returns"], correct: 0, why: "A closed fridge keeps food cold for about 4 hours. Keep the door shut." },
{ q: "Your freezer is full and the power goes out. How long does it stay cold?", a: ["About 4 hours", "About 24 hours", "About 48 hours", "About 1 week"], correct: 2, why: "A full freezer keeps food cold for about 48 hours. A half-full freezer: about 24 hours." },
{ q: "What is the right fridge temperature?", a: ["40°F (4°C) or below", "50°F (10°C)", "60°F (15°C)", "Any cold spot will do"], correct: 0, why: "Keep the fridge at 40°F (4°C) or below, and the freezer at 0°F (-18°C) or below." },
{ q: "Can you refreeze raw meat that thawed in the fridge?", a: ["Yes, if it stayed cold", "No, never", "Only if you cook it first", "Only on a cold day"], correct: 0, why: "Yes, if it thawed in the fridge and still feels cold. Throw it out if it sat out." },
{ q: "Hot food left out on the table. When must it go in the fridge?", a: ["Within 30 minutes", "Within 2 hours", "Within 6 hours", "The next morning"], correct: 1, why: "Put it in the fridge within 2 hours. Above 90°F (32°C), make it 1 hour." },
{ q: "How many times should you reheat leftovers?", a: ["As often as you like", "Once, until steaming hot", "Twice, then throw it out", "Never reheat leftovers"], correct: 1, why: "Reheat once, until steaming hot all the way through." },
{ q: "Food smells fine but was left out overnight. What do you do?", a: ["Eat it, smell is a good test", "Reheat it and eat it", "Throw it out", "Freeze it"], correct: 2, why: "Smell and taste cannot catch every germ. When in doubt, throw it out." },
{ q: "Cream cake and plain cake in the fridge. Which one keeps longer?", a: ["Cream cake", "Plain cake", "Both keep a week", "Neither keeps in the fridge"], correct: 1, why: "A plain cake keeps 5–7 days. A cream or custard cake keeps 2–3 days. Eat the cream cake first." }
];
function quizScreenHtml() {
if (!quizState) quizState = { index: 0, score: 0, picked: -1 };
if (quizState.index >= QUIZ.length) {
const total = QUIZ.length;
const score = quizState.score;
const msg = score === total ? "Perfect score. You know your food safety." : score >= 8 ? "Great score. Your kitchen is in good hands." : score >= 5 ? "Good effort. Read the misses, then try again." : "A good start. Read the why lines, then try again.";
return '<div class="quiz-end"><p class="quiz-score">You got <strong>' + score + " of " + total + "</strong> right.</p><p class=\"sheet-note\">" + msg + "</p>" +
'<div class="sheet-actions"><button class="btn" type="button" data-action="quiz-restart">Try again</button><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="guide">Where to keep it</button></div></div>';
}
const q = QUIZ[quizState.index];
const answered = quizState.picked >= 0;
let html = '<p class="quiz-progress">Question ' + (quizState.index + 1) + " of " + QUIZ.length + " · Score " + quizState.score + "</p>" +
'<h3 class="quiz-q">' + escapeHtml(q.q) + '</h3><div class="quiz-opts">' +
q.a.map(function (opt, i) {
let cls = "quiz-opt";
if (answered) {
if (i === q.correct) cls += " is-right";
else if (i === quizState.picked) cls += " is-wrong";
}
return '<button class="' + cls + '" type="button" data-action="quiz-answer" data-i="' + i + '"' + (answered ? " disabled" : "") + ">" + escapeHtml(opt) + "</button>";
}).join("") + "</div>";
if (answered) {
html += '<p class="quiz-why"><strong>' + (quizState.picked === q.correct ? "Right." : "Not quite.") + "</strong> " + escapeHtml(q.why) + "</p>";
const last = quizState.index === QUIZ.length - 1;
html += '<div class="quiz-next"><button class="btn" type="button" data-action="quiz-next">' + (last ? "See my score" : "Next question") + "</button></div>";
}
return html;
}
const SCREENS = {
fridge: { kicker: "My fridge", title: "What to eat first", render: fridgeScreenHtml },
power: { kicker: "Power cut helper", title: "The fridge is off. Is my food still safe?", render: powerScreenHtml },
guide: { kicker: "One look", title: "Where to keep it", render: guideScreenHtml },
quiz: { kicker: "Food safety quiz", title: "How well do you know your fridge?", render: quizScreenHtml },
settings: { kicker: "Settings", title: "Your key, look and data", render: settingsScreenHtml },
tools: { kicker: "All tools", title: "More help in one place", render: toolsScreenHtml },
favourites: { kicker: "Favourites", title: "Your saved foods", render: favouritesScreenHtml },
history: { kicker: "Recent scans", title: "Your last 20 camera results", render: historyScreenHtml },
shop: { kicker: "To buy", title: "Shopping list", render: shopScreenHtml },
"out-time": { kicker: "Out of the fridge", title: "How long was it out?", render: outTimeScreenHtml },
thaw: { kicker: "Thaw guide", title: "How to thaw food safely", render: thawScreenHtml },
sick: { kicker: "Ate something bad?", title: "What to do next", render: sickScreenHtml },
pets: { kicker: "Pet check", title: "Foods to keep away from dogs and cats", render: petsScreenHtml },
risk: { kicker: "High risk foods", title: "Pregnancy and weak immunity", render: riskScreenHtml },
reheat: { kicker: "Reheat helper", title: "How to reheat food safely", render: reheatScreenHtml },
myths: { kicker: "Food safety myths", title: "15 common myths, one line each", render: mythsScreenHtml },
temps: { kicker: "Fridge and freezer", title: "The right temperatures", render: tempsScreenHtml },
days: { kicker: "Food days", title: "How many days will it keep?", render: foodDaysScreenHtml },
sealed: { kicker: "Sealed container", title: "Sealed food in the fridge", render: sealedScreenHtml },
lunchbox: { kicker: "Packed lunch", title: "Lunchbox food safety", render: lunchboxScreenHtml },
labels: { kicker: "Date labels", title: "Use by and best before", render: labelsScreenHtml },
eatnow: { kicker: "What should I eat?", title: "Pick a safe dish from My fridge", render: eatNowScreenHtml },
leftovers: { kicker: "Leftover makeover", title: "Safe ideas for what you have", render: leftoversScreenHtml },
freezerdiary: { kicker: "Freezer diary", title: "What you froze and when to eat it", render: freezerDiaryScreenHtml },
powertimer: { kicker: "Power cut mode", title: "Timer for a power cut", render: powerTimerScreenHtml },
fridgetemp: { kicker: "Fridge temperature log", title: "Today’s fridge and freezer reading", render: fridgeTempScreenHtml },
mealprep: { kicker: "Meal prep planner", title: "A week of safe meals", render: mealPrepScreenHtml },
canieat: { kicker: "Can I eat this?", title: "A few taps, a clear answer", render: canIEatScreenHtml },
waste: { kicker: "Food waste counter", title: "What you saved from the bin", render: wasteScreenHtml },
thawcheck: { kicker: "Thaw and refreeze", title: "Can I refreeze this?", render: thawCheckScreenHtml },
lunchtimer: { kicker: "Lunchbox timer", title: "When does it stop being safe?", render: lunchTimerScreenHtml },
party: { kicker: "Party and picnic", title: "Food out in the warm", render: partyScreenHtml },
baby: { kicker: "Baby food", title: "Baby food and puree safety", render: babyScreenHtml },
ferment: { kicker: "Ferment and pickle", title: "Home-made pickles and ferments", render: fermentScreenHtml },
mongoliandairy: { kicker: "Mongolian dairy", title: "How Mongolian dairy keeps", render: mongolianDairyScreenHtml },
stacking: { kicker: "Fridge stacking", title: "Where each food should sit", render: stackingScreenHtml },
seasonal: { kicker: "Seasonal food", title: "What is in season this month", render: seasonalScreenHtml },
hacks: { kicker: "Storage hacks", title: "Simple tricks that work", render: hacksScreenHtml },
tastesmell: { kicker: "Taste and smell test", title: "Can you taste to check?", render: tasteSmellScreenHtml },
dailyminute: { kicker: "Daily minute", title: "One tip a day", render: dailyMinuteScreenHtml },
emergency: { kicker: "Emergency card", title: "Fridge off for hours", render: emergencyScreenHtml },
labelmaker: { kicker: "Label maker", title: "Write a label for your box", render: labelMakerScreenHtml },
travel: { kicker: "Food and travel", title: "Food in a car or on a hot day", render: travelScreenHtml },
fridgedash: { kicker: "Fridge dashboard", title: "What is in my fridge now", render: fridgeDashScreenHtml },
reciperatio: { kicker: "Recipe ratio", title: "Safe leftovers and portions", render: recipeRatioScreenHtml }
};
function renderScreen() {
const screen = SCREENS[activeScreen];
if (!screen) return;
els.screenKicker.textContent = screen.kicker;
els.screenTitle.textContent = screen.title;
els.screenBody.innerHTML = screen.render();
}
function openScreen(name) {
if (!SCREENS[name]) return;
closeScanner();
activeScreen = name;
if (name === "settings") {
settingsMsg = "";
lastBackupCode = "";
}
if (name === "quiz") quizState = { index: 0, score: 0, picked: -1 };
renderScreen();
if (typeof els.screenDialog.showModal === "function") {
if (!els.screenDialog.open) els.screenDialog.showModal();
} else {
els.screenDialog.setAttribute("open", "");
}
document.documentElement.classList.add("modal-open");
els.screenBody.scrollTop = 0;
}
function closeScreen() {
if (typeof els.screenDialog.close === "function") {
if (els.screenDialog.open) els.screenDialog.close();
} else {
els.screenDialog.removeAttribute("open");
}
}
function refreshFridgeIfOpen() {
updateFridgeCount();
if (activeScreen === "fridge" && els.screenDialog && els.screenDialog.hasAttribute("open")) {
renderScreen();
}
}
/* ---------- Camera: live scanner, review, photo to Gemini, then the food lookup ---------- */
let cameraBusy = false;
let lastPhoto = null;
const scanner = { open: false, stream: null, facing: "environment", bright: false, base: null, paused: false, mode: "food", barcodeTimer: 0, detecting: false };
function clearCameraNote() {
if (!els.cameraNote) return;
els.cameraNote.hidden = true;
els.cameraNote.innerHTML = "";
}
function setCameraNote(html) {
if (!els.cameraNote) return;
els.cameraNote.innerHTML = html;
els.cameraNote.hidden = false;
}
function getKey() {
try {
return (window.localStorage.getItem(KEY_STORAGE) || "").trim();
} catch (error) {
return "";
}
}
function saveKey(value) {
try {
if (value) window.localStorage.setItem(KEY_STORAGE, value);
else window.localStorage.removeItem(KEY_STORAGE);
return true;
} catch (error) {
return false;
}
}
function getModel() {
try {
return (window.localStorage.getItem(MODEL_STORAGE) || "").trim() || DEFAULT_MODEL;
} catch (error) {
return DEFAULT_MODEL;
}
}
function saveModel(value) {
try {
if (value) window.localStorage.setItem(MODEL_STORAGE, value);
else window.localStorage.removeItem(MODEL_STORAGE);
} catch (error) {
/* Private mode: the default model still works. */
}
}
function openSettings() {
openScreen("settings");
}
function keyHintText() {
return 'Add your free Gemini key in Settings. Tap the gear at the top of the page.';
}
function stopStream() {
if (scanner.stream) {
try { scanner.stream.getTracks().forEach(function (track) { track.stop(); }); } catch (error) { /* already stopped */ }
scanner.stream = null;
}
if (els.scanVideo) {
try { els.scanVideo.srcObject = null; } catch (error) { /* older browsers */ }
}
if (els.scanShutter) els.scanShutter.disabled = true;
}
function stopBarcodeLoop() {
if (scanner.barcodeTimer) {
clearTimeout(scanner.barcodeTimer);
scanner.barcodeTimer = 0;
}
scanner.detecting = false;
}
function updateScannerUi() {
const mode = scanner.mode;
const state = els.scanner.dataset.state;
const titles = { food: "Scan a food", date: "Scan a date", barcode: "Scan a barcode" };
els.scanTitle.textContent = state === "review" ? "Use this photo?" : (titles[mode] || "Scan a food");
els.scanner.querySelectorAll(".scanner__mode[data-scan-mode]").forEach(function (button) {
button.setAttribute("aria-pressed", button.dataset.scanMode === mode ? "true" : "false");
});
if (els.scanKeynote) els.scanKeynote.hidden = !(mode !== "barcode" && state === "live" && !getKey());
if (state === "live") {
const hints = { food: "Center the food, fill the frame", date: "Center the date on the pack, fill the frame", barcode: "Point the camera at the barcode. Hold steady." };
els.scanHint.textContent = hints[mode] || hints.food;
}
const barcode = mode === "barcode" && state === "live";
if (els.scanShutter) els.scanShutter.hidden = barcode;
if (els.scanFileBtn) els.scanFileBtn.hidden = barcode;
}
function setScannerState(state) {
const live = state === "live";
const review = state === "review";
const fallback = state === "fallback";
els.scanner.hidden = false;
els.scanner.dataset.state = state;
if (!live) {
stopStream();
stopBarcodeLoop();
}
els.scanVideo.hidden = !live;
els.scanPreview.hidden = !review;
els.scanGuide.hidden = !live;
els.scanHint.hidden = !live;
els.scanLiveControls.hidden = !live;
els.scanReviewControls.hidden = !review;
els.scanFallback.hidden = !fallback;
if (els.scanBarcodeMsg) els.scanBarcodeMsg.hidden = true;
if (live) els.scanShutter.disabled = true;
updateScannerUi();
document.documentElement.classList.add("modal-open");
scanner.open = true;
}
function closeScanner() {
if (!els.scanner) return;
stopStream();
stopBarcodeLoop();
scanner.open = false;
scanner.paused = false;
scanner.base = null;
els.scanner.hidden = true;
if (!els.screenDialog || !els.screenDialog.open) document.documentElement.classList.remove("modal-open");
if (els.cameraInput) els.cameraInput.value = "";
}
function startStream(facing) {
stopStream();
const constraints = {
audio: false,
video: {
facingMode: facing === "user" ? "user" : { ideal: "environment" },
width: { ideal: 1280 },
height: { ideal: 960 }
}
};
return navigator.mediaDevices.getUserMedia(constraints).then(function (stream) {
if (!scanner.open || els.scanner.dataset.state !== "live") {
stream.getTracks().forEach(function (track) { track.stop(); });
return stream;
}
scanner.stream = stream;
els.scanVideo.srcObject = stream;
const ready = function () {
if (scanner.stream !== stream) return;
if (scanner.mode === "barcode") startBarcodeLoop();
else els.scanShutter.disabled = false;
};
els.scanVideo.onloadedmetadata = ready;
els.scanVideo.onplaying = ready;
const played = els.scanVideo.play();
if (played && played.then) played.then(ready, ready);
else ready();
/* Safety net: never leave the shutter disabled if the stream is slow to start. */
setTimeout(ready, 2200);
if (navigator.mediaDevices.enumerateDevices) {
navigator.mediaDevices.enumerateDevices().then(function (devices) {
const cams = devices.filter(function (device) { return device.kind === "videoinput"; });
if (els.scanSwitch) els.scanSwitch.hidden = cams.length < 2;
}).catch(function () { /* the switch button stays hidden */ });
}
return stream;
});
}
function openCamera() {
if (cameraBusy || scanner.open) return;
if (navigator.onLine === false) {
setCameraNote("You are offline. The camera needs the internet. Type the food instead.");
return;
}
clearCameraNote();
if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) {
els.cameraInput.value = "";
els.cameraInput.click();
return;
}
scanner.facing = "environment";
scanner.bright = false;
scanner.paused = false;
scanner.base = null;
scanner.mode = "food";
setScannerState("live");
startStream(scanner.facing).catch(function () {
if (!scanner.open) return;
setScannerState("fallback");
});
}
function openFilePicker() {
if (!els.cameraInput) return;
els.cameraInput.value = "";
els.cameraInput.click();
}
function fileToImage(file) {
return new Promise(function (resolve, reject) {
const url = URL.createObjectURL(file);
const img = new Image();
img.onload = function () { resolve({ img: img, url: url }); };
img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("decode")); };
img.src = url;
});
}
function captureFrame() {
const video = els.scanVideo;
if (!video || !scanner.open) return;
if (!video.videoWidth) {
els.scanHint.textContent = "The camera is still starting. Wait a second and tap again.";
return;
}
const w0 = video.videoWidth;
const h0 = video.videoHeight;
const scale = Math.min(1, PHOTO_MAX / Math.max(w0, h0));
const w = Math.max(1, Math.round(w0 * scale));
const h = Math.max(1, Math.round(h0 * scale));
const canvas = document.createElement("canvas");
canvas.width = w;
canvas.height = h;
canvas.getContext("2d").drawImage(video, 0, 0, w, h);
scanner.base = canvas;
setScannerState("review");
showReview(false);
}
function reviewCanvas(bright) {
const base = scanner.base;
const canvas = document.createElement("canvas");
canvas.width = base.width;
canvas.height = base.height;
const ctx = canvas.getContext("2d");
if (bright) {
try { ctx.filter = "brightness(1.3) contrast(1.06)"; } catch (error) { /* no filter support: use the normal photo */ }
}
ctx.drawImage(base, 0, 0);
return canvas;
}
function showReview(bright) {
scanner.bright = !!bright;
let url = "";
try { url = reviewCanvas(scanner.bright).toDataURL("image/jpeg", 0.86); } catch (error) { url = ""; }
els.scanPreview.src = url;
els.scanBrighter.textContent = scanner.bright ? "Use normal light" : "Make it brighter";
els.scanBrighter.setAttribute("aria-pressed", scanner.bright ? "true" : "false");
}
/* Encode at about 640 px and step the quality down until the JPEG is under about 120 KB. */
function canvasToJpeg(canvas) {
const qualities = [0.82, 0.72, 0.64, 0.56, 0.48, 0.4, 0.34];
let url = canvas.toDataURL("image/jpeg", 0.82);
for (let i = 0; i < qualities.length; i++) {
url = canvas.toDataURL("image/jpeg", qualities[i]);
const bytes = Math.floor((url.length - url.indexOf(",") - 1) * 3 / 4);
if (bytes <= PHOTO_MAX_BYTES) return url;
}
return url;
}
function usePhoto() {
if (!scanner.base) return;
let dataUrl = "";
try { dataUrl = canvasToJpeg(reviewCanvas(scanner.bright)); } catch (error) { dataUrl = ""; }
const mode = scanner.mode;
closeScanner();
const comma = dataUrl.indexOf(",");
if (comma === -1) {
showPhotoError("unclear", "We could not open that photo. Try taking it again, or type the food instead.");
return;
}
if (mode === "date") handleDateBase64(dataUrl.slice(comma + 1));
else handleBase64(dataUrl.slice(comma + 1));
}
/* One call to Gemini. Resolves with { status, text } so the caller can pick a gentle message. */
function askGemini(base64, key, model, prompt, maxTokens) {
const controller = typeof AbortController === "function" ? new AbortController() : null;
const timer = setTimeout(function () {
if (controller) controller.abort();
}, 25000);
const body = JSON.stringify({
contents: [{ parts: [
{ text: prompt || PHOTO_PROMPT },
{ inline_data: { mime_type: "image/jpeg", data: base64 } }
] }],
generationConfig: { temperature: 0, maxOutputTokens: maxTokens || 160 }
});
return fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent", {
method: "POST",
headers: { "Content-Type": "application/json", "x-goog-api-key": key },
body: body,
signal: controller ? controller.signal : undefined
}).then(function (response) {
clearTimeout(timer);
if (!response.ok) return { status: response.status, text: "" };
return response.json().then(function (data) {
let text = "";
try {
const parts = data.candidates[0].content.parts || [];
text = parts.map(function (part) { return part.text || ""; }).join(" ");
} catch (error) {
text = "";
}
return { status: response.status, text: text };
});
}, function (error) {
clearTimeout(timer);
throw error;
});
}
/* Try the chosen model first. Use the fallback models on 404 or 503. */
function askWithFallback(base64, key, prompt, maxTokens) {
const chosen = getModel();
const models = [chosen].concat(FALLBACK_MODELS.filter(function (name) { return name !== chosen; }));
let index = 0;
function next() {
if (index >= models.length) return Promise.resolve({ status: 503, text: "" });
const model = models[index++];
return askGemini(base64, key, model, prompt, maxTokens).then(function (result) {
if (result.status === 404 || result.status === 503) return next();
return result;
});
}
return next();
}
function cleanFoodName(text) {
let name = String(text || "").split(/\r?\n/)[0] || "";
name = name.replace(/^(?:food(?:\s*name)?|it(?:'s| is)|this is)\s*[:\-]?\s*/i, "");
name = name.replace(/^[\s"'*`\-\d.)]+|[\s"'*`.\-]+$/g, "");
name = name.replace(/\s+/g, " ");
if (name.length > 60) name = name.slice(0, 60).replace(/\s+\S*$/, "");
return name;
}
function isUnclear(name) {
return !name || /^(unknown|no food|not a food|none|n\/a|cannot tell|can't tell|unclear)\b/i.test(name);
}
/* Read the JSON answer from Gemini. Also accept plain text from an older model. */
function parseFoods(text) {
const raw = String(text || "");
let parsed = null;
const start = raw.indexOf("{");
const end = raw.lastIndexOf("}");
if (start !== -1 && end > start) {
try { parsed = JSON.parse(raw.slice(start, end + 1)); } catch (error) { parsed = null; }
}
let list = [];
if (parsed && Array.isArray(parsed.foods)) {
list = parsed.foods.map(function (item) {
const name = cleanFoodName(typeof item === "string" ? item : (item && item.name) || "");
const conf = typeof item === "object" && item ? String(item.confidence || "").toLowerCase() : "";
return { name: name, confidence: /^(high|medium|low)$/.test(conf) ? conf : "" };
});
} else if (parsed && typeof parsed.food === "string") {
list = [{ name: cleanFoodName(parsed.food), confidence: "" }];
} else if (parsed === null && raw.trim()) {
list = raw.split(/\r?\n|;/).map(cleanFoodName).filter(Boolean).slice(0, 3).map(function (name) {
return { name: name, confidence: "" };
});
}
list = list.filter(function (item) { return !isUnclear(item.name); });
const seen = new Set();
const out = [];
list.forEach(function (item) {
const key = item.name.toLowerCase();
if (!seen.has(key)) {
seen.add(key);
out.push(item);
}
});
return out.slice(0, 3);
}
function photoFallbackChips(name) {
return (
'<div class="related related--photo">' +
'<button class="chip" type="button" data-action="focus-search">' + ICONS.search + "Type it instead</button>" +
(name ? '<button class="chip" type="button" data-action="type-instead" data-name="' + escapeHtml(name) + '">Use “' + escapeHtml(name) + '”</button>' : "") +
"</div>"
);
}
function showPhotoError(kind, message, extraHtml) {
clearTimeout(renderTimer);
lastPhoto = null;
const titles = {
nokey: "No camera key yet.",
key: "That camera key did not work.",
busy: "The camera is busy.",
unclear: "We could not read that photo.",
offline: "You are offline.",
net: "The camera could not connect."
};
const labels = {
nokey: "Key needed",
key: "Key problem",
busy: "Camera busy",
unclear: "Photo unclear",
offline: "Offline",
net: "Connection"
};
setCameraNote(escapeHtml(message));
swapIn(idleCard({
pillLabel: labels[kind] || "Camera",
pillIcon: "search",
mark: "?",
title: titles[kind] || "The camera did not work.",
body: message,
hideActions: true,
extra: photoFallbackChips("") + (extraHtml || "")
}));
els.result.scrollIntoView({ block: "start" });
}
function photoHeadHtml(foods, activeIndex) {
const names = foods.map(function (food) { return food.name; }).join(", ");
const active = foods[activeIndex] || foods[0];
const conf = foods.length === 1 && active.confidence ? ' <span class="see-line__conf">(' + escapeHtml(active.confidence) + ")</span>" : "";
let html = '<div class="photo-head"><p class="see-line">' + ICONS.eye + "<span>I see: <strong>" + escapeHtml(names) + "</strong>" + conf + "</span></p>";
if (foods.length > 1) {
html += '<div class="related related--photo photo-pick" aria-label="Foods in your photo">' + foods.map(function (food, index) {
const picked = index === activeIndex;
return '<button class="chip' + (picked ? " is-picked" : "") + '" type="button" data-action="photo-pick" data-index="' + index + '"' + (picked ? ' aria-pressed="true"' : "") + ">" + (picked ? ICONS.check : "") + escapeHtml(food.name) + "</button>";
}).join("") + "</div>";
}
return html + "</div>";
}
function renderPhotoAnswer(foods, activeIndex) {
const index = Math.max(0, Math.min(activeIndex || 0, foods.length - 1));
const active = foods[index];
clearTimeout(renderTimer);
const head = photoHeadHtml(foods, index);
const search = searchFoods(active.name);
if (search.results.length) {
const best = search.results[0];
els.input.value = best.entry.name;
els.clear.hidden = false;
els.hero.classList.add("has-result");
const aboutLeftovers = search.q.indexOf("leftover") !== -1;
const related = aboutLeftovers ? [] : (best.entry.related || []).map(function (name) {
return FOODS.find(function (food) { return food.name === name; });
}).filter(function (food) {
return food && food.kind === "food" && food.id !== best.entry.id;
}).slice(0, 3);
setNote("");
rememberRecent(best.entry.name);
rememberScan(best.entry.id, scanner.mode === "date" ? "date" : "photo");
syncUrl(best.entry.name);
swapIn(head + answerCard(best, related));
els.result.scrollIntoView({ block: "start" });
return;
}
const suggestions = suggestFoods(active.name);
els.input.value = "";
els.clear.hidden = true;
els.hero.classList.add("has-result");
syncUrl("");
setNote("");
swapIn(head + idleCard({
pillLabel: "From your photo",
pillIcon: "search",
mark: "?",
title: "We don’t have “" + active.name + "” in our list.",
body: suggestions.length
? "We think your photo shows this food, but it is not in the list yet. Pick a close food below, or search the list."
: "We think your photo shows this food, but it is not in the list yet. Try a simpler name, or browse the list.",
buttonLabel: "Browse all " + FOOD_COUNT + " foods",
suggestions: suggestions,
suggestionLabel: "Closest foods:",
extra: photoFallbackChips(active.name)
}));
els.result.scrollIntoView({ block: "start" });
}
function handleBase64(base64) {
if (cameraBusy || !base64) return;
if (navigator.onLine === false) {
setCameraNote("You are offline. The camera needs the internet. Type the food instead.");
return;
}
const key = getKey();
if (!key) {
showPhotoError("nokey", "Add your free Gemini key in Settings to read photos. You can still type the food.", '<button class="chip" type="button" data-action="open-screen" data-screen="settings">Open settings</button>');
return;
}
cameraBusy = true;
if (els.cameraBtn) els.cameraBtn.classList.add("is-busy");
clearCameraNote();
clearTimeout(renderTimer);
lastPhoto = null;
swapIn(idleCard({
pillLabel: "Looking at your photo",
mark: "…",
markClass: true,
title: "One moment.",
body: "We are naming the food in your photo, then we will check the list.",
hideActions: true
}));
els.result.scrollIntoView({ block: "start" });
askWithFallback(base64, key).then(function (result) {
cameraBusy = false;
if (els.cameraBtn) els.cameraBtn.classList.remove("is-busy");
const status = result.status;
if (status === 400 || status === 401 || status === 403) {
showPhotoError("key", "That camera key did not work. Check your key in Settings, or type the food instead.", '<button class="chip" type="button" data-action="open-screen" data-screen="settings">Open settings</button>');
return;
}
if (status === 429 || status === 503 || status === 500) {
showPhotoError("busy", "The camera service is busy right now. Try again in a minute, or type the food instead.");
return;
}
if (status < 200 || status >= 300) {
showPhotoError("busy", "The camera could not name this food right now. Type the food instead, or try again.");
return;
}
const foods = parseFoods(result.text);
if (!foods.length) {
showPhotoError("unclear", "We could not tell what food is in this photo. Try a closer photo in good light, or type the food instead.");
return;
}
lastPhoto = foods;
renderPhotoAnswer(foods, 0);
}).catch(function (error) {
cameraBusy = false;
if (els.cameraBtn) els.cameraBtn.classList.remove("is-busy");
if (navigator.onLine === false) {
showPhotoError("offline", "You are offline. The camera needs the internet. Type the food instead.");
} else if (error && error.name === "AbortError") {
showPhotoError("busy", "That took too long. Check your connection and try again, or type the food instead.");
} else {
showPhotoError("net", "The camera could not reach the internet. Check your connection and try again, or type the food instead.");
}
});
}
function refreshSettings() {
if (els.keyInput) els.keyInput.value = "";
if (els.modelInput) els.modelInput.value = getModel();
if (els.keyStatus) els.keyStatus.textContent = getKey() ? "A key is saved on this phone." : "";
}
/* ---------- Voice search ---------- */
let recognizer = null;
let listening = false;
function setupVoice() {
const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!Speech || !els.voiceBtn) return;
els.voiceBtn.hidden = false;
els.voiceBtn.addEventListener("click", function () {
if (listening) {
try { recognizer.stop(); } catch (error) { /* ignore */ }
return;
}
if (navigator.onLine === false) {
setCameraNote("Voice search needs the internet. Type the food instead.");
return;
}
try {
recognizer = new Speech();
} catch (error) {
setCameraNote("Voice search did not start. Type the food instead.");
return;
}
recognizer.lang = "en-US";
recognizer.interimResults = false;
recognizer.maxAlternatives = 1;
listening = true;
els.voiceBtn.classList.add("is-listening");
els.voiceBtn.setAttribute("aria-pressed", "true");
clearCameraNote();
recognizer.onresult = function (event) {
let words = "";
try { words = String(event.results[0][0].transcript || "").replace(/[.?!]+$/, "").trim(); } catch (error) { words = ""; }
listening = false;
els.voiceBtn.classList.remove("is-listening");
els.voiceBtn.setAttribute("aria-pressed", "false");
if (words) {
setQuery(words, { scroll: true });
} else {
setCameraNote("I did not hear a food. Tap the mic and try again, or type it.");
}
};
recognizer.onerror = function (event) {
const code = event && event.error;
setCameraNote(
code === "not-allowed" || code === "service-not-allowed"
? "The microphone is blocked for this page. Allow it in your browser settings, or type the food."
: code === "no-speech"
? "I did not hear anything. Tap the mic and try again, or type the food."
: code === "network"
? "Voice search needs the internet. Type the food instead."
: "Voice search did not work. Type the food instead."
);
};
recognizer.onend = function () {
listening = false;
els.voiceBtn.classList.remove("is-listening");
els.voiceBtn.setAttribute("aria-pressed", "false");
};
try { recognizer.start(); } catch (error) {
listening = false;
els.voiceBtn.classList.remove("is-listening");
setCameraNote("Voice search did not start. Type the food instead.");
}
});
}
/* ---------- Fridge panel inside the answer card ---------- */
function openFridgePanel(answerEl) {
const panel = answerEl.querySelector(".fridge-panel");
if (!panel) return;
panel.hidden = false;
panel.innerHTML =
'<div class="fridge-panel__form">' +
'<label class="fridge-panel__label" for="fridge-date">What day did you open it or cook it?</label>' +
'<input class="settings__input" id="fridge-date" type="date" value="' + todayStr() + '" max="' + todayStr() + '">' +
'<div class="fridge-panel__btns"><button class="btn btn--sm" type="button" data-action="fridge-save">Save to My fridge</button><button class="btn btn--sm btn--ghost" type="button" data-action="fridge-cancel">Cancel</button></div>' +
"</div>";
const dateInput = panel.querySelector("#fridge-date");
if (dateInput && dateInput.focus) {
try { dateInput.focus({ preventScroll: true }); } catch (error) { /* ignore */ }
}
}
function saveFromPanel(answerEl, panel) {
const food = findFood(answerEl.dataset.food);
if (!food) return;
const dateInput = panel.querySelector("#fridge-date");
let date = dateInput && dateInput.value ? dateInput.value : todayStr();
if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > todayStr()) date = todayStr();
const item = addFridgeItem(food.id, date, "opened");
panel.hidden = false;
panel.innerHTML = fridgeDoneHtml(item);
showToast("Saved to My fridge.");
}
function saveCookedNow(answerEl) {
const food = findFood(answerEl.dataset.food);
const panel = answerEl.querySelector(".fridge-panel");
if (!food || !panel) return;
const item = addFridgeItem(food.id, todayStr(), "cooked");
panel.hidden = false;
panel.innerHTML = fridgeDoneHtml(item);
showToast("Saved: cooked today.");
}
function setItemReminder(itemId, days) {
const list = loadFridge();
const item = list.find(function (it) { return it.id === itemId; });
if (!item) return null;
item.reminderDays = days === "" || days == null ? null : Number(days);
item.notifiedOn = "";
saveFridge(list);
if (item.reminderDays != null && typeof Notification !== "undefined" && Notification.permission === "default") {
try {
const asked = Notification.requestPermission();
if (asked && asked.then) asked.then(refreshFridgeIfOpen, function () {});
} catch (error) { /* no prompt available */ }
}
return item;
}
/* ============================================================
New in 1.5.0: settings, home cards, favourites, history,
freezer list, shopping list, backup, text size, date scan,
barcode scan, report and the help screens.
============================================================ */
let settingsMsg = "";
let lastBackupCode = "";
function readJson(key, fallback) {
try {
const raw = window.localStorage.getItem(key);
if (!raw) return fallback;
const val = JSON.parse(raw);
return val == null ? fallback : val;
} catch (error) {
return fallback;
}
}
function writeJson(key, val) {
try {
window.localStorage.setItem(key, JSON.stringify(val));
return true;
} catch (error) {
return false;
}
}
function isScreenOpen() {
return !!(els.screenDialog && (els.screenDialog.open || els.screenDialog.hasAttribute("open")));
}
/* ---------- Favourites ---------- */
function loadFavs() {
const list = readJson(FAV_KEY, []);
if (!Array.isArray(list)) return [];
return list.filter(function (id, i) { return typeof id === "string" && list.indexOf(id) === i && findFood(id); });
}
function isFav(id) {
return loadFavs().indexOf(id) !== -1;
}
function toggleFav(id) {
if (!findFood(id)) return false;
const list = loadFavs();
const at = list.indexOf(id);
if (at === -1) list.unshift(id); else list.splice(at, 1);
writeJson(FAV_KEY, list);
renderFavChips();
return at === -1;
}
function renderFavChips() {
if (!els.favPopular) return;
const favs = loadFavs().map(function (id) { return findFood(id); }).filter(Boolean);
if (!favs.length) { els.favPopular.hidden = true; els.favPopular.innerHTML = ""; return; }
els.favPopular.hidden = false;
els.favPopular.innerHTML = favs.map(function (food) {
return '<button class="chip" type="button" data-query="' + escapeHtml(food.name) + '"><span class="chip__emoji" aria-hidden="true">' + food.emoji + '</span>' + escapeHtml(food.name) + '</button>';
}).join("");
}
function renderFirstHint() {
if (!els.firstHint) return;
let seen = false;
try { seen = window.localStorage.getItem("still-good:first-hint-seen") === "1"; } catch (error) { /* ignore */ }
if (seen) { els.firstHint.hidden = true; return; }
els.firstHint.hidden = false;
try { window.localStorage.setItem("still-good:first-hint-seen", "1"); } catch (error) { /* ignore */ }
}
/* ---------- Recent scans (last 20 camera results) ---------- */
function rawScans() {
const list = readJson(SCANS_KEY, []);
if (!Array.isArray(list)) return [];
return list.filter(function (it) { return it && typeof it.name === "string" && it.name; }).slice(0, 20);
}
function rememberScan(foodId, mode, name) {
const food = foodId ? findFood(foodId) : null;
const label = food ? food.name : String(name || "").trim();
if (!label) return;
let list = rawScans().filter(function (it) { return !(it.name === label && it.mode === mode); });
list.unshift({ name: label, foodId: food ? food.id : "", mode: mode || "photo", at: Date.now() });
writeJson(SCANS_KEY, list.slice(0, 20));
}
function getScans() {
return rawScans().map(function (it) {
const food = it.foodId ? findFood(it.foodId) : FOODS.find(function (f) { return f.name === it.name; });
const modeLabel = it.mode === "date" ? "Date scan" : it.mode === "barcode" ? "Barcode" : "Photo";
return { name: it.name, query: food ? food.name : it.name, emoji: food ? food.emoji : "🍽️", modeLabel: modeLabel, at: it.at || Date.now() };
});
}
/* ---------- Freezer list ---------- */
function loadFreezer() {
const list = readJson(FREEZER_KEY, []);
if (!Array.isArray(list)) return [];
return list.filter(function (it) { return it && it.id && it.foodId; });
}
function saveFreezer(list) {
writeJson(FREEZER_KEY, list);
}
function freezerSectionHtml() {
const rows = loadFreezer().map(function (item) { return { item: item, food: findFood(item.foodId) }; }).filter(function (row) { return row.food; });
let html = '<div class="fridge-head"><h3 class="sheet-sub">In the freezer (' + rows.length + ')</h3></div>';
if (!rows.length) return html + '<p class="sheet-note">Nothing in the freezer list yet. Tap “Freeze it” on a saved food to move it here.</p>';
html += '<ul class="fridge-list fridge-list--freezer">' + rows.map(function (row) {
const frozen = formatDay(parseDateStr(row.item.frozenAt) || Date.now());
return '<li class="fridge-item fridge-item--frozen">' +
'<span class="fridge-item__emoji" aria-hidden="true">' + row.food.emoji + '</span>' +
'<div class="fridge-item__main">' +
'<strong class="fridge-item__name">' + escapeHtml(row.food.name) + '</strong>' +
'<span class="fridge-item__meta">Frozen ' + escapeHtml(frozen) + '</span>' +
'<span class="fridge-item__time">Freezer: ' + escapeHtml(row.food.freezer || "Check the date on the pack.") + '</span>' +
'<div class="fridge-item__acts"><button class="fridge-item__act" type="button" data-action="freezer-del" data-id="' + escapeHtml(row.item.id) + '">' + ICONS.check + 'Use it / remove</button></div>' +
'</div></li>';
}).join('') + '</ul>';
return html;
}
/* ---------- Shopping list (To buy) ---------- */
function loadShop() {
const list = readJson(SHOP_KEY, []);
if (!Array.isArray(list)) return [];
return list.filter(function (it) { return it && it.id && typeof it.text === "string"; });
}
function addShopItem(text) {
const clean = String(text || "").trim().slice(0, 60);
if (!clean) return false;
const list = loadShop();
if (list.some(function (it) { return it.text.toLowerCase() === clean.toLowerCase() && !it.done; })) return false;
list.push({ id: "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), text: clean, done: false });
writeJson(SHOP_KEY, list);
renderHomeCards();
return true;
}
/* ---------- Text size ---------- */
function textPref() {
try {
return window.localStorage.getItem(TEXT_KEY) === "big" ? "big" : "normal";
} catch (error) {
return "normal";
}
}
function applyTextSize(pref) {
const big = pref === "big";
if (big) document.documentElement.dataset.text = "big";
else delete document.documentElement.dataset.text;
document.querySelectorAll("[data-text-set]").forEach(function (button) {
button.setAttribute("aria-pressed", button.dataset.textSet === (big ? "big" : "normal") ? "true" : "false");
});
}
function setTextPref(pref) {
const value = pref === "big" ? "big" : "normal";
try {
window.localStorage.setItem(TEXT_KEY, value);
} catch (error) {
/* Private mode: the choice still applies for this visit. */
}
applyTextSize(value);
}
/* ---------- Food notes: pets, high risk, reheat, signs of spoilage ---------- */
function petDanger(food) {
if (food.kind === "check") return "";
const name = food.normName || normalizeText(food.name);
if (/chocolate/.test(name)) return "Chocolate is toxic to dogs and cats.";
if (/grape|raisin|currant/.test(name)) return "Grapes and raisins can cause kidney failure in dogs, even in small amounts.";
if (/onion|garlic|chive|leek|shallot/.test(name)) return "Onions and garlic damage red blood cells in dogs and cats, cooked or raw.";
if (/xylitol|sugar free|sugarfree/.test(name)) return "Xylitol, a sweetener in some sugar-free foods, is very dangerous for dogs.";
if (/bone/.test(name)) return "Cooked bones can split and block or pierce a pet’s gut.";
if (/wine|beer|alcohol|liquor|rum|vodka|airag|kumis|kombucha/.test(name)) return "Alcohol is harmful to dogs and cats, even in small amounts.";
if (/coffee|tea|espresso|latte|cappuccino|energy drink|cola/.test(name)) return "Caffeine can cause a fast heartbeat and fits in dogs and cats.";
if (/yeast|bread dough|pizza dough|cookie dough|pastry dough|raw dough/.test(name)) return "Raw yeast dough rises in the stomach and makes alcohol. Keep it away from pets.";
return "";
}
function riskNote(food) {
if (food.kind === "check") return "";
const name = food.normName || normalizeText(food.name);
if (/^deli meat$|deli salad|lunch meat|cold cuts|sliced meat/.test(name)) return "Deli meat can carry listeria. Heat it until steaming hot if you are pregnant or have a weak immune system.";
if (/soft cheese|cream cheese|cottage cheese|moldy soft cheese|cheesecake|brie|camembert|blue cheese|feta|ricotta|quark|labneh|byaslag/.test(name)) return "Soft cheese can carry listeria unless the label says it is made from pasteurised milk.";
if (/^raw fish$|sushi|smoked salmon|smoked fish|smoked mackerel|smoked trout|raw shellfish|oyster/.test(name)) return "Raw, smoked or cured fish can carry parasites or listeria. Cook it until steaming hot.";
if (/^eggs$|soft boiled|raw egg|mayonnaise|egg salad|deli salad|hollandaise|mousse|tiramisu/.test(name)) return "Eggs and foods made with raw egg: cook eggs until the white and yolk are firm.";
if (/^milk$|^raw milk$|unpasteuri/.test(name)) return "Use pasteurised milk. Unpasteurised (raw) milk can carry listeria, salmonella and E. coli.";
return "";
}
function reheatNote(food) {
return "Heat to 74°C (165°F) all the way through. Stir halfway. Reheat once only.";
}
function badCue(food) {
if (food.kind === "check") return "";
const name = food.normName || normalizeText(food.name);
if (/^raw chicken|^raw meat|^ground meat|^sausages|^raw fish|^shrimp|^crab/.test(name)) return "A slimy or sticky feel, a sour or ammonia smell, or a grey, green or dull colour.";
if (/fish|shrimp|salmon|tuna|sushi/.test(name)) return "A sharp fishy or ammonia smell, a slimy feel, or dull, sunken eyes.";
if (/milk|buttermilk|formula|egg nog|kefir|airag|tarag|kumis|lassi/.test(name)) return "A sour smell, lumps or a thick texture. Fresh milk pours smoothly.";
if (/yogurt|sour cream|cream$|custard|pudding|skyr|labneh|kurut/.test(name)) return "A sour or beery smell, mold, pink or green colour, or thin watery liquid on top.";
if (/cheese|paneer|curd|aaruul|eezgii|aarts|kurut|halloumi|feta|mozzarella|brie|ricotta|byaslag/.test(name)) return "Mold, a sour or ammonia smell, a slimy rind, or a swollen pack.";
if (/egg/.test(name)) return "Cracked or leaking shells, a sulfur smell, or a slimy feel.";
if (/jerky|biltong|borts|salami|prosciutto|pastirma/.test(name)) return "Mold, a damp or sticky surface, a rancid or sour smell, or a slimy feel.";
if (/rice|pasta|pizza|soup|leftover|noodles|curry|stew|chicken|turkey|duck|meat|bacon|ham|hot dog|burrito|lasagna|casserole|quiche|taco|meatball|chili|dumpling|buuz|khuushuur|tsuivan|khorkhog|khuurga|bodog|bansh|momo|pierogi|pelmeni|khinkali|jiaozi|manti|samosa|empanada|tamale|paella|risotto|biryani|pilaf|plov|jollof|goreng|jambalaya|congee|pho|borscht|tom yum|minestrone|chowder|goulash|tagine|gumbo|rendang|adobo|tteokbokki|bibimbap|kimbap|shakshuka|bolognese|carbonara|pad thai|stuffed|dolma|falafel|tempura|schnitzel|shashlik|skewer|shul|mak|pot pie|chana|masala|fish and chips|fish chips/.test(name)) return "A sour smell, a slimy feel, grey or green colour, or any mold. Reheating does not make it safe.";
if (/bread|bagel|tortilla|muffin|pancake|waffle|doughnut|cake|pie|boortsog|ul boov|gambir|naan|pita|baguette|brioche|cornbread|injera|focaccia|arepa|crumpet|dosa|idli|brownie|croissant|cinnamon/.test(name)) return "Blue, green, black or pink mold, a sour smell, or a sticky wet spot.";
if (/berry|berries|apple|orange|banana|grape|melon|fruit|pineapple|avocado|smoothie|juice|mango|pear|kiwi|plum|cherr|pomegranate|apricot|fig|papaya/.test(name)) return "Soft brown spots, mold, a slimy skin, or a fermented smell. Throw out cut fruit left out over 2 hours.";
if (/salad|spinach|lettuce|greens|vegetable|tomato|mushroom|coleraw|coleslaw|hummus|guacamole|salsa|dips|cabbage|carrot|broccoli|cauliflower|corn|peas|beans|onion|garlic|pumpkin|beetroot|beets|sweet potato/.test(name)) return "Wilted slimy leaves, brown or black spots, mold, or a sour smell.";
if (/nuts|peanut|seed|oil$|olive oil/.test(name)) return "A bitter or paint-like smell (rancid oil), mold, or a musty taste.";
if (/jam|ketchup|mustard|sauce|pickle|olive|pesto|paste|salsa|dressing|honey|syrup|kimchi|sauerkraut|gochujang|tahini|kombucha|gherkin/.test(name)) return "Mold on top or inside, bubbles, a sour or fermented smell, or a leaking or swollen lid.";
if (/soda|tea|coffee|water|juice/.test(name)) return "Mold, bubbles where there should be none, or a strange sour smell.";
if (/chips|cracker|cereal|popcorn|cookie|candy|chocolate|popsicle|honey|syrup|baklava|halva|delight|mochi|dango|gulab|flan|tiramisu|panna cotta/.test(name)) return "Mold, a stale or soft texture, a rancid smell, or insects in the pack.";
return "Mold, a sour or rotten smell, a slimy or sticky feel, or a change in colour. Smell is not a test.";
}
/* ---------- Home cards: Eat first and To buy ---------- */
function eatFirstRow() {
const now = Date.now();
const rows = loadFridge().map(function (item) {
return { item: item, food: findFood(item.foodId), info: fridgeInfo(item, now) };
}).filter(function (row) { return row.food; });
rows.sort(function (a, b) {
return (a.info.sortKey - b.info.sortKey) || (b.item.addedAt - a.item.addedAt);
});
return rows[0] || null;
}
function eatFirstWhen(info) {
if (info.left === null) return "check the date";
if (info.left < 0) return "throw out now";
if (info.left === 0) return "today";
if (info.left === 1) return "tomorrow";
return "in " + info.left + " days";
}
function renderHomeCards() {
if (!els.homeCards) return;
const row = eatFirstRow();
const shop = loadShop();
const left = shop.filter(function (it) { return !it.done; });
let html = "";
if (row) {
html += '<button class="home-card home-card--eat home-card--' + (row.info.tone || "plain") + '" type="button" data-action="open-screen" data-screen="fridge">' +
'<span class="home-card__icon" aria-hidden="true">' + row.food.emoji + '</span>' +
'<span class="home-card__text"><span class="home-card__tag">Eat first</span>' +
'<strong class="home-card__title">' + escapeHtml(row.food.name) + ", " + escapeHtml(eatFirstWhen(row.info)) + '</strong>' +
'<span class="home-card__sub">' + escapeHtml(row.info.label) + " · My fridge</span></span></button>";
}
html += '<button class="home-card home-card--shop" type="button" data-action="open-screen" data-screen="shop">' +
'<span class="home-card__icon" aria-hidden="true">' + ICONS.cart + '</span>' +
'<span class="home-card__text"><span class="home-card__tag">To buy</span>' +
'<strong class="home-card__title">' + (left.length ? escapeHtml(left.length + " item" + (left.length === 1 ? "" : "s")) + (left[0] ? " · " + escapeHtml(left[0].text) : "") : "Nothing on the list") + '</strong>' +
'<span class="home-card__sub">Tap to open your shopping list</span></span></button>';
els.homeCards.innerHTML = html;
}
/* ---------- Backup and restore ---------- */
function encodeBackup(obj) {
return BACKUP_PREFIX + btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
}
function decodeBackup(code) {
const clean = String(code || "").replace(/\s+/g, "");
if (clean.indexOf(BACKUP_PREFIX) !== 0) throw new Error("prefix");
const json = decodeURIComponent(escape(atob(clean.slice(BACKUP_PREFIX.length))));
const data = JSON.parse(json);
if (!data || typeof data !== "object") throw new Error("bad");
return data;
}
function makeBackup() {
return encodeBackup({
app: "still-good",
v: 1,
made: new Date().toISOString(),
fridge: loadFridge(),
freezer: loadFreezer(),
favourites: loadFavs(),
scans: rawScans(),
shop: loadShop()
});
}
function restoreBackup(code) {
const data = decodeBackup(code);
if (!Array.isArray(data.fridge) && !Array.isArray(data.favourites) && !Array.isArray(data.scans)) throw new Error("empty");
const fridge = Array.isArray(data.fridge) ? data.fridge.filter(function (it) { return it && it.id && it.foodId && findFood(it.foodId); }) : [];
const freezer = Array.isArray(data.freezer) ? data.freezer.filter(function (it) { return it && it.id && it.foodId && findFood(it.foodId); }) : [];
const favs = Array.isArray(data.favourites) ? data.favourites.filter(function (id) { return typeof id === "string" && findFood(id); }) : [];
const scans = Array.isArray(data.scans) ? data.scans.filter(function (it) { return it && typeof it.name === "string" && it.name; }).slice(0, 20) : [];
const shop = Array.isArray(data.shop) ? data.shop.filter(function (it) { return it && it.id && typeof it.text === "string"; }) : [];
saveFridge(fridge);
writeJson(FREEZER_KEY, freezer);
writeJson(FAV_KEY, favs);
writeJson(SCANS_KEY, scans);
writeJson(SHOP_KEY, shop);
updateFridgeCount();
renderHomeCards();
return { fridge: fridge.length, freezer: freezer.length, favourites: favs.length, scans: scans.length };
}
function clearMyData() {
[FRIDGE_KEY, FREEZER_KEY, FAV_KEY, SCANS_KEY, SHOP_KEY, RECENT_KEY].forEach(function (key) {
try { window.localStorage.removeItem(key); } catch (error) { /* ignore */ }
});
updateFridgeCount();
renderHomeCards();
}
/* ---------- Share the app and report a wrong answer ---------- */
function shareApp() {
const text = "Is it still good? Check food in plain English: " + APP_URL;
if (navigator.share) {
navigator.share({ title: "Still Good", text: text, url: APP_URL }).catch(function () {});
return;
}
copyText(APP_URL).then(function () {
showToast("App link copied. Share it with anyone.");
}, function () {
showToast("Copy this link: " + APP_URL);
});
}
function reportWrong(button) {
const card = button.closest(".answer");
let name = "";
if (card && card.dataset.food) {
const food = findFood(card.dataset.food);
if (food) name = food.name;
}
if (!name && card) {
const title = card.querySelector(".answer__title");
if (title) name = title.textContent.trim();
}
if (!name) name = els.input.value.trim() || (lastPhoto && lastPhoto[0] ? lastPhoto[0].name : "") || "Unknown food";
const hintNode = card ? card.querySelector(".answer__hint") : null;
const said = hintNode ? hintNode.textContent.trim() : "";
const subject = "Still Good: wrong answer for " + name;
const body = "Food: " + name + "\nWhat the app said: " + said + "\nPage: " + window.location.href + "\n\nWhat is wrong:\n";
const mail = "mailto:" + REPORT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
let left = false;
const onBlur = function () { left = true; };
window.addEventListener("blur", onBlur, { once: true });
try { window.location.href = mail; } catch (error) { /* no mail app */ }
setTimeout(function () {
window.removeEventListener("blur", onBlur);
if (document.hidden || left) return;
copyText(subject + "\n" + body).then(function () {
showToast("No mail app opened. Report copied. Send it to " + REPORT_EMAIL + ".");
}, function () {
showToast("No mail app opened. Send a note to " + REPORT_EMAIL + ".");
});
}, 900);
}
/* ---------- Scan a date ---------- */
function longDate(ms) {
try {
return new Date(ms).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
} catch (error) {
return new Date(ms).toDateString();
}
}
function dateVerdict(diff) {
if (diff > 0) return "Still good for " + diff + " more day" + (diff === 1 ? "" : "s");
if (diff === 0) return "Expires today";
return "Expired " + (-diff) + " day" + (diff === -1 ? "" : "s") + " ago";
}
function parseDateAnswer(text) {
const raw = String(text || "");
let parsed = null;
const start = raw.indexOf("{");
const end = raw.lastIndexOf("}");
if (start !== -1 && end > start) {
try { parsed = JSON.parse(raw.slice(start, end + 1)); } catch (error) { parsed = null; }
}
let food = "";
let date = "";
if (parsed && typeof parsed === "object") {
food = cleanFoodName(parsed.food || parsed.name || "");
date = String(parsed.date || "").replace(/[./]/g, "-");
} else {
const m = /(\d{4})-(\d{2})-(\d{2})/.exec(raw);
if (m) date = m[0];
}
if (!parseDateStr(date)) date = "";
if (isUnclear(food) || /^(unknown|cannot tell|can't tell|no food)$/i.test(food)) food = "";
return { food: food, date: date };
}
function renderDateAnswer(foodName, dateStr) {
const dateMs = parseDateStr(dateStr);
const diff = dayDiff(dateMs, Date.now());
const tone = diff < 0 ? "toss" : diff <= 1 ? "soon" : "eat";
const head = '<div class="photo-head"><p class="see-line">' + ICONS.calendar + '<span>I see: <strong>' + escapeHtml(foodName || "a date on the pack") + '</strong>' + (foodName ? ' <span class="see-line__conf">(' + escapeHtml(longDate(dateMs)) + ')</span>' : "") + "</span></p></div>";
const banner = '<div class="date-banner date-banner--' + tone + '"><strong>' + escapeHtml(dateVerdict(diff)) + '</strong><span>Date on the pack: ' + escapeHtml(longDate(dateMs)) + ". Today is " + escapeHtml(longDate(Date.now())) + ".</span></div>";
clearTimeout(renderTimer);
els.hero.classList.add("has-result");
els.clear.hidden = true;
setNote("");
if (foodName) {
const search = searchFoods(foodName);
if (search.results.length) {
const best = search.results[0];
els.input.value = best.entry.name;
els.clear.hidden = false;
const related = (best.entry.related || []).map(function (name) {
return FOODS.find(function (food) { return food.name === name; });
}).filter(function (food) {
return food && food.kind === "food" && food.id !== best.entry.id;
}).slice(0, 3);
rememberRecent(best.entry.name);
rememberScan(best.entry.id, "date");
syncUrl(best.entry.name);
swapIn(banner + head + answerCard(best, related));
els.result.scrollIntoView({ block: "start" });
return;
}
const suggestions = suggestFoods(foodName);
els.input.value = "";
syncUrl("");
swapIn(banner + head + idleCard({
pillLabel: "Date scanned",
pillIcon: "search",
mark: "?",
title: "We don’t have “" + foodName + "” in our list.",
body: "We read the date on the pack, but could not match the food name. Pick a close food below, or search the list.",
buttonLabel: "Browse all " + FOOD_COUNT + " foods",
suggestions: suggestions,
suggestionLabel: "Closest foods:",
extra: photoFallbackChips(foodName)
}));
rememberScan("", "date", foodName);
els.result.scrollIntoView({ block: "start" });
return;
}
els.input.value = "";
syncUrl("");
swapIn(banner + head + idleCard({
pillLabel: "Date scanned",
pillIcon: "search",
mark: "?",
title: "We read the date, but not the food name.",
body: "Type the food name in the box to see its normal answer card. The date on the pack is " + longDate(dateMs) + ".",
hideActions: true
}));
els.result.scrollIntoView({ block: "start" });
}
function handleDateBase64(base64) {
if (cameraBusy || !base64) return;
if (navigator.onLine === false) {
setCameraNote("You are offline. The camera needs the internet. Type the food instead.");
return;
}
const key = getKey();
if (!key) {
showPhotoError("nokey", "Add your free Gemini key in Settings to read dates. You can still type the food.", '<button class="chip" type="button" data-action="open-screen" data-screen="settings">Open settings</button>');
return;
}
cameraBusy = true;
if (els.cameraBtn) els.cameraBtn.classList.add("is-busy");
clearCameraNote();
clearTimeout(renderTimer);
lastPhoto = null;
swapIn(idleCard({
pillLabel: "Reading the date",
mark: "…",
markClass: true,
title: "One moment.",
body: "We are reading the date on the pack, then we will check it against today.",
hideActions: true
}));
els.result.scrollIntoView({ block: "start" });
askWithFallback(base64, key, DATE_PROMPT, 120).then(function (result) {
cameraBusy = false;
if (els.cameraBtn) els.cameraBtn.classList.remove("is-busy");
const status = result.status;
if (status === 400 || status === 401 || status === 403) {
showPhotoError("key", "That camera key did not work. Check your key in Settings, or type the food instead.", '<button class="chip" type="button" data-action="open-screen" data-screen="settings">Open settings</button>');
return;
}
if (status === 429 || status === 503 || status === 500) {
showPhotoError("busy", "The camera service is busy right now. Try again in a minute, or type the food instead.");
return;
}
if (status < 200 || status >= 300) {
showPhotoError("busy", "The camera could not read this date right now. Type the food instead, or try again.");
return;
}
const parsed = parseDateAnswer(result.text);
if (!parsed.date) {
showPhotoError("unclear", "We could not read a date in that photo. Move closer to the printed date, use good light, and try again. Or type the food instead.");
return;
}
renderDateAnswer(parsed.food, parsed.date);
}).catch(function (error) {
cameraBusy = false;
if (els.cameraBtn) els.cameraBtn.classList.remove("is-busy");
if (navigator.onLine === false) {
showPhotoError("offline", "You are offline. The camera needs the internet. Type the food instead.");
} else if (error && error.name === "AbortError") {
showPhotoError("busy", "That took too long. Check your connection and try again, or type the food instead.");
} else {
showPhotoError("net", "The camera could not reach the internet. Check your connection and try again, or type the food instead.");
}
});
}
/* ---------- Scan a barcode ---------- */
function barcodeShowMsg(title, note) {
stopStream();
stopBarcodeLoop();
if (els.scanPreview) els.scanPreview.hidden = true;
els.scanVideo.hidden = true;
els.scanGuide.hidden = true;
els.scanHint.hidden = true;
els.scanLiveControls.hidden = true;
els.scanReviewControls.hidden = true;
els.scanFallback.hidden = true;
if (els.scanKeynote) els.scanKeynote.hidden = true;
if (els.scanBarcodeMsg) els.scanBarcodeMsg.hidden = false;
if (els.scanBarcodeTitle) els.scanBarcodeTitle.textContent = title;
if (els.scanBarcodeNote) els.scanBarcodeNote.textContent = note;
els.scanTitle.textContent = "Scan a barcode";
els.scanner.querySelectorAll(".scanner__mode[data-scan-mode]").forEach(function (button) {
button.setAttribute("aria-pressed", button.dataset.scanMode === "barcode" ? "true" : "false");
});
scanner.open = true;
document.documentElement.classList.add("modal-open");
}
function startBarcodeLoop() {
stopBarcodeLoop();
if (!("BarcodeDetector" in window)) return;
let detector;
try {
detector = new window.BarcodeDetector({ formats: ["ean_13", "ean_8", "upc_a", "upc_e", "code_128", "code_39"] });
} catch (error) {
try {
detector = new window.BarcodeDetector();
} catch (error2) {
if (scanner.open && scanner.mode === "barcode") barcodeShowMsg("This browser cannot scan barcodes.", "Use Scan a food, Scan a date, or type the food instead.");
return;
}
}
scanner.detecting = true;
const tick = function () {
if (!scanner.open || scanner.mode !== "barcode" || els.scanner.dataset.state !== "live") {
scanner.detecting = false;
return;
}
const video = els.scanVideo;
if (video && video.readyState >= 2 && video.videoWidth) {
detector.detect(video).then(function (codes) {
if (!scanner.open || scanner.mode !== "barcode") {
scanner.detecting = false;
return;
}
const hit = codes && codes[0] && codes[0].rawValue ? String(codes[0].rawValue).trim() : "";
if (hit) {
scanner.detecting = false;
scanner.barcodeTimer = 0;
handleBarcode(hit);
return;
}
scanner.barcodeTimer = setTimeout(tick, 350);
}).catch(function () {
if (scanner.detecting) scanner.barcodeTimer = setTimeout(tick, 600);
});
} else {
scanner.barcodeTimer = setTimeout(tick, 250);
}
};
scanner.barcodeTimer = setTimeout(tick, 300);
}
function setScanMode(mode) {
if (!scanner.open) return;
if (mode !== "food" && mode !== "date" && mode !== "barcode") return;
const prev = scanner.mode;
const state = els.scanner.dataset.state;
scanner.mode = mode;
scanner.base = null;
scanner.paused = false;
stopBarcodeLoop();
if (mode === "barcode") {
if (navigator.onLine === false) {
barcodeShowMsg("Barcode scan needs the internet.", "Turn on the internet and try again, or use Scan a food or Scan a date.");
return;
}
if (!("BarcodeDetector" in window)) {
barcodeShowMsg("This browser cannot scan barcodes.", "Use Scan a food, Scan a date, or type the food instead.");
return;
}
setScannerState("live");
startStream(scanner.facing).catch(function () {
if (scanner.open && scanner.mode === "barcode") barcodeShowMsg("The live camera is not available here.", "Use your phone’s camera app or type the food instead.");
});
return;
}
if (state === "live" || state === "barcode" || prev === "barcode") {
setScannerState("live");
startStream(scanner.facing).catch(function () {
if (scanner.open) setScannerState("fallback");
});
} else {
setScannerState(state === "review" ? "review" : "live");
}
}
function renderBarcodeNotFound(code) {
clearTimeout(renderTimer);
lastPhoto = null;
swapIn(idleCard({
pillLabel: "Barcode not found",
pillIcon: "search",
mark: "?",
title: "We could not find that barcode.",
body: "Barcode " + code + " is not in Open Food Facts, the free open food database. Try Scan a food or Scan a date, or type the food name.",
hideActions: true,
extra: '<div class="related related--photo"><button class="chip" type="button" data-action="open-camera">Open camera</button>' + photoFallbackChips("") + "</div>"
}));
els.result.scrollIntoView({ block: "start" });
}
function barcodeMatch(productName) {
const search = searchFoods(productName);
if (!search.results.length) return null;
const best = search.results[0];
const normProduct = normalizeText(productName);
const normFood = normalizeText(best.entry.name);
if (best.score >= 700 || normProduct.indexOf(normFood) !== -1) return best;
return null;
}
function renderBarcodeAnswer(code, productName) {
clearTimeout(renderTimer);
lastPhoto = null;
const search = { results: [] };
const match = barcodeMatch(productName);
if (match) search.results = [match];
const see = '<div class="photo-head"><p class="see-line">' + ICONS.search + '<span>Barcode <strong>' + escapeHtml(code) + "</strong>: <strong>" + escapeHtml(productName) + "</strong></span></p></div>";
els.hero.classList.add("has-result");
setNote("");
if (search.results.length) {
const best = search.results[0];
els.input.value = best.entry.name;
els.clear.hidden = false;
const related = (best.entry.related || []).map(function (name) {
return FOODS.find(function (food) { return food.name === name; });
}).filter(function (food) {
return food && food.kind === "food" && food.id !== best.entry.id;
}).slice(0, 3);
rememberRecent(best.entry.name);
rememberScan(best.entry.id, "barcode");
syncUrl(best.entry.name);
swapIn(see + answerCard(best, related));
els.result.scrollIntoView({ block: "start" });
return;
}
const suggestions = suggestFoods(productName);
els.input.value = "";
els.clear.hidden = true;
syncUrl("");
swapIn(see + idleCard({
pillLabel: "Barcode scanned",
pillIcon: "search",
mark: "?",
title: "We don’t have “" + productName + "” in our list.",
body: "Open Food Facts found this product, but it is not in our food list yet. Pick a close food below, or type a simpler name.",
buttonLabel: "Browse all " + FOOD_COUNT + " foods",
suggestions: suggestions,
suggestionLabel: "Closest foods:",
extra: photoFallbackChips(productName)
}));
rememberScan("", "barcode", productName);
els.result.scrollIntoView({ block: "start" });
}
function handleBarcode(code) {
closeScanner();
if (navigator.onLine === false) {
showPhotoError("offline", "Barcode lookups need the internet. Type the food instead.");
return;
}
const clean = String(code || "").replace(/[^0-9A-Za-z]/g, "");
if (!clean) return;
clearCameraNote();
clearTimeout(renderTimer);
lastPhoto = null;
els.hero.classList.add("has-result");
swapIn(idleCard({
pillLabel: "Looking up the barcode",
mark: "…",
markClass: true,
title: "One moment.",
body: "We are looking up barcode " + clean + " in Open Food Facts, a free open food database.",
hideActions: true
}));
els.result.scrollIntoView({ block: "start" });
/* Open Food Facts is free and open. No key is sent, and the Gemini key is never used here. */
fetch("https://world.openfoodfacts.org/api/v2/product/" + encodeURIComponent(clean) + ".json?fields=product_name,brands", { method: "GET" }).then(function (response) {
if (!response.ok) throw new Error("http");
return response.json();
}).then(function (data) {
const product = data && data.product ? data.product : null;
const name = product && product.product_name ? String(product.product_name).trim() : "";
if (!name || (data && data.status !== undefined && Number(data.status) !== 1)) {
renderBarcodeNotFound(clean);
return;
}
renderBarcodeAnswer(clean, name);
}).catch(function () {
if (navigator.onLine === false) {
showPhotoError("offline", "Barcode lookups need the internet. Type the food instead.");
} else {
showPhotoError("net", "The barcode lookup could not reach Open Food Facts. Check your connection and try again, or type the food.");
}
});
}
/* ---------- Screen: Settings ---------- */
function settingsScreenHtml() {
const hasKey = !!getKey();
const theme = getThemePref();
const text = textPref();
let rem = "";
if (typeof Notification === "undefined") rem = '<p class="sheet-note">Phone reminders are not available in this browser. The Today list in My fridge still works.</p>';
else if (Notification.permission === "granted") rem = '<p class="sheet-note">Phone reminders are on. They show only while Still Good is open. The Today list in My fridge always works.</p>';
else if (Notification.permission === "denied") rem = '<p class="sheet-note">Reminders are blocked in your browser settings. The Today list in My fridge still works.</p>';
else rem = '<p class="sheet-note">Turn on reminders to get a phone note when a saved food reaches its day. They show only while Still Good is open. No server is used.</p><button class="btn btn--sm" type="button" data-action="notif-on">Turn on reminders</button>';
return '<p class="sheet-lead">Everything here stays on this phone.</p>' +
(settingsMsg ? '<p class="settings__status set-msg" role="status">' + escapeHtml(settingsMsg) + "</p>" : "") +
'<section class="set-sec"><h3 class="sheet-sub">Google Gemini key</h3>' +
'<p class="sheet-note">The key is only for the camera: Scan a food and Scan a date. It is never used for barcode scans. Typing a food never needs a key.</p>' +
'<p class="set-state"><strong>' + (hasKey ? "A key is saved on this phone." : "No key saved yet.") + "</strong></p>" +
'<label class="settings__label" for="key-input">Gemini API key</label>' +
'<div class="settings__row"><input class="settings__input" id="key-input" type="password" placeholder="' + (hasKey ? "Paste a new key to replace it" : "Paste your free key") + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="settings__btn" type="button" data-action="key-save">Save key</button>' + (hasKey ? '<button class="settings__btn settings__btn--ghost" type="button" data-action="key-clear">Remove key</button>' : "") + "</div>" +
'<p class="sheet-note">Get a free key at <a class="settings__link" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>.</p>' +
'<label class="settings__label" for="model-input">Photo model</label>' +
'<div class="settings__row"><input class="settings__input" id="model-input" type="text" value="' + escapeHtml(getModel()) + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="settings__btn" type="button" data-action="save-model">Save model</button></div>' +
'<p class="sheet-note">The app tries this model first. If it is busy, it also tries gemini-3.5-flash-lite and gemini-helium.</p></section>' +
'<section class="set-sec"><h3 class="sheet-sub">Look</h3>' +
'<span class="settings__label" id="theme-label">Theme</span><div class="seg" role="group" aria-labelledby="theme-label">' +
'<button class="seg__btn" type="button" data-theme-set="auto" aria-pressed="' + (theme === "auto" ? "true" : "false") + '">Auto</button><button class="seg__btn" type="button" data-theme-set="light" aria-pressed="' + (theme === "light" ? "true" : "false") + '">Light</button><button class="seg__btn" type="button" data-theme-set="dark" aria-pressed="' + (theme === "dark" ? "true" : "false") + '">Dark</button></div>' +
'<span class="settings__label" id="text-label">Text size</span><div class="seg" role="group" aria-labelledby="text-label">' +
'<button class="seg__btn" type="button" data-text-set="normal" aria-pressed="' + (text === "normal" ? "true" : "false") + '">Normal</button><button class="seg__btn" type="button" data-text-set="big" aria-pressed="' + (text === "big" ? "true" : "false") + '">Big</button></div></section>' +
'<section class="set-sec"><h3 class="sheet-sub">Reminders</h3>' + rem + '<div class="sheet-actions"><button class="btn btn--sm btn--ghost" type="button" data-action="open-screen" data-screen="fridge">Open My fridge</button></div></section>' +
'<section class="set-sec"><h3 class="sheet-sub">Backup and restore</h3>' +
'<p class="sheet-note">Make one text code with My fridge, the freezer list, favourites and recent scans. Keep it somewhere safe. Paste it on a new phone to bring your data back.</p>' +
'<div class="sheet-actions"><button class="btn btn--sm" type="button" data-action="backup-make">Make backup code</button><button class="btn btn--sm btn--ghost" type="button" data-action="backup-copy">Copy code</button></div>' +
'<label class="settings__label" for="backup-out">Your backup code</label><textarea class="settings__input set-code" id="backup-out" rows="3" readonly placeholder="Tap “Make backup code” and your code shows here.">' + escapeHtml(lastBackupCode) + "</textarea>" +
'<label class="settings__label" for="backup-in">Paste a backup code to restore</label><textarea class="settings__input set-code" id="backup-in" rows="3" placeholder="Paste your SG1- code here" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>' +
'<div class="sheet-actions"><button class="btn btn--sm" type="button" data-action="backup-restore">Restore from code</button></div></section>' +
'<section class="set-sec"><h3 class="sheet-sub">Clear my data</h3>' +
'<p class="sheet-note">This clears My fridge, the freezer list, favourites, recent scans and the shopping list on this phone. Your key and look settings stay.</p>' +
'<div class="sheet-actions"><button class="btn btn--sm btn--ghost set-danger" type="button" data-action="clear-data">Clear my data</button></div></section>' +
'<section class="set-sec"><h3 class="sheet-sub">About</h3>' +
'<p class="sheet-note">Still Good, version ' + APP_VERSION + '. A free food-safety helper. No account, no ads, no tracking. It works offline after the first visit. The camera, date scan and barcode scan need the internet.</p>' +
'<p class="sheet-note">Privacy: your key, saved foods, favourites and settings stay only on this phone. Your key and the small photo go only to Google Gemini, to name the food or read the date. A barcode number goes to Open Food Facts, a free open food database, with no key.</p>' +
'<div class="sheet-actions"><button class="btn btn--sm" type="button" data-action="share-app">' + ICONS.share + "Share the app</button><button class=\"btn btn--sm btn--ghost\" type=\"button\" data-action=\"open-screen\" data-screen=\"tools\">All tools</button></div></section>";
}
function rerenderSettings() {
if (activeScreen === "settings" && isScreenOpen()) {
const keep = els.screenBody.scrollTop;
renderScreen();
els.screenBody.scrollTop = keep;
}
}
/* ---------- Screen: All tools ---------- */
function toolsScreenHtml() {
const groups = [
{ title: "Saved on this phone", items: [["fridge", "My fridge"], ["fridgedash", "Fridge dashboard"], ["favourites", "Favourites"], ["history", "Recent scans"], ["shop", "To buy list"], ["waste", "Food waste counter"]] },
{ title: "Days in the fridge", items: [["days", "Food days"], ["sealed", "Sealed container days"], ["lunchbox", "Packed lunch"], ["lunchtimer", "Lunchbox timer"], ["temps", "Fridge and freezer temps"]] },
{ title: "Kitchen helpers", items: [["eatnow", "What should I eat?"], ["leftovers", "Leftover makeover"], ["labelmaker", "Label maker"], ["out-time", "How long was it out?"], ["thaw", "Thaw guide"], ["thawcheck", "Thaw and refreeze"], ["reheat", "Reheat helper"]] },
{ title: "Planning", items: [["mealprep", "Meal prep planner"], ["party", "Party and picnic"], ["travel", "Food and travel"], ["seasonal", "Seasonal food"], ["reciperatio", "Recipe ratio"]] },
{ title: "Keeping food", items: [["stacking", "Fridge stacking"], ["hacks", "Storage hacks"], ["freezerdiary", "Freezer diary"], ["fridgetemp", "Fridge temp log"], ["baby", "Baby food"], ["ferment", "Ferment and pickle"], ["mongoliandairy", "Mongolian dairy"]] },
{ title: "Safety", items: [["labels", "Use by and best before"], ["canieat", "Can I eat this?"], ["tastesmell", "Taste and smell test"], ["pets", "Pets and food"], ["risk", "High risk foods"], ["sick", "Ate something bad?"], ["myths", "Food safety myths"], ["power", "Power cut helper"], ["powertimer", "Power cut timer"], ["emergency", "Emergency card"], ["guide", "Where to keep it"], ["quiz", "Food safety quiz"]] },
{ title: "Daily", items: [["dailyminute", "Daily food safety minute"]] },
{ title: "App", items: [["settings", "Settings"]] }
];
return '<p class="sheet-lead">Every tool in one place. Nothing here needs the internet, except the camera, date scan and barcode scan.</p>' +
groups.map(function (group) {
return '<section class="set-sec"><h3 class="sheet-sub">' + escapeHtml(group.title) + '</h3><div class="tool-grid">' +
group.items.map(function (item) {
return '<button class="tool-btn" type="button" data-action="open-screen" data-screen="' + item[0] + '">' + escapeHtml(item[1]) + "</button>";
}).join("") + "</div></section>";
}).join("");
}
/* ---------- Screen: Food days (1.7.0) ---------- */
/* Short form of a storage line: "3–4 days for cooked rice, in a covered container." -> "3–4 days" */
function shortTime(text) {
var s = String(text || "").trim();
if (!s) return "";
s = s.split(/\.(\s|$)/)[0].replace(/\.$/, "").trim();
if (/^not the best place/i.test(s)) return "Not needed";
if (/^not needed/i.test(s)) return "Not needed";
if (/^not recommended/i.test(s)) return "Not recommended";
var colon = s.indexOf(": ");
if (colon > -1) s = s.slice(colon + 2);
s = s.split(" for ")[0].split(" from ")[0].split(" in ")[0].split(" after opening")[0].split(" (")[0].split(",")[0].split(";")[0].trim();
if (/^in a cool/i.test(s)) return "Cool cupboard";
var maxHours = /^no more than (\d+ hours?)/i.exec(s);
if (maxHours) return maxHours[1] + " max";
if (s.length > 42) s = s.slice(0, 40).replace(/\s+\S*$/, "") + "…";
return s.charAt(0).toUpperCase() + s.slice(1);
}
var FOOD_DAYS_START = ["Milk", "Eggs", "Cooked chicken", "Cooked rice", "Cooked meat", "Raw chicken", "Cooked fish", "Cheese (hard)", "Yogurt", "Bread", "Leftovers", "Soup", "Cut fruit", "Salad", "Cooked vegetables", "Buuz (steamed dumplings)", "Aaruul (dried curd)", "Borts (dried meat)"];
function daysRowHtml(food) {
return '<li class="row-item days-item"><div class="row-main"><strong><span class="row-emoji" aria-hidden="true">' + food.emoji + "</span> " + escapeHtml(food.name) + "</strong>" +
'<span class="days-pills">' +
'<span class="days-pill"><em>Fridge</em> ' + escapeHtml(shortTime(food.fridge)) + "</span>" +
'<span class="days-pill days-pill--freeze"><em>Freezer</em> ' + escapeHtml(food.freezer ? shortTime(food.freezer) : "Not listed") + "</span>" +
'<span class="days-pill"><em>Room</em> ' + escapeHtml(shortTime(food.room)) + "</span>" +
"</span>" +
'<span class="row-sub"><button class="inline-link" type="button" data-query="' + escapeHtml(food.name) + '">Open the full card</button></span>' +
"</div></li>";
}
function daysResultFoods(rawQuery) {
var query = String(rawQuery || "").trim();
if (!query) {
return FOOD_DAYS_START.map(function (name) {
return FOODS.find(function (food) { return food.name === name; });
}).filter(Boolean);
}
var foods = searchFoods(query).results.map(function (row) { return row.entry; }).filter(function (food) { return food.kind !== "check"; });
if (!foods.length) {
var q = normalizeText(query);
foods = FOODS.filter(function (food) {
if (food.kind === "check" || !q) return false;
return food.normAliases.some(function (term) { return term.indexOf(q) > -1; });
});
}
return foods.slice(0, 20);
}
function renderDaysOut(rawQuery) {
var out = document.getElementById("days-out");
if (!out) return;
var query = String(rawQuery || "").trim();
var foods = daysResultFoods(query);
if (!foods.length) {
out.innerHTML = '<p class="sheet-note">No food found for “' + escapeHtml(query) + '”. Try a simpler name, like rice, milk or buuz.</p>';
return;
}
var lead = query
? foods.length + (foods.length === 1 ? " food" : " foods") + " for “" + escapeHtml(query) + "”."
: "Everyday foods to start with. Type a name above to search all " + FOOD_COUNT + " foods.";
out.innerHTML = '<p class="sheet-note">' + lead + '</p><ul class="row-list">' + foods.map(daysRowHtml).join("") + "</ul>";
}
function foodDaysScreenHtml() {
return '<p class="sheet-lead">Pick a food or type its name. Each food shows its fridge days, freezer days and room time in a short, plain line.</p>' +
'<form class="days-search" data-form="days" novalidate><label class="sr-only" for="days-input">Search a food</label><input class="settings__input" id="days-input" type="search" placeholder="Search a food, like rice or buuz" autocomplete="off"><button class="btn btn--sm" type="submit">Show</button></form>' +
'<div class="days-quick">' + ["Milk", "Cooked rice", "Cooked chicken", "Leftovers", "Cut fruit", "Cheese (hard)", "Buuz (steamed dumplings)", "Aaruul (dried curd)", "Borts (dried meat)"].map(function (name) {
return '<button class="chip" type="button" data-action="days-food" data-food-name="' + escapeHtml(name) + '">' + escapeHtml(name.replace(/ \(.*\)$/, "")) + "</button>";
}).join("") + "</div>" +
'<div id="days-out">' + (function () {
var foods = daysResultFoods("");
return '<p class="sheet-note">Everyday foods to start with. Type a name above to search all ' + FOOD_COUNT + ' foods.</p><ul class="row-list">' + foods.map(daysRowHtml).join("") + "</ul>";
})() + "</div>" +
'<p class="sheet-note sheet-foot">These are typical times for food kept at 4°C (40°F) or below. Your fridge and your food may differ. When in doubt, throw it out.</p>' +
'<div class="sheet-actions"><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="sealed">Sealed container days</button><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="guide">Where to keep it</button></div>';
}

/* ---------- Screen: Sealed container (1.7.0) ---------- */
var SEALED_ROWS = [
{ t: "Cooked meals (home-made)", f: "3–4 days", z: "2–3 months", h: "No extra days. Still 3–4 days. Sealed stops the food drying out and keeps fridge smells out." },
{ t: "Rice (cooked)", f: "3–4 days", z: "2 months", h: "No extra days. Sealed stops rice drying out. Cool it within 2 hours, then seal." },
{ t: "Pasta (cooked)", f: "3–5 days", z: "1–2 months", h: "No extra days. Sealed keeps it soft. Toss with a little oil so it does not stick." },
{ t: "Soups and stews", f: "3–4 days", z: "2–3 months", h: "No extra days. Sealed stops spills and smells. Cool it fast in a shallow box, then seal." },
{ t: "Cooked meat", f: "3–4 days", z: "2–3 months", h: "No extra days. Sealed stops cooked meat drying out. Keep it on a shelf, not in the door." },
{ t: "Cooked fish", f: "3–4 days", z: "2–3 months", h: "No extra days. Seal it so fish smells do not spread to other food. Eat it first." },
{ t: "Leftovers", f: "3–4 days", z: "2–3 months", h: "No extra days. Use one small sealed box per dish, not one big pile. Cool within 2 hours." },
{ t: "Cut fruit", f: "3–4 days", z: "Up to 3 months", h: "Sealed keeps it juicy for 3–4 days. With no lid it dries out in 1–2 days." },
{ t: "Salad and leafy greens", f: "3–5 days", z: "Not for salad", h: "Sealed keeps leaves crisp for 3–5 days. Open leaves wilt in 1–2 days. Bagged salad: 2 days after opening." },
{ t: "Raw vegetables (cut)", f: "3–4 days", z: "2 months, cooked", h: "Sealed cut vegetables keep 3–4 days. Whole vegetables keep 1–2 weeks with or without a box." },
{ t: "Cooked vegetables", f: "3–4 days", z: "2–3 months", h: "No extra days. Sealed stops them drying out." },
{ t: "Hard cheese", f: "21–28 days (3–4 weeks)", z: "Up to 6 months", h: "Yes. Wrapped tight or in a sealed box it keeps 3–4 weeks. Left open it dries out in a few days." },
{ t: "Soft cheese", f: "7–14 days (1–2 weeks)", z: "Not recommended for most", h: "Yes. Sealed keeps soft cheese for 1–2 weeks. Left open it dries and grows mold sooner." },
{ t: "Milk", f: "5–7 days after opening", z: "Up to 3 months", h: "Yes. Cap on and sealed: 5–7 days. Left open it picks up fridge smells in a day." },
{ t: "Yogurt", f: "10–14 days after opening", z: "1–2 months", h: "Yes. Lid on: 1–2 weeks after opening. Use a clean spoon each time." },
{ t: "Sauces and jars", f: "30–120 days", z: "2–6 months", h: "Yes. Pasta sauce 4–5 days; shop salsa about 30 days; ketchup and mustard about 120 days (4 months). Sealed stops mold." },
{ t: "Bread and sweet breads", f: "2–3 days on the counter. Up to 7 days in the fridge if sealed", z: "Up to 3 months", h: "Sealed on the counter keeps bread fresh for 2–3 days. In the fridge it dries faster; sealed helps most for sweet breads like brioche." },
{ t: "Raw meat and raw fish", f: "1–2 days", z: "2–12 months", h: "Yes. Sealed on the bottom shelf stops juices dripping on other food. Marinate raw meat in the fridge, covered." },
{ t: "Eggs", f: "21–35 days (3–5 weeks)", z: "Not in the shell", h: "Keep eggs in their carton. A sealed box helps only for peeled or cooked eggs: 3–4 days." }
];
function sealedScreenHtml() {
return '<p class="sheet-lead">How long food lasts in the fridge in a sealed container, and in the freezer in a sealed bag or box.</p>' +
'<div class="days-note"><strong>Short answer:</strong> a sealed container rarely adds days. It keeps food fresher, keeps smells in or out, and stops drips. Most cooked food still keeps 3–4 days in the fridge.</div>' +
'<ul class="row-list">' + SEALED_ROWS.map(function (row) {
return '<li class="row-item days-item"><div class="row-main"><strong>' + escapeHtml(row.t) + "</strong>" +
'<span class="days-pills"><span class="days-pill"><em>Fridge, sealed</em> ' + escapeHtml(row.f) + '</span><span class="days-pill days-pill--freeze"><em>Freezer</em> ' + escapeHtml(row.z) + "</span></span>" +
'<span class="row-sub">' + escapeHtml(row.h) + "</span></div></li>";
}).join("") + "</ul>" +
'<p class="sheet-note sheet-foot">Typical times from USDA FoodSafety.gov and FoodKeeper (fridge at 4°C / 40°F or below). Home-made dishes with no official data follow the USDA cooked-food rule: 3–4 days in the fridge, 2–3 months in the freezer, 2 hours out. When in doubt, throw it out.</p>' +
'<div class="sheet-actions"><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="days">Food days</button><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="temps">Fridge and freezer temps</button></div>';
}

/* ---------- Screen: Packed lunch (1.7.0) ---------- */
var LUNCH_ROWS = [
{ t: "The 2-hour rule", b: "2 hours", h: "Perishable food left at room temperature for more than 2 hours should be thrown out. Above 32°C (90°F), the limit is 1 hour." },
{ t: "With an ice pack or cold box", b: "About 4–5 hours", h: "Keep the lunchbox closed with an ice pack against the food. Eat it by lunchtime, then throw out what is left." },
{ t: "Cooked rice and leftovers", b: "2 hours without a cold pack", h: "Cool them first, pack cold, and reheat until steaming hot. If there is no way to keep them cold, do not pack them." },
{ t: "Sandwiches with meat, egg or cheese", b: "2 hours without a cold pack", h: "Make them the same morning and keep them cold. A frozen juice box in the bag helps." },
{ t: "Salad and cut fruit", b: "2 hours", h: "Keep them cold and dry. Throw them out if they are warm and slimy." },
{ t: "Yogurt, milk and soft cheese", b: "2 hours", h: "Pack them cold. With an ice pack they keep until lunch." },
{ t: "Foods that are safe warm", b: "No cold pack needed", h: "Whole fruit, plain bread, nuts, crackers, dried snacks and small cakes." },
{ t: "After lunch", b: "Throw out the rest", h: "Do not bring home half-eaten perishable food and eat it later." }
];
function lunchboxScreenHtml() {
return '<p class="sheet-lead">Food in a lunchbox stays safe longer with a cold pack. Here is the plain rule for a packed lunch.</p>' +
'<ul class="row-list">' + LUNCH_ROWS.map(function (row) {
return '<li class="row-item days-item"><div class="row-main"><strong>' + escapeHtml(row.t) + '</strong><span class="days-pills"><span class="days-pill"><em>Stays safe</em> ' + escapeHtml(row.b) + '</span></span><span class="row-sub">' + escapeHtml(row.h) + "</span></div></li>";
}).join("") + "</ul>" +
'<p class="sheet-note sheet-foot">General advice from USDA FoodSafety.gov. When in doubt, throw it out.</p>' +
'<div class="sheet-actions"><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="out-time">How long was it out?</button><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="temps">Fridge and freezer temps</button></div>';
}

/* ---------- Screen: Use by and best before (1.7.0) ---------- */
var LABEL_ROWS = [
{ t: "Use by", b: "A safety date", h: "The last day the food is safe to eat. Do not eat it after this date, even if it looks and smells fine. Cooked meat, fish, milk and ready meals often have a use-by date." },
{ t: "Best before", b: "A quality date", h: "After this date the food may lose taste or texture, but it is still safe if it was stored right. Bread, biscuits, pasta, canned food and frozen food often have a best-before date." },
{ t: "Sell by or display until", b: "A shop date", h: "This date is for the shop, not for you. You can still keep the food for its usual fridge time after you bring it home." },
{ t: "Freeze by", b: "Freeze before this date", h: "Freeze the food on or before this date. Write the date you froze it on the bag." },
{ t: "Home-cooked food", b: "Write the date on the box", h: "Write the day you cooked it. Eat it within 3–4 days in the fridge, or freeze it within 2 days." },
{ t: "Cool first, then fridge", b: "Within 2 hours", h: "Put leftovers in the fridge within 2 hours of cooking. Split a big pot into small boxes so it cools fast." },
{ t: "Thawed food", b: "3–4 days in the fridge", h: "Food thawed in the fridge can stay cold for 3–4 days before you cook it. Do not refreeze raw meat once it has thawed." },
{ t: "Past its use-by date", b: "Throw it out", h: "Do not eat it and do not give it to pets. A use-by date is about safety, not money." }
];
function labelsScreenHtml() {
return '<p class="sheet-lead">What the dates on food packs mean, and what to write on your own boxes.</p>' +
'<ul class="row-list">' + LABEL_ROWS.map(function (row) {
return '<li class="row-item days-item"><div class="row-main"><strong>' + escapeHtml(row.t) + '</strong><span class="days-pills"><span class="days-pill"><em>' + escapeHtml(row.b) + "</em></span></span>" +
'<span class="row-sub">' + escapeHtml(row.h) + "</span></div></li>";
}).join("") + "</ul>" +
'<p class="sheet-note sheet-foot">If you are not sure a food is safe, throw it out. Smell and look are not a test.</p>' +
'<div class="sheet-actions"><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="days">Food days</button><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="sealed">Sealed container days</button></div>';
}

/* ---------- New creative screens (1.8.0) ---------- */
function eatNowScreenHtml() {
const rows = loadFridge().map(function (item) { return { item: item, food: findFood(item.foodId), info: fridgeInfo(item, Date.now()) }; }).filter(function (r) { return r.food; }).sort(function (a, b) { return a.info.sortKey - b.info.sortKey; });
let html = '<p class="sheet-lead">What is in My fridge, sorted by what to eat first. Tap a food to open its card.</p>';
if (!rows.length) {
return html + '<div class="sheet-empty"><p><strong>Nothing saved yet.</strong></p><p class="sheet-note">Check a food and tap “Save to My fridge”. Then come back here for a quick pick.</p><button class="btn btn--sm" type="button" data-action="close-screen">Check a food</button></div>';
}
const top = rows[0];
html += '<div class="guide-card"><span class="guide-card__big">Eat this first</span><h3>' + escapeHtml(top.food.name) + '</h3><p>' + escapeHtml(top.info.label) + '. ' + escapeHtml(top.food.fridge) + '</p></div>';
html += '<ul class="fridge-list">' + rows.map(function (row) {
return '<li class="fridge-item fridge-item--' + (row.info.tone || "plain") + '"><span class="fridge-item__emoji" aria-hidden="true">' + row.food.emoji + '</span><div class="fridge-item__main"><strong class="fridge-item__name">' + escapeHtml(row.food.name) + '</strong><span class="fridge-item__meta">' + methodLabel(row.item) + ' ' + formatDay(row.info.startMs) + '</span><span class="fridge-item__count">' + escapeHtml(row.info.label) + '</span><div class="fridge-item__acts"><button class="fridge-item__act" type="button" data-query="' + escapeHtml(row.food.name) + '">Open card</button></div></div></li>';
}).join("") + '</ul>';
return html;
}
function leftoversScreenHtml() {
return '<p class="sheet-lead">Type what you have left. Get simple safe ideas. Always reheat until steaming hot.</p>' +
'<form class="days-search" data-form="leftovers" novalidate><label class="sr-only" for="left-input">What you have</label><input class="settings__input" id="left-input" type="text" placeholder="e.g. rice, chicken, vegetables" autocomplete="off"><button class="btn btn--sm" type="submit">Show ideas</button></form>' +
'<div id="left-out"><p class="sheet-note">Type a few foods above, then tap Show ideas.</p></div>' +
'<h3 class="sheet-sub">Safe leftover rules</h3><ul class="plain-list"><li>Cool within 2 hours, split big pots into shallow boxes.</li><li>Keep 3–4 days in the fridge. Cooked rice 4–6 days.</li><li>Reheat once, until steaming hot all the way through.</li><li>Throw out what is left on the plate after reheating.</li></ul>' +
'<p class="sheet-note sheet-foot">General advice from USDA FoodSafety.gov. When in doubt, throw it out.</p>';
}
function leftoversResultHtml(raw) {
const q = String(raw || "").trim();
if (!q) return '<p class="sheet-note">Type a few foods above, then tap Show ideas.</p>';
const items = q.split(/[,;]/).map(function (s) { return s.trim(); }).filter(Boolean);
const ideas = [
"Fried rice: fry cold rice with egg and vegetables until steaming hot.",
"Soup: simmer leftovers with stock and vegetables for 10 minutes.",
"Wrap or sandwich: reheat the filling hot, then wrap in fresh bread.",
"Omelette: fold in cooked vegetables and cheese, cook until set.",
"Stir-fry: hot pan, small batches, eat at once.",
"Baked potato topping: reheat beans or chili hot, then top.",
"Pasta bake: mix with sauce and cheese, bake until bubbling hot."
];
let html = '<p class="sheet-note">You have: ' + escapeHtml(items.join(", ")) + '.</p>';
html += '<div class="guide-cards">' + ideas.slice(0, 4).map(function (idea) {
return '<div class="guide-card"><h3>Idea</h3><p>' + escapeHtml(idea) + '</p></div>';
}).join("") + '</div>';
html += '<p class="sheet-note"><strong>Reheat line:</strong> reheat until steaming hot all the way through (74°C / 165°F). Only reheat once. Throw out what is left.</p>';
return html;
}
function freezerDiaryScreenHtml() {
const rows = loadFreezer().map(function (item) { return { item: item, food: findFood(item.foodId) }; }).filter(function (r) { return r.food; });
let html = '<p class="sheet-lead">What you froze and the date to eat it by. Most frozen food keeps 2–3 months.</p>';
if (!rows.length) {
return html + '<div class="sheet-empty"><p><strong>Nothing frozen yet.</strong></p><p class="sheet-note">Tap “Freeze it” on a saved food to move it here.</p></div>';
}
const now = Date.now();
html += '<ul class="fridge-list">' + rows.map(function (row) {
const frozenMs = parseDateStr(row.item.frozenAt) || Date.now();
const useBy = frozenMs + 90 * 86400000;
const left = dayDiff(useBy, now);
const label = left < 0 ? "Past 3 months — check it" : left === 0 ? "Use today" : "Use within " + left + " day" + (left === 1 ? "" : "s");
return '<li class="fridge-item fridge-item--frozen"><span class="fridge-item__emoji" aria-hidden="true">' + row.food.emoji + '</span><div class="fridge-item__main"><strong class="fridge-item__name">' + escapeHtml(row.food.name) + '</strong><span class="fridge-item__meta">Frozen ' + escapeHtml(formatDay(frozenMs)) + '</span><span class="fridge-item__time">Freezer: ' + escapeHtml(row.food.freezer || "Check the pack") + '</span><span class="fridge-item__count">' + escapeHtml(label) + '</span><div class="fridge-item__acts"><button class="fridge-item__act" type="button" data-action="freezer-del" data-id="' + escapeHtml(row.item.id) + '">Use it / remove</button></div></div></li>';
}).join("") + '</ul>';
html += '<p class="sheet-note sheet-foot">Write the freeze date on the bag. Quality drops after 3 months, but frozen food stays safe if kept at -18°C (0°F).</p>';
return html;
}
let powerTimerStart = 0;
let powerTimerInterval = 0;
function powerTimerScreenHtml() {
return '<p class="sheet-lead">Start the timer when the power goes out. Keep the doors closed. Check which foods are still safe.</p>' +
'<div class="sheet-actions"><button class="btn" type="button" data-action="powertimer-start">Start timer</button><button class="btn btn--ghost" type="button" data-action="powertimer-stop">Stop</button><button class="btn btn--ghost" type="button" data-action="powertimer-reset">Reset</button></div>' +
'<div id="powertimer-out"><p class="sheet-note">Timer not running.</p></div>' +
'<h3 class="sheet-sub">Safe while the power is off</h3><ul class="plain-list"><li>Fridge, door closed: about 4 hours.</li><li>Full freezer: about 48 hours. Half full: about 24 hours.</li><li>Above 4°C (40°F) for over 2 hours: throw out food that should be kept cold.</li></ul>' +
'<p class="sheet-note sheet-foot">Group food together in the freezer to help it stay cold. Do not open the door.</p>';
}
function powerTimerUpdate() {
const out = document.getElementById("powertimer-out");
if (!out) return;
if (!powerTimerStart) { out.innerHTML = '<p class="sheet-note">Timer not running.</p>'; return; }
const hours = (Date.now() - powerTimerStart) / 3600000;
const h = Math.floor(hours);
const m = Math.floor((hours - h) * 60);
let msg = 'Elapsed: ' + h + ' h ' + m + ' min.';
if (hours < 4) msg += ' Fridge food is usually still safe if the door stayed closed.';
else msg += ' Fridge food may not be safe. Check the temperature; above 4°C (40°F) for over 2 hours means throw it out.';
if (hours >= 24) msg += ' Freezer food may be thawing. Cook or throw out if soft.';
out.innerHTML = '<p class="sheet-note"><strong>' + escapeHtml(msg) + '</strong></p>';
}
function fridgeTempScreenHtml() {
const list = readJson(FRIDGTEMP_KEY, []);
let html = '<p class="sheet-lead">Save today’s fridge and freezer reading. Warns if above safe.</p>' +
'<form class="days-search" data-form="fridgetemp" novalidate><label class="settings__label" for="ft-fridge">Fridge (°C)</label><input class="settings__input" id="ft-fridge" type="number" step="0.5" value="4" placeholder="4"><label class="settings__label" for="ft-freezer">Freezer (°C)</label><input class="settings__input" id="ft-freezer" type="number" step="0.5" value="-18" placeholder="-18"><button class="btn btn--sm" type="submit">Save today</button></form>' +
'<div id="ft-out">' + fridgeTempResultHtml(list) + '</div>';
return html;
}
function fridgeTempResultHtml(list) {
if (!Array.isArray(list) || !list.length) return '<p class="sheet-note">No readings saved yet.</p>';
const rows = list.slice(-7).reverse();
let html = '<ul class="row-list">' + rows.map(function (r) {
const warn = (r.fridge > 4) || (r.freezer > -18);
return '<li class="row-item"><div class="row-main"><strong>' + escapeHtml(r.date) + '</strong><span class="days-pills"><span class="days-pill"><em>Fridge</em> ' + escapeHtml(r.fridge) + '°C</span><span class="days-pill days-pill--freeze"><em>Freezer</em> ' + escapeHtml(r.freezer) + '°C</span></span>' + (warn ? '<span class="row-sub"><strong>Above safe.</strong> Fridge should be 4°C or below, freezer -18°C or below.</span>' : '<span class="row-sub">OK.</span>') + '</div></li>';
}).join("") + '</ul>';
return html;
}
function mealPrepScreenHtml() {
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
return '<p class="sheet-lead">Cook once, eat safely all week. Keep cooked food 3–4 days in the fridge, or freeze the rest.</p>' +
'<div class="guide-cards">' + days.map(function (d, i) {
return '<div class="guide-card"><span class="guide-card__big">' + d + '</span><h3>Day ' + (i + 1) + '</h3><p>' + (i < 4 ? 'Fridge leftovers OK (days 1–4).' : 'Use frozen portions; thaw in the fridge.') + '</p></div>';
}).join("") + '</div>' +
'<h3 class="sheet-sub">Plan tips</h3><ul class="plain-list"><li>Cook a big batch on day 1. Split into small boxes.</li><li>Eat fridge portions within 3–4 days.</li><li>Freeze the rest in meal-size boxes. Use within 2–3 months.</li><li>Label each box with the cook date.</li><li>Reheat until steaming hot. Reheat once only.</li></ul>' +
'<p class="sheet-note sheet-foot">General advice from USDA FoodSafety.gov. When in doubt, throw it out.</p>';
}
let canIEatState = { smell: null, look: null, time: null, store: null };
function canIEatScreenHtml() {
const s = canIEatState;
let html = '<p class="sheet-lead">A few taps. A clear safe or throw answer. When in doubt, throw it out.</p>';
const q1 = s.smell === null;
html += '<div class="guide-card"><h3>1. Does it smell off?</h3><div class="sheet-actions">' +
'<button class="btn btn--sm' + (s.smell === "yes" ? "" : " btn--ghost") + '" type="button" data-action="canieat-answer" data-q="smell" data-a="yes">Yes</button>' +
'<button class="btn btn--sm' + (s.smell === "no" ? "" : " btn--ghost") + '" type="button" data-action="canieat-answer" data-q="smell" data-a="no">No</button></div></div>';
html += '<div class="guide-card"><h3>2. Does it look off (mold, slime, colour change)?</h3><div class="sheet-actions">' +
'<button class="btn btn--sm' + (s.look === "yes" ? "" : " btn--ghost") + '" type="button" data-action="canieat-answer" data-q="look" data-a="yes">Yes</button>' +
'<button class="btn btn--sm' + (s.look === "no" ? "" : " btn--ghost") + '" type="button" data-action="canieat-answer" data-q="look" data-a="no">No</button></div></div>';
html += '<div class="guide-card"><h3>3. Was it out of the fridge over 2 hours (or 1 hour on a hot day)?</h3><div class="sheet-actions">' +
'<button class="btn btn--sm' + (s.time === "yes" ? "" : " btn--ghost") + '" type="button" data-action="canieat-answer" data-q="time" data-a="yes">Yes</button>' +
'<button class="btn btn--sm' + (s.time === "no" ? "" : " btn--ghost") + '" type="button" data-action="canieat-answer" data-q="time" data-a="no">No</button></div></div>';
html += '<div class="guide-card"><h3>4. Was it stored right (fridge 4°C or below)?</h3><div class="sheet-actions">' +
'<button class="btn btn--sm' + (s.store === "yes" ? "" : " btn--ghost") + '" type="button" data-action="canieat-answer" data-q="store" data-a="yes">Yes</button>' +
'<button class="btn btn--sm' + (s.store === "no" ? "" : " btn--ghost") + '" type="button" data-action="canieat-answer" data-q="store" data-a="no">No</button></div></div>';
if (s.smell !== null && s.look !== null && s.time !== null && s.store !== null) {
const throwIt = (s.smell === "yes" || s.look === "yes" || s.time === "yes" || s.store === "no");
html += '<div class="guide-card"><span class="guide-card__big">' + (throwIt ? "Throw it out" : "Eat it") + '</span><p>' + (throwIt ? "Not worth the risk. When in doubt, throw it out." : "It looks and smells fine and was stored right. Eat it soon.") + '</p></div>';
html += '<div class="sheet-actions"><button class="btn btn--ghost" type="button" data-action="canieat-reset">Start again</button></div>';
}
return html;
}
function wasteScreenHtml() {
const data = readJson(WASTE_KEY, { saved: 0, thrown: 0 });
const saved = (data && data.saved) || 0;
const thrown = (data && data.thrown) || 0;
const money = saved * 2;
return '<p class="sheet-lead">Count what you saved from the bin and what you threw out. Kept on this phone only.</p>' +
'<div class="guide-cards">' +
'<div class="guide-card"><span class="guide-card__big">' + saved + '</span><h3>Saved from the bin</h3><p>About £' + money + ' saved (estimate, £2 each).</p></div>' +
'<div class="guide-card"><span class="guide-card__big">' + thrown + '</span><h3>Thrown out</h3><p>Use this to spot patterns and waste less.</p></div>' +
'</div>' +
'<div class="sheet-actions"><button class="btn" type="button" data-action="waste-saved">I saved one</button><button class="btn btn--ghost" type="button" data-action="waste-thrown">I threw one out</button><button class="btn btn--ghost" type="button" data-action="waste-reset">Reset</button></div>' +
'<p class="sheet-note sheet-foot">Estimate only. Kept on this phone. No tracking.</p>';
}
function thawCheckScreenHtml() {
return '<p class="sheet-lead">Pick the food and how it was thawed. Get a plain answer on refreezing.</p>' +
'<form class="days-search" data-form="thawcheck" novalidate><label class="sr-only" for="tc-food">Food</label><input class="settings__input" id="tc-food" type="text" placeholder="e.g. chicken" autocomplete="off"><label class="settings__label" for="tc-method">Thawed in</label><select class="settings__input" id="tc-method"><option value="fridge">Fridge</option><option value="coldwater">Cold water</option><option value="microwave">Microwave</option><option value="counter">On the counter</option></select><button class="btn btn--sm" type="submit">Check</button></form>' +
'<div id="tc-out"><p class="sheet-note">Type a food and tap Check.</p></div>' +
'<p class="sheet-note sheet-foot">General advice. When in doubt, throw it out.</p>';
}
function thawCheckResultHtml(foodName, method) {
const search = searchFoods(foodName);
const food = (search.results.length ? search.results[0].entry : null);
if (!food) return '<p class="sheet-note">No food found for “' + escapeHtml(foodName) + '”. Try a simpler name.</p>';
let ans = refreezeText(food);
if (method === "counter") ans = "No. Food thawed on the counter should be cooked or thrown out. Do not refreeze it.";
else if (method === "coldwater" || method === "microwave") ans = "No. Food thawed in cold water or the microwave must be cooked straight away. Do not refreeze it.";
else if (method === "fridge") ans = (food.status === "toss") ? "No. Once past its time, freezing will not make it safe." : "Yes, if it still feels cold and smells normal. Refreeze within 1–2 days.";
return '<div class="guide-card"><span class="guide-card__big">' + escapeHtml(food.name) + '</span><h3>' + escapeHtml(methodLabel2(method)) + '</h3><p>' + escapeHtml(ans) + '</p></div>';
}
function methodLabel2(m) { return m === "fridge" ? "Thawed in the fridge" : m === "coldwater" ? "Thawed in cold water" : m === "microwave" ? "Thawed in the microwave" : "Thawed on the counter"; }
function lunchTimerScreenHtml() {
return '<p class="sheet-lead">Set when you packed the lunch and whether it has a cold pack. See when it stops being safe.</p>' +
'<form class="days-search" data-form="lunchtimer" novalidate><label class="settings__label" for="lt-time">Packed at (24h)</label><input class="settings__input" id="lt-time" type="time" value="08:00"><label class="settings__label" for="lt-cold">Cold pack?</label><select class="settings__input" id="lt-cold"><option value="yes">Yes, with ice pack</option><option value="no">No cold pack</option></select><button class="btn btn--sm" type="submit">Check</button></form>' +
'<div id="lt-out"><p class="sheet-note">Set the time and tap Check.</p></div>' +
'<p class="sheet-note sheet-foot">General advice from USDA FoodSafety.gov. Eat perishable food within 2 hours, or 4–5 hours with a cold pack. Throw out the rest.</p>';
}
function lunchTimerResultHtml(time, cold) {
const parts = String(time || "").split(":");
const h = parseInt(parts[0], 10); const m = parseInt(parts[1], 10);
if (!isFinite(h) || !isFinite(m)) return '<p class="sheet-note">Type a valid time.</p>';
const limit = cold === "yes" ? 5 : 2;
const endH = (h + limit) % 24;
const end = (endH < 10 ? "0" : "") + endH + ":" + (m < 10 ? "0" : "") + m;
return '<div class="guide-card"><span class="guide-card__big">' + escapeHtml(end) + '</span><h3>Safe until</h3><p>With ' + (cold === "yes" ? "a cold pack: about 4–5 hours" : "no cold pack: about 2 hours") + '. Throw out what is left after that.</p></div>';
}
function partyScreenHtml() {
return '<p class="sheet-lead">Food out in the warm: how long it can sit out, how many ice packs, and a countdown.</p>' +
'<div class="guide-cards">' +
'<div class="guide-card"><span class="guide-card__big">2 hours</span><h3>Perishable food out</h3><p>Max 2 hours at room temp. 1 hour above 32°C (90°F).</p></div>' +
'<div class="guide-card"><span class="guide-card__big">Ice packs</span><h3>Keep it cold</h3><p>Use 2 ice packs per cooler, one on top and one on the bottom of the food.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">4°C / 40°F</span><h3>Safety line</h3><p>Keep cold food at 4°C or below. Use a thermometer in the cooler.</p></div>' +
'</div>' +
'<h3 class="sheet-sub">Countdown helper</h3>' +
'<form class="days-search" data-form="party" novalidate><label class="settings__label" for="party-hours">Hours food will be out</label><input class="settings__input" id="party-hours" type="number" step="0.25" min="0" max="12" value="2"><button class="btn btn--sm" type="submit">Check</button></form>' +
'<div id="party-out"><p class="sheet-note">Set the hours and tap Check.</p></div>' +
'<p class="sheet-note sheet-foot">General advice from USDA FoodSafety.gov. When in doubt, throw it out.</p>';
}
function partyResultHtml(hours) {
const h = parseFloat(hours);
if (!isFinite(h) || h < 0) return '<p class="sheet-note">Type a number of hours.</p>';
if (h <= 2) return '<p class="out-result__msg out-result__msg--eat"><strong>OK.</strong> ' + h + ' hour' + (h === 1 ? '' : 's') + ' is within the 2-hour limit. Keep it cold and covered.</p>';
return '<p class="out-result__msg out-result__msg--toss"><strong>Too long.</strong> Over 2 hours at room temp. Use ice packs, or throw it out.</p>';
}
function babyScreenHtml() {
return '<p class="sheet-lead">Baby food and puree safety. General advice, not medical advice.</p>' +
'<ul class="plain-list"><li>Baby food in a jar: 1–2 days in the fridge after opening. Throw out what the baby did not eat.</li><li>Home-made puree: 1–2 days in the fridge, 1–2 months in the freezer.</li><li>Heat until steaming hot, then cool and test the temperature.</li><li>Do not feed from the jar; spoon into a bowl.</li><li>Throw out food left out over 2 hours.</li><li>Formula: use within 2 hours of making, or 1 hour on a hot day.</li><li>Breast milk: 4 days in the fridge, 6 months in the freezer.</li></ul>' +
'<p class="sheet-note sheet-foot">General advice from USDA FoodSafety.gov and the FDA. For babies under 12 months, be stricter. When in doubt, throw it out.</p>';
}
function fermentScreenHtml() {
const rows = [
["Home-made pickles (fridge)", "1–2 months in the fridge"],
["Fermented vegetables (kimchi, sauerkraut)", "3–6 months in the fridge, kept covered"],
["Home-made yogurt", "1–2 weeks in the fridge"],
["Kefir", "1–2 weeks in the fridge"],
["Airag (fermented mare’s milk)", "3–5 days in the fridge, keep cold"],
["Kombucha", "1–3 months in the fridge, sealed"],
["Sourdough starter", "Indefinite in the fridge if fed weekly"]
];
return '<p class="sheet-lead">How long home-made pickles and ferments keep in the fridge.</p>' +
'<ul class="row-list">' + rows.map(function (r) { return '<li class="row-item days-item"><div class="row-main"><strong>' + escapeHtml(r[0]) + '</strong><span class="days-pills"><span class="days-pill"><em>Keeps</em> ' + escapeHtml(r[1]) + '</span></span></div></li>'; }).join("") + '</ul>' +
'<h3 class="sheet-sub">Tips</h3><ul class="plain-list"><li>Keep ferments cold and covered.</li><li>Use clean utensils; do not double-dip.</li><li>Throw out if mold, off smell, or fizzing that is not normal.</li><li>When in doubt, throw it out.</li></ul>' +
'<p class="sheet-note sheet-foot">General advice. Home ferments vary; be stricter if unsure.</p>';
}
function mongolianDairyScreenHtml() {
const rows = [
["Aaruul (dried curd)", "Months in a dry, cool place. Keep dry."],
["Eezgii (roasted curd)", "Weeks in a cool, dry place."],
["Byaslag (cheese)", "2–3 weeks in the fridge, wrapped."],
["Tarag (yogurt)", "1–2 weeks in the fridge."],
["Airag (fermented mare’s milk)", "3–5 days in the fridge, keep cold."],
["Urum (clotted cream)", "3–5 days in the fridge."],
["Suutei tsai (milk tea)", "1–2 days in the fridge."],
["Boortsog (fried dough)", "1–2 weeks in a sealed tin."],
["Khailmag (butter pudding)", "3–4 days in the fridge."],
["Tarag (dried)", "Months if fully dried and kept dry."]
];
return '<p class="sheet-lead">How Mongolian dairy and snacks keep, and how to spot them going bad.</p>' +
'<ul class="row-list">' + rows.map(function (r) { return '<li class="row-item days-item"><div class="row-main"><strong>' + escapeHtml(r[0]) + '</strong><span class="days-pills"><span class="days-pill"><em>Keeps</em> ' + escapeHtml(r[1]) + '</span></span></div></li>'; }).join("") + '</ul>' +
'<h3 class="sheet-sub">Spotting it going bad</h3><ul class="plain-list"><li>Sour smell that is not normal for that food.</li><li>Mold, slime or a change in colour.</li><li>Bitter or sharp taste.</li><li>Swollen or leaking packs.</li></ul>' +
'<p class="sheet-note sheet-foot">General advice. Keep dairy cold. When in doubt, throw it out.</p>';
}
function stackingScreenHtml() {
const rows = [
["Top shelf", "Ready-to-eat food, leftovers, drinks."],
["Middle shelves", "Dairy, eggs, cooked food."],
["Bottom shelf", "Raw meat, poultry, fish in a sealed box."],
["Door", "Condiments, juice. Not milk or eggs (too warm)."],
["Crisper drawers", "Vegetables in one, fruit in the other, kept separate."],
["Freezer", "Raw meat at the bottom, ready food on top."],
["Keep apart", "Raw meat away from ready-to-eat food."],
["Keep apart", "Strong smells (onion, garlic) away from dairy and cake."]
];
return '<p class="sheet-lead">Where each food should sit in the fridge, and what should not be next to what.</p>' +
'<ul class="row-list">' + rows.map(function (r) { return '<li class="row-item days-item"><div class="row-main"><strong>' + escapeHtml(r[0]) + '</strong><span class="row-sub">' + escapeHtml(r[1]) + '</span></div></li>'; }).join("") + '</ul>' +
'<p class="sheet-note sheet-foot">Keep raw meat on the bottom shelf so juices cannot drip. When in doubt, throw it out.</p>';
}
function seasonalScreenHtml() {
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const now = new Date().getMonth();
const picks = [
"Winter: root vegetables, cabbage, citrus, stored apples, dried foods.",
"Spring: greens, herbs, eggs, fresh dairy.",
"Summer: berries, tomatoes, cucumbers, stone fruit, fresh herbs.",
"Autumn: squash, pumpkins, apples, pears, mushrooms."
];
const season = now < 2 || now === 11 ? 0 : now < 5 ? 1 : now < 8 ? 2 : 3;
return '<p class="sheet-lead">What is in season this month, and what keeps well then. (Northern hemisphere.)</p>' +
'<div class="days-quick">' + months.map(function (m, i) { return '<button class="chip' + (i === now ? ' is-on' : '') + '" type="button" data-action="season-pick" data-month="' + i + '">' + m + '</button>'; }).join("") + '</div>' +
'<div id="season-out"><div class="guide-card"><span class="guide-card__big">' + months[now] + '</span><h3>This month</h3><p>' + escapeHtml(picks[season]) + '</p></div></div>' +
'<h3 class="sheet-sub">Keep-well tips</h3><ul class="plain-list"><li>Root vegetables keep weeks in a cool, dark place.</li><li>Tomatoes keep better on the counter, not the fridge.</li><li>Berries keep 3–5 days in the fridge, unwashed.</li><li>Freeze surplus fruit and vegetables for later.</li></ul>' +
'<p class="sheet-note sheet-foot">Seasons vary by region. General advice.</p>';
}
function hacksScreenHtml() {
const rows = [
"Paper towel in the salad box keeps leaves crisp for days.",
"Store herbs like flowers: stems in water, loose bag over the top.",
"Keep potatoes and onions apart; onions make potatoes sprout.",
"Freeze ripe bananas whole for smoothies.",
"Write the freeze date on every bag.",
"Keep the fridge 4°C or below; use a cheap thermometer.",
"Do not wash berries until you eat them.",
"Split big pots into shallow boxes so they cool fast.",
"Keep raw meat on the bottom shelf in a sealed box.",
"Use the first-in, first-out rule: older food at the front."
];
return '<p class="sheet-lead">Short list of simple tricks that really work.</p>' +
'<ul class="plain-list">' + rows.map(function (r) { return '<li>' + escapeHtml(r) + '</li>'; }).join("") + '</ul>' +
'<p class="sheet-note sheet-foot">General advice from USDA FoodSafety.gov and the FDA. Source: FoodSafety.gov.</p>';
}
function tasteSmellScreenHtml() {
return '<p class="sheet-lead">Can you taste a bit to check if food is bad?</p>' +
'<div class="guide-cards">' +
'<div class="guide-card"><span class="guide-card__big">No</span><h3>Do not taste to test</h3><p>Harmful germs often have no smell or taste. A small taste can still make you sick.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">Look</span><h3>Check look and feel</h3><p>Mold, slime, bulging cans, off colour. If it looks wrong, throw it out.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">Date</span><h3>Check the date</h3><p>Use-by dates mark safety. Past the date, throw it out.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">Time</span><h3>Check the time</h3><p>Over 2 hours out of the fridge (1 hour on a hot day): throw it out.</p></div>' +
'</div>' +
'<p class="sheet-note sheet-foot">When in doubt, throw it out. Smell and taste are not safety tests. General advice from USDA FoodSafety.gov.</p>';
}
let dailyMinuteIndex = 0;
function dailyMinuteScreenHtml() {
const tip = DAILY_TIPS[dailyMinuteIndex % DAILY_TIPS.length];
return '<p class="sheet-lead">One food safety tip. Tap next for another.</p>' +
'<div class="guide-card"><span class="guide-card__big">Tip</span><h3>Today’s minute</h3><p>' + escapeHtml(tip) + '</p></div>' +
'<div class="sheet-actions"><button class="btn" type="button" data-action="daily-next">Next tip</button></div>' +
'<p class="sheet-note sheet-foot">General advice. When in doubt, throw it out.</p>';
}
function emergencyScreenHtml() {
const text = "Still Good emergency card: If the fridge is off for hours, keep doors closed. Fridge food safe about 4 hours. Full freezer about 48 hours, half full about 24 hours. Throw out food above 4°C (40°F) for over 2 hours. When in doubt, throw it out.";
return '<p class="sheet-lead">What to do if the fridge is off for hours. Share this card with family.</p>' +
'<div class="guide-cards">' +
'<div class="guide-card"><span class="guide-card__big">4 hours</span><h3>Fridge, door closed</h3><p>Food stays cold about 4 hours. Then check the temperature.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">48 / 24</span><h3>Freezer</h3><p>Full freezer about 48 hours. Half full about 24 hours.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">4°C / 40°F</span><h3>Throw out line</h3><p>Above 4°C for over 2 hours: throw out food that should be kept cold.</p></div>' +
'</div>' +
'<div class="sheet-actions"><button class="btn" type="button" data-action="emergency-share">Share this card</button><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="power">Power cut helper</button></div>' +
'<p class="sheet-note sheet-foot">General advice from USDA FoodSafety.gov. Not medical advice.</p>';
}
function labelMakerScreenHtml() {
return '<p class="sheet-lead">Type a food and a date. Get a short label to write on the box.</p>' +
'<form class="days-search" data-form="labelmaker" novalidate><label class="sr-only" for="lm-food">Food</label><input class="settings__input" id="lm-food" type="text" placeholder="e.g. cooked rice" autocomplete="off"><label class="settings__label" for="lm-date">Date (cooked / opened)</label><input class="settings__input" id="lm-date" type="date" value="' + todayStr() + '"><button class="btn btn--sm" type="submit">Make label</button></form>' +
'<div id="lm-out"><p class="sheet-note">Type a food and tap Make label.</p></div>' +
'<p class="sheet-note sheet-foot">Write the date on every box. Eat cooked food within 3–4 days.</p>';
}
function labelMakerResultHtml(food, date) {
const d = parseDateStr(date);
const useBy = d ? d + 4 * 86400000 : null;
const ub = useBy ? formatDay(useBy) : "";
const label = (food || "Food") + " — " + (date || todayStr()) + (ub ? " — use by " + ub : "");
return '<div class="guide-card"><span class="guide-card__big">Label</span><h3>' + escapeHtml(label) + '</h3><p>Write this on the box. Eat within 3–4 days, or freeze.</p></div>' +
'<div class="sheet-actions"><button class="btn btn--ghost" type="button" data-action="label-copy" data-label="' + escapeHtml(label) + '">Copy label</button></div>';
}
function travelScreenHtml() {
return '<p class="sheet-lead">How long food keeps in a car, camping or on a hot day.</p>' +
'<div class="guide-cards">' +
'<div class="guide-card"><span class="guide-card__big">2 hours</span><h3>In the car</h3><p>Perishable food in a warm car: max 2 hours. 1 hour above 32°C (90°F). Use a cooler with ice.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">Cooler</span><h3>Camping</h3><p>Keep the cooler at 4°C or below. Pack ice on top. Open it as little as you can.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">Shade</span><h3>Hot day</h3><p>Keep food in the shade, off the ground, and out of the sun. Throw out what sat out over 2 hours.</p></div>' +
'</div>' +
'<h3 class="sheet-sub">Safe travel foods</h3><ul class="plain-list"><li>Whole fruit, nuts, crackers, dried snacks.</li><li>Hard cheese and cured meats for short trips.</li><li>Frozen water bottles as ice packs.</li></ul>' +
'<p class="sheet-note sheet-foot">General advice from USDA FoodSafety.gov. When in doubt, throw it out.</p>';
}
function fridgeDashScreenHtml() {
const rows = loadFridge().map(function (item) { return { item: item, food: findFood(item.foodId), info: fridgeInfo(item, Date.now()) }; }).filter(function (r) { return r.food; }).sort(function (a, b) { return a.info.sortKey - b.info.sortKey; });
let html = '<p class="sheet-lead">What is in my fridge right now, sorted by what to eat first.</p>';
if (!rows.length) return html + '<div class="sheet-empty"><p><strong>Nothing saved.</strong></p></div>';
html += '<ul class="fridge-list">' + rows.map(function (row) {
return '<li class="fridge-item fridge-item--' + (row.info.tone || "plain") + '"><span class="fridge-item__emoji" aria-hidden="true">' + row.food.emoji + '</span><div class="fridge-item__main"><strong class="fridge-item__name">' + escapeHtml(row.food.name) + '</strong><span class="fridge-item__meta">' + methodLabel(row.item) + ' ' + formatDay(row.info.startMs) + '</span><span class="fridge-item__count">' + escapeHtml(row.info.label) + '</span></div><button class="fridge-item__del" type="button" data-action="fridge-del" data-id="' + escapeHtml(row.item.id) + '" aria-label="Remove">' + ICONS.x + '</button></li>';
}).join("") + '</ul>';
html += '<p class="sheet-note sheet-foot">Saved on this phone only.</p>';
return html;
}
function recipeRatioScreenHtml() {
return '<p class="sheet-lead">Simple safe leftovers and portions. Cook a bit more, save the rest right.</p>' +
'<div class="guide-cards">' +
'<div class="guide-card"><span class="guide-card__big">1 : 2</span><h3>Rice to water</h3><p>1 cup rice to 2 cups water. Cool fast, fridge within 2 hours.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">1 : 1</span><h3>Sauce to pasta</h3><p>Equal parts sauce and pasta by volume for a coated dish.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">4 : 1</span><h3>Soup stock</h3><p>4 cups water to 1 cup bones or vegetables. Simmer, then cool fast.</p></div>' +
'</div>' +
'<h3 class="sheet-sub">Cook it today reminder</h3><ul class="plain-list"><li>Thaw frozen food in the fridge overnight.</li><li>Cook within 1–2 days of thawing.</li><li>Split big batches into meal-size boxes.</li><li>Label with the cook date; eat within 3–4 days.</li><li>Reheat until steaming hot. Reheat once only.</li></ul>' +
'<p class="sheet-note sheet-foot">General advice. When in doubt, throw it out.</p>';
}

/* ---------- Screen: Favourites ---------- */
function favouritesScreenHtml() {
const favs = loadFavs().map(function (id) { return findFood(id); }).filter(Boolean);
if (!favs.length) {
return '<div class="sheet-empty"><p><strong>No favourites yet.</strong></p><p class="sheet-note">Tap the star on any food card to save it here for quick checks.</p><button class="btn btn--sm" type="button" data-action="browse">Browse all ' + FOOD_COUNT + ' foods</button></div>';
}
return '<p class="sheet-lead">Tap a food to open its card again. Tap the star to remove it.</p><ul class="row-list">' + favs.map(function (food) {
return '<li class="row-item"><button class="row-open" type="button" data-query="' + escapeHtml(food.name) + '"><span class="row-emoji" aria-hidden="true">' + food.emoji + '</span><span class="row-main"><strong>' + escapeHtml(food.name) + '</strong><span class="row-sub">' + escapeHtml(food.summary) + '</span></span></button><button class="share-btn star-btn is-on" type="button" data-action="fav" data-food="' + food.id + '" aria-pressed="true" aria-label="Remove ' + escapeHtml(food.name) + ' from favourites">' + ICONS.star + "</button></li>";
}).join("") + '</ul><p class="sheet-note sheet-foot">Favourites stay on this phone. They are kept in your backup code too.</p>';
}
/* ---------- Screen: Recent scans ---------- */
function historyScreenHtml() {
const scans = getScans();
if (!scans.length) {
return '<div class="sheet-empty"><p><strong>No scans yet.</strong></p><p class="sheet-note">Photo, date and barcode results show here, up to the last 20. Tap the camera on the home screen to start.</p></div>';
}
return '<p class="sheet-lead">Your last camera results. Tap one to open its card again.</p><ul class="row-list">' + scans.map(function (scan) {
return '<li class="row-item"><button class="row-open" type="button" data-query="' + escapeHtml(scan.query) + '"><span class="row-emoji" aria-hidden="true">' + scan.emoji + '</span><span class="row-main"><strong>' + escapeHtml(scan.name) + '</strong><span class="row-sub">' + escapeHtml(scan.modeLabel) + " · " + escapeHtml(formatDay(scan.at)) + "</span></span></button></li>";
}).join("") + '</ul><p class="sheet-note sheet-foot">Only the last 20 results are kept. They stay on this phone.</p>';
}
/* ---------- Screen: Shopping list ---------- */
function shopScreenHtml() {
const list = loadShop();
let html = '<p class="sheet-lead">A simple list for the shop. Tick items off as you put them in the basket.</p>' +
'<form class="shop-add" id="shop-form" data-form="shop" novalidate><label class="sr-only" for="shop-input">Add an item to buy</label><input class="settings__input" id="shop-input" type="text" placeholder="Add an item, like milk" autocomplete="off" maxlength="60"><button class="btn btn--sm" type="submit">Add</button></form>';
if (!list.length) {
html += '<div class="sheet-empty"><p><strong>Nothing on the list.</strong></p><p class="sheet-note">Type an item above and tap Add. The list stays on this phone.</p></div>';
return html;
}
html += '<ul class="shop-list">' + list.map(function (it) {
return '<li class="shop-item' + (it.done ? " is-done" : "") + '"><button class="shop-tick" type="button" data-action="shop-toggle" data-id="' + escapeHtml(it.id) + '" aria-pressed="' + (it.done ? "true" : "false") + '" aria-label="Tick ' + escapeHtml(it.text) + '">' + (it.done ? ICONS.check : "") + '</button><span class="shop-text">' + escapeHtml(it.text) + '</span><button class="shop-del" type="button" data-action="shop-del" data-id="' + escapeHtml(it.id) + '" aria-label="Remove ' + escapeHtml(it.text) + '">' + ICONS.x + "</button></li>";
}).join("") + "</ul>" +
'<div class="sheet-actions"><button class="btn btn--sm btn--ghost" type="button" data-action="shop-clear-done">Clear ticked</button><button class="btn btn--sm btn--ghost" type="button" data-action="shop-clear">Clear all</button></div>' +
'<p class="sheet-note sheet-foot">The list stays on this phone. It is kept in your backup code too.</p>';
return html;
}
/* ---------- Screen: Out of the fridge timer ---------- */
function outTimeScreenHtml() {
return '<p class="sheet-lead">For food that should be kept cold, like milk, cooked food, meat or cut fruit.</p>' +
'<div class="form-grid"><label class="settings__label" for="out-temp">Air or room temperature (°C)</label><input class="settings__input" id="out-temp" type="number" inputmode="decimal" step="0.5" min="-10" max="60" value="22" placeholder="22">' +
'<label class="settings__label" for="out-hours">How many hours was it out?</label><input class="settings__input" id="out-hours" type="number" inputmode="decimal" step="0.25" min="0" max="48" value="1" placeholder="1"></div>' +
'<div class="sheet-actions"><button class="btn" type="button" data-action="out-check">Check</button></div>' +
'<div class="out-result" id="out-result" hidden></div>' +
'<h3 class="sheet-sub">The rule</h3><ul class="plain-list"><li>Above 4°C (40°F): no more than 2 hours.</li><li>Above 32°C (90°F): no more than 1 hour.</li><li>4°C (40°F) or below: safe. Put it back in the fridge.</li></ul>' +
'<p class="sheet-note">When in doubt, throw it out. Reheating does not always make food safe.</p>';
}
function outTimeResultHtml(temp, hours) {
if (!isFinite(temp) || !isFinite(hours) || hours < 0) return '<p class="out-result__msg out-result__msg--soon"><strong>Type the temperature and the hours.</strong> Use numbers only.</p>';
const h = Math.round(hours * 100) / 100;
const hs = h + (h === 1 ? " hour" : " hours");
if (temp <= 4) return '<p class="out-result__msg out-result__msg--eat"><strong>Safe.</strong> It stayed at 4°C or below. Put it back in the fridge.</p>';
const limit = temp > 32 ? 1 : 2;
const ls = limit === 1 ? "1 hour" : "2 hours";
if (h <= limit) return '<p class="out-result__msg out-result__msg--soon"><strong>Safe for now.</strong> It was out for ' + hs + ". The limit at this temperature is " + ls + ". Put it in the fridge now.</p>";
return '<p class="out-result__msg out-result__msg--toss"><strong>Throw it out.</strong> It was out for ' + hs + ", over the " + ls + " limit at this temperature. Reheating does not always make it safe.</p>";
}
/* ---------- Screen: Thaw guide ---------- */
function thawScreenHtml() {
return '<p class="sheet-lead">Thaw food in one of three safe ways. Never on the counter.</p>' +
'<div class="guide-cards">' +
'<div class="guide-card"><span class="guide-card__big">Fridge</span><h3>Slow and safe</h3><p>Keep it covered on the bottom shelf. Plan about 24 hours for every 2 kg (4–5 lb). A whole chicken often needs 1–2 days. Food thawed this way can be refrozen if it still feels cold.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">Cold water</span><h3>Faster</h3><p>Keep it in a sealed bag under cold running water, or in a bowl of cold water that you change every 30 minutes. About 30 minutes per 500 g (1 lb); a 2 kg chicken takes about 2 hours. Cook it right away.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">Microwave</span><h3>Fastest</h3><p>Use the defrost setting. About 7–8 minutes per 500 g (1 lb), turning halfway. Cook it straight away. Food thawed in the microwave can be warm, so do not refreeze it.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">Never</span><h3>On the counter</h3><p>Room temperature lets germs grow on the outside while the middle is still frozen. Thawed food left out over 2 hours: throw it out.</p></div>' +
"</div>" +
'<p class="sheet-note">Cook food thawed in cold water or the microwave straight away, and do not refreeze it. Food thawed in the fridge can be refrozen if it still feels cold.</p>' +
'<div class="sheet-actions"><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="temps">Fridge and freezer temps</button></div>';
}
/* ---------- Screen: Ate something bad help ---------- */
/* General advice only, based on FDA / FoodSafety.gov "Food Poisoning: Symptoms and Treatment"
   and WHO "Foodborne diseases" fact sheet. This is not medical advice. */
function sickScreenHtml() {
return '<p class="sheet-lead">Most people get better at home in a day or two. Rest and drink fluids. This is general advice, not medical advice.</p>' +
'<div class="guide-cards">' +
'<div class="guide-card"><h3>Drink fluids</h3><p>Sip water, clear broth or an oral rehydration drink. Take small sips often, even if you feel sick. Keep drinking after vomiting stops.</p></div>' +
'<div class="guide-card"><h3>Rest and eat plain food</h3><p>Rest. When you feel ready, eat small amounts of plain food like rice, crackers or toast. Do not force it.</p></div>' +
'<div class="guide-card"><h3>See a doctor right away if you have</h3><ul class="plain-list"><li>Blood in your vomit or stool</li><li>A high fever (38.5°C / 101°F or more)</li><li>Signs of dehydration: very dry mouth, little or no urine, dizziness, a fast heartbeat</li><li>Severe belly pain, or vomiting that will not stop</li><li>Blurry vision, trouble swallowing or trouble breathing</li></ul></div>' +
'<div class="guide-card"><h3>Babies, older people and pregnant people</h3><p>See a doctor sooner, even if the signs look mild. Do not wait to see if it gets worse.</p></div>' +
"</div>" +
'<p class="sheet-note">Note what you ate and when, so you can tell the doctor. Call your local doctor or emergency number if you are worried. When in doubt, get help.</p>';
}
/* ---------- Screen: Pets ---------- */
const PET_RULES = [
["Chocolate", "Toxic to dogs and cats."],
["Grapes and raisins", "Can cause kidney failure in dogs, even in small amounts."],
["Onions, garlic, chives and leeks", "Damage red blood cells in dogs and cats, cooked or raw."],
["Xylitol (a sweetener in sugar-free gum and some peanut butter)", "Very dangerous for dogs. It can make blood sugar drop fast."],
["Cooked bones", "Split and splinter. They can block or pierce the gut."],
["Alcohol", "Even a small amount can harm dogs and cats."],
["Coffee, tea, cola and energy drinks (caffeine)", "Can cause a fast heartbeat and fits."],
["Raw yeast dough", "Rises in the stomach and makes alcohol."]
];
function petsScreenHtml() {
const foods = FOODS.filter(function (food) { return food.kind === "food" && petDanger(food); });
let html = '<p class="sheet-lead">Some everyday foods are dangerous for dogs and cats. Keep them out of reach. This is a guide, not vet advice.</p>';
if (foods.length) {
html += '<h3 class="sheet-sub">Foods in our list to keep away from pets</h3><ul class="row-list">' + foods.map(function (food) {
return '<li class="row-item"><button class="row-open" type="button" data-query="' + escapeHtml(food.name) + '"><span class="row-emoji" aria-hidden="true">' + food.emoji + '</span><span class="row-main"><strong>' + escapeHtml(food.name) + '</strong><span class="row-sub">' + escapeHtml(petDanger(food)) + "</span></span></button></li>";
}).join("") + "</ul>";
}
html += '<h3 class="sheet-sub">Keep away from dogs and cats</h3><ul class="plain-list">' + PET_RULES.map(function (rule) {
return "<li><strong>" + escapeHtml(rule[0]) + ":</strong> " + escapeHtml(rule[1]) + "</li>";
}).join("") + "</ul>" +
'<p class="sheet-note">Call your vet or a pet poison line right away if your pet ate any of these. Do not wait for signs to show.</p>';
return html;
}
/* ---------- Screen: High risk foods ---------- */
const RISK_RULES = [
["Deli meat, cold cuts and hot dogs", "Can carry listeria unless heated until steaming hot."],
["Soft cheese, cream cheese and cottage cheese", "Can carry listeria unless the label says pasteurised milk."],
["Raw or lightly cooked sprouts", "Warm, damp growing conditions let germs grow. Cook them if you are high risk."],
["Raw fish, sushi, smoked or cured fish", "Can carry parasites or listeria unless cooked until steaming hot."],
["Unpasteurised (raw) milk and raw milk cheese", "Can carry listeria, salmonella, E. coli and campylobacter."],
["Runny or raw eggs, and foods made with them", "Cook eggs until the white and yolk are firm."]
];
function riskScreenHtml() {
const foods = FOODS.filter(function (food) { return food.kind === "food" && riskNote(food); });
let html = '<p class="sheet-lead">If you are pregnant, have a weak immune system, or are cooking for a baby or an older person, be stricter with these foods.</p>';
if (foods.length) {
html += '<h3 class="sheet-sub">Foods in our list with a high-risk note</h3><ul class="row-list">' + foods.map(function (food) {
return '<li class="row-item"><button class="row-open" type="button" data-query="' + escapeHtml(food.name) + '"><span class="row-emoji" aria-hidden="true">' + food.emoji + '</span><span class="row-main"><strong>' + escapeHtml(food.name) + '</strong><span class="row-sub">' + escapeHtml(riskNote(food)) + "</span></span></button></li>";
}).join("") + "</ul>";
}
html += '<h3 class="sheet-sub">High risk foods</h3><ul class="plain-list">' + RISK_RULES.map(function (rule) {
return "<li><strong>" + escapeHtml(rule[0]) + ":</strong> " + escapeHtml(rule[1]) + "</li>";
}).join("") + "</ul>" +
'<p class="sheet-note">Heat ready-to-eat food like deli meat until steaming hot. When in doubt, throw it out. This is general advice, not medical advice.</p>';
return html;
}
/* ---------- Screen: Reheat helper ---------- */
function reheatScreenHtml() {
return '<p class="sheet-lead">Reheat leftovers until steaming hot all the way through: 74°C (165°F).</p>' +
'<div class="guide-cards">' +
'<div class="guide-card"><span class="guide-card__big">74°C / 165°F</span><h3>Heat it hot</h3><p>Heat the whole portion until it is steaming hot all the way through. Use a food thermometer if you have one.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">Stir</span><h3>Stir halfway</h3><p>Microwaves heat in patches. Stir halfway through and check there are no cold spots.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">Once</span><h3>Reheat once only</h3><p>Do not reheat the same food twice. Reheat only what you will eat, and throw out what is left on the plate.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">2 hours</span><h3>Cool it fast</h3><p>Put leftovers in the fridge within 2 hours of cooking. Split big pots into shallow containers.</p></div>' +
"</div>" +
'<p class="sheet-note">Reheating does not always make food safe. If it was out too long, or looks or smells wrong, throw it out.</p>' +
'<div class="sheet-actions"><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="out-time">How long was it out?</button></div>';
}
/* ---------- Screen: Food safety myths ---------- */
const MYTHS = [
["If it smells fine, it is safe.", "No. Harmful germs often have no smell. When in doubt, throw it out."],
["If it tastes fine, it is safe.", "No. A small taste can still carry germs. Do not taste food you think is off."],
["Reheating makes old food safe.", "No. Reheating kills some germs, not the toxins they already made."],
["You can refreeze anything.", "No. Refreeze only if it thawed in the fridge and still feels cold, or still has ice crystals."],
["Hot food must cool on the counter first.", "No. Cool it fast in shallow containers, then put it in the fridge within 2 hours."],
["Leftovers keep for a week.", "No. Leftovers keep 3–4 days in the fridge. Cooked rice keeps 4–6 days."],
["Food can stay out longer on a cool day.", "No. Keep to 2 hours. Above 32°C (90°F), make it 1 hour."],
["A clean kitchen means food is safe.", "No. A clean kitchen helps, but food still needs the right temperature and time."],
["The sniff test is enough for meat.", "No. Check colour, feel and smell, and the date. When unsure, throw it out."],
["Butter and margarine can live on the counter.", "Keep them in the fridge. Leave out only a small amount for a short time."],
["A use-by date is only a guess.", "No. A use-by date marks safety. Do not eat food after its use-by date."],
["You should wash raw chicken.", "No. Washing spreads germs around the sink. Cooking kills them."],
["Shop-bought eggs never need the fridge.", "No. Keep eggs in the fridge and cook them until the white and yolk are firm."],
["Moldy cheese is fine if you cut the mold off.", "Soft cheese: throw it out. Hard cheese: cut off at least 2.5 cm (1 inch) around the mold."],
["Food thawed on the counter can go back in the freezer.", "No. Thaw in the fridge. If it sat out over 2 hours, cook it or throw it out."]
];
function mythsScreenHtml() {
return '<p class="sheet-lead">15 common food safety myths, one line each. Based on general advice from USDA FoodSafety.gov and the FDA.</p>' +
'<div class="myth-list">' + MYTHS.map(function (item, i) {
return '<article class="myth"><p class="myth__q"><span class="myth__num">' + (i + 1) + '</span><span><strong>Myth:</strong> ' + escapeHtml(item[0]) + '</span></p><p class="myth__a"><strong>Fact:</strong> ' + escapeHtml(item[1]) + "</p></article>";
}).join("") + "</div>" +
'<p class="sheet-note sheet-foot">When in doubt, throw it out. Sources: USDA FoodSafety.gov and the U.S. FDA.</p>';
}
/* ---------- Screen: Fridge and freezer temperatures ---------- */
function tempsScreenHtml() {
return '<p class="sheet-lead">Set these numbers and check them now and then. It is the easiest way to keep food safe.</p>' +
'<div class="guide-cards">' +
'<div class="guide-card"><span class="guide-card__big">4°C / 40°F</span><h3>Fridge: at or below</h3><p>Keep the fridge at 4°C (40°F) or below, and the freezer at -18°C (0°F) or below. If your fridge has no display, set the dial to the middle and check with a thermometer.</p></div>' +
'<div class="guide-card"><span class="guide-card__big">-18°C / 0°F</span><h3>Freezer: at or below</h3><p>Keep it full and closed. A full freezer stays cold longer in a power cut: about 48 hours.</p></div>' +
"</div>" +
'<h3 class="sheet-sub">A cheap thermometer is worth it</h3>' +
'<p class="sheet-note">A fridge thermometer costs very little and tells you the truth. Put it in the middle of the fridge, not in the door. Check it after you change the setting or pack the fridge full. Above 4°C (40°F) for over 2 hours: throw out food that should be kept cold.</p>' +
'<div class="sheet-actions"><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="out-time">How long was it out?</button><button class="btn btn--ghost" type="button" data-action="open-screen" data-screen="power">Power cut helper</button></div>';
}
/* ---------- New action handler ---------- */
function handleNewAction(action, button) {
if (action === "camera-settings") {
closeScanner();
openSettings();
} else if (action === "open-camera") {
openCamera();
} else if (action === "fav") {
const id = button.dataset.food || "";
if (!id) return;
const on = toggleFav(id);
button.classList.toggle("is-on", on);
button.setAttribute("aria-pressed", on ? "true" : "false");
button.setAttribute("aria-label", on ? "Remove from favourites" : "Save to favourites");
showToast(on ? "Saved to favourites." : "Removed from favourites.");
if (activeScreen === "favourites" && isScreenOpen()) renderScreen();
} else if (action === "key-save") {
const input = document.getElementById("key-input");
const value = input ? input.value.trim() : "";
if (!value) {
settingsMsg = "Paste your key in the box first.";
rerenderSettings();
return;
}
if (saveKey(value)) {
settingsMsg = "Key saved on this phone.";
clearCameraNote();
} else {
settingsMsg = "This browser did not let us save the key. Check that private mode is off.";
}
rerenderSettings();
} else if (action === "key-clear") {
saveKey("");
settingsMsg = "Key removed from this phone.";
rerenderSettings();
} else if (action === "save-model") {
const input = document.getElementById("model-input");
const value = input ? input.value.trim() : "";
saveModel(value);
settingsMsg = value ? "Photo model saved: " + value + "." : "Photo model reset to " + DEFAULT_MODEL + ".";
rerenderSettings();
} else if (action === "backup-make") {
lastBackupCode = makeBackup();
settingsMsg = "Backup code ready. Copy it and keep it somewhere safe.";
rerenderSettings();
} else if (action === "backup-copy") {
const out = document.getElementById("backup-out");
const code = (out && out.value) || lastBackupCode;
if (!code) {
settingsMsg = "Tap “Make backup code” first.";
rerenderSettings();
return;
}
copyText(code).then(function () {
settingsMsg = "Backup code copied.";
rerenderSettings();
}, function () {
settingsMsg = "Could not copy. Select the code in the box and copy it.";
rerenderSettings();
});
} else if (action === "backup-restore") {
const input = document.getElementById("backup-in");
const code = input ? input.value : "";
try {
const info = restoreBackup(code);
lastBackupCode = "";
settingsMsg = "Restored: " + info.fridge + " in My fridge, " + info.freezer + " in the freezer, " + info.favourites + " favourites and " + info.scans + " recent scans.";
rerenderSettings();
showToast("Backup restored.");
} catch (error) {
settingsMsg = "That code did not work. Paste the whole code that starts with SG1-.";
rerenderSettings();
}
} else if (action === "clear-data") {
if (button.dataset.armed === "1") {
clearMyData();
settingsMsg = "Your saved data is cleared.";
rerenderSettings();
showToast("Saved data cleared.");
} else {
button.dataset.armed = "1";
button.textContent = "Tap again to clear my data";
}
} else if (action === "share-app") {
shareApp();
} else if (action === "report") {
reportWrong(button);
} else if (action === "fridge-freeze") {
const id = button.dataset.id || "";
const list = loadFridge();
const item = list.find(function (it) { return it.id === id; });
if (!item) return;
saveFridge(list.filter(function (it) { return it.id !== id; }));
const freezer = loadFreezer();
if (!freezer.some(function (it) { return it.foodId === item.foodId; })) {
freezer.push({ id: "z" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), foodId: item.foodId, frozenAt: todayStr(), addedAt: Date.now() });
saveFreezer(freezer);
}
renderHomeCards();
renderScreen();
showToast("Moved to the freezer list.");
} else if (action === "freezer-del") {
const id = button.dataset.id || "";
saveFreezer(loadFreezer().filter(function (it) { return it.id !== id; }));
renderScreen();
showToast("Removed from the freezer list.");
} else if (action === "shop-toggle") {
const id = button.dataset.id || "";
const list = loadShop();
const item = list.find(function (it) { return it.id === id; });
if (!item) return;
item.done = !item.done;
writeJson(SHOP_KEY, list);
renderHomeCards();
renderScreen();
} else if (action === "shop-del") {
const id = button.dataset.id || "";
writeJson(SHOP_KEY, loadShop().filter(function (it) { return it.id !== id; }));
renderHomeCards();
renderScreen();
} else if (action === "shop-clear-done") {
writeJson(SHOP_KEY, loadShop().filter(function (it) { return !it.done; }));
renderHomeCards();
renderScreen();
} else if (action === "shop-clear") {
writeJson(SHOP_KEY, []);
renderHomeCards();
renderScreen();
showToast("Shopping list cleared.");
} else if (action === "days-food") {
const name = button.dataset.foodName || "";
const input = document.getElementById("days-input");
if (input) input.value = name;
renderDaysOut(name);
} else if (action === "out-check") {
const tempEl = document.getElementById("out-temp");
const hoursEl = document.getElementById("out-hours");
const box = document.getElementById("out-result");
if (!box) return;
const temp = tempEl && tempEl.value !== "" ? parseFloat(tempEl.value) : NaN;
const hours = hoursEl && hoursEl.value !== "" ? parseFloat(hoursEl.value) : NaN;
box.innerHTML = outTimeResultHtml(temp, hours);
box.hidden = false;
} else if (action === "powertimer-start") {
if (powerTimerInterval) clearInterval(powerTimerInterval);
powerTimerStart = Date.now();
powerTimerUpdate();
powerTimerInterval = setInterval(powerTimerUpdate, 30000);
} else if (action === "powertimer-stop") {
if (powerTimerInterval) clearInterval(powerTimerInterval);
powerTimerInterval = 0;
} else if (action === "powertimer-reset") {
if (powerTimerInterval) clearInterval(powerTimerInterval);
powerTimerInterval = 0;
powerTimerStart = 0;
powerTimerUpdate();
} else if (action === "canieat-answer") {
const q = button.dataset.q;
const a = button.dataset.a;
if (q && (a === "yes" || a === "no")) canIEatState[q] = a;
renderScreen();
} else if (action === "canieat-reset") {
canIEatState = { smell: null, look: null, time: null, store: null };
renderScreen();
} else if (action === "waste-saved") {
const data = readJson(WASTE_KEY, { saved: 0, thrown: 0 });
data.saved = (data.saved || 0) + 1;
writeJson(WASTE_KEY, data);
renderScreen();
} else if (action === "waste-thrown") {
const data = readJson(WASTE_KEY, { saved: 0, thrown: 0 });
data.thrown = (data.thrown || 0) + 1;
writeJson(WASTE_KEY, data);
renderScreen();
} else if (action === "waste-reset") {
writeJson(WASTE_KEY, { saved: 0, thrown: 0 });
renderScreen();
} else if (action === "daily-next") {
dailyMinuteIndex = (dailyMinuteIndex + 1) % DAILY_TIPS.length;
renderScreen();
} else if (action === "emergency-share") {
const text = "Still Good emergency card: fridge off for hours — keep doors closed. Fridge safe ~4 hours. Full freezer ~48h, half full ~24h. Throw out food above 4°C for over 2 hours. When in doubt, throw it out.";
if (navigator.share) navigator.share({ title: "Still Good emergency card", text: text }).catch(function () {});
else copyText(text).then(function () { showToast("Card copied."); }).catch(function () {});
} else if (action === "label-copy") {
const label = button.dataset.label || "";
copyText(label).then(function () { showToast("Label copied."); }).catch(function () { showToast("Could not copy."); });
} else if (action === "season-pick") {
/* just highlight; no-op for now */
}
}

/* ---------- Events ---------- */
/* A shop list form inside a screen sends its submit here. */
document.addEventListener("submit", function (event) {
const form = event.target.closest ? event.target.closest("form[data-form=\"shop\"]") : null;
if (!form) return;
event.preventDefault();
const input = document.getElementById("shop-input");
const ok = addShopItem(input ? input.value : "");
if (ok) {
renderScreen();
const again = document.getElementById("shop-input");
if (again) again.focus();
} else if (input) {
input.focus();
}
});
/* Food days: the form and the live search inside the screen. */
document.addEventListener("submit", function (event) {
const form = event.target.closest ? event.target.closest("form[data-form=\"days\"]") : null;
if (!form) return;
event.preventDefault();
const input = document.getElementById("days-input");
renderDaysOut(input ? input.value : "");
});
document.addEventListener("input", function (event) {
const field = event.target;
if (!field || field.id !== "days-input") return;
if (activeScreen === "days") renderDaysOut(field.value);
});
/* New forms (1.8.0). */
document.addEventListener("submit", function (event) {
const form = event.target.closest ? event.target.closest("form[data-form=\"leftovers\"]") : null;
if (!form) return;
event.preventDefault();
const input = document.getElementById("left-input");
const out = document.getElementById("left-out");
if (out) out.innerHTML = leftoversResultHtml(input ? input.value : "");
});
document.addEventListener("submit", function (event) {
const form = event.target.closest ? event.target.closest("form[data-form=\"fridgetemp\"]") : null;
if (!form) return;
event.preventDefault();
const f = document.getElementById("ft-fridge");
const z = document.getElementById("ft-freezer");
const list = readJson(FRIDGTEMP_KEY, []);
list.push({ date: todayStr(), fridge: parseFloat(f ? f.value : 0), freezer: parseFloat(z ? z.value : 0) });
writeJson(FRIDGTEMP_KEY, list.slice(-30));
const out = document.getElementById("ft-out");
if (out) out.innerHTML = fridgeTempResultHtml(list.slice(-30));
renderScreen();
});
document.addEventListener("submit", function (event) {
const form = event.target.closest ? event.target.closest("form[data-form=\"thawcheck\"]") : null;
if (!form) return;
event.preventDefault();
const food = document.getElementById("tc-food");
const method = document.getElementById("tc-method");
const out = document.getElementById("tc-out");
if (out) out.innerHTML = thawCheckResultHtml(food ? food.value : "", method ? method.value : "fridge");
});
document.addEventListener("submit", function (event) {
const form = event.target.closest ? event.target.closest("form[data-form=\"lunchtimer\"]") : null;
if (!form) return;
event.preventDefault();
const time = document.getElementById("lt-time");
const cold = document.getElementById("lt-cold");
const out = document.getElementById("lt-out");
if (out) out.innerHTML = lunchTimerResultHtml(time ? time.value : "", cold ? cold.value : "no");
});
document.addEventListener("submit", function (event) {
const form = event.target.closest ? event.target.closest("form[data-form=\"party\"]") : null;
if (!form) return;
event.preventDefault();
const hours = document.getElementById("party-hours");
const out = document.getElementById("party-out");
if (out) out.innerHTML = partyResultHtml(hours ? hours.value : "");
});
document.addEventListener("submit", function (event) {
const form = event.target.closest ? event.target.closest("form[data-form=\"labelmaker\"]") : null;
if (!form) return;
event.preventDefault();
const food = document.getElementById("lm-food");
const date = document.getElementById("lm-date");
const out = document.getElementById("lm-out");
if (out) out.innerHTML = labelMakerResultHtml(food ? food.value : "", date ? date.value : todayStr());
});
/* Wait for a short pause in typing so slow phones do one render, not one per key. */
let renderTimer = 0;
els.input.addEventListener("input", function () {
clearCameraNote();
clearTimeout(renderTimer);
renderTimer = setTimeout(render, 90);
});
els.form.addEventListener("submit", function (event) {
event.preventDefault();
clearTimeout(renderTimer);
if (els.input.value.trim()) {
render({ scroll: true });
} else {
els.input.focus();
}
});
els.clear.addEventListener("click", function () {
clearTimeout(renderTimer);
els.input.value = "";
render();
els.input.focus();
});
/* Chips, related matches, "Did you mean", tool links, cards and footer links. */
document.addEventListener("click", function (event) {
const themeButton = event.target.closest("[data-theme-set]");
if (themeButton) {
setThemePref(themeButton.dataset.themeSet);
return;
}
const textButton = event.target.closest("[data-text-set]");
if (textButton) {
setTextPref(textButton.dataset.textSet);
return;
}
const modeButton = event.target.closest("[data-scan-mode]");
if (modeButton) {
setScanMode(modeButton.dataset.scanMode);
return;
}
const queryButton = event.target.closest("[data-query]");
if (queryButton) {
clearCameraNote();
if (isScreenOpen()) closeScreen();
if (els.browseDialog && els.browseDialog.open) closeBrowse();
setQuery(queryButton.dataset.query, { scroll: true });
return;
}
const actionButton = event.target.closest("[data-action]");
if (actionButton) {
const action = actionButton.dataset.action;
if (action === "browse") {
openBrowse();
} else if (action === "close-browse") {
closeBrowse();
} else if (action === "random") {
pickRandomFood();
} else if (action === "share") {
shareAnswer();
} else if (action === "send-text") {
sendAsMessage();
} else if (action === "open-settings") {
openSettings();
} else if (action === "focus-search") {
clearCameraNote();
els.input.scrollIntoView({ block: "center" });
els.input.focus();
} else if (action === "type-instead") {
clearCameraNote();
els.input.value = actionButton.dataset.name || "";
render();
els.input.scrollIntoView({ block: "center" });
els.input.focus();
} else if (action === "photo-pick") {
if (lastPhoto) {
clearCameraNote();
renderPhotoAnswer(lastPhoto, Number(actionButton.dataset.index) || 0);
}
} else if (action === "browse-filter") {
browseFilter = actionButton.dataset.filter || "All";
els.browseBody.querySelectorAll(".browse__filter").forEach(function (button) {
button.setAttribute("aria-pressed", button.dataset.filter === browseFilter ? "true" : "false");
});
renderBrowseList();
els.browseBody.scrollTop = 0;
} else if (action === "browse-letter") {
const letter = actionButton.dataset.letter || "";
const target = els.browseBody.querySelector('.browse__letter[data-letter="' + letter + '"]');
if (target) target.scrollIntoView({ block: "start" });
} else if (action === "open-screen") {
openScreen(actionButton.dataset.screen || "");
} else if (action === "close-screen") {
closeScreen();
} else if (action === "fridge-open") {
const answerEl = actionButton.closest(".answer");
if (answerEl) openFridgePanel(answerEl);
} else if (action === "cook-now") {
const answerEl = actionButton.closest(".answer");
if (answerEl) saveCookedNow(answerEl);
} else if (action === "fridge-save") {
const answerEl = actionButton.closest(".answer");
const wrap = answerEl ? answerEl.querySelector(".fridge-panel") : null;
if (answerEl && wrap) saveFromPanel(answerEl, wrap);
} else if (action === "fridge-cancel") {
const answerEl = actionButton.closest(".answer");
const panel = answerEl ? answerEl.querySelector(".fridge-panel") : null;
if (panel) {
panel.hidden = true;
panel.innerHTML = "";
}
} else if (action === "fridge-remind") {
const wrap = actionButton.closest("[data-item]");
const itemId = wrap ? wrap.dataset.item : "";
const updated = setItemReminder(itemId, actionButton.dataset.days);
if (updated && wrap) {
wrap.outerHTML = fridgeDoneHtml(updated);
showToast(updated.reminderDays == null ? "Reminder removed." : "Reminder saved on this phone.");
}
} else if (action === "fridge-del") {
const id = actionButton.dataset.id || "";
const list = loadFridge().filter(function (it) { return it.id !== id; });
saveFridge(list);
renderScreen();
showToast("Removed from My fridge.");
} else if (action === "fridge-clear") {
if (actionButton.dataset.armed === "1") {
saveFridge([]);
renderScreen();
showToast("My fridge is empty.");
} else {
actionButton.dataset.armed = "1";
actionButton.textContent = "Tap again to clear all";
}
} else if (action === "notif-on") {
if (typeof Notification !== "undefined") {
try {
const asked = Notification.requestPermission();
if (asked && asked.then) asked.then(function () { renderScreen(); notifyDue(); }, function () { renderScreen(); });
else renderScreen();
} catch (error) { renderScreen(); }
}
} else if (action === "quiz-answer") {
if (quizState && quizState.picked < 0) {
const q = QUIZ[quizState.index];
const pick = Number(actionButton.dataset.i);
quizState.picked = pick;
if (pick === q.correct) quizState.score++;
renderScreen();
}
} else if (action === "quiz-next") {
if (quizState) {
quizState.index++;
quizState.picked = -1;
renderScreen();
els.screenBody.scrollTop = 0;
}
} else if (action === "quiz-restart") {
quizState = { index: 0, score: 0, picked: -1 };
renderScreen();
els.screenBody.scrollTop = 0;
} else {
handleNewAction(action, actionButton);
}
return;
}
const browseItem = event.target.closest(".browse__item[data-food]");
if (browseItem) {
const food = findFood(browseItem.dataset.food);
if (food) {
closeBrowse();
setQuery(food.name, { scroll: true });
}
}
});
els.browseDialog.addEventListener("click", function (event) {
/* A click on the backdrop targets the dialog element itself. */
if (event.target === els.browseDialog) closeBrowse();
});
els.browseDialog.addEventListener("close", function () {
if (!els.screenDialog || !els.screenDialog.open) document.documentElement.classList.remove("modal-open");
});
els.browseDialog.addEventListener("cancel", function () {
if (!els.screenDialog || !els.screenDialog.open) document.documentElement.classList.remove("modal-open");
});
els.screenDialog.addEventListener("click", function (event) {
if (event.target === els.screenDialog) closeScreen();
});
els.screenDialog.addEventListener("close", function () {
if (!els.browseDialog || !els.browseDialog.open) document.documentElement.classList.remove("modal-open");
});
els.screenDialog.addEventListener("cancel", function () {
if (!els.browseDialog || !els.browseDialog.open) document.documentElement.classList.remove("modal-open");
});
/* Escape closes older browsers that do not fire "cancel". */
document.addEventListener("keydown", function (event) {
if (event.key === "Escape" && els.browseDialog.hasAttribute("open")) closeBrowse();
if (event.key === "Escape" && els.screenDialog.hasAttribute("open")) closeScreen();
if (event.key === "Escape" && scanner.open) closeScanner();
if (event.key === "/" && document.activeElement !== els.input && !event.ctrlKey && !event.metaKey && !event.altKey) {
event.preventDefault();
els.input.focus();
}
if (event.key === "Escape" && document.activeElement === els.input && els.input.value) {
els.input.value = "";
render();
}
});
/* Keep the clear button correct if the browser restores a saved value. */
window.addEventListener("pageshow", function () {
if (els.input.value.trim()) render();
});
/* ---------- Camera controls and key box ---------- */
if (els.cameraBtn && els.cameraInput) {
els.cameraBtn.addEventListener("click", openCamera);
els.cameraInput.addEventListener("change", function () {
const file = els.cameraInput.files && els.cameraInput.files[0];
els.cameraInput.value = "";
if (!file) return;
if (navigator.onLine === false) {
setCameraNote("You are offline. The camera needs the internet. Type the food instead.");
return;
}
clearCameraNote();
fileToImage(file).then(function (result) {
const img = result.img;
const w0 = img.naturalWidth || img.width;
const h0 = img.naturalHeight || img.height;
const scale = Math.min(1, PHOTO_MAX / Math.max(w0, h0));
const w = Math.max(1, Math.round(w0 * scale));
const h = Math.max(1, Math.round(h0 * scale));
const canvas = document.createElement("canvas");
canvas.width = w;
canvas.height = h;
canvas.getContext("2d").drawImage(img, 0, 0, w, h);
URL.revokeObjectURL(result.url);
scanner.base = canvas;
scanner.bright = false;
setScannerState("review");
showReview(false);
}).catch(function () {
if (scanner.open) closeScanner();
showPhotoError("unclear", "We could not open that photo. Try taking it again, or type the food instead.");
});
});
}
if (els.settingsBtn) els.settingsBtn.addEventListener("click", openSettings);
if (els.scanClose) els.scanClose.addEventListener("click", closeScanner);
if (els.scanShutter) els.scanShutter.addEventListener("click", captureFrame);
if (els.scanUse) els.scanUse.addEventListener("click", usePhoto);
if (els.scanBrighter) els.scanBrighter.addEventListener("click", function () {
if (!scanner.base) return;
showReview(!scanner.bright);
});
if (els.scanRetake) els.scanRetake.addEventListener("click", function () {
scanner.bright = false;
scanner.base = null;
if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
setScannerState("live");
startStream(scanner.facing).catch(function () {
if (scanner.open) setScannerState("fallback");
});
} else {
closeScanner();
openFilePicker();
}
});
if (els.scanSwitch) els.scanSwitch.addEventListener("click", function () {
const next = scanner.facing === "environment" ? "user" : "environment";
scanner.facing = next;
startStream(next).catch(function () {
scanner.facing = next === "user" ? "environment" : "user";
});
});
if (els.scanFileBtn) els.scanFileBtn.addEventListener("click", openFilePicker);
if (els.scanChoose) els.scanChoose.addEventListener("click", openFilePicker);
/* Stop the camera when the page is hidden, so the battery and camera light turn off. */
document.addEventListener("visibilitychange", function () {
if (document.hidden) {
stopStream();
if (scanner.open && els.scanLiveControls && !els.scanLiveControls.hidden) scanner.paused = true;
if (els.scanShutter) els.scanShutter.disabled = true;
} else {
if (scanner.open && scanner.paused) {
scanner.paused = false;
if (els.scanStage.dataset.state === "live") {
startStream(scanner.facing).catch(function () {
if (scanner.open) setScannerState("fallback");
});
}
}
notifyDue();
refreshFridgeIfOpen();
}
});
window.addEventListener("pagehide", stopStream);
if (els.keySave) {
els.keySave.addEventListener("click", function () {
const value = els.keyInput ? els.keyInput.value.trim() : "";
const model = els.modelInput ? (els.modelInput.value.trim() || DEFAULT_MODEL) : DEFAULT_MODEL;
saveModel(els.modelInput ? els.modelInput.value.trim() : "");
if (els.modelInput) els.modelInput.value = model;
if (!value) {
if (els.keyStatus) els.keyStatus.textContent = "Paste your key in the box first.";
return;
}
if (saveKey(value)) {
if (els.keyInput) els.keyInput.value = "";
clearCameraNote();
if (els.keyStatus) els.keyStatus.textContent = "Saved on this phone.";
} else {
if (els.keyStatus) els.keyStatus.textContent = "This browser did not let us save the key. Check that private mode is off.";
}
});
}
if (els.keyClear) {
els.keyClear.addEventListener("click", function () {
saveKey("");
if (els.keyInput) els.keyInput.value = "";
if (els.keyStatus) els.keyStatus.textContent = "Key removed from this phone.";
});
}
refreshSettings();
/* ---------- Start ---------- */
els.clear.hidden = true;
applyTheme(getThemePref());
applyTextSize(textPref());
renderHomeCards();
try {
const mq = window.matchMedia("(prefers-color-scheme:dark)");
const onScheme = function () { if (getThemePref() === "auto") applyTheme("auto"); };
if (mq.addEventListener) mq.addEventListener("change", onScheme);
else if (mq.addListener) mq.addListener(onScheme);
} catch (error) { /* theme stays as it is */ }
setDailyTip();
updateFridgeCount();
renderFavChips();
renderFirstHint();
setupVoice();
let startQuery = "";
let startBrowse = false;
let startOpen = "";
try {
const params = new URLSearchParams(window.location.search);
startQuery = params.get("q") || "";
startBrowse = params.get("browse") === "1";
startOpen = params.get("open") || "";
} catch (error) {
startQuery = "";
}
if (startQuery.trim()) els.input.value = startQuery;
render();
if (startBrowse) openBrowse();
if (startOpen === "camera") openCamera();
else if (startOpen && SCREENS[startOpen]) openScreen(startOpen);
notifyDue();
/* ---------- Online badge and install hint ---------- */
function updateOnline() {
const offline = navigator.onLine === false;
if (els.offlinePill) els.offlinePill.classList.toggle("is-offline", offline);
if (els.offlinePillText) els.offlinePillText.textContent = offline ? "You are offline" : "Works offline";
}
window.addEventListener("online", function () {
updateOnline();
notifyDue();
});
window.addEventListener("offline", updateOnline);
updateOnline();
let installPrompt = null;
const installBtn = document.getElementById("install-btn");
function isStandalone() {
try {
return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
} catch (error) {
return false;
}
}
function installDismissed() {
try {
return window.localStorage.getItem(INSTALL_KEY) === "1";
} catch (error) {
return false;
}
}
function updateInstallUi() {
if (installBtn) installBtn.hidden = !installPrompt;
if (els.installBanner) els.installBanner.hidden = !installPrompt || installDismissed() || isStandalone();
}
function promptInstall() {
if (!installPrompt) return;
const current = installPrompt;
installPrompt = null;
try { window.localStorage.setItem(INSTALL_KEY, "1"); } catch (error) { /* ignore */ }
if (installBtn) installBtn.hidden = true;
if (els.installBanner) els.installBanner.hidden = true;
try { current.prompt(); } catch (error) { /* the browser did not show the prompt */ }
if (current.userChoice && current.userChoice.then) {
current.userChoice.then(function () {}, function () {});
}
}
window.addEventListener("beforeinstallprompt", function (event) {
event.preventDefault();
installPrompt = event;
updateInstallUi();
});
window.addEventListener("appinstalled", function () {
installPrompt = null;
if (installBtn) installBtn.hidden = true;
if (els.installBanner) els.installBanner.hidden = true;
});
if (installBtn) installBtn.addEventListener("click", promptInstall);
if (els.installBannerBtn) els.installBannerBtn.addEventListener("click", promptInstall);
if (els.installBannerClose) {
els.installBannerClose.addEventListener("click", function () {
try { window.localStorage.setItem(INSTALL_KEY, "1"); } catch (error) { /* ignore */ }
if (els.installBanner) els.installBanner.hidden = true;
});
}
updateInstallUi();
/* ---------- Offline support ---------- */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
window.addEventListener("load", function () {
navigator.serviceWorker.register("./sw.js").catch(function () {
/* The page still works offline when saved or opened as a local file. */
});
});
}
})();
