// GROCERY HUB — SMART MEAL PLANNING ENGINE

const SmartPlanner = (() => {

let priceData = null;

const preferences = {
ratings: {},
excludedIngredients: [],
cuisines: [],
maxMinutes: 120,
newMeals: 2
};

// LOAD SAVED PREFERENCES

try {
const saved = JSON.parse(
localStorage.getItem("groceryHubPreferences")
);

if (saved) Object.assign(preferences, saved);
} catch (error) {
console.warn("Could not load preferences.");
}

function savePreferences() {
localStorage.setItem(
"groceryHubPreferences",
JSON.stringify(preferences)
);
}

// LOAD MEIJER PRICE DATABASE

async function loadPrices() {
try {
const response = await fetch(
"./prices.json",
{ cache: "no-store" }
);

if (!response.ok) {
throw new Error("Price file unavailable");
}

const data = await response.json();

if (!data.products) {
throw new Error("Invalid price database");
}

priceData = data;

localStorage.setItem(
"groceryHubPrices",
JSON.stringify(data)
);

} catch (error) {
try {
priceData = JSON.parse(
localStorage.getItem("groceryHubPrices")
);
} catch {
priceData = null;
}
}

return priceData;
}

// GET PRODUCT AND PACKAGE INFORMATION

function getProduct(id) {
const base = ingredientCatalog[id];

if (!base) {
throw new Error("Unknown ingredient: " + id);
}

const saved = priceData?.products?.[id];
let manual = null;
try {
  const all = JSON.parse(localStorage.getItem("groceryHubPriceOverrides") || "{}");
  manual = all[id] || null;
} catch (error) {
  manual = null;
}
const updated = {
  ...(saved || {}),
  ...(manual || {})
};

return {
id,
name: base[0],
packageSize:
Number(updated?.packageSize) > 0
? Number(updated.packageSize)
: base[1],
unit: base[2],
price:
updated?.price != null &&
Number.isFinite(Number(updated.price)) &&
Number(updated.price) >= 0
? Number(updated.price)
: base[3],
source: updated?.source || "Estimated price"
};
}

// COMBINE INGREDIENTS ACROSS MEALS

function combineIngredients(meals, people) {
const amounts = {};

for (const meal of meals) {
const multiplier = people / meal.servings;

for (const [id, amount] of
Object.entries(meal.ingredients)) {

amounts[id] =
(amounts[id] || 0) +
amount * multiplier;
}
}

return amounts;
}

// CALCULATE FULL PACKAGE COSTS

function calculateGroceries(meals, people) {
const amounts = combineIngredients(
meals, people
);

return Object.entries(amounts).map(
([id, amount]) => {

const product = getProduct(id);

const packages = Math.ceil(
amount / product.packageSize - 0.000001
);

return {
...product,
required: amount,
packages,
total: packages * product.price,
leftover:
packages * product.packageSize - amount
};
}
);
}

function calculateCost(meals, people) {
return calculateGroceries(meals, people)
.reduce((sum, item) => sum + item.total, 0);
}

// MEAL RATINGS

function rateMeal(id, rating) {
if (!["love", "maybe", "dislike"].includes(rating)) {
return;
}

preferences.ratings[id] = rating;
savePreferences();
}

function getRating(id) {
return preferences.ratings[id] || "unrated";
}

function clearRating(id) {
delete preferences.ratings[id];
savePreferences();
}

function updatePreferences(changes) {
Object.assign(preferences, changes);
savePreferences();
}

// FILTER OUT UNWANTED MEALS

function allowedMeal(meal) {
if (getRating(meal.id) === "dislike") {
return false;
}

if (meal.minutes > preferences.maxMinutes) {
return false;
}

if (
preferences.cuisines.length &&
!preferences.cuisines.includes(meal.cuisine)
) {
return false;
}

return !preferences.excludedIngredients.some(
id => Object.hasOwn(meal.ingredients, id)
);
}

function availableMeals() {
return mealDatabase.filter(allowedMeal);
}

// SCORE MEAL QUALITY AND VARIETY

function scoreMeals(meals) {
let score = 0;

const unique = new Set();
const proteins = new Set();
const cuisines = new Set();

for (const meal of meals) {

unique.add(meal.id);
proteins.add(meal.protein);
cuisines.add(meal.cuisine);

const rating = getRating(meal.id);

score += 10;

if (rating === "love") score += 12;
if (rating === "maybe") score += 2;

score += Math.min(meal.sides.length, 2) * 2;
}

score += unique.size * 8;
score += proteins.size * 5;
score += cuisines.size * 4;

const repeats = meals.length - unique.size;

score -= repeats * 15;

const newCount = meals.filter(
meal => getRating(meal.id) === "unrated"
).length;

const desiredNew = Math.min(
preferences.newMeals,
meals.length
);

const familiarAvailable =
availableMeals().some(
meal => getRating(meal.id) !== "unrated"
);

if (familiarAvailable) {
score -= Math.abs(newCount - desiredNew) * 3;
}

return score;
}

// BUDGET STRATEGIES

function scorePlan(meals, cost, budget, mode) {
const quality = scoreMeals(meals);
const ratio = cost / budget;

if (mode === "savings") {
return quality * 0.35 - ratio * 180;
}

if (mode === "quality") {
return quality + ratio * 15;
}

// BALANCED MODE
// Prefer spending around 90% of the budget.

const target = 0.90;
const distance = Math.abs(ratio - target);

return quality - distance * 120;
}

// GENERATE SMART MEAL PLAN

function generate({
people = 2,
days = 7,
budget = 100,
mode = "balanced",
locked = {}
} = {}) {

if (
!Number.isInteger(people) ||
people < 1 || people > 12 ||
!Number.isInteger(days) ||
days < 1 || days > 14 ||
!Number.isFinite(budget) ||
budget <= 0
) {
return {
success: false,
message: "Check your meal plan settings."
};
}

const available = availableMeals();

if (!available.length) {
return {
success: false,
message: "No meals match your preferences."
};
}

const fixed = {};

for (const [day, id] of Object.entries(locked)) {
if (Number(day) < 0 || Number(day) >= days) {
continue;
}

const meal = available.find(r => r.id === id);

if (!meal) {
return {
success: false,
message:
"A locked meal conflicts with your preferences."
};
}

fixed[day] = meal;
}

let best = null;
let bestScore = -Infinity;
let cheapest = Infinity;

const attempts = 2500;

for (let attempt = 0;
attempt < attempts;
attempt++) {

const meals = [];

for (let day = 0; day < days; day++) {

if (fixed[day]) {
meals.push(fixed[day]);
continue;
}

let choices = available.filter(
meal => !meals.some(
previous => previous.id === meal.id
) &&
!Object.values(fixed).some(
lockedMeal => lockedMeal.id === meal.id
)
);

if (!choices.length) {
choices = available;
}

const meal = choices[
Math.floor(Math.random() * choices.length)
];

meals.push(meal);
}

const cost = calculateCost(meals, people);

cheapest = Math.min(cheapest, cost);

if (cost > budget + 0.000001) continue;

const score = scorePlan(
meals, cost, budget, mode
);

if (score > bestScore) {

bestScore = score;

best = {
success: true,
meals,
people,
days,
budget,
mode,
locked: { ...locked },
cost,
savings: budget - cost,
groceries: calculateGroceries(
meals, people
)
};
}
}

return best || {
success: false,
cheapest,
message:
"No plan found within your budget. " +
"Try increasing the budget or changing preferences."
};
}

// SWAP ONE MEAL WITHOUT CHANGING THE OTHERS

function swapMeal(plan, day) {

if (
!plan?.success ||
!Number.isInteger(day) ||
day < 0 ||
day >= plan.meals.length ||
plan.locked?.[day]
) {
return null;
}

const choices = availableMeals().filter(
meal => !plan.meals.some(
current => current.id === meal.id
)
);

let best = null;
let bestScore = -Infinity;

for (const replacement of choices) {

const meals = [...plan.meals];

meals[day] = replacement;

const cost = calculateCost(
meals, plan.people
);

if (cost > plan.budget + 0.000001) continue;

const score = scorePlan(
meals, cost, plan.budget, plan.mode
) + Math.random() * 5;

if (score > bestScore) {

bestScore = score;

best = {
...plan,
meals,
cost,
savings: plan.budget - cost,
groceries: calculateGroceries(
meals, plan.people
)
};
}
}

return best;
}

// LOCK OR UNLOCK A MEAL

function toggleLock(plan, day) {

const locked = { ...plan.locked };

if (locked[day]) {
delete locked[day];
} else {
locked[day] = plan.meals[day].id;
}

return { ...plan, locked };
}

// SEARCH THE RECIPE LIBRARY

function searchRecipes(query = "", filter = "all") {

const text = query.toLowerCase();

return mealDatabase.filter(meal => {

const matches = [
meal.name,
meal.cuisine,
meal.protein,
...meal.sides
].join(" ").toLowerCase().includes(text);

if (!matches) return false;

if (filter === "favorites") {
return getRating(meal.id) === "love";
}

if (filter === "disliked") {
return getRating(meal.id) === "dislike";
}

if (filter === "new") {
return getRating(meal.id) === "unrated";
}

return true;
});
}

// PUBLIC PLANNER FUNCTIONS

return {
preferences,
loadPrices,
getProduct,
calculateGroceries,
calculateCost,
rateMeal,
getRating,
clearRating,
updatePreferences,
availableMeals,
generate,
swapMeal,
toggleLock,
searchRecipes,
getPriceData: () => priceData
};

})();
