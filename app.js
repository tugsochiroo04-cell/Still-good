/* ============================================================
APP CODE — you should not need to change anything below here.
============================================================ */
(function () {
"use strict";
const STATUS = {
eat: { label: "Eat it", icon: "check", hint: "Fine to eat now, if it has been stored right." },
soon: { label: "Eat it soon", icon: "clock", hint: "Still safe now, but not for long." },
toss: { label: "Throw it out", icon: "trash", hint: "Not worth the risk. When in doubt, throw it out." }
};
const GROUP_ORDER = [
"Dairy & eggs",
"Meat, fish & protein",
"Rice, pasta & leftovers",
"Bread, snacks & sweets",
"Fruit & vegetables",
"Condiments & drinks",
"Quick safety checks"
];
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
download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 10.5l4.5 4.5 4.5-4.5M5 19.5h14"/></svg>'
};
const RECENT_KEY = "still-good:recent-foods";
const els = {
input: document.getElementById("food-search"),
form: document.getElementById("search-form"),
clear: document.getElementById("clear-btn"),
note: document.getElementById("search-note"),
hero: document.getElementById("hero"),
result: document.getElementById("result"),
popular: document.getElementById("popular"),
browseDialog: document.getElementById("browse-dialog"),
browseBody: document.getElementById("browse-body")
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
function answerCard(result, related) {
const food = result.entry;
const status = STATUS[food.status] || STATUS.eat;
const label = food.label || status.label;
const hint = result.fuzzy
? "Closest match for “" + (els.input.value.trim() || food.name) + "”."
: (food.hint || status.hint);
const kindLabel = food.kind === "check" ? "Safety check" : "Food check";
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
'<p class="tip"><span class="tip__icon" aria-hidden="true">' + ICONS.bulb + "</span><span><strong>Good to know:</strong> " + escapeHtml(food.tip) + "</span></p>" +
doubtMarkup() +
"</article>" +
relatedMarkup(related)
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
function shareAnswer() {
const titleNode = document.querySelector(".answer__title");
const name = titleNode ? titleNode.textContent : "";
const text = "Is it still good? Check " + (name || "this food") + ".";
const url = window.location.href;
if (navigator.share) {
navigator.share({ title: "Is it still good?", text: text, url: url }).catch(function () {});
return;
}
if (navigator.clipboard && navigator.clipboard.writeText) {
navigator.clipboard.writeText(url).then(function () {
setNote("Link copied. Send it to whoever needs it.");
}).catch(function () {
setNote("Could not copy the link. Copy it from the address bar.");
});
} else {
setNote("Copy the link from the address bar to share this answer.");
}
}
/* ---------- Browse dialog ---------- */
let browseBuilt = false;
function buildBrowseList() {
const html = GROUP_ORDER.map(function (group) {
const foods = FOODS.filter(function (food) { return food.group === group; });
if (!foods.length) return "";
const isChecks = group === "Quick safety checks";
return (
'<section class="browse__group">' +
"<h3>" + escapeHtml(group) + "</h3>" +
(isChecks ? '<p class="browse__hint">Start here if something was left out or looks wrong.</p>' : "") +
'<div class="browse__grid">' +
foods.map(function (food) {
return (
'<button class="browse__item' + (isChecks ? " browse__item--check" : "") + '" type="button" data-food="' + food.id + '">' +
'<span class="browse__emoji" aria-hidden="true">' + food.emoji + "</span>" +
"<span>" + escapeHtml(food.name) + "</span>" +
"</button>"
);
}).join("") +
"</div>" +
"</section>"
);
}).join("");
els.browseBody.innerHTML = html + '<p class="browse__foot">Tap any food to see its answer.</p>';
browseBuilt = true;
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
/* ---------- Events ---------- */
/* Wait for a short pause in typing so slow phones do one render, not one per key. */
let renderTimer = 0;
els.input.addEventListener("input", function () {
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
/* Chips, related matches, "Did you mean", and footer "Back to top" links. */
document.addEventListener("click", function (event) {
const queryButton = event.target.closest("[data-query]");
if (queryButton) {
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
}
return;
}
const browseItem = event.target.closest(".browse__item[data-food]");
if (browseItem) {
const food = FOODS.find(function (item) { return item.id === browseItem.dataset.food; });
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
document.documentElement.classList.remove("modal-open");
});
els.browseDialog.addEventListener("cancel", function () {
document.documentElement.classList.remove("modal-open");
});
/* Escape closes older browsers that do not fire "cancel". */
document.addEventListener("keydown", function (event) {
if (event.key === "Escape" && els.browseDialog.hasAttribute("open")) closeBrowse();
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
/* ---------- Start ---------- */
els.clear.hidden = true;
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
/* ---------- Install prompt (Chrome, Edge and other Chromium browsers) ---------- */
let installPrompt = null;
const installBtn = document.getElementById("install-btn");
window.addEventListener("beforeinstallprompt", function (event) {
event.preventDefault();
installPrompt = event;
if (installBtn) installBtn.hidden = false;
});
if (installBtn) {
installBtn.addEventListener("click", function () {
if (!installPrompt) return;
installPrompt.prompt();
const current = installPrompt;
installPrompt = null;
if (current.userChoice && current.userChoice.then) {
current.userChoice.then(function (choice) {
if (choice && choice.outcome === "accepted") installBtn.hidden = true;
}).catch(function () {});
}
});
}
window.addEventListener("appinstalled", function () {
if (installBtn) installBtn.hidden = true;
});
/* ---------- Offline support ---------- */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
window.addEventListener("load", function () {
navigator.serviceWorker.register("./sw.js").catch(function () {
/* The page still works offline when saved or opened as a local file. */
});
});
}
})();
