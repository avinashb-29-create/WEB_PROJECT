export const API = "/api";
export function getToken() { return localStorage.getItem("campusToken"); }
export function logout() { localStorage.removeItem("campusToken"); localStorage.removeItem("campusUser"); location.href = "/"; }
export async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (getToken()) headers.Authorization = `Bearer ${getToken()}`;
  if (!(options.body instanceof FormData) && options.body) headers["Content-Type"] = "application/json";
  const response = await fetch(`${API}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}
export function setupNav() {
  const el = document.querySelector("#navActions");
  if (!el) return;
  const user = JSON.parse(localStorage.getItem("campusUser") || "null");
  if (user) {
    el.innerHTML = `<span class="muted">Hi, ${escapeHtml(user.name)}</span><button class="btn btn-outline" id="logoutBtn">Logout</button>`;
    document.querySelector("#logoutBtn").addEventListener("click", logout);
    document.querySelector("#dashboardLink")?.classList.remove("hidden");
  } else {
    el.innerHTML = '<a class="btn btn-outline" href="/login.html">Login</a><a class="btn btn-primary" href="/register.html">Get started</a>';
  }
}
export function escapeHtml(value="") { return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
export function showMessage(el, msg, success=false) { el.textContent = msg; el.className = success ? "message success" : "message"; }
