/* =========================================================
   Morsed Alam – Portfolio
   Custom JavaScript (Bootstrap handles navbar, carousel, scrollspy)
   ========================================================= */

// ⚠️ Change this to your real email. The contact form opens the visitor's mail app.
const CONTACT_EMAIL = "YOUR-EMAIL@example.com";

(function () {
  "use strict";

  const root = document.documentElement;

  /* ---------- 1. Dark / light theme ---------- */
  const themeBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);
    themeIcon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
  }

  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage may be blocked */ }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  themeBtn.addEventListener("click", function () {
    const next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
  });

  /* ---------- 2. Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- 3. Navbar shadow + back-to-top button ---------- */
  const nav = document.getElementById("mainNav");
  const toTop = document.getElementById("toTop");

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 10);
    toTop.classList.toggle("show", y > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 4. Close the mobile menu after clicking a link ---------- */
  const menu = document.getElementById("navMenu");
  document.querySelectorAll("#navMenu .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  /* ---------- 5. Reveal sections as they scroll into view ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- 6. Contact form (Bootstrap validation + mailto) ---------- */
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const subject = "Portfolio message from " + name;
    const body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
    window.location.href =
      "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    form.reset();
    form.classList.remove("was-validated");
  });
})();
