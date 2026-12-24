/* ============================================================
MORE FOOD DATA, PART 2 — fruit, vegetables, cans and dairy.
Same format as the list in foods.js.
============================================================ */
const MORE_FOODS_2 = [
/* ---------- Fruit & vegetables ---------- */
{
name: "Apples",
emoji: "🍎",
status: "eat",
group: "Fruit & vegetables",
related: ["Cut fruit"],
aliases: ["apples", "apple", "gala", "fuji", "granny smith", "red apple", "green apple"],
summary: "Apples are fine for 1–2 weeks on the counter or 4–6 weeks in the fridge. Cut away a bruise; throw one out if it is moldy or soft and oozing.",
fridge: "4–6 weeks in the crisper drawer.",
room: "1–2 weeks in a cool spot.",
tip: "Keep apples away from other fruit; they make it ripen faster."
},
{
name: "Oranges",
emoji: "🍊",
status: "eat",
group: "Fruit & vegetables",
related: ["Cut fruit"],
aliases: ["oranges", "orange", "mandarin", "mandarins", "tangerine", "clementine", "grapefruit", "naval orange"],
summary: "Oranges are fine for about 1 week at room temperature or 2–3 weeks in the fridge. Throw one out if it is moldy or squishy.",
fridge: "2–3 weeks in the fridge.",
room: "About 1 week in a cool spot.",
tip: "A little green on the peel is fine. Mold or a soft, wet spot is not."
},
{
name: "Bananas",
emoji: "🍌",
status: "eat",
group: "Fruit & vegetables",
related: ["Fruit (whole)"],
aliases: ["bananas", "banana", "ripe banana", "overripe banana", "plantain", "plantains"],
summary: "Bananas are fine for 2–3 days on the counter, or about 1 week in the fridge. An overripe banana is fine for baking; throw it out if it is moldy or oozing.",
fridge: "About 1 week. The skin will turn brown, but the fruit is fine.",
room: "2–3 days. Green bananas keep longer.",
tip: "Freeze ripe bananas in pieces for smoothies. Black skin does not mean bad inside."
},
{
name: "Berries",
emoji: "🫐",
status: "soon",
group: "Fruit & vegetables",
related: ["Cut fruit"],
aliases: ["berries", "strawberries", "strawberry", "blueberries", "blueberry", "raspberries", "raspberry", "blackberries", "blackberry", "fruit berries"],
summary: "Fresh berries are fine for 3–7 days in the fridge. Eat them soon, and throw them out if they are moldy, slimy, or leaking juice.",
fridge: "3–7 days, unwashed, in the fridge.",
room: "No more than 2 hours once washed.",
tip: "Wait to wash them until you eat them. Pick out any moldy berry so it does not spread."
},
{
name: "Grapes",
emoji: "🍇",
status: "soon",
group: "Fruit & vegetables",
related: ["Fruit (whole)"],
aliases: ["grapes", "grape", "red grapes", "green grapes", "black grapes", "raisins"],
summary: "Grapes are fine for about 1 week in the fridge. Eat them soon, and throw them out if they are moldy or smell like vinegar.",
fridge: "About 1 week in a sealed bag.",
room: "No more than 2 hours once washed.",
tip: "Keep them dry and cold. Cut grapes in half for young children."
},
{
name: "Watermelon",
emoji: "🍉",
status: "soon",
group: "Fruit & vegetables",
related: ["Cut fruit"],
aliases: ["watermelon", "seedless watermelon", "watermelon slice"],
summary: "A cut watermelon is fine for 3–4 days in the fridge. Eat it soon, and throw it out if it smells sour or feels slimy.",
fridge: "3–4 days cut, wrapped. A whole one keeps about 1 week.",
room: "No more than 2 hours once cut.",
tip: "Wash the outside before you cut it, so germs do not get onto the flesh."
},
{
name: "Melon",
emoji: "🍈",
status: "soon",
group: "Fruit & vegetables",
related: ["Cut fruit"],
aliases: ["melon", "cantaloupe", "cantaloup", "honeydew", "rockmelon", "galia melon", "melon slices"],
summary: "A cut melon is fine for 3–4 days in the fridge. Throw it out if it sat out for more than 2 hours or smells sour.",
fridge: "3–4 days cut, covered.",
room: "No more than 2 hours once cut.",
tip: "Melon grows germs fast once cut. Keep it cold at picnics and buffets."
},
{
name: "Pineapple",
emoji: "🍍",
status: "soon",
group: "Fruit & vegetables",
related: ["Cut fruit"],
aliases: ["pineapple", "pineapple chunks", "pineapple slices", "pineapple rings"],
summary: "Cut pineapple is fine for 3–4 days in the fridge. A whole pineapple keeps 2–3 days at room temperature.",
fridge: "3–4 days cut, covered.",
room: "2–3 days whole. No more than 2 hours once cut.",
tip: "Throw it out if it smells like alcohol or turns brown and slimy."
},
{
name: "Tomatoes",
emoji: "🍅",
status: "eat",
group: "Fruit & vegetables",
related: ["Raw vegetables"],
aliases: ["tomatoes", "tomato", "cherry tomatoes", "plum tomatoes", "beef tomato", "sliced tomato"],
summary: "Whole tomatoes are fine for about 1 week on the counter. Cut tomatoes keep 2–3 days in the fridge.",
fridge: "2–3 days once cut. Whole tomatoes last longer on the counter.",
room: "About 1 week whole. No more than 2 hours once cut.",
tip: "Keep tomatoes out of the fridge if you can; they taste better. Throw out any that are moldy or leaking."
},
{
name: "Mushrooms",
emoji: "🍄",
status: "soon",
group: "Fruit & vegetables",
related: ["Cooked vegetables"],
aliases: ["mushrooms", "mushroom", "button mushrooms", "cremini", "portobello", "shiitake", "sliced mushrooms"],
summary: "Fresh mushrooms are fine for 3–5 days in the fridge. Cooked mushrooms keep 3–4 days.",
fridge: "3–5 days raw. 3–4 days cooked.",
room: "No more than 2 hours.",
tip: "Keep them in a paper bag, not plastic. Throw out any that are slimy or smell fishy."
},
{
name: "Spinach",
emoji: "🥬",
status: "soon",
group: "Fruit & vegetables",
related: ["Leafy greens"],
aliases: ["spinach", "baby spinach", "spinach leaves", "cooked spinach", "frozen spinach"],
summary: "Fresh spinach is fine for 3–5 days in the fridge. Cooked spinach keeps 3–4 days.",
fridge: "3–5 days raw, unwashed. 3–4 days cooked.",
room: "No more than 2 hours.",
tip: "Throw it out when it is slimy or wilted. Wash it just before you eat it."
},
{
name: "Cut vegetables",
emoji: "🥕",
status: "soon",
group: "Fruit & vegetables",
related: ["Raw vegetables"],
aliases: ["cut vegetables", "cut veggies", "sliced vegetables", "prepared vegetables", "chopped vegetables", "vegetable tray", "veggie tray"],
summary: "Cut or prepped vegetables are best within 3–4 days in the fridge. Throw them out if they are slimy or smell off.",
fridge: "3–4 days, covered, in a sealed box.",
room: "No more than 2 hours.",
tip: "Keep them cold at parties. Dip should not sit out for more than 2 hours either."
},
{
name: "Coleslaw",
emoji: "🥗",
status: "soon",
group: "Fruit & vegetables",
related: ["Deli salad"],
aliases: ["coleslaw", "slaw", "cabbage slaw", "creamy coleslaw"],
summary: "Coleslaw is fine for 3–4 days in the fridge. Throw it out if it sat out for more than 2 hours or smells sour.",
fridge: "3–4 days, covered.",
room: "No more than 2 hours.",
tip: "Creamy slaw spoils fast in the heat. Keep the bowl on ice at a picnic."
},
{
name: "Potato salad",
emoji: "🥔",
status: "soon",
group: "Fruit & vegetables",
related: ["Deli salad"],
aliases: ["potato salad", "potato mayo salad", "creamy potato salad"],
summary: "Potato salad is fine for 3–4 days in the fridge. Throw it out if it sat out for more than 2 hours.",
fridge: "3–4 days, covered.",
room: "No more than 2 hours.",
tip: "Cool it quickly after you make it, and keep it cold at buffets."
},
/* ---------- Canned food ---------- */
{
name: "Baked beans",
emoji: "🫘",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Beans"],
aliases: ["baked beans", "canned baked beans", "tinned beans", "beans on toast"],
summary: "Opened baked beans are fine for 3–4 days in the fridge. Eat them soon, and reheat until steaming hot.",
fridge: "3–4 days after opening, covered.",
room: "Unopened: in a cool cupboard. Opened: no more than 2 hours.",
tip: "Move leftover beans to a bowl, not the can. Throw them out if they fizz or smell sour."
},
{
name: "Canned soup",
emoji: "🥫",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Soup"],
aliases: ["canned soup", "tinned soup", "soup can", "tomato soup", "chicken noodle soup", "cup soup"],
summary: "Opened canned soup is fine for 3–4 days in the fridge. Reheat it until it is bubbling hot.",
fridge: "3–4 days after opening, covered.",
room: "Unopened: in a cool cupboard. Opened: no more than 2 hours.",
tip: "Do not keep soup in the open can; use a covered container."
},
{
name: "Canned vegetables",
emoji: "🥫",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Cooked vegetables"],
aliases: ["canned vegetables", "tinned vegetables", "canned corn", "tinned corn", "canned peas", "canned carrots", "canned tomatoes", "tinned tomatoes", "chopped tomatoes"],
summary: "Opened canned vegetables are fine for 3–4 days in the fridge. Eat them soon, and reheat until hot.",
fridge: "3–4 days after opening, covered.",
room: "Unopened: in a cool cupboard. Opened: no more than 2 hours.",
tip: "Rinse canned beans and corn before you eat them to cut the salt."
},
{
name: "Canned fruit",
emoji: "🍑",
status: "soon",
group: "Fruit & vegetables",
related: ["Cut fruit"],
aliases: ["canned fruit", "tinned fruit", "peach slices", "canned peaches", "canned pears", "canned pineapple", "fruit cocktail", "mandarin segments"],
summary: "Opened canned fruit is fine for 3–4 days in the fridge. Throw it out if it smells fermented or the syrup looks cloudy.",
fridge: "3–4 days after opening, covered.",
room: "Unopened: in a cool cupboard. Opened: no more than 2 hours.",
tip: "Store it in a glass or plastic bowl, not the can. Choose fruit in juice rather than syrup."
},
/* ---------- Dairy & eggs ---------- */
{
name: "Cream cheese",
emoji: "🧀",
status: "soon",
group: "Dairy & eggs",
related: ["Soft cheese"],
aliases: ["cream cheese", "philadelphia", "whipped cream cheese", "cream cheese spread"],
summary: "Opened cream cheese is fine for about 1–2 weeks in the fridge. Throw it out if you see mold or it smells sour.",
fridge: "1–2 weeks after opening.",
room: "No more than 2 hours.",
tip: "Use a clean knife each time. Mold in soft cheese means the whole pack should go."
},
{
name: "Cottage cheese",
emoji: "🧀",
status: "soon",
group: "Dairy & eggs",
related: ["Soft cheese"],
aliases: ["cottage cheese", "curds and whey"],
summary: "Opened cottage cheese is fine for about 1 week in the fridge. Throw it out if it smells sour or grows mold.",
fridge: "About 1 week after opening.",
room: "No more than 2 hours.",
tip: "Keep the lid clean. Watery liquid on top is normal; slime or mold is not."
},
{
name: "Parmesan",
emoji: "🧀",
status: "eat",
group: "Dairy & eggs",
related: ["Cheese (hard)"],
aliases: ["parmesan", "parmigiano", "parmesan cheese", "pecorino", "grana padano", "hard grated cheese"],
summary: "A block of parmesan is fine for 2–4 months in the fridge. Shredded or grated parmesan keeps about 2 weeks.",
fridge: "2–4 months as a block. About 2 weeks grated.",
room: "No more than 2 hours.",
tip: "Cut off a small mold spot with 1 inch (2.5 cm) around it. Throw out grated cheese with mold."
},
{
name: "Margarine",
emoji: "🧈",
status: "eat",
group: "Dairy & eggs",
related: ["Butter"],
aliases: ["margarine", "marge", "spread", "butter spread", "dairy free spread", "olive spread"],
summary: "Margarine is fine for 1–2 months in the fridge, or until the printed date if unopened.",
fridge: "1–2 months after opening.",
room: "1–2 days, covered, in a cool spot. Throw it out if it smells rancid.",
tip: "Keep it wrapped so it does not pick up fridge smells. Freeze extra packs for up to 6 months."
}
];
FOODS.push(...MORE_FOODS_2);
