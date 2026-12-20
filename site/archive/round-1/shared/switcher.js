/* Review bar shown on every mock. Not part of any design. [ and ] step through, G opens the wall, H hides the bar. */
(function () {
  var list = window.MOCKS || [];
  var here = location.pathname.split("/").pop();
  var i = list.findIndex(function (m) { return m.file === here; });
  if (i < 0) return;
  var m = list[i], prev = list[(i + list.length - 1) % list.length], next = list[(i + 1) % list.length];
  var key = "emma-mock-notes";
  var notes = {};
  try { notes = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) {}
  var mine = notes[m.n] || { stars: 0, text: "" };

  var host = document.createElement("div");
  host.id = "review-bar";
  var root = host.attachShadow({ mode: "open" });
  root.innerHTML =
    '<style>' +
    ':host{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147483000;font:13px/1.2 ui-sans-serif,system-ui,-apple-system,"Helvetica Neue",sans-serif;color:#f4f1ea}' +
    '.bar{display:flex;align-items:center;gap:2px;background:#16140f;border:1px solid #3a352b;border-radius:999px;padding:4px;box-shadow:0 8px 30px rgba(0,0,0,.35)}' +
    'a,button{all:unset;cursor:pointer;padding:8px 12px;border-radius:999px;white-space:nowrap}' +
    'a:hover,button:hover{background:#2b271f}a:focus-visible,button:focus-visible{outline:2px solid #e8c46a}' +
    '.name{white-space:nowrap;padding:8px 12px;font-variant-numeric:tabular-nums}.name b{font-weight:600}.name span{opacity:.6}' +
    '.stars button{padding:8px 3px;opacity:.35}.stars button.on{opacity:1;color:#e8c46a}' +
    '.panel{position:absolute;bottom:52px;left:50%;transform:translateX(-50%);width:min(420px,90vw);background:#16140f;border:1px solid #3a352b;border-radius:14px;padding:12px;display:none}' +
    '.panel.open{display:block}.panel p{margin:0 0 8px;opacity:.7}' +
    'textarea{width:100%;box-sizing:border-box;min-height:110px;background:#0e0d0a;color:inherit;border:1px solid #3a352b;border-radius:8px;padding:8px;font:inherit;line-height:1.4;resize:vertical}' +
    '.sep{width:1px;height:18px;background:#3a352b;margin:0 4px}' +
    '@media (max-width:640px){.stars,.sep{display:none}.name{max-width:38vw;overflow:hidden;text-overflow:ellipsis}a,button{padding:8px 9px}}' +
    '</style>' +
    '<div class="panel" part="panel"><p class="idea">' + m.idea + '</p><textarea placeholder="What works, what does not. Saved in this browser."></textarea></div>' +
    '<div class="bar">' +
    '<a href="' + prev.file + '" title="Previous ( [ )">←</a>' +
    '<div class="name"><b>' + String(m.n).padStart(2, "0") + '</b> <span>/ ' + list.length + '</span> &nbsp;' + m.name + '</div>' +
    '<a href="' + next.file + '" title="Next ( ] )">→</a><div class="sep"></div>' +
    '<div class="stars">' + [1, 2, 3, 4, 5].map(function (s) { return '<button data-s="' + s + '" title="' + s + ' of 5">★</button>'; }).join("") + '</div>' +
    '<button class="note" title="Notes (N)">Notes</button>' +
    '<a href="index.html" title="All twelve (G)">All 12</a>' +
    '<button class="hide" title="Hide (H)">×</button>' +
    '</div>';
  document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(host); });
  if (document.body) document.body.appendChild(host);

  var ta = root.querySelector("textarea"), panel = root.querySelector(".panel");
  ta.value = mine.text;
  function save() { notes[m.n] = mine; try { localStorage.setItem(key, JSON.stringify(notes)); } catch (e) {} }
  function paint() { root.querySelectorAll(".stars button").forEach(function (b) { b.classList.toggle("on", +b.dataset.s <= mine.stars); }); }
  paint();
  root.querySelectorAll(".stars button").forEach(function (b) {
    b.addEventListener("click", function () { mine.stars = mine.stars === +b.dataset.s ? 0 : +b.dataset.s; paint(); save(); });
  });
  ta.addEventListener("input", function () { mine.text = ta.value; save(); });
  root.querySelector(".note").addEventListener("click", function () { panel.classList.toggle("open"); if (panel.classList.contains("open")) ta.focus(); });
  root.querySelector(".hide").addEventListener("click", function () { host.style.display = "none"; });
  document.addEventListener("keydown", function (e) {
    var t = e.composedPath()[0];
    if (t && (t.tagName === "TEXTAREA" || t.tagName === "INPUT" || t.isContentEditable)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "[") location.href = prev.file;
    else if (e.key === "]") location.href = next.file;
    else if (e.key === "g" || e.key === "G") location.href = "index.html";
    else if (e.key === "h" || e.key === "H") host.style.display = host.style.display === "none" ? "" : "none";
    else if (e.key === "n" || e.key === "N") { e.preventDefault(); panel.classList.toggle("open"); if (panel.classList.contains("open")) ta.focus(); }
  });
})();
