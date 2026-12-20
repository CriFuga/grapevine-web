/*
 * Grapevine site: the small bits of behaviour shared by every page.
 * No dependencies, no build, no network requests. Each block starts only when
 * the elements it needs exist, so the same file serves every page; without
 * JavaScript every page still reads in full (the animations are extras).
 */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Download and beta links, from config.js ---------- */
  function applyLinks() {
    var config = window.GRAPEVINE_CONFIG;
    if (!config || !config.links) return;

    document.querySelectorAll("[data-link]").forEach(function (el) {
      var url = config.links[el.getAttribute("data-link")];
      if (typeof url !== "string" || !/^https:\/\//.test(url)) return;   // not ready: keep "in arrivo"

      el.setAttribute("href", url);
      el.removeAttribute("aria-disabled");
      el.removeAttribute("tabindex");
      var text = el.querySelector("[data-text]");
      var ready = el.getAttribute("data-ready");
      if (text && ready) text.textContent = ready;
      var chip = el.querySelector(".chip");
      if (chip) chip.remove();
    });

    // Notes such as "the link will appear here" go away once their link is filled in
    document.querySelectorAll("[data-pending-note]").forEach(function (el) {
      var url = config.links[el.getAttribute("data-pending-note")];
      if (typeof url === "string" && /^https:\/\//.test(url)) el.hidden = true;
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
      button.setAttribute("aria-label", open ? "Chiudi il menu" : "Apri il menu");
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

  /* Runs start() the first time el comes into view, then stop()/start() as it leaves and comes back. */
  function whenVisible(el, start, stop) {
    if (!("IntersectionObserver" in window)) { start(); return; }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) start();
        else if (stop) stop();
      });
    }, { threshold: 0.35 });
    observer.observe(el);
  }

  /* ---------- Hero phone: the messages rise into place once ---------- */
  function initPhone() {
    var phone = document.querySelector(".phone");
    if (!phone || reducedMotion) return;
    var items = phone.querySelectorAll(".msg, .new-line");
    items.forEach(function (item, index) { item.style.setProperty("--i", String(index)); });
    phone.classList.add("animate");
    var played = false;
    whenVisible(phone, function () {
      if (played) return;
      played = true;
      phone.classList.add("play");
    });
  }

  /* ---------- Split-flap safety code: each tile turns longer than the previous one, then locks ---------- */
  function initFlaps() {
    var box = document.querySelector("[data-flaps]");
    if (!box) return;
    var flaps = Array.prototype.slice.call(box.querySelectorAll(".flap span"));
    var caption = document.querySelector("[data-flaps-caption]");
    var target = flaps.map(function (span) { return span.textContent; });
    var pool = ["🍇", "🚂", "🦊", "⛺", "🎒", "🗺️", "🧭", "🏔️", "🚲", "🌵", "🐢", "🍕", "🎸", "🌙", "⚓", "🦉", "🍋", "🛶"];
    if (reducedMotion) return;   // the locked code stays as written in the page

    var timers = [];
    var running = false;

    function setCaption(locked) {
      if (!caption) return;
      caption.classList.toggle("locked", locked);
      caption.classList.toggle("amber", !locked);
      caption.classList.toggle("blink", !locked);
      caption.textContent = locked ? caption.getAttribute("data-locked") : caption.getAttribute("data-turning");
    }

    function run() {
      clear();
      running = true;
      setCaption(false);
      var done = 0;
      flaps.forEach(function (span, index) {
        var turns = 6 + index * 4;
        var step = 0;
        (function tick() {
          var flap = span.parentNode;
          flap.classList.remove("turn");
          void flap.offsetWidth;   // restart the flip animation
          flap.classList.add("turn");
          if (step < turns) {
            span.textContent = pool[(index * 5 + step * 7) % pool.length];
            step++;
            timers.push(window.setTimeout(tick, 90 + step * 6));
          } else {
            span.textContent = target[index];
            done++;
            if (done === flaps.length) {
              setCaption(true);
              timers.push(window.setTimeout(function () { if (running) run(); }, 6500));
            }
          }
        })();
      });
    }

    function clear() {
      timers.forEach(window.clearTimeout);
      timers = [];
    }

    function stop() {
      running = false;
      clear();
      flaps.forEach(function (span, index) { span.textContent = target[index]; });
      setCaption(true);
    }

    whenVisible(box, function () { if (!running) run(); }, stop);
  }

  /* ---------- Word of mouth: a message hops along the phones, lighting each one ---------- */
  function initHops() {
    var box = document.querySelector("[data-hops]");
    if (!box) return;
    var tiles = Array.prototype.slice.call(box.querySelectorAll(".tile"));
    var spark = box.querySelector(".spark");
    if (reducedMotion || !spark || tiles.length < 2) {
      tiles.forEach(function (tile) { tile.classList.add("lit"); });
      return;
    }

    var timers = [];
    var running = false;

    function place(index) {
      var row = box.querySelector(".row");
      var first = tiles[0].getBoundingClientRect();
      var tile = tiles[index].getBoundingClientRect();
      var offset = tile.left - first.left;
      spark.style.transform = "translateX(" + offset + "px)";
      void row.offsetWidth;
    }

    function run() {
      clear();
      running = true;
      tiles.forEach(function (tile) { tile.classList.remove("lit"); });
      spark.style.transition = "none";
      place(0);
      spark.style.opacity = "1";
      tiles[0].classList.add("lit");
      var index = 0;
      (function hop() {
        index++;
        if (index >= tiles.length) {
          spark.style.opacity = "0";
          timers.push(window.setTimeout(function () { if (running) run(); }, 2200));
          return;
        }
        timers.push(window.setTimeout(function () {
          spark.style.transition = "transform 0.42s cubic-bezier(0.4, 0, 0.2, 1)";
          place(index);
          timers.push(window.setTimeout(function () {
            tiles[index].classList.add("lit");
            hop();
          }, 420));
        }, 380));
      })();
    }

    function clear() {
      timers.forEach(window.clearTimeout);
      timers = [];
    }

    function stop() {
      running = false;
      clear();
      spark.style.opacity = "0";
      tiles.forEach(function (tile) { tile.classList.add("lit"); });
    }

    whenVisible(box, function () { if (!running) run(); }, stop);
  }

  /* ---------- Gallery: a larger view in a native dialog ---------- */
  function initLightbox() {
    var dialog = document.getElementById("lightbox");
    var buttons = Array.prototype.slice.call(document.querySelectorAll(".gallery button[data-full]"));
    if (!dialog || !buttons.length || typeof dialog.showModal !== "function") return;
    var image = dialog.querySelector("img");
    var caption = dialog.querySelector(".lb-caption");
    var current = 0;

    function show(index) {
      current = (index + buttons.length) % buttons.length;
      var button = buttons[current];
      var thumb = button.querySelector("img");
      image.src = button.getAttribute("data-full");
      image.alt = thumb ? thumb.alt : "";
      if (caption) caption.textContent = (current + 1) + " / " + buttons.length + " · " + (thumb ? thumb.alt : "");
    }

    buttons.forEach(function (button, index) {
      button.addEventListener("click", function () {
        show(index);
        dialog.showModal();
      });
    });
    dialog.querySelector("[data-lb-prev]").addEventListener("click", function () { show(current - 1); });
    dialog.querySelector("[data-lb-next]").addEventListener("click", function () { show(current + 1); });
    dialog.querySelector("[data-lb-close]").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      else if (e.key === "ArrowRight") show(current + 1);
    });
    dialog.addEventListener("close", function () { buttons[current].focus(); });
  }

  function boot() {
    applyLinks();
    initNav();
    initPhone();
    initFlaps();
    initHops();
    initLightbox();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
