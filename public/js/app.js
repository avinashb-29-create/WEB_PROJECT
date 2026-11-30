import { request, setupNav, escapeHtml } from "./api.js";
setupNav();
const grid = document.querySelector("#itemsGrid");
const form = document.querySelector("#filterForm");
const icons = { Electronics:"💻", Books:"📚", Accessories:"⌚", "ID Cards":"🪪", Clothing:"👕", Bags:"🎒", Other:"📦" };
function card(item) {
  const img = item.imageUrl ? `<img src="${item.imageUrl}" alt="${escapeHtml(item.title)}">` : (icons[item.category] || "📦");
  return `<article class="item-card"><div class="item-image">${img}</div><div class="item-content"><span class="tag ${item.type}">${item.type}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description.slice(0,115))}${item.description.length>115?"…":""}</p><div class="item-meta"><span>📍 ${escapeHtml(item.location)}</span><span>${new Date(item.itemDate).toLocaleDateString()}</span></div><div class="item-meta"><span>${escapeHtml(item.category)}</span><span>${escapeHtml(item.status)}</span></div><div class="card-actions"><button class="btn btn-outline small-btn" data-claim="${item._id}">Claim / details</button></div></div></article>`;
}
async function loadItems(params = "") {
  grid.innerHTML = '<p class="muted">Loading...</p>';
  try {
    const data = await request(`/items?${params}`);
    grid.innerHTML = data.items.length ? data.items.map(card).join("") : '<div class="empty">No matching items found. Try another search.</div>';
    document.querySelector("#totalItems").textContent = data.count;
    document.querySelector("#lostItems").textContent = data.items.filter(x=>x.type==="lost").length;
    document.querySelector("#foundItems").textContent = data.items.filter(x=>x.type==="found").length;
  } catch (e) { grid.innerHTML = `<div class="empty">${escapeHtml(e.message)}</div>`; }
}
form.addEventListener("submit", e => { e.preventDefault(); loadItems(new URLSearchParams(new FormData(form)).toString()); });
grid.addEventListener("click", e => {
  const btn = e.target.closest("[data-claim]");
  if (!btn) return;
  if (!localStorage.getItem("campusToken")) return location.href = "/login.html";
  location.href = `/dashboard.html?claim=${btn.dataset.claim}`;
});
loadItems();
