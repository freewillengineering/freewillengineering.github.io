/* Freewill Engineering: menu, quote forms and the Work filter. */
(function () {
  "use strict";

  var WHATSAPP = "919601815879";

  /* ?notes shows unfinished content. Keep it on while moving between pages. */
  var notes = document.documentElement.classList.contains("notes");
  if (notes) {
    document.querySelectorAll('a[href*=".html"]').forEach(function (a) {
      if (a.origin === location.origin) a.search = "?notes";
    });
  }
  var ready = function (el) { return notes || !el.classList.contains("wait"); };

  /* Menu on phones and tablets */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (menuBtn && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.textContent = open ? "Close" : "Menu";
    };
    menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
    });
  }

  /* Quote forms: turn the answers into a WhatsApp message */
  var today = new Date();
  var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  function niceDate(v) {
    var p = v.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function buildMessage(form) {
    var lines = ["Hello Freewill Engineering,", "Enquiry: " + form.dataset.enquiry, ""];
    form.querySelectorAll("[data-label]").forEach(function (el) {
      if (el.disabled || el.closest("fieldset:disabled")) return;
      if (el.type === "radio" && !el.checked) return;
      var v = el.value.trim();
      if (!v) return;
      if (el.type === "date") v = niceDate(v);
      lines.push(el.dataset.label + (/\?$/.test(el.dataset.label) ? " " : ": ") + v);
    });
    if (form.dataset.files) lines.push("", "I will send my " + form.dataset.files + " in this chat.");
    return lines.join("\n");
  }

  function check(el) {
    var box = document.getElementById(el.id + "-err");
    var msg = "";
    if (el.required && !el.value.trim()) msg = el.tagName === "SELECT" ? "Choose an option." : "Fill this in.";
    else if (!el.validity.valid) msg = el.type === "date" ? "Choose today or a later date." : "Enter a whole number, 1 or more.";
    el.classList.toggle("user-invalid", !!msg);
    if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
    if (box) box.textContent = msg;
    return !msg;
  }

  document.querySelectorAll("form[data-enquiry]").forEach(function (form) {
    form.noValidate = true;
    form.querySelectorAll('input[type="date"]').forEach(function (d) { d.min = iso; });

    /* 3D Printing form: switch between a part and a scale model */
    var switches = form.querySelectorAll("[data-switch]");
    function applySwitch() {
      switches.forEach(function (r) {
        var set = document.getElementById(r.dataset.switch);
        set.hidden = !r.checked;
        set.disabled = !r.checked;
      });
    }
    if (switches.length) {
      switches.forEach(function (r) { r.addEventListener("change", applySwitch); });
      if (location.hash === "#quote-model") {
        switches.forEach(function (r) { r.checked = r.dataset.switch === "set-model"; });
      }
      applySwitch();
      document.querySelectorAll("[data-pick]").forEach(function (a) {
        a.addEventListener("click", function () {
          switches.forEach(function (r) { r.checked = r.dataset.switch === a.dataset.pick; });
          applySwitch();
        });
      });
    }

    form.addEventListener("input", function (e) {
      if (e.target.classList.contains("user-invalid")) check(e.target);
    });
    form.addEventListener("focusin", function (e) {
      if (e.target.matches("textarea, input:not([type=radio])")) document.documentElement.classList.add("typing");
    });
    form.addEventListener("focusout", function () { document.documentElement.classList.remove("typing"); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var first = null;
      form.querySelectorAll("input:not([type=radio]), select, textarea").forEach(function (el) {
        if (el.closest("fieldset:disabled")) return;
        if (!check(el) && !first) first = el;
      });
      if (first) { first.focus(); return; }

      var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(buildMessage(form));
      var sent = form.querySelector(".sent");
      sent.querySelector("a").href = url;
      sent.hidden = false;
      var win = window.open(url, "_blank");
      if (win) win.opener = null; else if (window.top === window) location.href = url;
      sent.focus();
    });
  });

  /* Work page filter. A link such as work.html#design opens with that filter on. */
  var filters = document.querySelectorAll(".filters button");
  if (filters.length) {
    var cards = document.querySelectorAll(".work [data-service]");
    var count = document.getElementById("work-count");
    var show = function (name) {
      var n = 0;
      cards.forEach(function (c) {
        var on = name === "all" || c.dataset.service.split(" ").indexOf(name) > -1;
        c.hidden = !on;
        if (on && ready(c)) n++;
      });
      filters.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.filter === name)); });
      count.textContent = n + (n === 1 ? " project" : " projects");
    };
    filters.forEach(function (b) {
      b.addEventListener("click", function () {
        show(b.dataset.filter);
        history.replaceState(null, "", b.dataset.filter === "all" ? location.pathname + location.search : "#" + b.dataset.filter);
      });
    });
    var fromHash = function () {
      var h = location.hash.slice(1);
      var b = document.querySelector('.filters [data-filter="' + CSS.escape(h) + '"]');
      show(b && ready(b) ? h : "all");
    };
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }
})();
