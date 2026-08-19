/* =========================================================
   ONTORA — script.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = `© ${new Date().getFullYear()} Ontora`;

  /* ---------- header: shrink / border on scroll ---------- */
  const header = document.getElementById("siteHeader");
  const toTopBtn = document.getElementById("toTopBtn");

  const onScroll = () => {
    const scrolled = window.scrollY > 20;
    header.classList.toggle("scrolled", scrolled);
    toTopBtn.classList.toggle("visible", window.scrollY > 480);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- mobile menu toggle ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");

  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("mobile-open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // close mobile menu after tapping a link
  primaryNav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("mobile-open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- scroll reveal ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    // fallback: just show everything
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------- newsletter form ---------- */
  const journalForm = document.getElementById("journalForm");
  const emailInput = document.getElementById("emailInput");
  const formNote = document.getElementById("formNote");

  if (journalForm) {
    journalForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const value = emailInput.value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

      if (!isValid) {
        formNote.textContent = "That doesn't look like a valid email — try again.";
        formNote.classList.remove("success");
        formNote.classList.add("error");
        emailInput.focus();
        return;
      }

      formNote.textContent = `You're on the list, ${value.split("@")[0]}. First note lands soon.`;
      formNote.classList.remove("error");
      formNote.classList.add("success");
      journalForm.reset();
    });

    emailInput.addEventListener("input", () => {
      formNote.classList.remove("error", "success");
      formNote.textContent = "We write rarely. You can leave anytime.";
    });
  }

  /* ---------- smooth-scroll for in-page anchors (older Safari fallback) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

});
