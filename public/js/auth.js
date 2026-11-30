import { request, showMessage } from "./api.js";
const login = document.querySelector("#loginForm");
const register = document.querySelector("#registerForm");
const form = login || register;
form?.addEventListener("submit", async e => {
  e.preventDefault();
  const msg = document.querySelector("#formMessage");
  const values = Object.fromEntries(new FormData(form).entries());
  try {
    const data = await request(login ? "/auth/login" : "/auth/register", { method:"POST", body:JSON.stringify(values) });
    localStorage.setItem("campusToken", data.token);
    localStorage.setItem("campusUser", JSON.stringify(data.user));
    showMessage(msg, data.message, true);
    setTimeout(()=>location.href="/dashboard.html", 500);
  } catch (err) { showMessage(msg, err.message); }
});
