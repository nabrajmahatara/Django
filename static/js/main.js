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

  /* 5. PIXEL HIMALAYAN VALLEY BACKDROP (DAY & SUNSET, SQUARE PIXELS ON ALL SCREENS) */
  function drawMountainScene(canvas, mode) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const pixelScale = 4;
    const W = Math.max(96, Math.round((rect.width || window.innerWidth) / pixelScale));
    const H = Math.max(90, Math.round((rect.height || 640) / pixelScale));
    canvas.width = W;
    canvas.height = H;
    ctx.imageSmoothingEnabled = false;

    const isSunset = mode === "sunset";
    const horizonY = Math.round(H * 0.68);

    // Sky bands (stepped pixel bands)
    const skyBands = isSunset
      ? ["#d96b59", "#e57d62", "#f08a6f", "#f6a25b", "#ffb547", "#ffd078"]
      : ["#79bcf0", "#8cc8f5", "#a4d5f8", "#bde1fa", "#cfe8fb", "#dff1fd"];

    const bandH = Math.ceil(horizonY / skyBands.length);
    skyBands.forEach((col, idx) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, idx * bandH, W, bandH + 1);
    });

    // Pixel Sun
    ctx.fillStyle = isSunset ? "#fff1c1" : "#fff7d6";
    const sunX = Math.round(W * (isSunset ? 0.76 : 0.8));
    const sunY = Math.round(horizonY * (isSunset ? 0.44 : 0.22));
    ctx.fillRect(sunX, sunY, 14, 14);
    ctx.fillRect(sunX + 2, sunY - 2, 10, 18);
    ctx.fillRect(sunX - 2, sunY + 2, 18, 10);

    // Pixel Clouds
    function drawCloud(x, y) {
      ctx.fillStyle = isSunset ? "#ffd9a8" : "#f5f1e4";
      ctx.fillRect(x, y + 4, 22, 5);
      ctx.fillRect(x + 4, y + 1, 12, 5);
      ctx.fillRect(x + 9, y, 7, 4);
    }
    drawCloud(Math.round(W * 0.08), Math.round(horizonY * 0.18));
    drawCloud(Math.round(W * 0.44), Math.round(horizonY * 0.12));
    if (W > 140) {
      drawCloud(Math.round(W * 0.68), Math.round(horizonY * 0.28));
    }

    // Distant Himalayan Peaks (Annapurna / Machhapuchhre inspired)
    function drawPeak(cx, peakY, halfW, bodyCol, snowCol) {
      for (let y = peakY; y < horizonY + 6; y++) {
        const t = (y - peakY) / Math.max(1, horizonY + 6 - peakY);
        const w = Math.floor(halfW * t);
        ctx.fillStyle = y - peakY < 14 ? snowCol : bodyCol;
        ctx.fillRect(cx - w, y, w * 2, 1);
      }
    }

    const farMtn = isSunset ? "#6a4c5e" : "#7fa5c7";
    const farSnow = isSunset ? "#f5d3b3" : "#f5f1e4";
    const peakSpan = Math.max(36, Math.round(W * 0.26));
    drawPeak(Math.round(W * 0.18), Math.round(horizonY * 0.48), peakSpan, farMtn, farSnow);
    drawPeak(Math.round(W * 0.52), Math.round(horizonY * 0.36), Math.round(peakSpan * 1.15), farMtn, farSnow);
    drawPeak(Math.round(W * 0.85), Math.round(horizonY * 0.46), peakSpan, farMtn, farSnow);

    // Midground Foothills
    const midHill = isSunset ? "#454a36" : "#5e8742";
    const midShade = isSunset ? "#343b28" : "#4e7434";
    for (let x = 0; x < W; x += 2) {
      const h1 = horizonY - 12 + Math.round(Math.sin(x * 0.03) * 7 + Math.cos(x * 0.07) * 3);
      ctx.fillStyle = midHill;
      ctx.fillRect(x, h1, 2, H - h1);
      const h2 = horizonY - 4 + Math.round(Math.cos(x * 0.035 + 1.2) * 5);
      ctx.fillStyle = midShade;
      ctx.fillRect(x, h2, 2, H - h2);
    }

    // Foreground Meadow
    ctx.fillStyle = isSunset ? "#384c22" : "#6b911e";
    ctx.fillRect(0, horizonY, W, H - horizonY);
    ctx.fillStyle = isSunset ? "#2c3d1a" : "#5c7f18";
    ctx.fillRect(0, horizonY + Math.round((H - horizonY) * 0.42), W, H);

    // Pixel Pine Trees along ridge
    function drawPine(x, y) {
      ctx.fillStyle = isSunset ? "#222b1a" : "#2f4d20";
      ctx.fillRect(x + 2, y, 2, 2);
      ctx.fillRect(x + 1, y + 2, 4, 3);
      ctx.fillRect(x, y + 5, 6, 4);
      ctx.fillStyle = "#4a3625";
      ctx.fillRect(x + 2, y + 9, 2, 3);
    }
    [0.05, 0.11, 0.17, 0.26, 0.74, 0.82, 0.9, 0.95].forEach((ratio, idx) => {
      drawPine(Math.round(W * ratio), horizonY - 10 + (idx % 3) * 3);
    });

    // Scattered Wildflowers / Grass Tufts
    const flowerCount = Math.max(18, Math.round(W / 9));
    for (let i = 0; i < flowerCount; i++) {
      const fx = (i * 29 + 11) % W;
      const fy = horizonY + 4 + ((i * 17) % Math.max(10, H - horizonY - 8));
      ctx.fillStyle = i % 3 === 0 ? "#ffb547" : i % 3 === 1 ? "#f5f1e4" : "#88b32a";
      ctx.fillRect(fx, fy, 2, 2);
    }
  }

  function renderAllScenes() {
    drawMountainScene(document.getElementById("hero-bg-canvas"), "day");
    drawMountainScene(document.getElementById("sunset-bg-canvas"), "sunset");
  }
  renderAllScenes();
  window.addEventListener("resize", renderAllScenes);

  /* 6. INTERACTIVE PIXEL AVATAR IN HERO (SQUARE PIXELS ON ALL SCREENS) */
  const stage = document.getElementById("hero-avatar-stage");
  const avatarCanvas = document.getElementById("hero-avatar-canvas");
  const bubble = document.getElementById("avatar-bubble");
  const bubbleText = document.getElementById("avatar-bubble-text");

  if (stage && avatarCanvas && bubble && bubbleText) {
    const ctx = avatarCanvas.getContext("2d");
    const pixelScale = 4;
    let W = 260;
    let H = 65;

    function syncAvatarCanvasSize() {
      const rect = stage.getBoundingClientRect();
      const prevRatio = W ? x / W : 0.5;
      W = Math.max(88, Math.round((rect.width || 960) / pixelScale));
      H = Math.max(52, Math.round((rect.height || 240) / pixelScale));
      avatarCanvas.width = W;
      avatarCanvas.height = H;
      ctx.imageSmoothingEnabled = false;
      x = Math.max(16, Math.min(W - 16, prevRatio * W));
      targetX = x;
    }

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

    syncAvatarCanvasSize();
    window.addEventListener("resize", syncAvatarCanvasSize);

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
        x += Math.sign(dx) * 1.25;
        frame++;
        stepFrame = Math.floor(frame / 6) % 2 === 0 ? 1 : 2;
      } else {
        x = targetX;
      }

      drawAvatar(x, H - 10, stepFrame, facing);

      // Position speech bubble above avatar
      const pct = Math.max(20, Math.min(80, (x / W) * 100));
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
        targetX = Math.max(16, Math.min(W - 16, clickX));
      }
    });

    renderLoop();
  }
})();
