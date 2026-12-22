(function () {
  "use strict";
  var cfg = window.HDL_CONFIG || {};

  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Steam buttons
  if (cfg.steamUrl) {
    document.querySelectorAll(".js-steam").forEach(function (a) { a.href = cfg.steamUrl; });
  }

  // Trailer: nothing loads before the click. YouTube (youtube-nocookie) when an id is set, else the local file.
  var video = document.getElementById("video");
  if (video) {
    var consent = document.querySelector(".video-consent");
    if (cfg.youtubeId && consent) consent.hidden = false;
    video.querySelector(".video-play").addEventListener("click", function () {
      var el;
      if (cfg.youtubeId) {
        el = document.createElement("iframe");
        el.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(cfg.youtubeId) + "?autoplay=1&rel=0";
        el.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        el.allowFullscreen = true;
      } else {
        el = document.createElement("video");
        el.src = cfg.trailerFile;
        el.controls = el.autoplay = el.playsInline = true;
      }
      el.title = "Hope Dies Last trailer";
      video.replaceChildren(el);
      el.focus();
    });
  }

  // Looping clips: load and play only while on screen; each visible clip has its own pause button
  document.querySelectorAll(".clip").forEach(function (box) {
    var v = box.querySelector("video");
    var t = box.querySelector(".clip-toggle");
    var wanted = !calm, seen = false;
    function sync() {
      if (wanted && seen) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
      if (t) {
        t.classList.toggle("is-playing", wanted);
        t.setAttribute("aria-label", wanted ? "Pause clip" : "Play clip");
      }
    }
    if (t) t.addEventListener("click", function () { wanted = !wanted; seen = true; sync(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; sync(); }, { threshold: 0.2 }).observe(box);
    }
    sync();
  });

  // Embers over the key art, drifting from the golem's impact; paused off screen
  var cv = document.getElementById("embers");
  if (cv && !calm && "IntersectionObserver" in window) {
    var cx = cv.getContext("2d"), W, H, raf = 0, last = 0, P = [];
    var size = function () {
      var d = Math.min(devicePixelRatio || 1, 1.5);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    };
    var spawn = function (p, first) {
      p.x = W * (0.42 + Math.random() * 0.58);
      p.y = first ? Math.random() * H : H * (0.6 + Math.random() * 0.45);
      p.vx = -(6 + Math.random() * 26); p.vy = -(10 + Math.random() * 34);
      p.r = 0.6 + Math.random() * 1.7; p.life = 0; p.max = 4 + Math.random() * 6; p.ph = Math.random() * 6.3;
      return p;
    };
    var tick = function (now) {
      var dt = Math.min((now - last) / 1000, 0.05); last = now;
      cx.clearRect(0, 0, W, H);
      cx.globalCompositeOperation = "lighter";
      P.forEach(function (p) {
        p.life += dt;
        if (p.life > p.max || p.y < -5 || p.x < -5) spawn(p);
        p.x += (p.vx + Math.sin(p.life * 1.7 + p.ph) * 12) * dt; p.y += p.vy * dt;
        var a = Math.sin(Math.PI * Math.min(p.life / p.max, 1)) * (0.55 + 0.45 * Math.sin(p.life * 7 + p.ph));
        if (a <= 0) return;
        cx.fillStyle = "rgba(255,176,84," + (a * 0.16) + ")";
        cx.beginPath(); cx.arc(p.x, p.y, p.r * 4, 0, 6.3); cx.fill();
        cx.fillStyle = "rgba(255,214,150," + a + ")";
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3); cx.fill();
      });
      raf = requestAnimationFrame(tick);
    };
    size();
    for (var i = 0, n = W < 600 ? 22 : 55; i < n; i++) { P.push(spawn({}, true)); P[i].life = Math.random() * P[i].max; }
    addEventListener("resize", size);
    new IntersectionObserver(function (e) {
      cancelAnimationFrame(raf);
      if (e[e.length - 1].isIntersecting) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }).observe(cv);
  }

  // Top bar: solid after leaving the hero
  var bar = document.getElementById("topbar");
  var hero = document.querySelector(".hero");
  if (bar && hero && "IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      bar.classList.toggle("is-solid", !e[0].isIntersecting);
    }, { rootMargin: "-80px 0px 0px 0px" }).observe(hero);
  }

  // Reveal on scroll
  var reveal = document.querySelectorAll(".sec-head, .feature, .features li, .gallery li, .facts > div, .fate-line");
  if ("IntersectionObserver" in window && !calm) {
    reveal.forEach(function (el) { el.classList.add("rv"); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    reveal.forEach(function (el) { io.observe(el); });
  }

  // Lightbox
  var links = Array.prototype.slice.call(document.querySelectorAll("#gallery-list a:not(.dl-cap)"));
  var lb = document.getElementById("lightbox");
  if (!lb || !links.length) return;
  var img = lb.querySelector(".lb-img");
  var count = lb.querySelector(".lb-count");
  var idx = 0, lastFocus = null;

  function show(i) {
    idx = (i + links.length) % links.length;
    var a = links[idx];
    img.src = a.getAttribute("href");
    img.alt = a.querySelector("img").alt;
    count.textContent = (idx + 1) + " / " + links.length;
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.classList.add("no-scroll");
    lb.querySelector(".lb-close").focus();
  }
  function close() {
    lb.hidden = true;
    img.removeAttribute("src");
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }
  links.forEach(function (a, i) {
    a.addEventListener("click", function (ev) { ev.preventDefault(); open(i); });
  });
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
  lb.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
  lb.addEventListener("click", function (ev) { if (ev.target === lb) close(); });
  document.addEventListener("keydown", function (ev) {
    if (lb.hidden) return;
    if (ev.key === "Escape") close();
    else if (ev.key === "ArrowLeft") show(idx - 1);
    else if (ev.key === "ArrowRight") show(idx + 1);
    else if (ev.key === "Tab") {
      var f = lb.querySelectorAll("button");
      var first = f[0], last = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    }
  });
  // Swipe
  var x0 = null;
  lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
