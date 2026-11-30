import { request, setupNav, escapeHtml, logout } from "./api.js";
setupNav();
const user = JSON.parse(localStorage.getItem("campusUser") || "null");
if (!user || !localStorage.getItem("campusToken")) location.href="/login.html";
document.querySelector("#welcomeText").textContent = `Welcome, ${user?.name || "student"}. Manage your listings and claims here.`;
const itemBox = document.querySelector("#myItems"), myClaims = document.querySelector("#myClaims"), received = document.querySelector("#receivedClaims");
const claimId = new URLSearchParams(location.search).get("claim");
function empty(msg){return `<div class="empty">${msg}</div>`;}
function itemCard(i){return `<article class="item-card"><div class="item-content"><span class="tag ${i.type}">${i.type}</span><h3>${escapeHtml(i.title)}</h3><p>📍 ${escapeHtml(i.location)} · ${new Date(i.itemDate).toLocaleDateString()}</p><p>Status: <b>${escapeHtml(i.status)}</b></p><div class="card-actions"><button class="btn btn-outline small-btn" data-status="${i._id}" data-next="${i.status==="returned"?"open":"returned"}">${i.status==="returned"?"Reopen":"Mark returned"}</button><button class="btn danger small-btn" data-delete="${i._id}">Delete</button></div></div></article>`;}
function claimRow(c, incoming=false){const item=c.item || {};return `<div class="claim-row"><div><b>${escapeHtml(item.title || "Item")}</b><p>${incoming?`From ${escapeHtml(c.claimant?.name||"student")} (${escapeHtml(c.claimant?.email||"")})`:"Your claim"} · ${escapeHtml(c.status)}</p><p>${escapeHtml(c.message)}</p></div>${incoming && c.status==="pending"?`<div class="card-actions"><button class="btn btn-primary small-btn" data-review="${c._id}" data-decision="approved">Approve</button><button class="btn danger small-btn" data-review="${c._id}" data-decision="rejected">Reject</button></div>`:""}</div>`;}
async function load(){
 try{
  const [a,b,c]=await Promise.all([request("/items/mine"),request("/claims/mine"),request("/claims/received")]);
  itemBox.innerHTML=a.items.length?a.items.map(itemCard).join(""):empty("You have not reported any items yet.");
  myClaims.innerHTML=b.claims.length?b.claims.map(x=>claimRow(x)).join(""):empty("You have not submitted any claims.");
  received.innerHTML=c.claims.length?c.claims.map(x=>claimRow(x,true)).join(""):empty("No one has claimed your items yet.");
  if(user.role==="admin") await loadAdmin();
  if(claimId) await showClaimForm(claimId);
 }catch(e){itemBox.innerHTML=empty(escapeHtml(e.message));}
}
async function showClaimForm(id){
 const wrap=document.createElement("section");wrap.className="dashboard-section";wrap.innerHTML=`<h2>Submit a claim</h2><form id="claimForm" class="stack-form"><label>Why is this your item? Provide identifying details.<textarea name="message" required rows="3"></textarea></label><button class="btn btn-primary">Submit claim</button><p class="message" id="claimMsg"></p></form>`;
 document.querySelector(".page-wrap").prepend(wrap);
 wrap.querySelector("form").addEventListener("submit",async e=>{e.preventDefault();try{const d=await request("/claims",{method:"POST",body:JSON.stringify({itemId:id,message:new FormData(e.target).get("message")})});wrap.querySelector("#claimMsg").textContent=d.message;wrap.querySelector("#claimMsg").classList.add("success");}catch(err){wrap.querySelector("#claimMsg").textContent=err.message;}});
}
async function loadAdmin(){
 const box=document.querySelector("#adminPanel");box.classList.remove("hidden");
 try{const s=await request("/admin/stats");box.innerHTML=`<h2>Admin overview</h2><div class="admin-stats">${Object.entries(s).map(([k,v])=>`<div class="admin-stat"><b>${v}</b><span>${k.replace(/[A-Z]/g," $&")}</span></div>`).join("")}</div>`;}catch(e){box.textContent=e.message;}
}
document.addEventListener("click",async e=>{
 const del=e.target.closest("[data-delete]"), status=e.target.closest("[data-status]"), review=e.target.closest("[data-review]");
 try{
  if(del){if(!confirm("Delete this listing?"))return;await request(`/items/${del.dataset.delete}`,{method:"DELETE"});}
  if(status) await request(`/items/${status.dataset.status}/status`,{method:"PATCH",body:JSON.stringify({status:status.dataset.next})});
  if(review) await request(`/claims/${review.dataset.review}/review`,{method:"PATCH",body:JSON.stringify({status:review.dataset.decision})});
  if(del||status||review) await load();
 }catch(err){alert(err.message);}
});
load();
