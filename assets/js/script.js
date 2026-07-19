/* ==========================================================================
   Golden Lotus — Shared scripts
   Vanilla JS, no dependencies. Safe on every page.
   ========================================================================== */
(function () {
  "use strict";

  /* ---- 1. Mobile navigation toggle ------------------------------------- */
  var nav = document.querySelector("[data-nav]");
  if (nav) {
    var toggle = nav.querySelector(".nav__toggle");
    var links = nav.querySelector(".nav__links");

    toggle.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") === "true";
      nav.setAttribute("data-open", String(!open));
      toggle.setAttribute("aria-expanded", String(!open));
    });

    // Close the menu when a link is tapped (mobile)
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.setAttribute("data-open", "false");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    // Close on Escape for keyboard users
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        nav.setAttribute("data-open", "false");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- 2. Scroll-reveal ------------------------------------------------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    // Fallback: show everything if IO unsupported
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---- 3. Contact form (Formspree + mailto fallback) ------------------- */
  /* To enable real submissions:
     1. Create a form at https://formspree.io and copy your endpoint ID.
     2. Replace FORMSPREE_ID below with it (e.g. "xdorwknp").
     Until then, the form falls back to opening the visitor's email app. */
  var FORMSPREE_ID = "YOUR_FORMSPREE_ID";
  var FALLBACK_EMAIL = "hello@goldenlotus.example";

  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var status = form.querySelector(".form-status");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);

      // --- Fallback path: no Formspree configured -> open mail client ---
      if (FORMSPREE_ID === "YOUR_FORMSPREE_ID") {
        var subject = encodeURIComponent("Enquiry from " + (data.get("name") || "website visitor"));
        var body = encodeURIComponent(
          "Name: " + (data.get("name") || "") + "\n" +
          "Email: " + (data.get("email") || "") + "\n" +
          "Phone: " + (data.get("phone") || "") + "\n\n" +
          (data.get("message") || "")
        );
        window.location.href = "mailto:" + FALLBACK_EMAIL + "?subject=" + subject + "&body=" + body;
        setStatus("Opening your email app… if nothing happens, email us at " + FALLBACK_EMAIL, "ok");
        return;
      }

      // --- Real submission via Formspree ---
      setStatus("Sending…", "");
      fetch("https://formspree.io/f/" + FORMSPREE_ID, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      }).then(function (res) {
        if (res.ok) {
          form.reset();
          setStatus("Thank you — we'll be in touch shortly.", "ok");
        } else {
          setStatus("Something went wrong. Please call us or try again.", "err");
        }
      }).catch(function () {
        setStatus("Network error. Please call us or try again.", "err");
      });
    });

    function setStatus(msg, state) {
      if (!status) return;
      status.textContent = msg;
      status.setAttribute("data-state", state || "");
    }
  }

  /* ---- 4. Footer year --------------------------------------------------- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- 5. Menu jump-nav scrollspy (order page) ------------------------- */
  var menuNav = document.querySelector(".menu-nav");
  if (menuNav && "IntersectionObserver" in window) {
    var navLinks = Array.prototype.slice.call(menuNav.querySelectorAll("a"));
    var sections = navLinks
      .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);

    function setActive(id) {
      navLinks.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + id;
        if (on) { a.setAttribute("aria-current", "true"); }
        else { a.removeAttribute("aria-current"); }
      });
    }

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-140px 0px -65% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
