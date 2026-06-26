function initMenuToggle() {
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
    navLinks.classList.toggle("active");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMenuToggle);
} else {
  initMenuToggle();
}