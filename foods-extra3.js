/* ============================================================
MORE FOOD DATA, PART 3 — breads, sweets, sauces, snacks, drinks.
Same format as the list in foods.js.
============================================================ */
const MORE_FOODS_3 = [
/* ---------- Bread, snacks & sweets ---------- */
{
name: "Pancakes",
emoji: "🥞",
status: "soon",
group: "Bread, snacks & sweets",
related: ["Waffles"],
aliases: ["pancakes", "pancake", "flapjacks", "hotcakes", "crepes", "crêpes"],
summary: "Cooked pancakes are fine for 2–3 days in the fridge. Eat them soon, and reheat until hot.",
fridge: "2–3 days, covered. Freezer: up to 2 months.",
room: "No more than 2 hours.",
tip: "Throw them out if they smell sour. Do not leave them out with fresh cream or berries on top."
},
{
name: "Waffles",
emoji: "🧇",
status: "soon",
group: "Bread, snacks & sweets",
related: ["Pancakes"],
aliases: ["waffles", "waffle", "belgian waffles", "frozen waffles"],
summary: "Cooked waffles are fine for 2–3 days in the fridge. Eat them soon, and reheat until hot and crisp.",
fridge: "2–3 days, covered. Freezer: up to 2 months.",
room: "No more than 2 hours.",
tip: "Cool them fully before you store them, or they go soft."
},
{
name: "Muffins",
emoji: "🧁",
status: "soon",
group: "Bread, snacks & sweets",
related: ["Cake"],
aliases: ["muffins", "muffin", "blueberry muffin", "chocolate chip muffin", "bran muffin"],
summary: "Muffins are fine for 2–3 days at room temperature, or about 1 week in the fridge. Throw them out if they are moldy or smell stale.",
fridge: "About 1 week. Freezer: up to 3 months.",
room: "2–3 days, covered.",
tip: "Muffins with cream or custard fillings should be kept cold and eaten within 2–3 days."
},
{
name: "Cookies",
emoji: "🍪",
status: "eat",
group: "Bread, snacks & sweets",
aliases: ["cookies", "cookie", "biscuits", "biscuit", "chocolate chip cookies", "shortbread"],
summary: "Cookies are fine for 1–2 weeks in a sealed jar or tub. Throw them out if they are moldy or smell rancid.",
fridge: "Not needed. Freezer: up to 3 months.",
room: "1–2 weeks in a sealed jar.",
tip: "Soft cookies keep better with a slice of bread in the jar. Crisp ones keep better in a tin."
},
{
name: "Pie",
emoji: "🥧",
status: "soon",
group: "Bread, snacks & sweets",
aliases: ["pie", "apple pie", "pumpkin pie", "pecan pie", "fruit pie", "quiche", "tart"],
summary: "Fruit pie is fine for 2 days at room temperature or 4–5 days in the fridge. Cream or custard pies keep 2–3 days in the fridge only.",
fridge: "4–5 days for fruit pie. 2–3 days for cream or custard pie.",
room: "Fruit pie: 2 days, covered. Cream pie: no more than 2 hours.",
tip: "Throw pie out if the cream looks runny or smells sour. Store it covered so it does not dry out."
},
{
name: "Custard",
emoji: "🍮",
status: "soon",
group: "Bread, snacks & sweets",
aliases: ["custard", "vanilla custard", "custard pot", "egg custard"],
summary: "Custard is fine for 1–2 days in the fridge once opened or made. Throw it out if it is left out for more than 2 hours.",
fridge: "1–2 days, covered.",
room: "No more than 2 hours.",
tip: "Bring it to a gentle simmer if you reheat it. Do not reheat it twice."
},
{
name: "Pudding",
emoji: "🍮",
status: "soon",
group: "Bread, snacks & sweets",
aliases: ["pudding", "chocolate pudding", "rice pudding", "bread and butter pudding", "dessert pot", "trifle"],
summary: "Milk-based pudding is fine for 2–3 days in the fridge. Throw it out if it smells sour or looks split.",
fridge: "2–3 days, covered.",
room: "No more than 2 hours.",
tip: "Keep shop-bought pots cold until you eat them. Follow the date on the pack."
},
{
name: "Popsicles",
emoji: "🍧",
status: "eat",
group: "Bread, snacks & sweets",
related: ["Ice cream"],
aliases: ["popsicles", "popsicle", "ice pops", "ice lolly", "ice lollies", "freezer pops", "ice blocks"],
summary: "Popsicles are fine until the printed date if they stay frozen solid. Throw them out if they melted and sat out for more than 2 hours.",
fridge: "Not in the fridge. Keep them frozen.",
room: "No more than 2 hours once melted.",
tip: "Do not refreeze a melted popsicle. It will taste fine, but it may have picked up germs."
},
/* ---------- Condiments, sauces & drinks ---------- */
{
name: "Salsa",
emoji: "🥫",
status: "soon",
group: "Condiments & drinks",
aliases: ["salsa", "tomato salsa", "fresh salsa", "salsa dip", "pico de gallo"],
summary: "Opened salsa is fine for 1–2 weeks in the fridge. Throw it out if it smells sour, fizzes, or grows mold.",
fridge: "1–2 weeks after opening.",
room: "No more than 2 hours.",
tip: "Fresh salsa from a deli keeps about 5–7 days. Use a clean spoon each time."
},
{
name: "Guacamole",
emoji: "🥑",
status: "soon",
group: "Condiments & drinks",
related: ["Avocado"],
aliases: ["guacamole", "guac", "avocado dip", "avocado mash"],
summary: "Guacamole is fine for 1–2 days in the fridge. Throw it out if it sat out for more than 2 hours or smells rancid.",
fridge: "1–2 days, with plastic pressed onto the surface.",
room: "No more than 2 hours.",
tip: "Lemon or lime juice slows the browning. Brown spots are harmless; mold or a sour smell is not."
},
{
name: "Hummus",
emoji: "🫘",
status: "soon",
group: "Condiments & drinks",
related: ["Beans"],
aliases: ["hummus", "houmous", "humus", "chickpea dip", "bean dip", "tzatziki"],
summary: "Opened hummus is fine for about 1 week in the fridge. Throw it out if it smells sour or grows mold.",
fridge: "About 1 week after opening.",
room: "No more than 2 hours.",
tip: "Smooth the top and add a little olive oil to keep it fresh. Eat within a few days for the best taste."
},
{
name: "Dips",
emoji: "🥣",
status: "soon",
group: "Condiments & drinks",
aliases: ["dips", "dip", "sour cream dip", "onion dip", "cheese dip", "ranch dip", "spinach dip", "dip pot"],
summary: "Creamy dips are fine for 2–3 days in the fridge once opened. Throw them out if they sat out for more than 2 hours.",
fridge: "2–3 days after opening, covered.",
room: "No more than 2 hours.",
tip: "Do not dip the same chip twice. Scoop some onto a plate instead."
},
{
name: "Salad dressing",
emoji: "🫙",
status: "eat",
group: "Condiments & drinks",
related: ["Mayonnaise"],
aliases: ["salad dressing", "dressing", "vinaigrette", "ranch dressing", "italian dressing", "blue cheese dressing", "caesar dressing"],
summary: "Creamy dressing is fine for 1–2 months in the fridge after opening. Oil and vinegar dressing keeps for months in the cupboard.",
fridge: "1–2 months for creamy dressing. Vinaigrette: 3–4 months.",
room: "Unopened creamy dressing: until the date. Once opened, keep it cold.",
tip: "Shake well before you use it. Throw it out if it smells sour or looks curdled."
},
{
name: "Pasta sauce",
emoji: "🍝",
status: "soon",
group: "Condiments & drinks",
related: ["Pasta"],
aliases: ["pasta sauce", "tomato sauce", "marinara", "bolognese", "spaghetti sauce", "pizza sauce"],
summary: "Opened pasta sauce is fine for 3–4 days in the fridge. Eat it soon, and reheat until it is bubbling hot.",
fridge: "3–4 days after opening, covered.",
room: "Unopened: in a cool cupboard. Opened: no more than 2 hours.",
tip: "Throw it out if it smells sour, fizzes, or grows mold. Do not keep it in the open jar for weeks."
},
{
name: "Soy sauce",
emoji: "🫙",
status: "eat",
group: "Condiments & drinks",
aliases: ["soy sauce", "soya sauce", "tamari", "shoyu", "fish sauce", "oyster sauce", "hoisin sauce"],
summary: "Opened soy sauce is fine for months in the cupboard or fridge. Throw it out if it smells odd or grows mold.",
fridge: "Up to 1 year after opening for the best taste.",
room: "Unopened: in a cool cupboard. Opened: about 6 months in the cupboard.",
tip: "Keep the cap clean. A little salt crystals on the cap are fine."
},
{
name: "Mustard",
emoji: "🫙",
status: "eat",
group: "Condiments & drinks",
aliases: ["mustard", "yellow mustard", "dijon mustard", "wholegrain mustard", "english mustard", "honey mustard"],
summary: "Opened mustard is fine for about 1 year in the fridge. Throw it out if it smells odd or grows mold.",
fridge: "About 1 year after opening.",
room: "Unopened: in a cool cupboard. Opened: keep it in the fridge.",
tip: "Use a clean spoon or knife each time. Mustard does not spoil easily."
},
{
name: "Pickles",
emoji: "🥒",
status: "eat",
group: "Condiments & drinks",
aliases: ["pickles", "pickle", "pickled cucumbers", "pickled onions", "gherkins", "dill pickles", "relish", "chutney"],
summary: "Opened pickles are fine for 1–3 months in the fridge. Throw them out if they smell bad, feel slimy, or grow mold.",
fridge: "1–3 months after opening.",
room: "Unopened: in a cool cupboard. Opened: keep them in the fridge.",
tip: "Use a clean fork each time. Keep the pickles under the vinegar."
},
{
name: "Olives",
emoji: "🫒",
status: "eat",
group: "Condiments & drinks",
aliases: ["olives", "olive", "green olives", "black olives", "kalamata olives", "stuffed olives"],
summary: "Opened olives are fine for 2–4 weeks in the fridge. Throw them out if they smell bad or feel slimy.",
fridge: "2–4 weeks after opening, in their brine.",
room: "Unopened: in a cool cupboard. Opened: no more than 2 hours.",
tip: "Keep them covered in liquid. Olives that are dry or fuzzy should go in the bin."
},
{
name: "Honey",
emoji: "🍯",
status: "eat",
group: "Condiments & drinks",
aliases: ["honey", "raw honey", "manuka honey", "honey jar"],
summary: "Honey is fine for years in a cool cupboard. Throw it out if it smells fermented or grows mold.",
fridge: "Keeping it cold makes it set hard. A cupboard is better.",
room: "Years, in a sealed jar in a cool cupboard.",
tip: "Never give honey to a baby under 1 year old. Stored honey is safe for everyone else."
},
{
name: "Syrup",
emoji: "🍁",
status: "eat",
group: "Condiments & drinks",
aliases: ["syrup", "maple syrup", "golden syrup", "pancake syrup", "corn syrup", "agave syrup"],
summary: "Opened syrup is fine for about 1 year in the cupboard or fridge. Throw it out if it grows mold or smells fermented.",
fridge: "Up to 1 year. Real maple syrup should be kept cold after opening.",
room: "Up to 1 year for most syrups, in a cool cupboard.",
tip: "Wipe the bottle neck so it does not get sticky. A little sugar crystal is normal."
},
{
name: "Olive oil",
emoji: "🫒",
status: "eat",
group: "Condiments & drinks",
aliases: ["olive oil", "extra virgin olive oil", "cooking oil", "vegetable oil", "sunflower oil", "canola oil", "avocado oil"],
summary: "Olive oil is fine for months in a cool, dark cupboard. Throw it out if it smells like old paint or tastes rancid.",
fridge: "Cold makes it cloudy and thick. A cupboard is better.",
room: "About 1 year after opening, away from heat and light.",
tip: "Rancid oil smells waxy and tastes bitter. Buy small bottles if you use it slowly."
},
/* ---------- Snacks & drinks ---------- */
{
name: "Seeds",
emoji: "🌻",
status: "eat",
group: "Bread, snacks & sweets",
related: ["Nuts"],
aliases: ["seeds", "sunflower seeds", "pumpkin seeds", "sesame seeds", "chia seeds", "flax seeds", "hemp seeds", "pepitas"],
summary: "Seeds are fine for 2–3 months in a sealed jar. Throw them out if they smell like old paint or taste bitter.",
fridge: "Up to 6 months. Freezer: up to 1 year.",
room: "2–3 months in a cool, dry place.",
tip: "Rancid seeds taste bitter or soapy. Throw out any that are moldy."
},
{
name: "Popcorn",
emoji: "🍿",
status: "eat",
group: "Bread, snacks & sweets",
aliases: ["popcorn", "popped popcorn", "microwave popcorn", "popcorn kernels", "caramel popcorn"],
summary: "Popped popcorn is fine for 1–2 weeks in a sealed bag or jar. Throw it out if it is stale, moldy, or smells like old oil.",
fridge: "Not needed. Keep it dry and sealed.",
room: "1–2 weeks in a sealed bag or jar.",
tip: "Unpopped kernels keep for about 1 year in a cool cupboard. Add butter just before you eat."
},
{
name: "Chips",
emoji: "🥔",
status: "eat",
group: "Bread, snacks & sweets",
aliases: ["chips", "potato chips", "crisps", "tortilla chips", "corn chips", "cheese puffs", "pretzels"],
summary: "Opened chips are best within 1–2 weeks if the bag is sealed. Throw them out if they are moldy or smell like old oil.",
fridge: "Not needed. Keep them dry and sealed.",
room: "1–2 weeks in a sealed bag, in a cool, dry place.",
tip: "Stale chips are safe but not nice. Warm them in the oven to crisp them up again."
},
{
name: "Crackers",
emoji: "🍘",
status: "eat",
group: "Bread, snacks & sweets",
related: ["Bread"],
aliases: ["crackers", "cracker", "saltines", "crispbread", "water biscuits", "rice cakes"],
summary: "Crackers are fine for 2–4 weeks in a sealed box. Throw them out if they are moldy or smell stale.",
fridge: "Not needed. Keep them dry and sealed.",
room: "2–4 weeks in a sealed box.",
tip: "Soft crackers are safe but dull. Re-crisp them in a warm oven for a few minutes."
},
{
name: "Candy",
emoji: "🍬",
status: "eat",
group: "Bread, snacks & sweets",
related: ["Chocolate"],
aliases: ["candy", "sweets", "sweet", "gummy bears", "gummies", "lollipops", "hard candy", "marshmallows", "licorice"],
summary: "Candy is fine for months in a cool, dry cupboard. Throw it out if it is moldy, sticky, or smells odd.",
fridge: "Not needed. Keep it dry.",
room: "About 6 months in a sealed bag in a cool, dry place.",
tip: "Keep chocolate and candy away from pets. Chocolate is toxic to dogs and cats."
},
{
name: "Soda",
emoji: "🥤",
status: "eat",
group: "Condiments & drinks",
aliases: ["soda", "soft drink", "fizzy drink", "coke", "cola", "lemonade", "sprite", "energy drink", "tonic water"],
summary: "An opened bottle of soda is best finished within 1–2 days in the fridge. Throw it out if it smells odd or grows mold.",
fridge: "1–2 days after opening for the best fizz.",
room: "No more than 2 hours once opened. Unopened cans keep for months.",
tip: "Squeeze the air out of the bottle and cap it tight to keep the fizz."
},
{
name: "Tea",
emoji: "🍵",
status: "eat",
group: "Condiments & drinks",
aliases: ["tea", "brewed tea", "green tea", "black tea", "iced tea", "herbal tea", "sweet tea"],
summary: "Plain brewed tea is best finished the same day. Throw it out if it was left out for more than 2 hours or smells sour.",
fridge: "1–2 days, covered, for the best taste.",
room: "No more than 2 hours.",
tip: "Do not keep tea at room temperature overnight. Throw out milk tea left out on the counter."
}
];
FOODS.push(...MORE_FOODS_3);
