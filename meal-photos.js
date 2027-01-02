/* Representative recipe photography using the public TheMealDB meal catalog.
   Every card has an image; matched catalog photographs may not depict the exact recipe.
   A small known-good photo is shown while the catalog loads or if offline. */
(function(){
"use strict";
const seed = {
  "Garlic Butter Steak Bites":"https://images.unsplash.com/photo-1786035925033-2f401c860177?auto=format&fit=crop&w=240&q=65",
  "Homemade Smash Burgers":"https://images.unsplash.com/photo-1518304256228-bb65fd3df672?auto=format&fit=crop&w=240&q=65",
  "Chicken Alfredo":"https://images.unsplash.com/photo-1748012199673-d990c72aaa57?auto=format&fit=crop&w=240&q=65",
  "Honey Garlic Chicken":"https://images.unsplash.com/photo-1705596704813-b39b95549cd2?auto=format&fit=crop&w=240&q=65"
};
const FALLBACK={Beef:seed["Garlic Butter Steak Bites"],Chicken:seed["Honey Garlic Chicken"],Pasta:seed["Chicken Alfredo"],
  Vegetarian:seed["Chicken Alfredo"],Seafood:seed["Honey Garlic Chicken"],Pork:seed["Garlic Butter Steak Bites"],
  Burger:seed["Homemade Smash Burgers"]};
const source="https://www.themealdb.com/api/json/v1/1/filter.php?c=";
const categories=["Beef","Chicken","Pasta","Pork","Seafood","Vegetarian","Vegan","Miscellaneous","Lamb","Side"];
const cacheKey="groceryHubRepresentativePhotoCatalogV1";
let photoMeals=[];
const byName=new Map();
const MAX_CACHE_AGE=30*86400000;
function safeLocalCatalog(){
  try{
    const saved=JSON.parse(localStorage.getItem(cacheKey)||"null");
    if(saved&&Array.isArray(saved.meals)&&saved.meals.length>=30){photoMeals=saved.meals;return Date.now()-saved.at<MAX_CACHE_AGE}
  }catch(e){}
  return false;
}
function titleTokens(name){
  const ignored=new Set(["with","and","the","on","in","a","of","dinner","homemade","easy","skillet","sheet","pan","baked","roasted","creamy","classic","style","loaded","simple","crispy","garlic","butter","sauce","one","pot"]);
  return String(name).toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(x=>x.length>2&&!ignored.has(x));
}
function categoryOf(meal){
  const name=(meal.name||"").toLowerCase(),protein=(meal.protein||"").toLowerCase(),cuisine=(meal.cuisine||"").toLowerCase();
  if(/burger|slider/.test(name))return "Burger";
  if(/salmon|shrimp|cod|tuna|fish|seafood|tilapia/.test(name+" "+protein))return "Seafood";
  if(/pasta|spaghetti|fettuccine|alfredo|ziti|lasagna|macaroni|ravioli|gnocchi/.test(name))return "Pasta";
  if(/vegetarian|vegan|meatless|tofu|lentil|chickpea/.test(name+" "+protein))return "Vegetarian";
  if(/chicken|turkey/.test(name+" "+protein))return "Chicken";
  if(/pork|bacon|sausage|ham/.test(name+" "+protein))return "Pork";
  if(/beef|steak|brisket|burger/.test(name+" "+protein))return "Beef";
  if(cuisine==="italian")return "Pasta";
  return "Miscellaneous";
}
function stableHash(str){
  let v=2166136261;for(let i=0;i<str.length;i++)v=Math.imul(v^str.charCodeAt(i),16777619);
  return v>>>0;
}
function getMeal(name){
  if(typeof mealDatabase==="undefined")return null;
  return mealDatabase.find(m=>m.name===name)||{name,protein:"",cuisine:""};
}
function urlFor(name){
  if(byName.has(name))return byName.get(name);
  const meal=getMeal(name),category=categoryOf(meal);
  // Prefer an exact photo from our initial manually selected examples.
  if(seed[name]){byName.set(name,seed[name]);return seed[name]}
  let candidate=null;
  if(photoMeals.length){
    const tokens=titleTokens(name);
    const matched=photoMeals.map(p=>{
      const mTokens=titleTokens(p.name);
      let score=tokens.reduce((sum,t)=>sum+(mTokens.includes(t)?6:0),0);
      if(p.category===category)score+=7;
      if((category==="Pasta"||category==="Seafood")&&p.category!==category)score-=6;
      return {p,score};
    }).sort((a,b)=>b.score-a.score);
    const top=matched.filter(m=>m.score>=8).slice(0,12);
    if(top.length)candidate=top[stableHash(name)%top.length].p;
    else {
      const same=photoMeals.filter(p=>p.category===category||category==="Burger"&&p.category==="Beef");
      const pool=same.length?same:photoMeals;
      candidate=pool[stableHash(name)%pool.length];
    }
  }
  const url=candidate?.url||FALLBACK[category]||FALLBACK.Chicken;
  byName.set(name,url);
  return url;
}
function installStyles(){
  const style=document.createElement("style");
  style.textContent=[
    ".meal-food-photo{width:92px!important;height:92px!important;max-width:92px!important;min-width:92px!important;object-fit:cover;border-radius:12px;display:block;float:left;margin:1px 12px 10px 0!important;background:#e6eee7}",
    "#planResult .meal-card:after,#recipeList .meal-card:after{content:'';display:table;clear:both}",
    "#swipeMealCard .discover-photo{height:126px!important;width:126px!important;max-width:126px;margin:12px 14px 6px 12px!important;border-radius:13px;float:left;display:flex;align-items:center;justify-content:center;overflow:hidden}",
    "#swipeMealCard .discover-photo .meal-food-photo{width:100%!important;height:100%!important;max-width:none!important;min-width:0!important;position:absolute;inset:0;float:none;border-radius:0;margin:0!important}",
    "#swipeMealCard .discover-content{padding:15px!important}",
    "#swipeMealCard .discover-content h2{font-size:20px!important}",
    "#swipeMealCard:after{content:'';display:table;clear:both}",
    "@media(max-width:480px){.meal-food-photo{width:76px!important;height:76px!important;min-width:76px!important;max-width:76px!important;margin-right:10px!important}#swipeMealCard .discover-photo{height:108px!important;width:108px!important;max-width:108px}}"
  ].join("\n");
  document.head.appendChild(style);
}
function attachImage(container,name,discovery){
  if(!container||!name)return;
  const url=urlFor(name);
  if(container.dataset.photoUrl===url)return;
  container.dataset.photoUrl=url;
  const previous=container.querySelector(":scope > .meal-food-photo");
  if(previous)previous.remove();
  const img=document.createElement("img");
  img.className="meal-food-photo";
  img.loading=discovery?"eager":"lazy";
  img.decoding="async";
  img.alt="Representative food photo for "+name;
  img.title="Representative food photography — dish shown may differ from this recipe.";
  img.referrerPolicy="no-referrer";
  img.src=url;
  img.addEventListener("error",()=>{
    if(img.dataset.fallback==="1"){img.remove();return}
    img.dataset.fallback="1";
    const cat=categoryOf(getMeal(name));
    img.src=FALLBACK[cat]||FALLBACK.Chicken;
  });
  container.prepend(img);
}
function update(){
  document.querySelectorAll("#recipeList .meal-card,#planResult .meal-card").forEach(card=>{
    const name=card.querySelector("h3")?.textContent?.trim();
    if(name)attachImage(card,name,false);
  });
  const card=document.getElementById("swipeMealCard");
  if(card){
    const name=card.querySelector(".discover-content h2")?.textContent?.trim();
    const area=card.querySelector(".discover-photo");
    if(name&&area)attachImage(area,name,true);
  }
}
let scheduled=false;
function schedule(){
  if(scheduled)return;
  scheduled=true;
  requestAnimationFrame(()=>{scheduled=false;update()});
}
async function loadCatalog(){
  if(safeLocalCatalog()){byName.clear();schedule();return}
  const results=await Promise.allSettled(categories.map(async category=>{
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),6500);
    try {
      const response=await fetch(source+encodeURIComponent(category),{signal:controller.signal,mode:"cors"});
      if(!response.ok)throw Error("Photo source unavailable");
      const data=await response.json();
      return (data.meals||[]).filter(m=>m.strMealThumb&&m.strMeal).map(m=>({
        category,name:m.strMeal,url:m.strMealThumb+"/small"
      }));
    }finally{clearTimeout(timer)}
  }));
  const fresh=results.filter(r=>r.status==="fulfilled").flatMap(r=>r.value);
  if(fresh.length>25){
    photoMeals=fresh;
    try{localStorage.setItem(cacheKey,JSON.stringify({at:Date.now(),meals:fresh}))}catch(e){}
    byName.clear();schedule();
  }
}
function boot(){
  installStyles();
  ["recipeList","planResult","discoveryPanel"].forEach(id=>{
    const node=document.getElementById(id);
    if(node)new MutationObserver(schedule).observe(node,{childList:true,subtree:true});
  });
  window.MealPhotos={getPhoto:urlFor,updatePhotos:schedule,source:"TheMealDB (representative photos)"};
  schedule();
  loadCatalog().catch(()=>{});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});
else boot();
})();