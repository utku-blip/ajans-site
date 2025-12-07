document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".mobile-menu-toggle");
  const overlay = document.querySelector(".mobile-nav-overlay");
  const panel = document.querySelector(".mobile-nav-panel");
  const closeBtn = document.querySelector(".mobile-nav-close");
  const links = document.querySelectorAll(".mobile-nav-links a");

  if (!toggle || !overlay || !panel) return;

  function openNav() {
    panel.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeNav() {
    panel.classList.remove("open");
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  toggle.addEventListener("click", openNav);
  if (closeBtn) closeBtn.addEventListener("click", closeNav);
  overlay.addEventListener("click", closeNav);
  links.forEach(link => link.addEventListener("click", closeNav));
});