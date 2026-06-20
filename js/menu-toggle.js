document.addEventListener("DOMContentLoaded", () => {
  console.log("menu-toggle.js loaded");

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (!hamburger) {
    console.error("Hamburger button NOT found");
    return;
  }

  if (!navLinks) {
    console.error("Nav links NOT found");
    return;
  }

  hamburger.addEventListener("click", () => {
    console.log("hamburger clicked");
    navLinks.classList.toggle("active");
  });
});