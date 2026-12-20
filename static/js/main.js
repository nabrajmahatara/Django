/* ==========================================================================
   NABRAJ PORTFOLIO — RETRO-PIXEL INTERACTIONS & CANVAS SCENES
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
      }, 42);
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

  /* 5. PIXEL HIMALAYAN VALLEY BACKDROP (DAY & SUNSET) */
  function drawMountainScene(canvas, mode) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = 320;
    const H = 180;
    canvas.width = W;
    canvas.height = H;
    ctx.imageSmoothingEnabled = false;

    const isSunset = mode === "sunset";

    // Sky bands (stepped pixel bands)
    const skyBands = isSunset
      ? ["#d96b59", "#e57d62", "#f08a6f", "#f6a25b", "#ffb547", "#ffd078"]
      : ["#79bcf0", "#8cc8f5", "#a4d5f8", "#bde1fa", "#cfe8fb", "#dff1fd"];

    const bandH = Math.ceil(118 / skyBands.length);
    skyBands.forEach((col, idx) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, idx * bandH, W, bandH);
    });

    // Pixel Sun
    ctx.fillStyle = isSunset ? "#fff1c1" : "#fff7d6";
    const sunX = isSunset ? 238 : 254;
    const sunY = isSunset ? 56 : 26;
    ctx.fillRect(sunX, sunY, 16, 16);
    ctx.fillRect(sunX + 2, sunY - 2, 12, 20);
    ctx.fillRect(sunX - 2, sunY + 2, 20, 12);

    // Pixel Clouds
    function drawCloud(x, y, scale) {
      ctx.fillStyle = isSunset ? "#ffd9a8" : "#f5f1e4";
      ctx.fillRect(x, y + 4 * scale, 22 * scale, 5 * scale);
      ctx.fillRect(x + 4 * scale, y + 1 * scale, 12 * scale, 5 * scale);
      ctx.fillRect(x + 9 * scale, y, 7 * scale, 4 * scale);
    }
    drawCloud(28, 22, 1);
    drawCloud(136, 16, 1);
    drawCloud(208, 34, 1);

    // Distant Himalayan Peaks (Annapurna / Machhapuchhre inspired)
    function drawPeak(cx, peakY, halfW, bodyCol, snowCol) {
      for (let y = peakY; y < 126; y++) {
        const t = (y - peakY) / (126 - peakY);
        const w = Math.floor(halfW * t);
        ctx.fillStyle = y - peakY < 16 ? snowCol : bodyCol;
        ctx.fillRect(cx - w, y, w * 2, 1);
      }
    }

    const farMtn = isSunset ? "#6a4c5e" : "#7fa5c7";
    const farSnow = isSunset ? "#f5d3b3" : "#f5f1e4";
    drawPeak(55, 58, 72, farMtn, farSnow);
    drawPeak(162, 46, 86, farMtn, farSnow);
    drawPeak(268, 56, 78, farMtn, farSnow);

    // Midground Foothills
    const midHill = isSunset ? "#454a36" : "#5e8742";
    const midShade = isSunset ? "#343b28" : "#4e7434";
    for (let x = 0; x < W; x += 2) {
      const h1 = 104 + Math.round(Math.sin(x * 0.025) * 9 + Math.cos(x * 0.06) * 4);
      ctx.fillStyle = midHill;
      ctx.fillRect(x, h1, 2, H - h1);
      const h2 = 114 + Math.round(Math.cos(x * 0.03 + 1.2) * 7);
      ctx.fillStyle = midShade;
      ctx.fillRect(x, h2, 2, H - h2);
    }

    // Foreground Meadow
    ctx.fillStyle = isSunset ? "#384c22" : "#6b911e";
    ctx.fillRect(0, 124, W, H - 124);
    ctx.fillStyle = isSunset ? "#2c3d1a" : "#5c7f18";
    ctx.fillRect(0, 146, W, H - 146);

    // Pixel Pine Trees along ridge
    function drawPine(x, y) {
      ctx.fillStyle = isSunset ? "#222b1a" : "#2f4d20";
      ctx.fillRect(x + 2, y, 2, 2);
      ctx.fillRect(x + 1, y + 2, 4, 3);
      ctx.fillRect(x, y + 5, 6, 4);
      ctx.fillStyle = "#4a3625";
      ctx.fillRect(x + 2, y + 9, 2, 3);
    }
    [16, 32, 44, 78, 92, 232, 248, 280, 298].forEach((tx, idx) => {
      drawPine(tx, 114 + (idx % 3) * 3);
    });

    // Scattered Wildflowers / Grass Tufts
    for (let i = 0; i < 36; i++) {
      const fx = (i * 29 + 11) % W;
      const fy = 128 + ((i * 17) % 38);
      ctx.fillStyle = i % 3 === 0 ? "#ffb547" : i % 3 === 1 ? "#f5f1e4" : "#88b32a";
      ctx.fillRect(fx, fy, 2, 2);
    }
  }

  drawMountainScene(document.getElementById("hero-bg-canvas"), "day");
  drawMountainScene(document.getElementById("sunset-bg-canvas"), "sunset");

  /* 6. INTERACTIVE PIXEL AVATAR IN HERO */
  const stage = document.getElementById("hero-avatar-stage");
  const avatarCanvas = document.getElementById("hero-avatar-canvas");
  const bubble = document.getElementById("avatar-bubble");
  const bubbleText = document.getElementById("avatar-bubble-text");

  if (stage && avatarCanvas && bubble && bubbleText) {
    const ctx = avatarCanvas.getContext("2d");
    const W = 260;
    const H = 80;
    avatarCanvas.width = W;
    avatarCanvas.height = H;
    ctx.imageSmoothingEnabled = false;

    const lines = [
      "hi! i'm nabraj",
      "building from pokhara!",
      "django + react + python",
      "click the grass to walk",
      "let's build something cool",
    ];
    let lineIdx = 0;
    let x = W / 2;
    let targetX = W / 2;
    let facing = 1;
    let frame = 0;

    function drawAvatar(px, py, stepFrame, dir) {
      const gx = Math.round(px);
      const gy = Math.round(py);

      // Ground shadow
      ctx.fillStyle = "rgba(28, 36, 49, 0.28)";
      ctx.fillRect(gx - 7, gy + 1, 14, 3);

      const legOffset = stepFrame === 0 ? 0 : stepFrame === 1 ? 1 : -1;

      // Shoes & Legs
      ctx.fillStyle = "#1c2431";
      ctx.fillRect(gx - 4, gy - 6 + (legOffset > 0 ? -1 : 0), 3, 7);
      ctx.fillRect(gx + 1, gy - 6 + (legOffset < 0 ? -1 : 0), 3, 7);

      // Hoodie / Torso
      ctx.fillStyle = "#1c2431";
      ctx.fillRect(gx - 6, gy - 15, 12, 9);
      ctx.fillStyle = "#6b911e";
      ctx.fillRect(gx - 5, gy - 14, 10, 7);
      // Hoodie stripe
      ctx.fillStyle = "#f5f1e4";
      ctx.fillRect(gx - 1, gy - 14, 2, 7);

      // Arms
      ctx.fillStyle = "#1c2431";
      ctx.fillRect(gx - 8, gy - 14 + (legOffset < 0 ? 1 : 0), 2, 7);
      ctx.fillRect(gx + 6, gy - 14 + (legOffset > 0 ? 1 : 0), 2, 7);

      // Head
      ctx.fillStyle = "#1c2431";
      ctx.fillRect(gx - 6, gy - 26, 12, 11);
      ctx.fillStyle = "#f5d0a9";
      ctx.fillRect(gx - 5, gy - 24, 10, 8);

      // Hair
      ctx.fillStyle = "#1c2431";
      ctx.fillRect(gx - 6, gy - 27, 12, 4);
      ctx.fillRect(gx - 5, gy - 28, 10, 2);

      // Eyes (shift slightly with facing direction)
      const eyeShift = dir >= 0 ? 1 : -1;
      ctx.fillStyle = "#1c2431";
      ctx.fillRect(gx - 3 + eyeShift, gy - 21, 2, 2);
      ctx.fillRect(gx + 1 + eyeShift, gy - 21, 2, 2);

      // Smile
      ctx.fillStyle = "#c97b63";
      ctx.fillRect(gx - 1 + eyeShift, gy - 18, 2, 1);
    }

    function renderLoop() {
      ctx.clearRect(0, 0, W, H);

      const dx = targetX - x;
      let stepFrame = 0;
      if (Math.abs(dx) > 1.5) {
        facing = dx > 0 ? 1 : -1;
        x += Math.sign(dx) * 1.4;
        frame++;
        stepFrame = Math.floor(frame / 6) % 2 === 0 ? 1 : 2;
      } else {
        x = targetX;
      }

      drawAvatar(x, 66, stepFrame, facing);

      // Position speech bubble above avatar
      const pct = Math.max(14, Math.min(86, (x / W) * 100));
      bubble.style.left = pct + "%";

      requestAnimationFrame(renderLoop);
    }

    stage.addEventListener("click", (e) => {
      const rect = stage.getBoundingClientRect();
      const clickX = ((e.clientX - rect.left) / rect.width) * W;
      if (Math.abs(clickX - x) < 16) {
        lineIdx = (lineIdx + 1) % lines.length;
        bubbleText.textContent = lines[lineIdx];
      } else {
        targetX = Math.max(24, Math.min(W - 24, clickX));
      }
    });

    renderLoop();
  }
})();
