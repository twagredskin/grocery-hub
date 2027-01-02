(function(){
"use strict";
const listKey="groceryHubProfilesV1",activeKey="groceryHubActiveProfileV1";
const savedKeys=["groceryHubV1","groceryHubPreferences","groceryHubPrices","groceryHubPriceOverrides","groceryHubCustomRecipes"];
function list(){let p;try{p=JSON.parse(localStorage.getItem(listKey))}catch(e){}if(!Array.isArray(p))p=[];p=p.filter(x=>x&&typeof x.id==="string"&&/^[a-z0-9-]+$/.test(x.id)&&typeof x.name==="string");if(!p.some(x=>x.id==="personal"))p.unshift({id:"personal",name:"My groceries"});return p}
function active(){const id=localStorage.getItem(activeKey)||"personal";return list().some(p=>p.id===id)?id:"personal"}
function key(name){if(!savedKeys.includes(name))return name;return active()==="personal"?name:"groceryHubProfile:"+active()+":"+name}
function persist(p){localStorage.setItem(listKey,JSON.stringify(p))}
function change(id){if(!list().some(p=>p.id===id))return;localStorage.setItem(activeKey,id);location.reload()}
function make(){const value=prompt("Name this profile (for example Dad or Brother):");if(value===null)return;const name=value.trim().slice(0,40);if(!name)return alert("Enter a profile name.");const p=list();const id="p-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,9);p.push({id,name});persist(p);change(id)}
function rename(){const p=list(),it=p.find(x=>x.id===active());const name=prompt("Rename this profile:",it.name);if(name===null)return;if(!name.trim())return alert("Name cannot be empty.");it.name=name.trim().slice(0,40);persist(p);render()}
function remove(){const id=active();if(id==="personal")return alert("Your original profile cannot be deleted.");if(!confirm("Permanently delete this browser profile and all its grocery data?"))return;for(const name of savedKeys)localStorage.removeItem("groceryHubProfile:"+id+":"+name);persist(list().filter(x=>x.id!==id));change("personal")}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){const el=document.getElementById("gh-profiles");if(!el)return;const id=active(),p=list();
el.innerHTML='<div class="gh-profiles-top"><label>Grocery profile</label><select id="gh-profile-select" aria-label="Grocery profile">'+p.map(x=>'<option value="'+esc(x.id)+'"'+(x.id===id?' selected':'')+'>'+esc(x.name)+'</option>').join("")+'</select><button type="button" id="gh-profile-add">+ New</button><button type="button" id="gh-profile-rename">Rename</button>'+(id==="personal"?"":'<button type="button" id="gh-profile-delete">Delete</button>')+'</div><small>Private to this browser; no accounts or cross-device sync. Use Settings → Backup to transfer data.</small>';
document.getElementById("gh-profile-select").onchange=e=>change(e.target.value);document.getElementById("gh-profile-add").onclick=make;document.getElementById("gh-profile-rename").onclick=rename;const del=document.getElementById("gh-profile-delete");if(del)del.onclick=remove}
function mount(){const style=document.createElement("style");style.textContent=".gh-profiles-top{display:flex;align-items:center;gap:7px;flex-wrap:wrap}.gh-profiles-top select{width:auto;max-width:180px;margin:0;padding:7px}.gh-profiles-top button{padding:8px;margin:0}.gh-profiles-top label{font-size:13px}#gh-profiles{max-width:1000px;margin:auto;padding:10px 18px;border-bottom:1px solid #dae6dc}#gh-profiles small{color:#63756b;font-size:11px}";document.head.append(style);const el=document.createElement("div");el.id="gh-profiles";const main=document.querySelector("main");main?.parentNode.insertBefore(el,main);render()}
window.GHStorage={get:k=>localStorage.getItem(key(k)),set:(k,v)=>localStorage.setItem(key(k),v),remove:k=>localStorage.removeItem(key(k)),key};
window.GHProfiles={list,active,change,make};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();