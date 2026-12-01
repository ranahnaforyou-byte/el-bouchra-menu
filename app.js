/* Restaurant El Bouchra — menu renderer. Reads window.EL_BOUCHRA from data/menu.js. */
(function () {
  "use strict";

  var data = window.EL_BOUCHRA || { restaurant: {}, menu: [] };
  var R = data.restaurant || {};
  var menu = Array.isArray(data.menu) ? data.menu : [];

  var $ = function (sel) { return document.querySelector(sel); };
  var main = $("#menu"), tabsEl = $("#tabs"), q = $("#q"), clearBtn = $("#clear"), emptyEl = $("#empty"), controls = $("#controls");

  // ---------- helpers ----------
  var nf = (window.Intl && Intl.NumberFormat) ? new Intl.NumberFormat("fr-FR") : null;
  function formatNumber(n) {
    // fr-FR uses a narrow no-break space for thousands; keep it but make sure it never wraps.
    return nf ? nf.format(n).replace(/\s/g, " ") : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] == null || attrs[k] === false) return;
      if (k === "text") node.textContent = attrs[k];
      else if (k === "className") node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return node;
  }
  function normalize(s) {
    return String(s || "")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")        // Latin accents
      .replace(/[ً-ٰٟـ]/g, "")              // Arabic diacritics + tatweel
      .replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/œ/gi, "oe").toLowerCase().trim();
  }
  function isVisible(item) {
    return item && item.displayToCustomers !== false && item.status !== "needs-confirmation" && typeof item.price === "number";
  }
  function priceNode(item, cls) {
    var p = el("p", { className: cls, dir: "ltr" }, [formatNumber(item.price)]);
    p.appendChild(el("small", { text: item.currency || "DA" }));
    p.setAttribute("aria-label", item.price + " dinars");
    return p;
  }
  function searchText(item, group, cat) {
    var parts = [];
    [item.name, item.description, group.title, cat.title].forEach(function (o) {
      if (o) Object.keys(o).forEach(function (k) { parts.push(o[k]); });
    });
    if (item.includes) parts = parts.concat(item.includes);
    if (item.sourceName) parts.push(item.sourceName);
    return normalize(parts.join(" "));
  }

  // ---------- header + contact from data ----------
  if (R.name) {
    if (R.name.fr) $("#brand-name").textContent = R.name.fr;
    if (R.name.ar) $("#brand-ar").textContent = R.name.ar;
  }
  if (R.tagline && R.tagline.ar) $("#brand-tagline").textContent = R.tagline.ar;
  if (R.location && R.location.ar) $("#brand-loc").textContent = R.location.ar;
  if (R.phoneE164) $("#call").href = "tel:" + R.phoneE164;
  if (R.phoneDisplay) $("#call-label").textContent = R.phoneDisplay;
  if (R.whatsappUrl) $("#wa").href = R.whatsappUrl; else $("#wa").hidden = true;
  if (R.social && R.social.handle) {
    var line = $("#handle-line");
    var ig = R.social.instagramUrl;
    line.appendChild(document.createTextNode("Instagram · "));
    line.appendChild(ig ? el("a", { href: ig, target: "_blank", rel: "noopener", text: R.social.handle }) : el("span", { text: R.social.handle }));
  }

  // ---------- render ----------
  var records = []; // { li, text, groupEl, sectionEl }
  var sections = [];

  menu.forEach(function (cat) {
    var section = el("section", { className: "section", id: "cat-" + cat.id, "aria-labelledby": "h-" + cat.id });
    var head = el("div", { className: "section__head" }, [
      el("h2", { className: "section__title", id: "h-" + cat.id, text: (cat.title && cat.title.fr) || cat.id }),
      cat.title && cat.title.ar ? el("p", { className: "section__ar", lang: "ar", dir: "rtl", text: cat.title.ar }) : null
    ]);
    section.appendChild(head);
    var visibleInCat = 0;

    (cat.groups || []).forEach(function (group) {
      var items = (group.items || []).filter(isVisible);
      if (!items.length) return;
      var isCombo = items.some(function (i) { return Array.isArray(i.includes); });
      var gEl = el("div", { className: "group", id: "grp-" + group.id });
      var gt = group.title || {};
      var title = el("h3", { className: "group__title" }, [el("span", { text: gt.fr || "" })]);
      if (gt.ar && gt.ar !== gt.fr) {
        title.appendChild(el("span", { "aria-hidden": "true", text: "·" }));
        title.appendChild(el("span", { lang: "ar", dir: "rtl", text: gt.ar }));
      }
      gEl.appendChild(title);
      var list = el("ul", { className: isCombo ? "combos" : "list", role: "list" });

      items.forEach(function (item) {
        var name = (item.name && (item.name.fr || item.name.en || item.name.ar)) || item.id;
        var li;
        if (Array.isArray(item.includes)) {
          li = el("li", { className: "combo" + (item.available === false ? " dish--off" : "") }, [
            el("span", { className: "combo__badge", "aria-hidden": "true", text: item.badge || "" }),
            el("div", { className: "combo__body" }, [
              el("p", { className: "combo__name", text: name }),
              el("ul", { className: "combo__items" }, item.includes.map(function (x) { return el("li", { text: x }); }))
            ]),
            priceNode(item, "combo__price")
          ]);
        } else {
          var nameEl = el("h4", { className: "dish__name", text: name });
          if (item.flag === "it") nameEl.appendChild(el("span", { className: "dish__flag", role: "img", "aria-label": "Recette italienne" }));
          var body = el("div", { className: "dish__body" }, [
            el("div", { className: "dish__line" }, [nameEl, el("span", { className: "dish__leader", "aria-hidden": "true" }), priceNode(item, "dish__price")]),
            item.name && item.name.ar && item.name.fr ? el("p", { className: "dish__ar", lang: "ar", dir: "rtl", text: item.name.ar }) : null,
            item.description && item.description.fr ? el("p", { className: "dish__ar", text: item.description.fr }) : null,
            item.available === false ? el("span", { className: "dish__off", text: "Indisponible · غير متوفر" }) : null
          ]);
          li = el("li", { className: "dish" + (item.available === false ? " dish--off" : "") }, [body]);
        }
        list.appendChild(li);
        records.push({ li: li, text: searchText(item, group, cat), groupEl: gEl, sectionEl: section, nameEl: li.querySelector(".dish__name, .combo__items"), name: name });
        visibleInCat++;
      });
      gEl.appendChild(list);
      section.appendChild(gEl);
    });

    if (!visibleInCat) return;
    main.appendChild(section);

    var btn = el("button", { className: "tab", type: "button", "data-target": section.id, "aria-controls": section.id }, [
      el("span", { text: (cat.title && cat.title.fr) || cat.id }),
      cat.title && cat.title.ar ? el("span", { lang: "ar", dir: "rtl", text: cat.title.ar }) : null
    ]);
    btn.addEventListener("click", function () { goTo(section, btn); });
    tabsEl.appendChild(el("li", null, [btn]));
    sections.push({ section: section, btn: btn });
  });

  // ---------- sticky offset + active tab ----------
  function stickyH() { return controls.getBoundingClientRect().height; }
  function setStickyVar() { document.documentElement.style.setProperty("--sticky-h", (stickyH() + 8) + "px"); }
  setStickyVar();
  window.addEventListener("resize", setStickyVar);

  var lockUntil = 0;
  function setActive(btn) {
    sections.forEach(function (s) { s.btn.setAttribute("aria-current", s.btn === btn ? "true" : "false"); });
    if (btn) {
      var nav = tabsEl.parentElement;
      var left = btn.offsetLeft - (nav.clientWidth - btn.offsetWidth) / 2;
      nav.scrollTo({ left: Math.max(0, left), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }
  function goTo(section, btn) {
    setActive(btn);
    lockUntil = Date.now() + 900;
    section.scrollIntoView({ block: "start" });
  }
  function onScroll() {
    controls.classList.toggle("is-stuck", controls.getBoundingClientRect().top <= 0 && window.scrollY > 10);
    if (Date.now() < lockUntil) return;
    var line = stickyH() + 24, current = null;
    sections.forEach(function (s) {
      if (!s.section.hidden && s.section.getBoundingClientRect().top <= line) current = s;
    });
    if (!current) current = sections.filter(function (s) { return !s.section.hidden; })[0];
    // at the very bottom, highlight the last visible section
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      var vis = sections.filter(function (s) { return !s.section.hidden; });
      current = vis[vis.length - 1] || current;
    }
    if (current && current.btn.getAttribute("aria-current") !== "true") setActive(current.btn);
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; onScroll(); }); }
  }, { passive: true });
  onScroll();

  // ---------- search ----------
  function applySearch() {
    var term = normalize(q.value);
    clearBtn.hidden = !q.value;
    var tokens = term.split(/\s+/).filter(Boolean);
    var groupsShown = new Set(), sectionsShown = new Set();
    records.forEach(function (r) {
      var hit = !tokens.length || tokens.every(function (t) { return r.text.indexOf(t) !== -1; });
      r.li.hidden = !hit;
      if (hit) { groupsShown.add(r.groupEl); sectionsShown.add(r.sectionEl); }
    });
    records.forEach(function (r) { r.groupEl.hidden = !groupsShown.has(r.groupEl); });
    sections.forEach(function (s) {
      s.section.hidden = !sectionsShown.has(s.section);
      s.btn.disabled = s.section.hidden;
    });
    emptyEl.hidden = sectionsShown.size > 0;
    onScroll();
  }
  q.addEventListener("input", applySearch);
  q.addEventListener("keydown", function (e) { if (e.key === "Escape") { q.value = ""; applySearch(); } });
  clearBtn.addEventListener("click", function () { q.value = ""; applySearch(); q.focus(); });
})();
