(function () {
  var root = document.documentElement;
  var btn = document.querySelector(".theme-toggle");
  var dark = function () {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  };
  var sync = function () {
    var txt = dark() ? "Light mode" : "Dark mode";
    btn.querySelector(".label").textContent = txt;
    btn.setAttribute("aria-label", "Switch to " + txt.toLowerCase());
  };
  btn.addEventListener("click", function () {
    var next = dark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    sync();
  });
  sync();

  // Compact menu (tablet and phone).
  var header = document.querySelector(".site-header");
  var menuBtn = header && header.querySelector(".menu-toggle");
  if (menuBtn) {
    var setMenu = function (open, returnFocus) {
      header.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) { var first = header.querySelector("nav a"); if (first) first.focus(); }
      else if (returnFocus) menuBtn.focus();
    };
    menuBtn.addEventListener("click", function () { setMenu(!header.classList.contains("menu-open")); });
    header.querySelector("nav").addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("click", function (e) {
      if (header.classList.contains("menu-open") && !header.contains(e.target)) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("menu-open")) setMenu(false, true);
    });
    matchMedia("(min-width: 62.01rem)").addEventListener("change", function (e) { if (e.matches) setMenu(false); });
  }

  // Career length is computed from the start year, so it never goes stale.
  [].forEach.call(document.querySelectorAll("[data-years-since]"), function (el) {
    var n = new Date().getFullYear() - (+el.dataset.yearsSince);
    if (el.dataset.to) { el.dataset.to = n; el.textContent = n + (el.dataset.suffix || ""); }
    else el.textContent = n;
  });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // The one authored moment: the figures count up when the band scrolls into view.
  var nums = [].slice.call(document.querySelectorAll(".num[data-to]"));
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window && nums.length) {
    var run = function (el) {
      var to = +el.dataset.to, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "", t0 = null, dur = 1400;
      var step = function (t) {
        if (t0 === null) t0 = t;
        var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4);
        el.textContent = pre + Math.round(to * e).toLocaleString("en-US") + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = pre + "0" + suf;
      requestAnimationFrame(step);
    };
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) { if (e.isIntersecting) { nums.forEach(run); obs.disconnect(); } });
    }, { threshold: 0.35 });
    io.observe(document.querySelector(".figures"));
  }
})();
