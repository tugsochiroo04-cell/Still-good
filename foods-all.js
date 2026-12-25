/* ============================================================
FOOD DATA — edit or add foods here.
------------------------------------------------------------
Each food is one object in the FOODS list below.
name     The title shown on the answer card
emoji    A small visual clue
status   "eat"  = Eat it
"soon" = Eat it soon
"toss" = Throw it out
label    Optional. Replaces the status label (used for raw meat:
"Cook it soon", so nobody thinks raw chicken is ready to eat).
aliases  Other names people may type. More aliases = easier to find.
summary  One or two short sentences: what to do.
fridge   How long it keeps in the fridge (or freezer, if that applies).
room     How long it keeps at room temperature.
tip      One extra useful detail.
group    Where it appears in the "Browse all" list.
kind     Leave out for normal foods. Use "check" for safety checks
such as "left out overnight" and "moldy food".
related  Optional. Names of other foods to offer under "Also check"
when this food is the top answer (for example, Raw chicken
under Cooked chicken).
To add a food: copy one object, change the words, and save.
The food count, search, and browse list update by themselves.
============================================================ */
const FOODS = [
/* ---------- Dairy & eggs ---------- */
{
name: "Milk",
emoji: "🥛",
status: "eat",
group: "Dairy & eggs",
related: ["Plant milk"],
aliases: ["milk", "cow milk", "whole milk", "skim milk", "semi skimmed milk", "2 percent milk", "dairy milk", "fresh milk"],
summary: "Fine until the printed date if kept cold. Once opened, use it within 3–5 days, even if the date is later.",
fridge: "Until the printed date (unopened). 3–5 days after opening.",
room: "No more than 2 hours. Throw it out if it sat out longer.",
tip: "If it smells sour, looks curdled, or is past its use-by date, throw it out."
},
{
name: "Plant milk",
emoji: "🥛",
status: "eat",
group: "Dairy & eggs",
aliases: ["plant milk", "oat milk", "almond milk", "soy milk", "soya milk", "rice milk", "non dairy milk", "dairy free milk"],
summary: "Fine until the printed date if unopened and kept cold. Once opened, use it within 5–7 days.",
fridge: "Until the printed date (unopened). 5–7 days after opening.",
room: "No more than 2 hours.",
tip: "Shake well. Throw it out if it smells sour, looks lumpy, or the carton puffed up."
},
{
name: "Eggs",
emoji: "🥚",
status: "eat",
group: "Dairy & eggs",
related: ["Hard-boiled eggs"],
aliases: ["eggs", "egg", "raw eggs", "chicken eggs"],
summary: "Fine until the use-by date if kept in the fridge. Throw out eggs that are cracked, leaking, or smell bad.",
fridge: "3–5 weeks from the day you buy them.",
room: "No more than 2 hours.",
tip: "Store them in the fridge, not the door, where the temperature stays steady."
},
{
name: "Hard-boiled eggs",
emoji: "🥚",
status: "soon",
group: "Dairy & eggs",
related: ["Eggs"],
aliases: ["hard boiled eggs", "hard boiled egg", "boiled eggs", "boiled egg", "deviled eggs"],
summary: "Fine for 1 week in the fridge. Eat them soon, and throw them out if they sat out for more than 2 hours.",
fridge: "1 week, peeled or unpeeled, in a covered container.",
room: "No more than 2 hours.",
tip: "Peeled eggs dry out faster, so keep them covered."
},
{
name: "Yogurt",
emoji: "🥣",
status: "eat",
group: "Dairy & eggs",
aliases: ["yogurt", "yoghurt", "greek yogurt", "greek yoghurt", "plain yogurt", "fruit yogurt"],
summary: "Fine until the printed date if kept cold. Once opened, eat it within 5–7 days.",
fridge: "Until the printed date (unopened). 5–7 days after opening.",
room: "No more than 2 hours.",
tip: "A little liquid on top is normal. Mold, a swollen lid, or a bad smell means throw it out."
},
{
name: "Cheese (hard)",
emoji: "🧀",
status: "eat",
group: "Dairy & eggs",
related: ["Soft cheese"],
aliases: ["cheese", "hard cheese", "cheddar", "swiss cheese", "parmesan", "parmigiano", "gouda", "edam", "block cheese", "cheese block"],
summary: "Hard cheese like cheddar is fine for 2–4 weeks after opening. You can cut off a small spot of mold, 1 inch around it.",
fridge: "2–4 weeks after opening, wrapped.",
room: "No more than 2 hours.",
tip: "Throw out sliced or shredded cheese with mold. For hard cheese, cut 1 inch (2.5 cm) around the mold."
},
{
name: "Soft cheese",
emoji: "🧀",
status: "soon",
group: "Dairy & eggs",
related: ["Cheese (hard)"],
aliases: ["soft cheese", "cream cheese", "cottage cheese", "mozzarella", "brie", "camembert", "feta", "ricotta", "goat cheese", "shredded cheese", "sliced cheese"],
summary: "Soft cheese like cream cheese, cottage cheese, or mozzarella is fine for about 1–2 weeks after opening. Throw it out if you see mold.",
fridge: "1–2 weeks after opening. Eat fresh mozzarella within about 1 week.",
room: "No more than 2 hours.",
tip: "Mold can spread through soft cheese where you cannot see it. Do not scoop it out; throw out the pack."
},
{
name: "Butter",
emoji: "🧈",
status: "eat",
group: "Dairy & eggs",
aliases: ["butter", "salted butter", "unsalted butter", "stick butter", "butter stick"],
summary: "Fine for 1–2 months in the fridge. Salted butter can sit out for 1–2 days if it is covered.",
fridge: "1–2 months after purchase.",
room: "1–2 days, covered, in a cool spot. Throw it out if it smells rancid.",
tip: "Freeze extra butter for up to 6 months. Keep it wrapped so it does not pick up fridge smells."
},
/* ---------- Meat, fish & protein ---------- */
{
name: "Cooked chicken",
emoji: "🍗",
status: "soon",
group: "Meat, fish & protein",
related: ["Raw chicken"],
aliases: ["chicken", "cooked chicken", "leftover chicken", "roast chicken", "rotisserie chicken", "grilled chicken", "chicken breast", "chicken thigh", "chicken nuggets", "chicken curry", "chicken wings"],
summary: "Cooked chicken is fine for 3–4 days in the fridge. Eat it soon, or freeze it if you need longer.",
fridge: "3–4 days, in a covered container.",
room: "No more than 2 hours.",
tip: "Reheat until steaming hot all the way through. Cold chicken is fine for a sandwich if it stayed cold."
},
{
name: "Raw chicken",
emoji: "🍗",
status: "soon",
label: "Cook it soon",
hint: "Keep it cold and cook or freeze it within 2 days.",
group: "Meat, fish & protein",
related: ["Cooked chicken"],
aliases: ["raw chicken", "uncooked chicken", "raw chicken breast", "raw chicken thighs"],
summary: "Raw chicken is fine for 1–2 days in the fridge. Cook or freeze it within 2 days, and never leave it out on the counter.",
fridge: "1–2 days, on the bottom shelf in a sealed container.",
room: "No more than 2 hours.",
tip: "Thaw it in the fridge, not on the counter. Wash your hands and board after touching raw chicken."
},
{
name: "Cooked meat",
emoji: "🥩",
status: "soon",
group: "Meat, fish & protein",
related: ["Raw meat"],
aliases: ["meat", "cooked meat", "leftover meat", "beef", "pork", "lamb", "steak", "roast beef", "pot roast", "meatballs", "meatloaf", "burger patty", "hamburger", "mince", "bacon", "sausage", "pulled pork", "brisket", "cooked beef", "cooked pork"],
summary: "Leftover cooked meat is fine for 3–4 days in the fridge. Eat it soon, or freeze it if you need longer.",
fridge: "3–4 days, in a covered container.",
room: "No more than 2 hours.",
tip: "Reheat meat until steaming hot. If it was left out overnight, throw it out."
},
{
name: "Raw meat",
emoji: "🥩",
status: "soon",
label: "Cook it soon",
hint: "Keep it cold and cook or freeze it by day 2.",
group: "Meat, fish & protein",
related: ["Cooked meat"],
aliases: ["raw meat", "raw beef", "raw pork", "raw lamb", "raw steak", "raw mince", "ground beef", "minced meat", "raw burger", "uncooked meat"],
summary: "Raw meat is fine for 3–5 days in the fridge if it is a steak, chop, or roast. Mince and stew meat should be cooked or frozen within 1–2 days.",
fridge: "3–5 days for whole cuts. 1–2 days for mince and stew meat.",
room: "No more than 2 hours.",
tip: "Keep raw meat covered on the bottom shelf. Thaw it in the fridge, never on the counter."
},
{
name: "Cooked fish",
emoji: "🐟",
status: "soon",
group: "Meat, fish & protein",
related: ["Raw fish"],
aliases: ["fish", "cooked fish", "leftover fish", "salmon", "tuna", "cod", "haddock", "fish fillet", "fish fingers", "tuna steak", "grilled fish", "baked fish"],
summary: "Cooked fish is fine for 3–4 days in the fridge. Eat it soon, and reheat until steaming hot.",
fridge: "3–4 days, covered.",
room: "No more than 2 hours.",
tip: "Throw it out if it smells strongly fishy, feels slimy, or was left out overnight."
},
{
name: "Raw fish",
emoji: "🐟",
status: "soon",
label: "Cook it soon",
hint: "Keep it very cold and cook or freeze it within 2 days.",
group: "Meat, fish & protein",
related: ["Cooked fish"],
aliases: ["raw fish", "raw salmon", "raw tuna", "uncooked fish", "fresh fish"],
summary: "Raw fish is fine for 1–2 days in the fridge. Cook or freeze it within 2 days, and keep it very cold.",
fridge: "1–2 days, in a sealed container on the bottom shelf.",
room: "No more than 2 hours.",
tip: "If it smells strongly fishy, looks milky, or feels slimy, throw it out. Thaw frozen fish in the fridge."
},
{
name: "Deli meat",
emoji: "🥪",
status: "soon",
group: "Meat, fish & protein",
aliases: ["deli meat", "deli slices", "lunch meat", "cold cuts", "sliced ham", "ham", "turkey slices", "salami", "pepperoni", "prosciutto", "bologna", "sliced turkey"],
summary: "Opened deli meat is fine for 3–5 days in the fridge. Eat it soon, and throw it out if it feels slimy or smells sour.",
fridge: "3–5 days after opening. Unopened packs keep until the printed date.",
room: "No more than 2 hours.",
tip: "Keep it cold on the way home. Wash your hands after handling slices."
},
{
name: "Tofu",
emoji: "🧊",
status: "soon",
group: "Meat, fish & protein",
aliases: ["tofu", "firm tofu", "silken tofu", "bean curd", "tofu block"],
summary: "Opened tofu is fine for 3–5 days in the fridge, kept in fresh water. Throw it out if it feels slimy or smells sour.",
fridge: "3–5 days after opening, in water changed daily.",
room: "No more than 2 hours.",
tip: "Silken tofu is best within 2–3 days of opening. Check the date on unopened packs."
},
{
name: "Beans",
emoji: "🫘",
status: "soon",
group: "Meat, fish & protein",
aliases: ["beans", "black beans", "chickpeas", "kidney beans", "lentils", "canned beans", "baked beans", "refried beans"],
summary: "Cooked beans are fine for 3–4 days in the fridge. Eat them soon, and reheat until steaming hot.",
fridge: "3–4 days, in a covered container.",
room: "No more than 2 hours.",
tip: "Canned beans keep 3–4 days once opened. Throw out beans left out overnight."
},
/* ---------- Rice, pasta & leftovers ---------- */
{
name: "Cooked rice",
emoji: "🍚",
status: "soon",
group: "Rice, pasta & leftovers",
aliases: ["rice", "cooked rice", "leftover rice", "white rice", "brown rice", "steamed rice", "fried rice", "takeaway rice", "rice bowl"],
summary: "Fine for 1 day in the fridge. Throw it out after 2 days, or if it sat out at room temperature overnight.",
fridge: "1 day. Throw it out after 2 days.",
room: "No more than 2 hours.",
tip: "Cool rice within 1 hour, then chill it. Reheat until steaming hot and only reheat it once."
},
{
name: "Pasta",
emoji: "🍝",
status: "soon",
group: "Rice, pasta & leftovers",
aliases: ["pasta", "spaghetti", "noodles", "macaroni", "mac and cheese", "mac n cheese", "lasagna", "cooked pasta", "leftover pasta"],
summary: "Cooked pasta is fine for 3–5 days in the fridge. Eat it soon, and reheat until steaming hot.",
fridge: "3–5 days, in a covered container.",
room: "No more than 2 hours.",
tip: "Throw it out if it feels slimy or smells sour. A little oil stops it sticking together."
},
{
name: "Pizza",
emoji: "🍕",
status: "soon",
group: "Rice, pasta & leftovers",
aliases: ["pizza", "leftover pizza", "cheese pizza", "pepperoni pizza", "pizza slice", "slice of pizza"],
summary: "Leftover pizza is fine for 3–4 days in the fridge. Reheat until piping hot, or eat it cold if it stayed chilled.",
fridge: "3–4 days, wrapped or in a sealed box.",
room: "No more than 2 hours.",
tip: "If the box sat out overnight, throw the pizza out. Reheating may not make it safe."
},
{
name: "Soup",
emoji: "🍲",
status: "soon",
group: "Rice, pasta & leftovers",
aliases: ["soup", "stew", "broth", "chili", "chilli", "chowder", "minestrone", "chicken soup", "vegetable soup", "leftover soup"],
summary: "Soup is fine for 3–4 days in the fridge. Eat it soon, and bring it to a rolling boil before you eat it.",
fridge: "3–4 days, in a covered container.",
room: "No more than 2 hours.",
tip: "Store soup in a shallow container so it cools fast. Throw it out if it sat out overnight."
},
{
name: "Leftovers",
emoji: "🍱",
status: "soon",
group: "Rice, pasta & leftovers",
aliases: ["leftovers", "leftover food", "leftover", "takeaway", "takeout", "doggy bag", "restaurant leftovers", "cooked food"],
summary: "Most leftovers are fine for 3–4 days in the fridge. Eat them soon, or freeze them on day 1 or 2.",
fridge: "3–4 days, in shallow covered containers.",
room: "No more than 2 hours.",
tip: "Cool leftovers within 2 hours, then refrigerate. Reheat until steaming hot."
},
{
name: "Deli salad",
emoji: "🥗",
status: "soon",
group: "Rice, pasta & leftovers",
related: ["Salad"],
aliases: ["deli salad", "potato salad", "pasta salad", "tuna salad", "chicken salad", "egg salad", "coleslaw", "macaroni salad"],
summary: "Deli-style salads like potato, pasta, tuna, or chicken salad are fine for 3–4 days in the fridge. Eat them soon, and throw them out if they sat out for more than 2 hours.",
fridge: "3–4 days, covered.",
room: "No more than 2 hours.",
tip: "Keep them cold at picnics and buffets. If the salad is warm or smells off, throw it out."
},
{
name: "Oatmeal",
emoji: "🌾",
status: "soon",
group: "Bread, snacks & sweets",
aliases: ["oatmeal", "porridge", "cooked oats", "oats"],
summary: "Cooked oatmeal is fine for 3–5 days in the fridge. Eat it soon, and reheat until steaming hot.",
fridge: "3–5 days, in a covered container.",
room: "No more than 2 hours.",
tip: "Add milk or fruit after reheating. Throw it out if it smells sour or looks slimy."
},
/* ---------- Bread, snacks & sweets ---------- */
{
name: "Bread",
emoji: "🍞",
status: "eat",
group: "Bread, snacks & sweets",
aliases: ["bread", "loaf", "toast", "sliced bread", "sourdough", "baguette", "buns", "rolls", "sandwich bread"],
summary: "Fine if it looks and smells normal. If you see mold, throw out the whole loaf.",
fridge: "Not the best place: it dries out. Freeze it for up to 3 months instead.",
room: "2–3 days in a sealed bag or box.",
tip: "A firm crust is fine. Any mold on soft bread means the whole loaf should go."
},
{
name: "Nuts",
emoji: "🌰",
status: "eat",
group: "Bread, snacks & sweets",
aliases: ["nuts", "almonds", "peanuts", "cashews", "walnuts", "pecans", "pistachios", "mixed nuts", "hazelnuts"],
summary: "Fine for 2–3 months in a sealed jar or bag. Throw them out if they smell like old paint or taste bitter.",
fridge: "Up to 6 months. Freezer: up to 1 year.",
room: "2–3 months in a cool, dry place.",
tip: "Rancid nuts taste bitter or soapy. Throw out moldy nuts straight away."
},
{
name: "Peanut butter",
emoji: "🥜",
status: "eat",
group: "Bread, snacks & sweets",
aliases: ["peanut butter", "peanutbutter", "pb", "nut butter", "almond butter", "cashew butter"],
summary: "Opened peanut butter is fine for 2–3 months in the pantry. Throw it out if it smells rancid or grows mold.",
fridge: "Up to 6 months after opening. Natural peanut butter should be kept cold.",
room: "2–3 months after opening, in a sealed jar.",
tip: "A little oil on top is normal; stir it in. Mold is not normal, so throw out the jar."
},
{
name: "Chocolate",
emoji: "🍫",
status: "eat",
group: "Bread, snacks & sweets",
aliases: ["chocolate", "chocolate bar", "candy bar", "dark chocolate", "milk chocolate", "chocolate chips", "white chocolate", "truffles"],
summary: "Chocolate is fine for months if kept cool and dry. A white, chalky coating is harmless; throw it out if it smells rancid or has mold.",
fridge: "6–12 months, tightly wrapped. Dark chocolate lasts longer.",
room: "6–12 months in a cool, dry place, sealed.",
tip: "The white coating is called bloom. It is just cocoa butter and is safe to eat."
},
{
name: "Cake",
emoji: "🎂",
status: "soon",
group: "Bread, snacks & sweets",
aliases: ["cake", "birthday cake", "sponge cake", "cheesecake", "cupcake", "cupcakes", "cream cake", "carrot cake", "chocolate cake", "frosting", "icing", "gateau"],
summary: "Cake with fresh cream or custard is fine for 2–3 days in the fridge. Plain cake keeps 3–4 days at room temperature.",
fridge: "2–3 days for cream or custard cakes. 5–7 days for plain cakes.",
room: "Plain cake: 3–4 days, covered. Cream cakes: no more than 2 hours.",
tip: "Throw it out if the cream looks runny, smells sour, or sat out overnight."
},
{
name: "Ice cream",
emoji: "🍦",
status: "eat",
group: "Bread, snacks & sweets",
aliases: ["ice cream", "icecream", "gelato", "frozen yogurt", "froyo", "sorbet", "popsicle", "ice lolly"],
summary: "Ice cream is fine until the printed date if it stays frozen solid. Throw it out if it melted and sat out for more than 2 hours.",
fridge: "Not in the fridge. Keep it frozen at 0°F (-18°C) or colder.",
room: "No more than 2 hours. Throw it out if it melted.",
tip: "Opened ice cream is best within 2–3 weeks for flavor. Ice crystals are safe, but mean it softened and refroze."
},
/* ---------- Fruit & vegetables ---------- */
{
name: "Fruit (whole)",
emoji: "🍎",
status: "eat",
group: "Fruit & vegetables",
related: ["Cut fruit"],
aliases: ["fruit", "whole fruit", "fresh fruit", "apple", "apples", "banana", "bananas", "orange", "oranges", "berries", "strawberry", "strawberries", "blueberries", "raspberries", "grapes", "peach", "peaches", "pear", "pears", "mango", "kiwi", "plums", "cherries", "lemons", "limes"],
summary: "Whole fresh fruit is fine if it looks firm and smells normal. Cut away a small bruise; throw it out if it is moldy or oozing.",
fridge: "Berries 3–7 days. Apples and oranges 1–2 weeks or more.",
room: "Bananas 2–3 days. Apples and oranges about 1 week.",
tip: "Wash fruit before you cut or eat it. Keep damaged fruit away from the rest."
},
{
name: "Cut fruit",
emoji: "🍉",
status: "soon",
group: "Fruit & vegetables",
related: ["Fruit (whole)"],
aliases: ["cut fruit", "sliced fruit", "chopped fruit", "fruit salad", "melon", "watermelon", "cantaloupe", "honeydew", "pineapple", "mango slices", "apple slices"],
summary: "Cut fruit is fine for 3–4 days in the fridge. Eat it soon, and throw it out if it sat out for more than 2 hours.",
fridge: "3–4 days, covered, in a sealed container.",
room: "No more than 2 hours.",
tip: "Wash the fruit and your hands before cutting. Keep cut fruit cold at picnics and buffets."
},
{
name: "Avocado",
emoji: "🥑",
status: "soon",
group: "Fruit & vegetables",
aliases: ["avocado", "avocado half", "cut avocado", "sliced avocado", "guacamole"],
summary: "A cut avocado is fine for 1–2 days in the fridge. Throw it out if it sat out for more than 2 hours or smells rancid.",
fridge: "1–2 days, cut side down, with the pit in and tightly covered.",
room: "No more than 2 hours once cut.",
tip: "Brush the cut side with lemon or lime juice to slow browning. Brown spots are harmless; mold is not."
},
{
name: "Salad",
emoji: "🥗",
status: "soon",
group: "Fruit & vegetables",
related: ["Deli salad"],
aliases: ["salad", "garden salad", "caesar salad", "green salad", "side salad", "leafy salad", "mixed salad", "house salad"],
summary: "A dressed salad is best within 1–2 days in the fridge; undressed leaves keep 3–5 days. Throw it out if it is slimy or smells off.",
fridge: "1–2 days dressed. 3–5 days undressed.",
room: "No more than 2 hours.",
tip: "Keep the dressing separate until you eat it. Wilted, slimy leaves are not worth the risk."
},
{
name: "Leafy greens",
emoji: "🥬",
status: "soon",
group: "Fruit & vegetables",
aliases: ["greens", "leafy greens", "lettuce", "spinach", "kale", "arugula", "rocket", "spring mix", "mixed greens", "salad leaves", "bagged salad", "bagged spinach", "romaine"],
summary: "Raw leafy greens are fine for 3–5 days in the fridge. Throw them out when they are slimy, wilted, or smell bad.",
fridge: "3–5 days after opening, in a sealed bag or box.",
room: "No more than 2 hours.",
tip: "Wash leaves just before eating. Keep them dry; wet leaves spoil faster."
},
{
name: "Cooked vegetables",
emoji: "🥦",
status: "soon",
group: "Fruit & vegetables",
related: ["Raw vegetables"],
aliases: ["vegetables", "cooked vegetables", "veggies", "veggie", "broccoli", "carrots", "green beans", "peas", "corn", "roasted vegetables", "mashed potatoes", "cooked potatoes", "potatoes", "cauliflower", "stir fry vegetables", "zucchini", "courgette", "squash", "mushrooms", "cooked mushrooms"],
summary: "Cooked vegetables are fine for 3–4 days in the fridge. Eat them soon, and reheat until hot.",
fridge: "3–4 days, in a covered container.",
room: "No more than 2 hours.",
tip: "Throw them out if they look slimy or smell sour. Roast or steam extra veggies on purpose for easy lunches."
},
{
name: "Raw vegetables",
emoji: "🥕",
status: "eat",
group: "Fruit & vegetables",
related: ["Cooked vegetables"],
aliases: ["raw vegetables", "raw veggies", "crudites", "carrot sticks", "celery sticks", "cucumber", "peppers", "bell peppers", "tomatoes", "tomato", "cherry tomatoes", "radishes", "snack vegetables"],
summary: "Whole raw vegetables are fine for about 1–2 weeks in the fridge. Cut or prepped vegetables are best within 3–4 days.",
fridge: "1–2 weeks whole. 3–4 days cut or prepped.",
room: "No more than 2 hours once cut. Whole vegetables can sit out longer.",
tip: "Throw out cut vegetables that look slimy or smell bad. Keep them covered so they stay crisp."
},
/* ---------- Condiments & drinks ---------- */
{
name: "Jam",
emoji: "🍓",
status: "eat",
group: "Condiments & drinks",
aliases: ["jam", "jelly", "preserve", "preserves", "marmalade", "fruit jam", "fruit spread"],
summary: "Opened jam is fine for about 6 months in the fridge. Throw it out if you see mold or it smells fermented.",
fridge: "6 months after opening.",
room: "Unopened: until the date, in a cool cupboard. Opened: keep it in the fridge.",
tip: "Always use a clean spoon. Moldy jam should be thrown out, not scooped."
},
{
name: "Ketchup",
emoji: "🍅",
status: "eat",
group: "Condiments & drinks",
aliases: ["ketchup", "tomato ketchup", "catsup"],
summary: "Opened ketchup is fine for about 6 months in the fridge. Throw it out if it smells sour or grows mold.",
fridge: "6 months after opening.",
room: "Unopened: until the date, in a cool cupboard. Opened: keep it in the fridge.",
tip: "Check the date on the bottle. Keep the cap and rim clean."
},
{
name: "Mayonnaise",
emoji: "🫙",
status: "eat",
group: "Condiments & drinks",
aliases: ["mayonnaise", "mayo", "aioli", "salad cream"],
summary: "Opened mayo is fine for about 2 months in the fridge. Throw it out if it sat out overnight or smells sour.",
fridge: "2 months after opening.",
room: "No more than 2 hours once opened.",
tip: "Do not dip a used knife into the jar. Scoop some onto your plate instead."
},
{
name: "Juice",
emoji: "🧃",
status: "eat",
group: "Condiments & drinks",
aliases: ["juice", "orange juice", "apple juice", "fruit juice", "cranberry juice", "grape juice", "tomato juice", "lemonade", "fresh juice"],
summary: "Opened juice is fine for 5–7 days in the fridge. Throw it out if it smells fermented, fizzes, or looks cloudy when it should be clear.",
fridge: "5–7 days after opening.",
room: "Unopened: until the date, in a cool cupboard. Opened: no more than 2 hours.",
tip: "Fresh-squeezed juice is best within 2–3 days. Keep it cold and drink it soon."
},
{
name: "Bottled water (opened)",
emoji: "💧",
status: "eat",
group: "Condiments & drinks",
aliases: ["water bottle", "bottled water", "water", "mineral water", "spring water", "drinking water", "tap water", "flask", "reusable water bottle"],
summary: "An opened bottle of plain water is fine to finish. If it sat out for more than a day or tastes odd, pour it out.",
fridge: "2–3 days, for the best taste.",
room: "Best finished the same day. Throw it out after 1 day at room temperature.",
tip: "Water itself does not spoil. Germs from your mouth can get into the bottle, so share by pouring into a cup."
},
{
name: "Smoothie",
emoji: "🥤",
status: "soon",
group: "Condiments & drinks",
aliases: ["smoothie", "fruit smoothie", "green smoothie", "protein shake", "milkshake"],
summary: "A smoothie is fine for 1–2 days in the fridge. Drink it soon, and throw it out if it sat out for more than 2 hours.",
fridge: "1–2 days, in a sealed jar or bottle.",
room: "No more than 2 hours.",
tip: "It may separate as it sits; shake it up. If it smells sour or fizzy, pour it out."
},
/* ---------- Quick safety checks (not counted as foods) ---------- */
{
name: "Food left out overnight",
emoji: "🌙",
status: "toss",
kind: "check",
group: "Quick safety checks",
aliases: ["food left out overnight", "left out overnight", "sat out overnight", "left out all night", "left out too long", "overnight leftovers", "food left out", "leftovers left out overnight", "rice left out overnight", "chicken left out overnight", "meat left out overnight", "milk left out overnight", "soup left out overnight", "pasta left out overnight", "pizza left out overnight", "curry left out overnight", "cut fruit left out overnight", "salad left out overnight", "eggs left out overnight", "yogurt left out overnight", "tofu left out overnight", "beans left out overnight", "melted ice cream", "ice cream left out overnight"],
summary: "Perishable food left out overnight is not safe. Reheating may not destroy all the germs, so throw it out.",
fridge: "Do not chill it again. Throw it out.",
room: "No more than 2 hours. In hot weather above 90°F (32°C), no more than 1 hour.",
tip: "Cool leftovers within 2 hours and refrigerate them in shallow containers."
},
{
name: "Moldy food",
emoji: "🦠",
status: "toss",
kind: "check",
group: "Quick safety checks",
aliases: ["moldy food", "mouldy food", "moldy jam", "mouldy jam", "moldy yogurt", "mouldy yogurt", "moldy fruit", "mouldy fruit", "moldy vegetables", "mouldy vegetables", "moldy leftovers", "moldy pasta", "moldy sauce", "moldy cake", "moldy nuts", "moldy rice", "moldy beans", "moldy tomato", "moldy strawberries", "food with mold"],
summary: "Moldy food should go in the bin. In soft foods, mold threads spread inside where you cannot see them.",
fridge: "Do not keep it. Throw it out.",
room: "Not safe to eat.",
tip: "The only common exception is hard cheese: cut off at least 1 inch (2.5 cm) around a small mold spot."
},
{
name: "Moldy bread",
emoji: "🍞",
status: "toss",
kind: "check",
group: "Quick safety checks",
aliases: ["moldy bread", "mouldy bread", "bread mold", "bread mould", "mold on bread", "mould on bread", "moldy toast", "moldy loaf", "moldy bagel", "moldy buns"],
summary: "Bread with mold should go in the bin. Soft bread has tiny mold threads you cannot see, so cutting off the moldy spot is not enough.",
fridge: "Do not keep it. Throw it out.",
room: "Not safe to eat.",
tip: "The same goes for bagels, rolls, and sliced bread. Mold can spread through the whole pack."
},
{
name: "Moldy soft cheese",
emoji: "🧀",
status: "toss",
kind: "check",
group: "Quick safety checks",
aliases: ["moldy soft cheese", "mouldy soft cheese", "moldy cheese", "mouldy cheese", "moldy cream cheese", "moldy mozzarella", "moldy cottage cheese", "moldy brie", "moldy feta", "moldy shredded cheese", "mold on cheese", "mould on cheese"],
summary: "Mold in soft cheese, cream cheese, or shredded cheese can spread through the whole pack. Throw it out; do not scoop the mold out.",
fridge: "Do not keep it. Throw it out.",
room: "Not safe to eat.",
tip: "Hard cheese is the exception: cut off at least 1 inch (2.5 cm) around a small mold spot."
},
{
name: "Past its use-by date",
emoji: "📅",
status: "toss",
kind: "check",
group: "Quick safety checks",
aliases: ["expired", "expired food", "expired milk", "expired yogurt", "expired chicken", "expired meat", "expired juice", "expired eggs", "expired cheese", "out of date", "out of date milk", "past use by", "past its use by date", "use by date", "use by", "past expiry"],
summary: "Food past its use-by date is not safe to eat, even if it looks and smells fine. Throw it out.",
fridge: "Check the date before you cook or eat it.",
room: "Not safe to eat after the use-by date.",
tip: "A best-before date is about quality, not safety. A use-by date is about safety, so follow it."
}
];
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
