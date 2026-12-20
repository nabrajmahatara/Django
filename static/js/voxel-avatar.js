/* ==========================================================================
   THREE.JS 3D PIXELATED VOXEL CHARACTER (Chibi Hero Avatar)
   Rendered at low internal resolution & upscaled with image-rendering: pixelated
   ========================================================================== */

(function () {
  "use strict";

  function initVoxelAvatar() {
    if (typeof THREE === "undefined") return;

    const stage = document.getElementById("hero-avatar-stage");
    const canvas = document.getElementById("hero-avatar-canvas");
    const bubble = document.getElementById("avatar-bubble");
    const bubbleText = document.getElementById("avatar-bubble-text");
    if (!stage || !canvas || !bubble || !bubbleText) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(1);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();

    // Crisp daylight lighting for clear 3D voxel shading
    const hemi = new THREE.HemisphereLight(0xfffdf2, 0x4d6b2a, 1.05);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff5dc, 1.15);
    sun.position.set(6, 11, 8);
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0x8cc8f5, 0.35);
    rim.position.set(-7, 5, -5);
    scene.add(rim);

    // Orthographic camera keeps consistent chunky pixel scale across the meadow
    const viewHeight = 4.6;
    const camera = new THREE.OrthographicCamera(-6, 6, viewHeight / 2, -viewHeight / 2, 0.1, 50);
    camera.position.set(0, 1.55, 10);
    camera.lookAt(0, 1.15, 0);

    function mat(hex) {
      return new THREE.MeshLambertMaterial({ color: hex });
    }

    function box(w, h, d, color, x, y, z) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
      mesh.position.set(x, y, z);
      return mesh;
    }

    // Build 3D Voxel Character Group
    const character = new THREE.Group();
    scene.add(character);

    // Ground shadow disc
    const shadow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.03, 10),
      new THREE.MeshBasicMaterial({ color: 0x1c2431, transparent: true, opacity: 0.25 })
    );
    shadow.position.set(0, 0.02, 0);
    character.add(shadow);

    const rig = new THREE.Group();
    character.add(rig);

    // Palette (matches warm retro editorial + dark jacket + brown hair)
    const SKIN = 0xdcb498;
    const SKIN_SHADOW = 0xc99c7e;
    const HAIR = 0x3b281c;
    const HAIR_TOP = 0x4e3626;
    const HAIR_DARK = 0x2a1c13;
    const JACKET = 0x1e2633;
    const COLLAR = 0xf5f1e4;
    const JEANS = 0x24344f;
    const SHOE = 0x3d4654;
    const SOLE = 0xeaeef2;
    const EYE = 0x141922;
    const BLUSH = 0xd98a82;

    // LEGS (pivoted at hips)
    const leftLegPivot = new THREE.Group();
    leftLegPivot.position.set(-0.18, 0.72, 0);
    leftLegPivot.add(box(0.28, 0.5, 0.3, JEANS, 0, -0.25, 0));
    leftLegPivot.add(box(0.3, 0.16, 0.38, SHOE, 0, -0.56, 0.04));
    leftLegPivot.add(box(0.31, 0.08, 0.4, SOLE, 0, -0.66, 0.04));
    rig.add(leftLegPivot);

    const rightLegPivot = new THREE.Group();
    rightLegPivot.position.set(0.18, 0.72, 0);
    rightLegPivot.add(box(0.28, 0.5, 0.3, JEANS, 0, -0.25, 0));
    rightLegPivot.add(box(0.3, 0.16, 0.38, SHOE, 0, -0.56, 0.04));
    rightLegPivot.add(box(0.31, 0.08, 0.4, SOLE, 0, -0.66, 0.04));
    rig.add(rightLegPivot);

    // TORSO (dark jacket + crisp white collar peak)
    const torso = new THREE.Group();
    torso.position.set(0, 1.12, 0);
    torso.add(box(0.68, 0.78, 0.42, JACKET, 0, 0, 0));
    // White shirt collar peak
    torso.add(box(0.24, 0.1, 0.44, COLLAR, 0, 0.35, 0.01));
    torso.add(box(0.12, 0.12, 0.45, COLLAR, 0, 0.28, 0.01));
    rig.add(torso);

    // ARMS (pivoted at shoulders)
    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.46, 1.42, 0);
    leftArmPivot.add(box(0.22, 0.52, 0.26, JACKET, 0, -0.24, 0));
    leftArmPivot.add(box(0.2, 0.18, 0.22, SKIN, 0, -0.56, 0));
    rig.add(leftArmPivot);

    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.46, 1.42, 0);
    rightArmPivot.add(box(0.22, 0.52, 0.26, JACKET, 0, -0.24, 0));
    rightArmPivot.add(box(0.2, 0.18, 0.22, SKIN, 0, -0.56, 0));
    rig.add(rightArmPivot);

    // HEAD (oversized chibi 3D voxel head with layered hair & face)
    const head = new THREE.Group();
    head.position.set(0, 2.04, 0);

    // Base head block
    head.add(box(1.12, 0.98, 1.02, SKIN, 0, 0, 0));

    // Ears
    head.add(box(0.12, 0.22, 0.18, SKIN_SHADOW, -0.58, -0.06, 0));
    head.add(box(0.12, 0.22, 0.18, SKIN_SHADOW, 0.58, -0.06, 0));

    // Eyes with crisp white glints
    const leftEye = box(0.16, 0.22, 0.06, EYE, -0.24, -0.02, 0.51);
    const rightEye = box(0.16, 0.22, 0.06, EYE, 0.24, -0.02, 0.51);
    head.add(leftEye, rightEye);
    head.add(box(0.06, 0.06, 0.07, 0xffffff, -0.2, 0.04, 0.52));
    head.add(box(0.06, 0.06, 0.07, 0xffffff, 0.28, 0.04, 0.52));

    // Cute blush cheeks & subtle nose
    head.add(box(0.16, 0.09, 0.05, BLUSH, -0.36, -0.18, 0.51));
    head.add(box(0.16, 0.09, 0.05, BLUSH, 0.36, -0.18, 0.51));
    head.add(box(0.1, 0.08, 0.06, SKIN_SHADOW, 0, -0.16, 0.52));

    // Layered 3D Voxel Hair (top, tufts, back, sides, fringe)
    head.add(box(1.22, 0.3, 1.12, HAIR, 0, 0.44, -0.02));
    head.add(box(0.92, 0.14, 0.9, HAIR_TOP, -0.06, 0.62, -0.02));
    head.add(box(0.36, 0.12, 0.4, HAIR_TOP, 0.26, 0.61, 0.1));
    // Back hair wall
    head.add(box(1.2, 0.88, 0.24, HAIR_DARK, 0, 0.06, -0.46));
    // Left & right side hair
    head.add(box(0.18, 0.54, 0.84, HAIR, -0.56, 0.18, -0.12));
    head.add(box(0.18, 0.54, 0.84, HAIR, 0.56, 0.18, -0.12));
    // Textured front fringe
    head.add(box(0.32, 0.24, 0.16, HAIR, -0.4, 0.3, 0.5));
    head.add(box(0.28, 0.18, 0.16, HAIR_TOP, -0.08, 0.34, 0.51));
    head.add(box(0.34, 0.26, 0.16, HAIR, 0.36, 0.28, 0.5));

    rig.add(head);

    // State
    let worldHalfW = 6;
    let posX = -2.2;
    let targetX = -2.2;
    let rotY = 0.48; // Charming 3/4 view like jalovectadeas.cz
    let targetRotY = 0.48;
    let walkPhase = 0;
    let jumpVel = 0;
    let jumpY = 0;
    let idleClock = 0;

    const lines = [
      "hi! i'm nabraj",
      "coding from pokhara!",
      "django + react + python",
      "click the grass to walk",
      "let's build something cool",
    ];
    let lineIdx = 0;

    function resize() {
      const rect = stage.getBoundingClientRect();
      const pixelScale = 4;
      const cw = Math.max(88, Math.round((rect.width || 1040) / pixelScale));
      const ch = Math.max(54, Math.round((rect.height || 260) / pixelScale));
      renderer.setSize(cw, ch, false);

      const aspect = cw / ch;
      worldHalfW = (viewHeight * aspect) / 2;
      camera.left = -worldHalfW;
      camera.right = worldHalfW;
      camera.top = viewHeight / 2;
      camera.bottom = -viewHeight / 2;
      camera.updateProjectionMatrix();

      // Keep character safely inside bounds on resize
      const maxX = Math.max(1.2, worldHalfW - 1.1);
      posX = Math.max(-maxX, Math.min(maxX, posX));
      targetX = Math.max(-maxX, Math.min(maxX, targetX));
    }

    resize();
    window.addEventListener("resize", resize);

    // Start on the left third on wide screens, centered on mobile
    if (window.innerWidth < 640) {
      posX = 0;
      targetX = 0;
    } else {
      posX = -worldHalfW * 0.42;
      targetX = posX;
    }

    // Click interaction: click grass to walk there, click Nabraj to jump & chat
    stage.addEventListener("click", (e) => {
      const rect = stage.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width; // 0..1
      const worldX = (normX * 2 - 1) * worldHalfW;
      const maxX = Math.max(1.0, worldHalfW - 1.0);

      if (Math.abs(worldX - posX) < 1.05) {
        lineIdx = (lineIdx + 1) % lines.length;
        bubbleText.textContent = lines[lineIdx];
        if (jumpY <= 0.01) jumpVel = 0.14;
      } else {
        targetX = Math.max(-maxX, Math.min(maxX, worldX));
      }
    });

    function animate() {
      requestAnimationFrame(animate);
      idleClock += 0.04;

      const dx = targetX - posX;
      const isWalking = Math.abs(dx) > 0.06;

      if (isWalking) {
        const dir = Math.sign(dx);
        posX += dir * 0.065;
        targetRotY = dir > 0 ? 1.18 : -1.18;
        walkPhase += 0.24;

        const swing = Math.sin(walkPhase) * 0.72;
        leftLegPivot.rotation.x = swing;
        rightLegPivot.rotation.x = -swing;
        leftArmPivot.rotation.x = -swing * 0.8;
        rightArmPivot.rotation.x = swing * 0.8;
        rig.position.y = Math.abs(Math.sin(walkPhase)) * 0.11;
        head.rotation.z = Math.sin(walkPhase) * 0.04;
      } else {
        posX = targetX;
        targetRotY = posX > 0 ? -0.42 : 0.48;
        leftLegPivot.rotation.x *= 0.8;
        rightLegPivot.rotation.x *= 0.8;
        leftArmPivot.rotation.x *= 0.8;
        rightArmPivot.rotation.x *= 0.8;
        head.rotation.z *= 0.85;
        rig.position.y = Math.sin(idleClock) * 0.03;
      }

      // Jump physics
      if (jumpY > 0 || jumpVel > 0) {
        jumpY += jumpVel;
        jumpVel -= 0.013;
        if (jumpY <= 0) {
          jumpY = 0;
          jumpVel = 0;
        }
      }

      // Smooth 3D rotation
      rotY += (targetRotY - rotY) * 0.18;
      character.position.set(posX, 0, 0);
      rig.position.y += jumpY;
      rig.rotation.y = rotY;

      // Subtle blink every ~4 seconds
      const blink = Math.sin(idleClock * 0.35) > 0.985;
      leftEye.scale.y = blink ? 0.15 : 1;
      rightEye.scale.y = blink ? 0.15 : 1;

      // Sync speech bubble position to follow the 3D character
      const screenPct = ((posX / worldHalfW) * 0.5 + 0.5) * 100;
      const clampedPct = Math.max(14, Math.min(86, screenPct));
      bubble.style.left = clampedPct + "%";

      renderer.render(scene, camera);
    }

    animate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initVoxelAvatar);
  } else {
    initVoxelAvatar();
  }
})();
