/* ==========================================================================
   NABRAJ PORTFOLIO — RETRO-PIXEL UI INTERACTIONS
   ========================================================================== */

(function () {
  "use strict";

  /* 1. BRIEF PIXEL SPLASH LOADER (once per browser session) */
  const loader = document.getElementById("pixel-loader");
  if (loader) {
    const alreadyLoaded = sessionStorage.getItem("nabraj_world_loaded");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (alreadyLoaded || reducedMotion) {
      loader.classList.add("is-done");
    } else {
      const blocks = loader.querySelectorAll("#loader-blocks span");
      let i = 0;
      const tick = setInterval(() => {
        if (i < blocks.length) {
          blocks[i].classList.add("is-lit");
          i++;
        } else {
          clearInterval(tick);
          sessionStorage.setItem("nabraj_world_loaded", "1");
          setTimeout(() => loader.classList.add("is-done"), 120);
        }
      }, 40);
    }
  }

  /* 2. SMART FLOATING NAVBAR (hide on scroll down, show on scroll up) */
  const siteNav = document.getElementById("site-nav");
  const mobileMenu = document.getElementById("mobile-menu");
  const burger = document.getElementById("nav-burger");
  let lastY = window.scrollY;

  window.addEventListener(
    "scroll",
    () => {
      if (!siteNav) return;
      const y = window.scrollY;
      const menuOpen = mobileMenu && !mobileMenu.hidden;
      if (y > 110 && y > lastY + 8 && !menuOpen) {
        siteNav.classList.add("is-hidden");
      } else if (y < lastY - 6 || y <= 60) {
        siteNav.classList.remove("is-hidden");
      }
      lastY = y;
    },
    { passive: true }
  );

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      burger.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  /* 3. STEPPED SCROLL REVEAL */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* 4. COPY EMAIL BUTTON */
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const email = btn.getAttribute("data-copy-email");
      if (!email) return;
      navigator.clipboard?.writeText(email).then(() => {
        const inner = btn.querySelector(".px-btn-inner");
        if (!inner) return;
        const original = inner.textContent;
        inner.textContent = "copied!";
        setTimeout(() => {
          inner.textContent = original;
        }, 1600);
      });
    });
  });
})();
