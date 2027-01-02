(function () {
  "use strict";
  var D = window.MATCOM;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ARROW = '<span class="arrow" aria-hidden="true">→</span>';
  var sampleTag = function (x) { return x.sample ? '<span class="tag tag--sample">Sample</span>' : ""; };
  var contactHref = D.email ? "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(D.email) : D.github;
  var areaById = {};
  D.areas.forEach(function (a) { areaById[a.id] = a; });

  /* ---------- Header and footer ---------- */
  var LOGO =
    '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#3b6bff"/><stop offset="1" stop-color="#2e96ff"/></linearGradient></defs>' +
    '<rect width="32" height="32" rx="9" fill="url(#lg)"/>' +
    '<path d="M6 21c3.2 0 3.2-10 6.6-10s3.4 10 6.8 10 3.4-10 6.6-10" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var PAGES = [["research.html", "Matcom Research"], ["finance.html", "Matcom Finance"], ["publications.html", "Publications"], ["datasets.html", "Resources"], ["collaborate.html", "Collaborate"], ["about.html", "About"], ["careers.html", "Careers"]];
  var here = location.pathname.split("/").pop() || "index.html";
  if (here.indexOf(".") === -1) here += ".html"; // GitHub Pages also serves /datasets for datasets.html
  if (here === "role.html" || here === "apply.html") here = "careers.html"; // role pages sit under Careers in the nav

  var header = $("#site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="wrap"><a class="brand" href="index.html" aria-label="' + esc(D.org) + ' home">' + LOGO +
      "<span>Matcom</span></a>" +
      '<button class="nav-toggle" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span></button>' +
      '<nav class="nav" id="nav" aria-label="Primary">' +
      PAGES.map(function (p) {
        return '<a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : "") + ">" + p[1] + "</a>";
      }).join("") +
      '<div class="nav-actions">' +
      (D.email ? '<a class="btn btn--tonal" href="' + esc(D.github) + '">GitHub</a>' : "") +
      '<a class="btn btn--primary" href="' + esc(contactHref) + '" target="_blank" rel="noopener noreferrer">Get in touch</a></div></nav></div>';
    var toggle = $(".nav-toggle", header), nav = $(".nav", header);
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
    });
    var overHero = document.body.hasAttribute("data-hero");
    var onScroll = function () {
      var y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 8);
      // Stay transparent until the hero has almost scrolled out from under the header.
      header.classList.toggle("is-over", overHero && y < window.innerHeight * 0.7);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var footer = $("#site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="wrap"><p class="tagline">Mathematics, computed.</p><div class="cols">' +
      '<div><h4>Research</h4><ul style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">' +
      D.areas.map(function (a) { return '<li><a href="research.html#' + a.id + '">' + esc(a.name) + "</a></li>"; }).join("") +
      "</ul></div><div><h4>Explore</h4><ul>" +
      PAGES.map(function (p) { return '<li><a href="' + p[0] + '">' + p[1] + "</a></li>"; }).join("") +
      "</ul></div><div><h4>Connect</h4><ul>" +
      '<li><a href="' + esc(D.github) + '">GitHub</a></li>' +
      (D.email ? '<li><a href="' + esc(contactHref) + '" target="_blank" rel="noopener noreferrer">Email</a></li>' : "") +
      '</ul></div></div><div class="legal"><a class="brand" href="index.html">' + LOGO +
      "<span>Matcom</span></a>" +
      '<div class="right"><span>© ' + new Date().getFullYear() + " " + esc(D.org) +
      '</span><a href="#top">Back to top ↑</a></div></div></div>';
  }
  $$("[data-contact]").forEach(function (a) { a.href = contactHref; a.target = "_blank"; a.rel = "noopener noreferrer"; });

  /* ---------- Generative art ---------- */
  function rng(seed) {
    return function () {
      seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function drawArt(canvas) {
    var type = canvas.dataset.art, hue = +canvas.dataset.hue || 220;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = w * dpr; canvas.height = h * dpr;
    var c = canvas.getContext("2d");
    c.scale(dpr, dpr);
    var g = c.createRadialGradient(w * 0.3, h * 0.2, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.9);
    g.addColorStop(0, "hsl(" + hue + " 70% 16%)");
    g.addColorStop(1, "#121317");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = "lighter";
    var cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.42, r = rng(hue * 7 + type.length), i, j, t;
    var col = function (dh, a, l) { return "hsla(" + (hue + dh) + ",90%," + (l || 65) + "%," + a + ")"; };

    if (type === "attractor") {
      var a = -2.0 + r() * 0.3, b = -2.0 + r() * 0.3, cc = -1.2 - r() * 0.3, d = 2.0 - r() * 0.2, x = 0.1, y = 0.1;
      var n = Math.round(w * h * 0.55);
      for (i = 0; i < n; i++) {
        var nx = Math.sin(a * y) - Math.cos(b * x), ny = Math.sin(cc * x) - Math.cos(d * y);
        x = nx; y = ny;
        c.fillStyle = col((i % 3) * 30, 0.09);
        c.fillRect(cx + x * R * 0.52, cy + y * R * 0.52, 1, 1);
      }
    } else if (type === "lissajous") {
      c.lineWidth = 1;
      for (j = 0; j < 26; j++) {
        c.beginPath();
        for (t = 0; t <= 6.3; t += 0.01) {
          var px = cx + Math.sin(3 * t + j * 0.05) * R * (1.25 - j * 0.02);
          var py = cy + Math.sin(4 * t + j * 0.02) * R * (1 - j * 0.02);
          t === 0 ? c.moveTo(px, py) : c.lineTo(px, py);
        }
        c.strokeStyle = col(j * 3, 0.28); c.stroke();
      }
    } else if (type === "waves") {
      c.lineWidth = 1.2;
      for (j = 0; j < 38; j++) {
        c.beginPath();
        var base = (j / 37) * h * 1.1 - h * 0.05;
        for (i = 0; i <= w; i += 4) {
          var u = i / w;
          var yy = base + Math.sin(u * 7 + j * 0.24) * 22 * Math.sin(u * Math.PI) + Math.sin(u * 17 - j * 0.4) * 6 +
            Math.exp(-Math.pow((u - 0.55) * 4, 2)) * -46 * Math.sin(j * 0.17);
          i === 0 ? c.moveTo(i, yy) : c.lineTo(i, yy);
        }
        c.strokeStyle = col(j * 2.2, 0.42); c.stroke();
      }
    } else if (type === "spiral") {
      for (i = 0; i < 900; i++) {
        var ang = i * 2.39996323, rad = Math.sqrt(i / 900) * R * 1.35;
        c.beginPath();
        c.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, 1 + (i / 900) * 3.2, 0, 6.3);
        c.fillStyle = col((i % 34) * 3, 0.55); c.fill();
      }
    } else if (type === "rose") {
      c.lineWidth = 1;
      for (j = 0; j < 14; j++) {
        c.beginPath();
        for (t = 0; t <= 31.5; t += 0.02) {
          var k = 7 / 5, rr = Math.cos(k * t + j * 0.045) * R * (1.15 - j * 0.035);
          var qx = cx + rr * Math.cos(t) * 1.2, qy = cy + rr * Math.sin(t);
          t === 0 ? c.moveTo(qx, qy) : c.lineTo(qx, qy);
        }
        c.strokeStyle = col(j * 5, 0.22); c.stroke();
      }
    } else { // lattice
      var pts = [], cols = 15, rowsN = 11;
      for (j = 0; j < rowsN; j++) for (i = 0; i < cols; i++) {
        var gx = (i + 0.5) / cols, gy = (j + 0.5) / rowsN;
        var dx = gx - 0.5, dy = gy - 0.5, s = 1 + 0.9 * Math.exp(-(dx * dx + dy * dy) * 9);
        pts.push([w * (0.5 + dx * s * 0.82) + (r() - 0.5) * 6, h * (0.5 + dy * s * 0.82) + (r() - 0.5) * 6]);
      }
      c.lineWidth = 1;
      pts.forEach(function (p, idx) {
        [idx + 1, idx + cols, idx + cols + 1].forEach(function (q, e) {
          if (!pts[q] || (e !== 1 && (idx + 1) % cols === 0) || (e === 2 && r() > 0.45)) return;
          c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(pts[q][0], pts[q][1]);
          c.strokeStyle = col(e * 18, 0.3); c.stroke();
        });
        c.beginPath(); c.arc(p[0], p[1], 2.2, 0, 6.3); c.fillStyle = col(20, 0.9, 72); c.fill();
      });
    }
    c.globalCompositeOperation = "source-over";
  }

  function mountArt(root) {
    $$("canvas[data-art]", root).forEach(function (cv) {
      var last = 0;
      new ResizeObserver(function () {
        if (Math.abs(cv.clientWidth - last) < 2) return;
        last = cv.clientWidth; drawArt(cv);
      }).observe(cv);
    });
  }
  var art = function (x) {
    return '<div class="art"><canvas data-art="' + x.art + '" data-hue="' + x.hue + '" role="img" aria-label="Abstract mathematical illustration"></canvas></div>';
  };

  /* ---------- Flow-field animation (hero, CTA) ---------- */
  function flow(canvas, density) {
    var c = canvas.getContext("2d"), w, h, parts = [], t = 0, running = false, visible = true;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.fillStyle = "#121317"; c.fillRect(0, 0, w, h);
      var n = Math.min(1400, Math.round(w * h * density));
      parts = [];
      for (var i = 0; i < n; i++) parts.push(spawn({}));
      if (reduced) for (var k = 0; k < 220; k++) step();
    }
    function spawn(p) {
      p.x = Math.random() * w; p.y = Math.random() * h;
      p.life = 60 + Math.random() * 220;
      p.hue = 200 + Math.random() * 75;
      return p;
    }
    function step() {
      t += 0.0016;
      c.fillStyle = "rgba(18,19,23,0.045)"; c.fillRect(0, 0, w, h);
      c.lineWidth = 1.1; c.lineCap = "round";
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        var a = (Math.sin(p.x * 0.0032 + t * 2) + Math.cos(p.y * 0.0041 - t * 1.4) + Math.sin((p.x + p.y) * 0.0017 + t)) * Math.PI;
        var nx = p.x + Math.cos(a) * 1.5, ny = p.y + Math.sin(a) * 1.5;
        c.strokeStyle = "hsla(" + p.hue + ",90%,66%,0.5)";
        c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(nx, ny); c.stroke();
        p.x = nx; p.y = ny;
        if (--p.life < 0 || nx < 0 || ny < 0 || nx > w || ny > h) spawn(p);
      }
    }
    function loop() {
      if (!visible || document.hidden) { running = false; return; }
      step(); requestAnimationFrame(loop);
    }
    function start() { if (!running && !reduced) { running = true; requestAnimationFrame(loop); } }
    var lastW = 0;
    new ResizeObserver(function () {
      if (Math.abs(canvas.clientWidth - lastW) < 2 && lastW) return;
      lastW = canvas.clientWidth; size(); start();
    }).observe(canvas);
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) start(); }).observe(canvas);
    document.addEventListener("visibilitychange", start);
  }
  $$("canvas[data-flow]").forEach(function (cv) { flow(cv, +cv.dataset.flow || 0.0011); });

  /* ---------- Content renderers ---------- */
  var fmtDate = function (iso) {
    return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  var el;
  if ((el = $("#highlights"))) {
    el.innerHTML = D.highlights.map(function (x) {
      return '<a class="slide" href="' + esc(x.href) + '">' + art(x) +
        '<div class="body"><div class="meta"><span>' + esc(x.kicker) + "</span>" + sampleTag(x) + "</div>" +
        "<h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + '</p><span class="btn btn--light">Learn more</span></div></a>';
    }).join("");
  }

  if ((el = $("#areas"))) {
    el.innerHTML = D.areas.map(function (a, i) {
      return '<a class="area-card" href="research.html#' + a.id + '">' + art(a) +
        '<div class="body"><span class="meta">0' + (i + 1) + "</span>" +
        "<h3>" + esc(a.name) + "</h3><p>" + esc(a.short) + '</p><span class="link">Learn more ' + ARROW + "</span></div></a>";
    }).join("");
  }

  if ((el = $("#news"))) {
    // News entries may set their own `art` and `hue`; otherwise one is picked by position.
    var ARTS = ["lattice", "spiral", "lissajous", "rose", "waves", "attractor"];
    el.innerHTML = D.news.map(function (n, i) {
      var pic = { art: n.art || ARTS[i % ARTS.length], hue: n.hue != null ? n.hue : (212 + i * 58) % 360 };
      return '<a class="news-card reveal" href="' + esc(n.href) + '">' + art(pic) +
        '<div class="meta"><span>' + esc(n.tag) + '</span><span class="dot">' + fmtDate(n.date) + "</span>" + sampleTag(n) + "</div>" +
        "<h3>" + esc(n.title) + '</h3><span class="link">Learn more ' + ARROW + "</span></a>";
    }).join("");
  }

  if ((el = $("#area-rows"))) {
    el.innerHTML = D.areas.map(function (a, i) {
      return '<section class="area-row reveal" id="' + a.id + '">' + art(a) +
        '<div><span class="eyebrow">0' + (i + 1) + " / 0" + D.areas.length + "</span><h2>" + esc(a.name) + "</h2>" +
        '<p class="lede">' + esc(a.body) + "</p><ul>" +
        a.questions.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul></div></section>";
    }).join("");
    // The target didn't exist when the browser first tried to scroll to the hash.
    if (location.hash) { var target = document.getElementById(location.hash.slice(1)); if (target) target.scrollIntoView(); }
  }

  if ((el = $("#pubs"))) {
    var state = { area: "all", q: "" };
    var publicationsRoot = el;
    var filters = $("#pub-filters"), search = $("#pub-search");
    var publicationAreas = [];
    D.publications.forEach(function (p) {
      if (!publicationAreas.some(function (a) { return a.id === p.area; })) publicationAreas.push({ id: p.area, name: p.category || (areaById[p.area] || {}).name || p.area });
    });
    filters.innerHTML = [{ id: "all", name: "All" }].concat(publicationAreas).map(function (a) {
      return '<button class="chip" data-area="' + a.id + '" aria-pressed="' + (a.id === "all") + '">' + esc(a.name) + "</button>";
    }).join("");
    var renderPubs = function () {
      var q = state.q.toLowerCase();
      var list = D.publications.filter(function (p) {
        return (state.area === "all" || p.area === state.area) &&
          (!q || (p.title + " " + p.authors + " " + p.venue + " " + p.year).toLowerCase().indexOf(q) > -1);
      }).sort(function (a, b) { return b.year - a.year; });
      publicationsRoot.innerHTML = list.length ? list.map(function (p) {
        var linked = p.href && p.href !== "#";
        var open = linked ? '<a class="row" href="' + esc(p.href) + '">' : '<div class="row">';
        return open + '<span class="when">' + p.year + "</span><div><h3>" + esc(p.title) + '</h3><p class="sub">' +
          esc(p.authors) + " · " + esc(p.venue) + '</p>' + (p.description ? '<p class="pub-description">' + esc(p.description) + '</p>' : '') + '</div><span class="tags"><span class="tag">' +
          esc(p.category || (areaById[p.area] || {}).name || p.area) + "</span>" + sampleTag(p) + "</span>" + (linked ? "</a>" : "</div>");
      }).join("") : '<p class="empty">No publications match that filter.</p>';
    };
    filters.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      state.area = b.dataset.area;
      $$(".chip", filters).forEach(function (c) { c.setAttribute("aria-pressed", c === b); });
      renderPubs();
    });
    search.addEventListener("input", function () { state.q = search.value.trim(); renderPubs(); });
    renderPubs();
  }

  if ((el = $("#datasets"))) {
    var datasets = D.datasets || [];
    el.innerHTML = datasets.length ? datasets.map(function (d) {
      var details = (d.details || []).map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + sampleTag(d);
      var downloads = d.downloads || (d.download ? [{ href: d.download, label: "Download" }] : []);
      return '<li class="dataset"><div><h2>' + esc(d.name) + "</h2><p>" + esc(d.description) + "</p>" +
        (d.uses ? '<p class="dataset-uses"><strong>Useful for:</strong> ' + esc(d.uses) + '</p>' : '') +
        (details ? '<div class="meta">' + details + "</div>" : "") + '</div><div class="dataset-links">' +
        (downloads.length ? downloads.map(function (file) { return '<a class="btn btn--primary" href="' + esc(file.href) + '" download aria-label="' + esc(file.label + ' ' + d.name) + '">' + esc(file.label) + '</a>'; }).join('')
          : '<button class="btn btn--tonal" type="button" disabled>Download coming soon</button>') +
        (d.source ? '<a class="link" href="' + esc(d.source) + '">Dataset reference ' + ARROW + '</a>' : '') +
        (d.paper ? '<a class="link" href="' + esc(d.paper) + '" aria-label="Read the paper for ' + esc(d.name) + '">Read the paper ' + ARROW + "</a>"
          : d.paper === "" ? '<span class="muted">Paper coming soon</span>' : "") + "</div></li>";
    }).join("") : '<li class="empty">There are no datasets to download yet.</li>';
  }

  /* ---------- Careers ---------- */
  var roles = D.roles || [];
  var teamById = {};
  (D.teams || []).forEach(function (t) { teamById[t.id] = t; });
  var teamName = function (r) { return teamById[r.team] ? teamById[r.team].name : r.team; };
  var roleHref = function (r) { return "role.html?id=" + encodeURIComponent(r.id); };
  var applyHref = function (r) { return r.apply || "apply.html?id=" + encodeURIComponent(r.id); };

  if ((el = $("#roles"))) {
    var openRoles = roles.slice().sort(function (a, b) { return a.title.localeCompare(b.title); });
    $("#role-count").textContent = openRoles.length + (openRoles.length === 1 ? " role" : " roles");
    el.innerHTML = openRoles.length ? openRoles.map(function (r) {
      return '<li class="role"><div><h2><a href="' + esc(roleHref(r)) + '">' + esc(r.title) + "</a></h2>" +
        '<p class="meta"><span>' + esc(teamName(r)) + '</span><span class="dot">' + esc(r.type) + "</span>" + sampleTag(r) + "</p></div>" +
        '<span class="where">' + esc(r.location) + "</span>" +
        '<a class="btn btn--tonal" href="' + esc(applyHref(r)) + '" aria-label="Apply now: ' + esc(r.title) + '">Apply now</a></li>';
    }).join("") : '<li class="empty">There are no open roles at the moment.</li>';
  }

  // Shared by role.html and apply.html: heading, tabs and the facts column around `body`.
  var roleLayout = function (r, tab, body) {
    var area = areaById[r.area];
    var fact = function (k, v) { return "<div><dt>" + k + "</dt><dd>" + v + "</dd></div>"; };
    var link = function (name, href) {
      return '<a href="' + esc(href) + '"' + (name === tab ? ' aria-current="page"' : "") + ">" + name + "</a>";
    };
    return '<section class="page-hero role-hero"><div class="wrap"><a class="link muted" href="careers.html">← All roles</a>' +
      '<h1 class="h-lg">' + esc(r.title) + "</h1>" + (r.sample ? "<p>" + sampleTag(r) + "</p>" : "") +
      (tab === "Overview" ? '<div class="actions"><a class="btn btn--primary" href="' + esc(applyHref(r)) + '">Apply now</a></div>' : "") +
      "</div></section>" +
      '<div class="wrap role-body"><dl class="facts">' + fact("Team", esc(teamName(r))) + fact("Location", esc(r.location)) +
      fact("Type", esc(r.type)) +
      (area ? fact("Research area", '<a href="research.html#' + area.id + '">' + esc(area.name) + "</a>") : "") + "</dl>" +
      '<div class="role-text"><nav class="tabs" aria-label="Role">' + link("Overview", roleHref(r)) + link("Application", applyHref(r)) + "</nav>" +
      body + "</div></div>";
  };
  var roleFromUrl = function (root) {
    var id = new URLSearchParams(location.search).get("id");
    var found = roles.filter(function (r) { return r.id === id; })[0];
    if (!found) {
      document.title = "Role not found — " + D.org;
      root.innerHTML = '<section class="page-hero"><div class="wrap"><span class="eyebrow">Careers</span>' +
        '<h1 class="h-lg">This role is not listed.</h1><p class="lede">It may have been filled or removed.</p>' +
        '<div class="actions"><a class="btn btn--primary" href="careers.html">See open roles</a></div></div></section>';
    }
    return found;
  };

  var role;
  if ((el = $("#role")) && (role = roleFromUrl(el))) {
    document.title = role.title + " — " + D.org;
    var team = teamById[role.team];
    var block = function (title, body) { return "<section><h2>" + title + "</h2>" + body + "</section>"; };
    var bullets = function (title, items) {
      return items && items.length ? block(title, "<ul>" + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>") : "";
    };
    el.innerHTML = roleLayout(role, "Overview",
      (team ? block("About the team", "<p>" + esc(team.about) + "</p>") : "") +
      block("About the role", "<p>" + esc(role.about) + "</p>") +
      bullets("What you will do", role.duties) + bullets("What we are looking for", role.fit) + bullets("Helpful, but not required", role.bonus) +
      block("About " + esc(D.org), "<p>Matcom Research is a research group working where mathematics and computation meet. We work in small teams, choose problems for their importance, and publish papers, code and data wherever we can. <a href=\"about.html\">Read more about how we work</a>.</p>") +
      '<div class="actions"><a class="btn btn--primary" href="' + esc(applyHref(role)) + '">Apply now</a>' +
      '<a class="btn btn--tonal" href="careers.html">See all roles</a></div>');
  }

  /* ---------- Application form ---------- */
  if ((el = $("#apply")) && (role = roleFromUrl(el))) {
    document.title = "Apply: " + role.title + " — " + D.org;
    var accepting = !!D.applicationEndpoint && !role.sample;
    var MAX_MB = 10;
    var label = function (text, required) {
      return text + (required ? '<span class="req" aria-hidden="true">*</span>' : ' <span class="opt">(optional)</span>');
    };
    var field = function (name, text, attrs, required, hint) {
      return '<div class="field"><label for="f-' + name + '">' + label(text, required) + "</label>" +
        (hint ? '<p class="hint" id="h-' + name + '">' + hint + "</p>" : "") +
        '<input class="input" id="f-' + name + '" name="' + name + '" ' + attrs + (required ? " required" : "") +
        (hint ? ' aria-describedby="h-' + name + '"' : "") + "></div>";
    };
    var yesNo = function (name, text) {
      return '<fieldset class="field"><legend>' + label(text, true) + '</legend><div class="yesno">' +
        ["Yes", "No"].map(function (v) {
          return '<label><input type="radio" name="' + name + '" value="' + v + '" required><span>' + v + "</span></label>";
        }).join("") + "</div></fieldset>";
    };
    el.innerHTML = roleLayout(role, "Application",
      (accepting ? "" : '<p class="notice"><strong>Applications for this role are not open yet.</strong> You can look through the form, but it cannot be submitted.</p>') +
      '<form class="apply-form" id="apply-form">' +
      '<p class="hint">Fields marked <span class="req">*</span> are required.</p>' +
      field("name", "Full name", 'type="text" autocomplete="name"', true) +
      field("preferred_name", "Preferred name", 'type="text" autocomplete="nickname"', false) +
      field("email", "Email", 'type="email" autocomplete="email" placeholder="name@example.com"', true) +
      '<div class="field"><label for="f-resume">' + label("CV or résumé", true) + '</label><div class="drop">' +
      '<input id="f-resume" name="resume" type="file" accept=".pdf,.doc,.docx" required aria-describedby="h-resume">' +
      '<span class="btn btn--ghost" aria-hidden="true">Choose file</span><span id="h-resume" aria-live="polite"></span></div></div>' +
      field("phone", "Phone number", 'type="tel" autocomplete="tel"', false) +
      field("current_location", "Where are you currently located?", 'type="text" placeholder="City, country"', true) +
      field("start_date", "When could you start?", 'type="date"', true) +
      yesNo("work_authorised", "Are you authorised to work in the country where you would do this job?") +
      yesNo("needs_sponsorship", "Will you need visa sponsorship, now or in the future?") +
      (role.location === "On-site" ? yesNo("can_work_on_site", "Are you able to work on-site?") : "") +
      field("website", "Website, publications or GitHub", 'type="url" placeholder="https://"', false) +
      '<div class="field"><label for="f-more">' + label("Additional information", false) + "</label>" +
      '<p class="hint" id="h-more">Anything else you would like us to know, such as why this role interests you.</p>' +
      '<textarea class="input" id="f-more" name="additional_information" rows="5" aria-describedby="h-more"></textarea></div>' +
      '<label class="check"><input type="checkbox" name="confirmed_accurate" value="Yes" required><span>I confirm that the information in this application is true and complete to the best of my knowledge.<span class="req" aria-hidden="true">*</span></span></label>' +
      '<p class="form-error" id="apply-error" role="alert"></p>' +
      '<button class="btn btn--primary" type="submit"' + (accepting ? ">Submit application" : " disabled>Applications not open yet") + "</button></form>");

    var applyForm = $("#apply-form"), resume = $("#f-resume"), fileNote = $("#h-resume");
    var showFile = function () {
      var file = resume.files[0], tooBig = file && file.size > MAX_MB * 1048576;
      var wrongType = file && !/\.(pdf|docx?)$/i.test(file.name); // dropped files bypass `accept`
      var problem = tooBig ? "This file is larger than " + MAX_MB + " MB." : wrongType ? "Please choose a PDF or Word file." : "";
      resume.setCustomValidity(problem);
      fileNote.textContent = problem || (file ? file.name : "or drag and drop here. PDF or Word, up to " + MAX_MB + " MB.");
      fileNote.classList.toggle("form-error", !!problem);
    };
    resume.addEventListener("change", showFile);
    showFile();
    applyForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!accepting) return;
      var button = $("button", applyForm), error = $("#apply-error");
      var data = new FormData(applyForm);
      data.append("role", role.title);
      data.append("role_id", role.id);
      error.textContent = "";
      button.disabled = true; button.textContent = "Submitting…";
      fetch(D.applicationEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          var done = document.createElement("section");
          done.tabIndex = -1;
          done.innerHTML = "<h2>Application sent</h2><p>Thank you for applying for " + esc(role.title) + ".</p>" +
            '<div class="actions"><a class="btn btn--tonal" href="careers.html">See all roles</a></div>';
          applyForm.replaceWith(done);
          done.focus();
        })
        .catch(function () {
          error.textContent = "Your application could not be sent. Your answers are still here, so please try again.";
          button.disabled = false; button.textContent = "Submit application";
        });
    });
  }

  mountArt(document);

  /* ---------- Carousels ---------- */
  $$("[data-carousel]").forEach(function (root) {
    var track = $(".carousel-track", root);
    var items = Array.prototype.slice.call(track.children), n = items.length;
    if (n < 2) return;
    var controls = document.createElement("div");
    controls.className = "wrap carousel-controls";
    controls.innerHTML = '<span class="count" aria-live="polite"></span><div class="buttons">' +
      '<button class="round" type="button" aria-label="Previous">←</button>' +
      '<button class="round" type="button" aria-label="Next">→</button></div>';
    root.appendChild(controls);
    var count = $(".count", controls), btns = $$(".round", controls), idx = 0;
    var offset = function (i) { return items[i].offsetLeft - items[0].offsetLeft; };
    var update = function () {
      var x = track.scrollLeft, max = track.scrollWidth - track.clientWidth, best = Infinity;
      items.forEach(function (_, i) { var d = Math.abs(offset(i) - x); if (d < best) { best = d; idx = i; } });
      var atEnd = x >= max - 2;
      if (atEnd && max > 0) idx = n - 1;
      count.textContent = (idx + 1) + " / " + n;
      btns[0].disabled = x <= 2;
      btns[1].disabled = atEnd;
    };
    var go = function (dir) {
      // From the clamped end position, step back to the last card that can actually snap.
      var x = track.scrollLeft, target = idx + dir;
      if (dir < 0) { target = 0; for (var i = n - 1; i >= 0; i--) if (offset(i) < x - 2) { target = i; break; } }
      target = Math.max(0, Math.min(n - 1, target));
      track.scrollTo({ left: offset(target), behavior: reduced ? "auto" : "smooth" });
    };
    btns[0].addEventListener("click", function () { go(-1); });
    btns[1].addEventListener("click", function () { go(1); });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (n) { n.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (n) { io.observe(n); });
  }
})();
