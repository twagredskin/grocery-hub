/* Grocery Hub utilities, layered on the existing app without changing its saved data. */
(function () {
"use strict";
var key="groceryHubPriceOverrides", customKey="groceryHubCustomRecipes";
function by(id){return document.getElementById(id)}
function get(k,def){try {return JSON.parse(localStorage.getItem(k))||def}catch(e){return def}}
function put(k,v){localStorage.setItem(k,JSON.stringify(v))}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function download(name,text,type){
  var b=new Blob([text],{type:type||"application/json"}),url=URL.createObjectURL(b),a=document.createElement("a");
  a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},2000);
}
function catalog(){return ingredientCatalog}
function meals(){return mealDatabase}
function loadCustom(){
  get(customKey,[]).forEach(function(r){if(r&&r.id&&r.ingredients&&Array.isArray(r.instructions)&&!meals().some(function(m){return m.id===r.id}))meals().push(r)});
}
function addStyles(){
  var s=document.createElement("style");
  s.textContent=".gh-toolbox{margin:16px 0;padding:15px;border:1px solid #dce5df;border-radius:12px;background:#fff}.gh-toolbox button{margin:5px 5px 5px 0}.gh-small{font-size:13px;color:#52675a}.gh-line{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #e0e8e2}.gh-line input{max-width:100px;margin:0}.gh-prices{max-height:420px;overflow:auto}.gh-flex{display:flex;gap:9px;flex-wrap:wrap}.gh-flex>*{flex:1;min-width:150px}@media print{header,nav,button,section.page:not(.active),#gh-price-editor{display:none!important}body{background:#fff}main{padding:0}}";
  document.head.appendChild(s);
}
function addBox(page,html,atStart){
  var host=document.querySelector("#"+page+" .card");if(!host)return null;
  var el=document.createElement("div");el.className="gh-toolbox";el.innerHTML=html;
  if(atStart)host.prepend(el);else host.appendChild(el);return el;
}
function setupBackups(){
  var box=addBox("settings",
    "<h3>Complete backup and restore</h3><p class='gh-small'>Save your groceries, budget, pantry, recipes, ratings and prices. Data stays on this device until you restore a backup elsewhere.</p>"+
    "<button id='gh-export'>Download full backup</button><label>Restore a backup <input type='file' id='gh-restore' accept='.json,application/json'></label>"+
    "<p class='gh-small'>Restoring replaces this device's existing data. Never upload personal backup files into a public GitHub repository.</p>"+
    "<h3>Phone installation</h3><p class='gh-small'>iPhone: open Grocery Hub in Safari, tap Share, then Add to Home Screen. Android: choose Install app from the browser menu.</p>"+
    "<h3>Meijer price freshness</h3><p class='gh-small'>Prices are estimates, not verified Goshen store checkout prices. Update them in Meijer Products; monthly updates aren't automated.</p>");
  if(!box)return;
  by("gh-export").onclick=function(){
    download("grocery-hub-backup-"+new Date().toISOString().slice(0,10)+".json",
      JSON.stringify({format:"grocery-hub-full-backup",version:2,exported:new Date().toISOString(),
        state:state,preferences:get("groceryHubPreferences",{}),customRecipes:get(customKey,[]),
        priceOverrides:get(key,{})},null,2));
  };
  by("gh-restore").onchange=async function(e){
    try{
      var file=e.target.files[0];if(!file)return;if(file.size>5000000)throw Error("File too large");
      var data=JSON.parse(await file.text());
      if(data.format!=="grocery-hub-full-backup"||data.version!==2||!data.state||!Array.isArray(data.state.items)||!Array.isArray(data.state.products)||!Array.isArray(data.state.pantry)||!Array.isArray(data.state.receipts))throw Error("Invalid backup file");
      if(!confirm("Replace all Grocery Hub data saved on this browser?"))return;
      put("groceryHubV1",data.state);put("groceryHubPreferences",data.preferences||{});
      put(customKey,Array.isArray(data.customRecipes)?data.customRecipes:[]);put(key,data.priceOverrides||{});
      location.reload();
    }catch(err){alert("Restore failed: "+err.message)}finally{e.target.value=""}
  };
}
function setupPrices(){
  var box=addBox("products","<h3>Meal planner ingredient prices</h3>"+
    "<p class='gh-small'>Enter package prices you see at Goshen Meijer. Your overrides will be used in your next generated meal plan. The original product list above is separate.</p>"+
    "<input id='gh-filter' placeholder='Search ingredients'><div id='gh-price-list' class='gh-prices'></div>"+
    "<button class='secondary' id='gh-price-export'>Download prices CSV</button>"+
    "<label>Import prices CSV <input type='file' id='gh-price-import' accept='.csv,text/csv'></label>"+
    "<p class='gh-small'>CSV columns: ingredientId,price,packageSize. A new plan is required after editing prices.</p>");
  if(!box)return;
  function draw(){
    var q=by("gh-filter").value.toLowerCase(),over=get(key,{});
    by("gh-price-list").innerHTML=Object.entries(catalog()).filter(function(entry){return (entry[0]+" "+entry[1][0]).toLowerCase().includes(q)}).map(function(entry){
      var id=entry[0],p=SmartPlanner.getProduct(id);
      return "<div class='gh-line'><span><strong>"+esc(p.name)+"</strong><br><small>"+esc(id)+" · "+p.packageSize+" "+esc(p.unit)+" · "+esc(p.source)+"</small></span>"+
      "<input type='number' min='0' step='.01' data-gh-price='"+esc(id)+"' value='"+p.price.toFixed(2)+"'>"+
      (over[id]?"<button class='secondary' data-gh-reset='"+esc(id)+"'>Reset</button>":"")+"</div>";
    }).join("");
    box.querySelectorAll("[data-gh-price]").forEach(function(el){el.onchange=function(){
      var num=Number(el.value);if(el.value===""||!Number.isFinite(num)||num<0)return alert("Enter a valid nonnegative price.");
      var data=get(key,{});data[el.dataset.ghPrice]={price:num,source:"My Goshen price"};put(key,data);draw();
    }});
    box.querySelectorAll("[data-gh-reset]").forEach(function(el){el.onclick=function(){var data=get(key,{});delete data[el.dataset.ghReset];put(key,data);draw()}});
  }
  by("gh-filter").oninput=draw;
  by("gh-price-export").onclick=function(){
    var csv="ingredientId,price,packageSize\n"+Object.keys(catalog()).map(function(id){var p=SmartPlanner.getProduct(id);return [id,p.price,p.packageSize].join(",")}).join("\n");
    download("grocery-hub-prices.csv",csv,"text/csv");
  };
  by("gh-price-import").onchange=async function(e){
    var file=e.target.files[0];if(!file)return;
    var rows=(await file.text()).trim().split(/\r?\n/);
    if(rows[0].trim().toLowerCase()!=="ingredientid,price,packagesize")return alert("Expected CSV columns ingredientId,price,packageSize");
    var data=get(key,{}),count=0;
    rows.slice(1).forEach(function(row){
      var cells=row.split(","),id=(cells[0]||"").trim(),pr=Number(cells[1]),sz=Number(cells[2]);
      if(!catalog()[id]||!cells[1]||!Number.isFinite(pr)||pr<0||!Number.isFinite(sz)||sz<=0)return;
      data[id]={price:pr,packageSize:sz,source:"Imported price"};count++;
    });
    if(count&&confirm("Import "+count+" ingredient prices?")){put(key,data);draw()}
    e.target.value="";
  };
  draw();
}
function setupRecipes(){
  var box=addBox("recipes","<details><summary><strong>Add your own recipe</strong></summary>"+
    "<p class='gh-small'>Custom meals join the planner and Meal Library. Ingredients are measured in the units displayed.</p>"+
    "<label>Recipe name</label><input id='gh-recipe-name' maxlength='100'>"+
    "<div class='gh-flex'><div><label>Cuisine</label><input id='gh-recipe-cuisine' placeholder='American'></div>"+
    "<div><label>Protein/type</label><input id='gh-recipe-protein' placeholder='Chicken'></div></div>"+
    "<div class='gh-flex'><div><label>Minutes</label><input id='gh-recipe-minutes' type='number' min='5' max='600' value='35'></div>"+
    "<div><label>Servings</label><input id='gh-recipe-servings' type='number' min='1' max='12' value='2'></div></div>"+
    "<label>Side dishes (comma separated)</label><input id='gh-recipe-sides'>"+
    "<h4>Ingredients</h4><div class='gh-flex'><select id='gh-recipe-ingredient'></select><input type='number' min='.01' step='.01' id='gh-recipe-quantity' placeholder='Amount'></div>"+
    "<button class='secondary' id='gh-recipe-add'>Add ingredient</button><div id='gh-recipe-draft'></div>"+
    "<label>Cooking steps (one per line)</label><textarea id='gh-recipe-steps' rows='5' style='width:100%'></textarea>"+
    "<button id='gh-recipe-save'>Save recipe</button></details>"+
    "<details><summary>My saved recipes</summary><div id='gh-recipe-custom-list'></div></details>",true);
  if(!box)return;
  var draft={};
  by("gh-recipe-ingredient").innerHTML=Object.entries(catalog()).map(function(entry){return "<option value='"+esc(entry[0])+"'>"+esc(entry[1][0])+" ("+esc(entry[1][2])+")</option>"}).join("");
  function drawDraft(){
    by("gh-recipe-draft").innerHTML=Object.entries(draft).map(function(entry){return "<div class='gh-line'>"+esc(catalog()[entry[0]][0])+" — "+entry[1]+" "+esc(catalog()[entry[0]][2])+"<button class='secondary' data-gh-remove='"+esc(entry[0])+"'>Remove</button></div>"}).join("");
    box.querySelectorAll("[data-gh-remove]").forEach(function(el){el.onclick=function(){delete draft[el.dataset.ghRemove];drawDraft()}});
  }
  function drawCustom(){
    by("gh-recipe-custom-list").innerHTML=get(customKey,[]).map(function(r){return "<div class='gh-line'>"+esc(r.name)+" <button class='delete' data-gh-delete='"+esc(r.id)+"'>Delete</button></div>"}).join("")||"<p class='gh-small'>No custom recipes yet.</p>";
    box.querySelectorAll("[data-gh-delete]").forEach(function(el){el.onclick=function(){
      if(!confirm("Delete this custom recipe?"))return;
      var id=el.dataset.ghDelete;put(customKey,get(customKey,[]).filter(function(r){return r.id!==id}));
      var i=meals().findIndex(function(r){return r.id===id});if(i>=0)meals().splice(i,1);
      drawCustom();MealUI.renderLibrary();
    }});
  }
  by("gh-recipe-add").onclick=function(){
    var id=by("gh-recipe-ingredient").value,num=Number(by("gh-recipe-quantity").value);
    if(!id||!Number.isFinite(num)||num<=0)return alert("Enter a positive quantity.");
    draft[id]=(draft[id]||0)+num;by("gh-recipe-quantity").value="";drawDraft();
  };
  by("gh-recipe-save").onclick=function(){
    var name=by("gh-recipe-name").value.trim(),minutes=Number(by("gh-recipe-minutes").value),servings=Number(by("gh-recipe-servings").value);
    var steps=by("gh-recipe-steps").value.split(/\r?\n/).map(function(s){return s.trim()}).filter(Boolean);
    if(!name||!Number.isFinite(minutes)||minutes<5||minutes>600||!Number.isInteger(servings)||servings<1||servings>12||!steps.length||!Object.keys(draft).length)
      return alert("Add a valid name, cooking time, servings, ingredients and steps.");
    var item={id:"custom-"+Date.now(),name:name,minutes:minutes,servings:servings,
      cuisine:by("gh-recipe-cuisine").value.trim()||"Homemade",protein:by("gh-recipe-protein").value.trim()||"Other",
      sides:by("gh-recipe-sides").value.split(",").map(function(s){return s.trim()}).filter(Boolean),ingredients:{...draft},instructions:steps};
    var stored=get(customKey,[]);stored.push(item);put(customKey,stored);meals().push(item);draft={};drawDraft();drawCustom();
    ["gh-recipe-name","gh-recipe-steps","gh-recipe-sides"].forEach(function(id){by(id).value=""});
    MealUI.renderLibrary();alert("Recipe saved!");
  };
  drawCustom();
}
function setupShopping(){
  var host=document.querySelectorAll("#grocery .card")[1];if(!host)return;
  var el=document.createElement("div");el.className="gh-toolbox";
  el.innerHTML="<h3>Shopping tools</h3><button class='secondary' id='gh-copy-groceries'>Copy list</button>"+
    "<button class='secondary' id='gh-download-groceries'>Download text list</button><button class='secondary' id='gh-clear-done'>Remove checked items</button>";
  host.appendChild(el);
  function listText(){return state.items.map(function(i){return (i.done?"[x] ":"[ ] ")+i.qty+" × "+i.name+" — $"+(i.qty*i.price).toFixed(2)}).join("\n")+"\nTotal: $"+state.items.reduce(function(n,i){return n+i.qty*i.price},0).toFixed(2)}
  by("gh-copy-groceries").onclick=function(){if(navigator.clipboard?.writeText)navigator.clipboard.writeText(listText()).then(function(){alert("List copied!")}).catch(function(){download("shopping-list.txt",listText(),"text/plain")});else download("shopping-list.txt",listText(),"text/plain")};
  by("gh-download-groceries").onclick=function(){download("shopping-list.txt",listText(),"text/plain")};
  by("gh-clear-done").onclick=function(){if(confirm("Remove all checked items from the shopping list?")){state.items=state.items.filter(function(i){return !i.done});save()}};
}
function setupPantry(){
  var box=addBox("pantry","<h3>Pantry-aware grocery list</h3><p class='gh-small'>Pantry names have no quantities. When you add a meal plan to the grocery list, you can choose whether to skip pantry matches. Only skip if you have enough.</p>");
  if(!box||!MealUI.addToList)return;
  MealUI.addToList=function(){
    var p=state.smartPlan;if(!p||!p.success)return alert("Generate a meal plan first.");
    var pantry=(state.pantry||[]).map(function(v){return String(v).trim().toLowerCase()});
    var matches=p.groceries.filter(function(g){return pantry.some(function(s){return s.length>3&&(s===g.name.toLowerCase()||s.includes(g.name.toLowerCase())||g.name.toLowerCase().includes(s))})});
    var skip=new Set();
    if(matches.length&&confirm("Possible pantry matches: "+matches.map(function(i){return i.name}).join(", ")+".\n\nSkip these ingredients? Only choose OK if you have enough."))matches.forEach(function(i){skip.add(i.id)});
    var buy=p.groceries.filter(function(i){return !skip.has(i.id)});
    if(!confirm("Add "+buy.length+" ingredients to your grocery list?"))return;
    buy.forEach(function(i){var name=i.name+", "+i.packageSize+" "+i.unit;var existing=state.items.find(function(x){return x.name===name&&!x.done&&x.price===i.price});if(existing)existing.qty+=i.packages;else state.items.push({name:name,price:i.price,qty:i.packages,done:false})});
    save();show("grocery");
  };
}

function setupInsights(){
  var budgetBox=addBox("budget","<h3>Last 6 months of grocery spending</h3><p class='gh-small'>Based only on receipts you've recorded.</p><div id='gh-spend-chart'></div>");
  var home=document.querySelector("#home");
  if(home){
    var summary=document.createElement("div");summary.className="gh-toolbox";summary.id="gh-home-summary";
    summary.innerHTML="<h3>Your current dinner plan</h3><div id='gh-home-dinners'></div>";
    home.appendChild(summary);
  }
  function refresh(){
    var chart=by("gh-spend-chart"),today=new Date(),max=Math.max(1,Number(state.budget)||0),rows=[];
    for(var back=5;back>=0;back--){
      var d=new Date(today.getFullYear(),today.getMonth()-back,1);
      var total=(state.receipts||[]).reduce(function(sum,r){var dt=new Date(r.date);return dt.getMonth()===d.getMonth()&&dt.getFullYear()===d.getFullYear()?sum+Number(r.total||0):sum},0);
      rows.push({month:d.toLocaleDateString(undefined,{month:"short",year:"2-digit"}),amount:total});max=Math.max(max,total);
    }
    if(chart)chart.innerHTML=rows.map(function(r){
      return "<div class='gh-line'><span style='min-width:55px'>"+esc(r.month)+"</span><div style='flex:1;background:#e5eee7;border-radius:6px;height:18px'><div style='background:#36865b;height:100%;border-radius:6px;width:"+Math.min(100,r.amount/max*100)+"%'></div></div><strong style='min-width:70px;text-align:right'>$"+r.amount.toFixed(2)+"</strong></div>";
    }).join("");
    var target=by("gh-home-dinners"),p=state.smartPlan;
    if(target)target.innerHTML=p?.success?
      "<p><strong>"+p.days+" dinners · "+p.people+" people · $"+Number(p.cost).toFixed(2)+" estimated</strong></p>"+
      "<p>"+p.meals.slice(0,3).map(function(m,i){return (i+1)+". "+esc(m.name)}).join("<br>")+(p.meals.length>3?"<br>...and "+(p.meals.length-3)+" more dinners":"")+"</p>"+
      "<button class='secondary' id='gh-home-open'>View meal plan</button>":
      "<p class='gh-small'>No plan yet. Create one in Meal Planner to see it here.</p>";
    var btn=by("gh-home-open");if(btn)btn.onclick=function(){show("planner")};
  }
  var original=render;
  render=function(){original();refresh()};
  refresh();
}

function init(){
  if(typeof SmartPlanner==="undefined"||!window.MealUI||typeof ingredientCatalog==="undefined"||typeof mealDatabase==="undefined")return;
  addStyles();loadCustom();setupRecipes();setupPrices();setupShopping();setupPantry();setupBackups();setupInsights();
  MealUI.renderLibrary();
  if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("./sw.js").catch(function(e){console.warn("Offline support",e)});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();