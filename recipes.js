// GROCERY HUB — RECIPE DATABASE
// All package prices are editable estimates.
// All recipes are based on two servings.

const ingredientCatalog = {
chicken: ["Chicken breast", 16, "oz", 3.99],
beef: ["Ground beef", 16, "oz", 5.49],
steak: ["Sirloin steak", 16, "oz", 10.99],
pork: ["Pork chops", 16, "oz", 4.49],
sausage: ["Italian sausage", 16, "oz", 4.49],
bacon: ["Bacon", 12, "oz", 4.99],
shrimp: ["Shrimp", 12, "oz", 7.99],
salmon: ["Salmon", 16, "oz", 10.99],
pasta: ["Pasta", 16, "oz", 1.49],
rice: ["Rice", 16, "oz", 1.79],
potatoes: ["Potatoes", 80, "oz", 3.99],
tortillas: ["Tortillas", 8, "ct", 2.49],
cheese: ["Shredded cheese", 8, "oz", 2.49],
buns: ["Burger buns", 8, "ct", 2.49],
bread: ["Bread", 20, "slices", 1.99],
eggs: ["Eggs", 12, "ct", 3.49],
broccoli: ["Frozen broccoli", 12, "oz", 1.49],
greenbeans: ["Green beans", 12, "oz", 1.49],
corn: ["Frozen corn", 12, "oz", 1.49],
vegetables: ["Mixed vegetables", 12, "oz", 1.49],
beans: ["Black beans", 15, "oz", 0.99],
onion: ["Yellow onion", 1, "ct", 0.89],
peppers: ["Bell peppers", 1, "ct", 1.29],
garlic: ["Garlic", 1, "bulb", 0.69],
butter: ["Butter", 16, "oz", 3.99],
milk: ["Milk", 64, "fl oz", 2.49],
cream: ["Heavy cream", 16, "fl oz", 3.49],
parmesan: ["Parmesan cheese", 5, "oz", 3.49],
alfredo: ["Alfredo sauce", 15, "oz", 2.49],
marinara: ["Pasta sauce", 24, "oz", 2.29],
bbq: ["BBQ sauce", 18, "oz", 2.49],
ranch: ["Ranch dressing", 16, "oz", 2.99],
salsa: ["Salsa", 16, "oz", 2.49],
sourcream: ["Sour cream", 16, "oz", 2.29],
lettuce: ["Lettuce", 1, "head", 1.99],
tomatoes: ["Tomatoes", 16, "oz", 2.49],
fries: ["Frozen fries", 32, "oz", 3.49],
garlicbread: ["Garlic bread", 10, "oz", 2.49],
gravy: ["Gravy mix", 1, "packet", 0.99],
soy: ["Soy sauce", 10, "fl oz", 2.49],
honey: ["Honey", 12, "oz", 3.99],
broth: ["Chicken broth", 32, "fl oz", 1.99],
taco: ["Taco seasoning", 1, "packet", 0.89],
breadcrumbs: ["Breadcrumbs", 15, "oz", 1.99],
mozzarella: ["Mozzarella", 8, "oz", 2.49]
};

function makeRecipe(
id, name, cuisine, protein,
minutes, sides, ingredients, instructions
) {
return {
id,
name,
cuisine,
protein,
servings: 2,
minutes,
sides,
ingredients,
instructions
};
}

const mealDatabase = [

// AMERICAN AND COMFORT FOOD

makeRecipe(
"steak-bites",
"Garlic Butter Steak Bites",
"American", "Beef", 35,
["Mashed potatoes", "Green beans"],
{steak:16,potatoes:16,greenbeans:8,
butter:2,garlic:0.25,milk:2},
[
"Boil peeled potatoes until tender.",
"Mash with milk and half the butter.",
"Cut steak into bite-sized pieces.",
"Sear steak and finish with garlic butter.",
"Cook green beans and serve."
]
),

makeRecipe(
"smash-burgers",
"Homemade Smash Burgers",
"American", "Beef", 30,
["Seasoned fries"],
{beef:16,buns:2,cheese:2,fries:16,onion:0.5},
[
"Bake fries according to package directions.",
"Divide beef into four thin patties.",
"Cook patties on a hot skillet.",
"Cook ground beef to 160°F.",
"Add cheese and serve on toasted buns."
]
),

makeRecipe(
"salisbury-steak",
"Salisbury Steak",
"Comfort Food", "Beef", 40,
["Mashed potatoes", "Corn"],
{beef:16,potatoes:16,corn:8,
gravy:1,onion:0.5,milk:2,butter:1},
[
"Shape beef into oval patties.",
"Cook patties to 160°F.",
"Prepare gravy and simmer with onions.",
"Boil and mash potatoes with milk and butter.",
"Heat corn and serve."
]
),

makeRecipe(
"bbq-chicken",
"BBQ Chicken Dinner",
"American", "Chicken", 35,
["Roasted potatoes", "Corn"],
{chicken:16,bbq:4,potatoes:16,corn:8},
[
"Dice and season potatoes.",
"Roast potatoes at 425°F until tender.",
"Season chicken and brush with BBQ sauce.",
"Bake chicken until it reaches 165°F.",
"Heat corn and serve."
]
),

makeRecipe(
"smothered-pork",
"Smothered Pork Chops",
"Comfort Food", "Pork", 40,
["Mashed potatoes", "Green beans"],
{pork:16,potatoes:16,greenbeans:8,
gravy:1,onion:0.5,milk:2,butter:1},
[
"Boil and mash potatoes.",
"Season and sear pork chops.",
"Prepare onion gravy in the skillet.",
"Cook pork to 145°F and rest three minutes.",
"Heat green beans and serve."
]
),

makeRecipe(
"chicken-ranch-wraps",
"Chicken Bacon Ranch Wraps",
"American", "Chicken", 30,
["Seasoned fries"],
{chicken:12,bacon:4,tortillas:2,
ranch:2,cheese:2,lettuce:0.25,fries:16},
[
"Bake fries according to package directions.",
"Cook chicken to 165°F and slice.",
"Cook bacon until crisp.",
"Fill tortillas with chicken, bacon, lettuce and cheese.",
"Add ranch, roll and toast."
]
),

makeRecipe(
"loaded-potatoes",
"Chicken Bacon Ranch Loaded Potatoes",
"Comfort Food", "Chicken", 60,
["Broccoli"],
{potatoes:24,chicken:12,bacon:4,
cheese:4,ranch:2,broccoli:8},
[
"Bake potatoes at 425°F until tender.",
"Cook chicken to 165°F.",
"Cook and crumble bacon.",
"Split potatoes and fill with toppings.",
"Serve with cooked broccoli."
]
),

makeRecipe(
"crispy-chicken",
"Crispy Chicken Tenders",
"American", "Chicken", 35,
["Fries", "Corn"],
{chicken:16,breadcrumbs:4,eggs:2,
fries:16,corn:8},
[
"Slice chicken into strips.",
"Dip chicken in beaten eggs and breadcrumbs.",
"Bake at 425°F until chicken reaches 165°F.",
"Bake fries and heat corn."
]
),

// ITALIAN AND PASTA

makeRecipe(
"chicken-alfredo",
"Creamy Chicken Alfredo",
"Italian", "Chicken", 30,
["Garlic bread", "Broccoli"],
{chicken:12,pasta:8,alfredo:12,
garlicbread:5,broccoli:8},
[
"Boil pasta according to package directions.",
"Dice and cook chicken to 165°F.",
"Stir Alfredo sauce into chicken.",
"Combine with pasta.",
"Serve with garlic bread and broccoli."
]
),

makeRecipe(
"spaghetti",
"Spaghetti with Meat Sauce",
"Italian", "Beef", 30,
["Garlic bread"],
{beef:12,pasta:8,marinara:16,
garlicbread:5,parmesan:1},
[
"Cook spaghetti until tender.",
"Brown beef to 160°F.",
"Add marinara and simmer.",
"Serve over pasta with Parmesan.",
"Bake garlic bread."
]
),

makeRecipe(
"chicken-parmesan",
"Chicken Parmesan",
"Italian", "Chicken", 40,
["Spaghetti", "Garlic bread"],
{chicken:16,breadcrumbs:4,eggs:1,
mozzarella:4,marinara:16,pasta:8,
garlicbread:5},
[
"Dip chicken in beaten egg and breadcrumbs.",
"Bake chicken at 425°F until nearly done.",
"Top with marinara and mozzarella.",
"Continue baking until chicken reaches 165°F.",
"Serve with spaghetti and garlic bread."
]
),

makeRecipe(
"sausage-pasta",
"Italian Sausage Pasta",
"Italian", "Pork", 30,
["Garlic bread"],
{sausage:12,pasta:8,marinara:16,
peppers:1,onion:0.5,garlicbread:5},
[
"Cook pasta.",
"Brown sausage to 160°F.",
"Add sliced peppers and onions.",
"Stir in marinara and simmer.",
"Combine with pasta and serve."
]
),

makeRecipe(
"creamy-cajun",
"Creamy Cajun Chicken Pasta",
"Comfort Food", "Chicken", 30,
["Garlic bread"],
{chicken:12,pasta:8,cream:6,
parmesan:2,peppers:1,garlicbread:5},
[
"Cook pasta according to package directions.",
"Season chicken with Cajun seasoning.",
"Cook chicken to 165°F.",
"Add peppers, cream and Parmesan.",
"Simmer and combine with pasta."
]
),

makeRecipe(
"baked-ziti",
"Cheesy Baked Ziti",
"Italian", "Beef", 45,
["Garlic bread"],
{beef:12,pasta:8,marinara:16,
mozzarella:6,garlicbread:5},
[
"Cook pasta until just tender.",
"Brown beef to 160°F.",
"Mix pasta with beef and marinara.",
"Top with mozzarella.",
"Bake at 375°F until hot and bubbly."
]
),

// MEXICAN

makeRecipe(
"beef-tacos",
"Seasoned Beef Tacos",
"Mexican", "Beef", 25,
["Rice", "Black beans"],
{beef:12,tortillas:6,cheese:3,
lettuce:0.25,salsa:3,rice:4,
beans:8,taco:1},
[
"Cook rice and heat beans.",
"Brown beef to 160°F.",
"Add taco seasoning.",
"Warm tortillas and fill with beef.",
"Add cheese, lettuce and salsa."
]
),

makeRecipe(
"chicken-quesadillas",
"Chicken Quesadillas",
"Mexican", "Chicken", 25,
["Rice", "Salsa"],
{chicken:12,tortillas:4,cheese:5,
rice:4,salsa:3,taco:0.5},
[
"Cook rice.",
"Season and cook chicken to 165°F.",
"Fill tortillas with chicken and cheese.",
"Toast both sides in a skillet.",
"Serve with rice and salsa."
]
),

makeRecipe(
"beef-burritos",
"Loaded Beef Burritos",
"Mexican", "Beef", 30,
["Seasoned rice"],
{beef:12,tortillas:2,rice:6,
beans:8,cheese:3,sourcream:2,
salsa:3,taco:1},
[
"Cook rice and heat beans.",
"Brown beef to 160°F and season.",
"Fill tortillas with beef, beans and rice.",
"Add cheese, sour cream and salsa.",
"Roll tightly and toast."
]
),

makeRecipe(
"chicken-fajitas",
"Skillet Chicken Fajitas",
"Mexican", "Chicken", 30,
["Rice"],
{chicken:16,peppers:2,onion:1,
tortillas:4,rice:4,cheese:2,taco:0.5},
[
"Cook rice.",
"Slice chicken, peppers and onion.",
"Season and cook chicken to 165°F.",
"Saute vegetables until tender.",
"Serve in warm tortillas with cheese."
]
),

makeRecipe(
"taco-bowls",
"Loaded Taco Rice Bowls",
"Mexican", "Beef", 25,
["Black beans", "Corn"],
{beef:12,rice:6,beans:8,corn:6,
cheese:3,salsa:3,sourcream:2,taco:1},
[
"Cook rice.",
"Brown beef to 160°F and season.",
"Heat beans and corn.",
"Assemble bowls and add toppings."
]
),

// ASIAN-INSPIRED

makeRecipe(
"honey-garlic-chicken",
"Honey Garlic Chicken",
"Asian-inspired", "Chicken", 30,
["Rice", "Broccoli"],
{chicken:16,rice:6,broccoli:8,
honey:2,soy:2,garlic:0.25},
[
"Cook rice and broccoli.",
"Dice chicken and cook to 165°F.",
"Combine honey, soy sauce and garlic.",
"Simmer sauce with chicken until glazed.",
"Serve over rice."
]
),

makeRecipe(
"beef-stir-fry",
"Beef and Vegetable Stir Fry",
"Asian-inspired", "Beef", 25,
["Rice"],
{steak:12,rice:6,vegetables:12,
soy:2,garlic:0.25,honey:1},
[
"Cook rice.",
"Thinly slice steak.",
"Stir-fry beef and vegetables.",
"Add soy sauce, honey and garlic.",
"Serve over rice."
]
),

makeRecipe(
"chicken-fried-rice",
"Chicken Fried Rice",
"Asian-inspired", "Chicken", 25,
[],
{chicken:12,rice:6,eggs:2,
vegetables:8,soy:2},
[
"Cook rice and drain well.",
"Dice and cook chicken to 165°F.",
"Scramble eggs until fully set.",
"Stir-fry vegetables and rice.",
"Combine with chicken, eggs and soy sauce."
]
),

// SEAFOOD

makeRecipe(
"shrimp-alfredo",
"Garlic Shrimp Alfredo",
"Italian", "Seafood", 25,
["Garlic bread"],
{shrimp:12,pasta:8,alfredo:12,
garlic:0.25,garlicbread:5},
[
"Cook pasta.",
"Saute garlic and shrimp until fully cooked.",
"Add Alfredo sauce and heat through.",
"Combine with pasta and serve with garlic bread."
]
),

makeRecipe(
"salmon-dinner",
"Garlic Butter Salmon",
"American", "Seafood", 30,
["Roasted potatoes", "Broccoli"],
{salmon:16,potatoes:16,broccoli:8,
butter:2,garlic:0.25},
[
"Roast diced potatoes at 425°F.",
"Season salmon with garlic and butter.",
"Bake salmon to 145°F.",
"Cook broccoli and serve."
]
),

// BUDGET-FRIENDLY

makeRecipe(
"bean-burritos",
"Cheesy Bean and Rice Burritos",
"Mexican", "Vegetarian", 20,
["Corn"],
{beans:15,rice:4,tortillas:4,
cheese:4,salsa:3,corn:8},
[
"Cook rice and heat beans.",
"Fill tortillas with beans, rice and cheese.",
"Roll and toast in a skillet.",
"Serve with salsa and corn."
]
),

makeRecipe(
"grilled-cheese",
"Loaded Grilled Cheese",
"American", "Vegetarian", 20,
["Seasoned fries"],
{bread:4,cheese:6,butter:1,
tomatoes:4,fries:16},
[
"Bake fries according to package directions.",
"Butter the outside of each bread slice.",
"Fill sandwiches with cheese and tomato.",
"Toast until golden and melted."
]
),

makeRecipe(
"egg-fried-rice",
"Vegetable Egg Fried Rice",
"Asian-inspired", "Vegetarian", 20,
[],
{eggs:4,rice:6,vegetables:12,soy:2},
[
"Cook rice.",
"Scramble eggs until fully set.",
"Stir-fry vegetables and rice.",
"Add eggs and soy sauce."
]
),

makeRecipe(
"cheesy-tomato-pasta",
"Cheesy Tomato Pasta Bake",
"Italian", "Vegetarian", 35,
["Garlic bread"],
{pasta:8,marinara:16,
mozzarella:5,garlicbread:5},
[
"Cook pasta until just tender.",
"Combine with marinara.",
"Top with mozzarella.",
"Bake at 375°F until bubbly.",
"Serve with garlic bread."
]
)

];
