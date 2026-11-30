import { request, setupNav, showMessage } from "./api.js";
setupNav();
const form = document.querySelector("#reportForm");
const msg = document.querySelector("#formMessage");
if (!localStorage.getItem("campusToken")) location.href = "/login.html";
form.itemDate.value = new Date().toISOString().slice(0,10);
form.addEventListener("submit", async e => {
  e.preventDefault();
  try {
    const data = await request("/items", { method:"POST", body:new FormData(form) });
    showMessage(msg, data.message, true);
    form.reset(); form.itemDate.value = new Date().toISOString().slice(0,10);
    setTimeout(()=>location.href="/dashboard.html", 800);
  } catch (err) { showMessage(msg, err.message); }
});
