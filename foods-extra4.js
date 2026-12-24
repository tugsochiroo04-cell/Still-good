/* ============================================================
MORE FOOD DATA, PART 4 — everyday dishes people often ask about.
Same format as the list in foods.js.
============================================================ */
const MORE_FOODS_4 = [
{
name: "Mashed potatoes",
emoji: "🥔",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Cooked potatoes"],
aliases: ["mashed potatoes", "mashed potato", "mash", "instant mash", "mashed sweet potatoes"],
summary: "Mashed potatoes are fine for 3–5 days in the fridge. Eat them soon, and reheat until steaming hot.",
fridge: "3–5 days, covered.",
room: "No more than 2 hours.",
tip: "Spread them flat in a container so they cool fast. Throw them out if they smell sour or feel slimy."
},
{
name: "Cooked potatoes",
emoji: "🥔",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Mashed potatoes"],
aliases: ["cooked potatoes", "cooked potato", "boiled potatoes", "baked potato", "baked potatoes", "roast potatoes", "leftover potatoes", "jacket potato"],
summary: "Cooked potatoes are fine for 3–5 days in the fridge. Eat them soon, and reheat until hot.",
fridge: "3–5 days, covered.",
room: "No more than 2 hours.",
tip: "Never keep cooked potatoes in foil at room temperature. Cool them quickly, then put them in the fridge."
},
{
name: "Roasted vegetables",
emoji: "🥦",
status: "soon",
group: "Fruit & vegetables",
related: ["Cooked vegetables"],
aliases: ["roasted vegetables", "roast vegetables", "roasted veg", "roast veg", "grilled vegetables", "oven vegetables"],
summary: "Roasted vegetables are fine for 3–5 days in the fridge. Eat them soon, and reheat until hot.",
fridge: "3–5 days, covered.",
room: "No more than 2 hours.",
tip: "Cool them within 2 hours and store them in a covered container. Throw them out if they look slimy."
},
{
name: "Rice dishes",
emoji: "🍚",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Cooked rice", "Fried rice"],
aliases: ["rice dishes", "rice dish", "risotto", "paella", "pilaf", "pilau", "rice salad", "cooked rice dish"],
summary: "Rice dishes are fine for 1–2 days in the fridge. Eat them soon, and reheat until steaming hot.",
fridge: "1–2 days, covered.",
room: "No more than 2 hours. Cool rice within 1 hour if you can.",
tip: "Rice left at room temperature can make you ill. If in doubt, throw it out."
},
{
name: "Cereal with milk",
emoji: "🥣",
status: "soon",
group: "Dairy & eggs",
related: ["Milk"],
aliases: ["cereal with milk", "cereal and milk", "milk and cereal", "leftover cereal", "bowl of cereal", "cornflakes with milk"],
summary: "Cereal with milk is fine until it gets soggy. Do not keep leftovers. Throw them out if they sat out for more than 2 hours.",
fridge: "Not worth keeping. Throw out leftovers.",
room: "No more than 2 hours.",
tip: "Pour only as much milk as you will eat. Dry cereal from the box keeps for months."
},
{
name: "Coffee with milk",
emoji: "☕",
status: "soon",
group: "Condiments & drinks",
related: ["Milk", "Tea"],
aliases: ["coffee with milk", "milk coffee", "latte", "cappuccino", "flat white", "iced coffee", "cold coffee", "coffee"],
summary: "Coffee with milk is best drunk within 2 hours. Throw it out if it sat out overnight or smells sour.",
fridge: "1–2 days in a sealed cup, for iced coffee.",
room: "No more than 2 hours.",
tip: "Black coffee left out overnight is safe but tastes stale. Milk coffee left out should go down the sink."
},
{
name: "Meatballs",
emoji: "🍝",
status: "soon",
group: "Meat, fish & protein",
related: ["Ground meat", "Pasta sauce"],
aliases: ["meatballs", "meatball", "turkey meatballs", "chicken meatballs", "veggie meatballs"],
summary: "Cooked meatballs are fine for 3–4 days in the fridge. Eat them soon, and reheat until steaming hot.",
fridge: "3–4 days, covered. Freezer: up to 3 months.",
room: "No more than 2 hours.",
tip: "Raw meatballs should be cooked within 1–2 days, or frozen if you need longer."
},
{
name: "Chili",
emoji: "🌶️",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Stew", "Soup"],
aliases: ["chili", "chilli", "chili con carne", "chilli con carne", "bean chili", "chilli bowl"],
summary: "Chili is fine for 3–4 days in the fridge. Eat it soon, and reheat until bubbling hot.",
fridge: "3–4 days, covered. Freezer: up to 3 months.",
room: "No more than 2 hours.",
tip: "Cool a big pot fast by splitting it into smaller containers. Reheat only the part you will eat."
},
{
name: "Canned food (opened)",
emoji: "🥫",
status: "soon",
group: "Condiments & drinks",
related: ["Baked beans", "Canned tuna"],
aliases: ["canned food", "opened can", "leftover canned food", "tin can", "opened tin", "half a can", "canned food once opened"],
summary: "Food from an opened can is fine for 3–4 days in the fridge. Move it to a bowl or tub, not the can.",
fridge: "3–4 days in a covered bowl or tub.",
room: "No more than 2 hours.",
tip: "Do not store food in the open can, and do not taste from the can. Throw it out if it smells odd or fizzes."
}
];
FOODS.push(...MORE_FOODS_4);
