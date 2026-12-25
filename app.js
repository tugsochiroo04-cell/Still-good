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
x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
};
const RECENT_KEY = "still-good:recent-foods";
const KEY_STORAGE = "still-good:gemini-key";
const MODEL_STORAGE = "still-good:gemini-model";
const FRIDGE_KEY = "still-good:fridge";
const THEME_KEY = "still-good:theme";
const INSTALL_KEY = "still-good:install-dismissed";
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
scanUse: document.getElementById("scanner-use")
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
const actions = food.kind === "food"
? '<div class="card-actions">' +
'<button class="btn btn--sm" type="button" data-action="fridge-open">' + ICONS.fridge + "Save to My fridge</button>" +
(cooked ? '<button class="btn btn--sm btn--ghost" type="button" data-action="cook-now">' + ICONS.cook + "I cooked this today</button>" : "") +
'<button class="btn btn--sm btn--ghost" type="button" data-action="send-text">' + ICONS.send + "Send as message</button>" +
'</div><div class="fridge-panel" id="fridge-panel" hidden></div>'
: "";
return (
'<article class="answer answer--' + food.status + '" data-food="' + food.id + '">' +
'<div class="answer__top">' +
'<span class="status-pill">' + ICONS[status.icon] + escapeHtml(label) + "</span>" +
'<span class="answer__meta">' +
'<span class="answer__kind">' + kindLabel + "</span>" +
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
if (group === "Meat, fish & protein") return /fish|salmon|tuna|shrimp|prawn|crab|sushi|lobster|mussel|oyster|sardine/.test(name) ? "Fish & seafood" : "Meat & protein";
if (group === "Dairy & eggs") return "Dairy";
if (group === "Rice, pasta & leftovers") return "Cooked leftovers";
if (group === "Fruit & vegetables") return /fruit|avocado|banana|apple|orange|berr|grape|melon|pineapple|juice|smoothie|mango|peach|pear/.test(name) ? "Fruit" : "Vegetables";
if (group === "Bread, snacks & sweets") return /bread|bagel|tortilla|pancake|waffle|muffin|cracker|popcorn|cereal|doughnut|biscuit/.test(name) ? "Bread & grains" : "Pantry & snacks";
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
quiz: { kicker: "Food safety quiz", title: "How well do you know your fridge?", render: quizScreenHtml }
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
const scanner = { open: false, stream: null, facing: "environment", bright: false, base: null, paused: false };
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
if (els.settingsBox) {
els.settingsBox.open = true;
els.settingsBox.scrollIntoView({ block: "center" });
}
}
function keyHintText() {
return 'Add your free camera key from <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> in Camera and settings below, then tap the camera again. Or type the food.';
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
function setScannerState(state) {
const live = state === "live";
const review = state === "review";
const fallback = state === "fallback";
els.scanner.hidden = false;
els.scanner.dataset.state = state;
if (!live) stopStream();
els.scanVideo.hidden = !live;
els.scanPreview.hidden = !review;
els.scanGuide.hidden = !live;
els.scanHint.hidden = !live;
els.scanLiveControls.hidden = !live;
els.scanReviewControls.hidden = !review;
els.scanFallback.hidden = !fallback;
els.scanTitle.textContent = review ? "Use this photo?" : "Scan a food";
if (live) {
els.scanShutter.disabled = true;
els.scanHint.textContent = "Center the food, fill the frame";
}
document.documentElement.classList.add("modal-open");
scanner.open = true;
}
function closeScanner() {
if (!els.scanner) return;
stopStream();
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
const ready = function () { if (scanner.stream === stream) els.scanShutter.disabled = false; };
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
if (!getKey()) {
showKeyHint();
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
closeScanner();
const comma = dataUrl.indexOf(",");
if (comma === -1) {
showPhotoError("unclear", "We could not open that photo. Try taking it again, or type the food instead.");
return;
}
handleBase64(dataUrl.slice(comma + 1));
}
/* One call to Gemini. Resolves with { status, text } so the caller can pick a gentle message. */
function askGemini(base64, key, model) {
const controller = typeof AbortController === "function" ? new AbortController() : null;
const timer = setTimeout(function () {
if (controller) controller.abort();
}, 25000);
const body = JSON.stringify({
contents: [{ parts: [
{ text: PHOTO_PROMPT },
{ inline_data: { mime_type: "image/jpeg", data: base64 } }
] }],
generationConfig: { temperature: 0, maxOutputTokens: 160 }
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
function askWithFallback(base64, key) {
const chosen = getModel();
const models = [chosen].concat(FALLBACK_MODELS.filter(function (name) { return name !== chosen; }));
let index = 0;
function next() {
if (index >= models.length) return Promise.resolve({ status: 503, text: "" });
const model = models[index++];
return askGemini(base64, key, model).then(function (result) {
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
function showPhotoError(kind, message) {
clearTimeout(renderTimer);
lastPhoto = null;
const titles = {
key: "That camera key did not work.",
busy: "The camera is busy.",
unclear: "We could not read that photo.",
offline: "You are offline.",
net: "The camera could not connect."
};
const labels = {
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
extra: photoFallbackChips("")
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
showKeyHint();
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
showPhotoError("key", "That camera key did not work. Check your key in Camera and settings, or type the food instead.");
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
/* ---------- Events ---------- */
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
const queryButton = event.target.closest("[data-query]");
if (queryButton) {
clearCameraNote();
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
if (!getKey()) {
showKeyHint();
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
try {
const mq = window.matchMedia("(prefers-color-scheme:dark)");
const onScheme = function () { if (getThemePref() === "auto") applyTheme("auto"); };
if (mq.addEventListener) mq.addEventListener("change", onScheme);
else if (mq.addListener) mq.addListener(onScheme);
} catch (error) { /* theme stays as it is */ }
setDailyTip();
updateFridgeCount();
setupVoice();
let startQuery = "";
let startBrowse = false;
try {
const params = new URLSearchParams(window.location.search);
startQuery = params.get("q") || "";
startBrowse = params.get("browse") === "1";
} catch (error) {
startQuery = "";
}
if (startQuery.trim()) els.input.value = startQuery;
render();
if (startBrowse) openBrowse();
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
