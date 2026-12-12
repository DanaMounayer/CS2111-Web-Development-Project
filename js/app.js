(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var R = window.RESTAURANTS || [];
  var byId = {}; R.forEach(function (r) { byId[r.id] = r; });
  var STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.8z"/></svg>';
  var HEART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.8 0 6 3.8 4.5 7.3C19.5 16.4 12 21 12 21z"/></svg>';

  var ratingBadge = function (r) {
    if (typeof r !== "number") return '<span class="rating fresh">New</span>';
    return '<span class="rating ' + (r >= 4 ? "hi" : "mid") + '" aria-label="Rated ' + r.toFixed(1) + ' out of 5">' + r.toFixed(1) + " " + STAR + "</span>";
  };
  var price = function (p) { return typeof p === "number" ? (p % 1 ? p.toFixed(1) : p) + " SAR" : "Ask at the window"; };

  /* ---------- Header ---------- */
  var toggle = $(".menu-toggle"), nav = $(".nav");
  if (toggle) toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  });
  var page = document.body.dataset.page;
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme picker (all pages) ---------- */
  var THEMES = [["sunset", "Sunset", "#f29a2e"], ["lagoon", "Lagoon", "#34d1bf"], ["berry", "Berry", "#ff7aa8"], ["lime", "Lime", "#c6f04f"]];
  var picker = document.createElement("div");
  picker.className = "theme-picker"; picker.setAttribute("role", "group"); picker.setAttribute("aria-label", "Colour theme");
  var curTheme = document.documentElement.dataset.theme || "sunset";
  picker.innerHTML = '<button type="button" class="theme-toggle" aria-expanded="false" aria-label="Change colour theme"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.9-.7-1.3-.7-2.2 0-.9.7-1.6 1.6-1.6H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7" r="1.2"/></svg></button><span>Colour</span>' + THEMES.map(function (t) {
    return '<button type="button" data-theme="' + t[0] + '" style="background:' + t[2] + '" aria-label="' + t[1] + ' theme" aria-pressed="' + (t[0] === curTheme) + '"></button>';
  }).join("");
  document.body.appendChild(picker);
  picker.addEventListener("click", function (e) {
    var tg = e.target.closest(".theme-toggle");
    if (tg) { var open = picker.classList.toggle("open"); tg.setAttribute("aria-expanded", String(open)); return; }
    var b = e.target.closest("[data-theme]"); if (!b) return;
    if (b.dataset.theme === "sunset") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = b.dataset.theme;
    store.set("otg-theme", b.dataset.theme === "sunset" ? null : b.dataset.theme);
    $$("button", picker).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
  });
  $$(".nav a").forEach(function (a) { if (a.dataset.page === page) a.setAttribute("aria-current", "page"); });

  /* ---------- Favorites ---------- */
  var favs = store.get("otg-favs", []);
  var isFav = function (id) { return favs.indexOf(id) > -1; };
  var toggleFav = function (id) {
    favs = isFav(id) ? favs.filter(function (f) { return f !== id; }) : favs.concat(id);
    store.set("otg-favs", favs);
  };

  /* ---------- Cities ---------- */
  var PIN = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  var cityList = function () {
    var n = {};
    R.forEach(function (r) { (r.cities || []).forEach(function (c) { n[c] = (n[c] || 0) + 1; }); });
    return Object.keys(n).sort(function (a, b) { return n[b] - n[a] || a.localeCompare(b); }).map(function (c) { return [c, n[c]]; });
  };

  /* ---------- Cards + menu dialog ---------- */
  var card = function (r) {
    var cat = (window.CATEGORIES[r.category] || {}).name || "";
    return '<article class="card">' +
      '<div class="card-img"><img src="' + esc(r.image) + '" alt="' + esc(r.name) + '" loading="lazy">' +
        '<span class="card-tag">' + esc(cat) + "</span>" +
        '<button type="button" class="fav" data-fav="' + r.id + '" aria-pressed="' + isFav(r.id) + '" aria-label="Save ' + esc(r.name) + ' to favourites">' + HEART + "</button>" +
      "</div>" +
      '<div class="card-body">' +
        '<div class="card-title"><h3>' + esc(r.name) + "</h3>" + ratingBadge(r.rating) + "</div>" +
        (r.cities ? '<p class="card-cities">' + PIN + r.cities.slice(0, 2).map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") +
          (r.cities.length > 2 ? '<span title="' + esc(r.cities.slice(2).join(", ")) + '">+' + (r.cities.length - 2) + "</span>" : "") + "</p>" : "") +
        "<p>" + esc(r.tagline) + "</p>" +
        '<div class="card-foot"><button type="button" class="btn btn-primary" data-menu="' + r.id + '">View menu</button>' +
          '<span class="note">' + (r.menu.length ? r.menu.length + " items" : "Menu coming soon") + "</span></div>" +
      "</div></article>";
  };

  var dialog = $("#menu-dialog");
  var openMenu = function (id) {
    var r = byId[id]; if (!r || !dialog) return;
    var item = function (m) {
      return "<li><div><strong>" + esc(m.name) + "</strong>" + (m.isNew ? '<span class="new">New</span>' : "") +
        (m.desc ? "<small>" + esc(m.desc) + "</small>" : "") + '</div><span class="price">' + price(m.price) + "</span></li>";
    };
    var sections = [];
    r.menu.forEach(function (m) {
      var last = sections[sections.length - 1];
      if (!last || last.name !== (m.section || "")) sections.push(last = { name: m.section || "", items: [] });
      last.items.push(m);
    });
    var items = r.menu.length
      ? sections.map(function (s) {
          return (s.name ? '<h4 class="menu-section">' + esc(s.name) + "</h4>" : "") + '<ul class="menu-list">' + s.items.map(item).join("") + "</ul>";
        }).join("")
      : '<p class="menu-empty">We haven\'t added this menu yet. Check back soon.</p>';
    $(".menu-head img", dialog).src = r.image;
    $(".menu-head img", dialog).alt = r.name;
    $(".menu-body", dialog).innerHTML =
      "<h3>" + esc(r.name) + "</h3>" +
      '<p class="menu-meta">' + ratingBadge(r.rating) + "<span>" + esc((window.CATEGORIES[r.category] || {}).name) + "</span></p>" +
      (r.where ? '<p class="menu-where">' + esc(r.where) + "</p>" : "") +
      items +
      (r.source ? '<p class="menu-source">' + esc(r.source) + "</p>" : "") +
      '<p style="margin-top:1.1rem"><a class="btn btn-ghost" href="reviews.html?restaurant=' + r.id + '#write">Review ' + esc(r.name) + "</a></p>";
    if (typeof dialog.showModal === "function") dialog.showModal();
  };
  if (dialog) {
    $(".close", dialog).addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  }
  document.addEventListener("click", function (e) {
    var m = e.target.closest("[data-menu]"); if (m) { openMenu(m.dataset.menu); return; }
    var f = e.target.closest("[data-fav]");
    if (f) {
      toggleFav(f.dataset.fav);
      $$('[data-fav="' + f.dataset.fav + '"]').forEach(function (b) { b.setAttribute("aria-pressed", String(isFav(f.dataset.fav))); });
      if (page === "drive-thrus" && state.favs) render();
    }
  });

  /* ---------- Home ---------- */
  if (page === "home") {
    $("#specialties").innerHTML = (window.SPECIALTIES || []).map(function (s) {
      return '<article class="special"><img src="' + esc(s.image) + '" alt="' + esc(s.name) + '" loading="lazy"><div><h3>' +
        esc(s.name) + "</h3>" + (s.place ? "<p>" + esc(s.place) + "</p>" : "") + "</div></article>";
    }).join("");
    $$("[data-count]").forEach(function (el) {
      var n = R.filter(function (r) { return r.category === el.dataset.count; }).length;
      el.textContent = n + " drive-thrus";
    });
    /* rotating word */
    var words = ["drive-thru", "burger", "latte", "cookie", "pizza", "wings", "karak"], wi = 0, word = $(".rotator-word");
    if (word && !reduced) setInterval(function () {
      word.classList.remove("in"); word.classList.add("out");
      setTimeout(function () { wi = (wi + 1) % words.length; word.textContent = words[wi]; word.classList.remove("out"); word.classList.add("in"); }, 340);
    }, 2600);
    $("#hero-count").textContent = R.length;

    /* card stage */
    var featured = R.filter(function (r) { return r.image; }).sort(function (a, b) { return (b.rating || 4.5) - (a.rating || 4.5); }).slice(0, 8);
    var stage = $("#stage-cards"), dots = $("#stage-dots"), cur = 0, timer;
    stage.innerHTML = featured.map(function (r, i) {
      return '<figure class="stage-card" data-menu="' + r.id + '" data-i="' + i + '"><img src="' + esc(r.image) + '" alt="' + esc(r.name) + '"' + (i > 2 ? ' loading="lazy"' : "") + '>' +
        "<figcaption><span><b>" + esc(r.name) + "</b><small>" + esc((window.CATEGORIES[r.category] || {}).name) + "</small></span>" + ratingBadge(r.rating) + "</figcaption></figure>";
    }).join("");
    dots.innerHTML = featured.map(function (r, i) { return '<button type="button" role="tab" aria-label="' + esc(r.name) + '" data-go="' + i + '"></button>'; }).join("");
    var place = function () {
      var n = featured.length;
      $$(".stage-card", stage).forEach(function (c, i) {
        var d = (i - cur + n) % n; if (d > n / 2) d -= n;
        c.dataset.pos = Math.abs(d) <= 2 ? String(d) : "far";
        c.setAttribute("aria-hidden", String(d !== 0));
      });
      $$("button", dots).forEach(function (b, i) { b.setAttribute("aria-selected", String(i === cur)); });
    };
    var go = function (i) { cur = (i + featured.length) % featured.length; place(); };
    var play = function () { clearInterval(timer); if (!reduced) timer = setInterval(function () { go(cur + 1); }, 3400); };
    dots.addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (b) { go(+b.dataset.go); play(); } });
    stage.addEventListener("click", function (e) {
      var c = e.target.closest(".stage-card"); if (!c) return;
      if (c.dataset.pos !== "0") { e.stopPropagation(); go(+c.dataset.i); play(); }
    }, true);
    $("#hero-stage").addEventListener("mouseenter", function () { clearInterval(timer); });
    $("#hero-stage").addEventListener("mouseleave", play);
    place(); play();

    /* marquee */
    var chip = function (r) {
      return '<a class="chip-place" href="drive-thrus.html?q=' + encodeURIComponent(r.name) + '"><img src="' + esc(r.image) + '" alt="" loading="lazy">' + esc(r.name) +
        " <span>" + (r.rating ? r.rating.toFixed(1) + " ★" : "New") + "</span></a>";
    };
    var half = Math.ceil(R.length / 2), ra = R.slice(0, half), rb = R.slice(half);
    $("#marquee-a").innerHTML = ra.concat(ra).map(chip).join("");
    $("#marquee-b").innerHTML = rb.concat(rb).map(chip).join("");
    $$(".marquee-row a").forEach(function (a, i) { if (i >= half) a.setAttribute("tabindex", "-1"); });

    var top = R.slice().sort(function (a, b) { return (b.rating || 0) - (a.rating || 0); }).slice(0, 3);
    $("#top-rated").innerHTML = top.map(card).join("");
    $("#stat-places").textContent = R.length;
    $("#stat-items").textContent = R.reduce(function (n, r) { return n + r.menu.length; }, 0);
    if ($("#stat-cities")) $("#stat-cities").textContent = cityList().length;
    $("#hero-search").addEventListener("submit", function (e) {
      e.preventDefault();
      var q = $("#hero-q").value.trim();
      location.href = "drive-thrus.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  }

  /* ---------- Drive-thrus ---------- */
  var state = { cat: "all", city: "all", q: "", sort: "rating", favs: false };
  var render = function () {};
  if (page === "drive-thrus") {
    var params = new URLSearchParams(location.search);
    state.cat = params.get("category") || "all";
    state.q = params.get("q") || "";
    state.city = params.get("city") || "all";
    var cityRow = $("#cities");
    cityRow.innerHTML = [["all", R.length]].concat(cityList()).map(function (c) {
      return '<button type="button" class="city" data-city="' + esc(c[0]) + '" aria-pressed="' + (state.city === c[0]) + '">' +
        (c[0] === "all" ? "All cities" : PIN + esc(c[0])) + ' <span class="n">' + c[1] + "</span></button>";
    }).join("");
    cityRow.addEventListener("click", function (e) {
      var b = e.target.closest(".city"); if (!b) return;
      state.city = b.dataset.city;
      $$(".city", cityRow).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      var u = new URL(location.href);
      if (state.city === "all") u.searchParams.delete("city"); else u.searchParams.set("city", state.city);
      history.replaceState(null, "", u);
      render();
    });
    var chips = $("#chips"), grid = $("#grid"), q = $("#q"), sort = $("#sort");
    q.value = state.q;
    var cats = [["all", "All"]].concat(Object.keys(window.CATEGORIES).map(function (k) { return [k, window.CATEGORIES[k].name]; }));
    chips.innerHTML = cats.map(function (c) {
      var n = c[0] === "all" ? R.length : R.filter(function (r) { return r.category === c[0]; }).length;
      return '<button type="button" class="chip" data-cat="' + c[0] + '" aria-pressed="' + (state.cat === c[0]) + '">' + esc(c[1]) + ' <span class="n">' + n + "</span></button>";
    }).join("") + '<button type="button" class="chip" id="fav-chip" aria-pressed="false">' + HEART.replace('width="', 'width="') + " Saved</button>";
    $("#fav-chip svg").setAttribute("width", "16"); $("#fav-chip svg").setAttribute("height", "16");

    render = function () {
      var term = state.q.toLowerCase();
      var list = R.filter(function (r) {
        if (state.cat !== "all" && r.category !== state.cat) return false;
        if (state.city !== "all" && (r.cities || []).indexOf(state.city) < 0) return false;
        if (state.favs && !isFav(r.id)) return false;
        if (!term) return true;
        var hay = [r.name, r.tagline, r.where || ""].concat(r.cities || []).concat(r.menu.map(function (m) { return m.name + " " + (m.desc || ""); })).join(" ").toLowerCase();
        return hay.indexOf(term) > -1;
      });
      list.sort(state.sort === "name"
        ? function (a, b) { return a.name.localeCompare(b.name); }
        : function (a, b) { return (b.rating || 0) - (a.rating || 0); });
      grid.innerHTML = list.length ? list.map(card).join("")
        : '<p class="empty">' + (state.favs ? "No saved drive-thrus yet. Tap the heart on any card to save it." : state.q ? 'Nothing matches "' + esc(state.q) + '". Try another dish or choose All.' : "No drive-thrus here yet for this filter. Try another city.") + "</p>";
      $("#result-count").textContent = list.length + (list.length === 1 ? " drive-thru" : " drive-thrus");
    };
    chips.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      if (b.id === "fav-chip") { state.favs = !state.favs; b.setAttribute("aria-pressed", String(state.favs)); }
      else {
        state.cat = b.dataset.cat;
        $$(".chip[data-cat]", chips).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      }
      render();
    });
    q.addEventListener("input", function () { state.q = q.value.trim(); render(); });
    sort.addEventListener("change", function () { state.sort = sort.value; render(); });
    render();
  }

  /* ---------- Reviews ---------- */
  if (page === "reviews") {
    var mine = store.get("otg-reviews", []);
    var list = $("#review-list"), select = $("#r-place");
    select.innerHTML = '<option value="">Choose a drive-thru</option>' + R.map(function (r) { return '<option value="' + r.id + '">' + esc(r.name) + "</option>"; }).join("");
    var pre = new URLSearchParams(location.search).get("restaurant");
    if (pre && byId[pre]) select.value = pre;

    var renderReviews = function () {
      var all = mine.map(function (r) { r.mine = true; return r; }).concat(window.REVIEWS || []);
      list.innerHTML = all.map(function (r, i) {
        var place = byId[r.restaurant];
        var initials = r.name.split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
        return '<article class="review" data-reveal style="--d:' + (i % 4) * 0.07 + 's">' +
          '<header><span class="r-avatar" aria-hidden="true">' + esc(initials) + "</span><span><b>" + esc(r.name) + "</b>" + (r.mine ? '<span class="mine">Your review</span>' : "") +
          '<span class="stars" aria-label="' + r.stars + ' out of 5 stars">' + "★★★★★".slice(0, r.stars) + '<span class="dim">' + "★★★★★".slice(r.stars) + "</span></span></span></header>" +
          "<blockquote>" + esc(r.text) + "</blockquote>" +
          (place ? '<a class="r-place" href="drive-thrus.html?q=' + encodeURIComponent(place.name) + '"><img src="' + esc(place.image) + '" alt="" loading="lazy">' + esc(place.name) + "</a>" : "") +
          "</article>";
      }).join("");
      var avg = all.reduce(function (s, r) { return s + r.stars; }, 0) / all.length;
      $("#avg").textContent = avg.toFixed(1);
      $("#ring").style.setProperty("--p", (avg / 5 * 100).toFixed(1));
      $("#bars").innerHTML = [5, 4, 3, 2, 1].map(function (n) {
        var c = all.filter(function (r) { return r.stars === n; }).length;
        return '<div class="bar"><span>' + n + ' ★</span><i><b style="width:' + (c / all.length * 100) + '%"></b></i><span>' + c + "</span></div>";
      }).join("");
      if (window.revealAll) window.revealAll(list);
      $("#avg-count").textContent = "Average from " + all.length + " review" + (all.length === 1 ? "" : "s");
    };

    var form = $("#review-form");
    var check = function (el, ok, msg) {
      el.setAttribute("aria-invalid", String(!ok));
      $("#" + el.id + "-err").textContent = ok ? "" : msg;
      return ok;
    };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#r-name"), text = $("#r-text"), star = $('input[name="stars"]:checked', form);
      var ok = [
        check(name, name.value.trim().length > 1, "Please enter your name."),
        check(select, !!select.value, "Please choose a drive-thru."),
        check(text, text.value.trim().length >= 10, "Please write at least 10 characters.")
      ].every(Boolean);
      $("#r-stars-err").textContent = star ? "" : "Please choose a star rating.";
      if (!ok || !star) return;
      mine.unshift({ name: name.value.trim(), restaurant: select.value, stars: Number(star.value), text: text.value.trim() });
      store.set("otg-reviews", mine);
      form.reset();
      $("#review-ok").hidden = false;
      renderReviews();
      list.firstElementChild.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    renderReviews();
  }

  /* ---------- Contact ---------- */
  if (page === "contact") {
    var cform = $("#contact-form");
    var rules = [
      ["c-name", function (v) { return v.length > 1; }, "Name is required."],
      ["c-email", function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, "Please enter a valid email address."],
      ["c-subject", function (v) { return v.length > 1; }, "Subject is required."],
      ["c-message", function (v) { return v.length >= 10; }, "Please write at least 10 characters."]
    ];
    cform.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = rules.map(function (r) {
        var el = $("#" + r[0]), good = r[1](el.value.trim());
        el.setAttribute("aria-invalid", String(!good));
        $("#" + r[0] + "-err").textContent = good ? "" : r[2];
        return good;
      }).every(Boolean);
      if (!ok) { $('[aria-invalid="true"]', cform).focus(); return; }
      var body = $("#c-message").value.trim() + "\n\n" + $("#c-name").value.trim() + " (" + $("#c-email").value.trim() + ")";
      location.href = "mailto:OntheGo@gmail.com?subject=" + encodeURIComponent($("#c-subject").value.trim()) + "&body=" + encodeURIComponent(body);
      $("#contact-ok").hidden = false;
    });
  }
  /* ---------- Scroll reveal + count-up ---------- */
  var countUp = function (el) {
    var to = parseInt(el.textContent, 10); if (!to || reduced) return;
    var t0 = null;
    var step = function (t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        if (en.target.matches(".stat strong")) countUp(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    $$("[data-reveal]").forEach(function (el, i) { if (el.closest(".hero, .page-hero")) el.style.setProperty("--d", (i * 0.09) + "s"); io.observe(el); });
    window.revealAll = function (root) { $$("[data-reveal]:not(.is-in)", root).forEach(function (el) { io.observe(el); }); };
    $$(".stat strong").forEach(function (el) { io.observe(el); });
    $$("#specialties .special, #top-rated .card").forEach(function (el, i) { el.setAttribute("data-reveal", ""); el.style.setProperty("--d", (i % 6) * 0.08 + "s"); io.observe(el); });
  } else {
    $$("[data-reveal]").forEach(function (el) { el.classList.add("is-in"); });
  }
})();
