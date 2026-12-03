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
     07. 3D TILT ON CARDS
     ===================================================== */
  (function initTilt() {
    if (prefersReduced || !finePointer) return;
    document.querySelectorAll(".tilt").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(900px) rotateX(" + (-y * 6).toFixed(2) + "deg) rotateY(" +
          (x * 8).toFixed(2) + "deg) translateY(-4px)";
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
          "perspective(700px) rotateY(" + (nx * 9).toFixed(2) +
          "deg) rotateX(" + (-ny * 9).toFixed(2) + "deg)";
        queued = false;
      });
    });

    hero.addEventListener("mouseleave", () => {
      frame.style.transform = "";
    });
  })();

  /* =====================================================
     09. ORBIT STAGE — draggable skill chips
     Drag a chip to any angle & distance; it keeps orbiting there.
     ===================================================== */
  (function initOrbit() {
    const stage = document.getElementById("orbitStage");
    if (!stage) return;
    const chips = Array.from(stage.querySelectorAll(".orb-chip"));
    if (!chips.length) return;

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
      };
    });

    let stageW = 0, maxR = 0, stageVisible = true;
    let lastTs = performance.now();

    function measure() {
      const rect = stage.getBoundingClientRect();
      stageW = rect.width;
      maxR = stageW / 2 - 28;
      render(performance.now());
    }

    function clampR(r) {
      return Math.max(0.3, Math.min(1.04, r));
    }

    function render() {
      for (const s of state) {
        const r = s.rFrac * maxR;
        const x = stageW / 2 + Math.cos(s.a) * r;
        const y = stageW / 2 + Math.sin(s.a) * r;
        const scale = s.dragging ? DRAG_SCALE : 1;
        s.el.style.transform =
          "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) translate(-50%,-50%)" +
          (scale !== 1 ? " scale(" + scale + ")" : "");
      }
    }

    function frame(ts) {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      if (stageVisible || state.some((s) => s.dragging)) {
        if (!prefersReduced) {
          for (const s of state) {
            if (!s.dragging) s.a += (TAU / s.period) * s.dir * dt;
          }
        }
        render();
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

    // --- drag interaction ---
    chips.forEach((el) => {
      const s = state.find((st) => st.el === el);
      if (!s) return;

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
        s.a = Math.atan2(dy, dx);
        s.rFrac = clampR(Math.hypot(dx, dy) / maxR);
      });

      function release() {
        if (!s.dragging) return;
        s.dragging = false;
        el.classList.remove("dragging");
      }
      el.addEventListener("pointerup", release);
      el.addEventListener("pointercancel", release);

      // double-click / double-tap resets the chip to its home orbit
      el.addEventListener("dblclick", () => {
        s.rFrac = s.initR;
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
     11. COPY EMAIL + TOAST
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
     12. FOOTER YEAR
     ===================================================== */
  (function initYear() {
    const y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  })();
})();
