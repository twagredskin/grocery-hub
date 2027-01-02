(() => {

let plan = state.smartPlan || null;
let discoveryIndex = 0;
let busy = false;

const plannerPage = $("planner");
const recipePage = $("recipes");

const styles = document.createElement("style");

styles.textContent = `
.meal-actions {
display:flex;
flex-wrap:wrap;
gap:8px;
margin-top:12px;
}
.meal-actions button {
flex:1;
min-width:85px;
}
.meal-card {
border:1px solid #dce5df;
border-radius:14px;
padding:16px;
margin:12px 0;
background:white;
}
.meal-tag {
display:inline-block;
background:#e5eee8;
color:#216b45;
padding:5px 9px;
border-radius:20px;
font-size:12px;
margin:3px;
}
.meal-stats {
display:grid;
grid-template-columns:1fr 1fr;
gap:12px;
margin:15px 0;
}
.meal-stat {
background:#f3f6f4;
padding:15px;
border-radius:12px;
}
.meal-stat strong {
display:block;
font-size:24px;
margin-top:5px;
}
.meal-progress {
height:10px;
background:#e0e8e2;
border-radius:10px;
overflow:hidden;
}
.meal-progress div {
background:#36965c;
height:100%;
}
.meal-check {
display:flex;
align-items:center;
gap:8px;
padding:6px 0;
}
.meal-check input {
width:18px;
margin:0;
}
.meal-details {
margin-top:12px;
padding:10px;
background:#f3f6f4;
border-radius:10px;
}
.meal-details summary {
cursor:pointer;
font-weight:bold;
}
`;

document.head.appendChild(styles);

// NEW PLANNER INTERFACE

plannerPage.innerHTML = `
<div class="card">
<h2>Smart Meal Planner</h2>
<p>Better meals. Smarter shopping.</p>

<div class="grid">
<div>
<label>Number of people</label>
<input id="people" type="number"
min="1" max="12" value="2">
</div>
<div>
<label>Number of days</label>
<input id="days" type="number"
min="1" max="14" value="7">
</div>
</div>

<label>Week starts</label>
  <input id="mealStartDate" type="date">

  <label>Grocery budget ($)</label>
<input id="mealBudget" type="number"
min="1" value="100">

<label>Budget strategy</label>
<select id="budgetMode">
<option value="savings">
Maximum Savings
</option>
<option value="balanced" selected>
Balanced — Recommended
</option>
<option value="quality">
Best Meals
</option>
</select>

<p id="modeDescription"></p>

<label>Meal type</label>
<select>
<option>Dinner</option>
</select>

<div class="notice" id="priceStatus">
Loading saved grocery prices...
</div>

<button id="generateSmartButton"
onclick="MealUI.generate()"
style="width:100%">
Generate Meal Plan
</button>

<div class="meal-actions">
<button class="secondary"
onclick="MealUI.openDiscovery()">
Discover Meals
</button>
<button class="secondary"
onclick="MealUI.openPreferences()">
Preferences
</button>
<button class="secondary"
onclick="show('recipes')">
Meal Library
</button>
</div>
</div>

<div class="card" id="discoveryPanel"
style="display:none"></div>

<div class="card" id="preferencesPanel"
style="display:none"></div>

<div class="card" id="planResult">
<p>Your meal plan will appear here.</p>
</div>
`;

// NEW RECIPE LIBRARY

recipePage.innerHTML = `
<div class="card">
<h2>Meal Library</h2>
<p>Find meals and save your favorites.</p>

<input id="recipeSearch"
placeholder="Search meals..."
oninput="MealUI.renderLibrary()">

<select id="recipeFilter"
onchange="MealUI.renderLibrary()">
<option value="all">All meals</option>
<option value="favorites">Favorites</option>
<option value="new">New meals</option>
<option value="disliked">Disliked meals</option>
</select>

<p id="recipeCount"></p>
<div id="recipeList"></div>
</div>
`;

// BUDGET MODE DESCRIPTIONS

function describeMode() {
const descriptions = {
savings:
"Prioritize lower grocery costs.",
balanced:
"Balance meal variety, favorites and spending.",
quality:
"Prioritize enjoyable meals within your budget."
};

$("modeDescription").textContent =
descriptions[$("budgetMode").value];
}

$("budgetMode").addEventListener(
"change", describeMode
);

describeMode();

// PRICE STATUS

async function refreshPrices() {
const data = await SmartPlanner.loadPrices();

if (data) {
const count =
Object.keys(data.products || {}).length;

$("priceStatus").textContent =
"Preferred store: Goshen Meijer. " +
count + " saved Meijer prices. " +
"Last recorded update: " +
(data.lastUpdated || "Unknown") +
". Remaining prices are estimates." +
(data.storeVerified
? ""
: " Goshen prices are not verified.");
} else {
$("priceStatus").textContent =
"Using estimated grocery prices.";
}
}

// SAVE PLAN WITHOUT LOSING EXISTING DATA

function savePlan() {
state.smartPlan = plan;

// Prevent the old planner from using
// incompatible recipe data.
state.plan = null;

save();
}

function localDateString() {
  const d = new Date();
  return d.getFullYear() + "-" +
    String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0");
}

// GENERATE PLAN

async function generate() {
if (busy) return;

busy = true;

const button = $("generateSmartButton");

button.disabled = true;
button.textContent = "Building your meal plan...";

try {
await refreshPrices();

const result = SmartPlanner.generate({
people: Number($("people").value),
days: Number($("days").value),
budget: Number($("mealBudget").value),
mode: $("budgetMode").value,
locked: plan?.locked || {}
});

if (!result.success) {
alert(
result.message +
(Number.isFinite(result.cheapest)
? "\nLowest estimate found: " +
money(result.cheapest)
: "")
);
return;
}

result.startDate = $("mealStartDate").value || localDateString();
plan = result;
savePlan();

} catch (error) {
console.error(error);
alert("Unable to generate the meal plan.");
} finally {
busy = false;
button.disabled = false;
button.textContent = "Generate Meal Plan";
}
}

// RECIPE DETAILS

function recipeDetails(meal, people = 2) {
const multiplier = people / meal.servings;

return `
<details class="meal-details">
<summary>View full recipe</summary>

<p><strong>Ingredients for
${people} people</strong></p>

<ul>
${Object.entries(meal.ingredients)
.map(([id, qty]) => {
const product =
SmartPlanner.getProduct(id);

const amount =
Number((qty * multiplier)
.toFixed(2));

return `
<li>${esc(product.name)}:
${amount} ${esc(product.unit)}
</li>
`;
}).join("")}
</ul>

<p><strong>Instructions</strong></p>

<ol>
${meal.instructions.map(step =>
`<li>${esc(step)}</li>`
).join("")}
</ol>

<small>
Basic oil and seasonings may be needed.
</small>
</details>
`;
}

// MEAL RATINGS

function ratingButtons(meal) {
const rating = SmartPlanner.getRating(meal.id);

return `
<div class="meal-actions">
<button class="${
rating === "love" ? "" : "secondary"
}"
onclick="MealUI.rate('${meal.id}','love')">
❤️ Love
</button>

<button class="${
rating === "maybe" ? "" : "secondary"
}"
onclick="MealUI.rate('${meal.id}','maybe')">
Maybe
</button>

<button class="delete"
onclick="MealUI.rate('${meal.id}','dislike')">
${rating === "dislike"
? "Disliked"
: "Dislike"}
</button>
</div>
`;
}

function rate(id, rating) {
SmartPlanner.rateMeal(id, rating);
renderPlan();
renderLibrary();
}

function mealCard(meal, people = 2) {
return `
<h3>${esc(meal.name)}</h3>

<span class="meal-tag">
${esc(meal.cuisine)}
</span>

<span class="meal-tag">
${meal.minutes} min
</span>

<span class="meal-tag">
${esc(meal.protein)}
</span>

<p>${meal.sides.length
? "Sides: " + esc(meal.sides.join(", "))
: "Complete meal"}
</p>

${recipeDetails(meal, people)}
${ratingButtons(meal)}
`;
}

// DISPLAY GENERATED PLAN

function renderPlan() {
const target = $("planResult");

if (!plan?.success) {
target.innerHTML =
"<p>Your meal plan will appear here.</p>";
return;
}

const percent = Math.min(
100, plan.cost / plan.budget * 100
);

target.innerHTML = `
<h2>Your Dinner Plan</h2>

<p>${plan.days} days ·
${plan.people} people</p>

<div class="meal-stats">
<div class="meal-stat">
Estimated checkout
<strong>${money(plan.cost)}</strong>
</div>
<div class="meal-stat">
Under budget
<strong>${money(plan.savings)}</strong>
</div>
</div>

<div class="meal-progress">
<div style="width:${percent}%"></div>
</div>

<p>${Math.round(percent)}% of budget used</p>

${plan.meals.map((meal, day) => `
<div class="meal-card">

<small>
Day ${day + 1}${plan.startDate ? " · " + new Date(Date.parse(plan.startDate + "T12:00:00Z") + day * 86400000).toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric",timeZone:"UTC"}) : ""}
${plan.locked?.[day] ? " · Locked" : ""}
</small>

${mealCard(meal, plan.people)}

<div class="meal-actions">

<button class="secondary"
${plan.locked?.[day] ? "disabled" : ""}
onclick="MealUI.swap(${day})">
🔄 Swap
</button>

<button class="secondary"
onclick="MealUI.lock(${day})">
${plan.locked?.[day]
? "🔓 Unlock"
: "🔒 Lock"}
</button>

</div>
</div>
`).join("")}

<h3>Combined Grocery List</h3>

${plan.groceries.map(item => `
<div class="row">
<div class="grow">
<strong>${esc(item.name)}</strong>
<br>
<small>
${item.packages} package(s) ·
${item.packageSize}
${esc(item.unit)} each
</small>
</div>
${money(item.total)}
</div>
`).join("")}

<div class="amount">${money(plan.cost)}</div>

<p>Estimated full-package checkout total.</p>

<small>
Pantry items are not deducted yet.
Actual store prices may differ.
</small>

<div class="meal-actions">
<button onclick="MealUI.addToList()">
Add Plan to Grocery List
</button>
</div>
`;
}

// SWAP INDIVIDUAL MEAL

function swap(day) {
const replacement =
SmartPlanner.swapMeal(plan, day);

if (!replacement) {
alert(
"No replacement found within your budget " +
"and preferences."
);
return;
}

plan = replacement;
savePlan();
}

// LOCK MEALS

function lock(day) {
plan = SmartPlanner.toggleLock(plan, day);
savePlan();
}

// ADD INGREDIENTS TO EXISTING GROCERY LIST

function addToList() {
if (!plan?.success) return;

if (!confirm(
"Add all meal plan ingredients " +
"to your existing grocery list?"
)) return;

for (const item of plan.groceries) {

const name =
item.name + ", " +
item.packageSize + " " + item.unit;

const existing = state.items.find(
x => x.name === name &&
!x.done &&
x.price === item.price
);

if (existing) {
existing.qty += item.packages;
} else {
state.items.push({
name,
price: item.price,
qty: item.packages,
done: false
});
}
}

save();
show("grocery");
}

// MEAL DISCOVERY

function openDiscovery() {
$("preferencesPanel").style.display = "none";

$("discoveryPanel").style.display = "block";

discoveryIndex = 0;

renderDiscovery();

$("discoveryPanel").scrollIntoView({
behavior: "smooth"
});
}

function renderDiscovery() {
const panel = $("discoveryPanel");

const unrated = mealDatabase.filter(
meal =>
SmartPlanner.getRating(meal.id) === "unrated"
);

const rated = mealDatabase.length - unrated.length;

const meal = unrated[
discoveryIndex % Math.max(1, unrated.length)
];

panel.innerHTML = `
<h2>Discover Meals</h2>

<p>${rated} of ${mealDatabase.length}
meals rated</p>

<div class="meal-progress">
<div style="width:${
rated / mealDatabase.length * 100
}%"></div>
</div>

${meal ? `
<div class="meal-card">

<h3>${esc(meal.name)}</h3>

<p>${esc(meal.sides.join(", "))}</p>

<small>
${meal.minutes} minutes ·
${esc(meal.cuisine)}
</small>

${recipeDetails(meal)}

<div class="meal-actions">
<button class="delete"
onclick="MealUI.discoverRate(
'${meal.id}','dislike'
)">
✕ Dislike
</button>

<button class="secondary"
onclick="MealUI.discoverRate(
'${meal.id}','maybe'
)">
Maybe
</button>

<button
onclick="MealUI.discoverRate(
'${meal.id}','love'
)">
❤️ Love it
</button>
</div>

<div class="meal-actions">
<button class="secondary"
onclick="MealUI.skipDiscovery()">
Skip for now
</button>
</div>

</div>
` : `
<p>You have rated every available meal!</p>
`}

<button class="secondary"
onclick="$('discoveryPanel')
.style.display='none'">
Close
</button>
`;
}

function discoverRate(id, rating) {
SmartPlanner.rateMeal(id, rating);
discoveryIndex = 0;
renderDiscovery();
renderLibrary();
renderPlan();
}

function skipDiscovery() {
discoveryIndex++;
renderDiscovery();
}

// FOOD PREFERENCES

function openPreferences() {

$("discoveryPanel").style.display = "none";

const panel = $("preferencesPanel");
const prefs = SmartPlanner.preferences;

const cuisines = [
...new Set(
mealDatabase.map(meal => meal.cuisine)
)
];

panel.style.display = "block";

panel.innerHTML = `
<h2>Food Preferences</h2>

<label>Maximum cooking time</label>

<select id="maxCookTime">
${[20,30,45,60,90,120].map(time => `
<option value="${time}"
${prefs.maxMinutes === time
? "selected" : ""}>
${time} minutes
</option>
`).join("")}
</select>

<label>Preferred number of new meals</label>

<input id="newMealCount" type="number"
min="0" max="14"
value="${prefs.newMeals}">

<h3>Preferred cuisines</h3>

<small>
Leave all unchecked to allow every cuisine.
</small>

${cuisines.map(cuisine => `
<label class="meal-check">
<input type="checkbox"
name="mealCuisine"
value="${esc(cuisine)}"
${prefs.cuisines.includes(cuisine)
? "checked" : ""}>
${esc(cuisine)}
</label>
`).join("")}

<h3 style="margin-top:20px">
Excluded ingredients
</h3>

<p>
Select ingredients you don't want
in your meal plans.
</p>

<small>
This is not a medically verified
allergy screening system.
</small>

<div style="max-height:240px;
overflow:auto;margin:12px 0">

${Object.entries(ingredientCatalog)
.map(([id, product]) => `
<label class="meal-check">
<input type="checkbox"
name="excludedIngredient"
value="${id}"
${prefs.excludedIngredients.includes(id)
? "checked" : ""}>
${esc(product[0])}
</label>
`).join("")}

</div>

<button onclick="MealUI.savePreferences()">
Save Preferences
</button>

<button class="secondary"
onclick="$('preferencesPanel')
.style.display='none'">
Close
</button>
`;

panel.scrollIntoView({
behavior: "smooth"
});
}

function savePreferences() {

const cuisines = [
...document.querySelectorAll(
'[name="mealCuisine"]:checked'
)
].map(input => input.value);

const excludedIngredients = [
...document.querySelectorAll(
'[name="excludedIngredient"]:checked'
)
].map(input => input.value);

const newMeals = Number(
$("newMealCount").value
);

if (!Number.isInteger(newMeals) ||
newMeals < 0 || newMeals > 14) {
alert("Enter a new meal count from 0 to 14.");
return;
}

SmartPlanner.updatePreferences({
cuisines,
excludedIngredients,
maxMinutes: Number($("maxCookTime").value),
newMeals
});

$("preferencesPanel").style.display = "none";

alert(
"Preferences saved. Generate a new plan " +
"to apply them."
);
}

// SEARCHABLE MEAL LIBRARY — show the first 24 for a faster phone experience
let shownRecipes = 24;
let lastLibraryKey = "";

function renderLibrary() {
  const query = $("recipeSearch").value;
  const filter = $("recipeFilter").value;
  const key = query + "|" + filter;
  if (key !== lastLibraryKey) {
    lastLibraryKey = key;
    shownRecipes = 24;
  }

  const results = SmartPlanner.searchRecipes(query, filter);
  $("recipeCount").textContent = results.length + " meals found";

  $("recipeList").innerHTML =
    results.slice(0, shownRecipes).map(meal => `
      <div class="meal-card">
        ${mealCard(meal)}
        ${SmartPlanner.getRating(meal.id) !== "unrated" ? `
          <button class="secondary" style="margin-top:8px"
            onclick="MealUI.clearRating('${meal.id}')">
            Reset rating
          </button>` : ""}
      </div>
    `).join("") ||
    "<p>No matching meals found.</p>";

  if (shownRecipes < results.length) {
    $("recipeList").insertAdjacentHTML("beforeend",
      '<button class="secondary" style="width:100%;margin-top:12px" onclick="MealUI.moreRecipes()">Show more meals (' +
      Math.min(results.length - shownRecipes, 24) + ' more)</button>');
  }
}

function moreRecipes() {
  shownRecipes += 24;
  renderLibrary();
}

function clearRating(id) {
SmartPlanner.clearRating(id);
renderLibrary();
renderPlan();
}

// KEEP EXISTING WEBSITE FEATURES WORKING

const originalRender = render;

render = function() {
originalRender();
renderPlan();
renderLibrary();
};

// PUBLIC INTERFACE

window.MealUI = {
generate,
rate,
swap,
lock,
addToList,
openDiscovery,
discoverRate,
skipDiscovery,
openPreferences,
savePreferences,
renderLibrary,
clearRating
};

// RESTORE PREVIOUS PLAN SETTINGS

if (plan?.success) {
$("people").value = plan.people;
$("days").value = plan.days;
$("mealBudget").value = plan.budget;
$("budgetMode").value = plan.mode;
if (plan.startDate) $("mealStartDate").value = plan.startDate;
}

if (!$("mealStartDate").value) $("mealStartDate").value = localDateString();
describeMode();
refreshPrices();
renderPlan();
renderLibrary();

})();
