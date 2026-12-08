/* =========================================================
   OMKAR SOLAT — NEON AURORA PORTFOLIO v2.1
   Vanilla JS · no dependencies
   ========================================================= */

(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  /* =====================================================
     01. PRELOADER
     ===================================================== */
  const preloader = document.getElementById("preloader");
  let preloaderHidden = false;
  function hidePreloader() {
    if (preloaderHidden || !preloader) return;
    preloaderHidden = true;
    preloader.classList.add("done");
    setTimeout(() => preloader.remove(), 700);
  }
  window.addEventListener("load", hidePreloader);
  setTimeout(hidePreloader, 2600); // fallback if load never fires

  /* =====================================================
     02. HERO PARTICLE NETWORK (neural net vibe)
     ===================================================== */
  (function initNet() {
    const canvas = document.getElementById("net");
    if (!canvas || prefersReduced) return;
    const hero = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const COLORS = ["34,211,238", "139,92,246", "236,72,153"];
    const LINK = 130;
    const MOUSE_LINK = 175;
    let W = 0, H = 0, nodes = [], raf = null, visible = true, pageVisible = true;
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = hero.clientWidth;
      H = hero.clientHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(36, Math.min(110, Math.floor((W * H) / 15000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.9,
        c: COLORS[(Math.random() * COLORS.length) | 0],
      }));
    }

    function step() {
      ctx.clearRect(0, 0, W, H);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x <= 0 || n.x >= W) n.vx *= -1;
        if (n.y <= 0 || n.y >= H) n.vy *= -1;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const alpha = (1 - Math.sqrt(d2) / LINK) * 0.32;
            ctx.strokeStyle = "rgba(139,92,246," + alpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const md2 = mdx * mdx + mdy * mdy;
        if (md2 < MOUSE_LINK * MOUSE_LINK) {
          const alpha = (1 - Math.sqrt(md2) / MOUSE_LINK) * 0.5;
          ctx.strokeStyle = "rgba(34,211,238," + alpha.toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = "rgba(" + n.c + ",0.85)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(step);
    }

    function play() {
      if (!raf && visible && pageVisible) raf = requestAnimationFrame(step);
    }
    function pause() {
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    }

    resize();
    window.addEventListener("resize", resize);

    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      visible ? play() : pause();
    }, { threshold: 0.02 });
    io.observe(hero);

    document.addEventListener("visibilitychange", () => {
      pageVisible = !document.hidden;
      pageVisible ? play() : pause();
    });

    play();
  })();

  /* =====================================================
     03. TYPING EFFECT
     ===================================================== */
  (function initTyping() {
    const el = document.getElementById("typed");
    if (!el) return;
    if (prefersReduced) {
      el.textContent = "machine-learning systems.";
      return;
    }
    const roles = [
      "machine-learning systems.",
      "real-time computer-vision apps.",
      "autonomous robots with ROS 2.",
      "recommendation engines.",
      "open-source AI tools.",
    ];
    let ri = 0, ci = 0, deleting = false;

    function tick() {
      const word = roles[ri];
      ci += deleting ? -1 : 1;
      el.textContent = word.slice(0, ci);
      let delay = deleting ? 30 : 58;
      if (!deleting && ci === word.length) {
        delay = 1500;
        deleting = true;
      } else if (deleting && ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
        delay = 380;
      }
      setTimeout(tick, delay);
    }
    tick();
  })();

  /* =====================================================
     04. SCROLL REVEALS
     ===================================================== */
  (function initReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach((i) => i.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((i) => io.observe(i));
  })();

  /* =====================================================
     05. ANIMATED COUNTERS
     ===================================================== */
  (function initCounters() {
    const counters = document.querySelectorAll(".stat-num[data-count]");
    if (!counters.length) return;

    function renderStatic(el) {
      const target = parseFloat(el.dataset.count) || 0;
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const format = el.dataset.format || "";
      const suffix = el.dataset.suffix || "";
      el.textContent = (format === "k" ? (target / 1000).toFixed(decimals) + "K" : Math.round(target)) + suffix;
    }

    function animate(el) {
      const target = parseFloat(el.dataset.count) || 0;
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const format = el.dataset.format || "";
      const suffix = el.dataset.suffix || "";
      const dur = 1700;
      const start = performance.now();

      function frame(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        let text;
        if (format === "k") {
          text = (val / 1000).toFixed(decimals) + "K";
        } else {
          text = Math.round(val).toString();
        }
        el.textContent = text + suffix;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    if (prefersReduced || !("IntersectionObserver" in window)) {
      counters.forEach(renderStatic);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((c) => io.observe(c));
  })();

  /* =====================================================
     06. NAVBAR — scroll state, active link, mobile menu
     ===================================================== */
  (function initNav() {
    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");
    const progressBar = document.getElementById("progressBar");
    const toTop = document.getElementById("toTop");
    let ticking = false;

    function onScroll() {
      const y = window.scrollY;
      navbar.classList.toggle("scrolled", y > 30);
      if (toTop) toTop.classList.toggle("show", y > 650);
      if (progressBar) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        progressBar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
      }
      ticking = false;
    }
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    }, { passive: true });
    onScroll();

    if (menuToggle && navMenu) {
      menuToggle.addEventListener("click", () => {
        const open = navMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });
      navLinks.forEach((link) =>
        link.addEventListener("click", () => {
          navMenu.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        })
      );
      document.addEventListener("click", (e) => {
        if (
          navMenu.classList.contains("open") &&
          !navMenu.contains(e.target) &&
          !menuToggle.contains(e.target)
        ) {
          navMenu.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Active section highlighting
    const sections = ["about", "experience", "skills", "projects", "journey", "writing", "certifications", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if ("IntersectionObserver" in window && sections.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              navLinks.forEach((l) =>
                l.classList.toggle("active", l.dataset.section === entry.target.id)
              );
            }
          });
        },
        { rootMargin: "-42% 0px -52% 0px" }
      );
      sections.forEach((s) => io.observe(s));
    }

    if (toTop) {
      toTop.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" })
      );
    }
  })();

  /* =====================================================
     07. 3D TILT ON CARDS + SPECULAR SPOTLIGHT
     ===================================================== */
  (function initTilt() {
    if (prefersReduced || !finePointer) return;
    document.querySelectorAll(".tilt").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(900px) rotateX(" + (-y * 7).toFixed(2) + "deg) rotateY(" +
          (x * 9).toFixed(2) + "deg) translateY(-5px)";
        card.style.setProperty("--gx", (x * 100 + 50).toFixed(1) + "%");
        card.style.setProperty("--gy", (y * 100 + 50).toFixed(1) + "%");
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  })();

  /* =====================================================
     08. HERO AVATAR — 3D parallax tilt
     ===================================================== */
  (function initAvatarParallax() {
    const frame = document.getElementById("avatarTilt");
    const hero = document.getElementById("home");
    if (!frame || !hero || prefersReduced || !finePointer) return;

    let queued = false, nx = 0, ny = 0;

    hero.addEventListener("mousemove", (e) => {
      if (queued) return;
      queued = true;
      const r = hero.getBoundingClientRect();
      nx = ((e.clientX - r.left) / r.width - 0.5) * 2;   // -1 .. 1
      ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      requestAnimationFrame(() => {
        frame.style.transform =
          "perspective(700px) rotateY(" + (nx * 10).toFixed(2) +
          "deg) rotateX(" + (-ny * 10).toFixed(2) + "deg)";
        queued = false;
      });
    });

    hero.addEventListener("mouseleave", () => {
      frame.style.transform = "";
    });
  })();

  /* =====================================================
     09. ORBIT STAGE — draggable skill chips & neural constellation
     Drag a chip to any angle & distance; it keeps orbiting there.
     Canvas renders glowing neural filaments and photon pulses.
     Clicking the avatar sends an energy shockwave through the system.
     ===================================================== */
  (function initOrbit() {
    const stage = document.getElementById("orbitStage");
    if (!stage) return;
    const chips = Array.from(stage.querySelectorAll(".orb-chip"));
    if (!chips.length) return;

    const canvas = document.getElementById("orbitCanvas");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const shockwaveEl = document.getElementById("avatarShockwave");
    const avatarTilt = document.getElementById("avatarTilt");

    const TAU = Math.PI * 2;
    const DRAG_SCALE = 1.16;

    const state = chips.map((el, i) => {
      const initR = parseFloat(el.dataset.size) || 0.62 + (i % 4) * 0.09;
      return {
        el,
        a: (i / chips.length) * TAU + (i % 3) * 0.4,
        rFrac: initR,
        initR: initR,
        period: parseFloat(el.dataset.speed) || 12 + (i % 5) * 3, // seconds per revolution
        dir: parseFloat(el.dataset.dir) || (i % 2 ? -1 : 1),
        dragging: false,
        hovered: false,
        x: 0,
        y: 0,
        phase: Math.random(),
      };
    });

    let stageW = 0, maxR = 0, stageVisible = true;
    let lastTs = performance.now();
    let speedBoost = 1.0;
    const sparks = [];

    function measure() {
      const rect = stage.getBoundingClientRect();
      stageW = rect.width;
      maxR = stageW / 2 - 28;

      if (canvas && ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(stageW * dpr);
        canvas.height = Math.floor(stageW * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      render();
    }

    function clampR(r) {
      return Math.max(0.3, Math.min(1.04, r));
    }

    // tilted ellipse: ry = rx * ELL -> chips pass behind (top) / in front (bottom) of the planet
    const ELL = 0.62;

    function render() {
      const cx = stageW / 2;
      const cy = stageW / 2;

      for (const s of state) {
        const rx = s.rFrac * maxR;
        const ry = rx * ELL;
        s.x = cx + Math.cos(s.a) * rx;
        s.y = cy + Math.sin(s.a) * ry;

        // depth: 0 = far side (small, dim, behind planet) ... 1 = near side (big, bright, in front)
        const depth = (Math.sin(s.a) + 1) / 2;
        const scale = s.dragging ? 1.16 : 0.72 + 0.42 * depth;

        s.el.style.zIndex = s.dragging ? "7" : (depth > 0.5 ? "3" : "1");
        s.el.style.filter = "brightness(" + (0.62 + 0.38 * depth).toFixed(3) + ")";
        s.el.style.transform =
          "translate(" + s.x.toFixed(1) + "px," + s.y.toFixed(1) + "px) translate(-50%,-50%)" +
          " scale(" + scale.toFixed(3) + ")";
      }
    }

    function renderCanvas(ts, dt) {
      if (!ctx || prefersReduced) return;
      ctx.clearRect(0, 0, stageW, stageW);

      const cx = stageW / 2;
      const cy = stageW / 2;

      // 1. Constellation filaments between nearby chips
      ctx.lineWidth = 1;
      for (let i = 0; i < state.length; i++) {
        const a = state[i];
        for (let j = i + 1; j < state.length; j++) {
          const b = state[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 115 * 115) {
            const alpha = (1 - Math.sqrt(d2) / 115) * 0.26;
            ctx.strokeStyle = "rgba(139,92,246," + alpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 2. Center-to-chip laser energy filaments + photon packets
      for (const s of state) {
        const isHot = s.dragging || s.hovered;
        const alpha = isHot ? 0.75 : 0.16;
        ctx.strokeStyle = isHot ? "rgba(34,211,238," + alpha + ")" : "rgba(139,92,246," + alpha + ")";
        ctx.lineWidth = isHot ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        // Flowing energy photon
        const progress = ((ts / 1500) + s.phase) % 1;
        const px = cx + (s.x - cx) * progress;
        const py = cy + (s.y - cy) * progress;
        ctx.fillStyle = isHot ? "rgba(34,211,238,0.95)" : "rgba(34,211,238,0.55)";
        ctx.beginPath();
        ctx.arc(px, py, isHot ? 2.4 : 1.6, 0, TAU);
        ctx.fill();
      }

      // 3. Render sparks from avatar energy burst
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vx *= 0.94;
        sp.vy *= 0.94;
        sp.life -= dt * 1.35;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = "rgba(" + sp.color + "," + Math.max(0, sp.life).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, TAU);
        ctx.fill();
      }
    }

    function triggerEnergyPulse() {
      // 1. CSS shockwave ring
      if (shockwaveEl) {
        shockwaveEl.classList.remove("pulse");
        void shockwaveEl.offsetWidth; // reflow
        shockwaveEl.classList.add("pulse");
      }

      // 2. Chip neon glow pulse
      chips.forEach((c) => {
        c.classList.add("pulse-glow");
        setTimeout(() => c.classList.remove("pulse-glow"), 900);
      });

      // 3. Temporary speed surge
      speedBoost = 2.4;

      // 4. Emit radiant canvas sparks
      const cx = stageW / 2;
      const cy = stageW / 2;
      const SPARK_COLORS = ["34,211,238", "139,92,246", "236,72,153", "16,185,129"];
      for (let i = 0; i < 28; i++) {
        const ang = Math.random() * TAU;
        const spd = 60 + Math.random() * 180;
        sparks.push({
          x: cx + Math.cos(ang) * 20,
          y: cy + Math.sin(ang) * 20,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 2.0 + Math.random() * 1.8,
          color: SPARK_COLORS[(Math.random() * SPARK_COLORS.length) | 0],
          life: 0.9 + Math.random() * 0.3,
        });
      }
    }

    if (avatarTilt) avatarTilt.addEventListener("click", triggerEnergyPulse);

    function frame(ts) {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      // Smoothly decay speed boost
      if (speedBoost > 1.0) {
        speedBoost += (1.0 - speedBoost) * Math.min(dt * 2.5, 0.1);
      }

      if (stageVisible || state.some((s) => s.dragging) || sparks.length > 0) {
        if (!prefersReduced) {
          for (const s of state) {
            if (!s.dragging) s.a += (TAU / s.period) * s.dir * dt * speedBoost;
          }
        }
        render();
        renderCanvas(ts, dt);
      }
      requestAnimationFrame(frame);
    }

    measure();
    window.addEventListener("resize", measure);
    requestAnimationFrame(frame);

    // Pause work when the stage scrolls out of view
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        stageVisible = entries[0].isIntersecting;
      }, { threshold: 0.01 }).observe(stage);
    }

    // --- drag & hover interaction ---
    chips.forEach((el) => {
      const s = state.find((st) => st.el === el);
      if (!s) return;

      el.addEventListener("mouseenter", () => { s.hovered = true; });
      el.addEventListener("mouseleave", () => { s.hovered = false; });

      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        s.dragging = true;
        el.classList.add("dragging");
        try { el.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      });

      el.addEventListener("pointermove", (e) => {
        if (!s.dragging) return;
        const rect = stage.getBoundingClientRect();
        const dx = e.clientX - rect.left - rect.width / 2;
        const dy = e.clientY - rect.top - rect.height / 2;
        s.a = Math.atan2(dy / ELL, dx);
        s.rFrac = clampR(Math.hypot(dx / maxR, dy / (maxR * ELL)));
      });

      function release() {
        if (!s.dragging) return;
        s.dragging = false;
        el.classList.remove("dragging");
      }
      el.addEventListener("pointerup", release);
      el.addEventListener("pointercancel", release);

      // double-click / double-tap resets the chip to its home orbit with satisfying flash
      el.addEventListener("dblclick", () => {
        s.rFrac = s.initR;
        el.classList.add("pulse-glow");
        setTimeout(() => el.classList.remove("pulse-glow"), 500);
      });
    });
  })();

  /* =====================================================
     10. CUSTOM CURSOR — dot + trailing ring
     ===================================================== */
  (function initCursor() {
    if (prefersReduced || !finePointer) return;
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    if (!dot || !ring) return;

    document.body.classList.add("cursor-on");

    let x = window.innerWidth / 2, y = window.innerHeight / 2;
    let rx = x, ry = y;
    let shown = false, loopStarted = false;

    document.addEventListener("mousemove", (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = "translate(" + x + "px," + y + "px)";
      if (!shown) {
        shown = true;
        rx = x; ry = y;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      if (!loopStarted) {
        loopStarted = true;
        requestAnimationFrame(loop);
      }
    }, { passive: true });

    function loop() {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.transform = "translate(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px)";
      requestAnimationFrame(loop);
    }

    const HOVER_SEL = "a, button, .tilt, .orb-chip, input, textarea, [data-cursor]";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(HOVER_SEL)) ring.classList.add("is-hover");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(HOVER_SEL)) ring.classList.remove("is-hover");
    });
    document.addEventListener("mousedown", () => ring.classList.add("is-down"));
    document.addEventListener("mouseup", () => ring.classList.remove("is-down"));
    document.addEventListener("mouseleave", () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    });
    document.addEventListener("mouseenter", () => {
      if (shown) {
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    });
  })();

  /* =====================================================
     11. CYBER TEXT SCRAMBLE / DECODE EFFECT
     Plays a high-tech terminal decoding effect on section tags
     ===================================================== */
  (function initCyberScramble() {
    if (prefersReduced || !("IntersectionObserver" in window)) return;
    const tags = document.querySelectorAll(".sec-tag");
    const CHARS = "01/<>_{}*#$!%&~+-";

    function scramble(el) {
      const original = el.textContent;
      let frame = 0;
      const totalFrames = 14;

      const timer = setInterval(() => {
        el.textContent = original
          .split("")
          .map((ch, idx) => {
            if (ch === " " || ch === "/" || idx < Math.floor((frame / totalFrames) * original.length)) {
              return original[idx];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");

        frame++;
        if (frame >= totalFrames) {
          clearInterval(timer);
          el.textContent = original;
        }
      }, 35);
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          scramble(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    tags.forEach((t) => io.observe(t));
  })();

  /* =====================================================
     12. MAGNETIC BUTTON ATTRACTION
     ===================================================== */
  (function initMagneticButtons() {
    if (prefersReduced || !finePointer) return;
    const targets = document.querySelectorAll(".btn-primary, .btn-ghost, .nav-cta");

    targets.forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = "translate(" + (dx * 0.22).toFixed(1) + "px," + (dy * 0.22).toFixed(1) + "px)";
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  })();

  /* =====================================================
     13. COPY EMAIL + TOAST
     ===================================================== */
  (function initCopy() {
    const btn = document.getElementById("copyEmail");
    const toast = document.getElementById("toast");
    const EMAIL = "omkarsolat2007@gmail.com";
    let toastTimer = null;

    function showToast(msg) {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
    }

    function fallbackCopy() {
      const t = document.createElement("textarea");
      t.value = EMAIL;
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      t.remove();
      showToast(ok ? "✓ email copied — talk soon!" : EMAIL);
    }

    function copy() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(
          () => showToast("✓ email copied — talk soon!"),
          () => fallbackCopy()
        );
      } else {
        fallbackCopy();
      }
    }

    if (btn) btn.addEventListener("click", copy);
  })();

  /* =====================================================
     14. FOOTER YEAR
     ===================================================== */
  (function initYear() {
    const y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  })();
  /* =====================================================
     13. SHARED HELPERS FOR v3 FEATURES
     ===================================================== */
  function toast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2400);
  }

  const confetti = (function () {
    let canvas = null;
    function burst(x, y, count) {
      if (prefersReduced) return;
      count = count || 90;
      canvas = canvas || document.createElement("canvas");
      canvas.style.cssText = "position:fixed;inset:0;z-index:250;pointer-events:none;width:100vw;height:100vh";
      document.body.appendChild(canvas);
      canvas.width = Math.floor(innerWidth * (window.devicePixelRatio || 1));
      canvas.height = Math.floor(innerHeight * (window.devicePixelRatio || 1));
      const ctx = canvas.getContext("2d");
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.scale(dpr, dpr);
      const colors = ["#22d3ee", "#8b5cf6", "#ec4899", "#34d399", "#fbbf24", "#ffffff"];
      const t0 = performance.now();
      const ps = Array.from({ length: count }, () => ({
        x: x, y: y,
        vx: (Math.random() - 0.5) * 9,
        vy: -Math.random() * 10 - 4,
        s: Math.random() * 6 + 3,
        c: colors[(Math.random() * colors.length) | 0],
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
      }));
      function frame(now) {
        const dt = now - t0;
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        let alive = 0;
        for (const p of ps) {
          p.vy += 0.28; p.x += p.vx; p.y += p.vy; p.r += p.vr;
          const life = Math.max(0, 1 - dt / 1600);
          if (life > 0 && p.y < innerHeight + 40) alive++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.r);
          ctx.globalAlpha = life;
          ctx.fillStyle = p.c;
          ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
          ctx.restore();
        }
        if (alive > 0 && dt < 1800) requestAnimationFrame(frame);
        else canvas.remove();
      }
      requestAnimationFrame(frame);
    }
    return burst;
  })();

  /* =====================================================
     14. LIGHT / DARK THEME TOGGLE
     ===================================================== */
  (function initTheme() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    try {
      if (localStorage.getItem("os-theme") === "light") {
        document.body.setAttribute("data-theme", "light");
      }
    } catch (e) { /* sandboxed preview / private mode */ }

    function applyTheme(toLight) {
      if (toLight) document.body.setAttribute("data-theme", "light");
      else document.body.removeAttribute("data-theme");
      try { localStorage.setItem("os-theme", toLight ? "light" : "dark"); } catch (e) { /* private mode */ }
    }

    // Build a ripple + flash + circular reveal (used both inside ViewTransition
    // and as the veil fallback for browsers without VT / sandboxed iframes)
    function buildWipe(x, y, toLight) {
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      // Core color of the new theme at the click point
      const newBgA = toLight ? "#eef1f8" : "#05070f";
      const newBgB = toLight ? "#d8e0f0" : "#0a0e1f";
      const accent = toLight ? "#0891b2" : "#22d3ee";
      const container = document.createElement("div");
      container.className = "theme-wipe";
      container.innerHTML = `
        <div class="tw-ring tw-ring-1"></div>
        <div class="tw-ring tw-ring-2"></div>
        <div class="tw-flash"></div>
        <div class="tw-veil"></div>
      `;
      const [r1, r2, flash, veil] = container.children;
      [r1, r2].forEach(el => { el.style.setProperty("--cx", x + "px"); el.style.setProperty("--cy", y + "px"); });
      flash.style.left = x + "px"; flash.style.top = y + "px";
      // veil = expanding new-theme radial
      veil.style.background = `radial-gradient(circle at ${x}px ${y}px, ${newBgA} 0%, ${newBgA} 35%, ${newBgB} 100%)`;
      const maxR = r + 40;
      const keyframes = (k) => ({
        r1: [
          { clipPath: "circle(0px at var(--cx) var(--cy))", opacity: .9 },
          { clipPath: `circle(${maxR * .55}px at var(--cx) var(--cy))`, opacity: 0 }
        ],
        r2: [
          { clipPath: "circle(0px at var(--cx) var(--cy))", opacity: .7 },
          { clipPath: `circle(${maxR}px at var(--cx) var(--cy))`, opacity: 0 }
        ],
        flash: [
          { transform: "translate(-50%, -50%) scale(0)", opacity: .9 },
          { transform: "translate(-50%, -50%) scale(1)", opacity: 0 }
        ],
        veil: [
          { clipPath: "circle(0px at " + x + "px " + y + "px)", opacity: 1 },
          { clipPath: `circle(${maxR}px at ${x}px ${y}px)`, opacity: 1, offset: .72 },
          { clipPath: `circle(${maxR}px at ${x}px ${y}px)`, opacity: 0 }
        ],
      }[k]);
      const opts = (dur, delay = 0) => ({ duration: dur, delay, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "forwards" });
      const animations = [
        r1.animate(keyframes("r1"), opts(680)),
        r2.animate(keyframes("r2"), opts(820, 60)),
        flash.animate(keyframes("flash"), opts(520)),
        veil.animate(keyframes("veil"), opts(980)),
      ];
      return { container, animations, totalDuration: 1000 };
    }

    function runWipe(x, y, toLight) {
      const { container, animations, totalDuration } = buildWipe(x, y, toLight);
      document.documentElement.classList.add("theming", "theme-transitioning");
      document.body.appendChild(container);
      // swap theme roughly when the wipe edge reaches the viewport corners
      const swapAt = 460;
      setTimeout(() => applyTheme(toLight), swapAt);
      // remove after everything settles
      Promise.all(animations.map(a => a.finished)).then(() => {
        container.animate({ opacity: [1, 0] }, { duration: 180, easing: "ease" }).finished.finally(() => {
          container.remove();
          document.documentElement.classList.remove("theming", "theme-transitioning");
        });
      });
    }

    function switchTheme(e) {
      const toLight = document.body.getAttribute("data-theme") !== "light";
      const x = (e && e.clientX) || innerWidth - 64;
      const y = (e && e.clientY) || 40;
      toast(toLight ? "\u2600\uFE0F light mode on" : "\uD83C\uDF19 dark mode on");
      // spin the toggle icon for feedback
      if (btn) { btn.classList.add("switching"); setTimeout(() => btn.classList.remove("switching"), 700); }

      if (prefersReduced) { applyTheme(toLight); return; }

      // Prefer the View Transitions API for a proper crossfade + clip reveal.
      // The click-point ripple runs as a real DOM overlay so it stays visible
      // regardless of VT layer handling.
      let usedVT = false;
      let wipe = null;
      try {
        if (document.startViewTransition) {
          // Build the ripple/flash overlay first — it sits above the VT layers
          // and gives the click-point haptic feel.
          wipe = buildWipe(x, y, toLight);
          document.body.appendChild(wipe.container);

          usedVT = true;
          document.documentElement.classList.add("theming", "theme-transitioning");
          const vt = document.startViewTransition(() => { applyTheme(toLight); });
          vt.ready.then(() => {
            const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
            // Animate old root: fade + slight zoom out
            document.documentElement.animate(
              { opacity: [1, 0], transform: ["scale(1)", "scale(.985)"], filter: ["none", "blur(2px)"] },
              { duration: 520, easing: "cubic-bezier(.4, 0, .2, 1)", pseudoElement: "::view-transition-old(root)", fill: "forwards" }
            );
            // Animate new root: circular reveal at click point
            document.documentElement.animate(
              { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + (r + 40) + "px at " + x + "px " + y + "px)"] },
              { duration: 720, easing: "cubic-bezier(.22, 1, .36, 1)", pseudoElement: "::view-transition-new(root)", fill: "forwards" }
            );
          }).catch(() => {});
          vt.finished.finally(() => {
            document.documentElement.classList.remove("theming", "theme-transitioning");
            // fade out the wipe overlay after VT is done
            if (wipe) {
              wipe.container.animate({ opacity: [1, 0] }, { duration: 220, easing: "ease" }).finished.finally(() => wipe.container.remove());
            }
          });
        }
      } catch (err) {
        usedVT = false;
        document.documentElement.classList.remove("theming", "theme-transitioning");
        if (wipe) try { wipe.container.remove(); } catch (_) {}
      }
      if (!usedVT) runWipe(x, y, toLight);
    }

    btn.addEventListener("click", switchTheme);
  })();
  /* =====================================================
     15. IST CLOCK (footer)
     ===================================================== */
  (function initClock() {
    const el = document.getElementById("istClock");
    if (!el) return;
    function tick() {
      try {
        el.textContent = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour12: false }) + " IST";
      } catch (e) {
        el.textContent = new Date().toLocaleTimeString() + " local";
      }
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* =====================================================
     16. KONAMI CODE EASTER EGG
     ===================================================== */
  (function initKonami() {
    const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    let idx = 0;
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      idx = key === seq[idx] ? idx + 1 : (key === seq[0] ? 1 : 0);
      if (idx === seq.length) {
        idx = 0;
        document.body.classList.add("party");
        toast("🎉 Konami unlocked — hue party for 8 seconds!");
        confetti(innerWidth / 2, innerHeight / 2, 130);
        setTimeout(() => document.body.classList.remove("party"), 8000);
      }
    });
  })();

  /* =====================================================
     17. CONFETTI ON EMAIL COPY
     ===================================================== */
  (function initCopyConfetti() {
    const btn = document.getElementById("copyEmail");
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      setTimeout(() => confetti(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 70), 120);
    });
  })();

  /* =====================================================
     18. CASE-STUDY MODALS
     ===================================================== */
  const CS = {
    trishul: {
      cat: "ROBOTICS · 36-HR NATIONAL HACKATHON",
      title: "Trishul UGV — Autonomous Navigation",
      tag: "From blank repo to a driving 4WD rover in 36 hours.",
      badges: ["ROS 2 Jazzy", "Gazebo Harmonic", "Nav2", "SLAM", "YOLO", "OpenCV"],
      problem: "Universities need hands-on autonomous-vehicle experience, but real hardware is expensive and risky. The team needed a simulation-first UGV that could genuinely navigate outdoor terrain — built under hackathon time pressure.",
      solution: [
        "Localized & mapped outdoor environments with SLAM + Nav2 lifecycle management (ROS 2 Jazzy + Gazebo Harmonic).",
        "YOLO-based perception with 3D ground-plane obstacle rejection to avoid false stops.",
        "Live Mission Control web dashboard for real-time mission monitoring.",
        "Omkar owned the localization & mapping module — OpenCV vision processing + sensor-fusion concepts.",
      ],
      impact: [["36 hr", "hackathon sprint"], ["46+", "commits"], ["4WD", "rover, simulated"], ["🏆", "national finalist"]],
      links: [{ l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/trishul-ugv-integrated" }],
    },
    vaani: {
      cat: "VOICE AI · EDTECH",
      title: "Vaani — Voice Learning Assistant",
      tag: "A teacher that speaks Hindi, Gujarati & English — offline.",
      badges: ["Next.js", "TypeScript", "Web Speech", "PWA"],
      problem: "Millions of students on cheap Android phones and weak networks can't access quality digital learning — especially in their own language.",
      solution: [
        "Voice-first UX: lessons taught aloud, navigated by speech (typed or heard).",
        "Offline-first PWA with service-worker caching; lesson bundles load only on lesson pages.",
        "Rigorous quality gates: 2,455 unit tests, 45 acceptance checks, zero axe violations across 138 scans.",
        "Performance budgets in CI: JavaScript ≤ 260 KB gzipped per page + low-end phone emulation checks.",
      ],
      impact: [["2,455", "unit tests"], ["0", "a11y violations"], ["3", "languages"], ["6.1s", "usable on slow 3G"]],
      links: [
        { l: "Live demo ↗", u: "https://vaani-voice-learning-assistant.vercel.app" },
        { l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/vaani-voice-learning-assistant" },
      ],
    },
    margdarshak: {
      cat: "AI PLATFORM · EDTECH",
      title: "MargDarshak-AI",
      tag: "A career GPS for engineering students.",
      badges: ["Next.js", "TypeScript", "Knowledge Graph"],
      problem: "Engineering students pick careers almost blindly — there's no personalized mapping between the skills they have and where they should go next.",
      solution: [
        "Personalized career recommendations driven by a knowledge graph.",
        "Skill-gap analysis + adaptive assessments that adjust to each student.",
        "Learning roadmaps and career-readiness tracking in one platform.",
      ],
      impact: [["🧭", "knowledge-graph engine"], ["🎯", "adaptive assessments"], ["🌐", "live on Vercel"]],
      links: [
        { l: "Live demo ↗", u: "https://marg-darshak-ai.vercel.app" },
        { l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/MargDarshak-AI" },
      ],
    },
    brandguard: {
      cat: "AI · BRAND GOVERNANCE",
      title: "BrandGuard",
      tag: "AI-powered counterfeit detection for brand protection.",
      badges: ["Flask", "Deep Learning", "Docker"],
      problem: "Counterfeit goods erode brand trust, and manual content review simply doesn't scale.",
      solution: [
        "Deep-learning pipeline verifying brand authenticity from marketing content.",
        "Brand-governance workflow: evidence review and versioned approvals.",
        "ML backend + responsive web UI, Docker-ready with a Procfile.",
      ],
      impact: [["🛡️", "authenticity pipeline"], ["🗂️", "versioned approvals"], ["🐳", "Docker-ready"]],
      links: [{ l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/BrandGuard" }],
    },
    signlang: {
      cat: "COMPUTER VISION · ACCESSIBILITY",
      title: "Sign Language Recognition",
      tag: "Real-time sign-language → text, bridging communication gaps.",
      badges: ["TensorFlow", "OpenCV", "MediaPipe"],
      problem: "Deaf and hard-of-hearing people face daily communication barriers that software could reduce — but most tools aren't real-time or robust enough to matter.",
      solution: [
        "CNN image classifier trained on sign-language gestures.",
        "MediaPipe hand detection feeding a confidence-aware inference loop.",
        "Webcam, video and single-image modes; majority-vote smoothing over frames.",
        "Quality engineering: stratified splits, early stopping, 60-test CI suite across Python 3.10–3.12.",
      ],
      impact: [["⚡", "real-time inference"], ["✅", "60 CI tests"], ["🤟", "3 input modes"]],
      links: [{ l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/Sign-Language-Recognition-System" }],
    },
    movie: {
      cat: "RECOMMENDER SYSTEMS · MLOPS",
      title: "Movie Recommendation Engine",
      tag: "Six algorithms. One leakage-safe protocol. Real numbers.",
      badges: ["Python", "scikit-learn", "SVD", "CI/CD"],
      problem: "Most student recommenders cherry-pick results with leaky evaluation. The real question: which approach actually wins when measured honestly?",
      solution: [
        "Compared 6 approaches: SVD, TF-IDF content-based, popularity baselines and weighted hybrids.",
        "Unified leakage-safe protocol on MovieLens-format data.",
        "Ranking metrics: Precision@K, Recall@K, NDCG@K — plus RMSE/MAE for ratings.",
        "Full CI: pytest + Ruff + GitHub Actions; a synthetic dataset ships in-repo so it runs anywhere.",
      ],
      impact: [["6", "algorithms compared"], ["K", "NDCG@K evaluated"], ["🚫", "zero leakage"], ["🔁", "CI/CD pipeline"]],
      links: [{ l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/Movie-Recommendation-System" }],
    },
    objdet: {
      cat: "COMPUTER VISION · REAL-TIME",
      title: "Object Detection & Tracking",
      tag: "YOLOv5su + ByteTrack with a live analytics dashboard.",
      badges: ["YOLOv5", "ByteTrack", "Flask", "OpenCV"],
      problem: "Detecting objects frame-by-frame is easy; keeping identities stable across frames — the part real monitoring needs — is the hard part.",
      solution: [
        "Real-time YOLOv5su detection with ByteTrack multi-object tracking IDs.",
        "Live Flask web dashboard streaming bounding boxes, IDs and analytics.",
        "CodeAlpha internship flagship task — delivered production-style, end to end.",
      ],
      impact: [["🎯", "detection + tracking"], ["📊", "live dashboard"], ["🎥", "real-time streams"]],
      links: [{ l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/CodeAlpha_Object-Detection-and-Tracking" }],
    },
    bloodbridge: {
      cat: "FULL-STACK · HEALTHCARE",
      title: "BloodBridge",
      tag: "Connecting donors to emergencies, fast.",
      badges: ["Flask", "SQLite", "Healthcare"],
      problem: "In emergencies, finding a compatible donor nearby is slow, manual and stressful.",
      solution: [
        "Donor matching by blood group and location.",
        "Blood-bank inventory, appointments and emergency-request flow.",
        "Flask + SQLite prototype — focused and working end-to-end.",
      ],
      impact: [["🩸", "donor matching"], ["⏱️", "emergency requests"], ["🧪", "working prototype"]],
      links: [{ l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/BloodBridge" }],
    },
  };

  let openCaseFn = function () {};

  (function initCaseModals() {
    const overlay = document.getElementById("csModal");
    const content = document.getElementById("csContent");
    const closeBtn = document.getElementById("csClose");
    if (!overlay || !content || !closeBtn) return;

    function openCase(slug) {
      const d = CS[slug];
      if (!d) return;
      let html = '<div class="cs-cat">' + d.cat + "</div>";
      html += '<h3 class="cs-title">' + d.title + "</h3>";
      html += '<p class="cs-tagline">' + d.tag + "</p>";
      html += '<div class="cs-badges">' + d.badges.map((b) => "<span>" + b + "</span>").join("") + "</div>";
      html += '<div class="cs-cols">';
      html += '<div class="cs-sec"><h4>The problem</h4><p>' + d.problem + "</p></div>";
      html += '<div class="cs-sec"><h4>What was built</h4><ul>' + d.solution.map((s) => "<li>" + s + "</li>").join("") + "</ul></div>";
      html += "</div>";
      html += '<div class="cs-impact"><h4>Impact</h4><div class="cs-impact-grid">';
      html += d.impact.map((m) => '<div class="cs-metric"><b>' + m[0] + "</b><small>" + m[1] + "</small></div>").join("");
      html += "</div></div>";
      html += '<div class="cs-links">' + d.links.map((L) => '<a class="btn btn-small btn-primary" target="_blank" rel="noopener" href="' + L.u + '">' + L.l + "</a>").join("") + "</div>";
      content.innerHTML = html;
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      const box = overlay.querySelector(".cs-box");
      box.classList.remove("animate-in", "closing");
      void box.offsetWidth; // reflow so animations restart
      box.classList.add("animate-in");
      requestAnimationFrame(() => overlay.classList.add("show"));
      closeBtn.focus();
    }
    openCaseFn = openCase;

    function closeCase() {
      if (overlay.hidden) return;
      const box = overlay.querySelector(".cs-box");
      overlay.classList.remove("show");
      box.classList.remove("animate-in");
      box.classList.add("closing");
      setTimeout(() => {
        overlay.hidden = true;
        box.classList.remove("closing");
        document.body.style.overflow = "";
      }, 260);
    }
    closeBtn.addEventListener("click", closeCase);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeCase();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !overlay.hidden) closeCase();
    });

    // cards open case studies (links inside still work normally)
    document.querySelectorAll(".proj-card[data-cs]").forEach((card) => {
      const slug = card.getAttribute("data-cs");
      if (!CS[slug]) return;
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", "Open case study: " + CS[slug].title);
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        openCase(slug);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.target.closest("a")) {
          e.preventDefault();
          openCase(slug);
        }
      });
    });
  })();

  /* =====================================================
     19. COMMAND PALETTE (Ctrl/⌘ + K)
     ===================================================== */
  (function initCmdk() {
    const overlay = document.getElementById("cmdk");
    const inputEl = document.getElementById("cmdkInput");
    const list = document.getElementById("cmdkList");
    if (!overlay || !inputEl || !list) return;

    const EMAIL = "omkarsolat2007@gmail.com";
    const items = [];
    const sec = (ico, label, id) =>
      items.push({
        ico: ico, label: label, hint: "section",
        run: () => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
        },
      });
    sec("👤", "Go to About", "about");
    sec("💼", "Go to Experience", "experience");
    sec("🧠", "Go to Skills", "skills");
    sec("🚀", "Go to Projects", "projects");
    sec("🛤️", "Go to Journey", "journey");
    sec("✍️", "Go to Writing", "writing");
    sec("📜", "Go to Certifications", "certifications");
    sec("📬", "Go to Contact", "contact");
    items.push(
      { ico: "🛰️", label: "Case study — Trishul UGV", hint: "project", run: () => openCaseFn("trishul") },
      { ico: "🎙️", label: "Case study — Vaani", hint: "project", run: () => openCaseFn("vaani") },
      { ico: "🧭", label: "Case study — MargDarshak-AI", hint: "project", run: () => openCaseFn("margdarshak") },
      { ico: "🛡️", label: "Case study — BrandGuard", hint: "project", run: () => openCaseFn("brandguard") },
      { ico: "🤖", label: "Ask the AI assistant", hint: "action", run: () => { const f = document.getElementById("chatFab"); if (f) f.click(); } },
      { ico: "📋", label: "Copy email address", hint: "action", run: () => { if (navigator.clipboard) navigator.clipboard.writeText(EMAIL); toast("✓ email copied"); } },
      { ico: "🌗", label: "Toggle light / dark theme", hint: "action", run: () => { const t = document.getElementById("themeToggle"); if (t) t.click(); } },
      { ico: "📄", label: "Open résumé (PDF)", hint: "action", run: () => window.open("assets/Omkar_Solat_Resume.pdf", "_blank") },
      { ico: "🐙", label: "GitHub profile", hint: "link", run: () => window.open("https://github.com/OmkarSolat-17", "_blank") },
      { ico: "💼", label: "LinkedIn", hint: "link", run: () => window.open("https://www.linkedin.com/in/omkar-solat-os17", "_blank") },
      { ico: "🧩", label: "LeetCode", hint: "link", run: () => window.open("https://leetcode.com/u/omkarsolat_17/", "_blank") },
      { ico: "🎙️", label: "Vaani — live demo", hint: "link", run: () => window.open("https://vaani-voice-learning-assistant.vercel.app", "_blank") },
      { ico: "🧭", label: "MargDarshak-AI — live demo", hint: "link", run: () => window.open("https://marg-darshak-ai.vercel.app", "_blank") }
    );

    let filtered = items;
    let active = 0;
    let query = "";

    function fuzzy(q, s) {
      q = q.toLowerCase(); s = s.toLowerCase();
      let i = 0, score = 0;
      for (const ch of q) {
        const idx = s.indexOf(ch, i);
        if (idx === -1) return -1;
        score += idx === i ? 0 : 1;
        i = idx + 1;
      }
      return score;
    }

    function render() {
      list.innerHTML = "";
      filtered = items
        .map((it) => ({ it: it, s: query ? fuzzy(query, it.label) : 0 }))
        .filter((x) => x.s >= 0)
        .sort((a, b) => a.s - b.s)
        .map((x) => x.it);
      if (!filtered.length) {
        list.innerHTML = '<li class="cmdk-empty">no matches — try "trishul", "resume", "theme"…</li>';
        return;
      }
      active = Math.min(active, filtered.length - 1);
      filtered.forEach((it, i) => {
        const li = document.createElement("li");
        li.className = "cmdk-item" + (i === active ? " active" : "");
        li.setAttribute("role", "option");
        li.innerHTML =
          '<span class="cmdk-ico">' + it.ico + "</span><span>" + it.label + '</span><span class="cmdk-hint">' + it.hint + "</span>";
        li.addEventListener("click", () => run(it));
        li.addEventListener("mousemove", () => {
          active = i;
          Array.prototype.forEach.call(list.children, (c, j) => c.classList.toggle("active", j === active));
        });
        list.appendChild(li);
      });
    }

    function run(it) {
      close();
      setTimeout(() => it.run(), 60);
    }
    function open() {
      overlay.hidden = false;
      inputEl.value = ""; query = ""; active = 0;
      render();
      setTimeout(() => inputEl.focus(), 30);
      document.body.style.overflow = "hidden";
    }
    function close() {
      overlay.hidden = true;
      document.body.style.overflow = "";
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        overlay.hidden ? open() : close();
        return;
      }
      if (e.key === "Escape" && !overlay.hidden) close();
    });
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    inputEl.addEventListener("input", () => {
      query = inputEl.value.trim();
      active = 0;
      render();
    });
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        active = Math.min(active + 1, filtered.length - 1);
        render();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        active = Math.max(active - 1, 0);
        render();
      } else if (e.key === "Enter" && filtered[active]) {
        e.preventDefault();
        run(filtered[active]);
      }
    });
  })();

  /* =====================================================
     20. ASK-OMKAR AI (local knowledge base, zero cloud)
     ===================================================== */
  (function initChat() {
    const fab = document.getElementById("chatFab");
    const panel = document.getElementById("chatPanel");
    if (!fab || !panel) return;
    const body = document.getElementById("chatBody");
    const quick = document.getElementById("chatQuick");
    const form = document.getElementById("chatForm");
    const input = document.getElementById("chatText");
    const closeBtn = document.getElementById("chatClose");
    const EMAIL = "omkarsolat2007@gmail.com";

    const KB = [
      { k: ["hi", "hello", "hey", "namaste", "yo"], a: "Hey! 👋 I'm Omkar's AI twin. Ask me about his projects, skills, certifications, experience — or how to reach him." },
      { k: ["trishul", "ugv", "rover", "robot", "autonomous", "navigation"], a: "🛰️ Trishul UGV — built for a 36-hour national hackathon at Chandigarh University. Autonomous outdoor navigation for a 4WD rover: ROS 2 Jazzy + Gazebo Harmonic, SLAM & Nav2, YOLO perception with 3D ground-plane obstacle rejection, plus a live Mission Control dashboard. Omkar worked on the localization & mapping module with OpenCV + sensor fusion.", links: [{ l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/trishul-ugv-integrated" }] },
      { k: ["vaani", "voice", "speech", "hindi", "gujarati"], a: "🎙️ Vaani — a voice-first learning assistant teaching in Hindi, Gujarati & English, built for students on low-end phones. Offline-first PWA with 2,455 unit tests, 45 acceptance checks and zero axe accessibility violations across 138 scans.", links: [{ l: "Live demo ↗", u: "https://vaani-voice-learning-assistant.vercel.app" }, { l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/vaani-voice-learning-assistant" }] },
      { k: ["margdarshak", "career", "roadmap"], a: "🧭 MargDarshak-AI — AI career platform for engineering students: personalized recommendations, skill-gap analysis, adaptive assessments and roadmaps on a knowledge graph.", links: [{ l: "Live demo ↗", u: "https://marg-darshak-ai.vercel.app" }] },
      { k: ["brandguard", "counterfeit", "brand"], a: "🛡️ BrandGuard — AI counterfeit & brand-protection platform: deep-learning verification pipeline, responsive web UI, Docker-ready deployment.", links: [{ l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/BrandGuard" }] },
      { k: ["blood", "donor"], a: "🩸 BloodBridge — donor matching, blood-bank inventory, appointments and emergency requests. Flask + SQLite prototype.", links: [{ l: "GitHub ↗", u: "https://github.com/OmkarSolat-17/BloodBridge" }] },
      { k: ["sign", "gesture", "hand"], a: "🤟 Sign Language Recognition — real-time CNN classifier with MediaPipe hand detection, confidence-aware inference, and a 60-test CI suite across Python 3.10–3.12." },
      { k: ["movie", "recommend", "svd"], a: "🎬 Movie Recommendation Engine — 6 algorithms (SVD, TF-IDF, hybrids) compared under a leakage-safe protocol with RMSE, NDCG@K, Precision@K + full CI/CD." },
      { k: ["object", "tracking", "bytetrack", "yolo"], a: "👁️ Object Detection & Tracking — YOLOv5su + ByteTrack multi-object tracking with a live web analytics dashboard (CodeAlpha flagship build)." },
      { k: ["intern", "internship", "codealpha", "experience", "work"], a: "💼 Omkar completed a 1-month AI/ML internship at CodeAlpha (2026, remote) — shipped 4 AI apps: object detection, FAQ chatbot, AI music generation and a translation tool. Plus 20 merged open-source PRs on GVP-Guard!" },
      { k: ["open source", "opensource", "gvp", "guard", "pull"], a: "🌍 Omkar has 20 merged PRs on GVP-Guard (vehicle detection, ByteTrack, ANPR, UI) — earning 2× Pull Shark, Pair Extraordinaire and Quickdraw on GitHub." },
      { k: ["skill", "tech", "stack", "python", "language"], a: "🧠 Core stack: Python · PyTorch · TensorFlow · OpenCV · ROS 2 · YOLO · Docker · Next.js / TypeScript · scikit-learn · Git / CI. Currently exploring MLOps, LLM fine-tuning and cloud AI." },
      { k: ["certif", "credential", "course"], a: "📜 Certifications: ML Specialization (DeepLearning.AI & Stanford), IBM AI Engineering, Google AI Essentials, MLOps (Google Cloud), Azure AI — all clickable in the Certs section, with more coming." },
      { k: ["contact", "email", "reach", "mail", "connect", "hire", "phone"], a: "📬 Easiest: omkarsolat2007@gmail.com — or LinkedIn. Open to internships, collabs and open source. There's also a contact form at the bottom of this page that lands straight in his inbox!", links: [{ l: "Email ↗", u: "mailto:" + EMAIL }, { l: "LinkedIn ↗", u: "https://www.linkedin.com/in/omkar-solat-os17" }] },
      { k: ["resume", "cv"], a: "📄 Grab the résumé from the navbar (Résumé ↗) or the Contact section — PDF, always the latest version." },
      { k: ["where", "location", "city", "india", "based"], a: "📍 Dadra & Nagar Haveli and Daman & Diu, India — happily working with people worldwide (IST timezone)." },
      { k: ["education", "college", "university", "cgpa", "study", "btech"], a: "🎓 B.Tech CSE (AI & ML) @ P.P. Savani University, Gujarat — CGPA 9.3/10. Class XII: 94.2%." },
      { k: ["hackathon"], a: "🏆 36-hour national-level hackathon (Trishul UGV) + final rounds in 3 hackathons total. 1st place in a college technical quiz too." },
      { k: ["leetcode", "dsa", "cp"], a: "🧩 Daily DSA practice on LeetCode — solutions grouped by topic with complexity notes. Check the Writing section and the LeetCode stats card in About." },
      { k: ["who", "about", "omkar", "yourself"], a: "👋 Omkar Solat — B.Tech CSE (AI/ML) student who builds ML systems beyond notebooks: proper evaluation, tests and deployment. 10+ projects, 20+ merged PRs, national hackathon finalist. Basically: a future AI engineer having fun." },
      { k: ["konami", "secret", "easter"], a: "🤫 Try the classic game code anywhere on this page… ↑ ↑ ↓ ↓ ← → ← → B A" },
      { k: ["bot", "you work", "how do you", "cloud", "api"], a: "⚙️ Fun fact: I run 100% in your browser — a tiny local knowledge base + keyword scoring. No cloud, no API keys, instant answers. Omkar built me in vanilla JS." },
      { k: ["thank", "thanks", "cool", "awesome", "great"], a: "Thanks! 🙌 Anything else — projects, skills, certifications, contact?" },
    ];
    const QUICK = ["Best project?", "What is Trishul UGV?", "Skills?", "Certifications?", "How to contact?"];

    function addMsg(cls, text, links) {
      const d = document.createElement("div");
      d.className = "msg " + cls;
      d.style.setProperty("--d", Math.min(body.children.length * 0.045, 0.26).toFixed(3) + "s");
      d.textContent = text;
      if (links && links.length) {
        links.forEach((L) => {
          const a = document.createElement("a");
          a.className = "msg-link";
          a.href = L.u;
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = L.l;
          d.appendChild(a);
        });
      }
      body.appendChild(d);
      body.scrollTop = body.scrollHeight;
    }

    function botAnswer(q, answer) {
      const typing = document.createElement("div");
      typing.className = "msg bot";
      typing.innerHTML = '<span class="msg-typing"><span></span><span></span><span></span></span>';
      body.appendChild(typing);
      body.scrollTop = body.scrollHeight;
      setTimeout(() => {
        typing.remove();
        if (answer) addMsg("bot", answer.a, answer.links);
        else {
          addMsg("bot", "Hmm, I don't have that one yet! 🤔 Try asking about Trishul, Vaani, skills, certifications, the internship — or how to contact Omkar.");
        }
      }, 650 + Math.random() * 400);
    }

    function bestMatch(q) {
      const t = q.toLowerCase();
      let best = null, bestScore = 0;
      for (const item of KB) {
        let s = 0;
        for (const kw of item.k) if (t.includes(kw)) s += kw.length;
        if (s > bestScore) { bestScore = s; best = item; }
      }
      return bestScore > 0 ? best : null;
    }

    let greeted = false;
    function open() {
      panel.hidden = false;
      requestAnimationFrame(() => panel.classList.add("open"));
      if (!greeted) {
        greeted = true;
        botAnswer("hello", KB[0]);
      }
      setTimeout(() => input.focus(), 250);
    }
    function close() {
      panel.classList.remove("open");
      panel.classList.add("closing");
      setTimeout(() => {
        panel.hidden = true;
        panel.classList.remove("closing");
      }, 240);
    }

    fab.addEventListener("click", () => (panel.hidden ? open() : close()));
    closeBtn.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !panel.hidden) close();
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      addMsg("user", q);
      input.value = "";
      botAnswer(q, bestMatch(q));
    });
    QUICK.forEach((q) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = q;
      b.addEventListener("click", () => {
        addMsg("user", q);
        botAnswer(q, bestMatch(q));
      });
      quick.appendChild(b);
    });
  })();

  /* =====================================================
     20b. LIVE LEETCODE CARD (crisp HTML; hides if API is down)
     ===================================================== */
  (function initLeetCode() {
    const card = document.getElementById("lcCard");
    if (!card) return;
    const USER = "omkarsolat_17";
    const ENDPOINTS = [
      "https://leetcode-api-faisalshohag.vercel.app/" + USER,
      "https://alfa-leetcode-api.onrender.com/" + USER + "/solved",
    ];

    function animateNum(el, target, dur) {
      if (prefersReduced) { el.textContent = String(target); return; }
      const t0 = performance.now();
      function frame(now) {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    function pick(d) {
      // field names differ between the two APIs — map defensively
      const num = (...keys) => {
        for (const k of keys) {
          const v = d && d[k];
          if (typeof v === "number" && !isNaN(v)) return v;
        }
        return null;
      };
      const total = num("totalSolved", "solvedProblem", "solved");
      const all = num("totalQuestions", "totalProblemCount");
      if (total == null) return null;
      return {
        total: total,
        all: all || null,
        easy: num("easySolved", "easy"),
        medium: num("mediumSolved", "medium"),
        hard: num("hardSolved", "hard"),
        rank: num("ranking"),
      };
    }

    function render(d) {
      card.hidden = false;
      if (d.rank) document.getElementById("lcRank").textContent = "#" + d.rank.toLocaleString() + (d.cached ? " · cached" : "");
      else document.getElementById("lcRank").textContent = d.cached ? "cached" : "live";
      animateNum(document.getElementById("lcSolved"), d.total, 1300);
      if (d.easy != null) animateNum(document.getElementById("lcEasy"), d.easy, 1100);
      if (d.medium != null) animateNum(document.getElementById("lcMedium"), d.medium, 1200);
      if (d.hard != null) animateNum(document.getElementById("lcHard"), d.hard, 1200);
      if (d.all) {
        const C = 326.7;
        const pct = Math.max(0.02, Math.min(1, d.total / d.all));
        const ring = document.getElementById("lcRing");
        requestAnimationFrame(() => {
          ring.style.strokeDashoffset = String(C * (1 - pct));
        });
        ring.setAttribute("aria-label", Math.round(pct * 100) + "% of problems solved");
      } else {
        document.getElementById("lcRing").style.strokeDashoffset = "65"; // partial ring, no total available
      }
    }

    (async function load() {
      for (const url of ENDPOINTS) {
        try {
          const res = await fetch(url, { headers: { Accept: "application/json" } });
          if (!res.ok) continue;
          const data = pick(await res.json());
          if (data) { render(data); return; }
        } catch (e) { /* try next endpoint */ }
      }
      // both APIs unreachable (offline preview / no network) — render the last
      // known snapshot so the card always shows real numbers; the live API
      // refreshes them on the deployed site
      render({ total: 35, all: 4138, easy: 31, medium: 4, hard: 0, rank: 3685776, cached: true });
    })();
  })();

  /* =====================================================
     21. CONTACT FORM (Web3Forms key optional → mailto fallback)
     ===================================================== */
  (function initForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const KEY = ""; // ← paste your free Web3Forms access key here for instant delivery

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.querySelector(".cf-hp").value) return;
      const fd = new FormData(form);
      const name = (fd.get("name") || "").trim();
      const email = (fd.get("email") || "").trim();
      const message = (fd.get("message") || "").trim();
      if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast("⚠️ please fill name, a valid email & message");
        return;
      }
      const btn = document.getElementById("cfSubmit");
      const orig = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Sending…";
      try {
        if (KEY) {
          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: KEY,
              name: name,
              email: email,
              message: message,
              from_name: "Portfolio contact",
              subject: "Portfolio message from " + name,
            }),
          });
          const data = await res.json();
          if (!data.success) throw new Error("send failed");
          toast("✅ message sent — Omkar will reply soon!");
        } else {
          const subject = encodeURIComponent("Portfolio message from " + name);
          const body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
          window.location.href = "mailto:omkarsolat2007@gmail.com?subject=" + subject + "&body=" + body;
          toast("📧 opening your email app — hit send!");
        }
        confetti(innerWidth / 2, innerHeight * 0.6, 90);
        form.reset();
      } catch (err) {
        toast("⚠️ couldn't send — email omkarsolat2007@gmail.com directly");
      } finally {
        btn.disabled = false;
        btn.textContent = orig;
      }
    });
  })();
})();
