/*
 * Renders the entries of news-data.js into every element with data-news.
 * data-news-limit="N" shows only the newest N entries (the home page shows one).
 * No dependencies; the data is ours, but every string is escaped anyway.
 */
(function () {
  "use strict";

  var MONTHS = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno",
    "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // "2026-12-18" -> "18 dicembre 2026", without depending on the browser's locale data
  function formatDate(iso) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!match) return escapeHtml(iso || "");
    var month = MONTHS[parseInt(match[2], 10) - 1] || match[2];
    return parseInt(match[3], 10) + " " + month + " " + match[1];
  }

  function renderPost(post, isLatest, headingLevel) {
    var items = (post.items || []).map(function (item) {
      return "<li>" + escapeHtml(item) + "</li>";
    }).join("");
    var tags = (post.tags || []).map(function (tag) {
      return '<span class="tag">' + escapeHtml(tag) + "</span>";
    }).join("");
    var heading = "h" + headingLevel;

    return (
      '<article class="post' + (isLatest ? " latest" : "") + '">' +
        '<div class="card">' +
          '<div class="meta">' +
            '<span class="ver">Build ' + escapeHtml(post.build) + "</span>" +
            '<time datetime="' + escapeHtml(post.date) + '">' + formatDate(post.date) + "</time>" +
            (isLatest ? '<span class="now">● Ultima</span>' : "") +
          "</div>" +
          "<" + heading + ">" + escapeHtml(post.title) + "</" + heading + ">" +
          (items ? "<ul>" + items + "</ul>" : "") +
          (tags ? '<div class="tags">' + tags + "</div>" : "") +
        "</div>" +
      "</article>"
    );
  }

  function render() {
    var posts = window.GRAPEVINE_NEWS;
    var release = window.GRAPEVINE_RELEASE || {};

    document.querySelectorAll("[data-news]").forEach(function (mount) {
      if (!Array.isArray(posts) || posts.length === 0) {
        mount.innerHTML = '<p class="news-empty">Ancora nessuna novità: torna presto.</p>';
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
        else if (field === "stage" && release.stage) el.textContent = release.stage;
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
