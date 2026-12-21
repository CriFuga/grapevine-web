/*
 * Grapevine site: the behaviour shared by every page.
 * No dependencies, no build, no network requests. Each block starts only when the
 * elements it needs exist. Without JavaScript every page still reads in full.
 * The home page's explainers (scene, tour, cipher) live in home.js.
 */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var english = document.documentElement.lang === "en";

  /* ---------- Download and beta links, from config.js ---------- */
  function isReady(url) {
    return typeof url === "string" && /^https:\/\//.test(url);
  }

  function applyLinks() {
    var config = window.GRAPEVINE_CONFIG;
    if (!config || !config.links) return;

    document.querySelectorAll("[data-link]").forEach(function (el) {
      var url = config.links[el.getAttribute("data-link")];
      if (!isReady(url)) return;   // not ready: keep "in arrivo"

      el.setAttribute("href", url);
      el.removeAttribute("aria-disabled");
      var text = el.querySelector("[data-text]");
      var ready = el.getAttribute("data-ready");
      if (text && ready) text.textContent = ready;
      var chip = el.querySelector(".chip");
      if (chip) chip.remove();
    });

    // Notes such as "the link will appear here" go away once their link is filled in
    document.querySelectorAll("[data-pending-note]").forEach(function (el) {
      if (isReady(config.links[el.getAttribute("data-pending-note")])) el.hidden = true;
    });

    // A disabled link must not jump to the top of the page when tapped
    document.querySelectorAll('a[aria-disabled="true"]').forEach(function (el) {
      el.addEventListener("click", function (e) { e.preventDefault(); });
    });
  }

  /* ---------- Mobile menu ---------- */
  function initNav() {
    var button = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!button || !nav) return;

    function setOpen(open) {
      button.setAttribute("aria-expanded", String(open));
      var label = english ? (open ? "Close the menu" : "Open the menu") : (open ? "Chiudi il menu" : "Apri il menu");
      button.setAttribute("aria-label", label);
      nav.classList.toggle("open", open);
    }

    button.addEventListener("click", function () {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        button.focus();
      }
    });
  }

  /* ---------- Split-flap text: letters turn through the board's glyphs, then settle ---------- */
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  function flapText(el) {
    var text = el.textContent;
    if (!text.trim()) return;

    // Screen readers get the real text; the turning letters are hidden from them
    var spoken = document.createElement("span");
    spoken.className = "visually-hidden";
    spoken.textContent = text;
    var shown = document.createElement("span");
    shown.setAttribute("aria-hidden", "true");
    el.textContent = "";
    el.appendChild(spoken);
    el.appendChild(shown);

    var frame = 0;
    var settleAt = [];
    for (var i = 0; i < text.length; i++) settleAt.push(4 + Math.round(i * 1.4));
    var last = settleAt[settleAt.length - 1];

    (function step() {
      var out = "";
      for (var k = 0; k < text.length; k++) {
        var ch = text.charAt(k);
        if (frame >= settleAt[k] || !/[A-Za-z0-9À-ÿ]/.test(ch)) out += ch;
        else out += GLYPHS.charAt((k * 7 + frame * 13) % GLYPHS.length);
      }
      shown.textContent = out;
      frame++;
      if (frame <= last) window.setTimeout(step, 42);
      else el.textContent = text;   // settled: back to the plain text node
    })();
  }

  function initFlapText() {
    var items = document.querySelectorAll("[data-flap]");
    if (!items.length || reducedMotion) return;

    var observer = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        flapText(entry.target);
      });
    }, { threshold: 0.6 }) : null;

    items.forEach(function (el) {
      if (el.getAttribute("data-flap") === "load" || !observer) flapText(el);
      else observer.observe(el);
    });
  }

  function boot() {
    applyLinks();
    initNav();
    initFlapText();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
