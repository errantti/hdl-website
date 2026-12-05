(function () {
  "use strict";
  var cfg = window.HDL_CONFIG || {};

  // Steam buttons
  document.querySelectorAll(".js-steam").forEach(function (a) {
    if (cfg.steamUrl) {
      a.href = cfg.steamUrl;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true");
      a.classList.add("is-off");
      var label = a.getAttribute("data-label-off");
      var span = a.querySelector("span:not(.ico)") || a;
      if (label) span.textContent = label;
    }
  });

  // Trailer: click-to-load, youtube-nocookie, nothing loads from YouTube before the click
  var video = document.getElementById("video");
  if (video) {
    var btn = video.querySelector(".video-play");
    if (cfg.youtubeId) {
      video.classList.add("has-video");
      btn.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(cfg.youtubeId) + "?autoplay=1&rel=0";
        f.title = "Hope Dies Last trailer";
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
        video.replaceChildren(f);
      });
    } else {
      btn.disabled = true;
      btn.setAttribute("aria-label", "Trailer coming soon");
      var consent = document.querySelector(".video-consent");
      if (consent) consent.hidden = true;
    }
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
  var reveal = document.querySelectorAll(".pillar, .sec-head, .gallery li, .facts > div, .lead");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reveal.forEach(function (el) { el.classList.add("rv"); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    reveal.forEach(function (el) { io.observe(el); });
  }

  // Lightbox
  var links = Array.prototype.slice.call(document.querySelectorAll("#gallery-list a"));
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
