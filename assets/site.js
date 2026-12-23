(function () {
  "use strict";
  var S = window.SITE || { updates: [], publications: [] };
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function link(href, text, cls) {
    var a = el("a", cls, text);
    a.href = href;
    if (/^https?:/.test(href)) a.rel = "noopener";
    return a;
  }
  // Only http(s) links from the data file are ever rendered.
  function safeUrl(u) { return typeof u === "string" && /^https?:\/\//i.test(u) ? u : ""; }

  /* ---------- theme ---------- */
  $("theme-toggle").addEventListener("click", function () {
    var root = document.documentElement;
    var current = root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  $("year").textContent = new Date().getFullYear();

  /* ---------- venn diagram: click to enlarge ---------- */
  var vennBtn = $("venn-btn");
  if (vennBtn) vennBtn.addEventListener("click", function () {
    var fig = vennBtn.parentNode;
    var on = fig.classList.toggle("expanded");
    vennBtn.setAttribute("aria-pressed", String(on));
    vennBtn.setAttribute("aria-label", on ? "Shrink the diagram" : "Enlarge the diagram");
  });

  /* ---------- profile links ---------- */
  var handle = String(S.xHandle || "").replace(/^@/, "").replace(/[^A-Za-z0-9_]/g, "");
  var xUrl = handle ? "https://x.com/" + handle : "";
  if (xUrl) {
    var li = el("li");
    li.appendChild(link(xUrl, "X"));
    var links = $("profile-links");
    links.insertBefore(li, links.children[3] || null);
  }

  /* ---------- filter buttons ---------- */
  function buildFilters(host, options, onChange) {
    var current = options[0].key;
    options.forEach(function (o) {
      var b = el("button", null, o.label);
      b.type = "button";
      b.setAttribute("aria-pressed", String(o.key === current));
      b.addEventListener("click", function () {
        current = o.key;
        Array.prototype.forEach.call(host.children, function (c) {
          c.setAttribute("aria-pressed", String(c === b));
        });
        onChange(current);
      });
      host.appendChild(b);
    });
  }

  /* ---------- updates ---------- */
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var SRC = { news: "News", x: "X", linkedin: "LinkedIn" };
  function fmtDate(d) {
    var p = String(d || "").split("-");
    var m = MONTHS[parseInt(p[1], 10) - 1];
    if (!p[0]) return "";
    if (!m) return p[0];
    return (p[2] ? parseInt(p[2], 10) + " " : "") + m + " " + p[0];
  }
  var updates = (S.updates || []).slice().sort(function (a, b) {
    return String(b.date).localeCompare(String(a.date));
  });
  var FEED_PAGE = 8, feedFilter = "all", feedExpanded = false;

  function renderFeed() {
    var feed = $("feed");
    feed.textContent = "";
    var rows = updates.filter(function (u) { return feedFilter === "all" || u.source === feedFilter; });
    var shown = feedExpanded ? rows : rows.slice(0, FEED_PAGE);
    if (!rows.length) {
      var name = SRC[feedFilter] || "";
      var empty = el("li", "empty");
      empty.style.display = "block";
      empty.textContent = "No " + name + " posts added here yet.";
      feed.appendChild(empty);
    }
    shown.forEach(function (u) {
      var item = el("li");
      var t = el("time", null, fmtDate(u.date));
      t.dateTime = u.date || "";
      var p = el("p");
      p.appendChild(el("span", "src " + (SRC[u.source] ? u.source : "news"), SRC[u.source] || "News"));
      p.appendChild(document.createTextNode(u.text || ""));
      var url = safeUrl(u.url);
      if (url) {
        p.appendChild(document.createTextNode(" "));
        p.appendChild(link(url, u.source === "x" || u.source === "linkedin" ? "View post →" : "Read →", "go"));
      }
      item.appendChild(t); item.appendChild(p);
      feed.appendChild(item);
    });
    var more = $("feed-more");
    more.hidden = feedExpanded || rows.length <= FEED_PAGE;
  }
  $("feed-more").addEventListener("click", function () { feedExpanded = true; renderFeed(); });
  buildFilters($("update-filters"), [
    { key: "all", label: "All" }, { key: "news", label: "News" },
    { key: "x", label: "X" }, { key: "linkedin", label: "LinkedIn" }
  ], function (k) { feedFilter = k; feedExpanded = false; renderFeed(); });
  renderFeed();

  var follow = $("follow");
  follow.appendChild(document.createTextNode("More day to day on "));
  var li2 = safeUrl(S.linkedin);
  if (xUrl) {
    follow.appendChild(link(xUrl, "X (@" + handle + ")"));
    if (li2) follow.appendChild(document.createTextNode(" and "));
  }
  if (li2) follow.appendChild(link(li2, "LinkedIn"));
  follow.appendChild(document.createTextNode("."));
  if (!xUrl && !li2) follow.hidden = true;

  /* ---------- publications ---------- */
  var pubs = S.publications || [];
  var pubFilter = "selected", pubQuery = "";
  var MAX_AUTHORS = 8;

  function authorsNode(text) {
    var p = el("p", "pub-authors");
    var names = String(text).split(/,\s*/);
    function fill(list) {
      list.forEach(function (name, i) {
        if (i) p.appendChild(document.createTextNode(", "));
        if (/^Arushi Goel/.test(name) || /including Arushi Goel/.test(name)) {
          var idx = name.indexOf("Arushi Goel");
          if (idx > 0) p.appendChild(document.createTextNode(name.slice(0, idx)));
          p.appendChild(el("span", "me", name.slice(idx)));
        } else {
          p.appendChild(document.createTextNode(name));
        }
      });
    }
    var meAt = -1;
    names.forEach(function (n, i) { if (meAt < 0 && n.indexOf("Arushi Goel") >= 0) meAt = i; });
    var cut = Math.max(MAX_AUTHORS, meAt + 1);
    if (names.length > cut + 2) {
      fill(names.slice(0, cut));
      p.appendChild(document.createTextNode(", "));
      var b = el("button", null, "+" + (names.length - cut) + " more");
      b.type = "button";
      b.addEventListener("click", function () { p.textContent = ""; fill(names); });
      p.appendChild(b);
    } else {
      fill(names);
    }
    return p;
  }

  function renderPubs() {
    var host = $("pub-list");
    host.textContent = "";
    var q = pubQuery.trim().toLowerCase();
    var rows = pubs.filter(function (p) {
      var okFilter = pubFilter === "all" ||
        (pubFilter === "selected" ? !!p.selected : (p.topics || []).indexOf(pubFilter) >= 0);
      // A search looks through everything, whatever filter is active.
      if (q) return (p.title + " " + p.authors + " " + p.venue).toLowerCase().indexOf(q) >= 0;
      return okFilter;
    });
    var year = null;
    rows.forEach(function (p) {
      if (p.year !== year) { year = p.year; host.appendChild(el("h3", "year", String(year))); }
      var a = el("article", "pub");
      a.appendChild(el("p", "pub-title", p.title));
      a.appendChild(authorsNode(p.authors));
      var meta = el("p", "pub-meta");
      meta.appendChild(el("span", "venue", p.venue));
      if (p.note) meta.appendChild(el("span", "note", p.note));
      Object.keys(p.links || {}).forEach(function (k) {
        var u = safeUrl(p.links[k]);
        if (u) meta.appendChild(link(u, k));
      });
      a.appendChild(meta);
      host.appendChild(a);
    });
    if (!rows.length) host.appendChild(el("p", "empty", "No publications match."));
    $("pub-count").textContent = q
      ? rows.length + " of " + pubs.length + " match “" + pubQuery.trim() + "”"
      : rows.length + " of " + pubs.length + " shown";
  }
  buildFilters($("pub-filters"), [
    { key: "selected", label: "Selected" }, { key: "all", label: "All" },
    { key: "audio", label: "Audio & music" }, { key: "omni", label: "Omni & video" },
    { key: "vl", label: "Vision–language" }, { key: "gen", label: "Generation" }
  ], function (k) { pubFilter = k; renderPubs(); });
  $("pub-search").addEventListener("input", function (e) { pubQuery = e.target.value; renderPubs(); });
  renderPubs();
})();
