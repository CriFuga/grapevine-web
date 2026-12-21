/*
 * Renders the entries of news-data.js into every element with data-news.
 * data-news-limit="N" shows only the newest N entries (the home page shows one).
 * The page's <html lang> picks the language: on an English page each entry shows its
 * `en` texts (and falls back to the Italian ones where an entry has none).
 * No dependencies; the data is ours, but every string is escaped anyway.
 */
(function () {
  "use strict";

  var TEXT = {
    it: {
      months: ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno",
        "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
      latest: "Ultima",
      empty: "Ancora nessuna novità: torna presto."
    },
    en: {
      months: ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"],
      latest: "Latest",
      empty: "No news yet: check back soon."
    }
  };
  var english = document.documentElement.lang === "en";
  var T = english ? TEXT.en : TEXT.it;

  // The entry's texts in the page's language: title, items and tags
  function localized(post) {
    var en = english && post.en ? post.en : null;
    return {
      title: en && en.title ? en.title : post.title,
      items: en && en.items ? en.items : post.items,
      tags: en && en.tags ? en.tags : post.tags
    };
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // "2026-12-18" -> "18 dicembre 2026" or "18 December 2026", without depending on the browser's locale data
  function formatDate(iso) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!match) return escapeHtml(iso || "");
    var month = T.months[parseInt(match[2], 10) - 1] || match[2];
    return parseInt(match[3], 10) + " " + month + " " + match[1];
  }

  function renderPost(post, isLatest, headingLevel) {
    var text = localized(post);
    var items = (text.items || []).map(function (item) {
      return "<li>" + escapeHtml(item) + "</li>";
    }).join("");
    var tags = (text.tags || []).map(function (tag) {
      return '<span class="tag">' + escapeHtml(tag) + "</span>";
    }).join("");
    var heading = "h" + headingLevel;

    return (
      '<article class="post' + (isLatest ? " latest" : "") + '">' +
        '<div class="card">' +
          '<div class="meta">' +
            '<span class="ver">Build ' + escapeHtml(post.build) + "</span>" +
            '<time datetime="' + escapeHtml(post.date) + '">' + formatDate(post.date) + "</time>" +
            (isLatest ? '<span class="now">● ' + T.latest + "</span>" : "") +
          "</div>" +
          "<" + heading + ">" + escapeHtml(text.title) + "</" + heading + ">" +
          (items ? "<ul>" + items + "</ul>" : "") +
          (tags ? '<div class="tags">' + tags + "</div>" : "") +
        "</div>" +
      "</article>"
    );
  }

  function render() {
    var posts = window.GRAPEVINE_NEWS;
    var release = window.GRAPEVINE_RELEASE || {};
    var stage = english && release.en && release.en.stage ? release.en.stage : release.stage;

    document.querySelectorAll("[data-news]").forEach(function (mount) {
      if (!Array.isArray(posts) || posts.length === 0) {
        mount.innerHTML = '<p class="news-empty">' + T.empty + "</p>";
        return;
      }
      var limit = parseInt(mount.getAttribute("data-news-limit"), 10);
      var shown = limit > 0 ? posts.slice(0, limit) : posts;
      var headingLevel = parseInt(mount.getAttribute("data-news-heading"), 10) || 2;
      mount.innerHTML = shown.map(function (post, index) {
        return renderPost(post, index === 0, headingLevel);
      }).join("");
    });

    // The current version, wherever the page asks for it
    if (Array.isArray(posts) && posts.length) {
      document.querySelectorAll("[data-release]").forEach(function (el) {
        var field = el.getAttribute("data-release");
        if (field === "version" && release.version) el.textContent = release.version;
        else if (field === "build") el.textContent = String(posts[0].build);
        else if (field === "date") el.textContent = formatDate(posts[0].date);
        else if (field === "stage" && stage) el.textContent = stage;
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
