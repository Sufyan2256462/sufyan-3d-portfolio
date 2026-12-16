/* Muhammad Sufyan — 3D Motion Portfolio
   Data lives in projects.json (edit that to add daily projects).
   FALLBACK_DATA below mirrors it so the site also works opened as a
   local file (file://), where fetch() of JSON is blocked. Keep both in sync,
   or just rely on projects.json once deployed on Vercel. */
(function () {
  "use strict";

  var FALLBACK_DATA = {
    skills: ["React", "Node.js", "Express.js", "MongoDB", "Flutter", "Dart", "Firebase", "OpenAI API", "TypeScript", "JavaScript", "Three.js", "GSAP", "REST APIs", "Git & GitHub"],
    projects: [
      { title: "Apecify Social Media Mini", description: "Animated landing page plus a mini social network — posts, profiles and interactions built with Express.js, MongoDB and vanilla JavaScript.", category: "Web", tech: ["Express.js", "MongoDB", "JavaScript"], github: "https://github.com/Sufyan2256462/Apecify_Social_Media_Mini", live: null, accent: "#7c5cff" },
      { title: "Apecify School Management System", description: "Full-stack school management system built with React and Node.js — managing students, classes and school operations in one dashboard.", category: "Web", tech: ["React", "Node.js", "Full-Stack"], github: "https://github.com/Sufyan2256462/Apecify_Full_Stack_MS", live: null, accent: "#00d4ff" },
      { title: "Mood-Bot", description: "AI chatbot that detects your mood from text and replies with GPT-powered responses matched to how you feel.", category: "AI", tech: ["OpenAI API", "GPT", "Chatbot"], github: "https://github.com/Sufyan2256462/Mood-Bot", live: null, accent: "#ff5ca8" },
      { title: "3D Creator Studio", description: "A creative studio experience for building and exploring 3D content in the browser, written in TypeScript.", category: "3D", tech: ["TypeScript", "3D", "WebGL"], github: "https://github.com/Sufyan2256462/3d_createrstudio", live: null, accent: "#ffb35c" },
      { title: "Medical Billing Smart Scanner", description: "Smart scanner for medical billing documents — turning paper bills into structured digital data, built with TypeScript.", category: "AI", tech: ["TypeScript", "Scanner", "Healthcare"], github: "https://github.com/Sufyan2256462/Medical_billing_Smart_Scanner", live: null, accent: "#3dffb0" },
      { title: "Quiz Generator using AI", description: "Flutter app that generates quizzes automatically with AI — pick a topic and get questions instantly, built with Dart.", category: "Mobile", tech: ["Flutter", "Dart", "AI"], github: "https://github.com/Sufyan2256462/Quiz_Genrator_using_ai", live: null, accent: "#5c8dff" }
    ],
    dailyQueue: [
      { title: "AI Resume Analyzer", description: "Upload a resume, get a score, missing keywords and improvement tips powered by AI.", status: "In progress", tech: ["AI", "Web"] },
      { title: "AI Interview Simulator", description: "Practice interviews with AI-generated questions, a timer and instant feedback on your answers.", status: "Coming soon", tech: ["AI", "Web"] },
      { title: "3D Motion Portfolio", description: "This very site — Three.js hero, GSAP motion and a project grid that grows every day.", status: "You're looking at it", tech: ["Three.js", "GSAP"] }
    ]
  };

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- render: marquee / projects / daily ---------- */
  function renderMarquee(skills) {
    var track = document.getElementById("marquee-track");
    if (!track || !skills.length) return;
    var half = skills.map(function (s) {
      return '<span class="marquee-item">' + esc(s) + ' <b aria-hidden="true">✦</b></span>';
    }).join("");
    track.innerHTML = half + half; /* duplicated for seamless loop */
  }

  function renderProjects(projects) {
    var grid = document.getElementById("project-grid");
    if (!grid) return;
    grid.innerHTML = projects.map(function (p, i) {
      var live = p.live
        ? '<a class="card-link live" href="' + esc(p.live) + '" target="_blank" rel="noopener noreferrer">Live Demo <span aria-hidden="true">↗</span></a>'
        : '<span class="card-soon">Live demo soon</span>';
      return '<article class="project-card" data-category="' + esc(p.category) + '" style="--accent:' + esc(p.accent || "#7c5cff") + '">' +
        '<div class="card-top"><span class="card-category">' + esc(p.category) + '</span>' +
        '<span class="card-index" aria-hidden="true">' + String(i + 1).padStart(2, "0") + "</span></div>" +
        "<h3>" + esc(p.title) + "</h3><p>" + esc(p.description) + "</p>" +
        '<ul class="tech-list">' + (p.tech || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        '<div class="card-links"><a class="card-link" href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer">View Code <span aria-hidden="true">→</span></a>' + live + "</div></article>";
    }).join("");
    attachTilt();
    animateCards();
  }

  function renderDaily(queue) {
    var grid = document.getElementById("daily-grid");
    if (!grid) return;
    grid.innerHTML = queue.map(function (d) {
      return '<article class="daily-card reveal"><span class="daily-status">' + esc(d.status) + "</span>" +
        "<h3>" + esc(d.title) + "</h3><p>" + esc(d.description) + "</p>" +
        '<ul class="tech-list">' + (d.tech || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></article>";
    }).join("");
  }

  /* ---------- filters ---------- */
  function initFilters() {
    var buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var f = btn.getAttribute("data-filter");
        document.querySelectorAll(".project-card").forEach(function (card) {
          var show = f === "all" || card.getAttribute("data-category") === f;
          card.classList.toggle("is-hidden", !show);
          if (show && window.gsap && !reducedMotion) {
            window.gsap.fromTo(card, { opacity: 0, y: 24, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out", clearProps: "transform" });
          }
        });
      });
    });
  }

  /* ---------- card tilt ---------- */
  function attachTilt() {
    if (!finePointer || reducedMotion) return;
    document.querySelectorAll(".project-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "rotateY(" + (x * 9) + "deg) rotateX(" + (-y * 9) + "deg) translateY(-5px)";
      });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
  }

  /* ---------- GSAP motion (graceful if CDN fails) ---------- */
  function animateCards() {
    if (!window.gsap || reducedMotion) return;
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray(".project-card").forEach(function (card, i) {
      window.gsap.fromTo(card, { opacity: 0, y: 46 }, {
        opacity: 1, y: 0, duration: 0.75, delay: (i % 3) * 0.09, ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: window.ScrollTrigger ? { trigger: card, start: "top 90%" } : undefined
      });
    });
  }

  function initMotion() {
    /* kinetic hero title: split into chars */
    document.querySelectorAll("[data-kinetic]").forEach(function (el) {
      var text = el.textContent;
      el.setAttribute("aria-label", text);
      el.innerHTML = text.split("").map(function (ch) {
        return '<span class="char" aria-hidden="true">' + (ch === " " ? "&nbsp;" : esc(ch)) + "</span>";
      }).join("");
    });

    if (!window.gsap || reducedMotion) return; /* content stays visible */
    document.documentElement.classList.add("js-motion");
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);

    window.gsap.fromTo(".hero-title .char",
      { yPercent: 115, rotate: 5 },
      { yPercent: 0, rotate: 0, duration: 1, stagger: 0.035, ease: "power4.out", delay: 0.1 });

    /* hero reveals play immediately; the rest reveal on scroll */
    window.gsap.fromTo(".hero .reveal",
      { opacity: 0, y: 34 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, delay: 0.45, ease: "power3.out" });
    window.gsap.utils.toArray("main .reveal").filter(function (el) {
      return !el.closest(".hero");
    }).forEach(function (el) {
      window.gsap.fromTo(el, { opacity: 0, y: 34 }, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: window.ScrollTrigger ? { trigger: el, start: "top 92%" } : undefined
      });
    });

    /* animated counters */
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10) || 0;
      var obj = { v: 0 };
      window.gsap.to(obj, {
        v: target, duration: 1.6, delay: 0.7, ease: "power2.out",
        onUpdate: function () { el.textContent = Math.round(obj.v); }
      });
    });
  }

  function initCountersFallback() {
    if (window.gsap && !reducedMotion) return;
    document.querySelectorAll("[data-count]").forEach(function (el) {
      el.textContent = el.getAttribute("data-count");
    });
  }

  /* ---------- Three.js hero background ---------- */
  function initThree() {
    var canvas = document.getElementById("bg3d");
    if (!canvas || !window.THREE || reducedMotion) return; /* aurora CSS fallback remains */
    try {
      var THREE = window.THREE;
      var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
      camera.position.z = 14;

      /* particle field */
      var count = window.innerWidth < 680 ? 700 : 1600;
      var positions = new Float32Array(count * 3);
      var colors = new Float32Array(count * 3);
      var palette = [new THREE.Color("#7c5cff"), new THREE.Color("#00d4ff"), new THREE.Color("#ff5ca8")];
      for (var i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 34;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
        var c = palette[i % palette.length];
        colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
      }
      var pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      var particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
        size: 0.07, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false
      }));
      scene.add(particles);

      /* wireframe geometry sculptures */
      var knot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(2.6, 0.75, 140, 18),
        new THREE.MeshBasicMaterial({ color: 0x7c5cff, wireframe: true, transparent: true, opacity: 0.16 })
      );
      knot.position.set(6.4, 1.6, -3);
      scene.add(knot);

      var ico = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.7, 1),
        new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.2 })
      );
      ico.position.set(-7, -2.6, -2);
      scene.add(ico);

      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(3.4, 0.035, 10, 120),
        new THREE.MeshBasicMaterial({ color: 0xff5ca8, transparent: true, opacity: 0.35 })
      );
      ring.position.set(6.4, 1.6, -3);
      ring.rotation.x = Math.PI / 2.6;
      scene.add(ring);

      var mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
      window.addEventListener("pointermove", function (e) {
        targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });

      function resize() {
        var w = window.innerWidth, h = window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        var mobile = w < 680;
        knot.position.x = mobile ? 3.4 : 6.4;
        ico.position.x = mobile ? -3.6 : -7;
        ring.position.x = knot.position.x;
      }
      resize();
      window.addEventListener("resize", resize);

      var clock = new THREE.Clock();
      var running = true;
      document.addEventListener("visibilitychange", function () { running = !document.hidden; });

      (function animate() {
        requestAnimationFrame(animate);
        if (!running) return;
        var t = clock.getElapsedTime();
        mouseX += (targetX - mouseX) * 0.045;
        mouseY += (targetY - mouseY) * 0.045;
        particles.rotation.y = t * 0.02 + mouseX * 0.12;
        particles.rotation.x = mouseY * 0.06;
        knot.rotation.x = t * 0.16; knot.rotation.y = t * 0.22;
        knot.position.y = 1.6 + Math.sin(t * 0.7) * 0.35;
        ring.position.y = knot.position.y;
        ring.rotation.z = t * 0.25;
        ico.rotation.x = t * 0.2; ico.rotation.y = t * 0.28;
        ico.position.y = -2.6 + Math.cos(t * 0.6) * 0.3;
        camera.position.x = mouseX * 1.1;
        camera.position.y = -mouseY * 0.7 + Math.min(window.scrollY * 0.0016, 1.6);
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      })();
    } catch (err) {
      /* WebGL unavailable — CSS aurora background still looks great */
      canvas.style.display = "none";
    }
  }

  /* ---------- misc UI ---------- */
  function initUI() {
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    var toggle = document.querySelector(".nav-toggle");
    var links = document.getElementById("nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var open = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      links.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          links.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    /* LinkedIn placeholder: don't jump to top */
    document.querySelectorAll('[data-placeholder="linkedin"]').forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); });
    });

    /* cursor glow follows mouse */
    var glow = document.querySelector(".cursor-glow");
    if (glow && finePointer && !reducedMotion) {
      window.addEventListener("pointermove", function (e) {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      }, { passive: true });
    }
  }

  /* ---------- boot: projects.json with local-file fallback ---------- */
  function boot(data) {
    renderMarquee(data.skills || []);
    renderProjects(data.projects || []);
    renderDaily(data.dailyQueue || []);
    initFilters();
    initMotion();
    initCountersFallback();
    initThree();
    initUI();
  }

  if (window.location.protocol === "file:") {
    boot(FALLBACK_DATA);
  } else {
    fetch("projects.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error("projects.json " + r.status); return r.json(); })
      .then(boot)
      .catch(function () { boot(FALLBACK_DATA); });
  }
})();
