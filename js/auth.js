const ADMIN_USER = "admin";
const ADMIN_PASS = "Porygon#137";

const loginBtn = document.getElementById("loginBtn");
const errorEl = document.getElementById("error");

if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      localStorage.setItem("isAdmin", "true");
      window.location.href = "admin.html";
    } else {
      errorEl.textContent = "Credenciales Incorrectas";
    }
  });
}

/* ======================
   ADMIN PAGE PROTECTION
====================== */
const isAdminPage = window.location.pathname.endsWith("admin.html");

if (isAdminPage) {
  const isAdmin = localStorage.getItem("isAdmin");

  if (isAdmin !== "true") {
    window.location.replace("login.html");
  }
}