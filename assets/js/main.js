(function () {
  "use strict";

  var pageLang = document.documentElement.lang;
  var store = {
    get: function () { try { return localStorage.getItem("liva-lang"); } catch (e) { return null; } },
    set: function (v) { try { localStorage.setItem("liva-lang", v); } catch (e) { /* ignore */ } }
  };

  /* ---------- Language links: remember the choice ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (a) {
    a.addEventListener("click", function () { store.set(a.getAttribute("data-lang")); });
  });

  /* ---------- Suggest the visitor's language (no automatic redirect) ---------- */
  (function () {
    var data = document.getElementById("lang-suggest");
    if (!data || store.get()) return;
    var map;
    try { map = JSON.parse(data.textContent); } catch (e) { return; }
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    var want = null;
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).toLowerCase().slice(0, 2);
      if (code === pageLang) return;
      if (map[code]) { want = code; break; }
    }
    if (!want) return;
    var s = map[want];
    var bar = document.createElement("div");
    bar.className = "lang-suggest";
    bar.setAttribute("lang", want);
    bar.setAttribute("dir", want === "ar" ? "rtl" : "ltr");
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", s.text);
    var p = document.createElement("p");
    p.textContent = s.text + " ";
    var go = document.createElement("a");
    go.href = s.href;
    go.textContent = s.go;
    go.addEventListener("click", function () { store.set(want); });
    p.appendChild(go);
    var close = document.createElement("button");
    close.type = "button";
    close.setAttribute("aria-label", s.close);
    close.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    close.addEventListener("click", function () { store.set(pageLang); bar.remove(); });
    bar.appendChild(p);
    bar.appendChild(close);
    document.body.insertBefore(bar, document.body.firstChild.nextSibling);
  })();

  /* ---------- Header dropdown menus ---------- */
  (function () {
    var btns = document.querySelectorAll(".nav-btn");
    if (!btns.length) return;
    var closeAll = function (except) {
      Array.prototype.forEach.call(btns, function (b) { if (b !== except) b.setAttribute("aria-expanded", "false"); });
    };
    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = b.getAttribute("aria-expanded") === "true";
        closeAll(b);
        b.setAttribute("aria-expanded", open ? "false" : "true");
      });
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".subnav")) closeAll();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var open = document.querySelector('.nav-btn[aria-expanded="true"]');
      if (open) { closeAll(); open.focus(); }
    });
    document.addEventListener("focusin", function (e) {
      if (!e.target.closest || !e.target.closest(".nav-item")) closeAll();
    });
    // Mobilde menü yatay kayınca açık panel yerinde kalmasın.
    var nav = document.querySelector(".nav");
    if (nav) nav.addEventListener("scroll", function () { closeAll(); }, { passive: true });
  })();

  /* ---------- Product gallery ---------- */
  var main = document.getElementById("pd-main");
  if (main) {
    Array.prototype.forEach.call(document.querySelectorAll(".pd-thumbs button"), function (b, i, all) {
      b.addEventListener("click", function () {
        var set = b.getAttribute("data-srcset");
        if (set) main.srcset = set; else main.removeAttribute("srcset");
        main.src = b.getAttribute("data-src");
        Array.prototype.forEach.call(all, function (x) { x.setAttribute("aria-current", x === b ? "true" : "false"); });
      });
    });
  }

  /* ---------- Banner slider ---------- */
  var slider = document.getElementById("slider");
  if (slider) {
    var track = document.getElementById("slides");
    var slides = track.querySelectorAll(".slide");
    var dotsBox = document.getElementById("dots");
    var label = slider.getAttribute("data-slide-label") || "";
    var active = 0;
    var timer = null;
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var updateDots = function () {
      Array.prototype.forEach.call(dotsBox.children, function (d, j) {
        d.setAttribute("aria-current", j === active ? "true" : "false");
      });
    };
    var goTo = function (i) {
      active = (i + slides.length) % slides.length;
      track.scrollTo({ left: track.clientWidth * active, behavior: reduceMotion ? "auto" : "smooth" });
      updateDots();
    };
    var restart = function () {
      if (timer) clearInterval(timer);
      if (reduceMotion) return;
      timer = setInterval(function () { goTo(active + 1); }, 5000);
    };
    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };

    Array.prototype.forEach.call(slides, function (s, i) {
      var d = document.createElement("button");
      d.type = "button";
      d.setAttribute("aria-label", label + " " + (i + 1));
      d.addEventListener("click", function () { goTo(i); restart(); });
      dotsBox.appendChild(d);
    });
    updateDots();

    Array.prototype.forEach.call(slider.querySelectorAll(".arrow"), function (b) {
      b.addEventListener("click", function () { goTo(active + Number(b.getAttribute("data-dir"))); restart(); });
    });

    var scrollEnd;
    track.addEventListener("scroll", function () {
      clearTimeout(scrollEnd);
      scrollEnd = setTimeout(function () {
        var i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== active) { active = i; updateDots(); }
      }, 80);
    });

    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", restart);
    slider.addEventListener("focusin", stop);
    slider.addEventListener("focusout", restart);
    window.addEventListener("resize", function () { track.scrollLeft = track.clientWidth * active; });
    restart();
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
