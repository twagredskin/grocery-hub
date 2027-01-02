const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const files = ["profiles.js","recipes.js","recipes-expanded.js","planner.js","meal-ui.js","meal-discovery.js","meal-photos.js","app-extras.js","sw.js"];
for (const name of files) new vm.Script(fs.readFileSync(name,"utf8"),{filename:name});
const index = fs.readFileSync("index.html","utf8");
assert(index.includes('src="./app-extras.js"'));
assert(index.includes('rel="manifest"'));
assert(index.includes('src="./profiles.js"'));
const store = {};
const storage = {getItem: k => store[k] ?? null, setItem:(k,v) => {store[k]=String(v)}};
const ctx = {
  localStorage:storage,
  GHStorage:{get:k=>storage.getItem(k),set:(k,v)=>storage.setItem(k,v),remove:k=>delete store[k]},
  console,
  fetch:async()=>({ok:true,json:async()=>({products:{}})}),
  Math,
  Date
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("recipes.js","utf8")+"\n"+
  fs.readFileSync("recipes-expanded.js","utf8")+"\n"+
  fs.readFileSync("planner.js","utf8")+"\n"+
  "globalThis.tests={catalog:ingredientCatalog,meals:mealDatabase,planner:SmartPlanner};",ctx);
(async()=>{
  const {catalog,meals,planner}=ctx.tests;
  assert.equal(meals.length,250);
  assert.equal(Object.keys(catalog).length,93);
  const ids=new Set(),names=new Set();
  for(const meal of meals){
    assert(meal.id&&!ids.has(meal.id),"unique ID: "+meal.id);ids.add(meal.id);
    assert(meal.name&&!names.has(meal.name),"unique recipe name: "+meal.name);names.add(meal.name);
    assert(meal.servings>0&&meal.minutes>0,"valid servings/time");
    assert(meal.instructions.length>0,"cooking steps");
    for(const [ingredient,quantity] of Object.entries(meal.ingredients)){
      assert(catalog[ingredient],"unknown ingredient "+ingredient);
      assert(quantity>0,"ingredient quantity");
    }
  }
  await planner.loadPrices();
  for(const mode of ["balanced","savings","quality"]){
    const plan=planner.generate({people:2,days:7,budget:100,mode});
    assert(plan.success,"valid 7-day $100 "+mode+" plan");
    assert.equal(plan.meals.length,7);
    assert(plan.cost<=100&&plan.cost>0,"budget respected");
    assert(Math.abs(plan.groceries.reduce((s,i)=>s+i.total,0)-plan.cost)<0.0001,"grocery totals add up");
    console.log(mode+": $"+plan.cost.toFixed(2));
  }
  storage.setItem("groceryHubPriceOverrides",JSON.stringify({chicken:{price:5.37,source:"Manual"}}));
  assert.equal(planner.getProduct("chicken").price,5.37,"manual price override used");
  console.log("All smoke tests passed");
})().catch(err=>{console.error(err);process.exitCode=1});