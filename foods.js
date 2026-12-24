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
