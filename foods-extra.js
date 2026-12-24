/* ============================================================
MORE FOOD DATA — everyday foods people ask about.
Loaded after foods.js. Same format as the list there.
============================================================ */
const MORE_FOODS = [
/* ---------- Meat, fish & protein ---------- */
{
name: "Ground meat",
emoji: "🥩",
status: "soon",
group: "Meat, fish & protein",
related: ["Cooked meat"],
aliases: ["ground meat", "mince", "minced meat", "ground beef", "ground turkey", "ground pork", "hamburger meat", "mince meat"],
summary: "Raw mince is fine for 1–2 days in the fridge. Cook it all the way through, and eat cooked mince within 3–4 days.",
fridge: "1–2 days raw. 3–4 days cooked.",
room: "No more than 2 hours.",
tip: "Mince spoils faster than a whole cut. Freeze it on the day you buy it if you are not cooking it soon."
},
{
name: "Sausages",
emoji: "🌭",
status: "soon",
group: "Meat, fish & protein",
aliases: ["sausages", "sausage", "hot dogs", "hotdog", "frankfurters", "bratwurst", "chorizo", "kielbasa"],
summary: "Raw sausages are fine for 1–2 days in the fridge. Cooked sausages keep 3–4 days.",
fridge: "1–2 days raw. 3–4 days cooked.",
room: "No more than 2 hours.",
tip: "Cook sausages until no pink meat is left inside. Reheat cooked ones until steaming hot."
},
{
name: "Bacon",
emoji: "🥓",
status: "soon",
group: "Meat, fish & protein",
aliases: ["bacon", "bacon rashers", "streaky bacon", "back bacon", "smoked bacon"],
summary: "An opened pack of bacon is fine for 5–7 days in the fridge. Cooked bacon keeps 4–5 days.",
fridge: "5–7 days after opening. Freeze for up to 1 month.",
room: "No more than 2 hours.",
tip: "Throw it out if it feels slimy or smells sour. Cook it until crisp."
},
{
name: "Ham",
emoji: "🍖",
status: "soon",
group: "Meat, fish & protein",
related: ["Deli meat"],
aliases: ["ham", "sliced ham", "cooked ham", "honey ham", "smoked ham", "ham slices"],
summary: "Sliced ham is fine for 3–5 days in the fridge after opening. Eat it soon, and throw it out if it feels slimy.",
fridge: "3–5 days after opening. Unopened packs keep until the printed date.",
room: "No more than 2 hours.",
tip: "Keep it cold on the way home. A whole cooked ham keeps 3–5 days once carved."
},
{
name: "Shrimp",
emoji: "🦐",
status: "soon",
group: "Meat, fish & protein",
related: ["Cooked fish"],
aliases: ["shrimp", "prawns", "prawn", "king prawns", "cooked shrimp", "raw shrimp"],
summary: "Raw shrimp is fine for 1–2 days in the fridge. Cooked shrimp keeps 3–4 days.",
fridge: "1–2 days raw. 3–4 days cooked.",
room: "No more than 2 hours.",
tip: "Cook shrimp until they turn pink and firm. Throw them out if they smell strongly of ammonia."
},
{
name: "Canned tuna",
emoji: "🥫",
status: "eat",
group: "Meat, fish & protein",
related: ["Cooked fish"],
aliases: ["canned tuna", "tinned tuna", "tuna can", "tuna", "canned fish", "tinned fish", "tuna mayo"],
summary: "An unopened can of tuna keeps for years. Once opened, move it to a bowl and eat it within 3–4 days.",
fridge: "3–4 days after opening, covered.",
room: "Unopened: in a cool cupboard. Opened: no more than 2 hours.",
tip: "Do not keep an open can in the fridge; the metal can taste the fish. Use a covered bowl."
},
{
name: "Rotisserie chicken",
emoji: "🍗",
status: "soon",
group: "Meat, fish & protein",
related: ["Cooked chicken"],
aliases: ["rotisserie chicken", "store chicken", "hot chicken", "whole cooked chicken", "supermarket chicken"],
summary: "Eat a hot rotisserie chicken within 2 hours, then chill the meat. Leftover meat keeps 3–4 days in the fridge.",
fridge: "3–4 days once chilled.",
room: "No more than 2 hours.",
tip: "Take the meat off the bone before you store it. Reheat until steaming hot."
},
{
name: "Sushi",
emoji: "🍣",
status: "soon",
group: "Meat, fish & protein",
aliases: ["sushi", "sashimi", "nigiri", "maki", "california roll", "raw fish roll"],
summary: "Eat sushi the same day you buy it. Keep it cold, and throw it out if it sat out for more than 2 hours.",
fridge: "Same day. Do not keep it overnight.",
room: "No more than 2 hours.",
tip: "Pregnant people and anyone with a weak immune system should skip raw fish. Cooked rolls are the safer choice."
},
{
name: "Pet food",
emoji: "🐾",
status: "soon",
group: "Meat, fish & protein",
aliases: ["pet food", "dog food", "cat food", "wet dog food", "wet cat food", "pet food tin"],
summary: "An opened tin or pouch of wet pet food keeps 1–2 days in the fridge. Throw it out after that.",
fridge: "1–2 days, covered.",
room: "No more than 2 hours.",
tip: "Dry pet food keeps its crunch for about 6 weeks in a sealed box after opening."
},
/* ---------- Rice, pasta & leftovers ---------- */
{
name: "Noodles",
emoji: "🍜",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Pasta"],
aliases: ["noodles", "ramen", "egg noodles", "rice noodles", "udon", "soba", "instant noodles", "cooked noodles"],
summary: "Cooked noodles are fine for 3–4 days in the fridge. Eat them soon, and reheat until steaming hot.",
fridge: "3–4 days, covered.",
room: "No more than 2 hours.",
tip: "Throw them out if they feel slimy or smell sour. Keep the broth separate so the noodles do not go soft."
},
{
name: "Fried rice",
emoji: "🍚",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Cooked rice"],
aliases: ["fried rice", "egg fried rice", "special fried rice", "chicken fried rice", "rice leftovers"],
summary: "Fried rice is fine for 1 day in the fridge. Throw it out after 2 days.",
fridge: "1 day. Throw it out after 2 days.",
room: "No more than 2 hours.",
tip: "Cool it fast and chill it within 1 hour. Reheat until steaming hot and only once."
},
{
name: "Stir-fry",
emoji: "🥘",
status: "soon",
group: "Rice, pasta & leftovers",
aliases: ["stir fry", "stir-fry", "stirfry", "wok vegetables", "chicken stir fry", "beef stir fry"],
summary: "A cooked stir-fry is fine for 3–4 days in the fridge. Eat it soon, and reheat until hot.",
fridge: "3–4 days, covered.",
room: "No more than 2 hours.",
tip: "Keep meat and vegetables cold on the way home. Throw it out if it smells sour."
},
{
name: "Curry",
emoji: "🍛",
status: "soon",
group: "Rice, pasta & leftovers",
aliases: ["curry", "chicken curry", "beef curry", "vegetable curry", "korma", "tikka masala", "dal", "dahl"],
summary: "Curry is fine for 3–4 days in the fridge. Eat it soon, and reheat until it is bubbling hot.",
fridge: "3–4 days, covered.",
room: "No more than 2 hours.",
tip: "Cool it in shallow containers so it chills fast. Throw it out if it sat out overnight."
},
{
name: "Stew",
emoji: "🍲",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Soup"],
aliases: ["stew", "beef stew", "lamb stew", "casserole", "hotpot", "ragu"],
summary: "Stew is fine for 3–4 days in the fridge. Eat it soon, and bring it to a rolling boil before you eat it.",
fridge: "3–4 days, covered.",
room: "No more than 2 hours.",
tip: "Stir it while it reheats so it heats all the way through. Only reheat it once."
},
{
name: "Gravy",
emoji: "🥣",
status: "soon",
group: "Rice, pasta & leftovers",
aliases: ["gravy", "meat gravy", "onion gravy", "sauce gravy", "leftover gravy"],
summary: "Gravy is fine for 1–2 days in the fridge. Reheat it to a rolling boil before you pour it.",
fridge: "1–2 days, covered.",
room: "No more than 2 hours.",
tip: "Throw it out if it was left out overnight. Gravy made with meat juices spoils fast."
},
{
name: "Broth",
emoji: "🍵",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Soup"],
aliases: ["broth", "stock", "bone broth", "chicken stock", "vegetable stock", "beef stock"],
summary: "Broth is fine for 3–4 days in the fridge, or up to 3 months in the freezer.",
fridge: "3–4 days. Freezer: up to 3 months.",
room: "No more than 2 hours.",
tip: "Bring it to a rolling boil before you use it. Freeze it in small tubs so you can take out what you need."
},
{
name: "Dumplings",
emoji: "🥟",
status: "soon",
group: "Rice, pasta & leftovers",
aliases: ["dumplings", "dumpling", "gyoza", "potstickers", "wontons", "momos", "pierogi"],
summary: "Cooked dumplings are fine for 3–4 days in the fridge. Frozen dumplings keep for months in the freezer.",
fridge: "3–4 days cooked. Freezer: up to 3 months.",
room: "No more than 2 hours.",
tip: "Reheat until steaming hot all the way through. Do not refreeze dumplings once they have thawed."
},
{
name: "Frozen meals",
emoji: "🧊",
status: "soon",
group: "Rice, pasta & leftovers",
aliases: ["frozen meals", "frozen meal", "ready meal", "ready meals", "tv dinner", "microwave meal", "frozen dinner"],
summary: "A cooked frozen meal keeps 3–4 days in the fridge. Do not refreeze it once it has thawed.",
fridge: "3–4 days cooked.",
room: "No more than 2 hours.",
tip: "Follow the packet. Reheat until steaming hot all the way through, not just at the edges."
},
/* ---------- Dairy & eggs ---------- */
{
name: "Cream",
emoji: "🥛",
status: "soon",
group: "Dairy & eggs",
aliases: ["cream", "heavy cream", "double cream", "single cream", "whipping cream", "fresh cream"],
summary: "Opened cream is fine for 5–7 days in the fridge. Throw it out if it smells sour or looks lumpy.",
fridge: "5–7 days after opening.",
room: "No more than 2 hours.",
tip: "Keep the carton closed and cold. Cream that will not pour smoothly has turned."
},
{
name: "Sour cream",
emoji: "🥣",
status: "soon",
group: "Dairy & eggs",
related: ["Yogurt"],
aliases: ["sour cream", "soured cream", "creme fraiche", "crème fraîche"],
summary: "Opened sour cream is fine for 1–2 weeks in the fridge. Throw it out if it grows mold or smells sour.",
fridge: "1–2 weeks after opening.",
room: "No more than 2 hours.",
tip: "A little liquid on top is normal. Mold is not, so throw out the tub."
},
{
name: "Baby food",
emoji: "🍼",
status: "soon",
group: "Dairy & eggs",
aliases: ["baby food", "baby jar", "baby puree", "baby pouch", "baby food jar", "puree pouch"],
summary: "An opened jar or pouch of baby food keeps 2–3 days in the fridge. Throw it out after that.",
fridge: "2–3 days after opening, covered.",
room: "No more than 2 hours.",
tip: "Spoon some into a bowl and feed from that. Do not feed from the jar and keep the rest."
},
{
name: "Baby formula",
emoji: "🍼",
status: "soon",
group: "Dairy & eggs",
aliases: ["baby formula", "formula", "infant formula", "baby milk", "formula milk", "made up formula"],
summary: "Made formula must be used within 2 hours. Throw out anything the baby does not drink.",
fridge: "Do not store made formula. Make each bottle fresh.",
room: "No more than 2 hours.",
tip: "Follow the tin exactly. Do not add extra powder, and do not keep half-finished bottles."
}
];
FOODS.push(...MORE_FOODS);
