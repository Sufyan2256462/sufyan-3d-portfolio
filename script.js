/* Muhammad Sufyan — client-facing portfolio.
   projects.json is the source of truth. FALLBACK_DATA only keeps file:// preview working. */
(function () {
  "use strict";
  var FALLBACK_DATA = {"dailyQueue": [{"description": "Independent concept website for Studio.ninetynine, Heysham — newly opened dance studio with 3D scroll film, AI Class & Hire Finder and studio-hire quote builder.", "status": "Live concept", "tech": ["3D Scroll", "AI Finder", "JavaScript"], "title": "Studio.ninetynine — Concept Dance Studio & AI Finder"}, {"description": "This very site — a client-focused portfolio for startup websites, online stores and AI products, updated as new concepts ship.", "status": "You're looking at it", "tech": ["Web Design", "JavaScript", "Vercel"], "title": "Startup Website Portfolio"}, {"description": "Two new verified startups or small businesses are researched every day, then turned into professional website or store concepts.", "status": "New concepts twice daily", "tech": ["Research", "Design", "Build"], "title": "Next Daily Startup Concept"}], "profile": {"github": "https://github.com/Sufyan2256462", "linkedin": "https://www.linkedin.com/in/m-sufyan-80750a2b0/", "name": "Muhammad Sufyan", "publicRepos": 34}, "projects": [{"accent": "#f0a832", "category": "AI", "description": "Independent concept demo (not affiliated/endorsed): dance studio + creative-space hire website concept for Studio.ninetynine, Heysham — cinematic charcoal/amber stage design, pinned 3D mirror-wall scroll film, hire quote builder and AI Class & Hire Finder.", "github": "https://github.com/Sufyan2256462/studio-ninetynine-concept", "live": "https://sufyan2256462.github.io/studio-ninetynine-concept/", "tech": ["3D Scroll", "AI Finder", "JavaScript"], "title": "Studio.ninetynine — Concept Dance Studio & AI Finder"}, {"accent": "#b96a52", "category": "AI", "description": "Independent concept demo (not affiliated/endorsed): beauty lounge website concept for Lou's Beauty Lounge, Stone — editorial arch-mask design with a pinned 3D scroll film, treatment menu, founder story and Glow Finder, an AI treatment recommender + demo booking assistant.", "github": "https://github.com/Sufyan2256462/lous-beauty-lounge-concept", "live": "https://sufyan2256462.github.io/lous-beauty-lounge-concept/", "tech": ["3D Scroll", "AI Recommender", "JavaScript"], "title": "Lou's Beauty Lounge — Concept Beauty & AI Glow Finder"}, {"accent": "#571e18", "category": "AI", "description": "Independent concept demo (not affiliated/endorsed): heritage pub website concept for The Broken Wheel, New Cross, London — full-bleed hero, Sunday roast booking, cask taste recommender and Wheelie, an AI voice booking concierge demo.", "github": "https://github.com/Sufyan2256462/the-broken-wheel-concept", "live": "https://sufyan2256462.github.io/the-broken-wheel-concept/", "tech": ["AI Voice Agent", "Web Speech API", "JavaScript"], "title": "The Broken Wheel — Concept Pub & AI Concierge"}, {"accent": "#0b6b57", "category": "AI", "description": "AI calling agent browser demo for small businesses — simulated live call with voice replies, booking flow, live transcript, lead capture and call summary for restaurant, clinic and salon scenarios.", "github": "https://github.com/Sufyan2256462/ringready-ai-calling-agent", "live": "https://sufyan2256462.github.io/ringready-ai-calling-agent/", "tech": ["AI Voice Agent", "Web Speech API", "JavaScript"], "title": "RingReady AI — AI Calling Agent Demo"}, {"accent": "#8a4b1f", "category": "Web", "description": "Independent concept demo (not affiliated/endorsed): bakery website concept for Lord Street Bakery, Southport — searchable counter menu, demo pre-order basket, find-us directions and enquiry form.", "github": "https://github.com/Sufyan2256462/lord-street-bakery-concept", "live": "https://sufyan2256462.github.io/lord-street-bakery-concept/", "tech": ["JavaScript", "E-commerce", "Responsive"], "title": "Lord Street Bakery — Concept Bakery & Pre-order"}, {"accent": "#7a1e2b", "category": "Web", "description": "Independent concept demo (not affiliated/endorsed): family cafe website concept for Ellen's Cafe & Eatery, Saint John — searchable menu, wishlist, demo pre-order basket and catering enquiry.", "github": "https://github.com/Sufyan2256462/ellens-cafe-eatery-concept", "live": "https://sufyan2256462.github.io/ellens-cafe-eatery-concept/", "tech": ["JavaScript", "E-commerce", "Responsive"], "title": "Ellen's Cafe & Eatery — Concept Family Cafe"}, {"accent": "#17453c", "category": "Web", "description": "Independent concept demo (not affiliated/endorsed): boutique dog grooming + wellness pantry website concept for Fur & Glow, Altrincham — one-dog-one-groomer booking enquiry, searchable demo pantry shop, basket, wishlist and demo checkout.", "github": "https://github.com/Sufyan2256462/fur-and-glow-concept", "live": "https://sufyan2256462.github.io/fur-and-glow-concept/", "tech": ["JavaScript", "E-commerce", "Responsive"], "title": "Fur & Glow — Concept Dog Grooming & Pantry"}, {"accent": "#4a1436", "category": "Web", "description": "Independent concept demo (not affiliated/endorsed): community website concept for House of B.E.A.M, a newly launched Melbourne grassroots community using styling, mentoring and events to support women — interactive pathways and demo contact form.", "github": "https://github.com/Sufyan2256462/house-of-beam-concept", "live": "https://sufyan2256462.github.io/house-of-beam-concept/", "tech": ["JavaScript", "Responsive", "Community"], "title": "House of B.E.A.M — Concept Community Website"}, {"accent": "#234d33", "category": "Web", "description": "Independent concept demo (not affiliated/endorsed): bookshop + café website concept for Leaves and Lattes, Bispham — searchable demo shop, basket, wishlist, book clubs and demo checkout.", "github": "https://github.com/Sufyan2256462/leaves-and-lattes-concept", "live": "https://sufyan2256462.github.io/leaves-and-lattes-concept/", "tech": ["JavaScript", "E-commerce", "Responsive"], "title": "Leaves and Lattes — Concept Bookshop & Café"}, {"accent": "#d94f6a", "category": "Web", "description": "Independent concept demo (not affiliated/endorsed): florist + gift shop website concept for Bloom Bar Bedford, a station florist with workshops and a social purpose — searchable shop, cart, wishlist and demo checkout.", "github": "https://github.com/Sufyan2256462/bloom-bar-bedford-concept", "live": "https://sufyan2256462.github.io/bloom-bar-bedford-concept/", "tech": ["JavaScript", "E-commerce", "Responsive"], "title": "Bloom Bar Bedford — Concept Florist & Shop"}, {"accent": "#c8502e", "category": "Web", "description": "Independent concept demo (not affiliated/endorsed): cafe + online shop website concept for a newly opened London artisan crumpet cafe — menu highlights, searchable shop, cart, wishlist and demo checkout.", "github": "https://github.com/Sufyan2256462/jones-crumpets-concept", "live": "https://sufyan2256462.github.io/jones-crumpets-concept/", "tech": ["JavaScript", "E-commerce", "Responsive"], "title": "Jones' Crumpets — Concept Cafe & Shop"}, {"accent": "#2ee6a8", "category": "AI", "description": "Smart expense coach — type expenses in English or Roman Urdu (\"chai 150\", \"bijli bill 8,400\"), get auto-categorisation, money health score, budget bars, month-end forecast and savings-goal planner.", "github": "https://github.com/Sufyan2256462/paisaplan-ai", "live": "https://paisaplan-ai.vercel.app", "tech": ["JavaScript", "AI", "FinTech"], "title": "PaisaPlan AI — Smart Expense Coach"}, {"accent": "#3dffb0", "category": "AI", "description": "AI inbox triage for small businesses — classifies WhatsApp/Instagram/email messages by intent, urgency and sentiment (English + Roman Urdu), sorts a priority queue and drafts ready-to-send replies.", "github": "https://github.com/Sufyan2256462/replypilot-ai", "live": "https://replypilot-ai-xi.vercel.app", "tech": ["JavaScript", "AI", "NLP"], "title": "ReplyPilot AI — Smart Inbox Triage"}, {"accent": "#b46bff", "category": "AI", "description": "Draw in the air with webcam hand gestures (or mouse/touch) and an in-browser AI sketch classifier guesses what you drew — prompts, timer, score, streaks and a sketch gallery.", "github": "https://github.com/Sufyan2256462/airsketch-ai", "live": "https://sufyan2256462.github.io/airsketch-ai/", "tech": ["JavaScript", "MediaPipe", "AI"], "title": "AirSketch AI — Gesture Drawing Game"}, {"accent": "#ff5ca8", "category": "AI", "description": "Paste a resume and job description to get an ATS score, keyword match, matched/missing skills and a prioritised fix list — all in your browser.", "github": "https://github.com/Sufyan2256462/resumelens-ai-resume-analyzer", "live": "https://resumelens-ai-resume-analyzer-chi.vercel.app", "tech": ["JavaScript", "PDF.js", "AI"], "title": "ResumeLens — AI Resume Analyzer"}, {"accent": "#00d4ff", "category": "AI", "description": "Turn notes or a PDF into an instant summary, auto-generated quiz, flashcards and ask-your-notes Q&A — a complete AI study kit in one click.", "github": "https://github.com/Sufyan2256462/studyspark-ai-study-assistant", "live": "https://studyspark-ai-study-assistant.vercel.app", "tech": ["JavaScript", "PDF.js", "AI"], "title": "StudySpark — AI Study Assistant"}, {"accent": "#7c5cff", "category": "Web", "description": "Animated landing page plus a mini social network — posts, profiles and interactions built with Express.js, MongoDB and vanilla JavaScript.", "github": "https://github.com/Sufyan2256462/Apecify_Social_Media_Mini", "live": null, "tech": ["Express.js", "MongoDB", "JavaScript"], "title": "Apecify Social Media Mini"}, {"accent": "#00d4ff", "category": "Web", "description": "Full-stack school management system built with React and Node.js — managing students, classes and school operations in one dashboard.", "github": "https://github.com/Sufyan2256462/Apecify_Full_Stack_MS", "live": null, "tech": ["React", "Node.js", "Full-Stack"], "title": "Apecify School Management System"}, {"accent": "#ff5ca8", "category": "AI", "description": "AI chatbot that detects your mood from text and replies with GPT-powered responses matched to how you feel.", "github": "https://github.com/Sufyan2256462/Mood-Bot", "live": null, "tech": ["OpenAI API", "GPT", "Chatbot"], "title": "Mood-Bot"}, {"accent": "#ffb35c", "category": "3D", "description": "A creative studio experience for building and exploring 3D content in the browser, written in TypeScript.", "github": "https://github.com/Sufyan2256462/3d_createrstudio", "live": null, "tech": ["TypeScript", "3D", "WebGL"], "title": "3D Creator Studio"}, {"accent": "#3dffb0", "category": "AI", "description": "Smart scanner for medical billing documents — turning paper bills into structured digital data, built with TypeScript.", "github": "https://github.com/Sufyan2256462/Medical_billing_Smart_Scanner", "live": null, "tech": ["TypeScript", "Scanner", "Healthcare"], "title": "Medical Billing Smart Scanner"}, {"accent": "#5c8dff", "category": "Mobile", "description": "Flutter app that generates quizzes automatically with AI — pick a topic and get questions instantly, built with Dart.", "github": "https://github.com/Sufyan2256462/Quiz_Genrator_using_ai", "live": null, "tech": ["Flutter", "Dart", "AI"], "title": "Quiz Generator using AI"}], "skills": ["React", "Node.js", "Express.js", "MongoDB", "Flutter", "Dart", "Firebase", "OpenAI API", "TypeScript", "JavaScript", "Three.js", "GSAP", "REST APIs", "Git & GitHub"]};
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function safeUrl(value) {
    try {
      var url = new URL(value, window.location.href);
      return ["http:", "https:"].indexOf(url.protocol) >= 0 ? url.href : "#";
    } catch (e) { return "#"; }
  }
  function techList(items) {
    return '<ul class="tech-list">' + (items || []).map(function (item) {
      return "<li>" + esc(item) + "</li>";
    }).join("") + "</ul>";
  }

  function renderTicker(skills) {
    var track = document.getElementById("ticker-track");
    if (!track) return;
    var items = ["Startup websites", "E-commerce", "MERN", "Flutter", "Firebase", "OpenAI API", "Live demos", "Built in public"];
    var half = items.map(function (item) { return '<span class="ticker-item">' + esc(item) + ' ✦</span>'; }).join("");
    track.innerHTML = half + half;
    var skillsEl = document.getElementById("skills");
    if (skillsEl) skillsEl.innerHTML = (skills || []).map(function (skill) {
      return "<span>" + esc(skill) + "</span>";
    }).join("");
  }

  function renderStats(data) {
    var projects = data.projects || [];
    var values = {
      repos: data.profile && data.profile.publicRepos ? data.profile.publicRepos : projects.length,
      projects: projects.length,
      live: projects.filter(function (p) { return !!p.live; }).length
    };
    Object.keys(values).forEach(function (key) {
      var el = document.querySelector('[data-stat="' + key + '"]');
      if (!el) return;
      if (reducedMotion) { el.textContent = values[key]; return; }
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / 1100, 1);
        el.textContent = Math.round(values[key] * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function renderFilters(projects) {
    var wrap = document.getElementById("filters");
    if (!wrap) return;
    var categories = ["all"];
    projects.forEach(function (p) {
      if (p.category && categories.indexOf(p.category) === -1) categories.push(p.category);
    });
    wrap.innerHTML = categories.map(function (category, i) {
      return '<button class="filter-btn' + (i === 0 ? " is-active" : "") + '" type="button" data-filter="' + esc(category) + '" aria-pressed="' + (i === 0) + '">' + esc(category === "all" ? "All work" : category) + "</button>";
    }).join("");
    wrap.querySelectorAll(".filter-btn").forEach(function (button) {
      button.addEventListener("click", function () {
        wrap.querySelectorAll(".filter-btn").forEach(function (b) {
          b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false");
        });
        button.classList.add("is-active"); button.setAttribute("aria-pressed", "true");
        var filter = button.getAttribute("data-filter");
        document.querySelectorAll(".project-card").forEach(function (card) {
          card.classList.toggle("is-hidden", filter !== "all" && card.getAttribute("data-category") !== filter);
        });
      });
    });
  }

  function renderProjects(projects) {
    var grid = document.getElementById("project-grid");
    if (!grid) return;
    if (!projects.length) { grid.innerHTML = '<p class="loading">Projects will appear here soon.</p>'; return; }
    grid.innerHTML = projects.map(function (p, i) {
      var live = p.live
        ? '<a class="card-link live" href="' + esc(safeUrl(p.live)) + '" target="_blank" rel="noopener noreferrer">Live demo ↗</a>'
        : '<span class="card-soon">Code available</span>';
      var github = p.github
        ? '<a class="card-link" href="' + esc(safeUrl(p.github)) + '" target="_blank" rel="noopener noreferrer">View code →</a>'
        : "";
      return '<article class="project-card" data-category="' + esc(p.category || "Project") + '" style="--accent:' + esc(p.accent || "#e9b44c") + '">' +
        '<div class="card-top"><span class="card-category">' + esc(p.category || "Project") + '</span><span class="card-index">' + String(i + 1).padStart(2, "0") + "</span></div>" +
        "<h3>" + esc(p.title) + "</h3><p>" + esc(p.description) + "</p>" + techList(p.tech) +
        '<div class="card-links">' + live + github + "</div></article>";
    }).join("");
  }

  function renderDaily(queue) {
    var grid = document.getElementById("daily-grid");
    if (!grid) return;
    grid.innerHTML = (queue || []).map(function (item) {
      return '<article class="daily-card"><span class="daily-status">' + esc(item.status || "Concept") + "</span><h3>" + esc(item.title) + "</h3><p>" + esc(item.description) + "</p>" + techList(item.tech) + "</article>";
    }).join("");
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); }); return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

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
          links.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function boot(data) {
    renderTicker(data.skills || []);
    renderStats(data);
    renderFilters(data.projects || []);
    renderProjects(data.projects || []);
    renderDaily(data.dailyQueue || []);
    initReveal();
    initUI();
  }

  if (window.location.protocol === "file:") boot(FALLBACK_DATA);
  else {
    fetch("projects.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error("projects.json " + r.status); return r.json(); })
      .then(boot)
      .catch(function () { boot(FALLBACK_DATA); });
  }
})();
