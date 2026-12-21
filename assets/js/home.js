/*
 * Grapevine home page: the explainers.
 *  - the hero conversation, whose messages rise into place once;
 *  - "Come funziona", one scene that plays the four steps (QR, safety code, word of mouth, sync);
 *  - the feature tour, real app screens switched by tabs;
 *  - the journey of one message (written, sealed in the air, opened and verified);
 *  - the dialog with all seven Play Store screenshots in a scrolling strip.
 * Everything pauses out of view. With reduced motion each explainer shows its final state
 * and changes only when the reader asks.
 * The same script runs the Italian home (index.html) and the English one (en/index.html):
 * the words it writes come from TEXT, picked by the page's <html lang>.
 */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* The words the explainers write while they play, in each language of the site. */
  var TEXT = {
    it: {
      createGroup: "Crea il gruppo",
      inviteShown: "Invito mostrato",
      giuliaScans: "Giulia inquadra il codice",
      inGroup: function (n) { return "Nel gruppo · " + n; },
      inviteMarco: "Invito a Marco, senza QR",
      compareCode: "Confrontate il codice",
      emojiMatch: "Le emoji coincidono",
      spreadOut: "Il gruppo è sparpagliato",
      writeGroup: "Scrivi al gruppo",
      hops: function (n) { return "Salti " + n + "/5"; },
      wordOfMouth: "Passaparola",
      reachedAll: "Arrivato a tutti · 5 salti",
      lucaAway: "Luca è fuori portata",
      lucaBack: "Luca torna a portata",
      catchingUp: "Si rimette in pari",
      caughtUp: "In pari · 12 messaggi",
      sent: "Inviato",
      receivedOpened: "Ricevuto e aperto",
      typing: "Scrittura",
      waiting: "In attesa",
      encrypting: "Cifratura",
      opening: "Apertura"
    },
    en: {
      createGroup: "Create the group",
      inviteShown: "Invite shown",
      giuliaScans: "Giulia scans the code",
      inGroup: function (n) { return "In the group · " + n; },
      inviteMarco: "Inviting Marco, no QR",
      compareCode: "Compare the code",
      emojiMatch: "The emoji match",
      spreadOut: "The group is spread out",
      writeGroup: "Write to the group",
      hops: function (n) { return "Hops " + n + "/5"; },
      wordOfMouth: "Word of mouth",
      reachedAll: "Reached everyone · 5 hops",
      lucaAway: "Luca is out of range",
      lucaBack: "Luca is back in range",
      catchingUp: "Catching up",
      caughtUp: "Caught up · 12 messages",
      sent: "Sent",
      receivedOpened: "Received and opened",
      typing: "Typing",
      waiting: "Waiting",
      encrypting: "Encrypting",
      opening: "Opening"
    }
  };
  var T = document.documentElement.lang === "en" ? TEXT.en : TEXT.it;

  /* Calls onEnter when el comes into view and onLeave when it leaves. */
  function whenVisible(el, onEnter, onLeave, threshold) {
    if (!("IntersectionObserver" in window)) { onEnter(); return; }
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) onEnter();
        else if (onLeave) onLeave();
      });
    }, { threshold: threshold || 0.3 }).observe(el);
  }

  /* A list of pending timeouts that can be cancelled together. */
  function Timeline() {
    this.ids = [];
    this.instant = false;
  }
  Timeline.prototype.at = function (ms, fn) {
    if (this.instant) fn();
    else this.ids.push(window.setTimeout(fn, ms));
  };
  Timeline.prototype.clear = function () {
    this.ids.forEach(window.clearTimeout);
    this.ids = [];
  };

  /* Restarts a CSS animation on el (used for the flaps and the progress bars). */
  function restart(el, className) {
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  /* ---------- Hero: the conversation's messages rise into place ---------- */
  function initHeroPhone() {
    var phone = document.querySelector(".hero-phone");
    if (!phone || reducedMotion) return;
    phone.querySelectorAll(".msg, .new-line").forEach(function (item, index) {
      item.style.setProperty("--i", String(index));
    });
    phone.classList.add("animate");
    var played = false;
    whenVisible(phone, function () {
      if (played) return;
      played = true;
      phone.classList.add("play");
    });
  }

  /* ---------- Split flaps of the safety code ---------- */
  var FLAP_POOL = ["🍇", "🚂", "🦊", "⛺", "🎒", "🗺️", "🧭", "🏔️", "🚲", "🌵", "🐢", "🍕", "🎸", "🌙", "⚓", "🦉", "🍋", "🛶"];

  function spinFlaps(box, timeline, onLocked) {
    var spans = Array.prototype.slice.call(box.querySelectorAll(".flap > span"));
    var target = spans.map(function (span) {
      if (!span.hasAttribute("data-final")) span.setAttribute("data-final", span.textContent);
      return span.getAttribute("data-final");
    });
    box.classList.remove("locked");

    if (timeline.instant) {
      spans.forEach(function (span, i) { span.textContent = target[i]; });
      box.classList.add("locked");
      if (onLocked) onLocked();
      return;
    }

    var locked = 0;
    spans.forEach(function (span, index) {
      var turns = 5 + index * 3;   // each tile turns longer than the previous one
      var step = 0;
      (function tick() {
        restart(span.parentNode, "turn");
        if (step < turns) {
          span.textContent = FLAP_POOL[(index * 5 + step * 7) % FLAP_POOL.length];
          step++;
          timeline.at(85 + step * 5, tick);
        } else {
          span.textContent = target[index];
          locked++;
          if (locked === spans.length) {
            box.classList.add("locked");
            if (onLocked) onLocked();
          }
        }
      })();
    });
  }

  /* ---------- "Come funziona": one scene, four steps ---------- */
  function initHow() {
    var root = document.querySelector("[data-how]");
    if (!root) return;
    var stage = root.querySelector(".stage");
    var steps = Array.prototype.slice.call(root.querySelectorAll(".how-step"));
    var nodes = {};
    stage.querySelectorAll("[data-node]").forEach(function (n) { nodes[n.getAttribute("data-node")] = n; });
    var lines = {};
    stage.querySelectorAll("[data-line]").forEach(function (l) { lines[l.getAttribute("data-line")] = l; });
    var hudEl = stage.querySelector("[data-hud]");
    var countEl = stage.querySelector("[data-hud-count]");
    var qr = stage.querySelector(".qr-pop");
    var say = stage.querySelector(".say");
    var dot = stage.querySelector("[data-dot]");
    var flapsA = stage.querySelector('[data-flaps-for="a"]');
    var flapsC = stage.querySelector('[data-flaps-for="c"]');
    var syncDots = Array.prototype.slice.call(stage.querySelectorAll("[data-sync]"));

    // Where each phone stands, in percent of the stage (the same numbers as in index.html)
    var POS = { a: [13, 58], b: [27, 32], c: [42, 66], d: [58, 34], e: [72, 60], f: [89, 36] };
    var CHAIN = ["a", "b", "c", "d", "e", "f"];
    var LUCA_AWAY = [95, 90];
    var LUCA_NEAR = [84, 80];
    var HOLD = 2400;   // pause on a finished step before the next one

    var timeline = new Timeline();
    var current = 1;
    var autoplay = !reducedMotion;
    var started = false;

    function setNode(id, classes) {
      var node = nodes[id];
      node.classList.remove("idle", "member", "away", "hidden", "target", "flash");
      if (classes) classes.split(" ").forEach(function (c) { node.classList.add(c); });
    }
    function setLine(id, state) {
      lines[id].classList.remove("on", "pending");
      if (state) lines[id].classList.add(state);
    }
    function hud(text, tone) {
      hudEl.textContent = text;
      hudEl.className = "status" + (tone ? " " + tone : "");
    }
    function count(text) { countEl.textContent = text || ""; }
    function moveLuca(pos) {
      nodes.g.style.setProperty("--x", String(pos[0]));
      nodes.g.style.setProperty("--y", String(pos[1]));
    }
    function placeDot(id) {
      dot.style.setProperty("--x", String(POS[id][0]));
      dot.style.setProperty("--y", String(POS[id][1]));
    }
    function flash(id) {
      nodes[id].classList.add("flash");
      timeline.at(380, function () { nodes[id].classList.remove("flash"); });
    }
    function members(ids) { ids.forEach(function (id) { setNode(id, "member"); }); }
    function idle(ids) { ids.forEach(function (id) { setNode(id, "idle"); }); }

    // Back to a clean stage, without animating the jump
    function reset(scene) {
      stage.classList.add("no-anim");
      [qr, say, flapsA, flapsC].forEach(function (el) { el.classList.remove("show", "locked"); });
      dot.classList.remove("show");
      syncDots.forEach(function (d) { d.classList.remove("run"); });
      Object.keys(lines).forEach(function (id) { setLine(id, null); });
      count("");
      stage.setAttribute("data-scene", String(scene));
      moveLuca(LUCA_AWAY);
      placeDot("a");
      void stage.offsetWidth;
      window.requestAnimationFrame(function () { stage.classList.remove("no-anim"); });
    }

    var scenes = {
      // 01: the creator shows the QR, Giulia scans it and joins
      1: function () {
        reset(1);
        members(["a"]);
        idle(["b", "c", "d", "e", "f"]);
        setNode("g", "hidden");
        hud(T.createGroup, "amber");
        timeline.at(500, function () { qr.classList.add("show"); hud(T.inviteShown, "amber"); });
        timeline.at(1400, function () {
          setNode("b", "idle target");
          setLine("scan", "on");
          hud(T.giuliaScans, "amber blink");
        });
        timeline.at(2800, function () {
          setLine("scan", null);
          qr.classList.remove("show");
          setNode("b", "member");
          setLine("ab", "on");
          hud(T.inGroup(2));
        });
        return 3300;
      },

      // 02: Marco is invited without the QR, both screens turn the same four emoji
      2: function () {
        reset(2);
        members(["a", "b"]);
        idle(["c", "d", "e", "f"]);
        setNode("g", "hidden");
        setLine("ab", "on");
        hud(T.inviteMarco, "amber");
        timeline.at(300, function () { setNode("c", "idle target"); setLine("ac", "pending"); });
        timeline.at(800, function () {
          flapsA.classList.add("show");
          flapsC.classList.add("show");
          hud(T.compareCode, "amber blink");
          spinFlaps(flapsA, timeline);
          spinFlaps(flapsC, timeline, function () { hud(T.emojiMatch); });
        });
        timeline.at(3700, function () {
          flapsA.classList.remove("show");
          flapsC.classList.remove("show");
          setNode("c", "member");
          setLine("ac", "on");
          hud(T.inGroup(3));
        });
        return 4200;
      },

      // 03: a message hops along six phones, five hops; Luca is out of range and misses it
      3: function () {
        reset(3);
        members(CHAIN);
        setNode("g", "away");
        ["ab", "bc", "cd", "de", "ef"].forEach(function (id) { setLine(id, "on"); });
        hud(T.spreadOut, "amber");
        timeline.at(400, function () { say.classList.add("show"); hud(T.writeGroup, "amber"); });
        timeline.at(1500, function () {
          say.classList.remove("show");
          dot.classList.add("show");
          count(T.hops(0));
          hud(T.wordOfMouth, "amber blink");
        });
        CHAIN.slice(1).forEach(function (id, i) {
          var start = 1500 + (i + 1) * 800;
          timeline.at(start, function () { placeDot(id); });
          timeline.at(start + 560, function () { flash(id); count(T.hops(i + 1)); });
        });
        var arrived = 1500 + 5 * 800 + 700;
        timeline.at(arrived, function () { dot.classList.remove("show"); hud(T.reachedAll); });
        timeline.at(arrived + 1300, function () { hud(T.lucaAway, "idle"); });
        return arrived + 1500;
      },

      // 04: Luca comes back into range and gets what he missed from Paolo
      4: function () {
        reset(4);
        members(CHAIN);
        setNode("g", "away");
        ["ab", "bc", "cd", "de", "ef"].forEach(function (id) { setLine(id, "on"); });
        hud(T.lucaAway, "idle");
        timeline.at(500, function () { moveLuca(LUCA_NEAR); hud(T.lucaBack, "amber blink"); });
        timeline.at(1600, function () {
          setNode("g", "idle target");
          setLine("eg", "on");
          hud(T.catchingUp, "amber blink");
          count("0/12");
        });
        for (var k = 0; k < 6; k++) {
          (function (k) {
            timeline.at(1800 + k * 260, function () { restart(syncDots[k % syncDots.length], "run"); });
          })(k);
        }
        for (var j = 1; j <= 12; j++) {
          (function (j) { timeline.at(1800 + j * 120, function () { count(j + "/12"); }); })(j);
        }
        timeline.at(3400, function () { setNode("g", "member"); hud(T.caughtUp); });
        return 4000;
      }
    };

    function markActive(scene) {
      steps.forEach(function (step) {
        var on = step.getAttribute("data-scene") === String(scene);
        step.classList.toggle("is-active", on);
        var button = step.querySelector(".how-btn");
        if (on) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
    }

    function play(scene, instant) {
      timeline.clear();
      timeline.instant = !!instant;
      current = scene;
      markActive(scene);
      var duration = scenes[scene]();
      timeline.instant = false;
      if (autoplay && !instant) {
        var step = steps[scene - 1];
        step.style.setProperty("--dur", (duration + HOLD) + "ms");
        var bar = step.querySelector(".progress i");
        if (bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; }
        timeline.at(duration + HOLD, function () { play(scene % 4 + 1); });
      }
    }

    steps.forEach(function (step) {
      step.querySelector(".how-btn").addEventListener("click", function () {
        autoplay = false;
        root.classList.remove("autoplay");
        play(Number(step.getAttribute("data-scene")), reducedMotion);
      });
    });

    if (autoplay) root.classList.add("autoplay");
    play(1, true);   // step 1, already finished, until the scene is seen

    whenVisible(stage, function () {
      if (!started) { started = true; if (!reducedMotion) play(1); return; }
      if (autoplay) play(current);
    }, function () {
      if (autoplay) timeline.clear();
    }, 0.45);
  }

  /* ---------- Feature tour: tabs switch the real screens ---------- */
  function initTour() {
    var root = document.querySelector("[data-tour]");
    if (!root) return;
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) { return document.getElementById(tab.getAttribute("aria-controls")); });
    var shots = Array.prototype.slice.call(root.querySelectorAll(".shot"));
    var index = 0;
    var autoplay = !reducedMotion;
    var hovered = false;
    var inView = false;

    root.style.setProperty("--dur", "6500ms");

    function updatePause() {
      root.classList.toggle("paused", hovered || !inView);
    }

    function select(next, focus) {
      index = (next + tabs.length) % tabs.length;
      tabs.forEach(function (tab, k) {
        var on = k === index;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
      });
      var key = panels[index].getAttribute("data-shot");
      shots.forEach(function (shot) {
        var on = shot.getAttribute("data-for") === key;
        shot.classList.toggle("is-active", on);
        shot.setAttribute("aria-hidden", String(!on));
      });
      if (focus) tabs[index].focus();
      var bar = tabs[index].querySelector(".progress i");
      if (bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; }
    }

    function stopAutoplay() {
      autoplay = false;
      root.classList.remove("autoplay");
    }

    tabs.forEach(function (tab, k) {
      tab.addEventListener("click", function () { stopAutoplay(); select(k); });
      var bar = tab.querySelector(".progress i");
      if (bar) bar.addEventListener("animationend", function () { if (autoplay && k === index) select(index + 1); });
    });

    root.querySelector('[role="tablist"]').addEventListener("keydown", function (e) {
      var moves = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: tabs.length - 1 };
      if (!(e.key in moves)) return;
      e.preventDefault();
      stopAutoplay();
      select(moves[e.key], true);
    });

    root.addEventListener("mouseenter", function () { hovered = true; updatePause(); });
    root.addEventListener("mouseleave", function () { hovered = false; updatePause(); });

    if (autoplay) root.classList.add("autoplay");
    select(0);
    root.classList.add("ready");
    updatePause();
    whenVisible(root, function () { inView = true; updatePause(); }, function () { inView = false; updatePause(); }, 0.35);
  }

  /* ---------- The journey of one message ---------- */
  function initCipher() {
    var root = document.querySelector("[data-cipher]");
    if (!root) return;
    var plainEl = root.querySelector("[data-c-plain]");
    var airEl = root.querySelector("[data-c-air]");
    var openEl = root.querySelector("[data-c-open]");
    var senderStatus = root.querySelector("[data-c-s1]");
    var receiverStatus = root.querySelector("[data-c-s3]");
    var cipherTag = root.querySelector("[data-c-tag1]");
    var groupTag = root.querySelector("[data-c-tag2]");
    var PLAIN = plainEl.textContent;
    var CIPHER = airEl.textContent;
    var HEX = "0123456789ABCDEF";
    var timeline = new Timeline();
    var running = false;

    function status(el, text, tone) {
      el.textContent = text;
      el.className = "status" + (tone ? " " + tone : "");
    }

    function finalState() {
      root.classList.remove("typing");
      root.classList.add("sealed");
      plainEl.textContent = PLAIN;
      airEl.textContent = CIPHER;
      openEl.textContent = PLAIN;
      cipherTag.classList.add("show");
      groupTag.classList.add("show");
      status(senderStatus, T.sent);
      status(receiverStatus, T.receivedOpened);
    }

    // Turns `from` into `to` one character at a time, through random hex digits
    function scramble(el, to, startMs, frames) {
      for (var f = 0; f <= frames; f++) {
        (function (f) {
          timeline.at(startMs + f * 40, function () {
            var out = "";
            for (var i = 0; i < to.length; i++) {
              var ch = to.charAt(i);
              var settled = f >= Math.round((i / to.length) * frames);
              out += (settled || ch === " ") ? ch : HEX.charAt((i * 5 + f * 11) % HEX.length);
            }
            el.textContent = out;
          });
        })(f);
      }
      return startMs + frames * 40;
    }

    function run() {
      timeline.clear();
      running = true;
      root.classList.remove("sealed");
      plainEl.textContent = "";
      airEl.textContent = "· · ·";
      openEl.textContent = "";
      cipherTag.classList.remove("show");
      groupTag.classList.remove("show");
      status(senderStatus, T.typing, "amber blink");
      status(receiverStatus, T.waiting, "idle");
      root.classList.add("typing");

      // 1. Written in clear on your phone
      for (var k = 1; k <= PLAIN.length; k++) {
        (function (k) { timeline.at(300 + k * 45, function () { plainEl.textContent = PLAIN.slice(0, k); }); })(k);
      }
      var t = 300 + PLAIN.length * 45 + 400;
      timeline.at(t, function () { root.classList.remove("typing"); status(senderStatus, T.encrypting, "amber blink"); cipherTag.classList.add("show"); });

      // 2. Sealed in the air: what anyone listening would see
      var sealed = scramble(airEl, CIPHER, t + 200, 26);
      timeline.at(t + 500, function () { root.classList.add("sealed"); });
      timeline.at(sealed + 200, function () { groupTag.classList.add("show"); status(senderStatus, T.sent); });

      // 3. Opened on Giulia's phone
      timeline.at(sealed + 700, function () { status(receiverStatus, T.opening, "amber blink"); });
      var opened = scramble(openEl, PLAIN, sealed + 700, 22);
      timeline.at(opened + 250, function () { status(receiverStatus, T.receivedOpened); });

      timeline.at(opened + 5200, run);
    }

    if (reducedMotion) { finalState(); return; }
    finalState();
    whenVisible(root, function () { if (!running) run(); }, function () {
      running = false;
      timeline.clear();
      finalState();
    }, 0.4);
  }

  /* ---------- The customs stamp comes down once the declaration is seen ---------- */
  function initStamp() {
    var stamp = document.querySelector(".declaration .stamp");
    if (!stamp) return;
    if (reducedMotion) { stamp.classList.add("down"); return; }
    var done = false;
    whenVisible(stamp, function () {
      if (done) return;
      done = true;
      window.setTimeout(function () { stamp.classList.add("down"); }, 250);
    }, null, 0.9);
  }

  /* ---------- Play Store screenshots: all seven in a scrolling strip, inside a native dialog ---------- */
  function initStoreShots() {
    var dialog = document.getElementById("store-shots");
    var opener = document.querySelector("[data-open-shots]");
    if (!dialog || !opener) return;
    if (typeof dialog.showModal !== "function") { opener.hidden = true; return; }

    var strip = dialog.querySelector("[data-sd-strip]");
    var items = Array.prototype.slice.call(strip.querySelectorAll("li"));
    var countEl = dialog.querySelector("[data-sd-count]");
    var prev = dialog.querySelector("[data-sd-prev]");
    var next = dialog.querySelector("[data-sd-next]");
    var dotsBox = dialog.querySelector("[data-sd-dots]");
    var current = 0;
    var pending = false;

    // One small board light per screenshot
    var dots = items.map(function (item, index) {
      var dot = document.createElement("button");
      dot.type = "button";
      var img = item.querySelector("img");
      dot.setAttribute("aria-label", "Screenshot " + (index + 1) + (img ? ": " + img.alt : ""));
      dot.addEventListener("click", function () { goTo(index); });
      dotsBox.appendChild(dot);
      return dot;
    });

    function mark(index) {
      current = index;
      countEl.textContent = (index + 1) + " / " + items.length;
      dots.forEach(function (dot, k) {
        if (k === index) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      prev.disabled = index === 0;
      next.disabled = index === items.length - 1;
    }

    // The screenshot whose centre is nearest the centre of the strip
    function nearest() {
      var box = strip.getBoundingClientRect();
      var middle = box.left + box.width / 2;
      var best = 0;
      var bestDistance = Infinity;
      items.forEach(function (item, k) {
        var r = item.getBoundingClientRect();
        var distance = Math.abs(r.left + r.width / 2 - middle);
        if (distance < bestDistance) { bestDistance = distance; best = k; }
      });
      return best;
    }

    function goTo(index) {
      var target = Math.max(0, Math.min(items.length - 1, index));
      var box = strip.getBoundingClientRect();
      var r = items[target].getBoundingClientRect();
      var left = strip.scrollLeft + (r.left - box.left) - (strip.clientWidth - r.width) / 2;
      strip.scrollTo({ left: left, behavior: reducedMotion ? "auto" : "smooth" });
      mark(target);
    }

    strip.addEventListener("scroll", function () {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(function () {
        pending = false;
        // At either end of the strip the first or the last shot counts, even if it cannot reach the centre
        var atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
        mark(strip.scrollLeft <= 2 ? 0 : atEnd ? items.length - 1 : nearest());
      });
    }, { passive: true });

    opener.addEventListener("click", function () {
      items.forEach(function (item) {
        var img = item.querySelector("img");
        if (img) img.loading = "eager";   // all seven, not only those in view
      });
      dialog.showModal();
      strip.scrollLeft = 0;
      mark(0);
    });
    prev.addEventListener("click", function () { goTo(current - 1); });
    next.addEventListener("click", function () { goTo(current + 1); });
    dialog.querySelector("[data-sd-close]").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
      else if (e.key === "Home") { e.preventDefault(); goTo(0); }
      else if (e.key === "End") { e.preventDefault(); goTo(items.length - 1); }
    });
    dialog.addEventListener("close", function () { opener.focus(); });
  }

  function boot() {
    initHeroPhone();
    initHow();
    initTour();
    initCipher();
    initStamp();
    initStoreShots();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
