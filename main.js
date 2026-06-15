// main.js
// ===============================
// MobiWash Login Module
// ===============================

// ----------- LOGIN VALIDATION -----------
function validateLogin() {
  const username = document.getElementById("uname").value.trim();
  const password = document.getElementById("pwd").value.trim();

  // Example hardcoded credentials (replace with backend later)
  const validUser = "admin";
  const validPass = "1234";

  if (username === validUser && password === validPass) {
    // Redirect to main app
    window.location.href = "index.html";
  } else {
    // Show error modal
    showModal();
  }
}

// ----------- MODAL MANAGEMENT -----------
function showModal() {
  const modal = document.querySelector(".modal");
  modal.style.display = "block";
}

function dismissModal() {
  const modal = document.querySelector(".modal");
  modal.style.display = "none";
}

// Hide modal by default on page load
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.querySelector(".modal");
  modal.style.display = "none";
});

// ----------- SIDEBAR TOGGLE -----------
function toggleNav() {
  const sidebar = document.querySelector(".nav-sidebar");
  const toggleBtn = document.querySelector(".btn-toggle-nav");
  const links = sidebar.querySelector("ul");

  if (sidebar.style.width === "272px") {
    // Close sidebar
    sidebar.style.width = "50px";
    toggleBtn.style.transform = "rotate(0deg)";
    links.style.visibility = "hidden";
    links.style.opacity = "0";
  } else {
    // Open sidebar
    sidebar.style.width = "272px";
    toggleBtn.style.transform = "rotate(90deg)";
    links.style.visibility = "visible";
    links.style.opacity = "1";
  }
}
