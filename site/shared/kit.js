/* Behaviour shared by every mock. No styling lives here: each mock draws its own index and its own project view. */
(function () {
  var D = window.PORTFOLIO;
  var byId = {};
  D.projects.forEach(function (p) { byId[p.id] = p; p.code = (window.PORTFOLIO_CODE || {})[p.id] || p.code || []; });
  // Only previously published files are available outside the local preview.
  var PUBLISHED = ["s-P-01_cockpit_fake_data.png", "s-P-01_custom_menu.png", "s-P-01_dashboard_view.png", "s-P-01_executions_log.png",
    "s-P-01_trigger_every_2_hours.png", "s-P-02_close_sheet.png", "s-P-05_gemini_extraction_fake_meeting.png",
    "s-P-05_kanban_view_fake_data.png", "s-P-05_slack_recap_menu.png", "s-T-07_board_fictitious_topics.png"];
  // Only the local file preview can load the separate media folder.
  const preview = location.protocol === "file:" && location.pathname.endsWith("/Portfolio-Emma-V2/site/index.html");
  D.projects.forEach(function (p) {
    if (preview) {
      (p.media || []).forEach(function (m) {
        if (m.type === "shot" || m.type === "video") {
          m.src = "../../Portfolio-Emma-Medias/" + m.src;
          if (m.poster) m.poster = "../../Portfolio-Emma-Medias/" + m.poster;
        }
      });
    } else {
      p.media = (p.media || []).filter(m => PUBLISHED.includes(m.src.split("/").pop()));
    }
  });
  var LABELS = [
    ["problem", "Problem"], ["challenge", "The challenge"], ["approach", "How I handled it"], ["trigger", "Trigger"],
    ["how", "How it works"], ["safeguards", "Safeguards"], ["result", "Result"]
  ];
  var K = {
    data: D,
    thumb: /[?&]thumb=1/.test(location.search),
    reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
    get: function (id) { return byId[id]; },
    pillar: function (n) { return D.pillars.filter(function (x) { return x.n === n; })[0]; },
    inPillar: function (n) { return D.projects.filter(function (p) { return p.pillar === n; }); },
    byDate: function () { return D.projects.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }); },
    sections: function (p) { return LABELS.filter(function (l) { return p[l[0]]; }).map(function (l) { return { key: l[0], label: l[1], text: p[l[0]] }; }); },
    neighbours: function (id) {
      var i = D.projects.indexOf(byId[id]), n = D.projects.length;
      return { prev: D.projects[(i + n - 1) % n], next: D.projects[(i + 1) % n], index: i + 1, total: n };
    },
    /* el("div.card", {onclick: fn, "data-id": "P-01"}, "text" | node | [nodes]) */
    el: function (sel, attrs, kids) {
      var parts = sel.split("."), node = document.createElement(parts[0] || "div");
      if (parts.length > 1) node.className = parts.slice(1).join(" ");
      for (var k in attrs || {}) {
        if (k.slice(0, 2) === "on") node.addEventListener(k.slice(2), attrs[k]);
        else if (k === "html") node.innerHTML = attrs[k];
        else if (attrs[k] != null) node.setAttribute(k, attrs[k]);
      }
      [].concat(kids == null ? [] : kids).forEach(function (c) { node.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
      return node;
    },
    /* Project routing on the hash, so Back closes a project and a link can open one.
       K.route({ open: function (project, from) {}, close: function () {} }); then K.go("P-01") and K.back(). */
    route: function (h) {
      var opener = null, current = null;
      function read() {
        var id = decodeURIComponent(location.hash.replace(/^#\/?/, "")), p = byId[id];
        if (p) { current = p; h.open(p, opener); }
        else if (current) { current = null; h.close(); if (opener && opener.focus) opener.focus({ preventScroll: true }); opener = null; }
      }
      addEventListener("hashchange", read);
      document.addEventListener("keydown", function (e) {
        if (!current) return;
        if (e.key === "Escape") K.back();
        else if (e.key === "ArrowRight" && !e.metaKey && !e.altKey) K.go(K.neighbours(current.id).next.id, true);
        else if (e.key === "ArrowLeft" && !e.metaKey && !e.altKey) K.go(K.neighbours(current.id).prev.id, true);
      });
      K.go = function (id, replace) {
        if (!current) opener = document.activeElement;
        if (replace && current) location.replace("#/" + id); else location.hash = "#/" + id;
      };
      K.back = function () { history.replaceState(null, "", location.pathname + location.search); read(); };
      K.current = function () { return current; };
      read();
    }
  };

  /* ---- Media, code and the enlarger. Shared so every mock shows every visual the same reliable way. ----
     K.mediaEl(m)  -> <figure class="kit-media kit-shot|kit-diagram|kit-video"> with a click-to-enlarge image, or a video with controls
     K.codeEl(c)   -> <details class="kit-code"> with the excerpt in a <pre>
     Any <img> whose src is under assets/ enlarges on click, wherever a mock puts it. */
  var st = document.createElement("style");
  st.textContent =
    ".kit-media{margin:0}.kit-media img,.kit-media video{display:block;width:100%;height:auto;background:#fff}" +
    "img[src*='assets/']{cursor:zoom-in}" +
    ".kit-code summary{cursor:pointer}.kit-code pre{margin:.6em 0 0;padding:14px 16px;overflow:auto;max-height:420px;background:#14161a;color:#e7e3d8;font:12.5px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;tab-size:2;white-space:pre;text-align:left}" +
    "#kit-zoom{position:fixed;inset:0;z-index:2147482000;background:rgba(12,11,9,.94);display:none;grid-template-rows:1fr auto;color:#f1ece0;font:14px/1.4 ui-sans-serif,system-ui,-apple-system,'Helvetica Neue',sans-serif}" +
    "#kit-zoom.open{display:grid}#kit-zoom .stage{overflow:auto;display:grid;place-items:center;padding:20px;cursor:zoom-in}" +
    "#kit-zoom .stage.big{place-items:start;cursor:zoom-out}#kit-zoom img{max-width:100%;max-height:calc(100vh - 110px);background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.5)}" +
    "#kit-zoom .stage.big img{max-width:none;max-height:none}" +
    "#kit-zoom .bar{display:flex;align-items:center;gap:14px;padding:12px 18px 84px;justify-content:center;text-align:center}" +
    "#kit-zoom button{all:unset;cursor:pointer;padding:8px 12px;border:1px solid rgba(241,236,224,.35);border-radius:999px}#kit-zoom button:hover{background:rgba(241,236,224,.12)}#kit-zoom button:focus-visible{outline:2px solid #e8c46a}" +
    "#kit-zoom .cap{max-width:60ch}#kit-zoom .x{position:absolute;top:14px;right:16px}";
  document.head.appendChild(st);

  K.mediaEl = function (m) {
    var fig = K.el("figure.kit-media.kit-" + m.type);
    if (m.type === "video") fig.appendChild(K.el("video", { src: m.src, poster: m.poster, controls: "", preload: "none", playsinline: "" }));
    else fig.appendChild(K.el("img", { src: m.src, alt: m.caption || "", loading: "lazy", tabindex: "0", role: "button", "aria-label": "Enlarge: " + (m.caption || "image") }));
    if (m.caption) fig.appendChild(K.el("figcaption", null, m.caption));
    return fig;
  };
  K.codeEl = function(c) {
    const el = K.el;
    const code = el("code");
    // All excerpts are inert text, including HTML-like strings in prompts.
    if (c.prompt) code.textContent = c.text;
    else {
      const pattern = /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(?<str>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(?<word>\b(?:function|return|const|let|var|if|else|throw|new|for|of|true|false|null|try|catch|finally|continue|break|while)\b)/g;
      let start=0;
      for(const token of c.text.matchAll(pattern)){
        const style=token.groups.comment?"comment":token.groups.str?"str":"word";
        code.append(c.text.slice(start,token.index),el("span."+style,null,token[0]));
        start=token.index+token[0].length;
      }
      code.append(c.text.slice(start));
    }
    return el("details.kit-code",null,[
      el("summary",null,el("span",null,[el("small",null,c.prompt?"Prompt":"JavaScript"), c.label])),
      el("p.sample-note",null,c.description),
      el("pre",{tabindex:"0","aria-label":c.label},code)
    ]);
  };
  var zoom, zImg, zCap, zStage, zList = [], zAt = 0, zFrom = null;
  function zBuild() {
    zoom = K.el("div", { id: "kit-zoom", role: "dialog", "aria-modal": "true", "aria-label": "Enlarged image" }, [
      zStage = K.el("div.stage", null, zImg = K.el("img", { alt: "" })),
      K.el("div.bar", null, [K.el("button", { "aria-label": "Previous image", onclick: function () { zShow(zAt - 1); } }, "←"), zCap = K.el("div.cap"), K.el("button", { "aria-label": "Next image", onclick: function () { zShow(zAt + 1); } }, "→")]),
      K.el("button.x", { onclick: zClose }, "Close")
    ]);
    zStage.addEventListener("click", function () { zStage.classList.toggle("big"); });
    document.body.appendChild(zoom);
  }
  function zShow(i) {
    zAt = (i + zList.length) % zList.length;
    var it = zList[zAt];
    zImg.src = it.src; zImg.alt = it.alt || ""; zStage.classList.remove("big");
    zCap.textContent = (it.alt || "") + (zList.length > 1 ? "  (" + (zAt + 1) + " of " + zList.length + ")" : "");
  }
  function zOpen(img) {
    if (!zoom) zBuild();
    var scope = img.closest("[role=dialog], dialog, main, body") || document.body;
    zList = [].filter.call(scope.querySelectorAll("img[src*='assets/']"), function (x) { return x.offsetParent !== null; });
    if (zList.indexOf(img) < 0) zList = [img];
    zFrom = img; zoom.classList.add("open"); zShow(zList.indexOf(img)); zoom.querySelector(".x").focus();
  }
  function zClose() { zoom.classList.remove("open"); if (zFrom && zFrom.focus) zFrom.focus({ preventScroll: true }); }
  K.zoomOpen = function () { return !!(zoom && zoom.classList.contains("open")); };
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && /assets\//.test(t.getAttribute("src") || "") && !t.closest("#kit-zoom") && !t.hasAttribute("data-nozoom")) { e.preventDefault(); e.stopPropagation(); zOpen(t); }
  }, true);
  document.addEventListener("keydown", function (e) {
    if (K.zoomOpen()) {
      if (e.key === "Escape") zClose(); else if (e.key === "ArrowRight") zShow(zAt + 1); else if (e.key === "ArrowLeft") zShow(zAt - 1); else return;
      e.preventDefault(); e.stopImmediatePropagation();
    } else if ((e.key === "Enter" || e.key === " ") && e.target.tagName === "IMG" && /assets\//.test(e.target.getAttribute("src") || "")) { e.preventDefault(); zOpen(e.target); }
  }, true);
  /* A mock that put a video file in an <img> gets a real player instead. */
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      [].forEach.call(m.addedNodes, function (n) {
        if (n.nodeType !== 1) return;
        var imgs = n.tagName === "IMG" ? [n] : [].slice.call(n.querySelectorAll ? n.querySelectorAll("img") : []);
        imgs.forEach(function (im) {
          if (/\.(mp4|mov|webm)$/i.test(im.getAttribute("src") || "")) {
            var v = K.el("video", { src: im.getAttribute("src"), controls: "", preload: "metadata", playsinline: "", style: "display:block;width:100%;height:auto;background:#000" });
            im.replaceWith(v);
          }
        });
      });
    });
  }).observe(document.documentElement, { childList: true, subtree: true });

  /* ---- Round two helpers ---- */
  /* What the tool looked like (screenshots and videos), as opposed to diagrams that explain it. */
  K.shots = function (p) { return (p.media || []).filter(function (m) { return m.type !== "diagram"; }); };
  K.cover = function (p) { var s = K.shots(p).filter(function (m) { return m.type === "shot"; }); return s[0] || null; };
  /* Emma's explanatory diagrams as data: simple ones first, then technical detail. */
  K.diagramsFor = function (p) {
    var all = window.DIAGRAMS || {}, rank = { simple: 0, detail: 1, overview: 2 };
    return Object.keys(all).map(function (k) { return all[k]; }).filter(function (d) { return d.project === p.id; })
      .sort(function (a, b) { return (rank[a.level] - rank[b.level]) || (a.sourceImage < b.sourceImage ? -1 : 1); });
  };
  K.overviewDiagram = function (id) { return (window.DIAGRAMS || {})[id] || null; };
  /* Draw one diagram as HTML. opts: { public: true (default) uses the public wording for exact figures } */
  K.diagramEl = function (d, opts) {
    if (window.DIAGRAM_RENDER) { try { return window.DIAGRAM_RENDER(d, opts || {}); } catch (e) { console.error("diagram", d && d.id, e); } }
    return K.mediaEl({ src: "assets/" + d.sourceImage, caption: d.title, type: "diagram" });
  };
  /* Split a long paragraph into sentences, for presentation only. The words are never changed. */
  K.sentences = function (text) { return String(text).split(/(?<=[.!?])\s+(?=[A-Z"“(])/); };
  /* The glossary entry for a concept tag, if Emma defined one. */
  K.define = function (term) {
    var t = String(term).toLowerCase();
    return D.glossary.filter(function (g) { var k = g.term.toLowerCase().replace(/\s*\(.*\)/, ""); return t.indexOf(k) >= 0 || k.indexOf(t) >= 0 || k.split(" / ").some(function (x) { return t.indexOf(x) >= 0; }); })[0] || null;
  };
  /* "AI when it runs?" derived from the kind: her thesis as data. */
  K.runsOnAI = function (p) { return { code: "No", tool: "No", ai: "Yes, checked by a person", adoption: "Not applicable" }[p.kind]; };

  window.KIT = K;
})();
