/* Sabind Ventures — site behaviour
   No libraries. Every feature checks that its markup exists, so this one file
   is shared by all pages. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header: hairline once the page scrolls ------------------------------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Mobile menu ------------------------------------------------------------ */
  var toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    var closeMenu = function () {
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };
    toggle.addEventListener("click", function () {
      var open = !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
        closeMenu();
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1100) closeMenu();
    });
  }

  /* Hero crane: one lift when the drawing comes into view ------------------ */
  var figure = document.querySelector(".hero-figure");
  if (figure) {
    var play = function () {
      figure.classList.remove("is-playing", "is-done");
      // Force a reflow so the animation restarts on replay.
      void figure.offsetWidth;
      figure.classList.add(reduceMotion ? "is-done" : "is-playing");
    };
    if (reduceMotion || !("IntersectionObserver" in window)) {
      figure.classList.add("is-done");
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            play();
            io.disconnect();
          }
        });
      }, { threshold: 0.3 });
      io.observe(figure);
    }
    var replay = figure.querySelector(".replay");
    if (replay) replay.addEventListener("click", play);
  }

  /* Product selector on the home page (vertical tabs) ---------------------- */
  var selector = document.querySelector("[data-selector]");
  if (selector) {
    var tabs = Array.prototype.slice.call(selector.querySelectorAll('[role="tab"]'));
    var panel = selector.querySelector('[role="tabpanel"]');
    var pImg = panel.querySelector("img");
    var pTitle = panel.querySelector("h3");
    var pText = panel.querySelector("p");
    var pLink = panel.querySelector("a");

    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      pImg.src = tab.dataset.img;
      pImg.alt = tab.dataset.alt || "";
      pTitle.textContent = tab.textContent.trim();
      pText.textContent = tab.dataset.text;
      pLink.href = tab.dataset.href;
      panel.setAttribute("aria-labelledby", tab.id);
      if (focus) tab.focus();
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          select(next, true);
        }
      });
    });
  }

  /* Product filter on the products page ------------------------------------ */
  var filter = document.querySelector("[data-filter]");
  if (filter) {
    var buttons = Array.prototype.slice.call(filter.querySelectorAll("button"));
    var products = Array.prototype.slice.call(document.querySelectorAll("[data-category]"));
    var count = document.querySelector("[data-count]");

    var apply = function (cat) {
      var shown = 0;
      products.forEach(function (p) {
        var match = cat === "all" || p.dataset.category === cat;
        p.hidden = !match;
        if (match) shown += 1;
      });
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.value === cat));
      });
      if (count) count.textContent = "Showing " + shown + (shown === 1 ? " product" : " products");
    };

    buttons.forEach(function (b) {
      b.addEventListener("click", function () { apply(b.dataset.value); });
    });

    var fromHash = function () {
      var h = (window.location.hash || "").replace("#", "");
      if (["cranes", "hoists", "components"].indexOf(h) > -1) {
        apply(h);
        filter.scrollIntoView({ block: "start" });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
  }

  /* Enquiry form ------------------------------------------------------------ */
  var form = document.querySelector("[data-enquiry-form]");
  if (form) {
    var success = document.querySelector("[data-form-success]");

    // Pre-select the product when arriving from a product page link.
    var params = new URLSearchParams(window.location.search);
    var wanted = params.get("product");
    var productSelect = form.querySelector("#product");
    if (wanted && productSelect) {
      Array.prototype.forEach.call(productSelect.options, function (o) {
        if (o.value === wanted) productSelect.value = wanted;
      });
    }

    var rules = {
      name: function (v) { return v.trim().length > 1 || "Enter your name."; },
      company: function (v) { return v.trim().length > 1 || "Enter your company or plant name."; },
      phone: function (v) {
        return v.replace(/\D/g, "").length >= 10 || "Enter a phone number with at least 10 digits.";
      },
      email: function (v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Enter an email address like name@company.com.";
      },
      product: function (v) { return v !== "" || "Choose what you need."; }
    };

    var check = function (input) {
      var rule = rules[input.name];
      if (!rule) return true;
      var result = rule(input.value);
      var field = input.closest(".field");
      var msg = field.querySelector(".field-error");
      if (result === true) {
        field.classList.remove("has-error");
        input.removeAttribute("aria-invalid");
        return true;
      }
      field.classList.add("has-error");
      input.setAttribute("aria-invalid", "true");
      msg.textContent = result;
      return false;
    };

    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      if (!input) return;
      input.addEventListener("blur", function () {
        if (input.value !== "") check(input);
      });
      input.addEventListener("input", function () {
        if (input.closest(".field").classList.contains("has-error")) check(input);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(rules).forEach(function (name) {
        var input = form.elements[name];
        if (input && !check(input) && !firstBad) firstBad = input;
      });
      if (firstBad) {
        firstBad.focus();
        return;
      }
      // Email the enquiry to sales@sabind.in through Web3Forms.
      var btn = form.querySelector('button[type="submit"]');
      var err = form.querySelector("[data-form-error]");
      if (!err) {
        err = document.createElement("p");
        err.setAttribute("data-form-error", "");
        err.setAttribute("role", "alert");
        err.style.cssText = "color:#b00020;margin:16px 0 0;font-weight:600";
        err.hidden = true;
        form.appendChild(err);
      }
      var val = function (name) {
        var el = form.elements[name];
        return el && el.value ? el.value.trim() : "";
      };
      var productEl = form.elements.product;
      var productText = productEl && productEl.selectedIndex >= 0
        ? productEl.options[productEl.selectedIndex].text.trim() : val("product");
      var payload = {
        access_key: "9b9d0a86-ed7b-4fed-889d-abf8d0513a56",
        subject: "Website enquiry: " + productText + " - " + val("company"),
        from_name: "sabind.in enquiry form",
        name: val("name"),
        company: val("company"),
        phone: val("phone"),
        email: val("email"),
        plant_location: val("location"),
        requirement: productText,
        capacity_tonnes: val("capacity"),
        span_metres: val("span"),
        lift_height_metres: val("lift"),
        message: val("message")
      };
      var label = btn ? btn.textContent : "";
      if (btn) { btn.disabled = true; btn.textContent = "Sending..."; }
      err.hidden = true;
      var done = function () {
        if (btn) { btn.disabled = false; btn.textContent = label; }
      };
      var fail = function () {
        done();
        err.textContent = "Sorry, your enquiry could not be sent. Please try again, or call +91 94313 01912.";
        err.hidden = false;
      };
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data || !data.success) { fail(); return; }
          done();
          // Count the enquiry in Google Analytics (no personal details are sent).
          if (typeof window.gtag === "function") {
            window.gtag("event", "generate_lead", { form_name: "enquiry", product: productText });
          }
          form.hidden = true;
          success.hidden = false;
          success.focus();
        })
        .catch(fail);
    });

    var again = document.querySelector("[data-form-reset]");
    if (again) {
      again.addEventListener("click", function () {
        form.reset();
        success.hidden = true;
        form.hidden = false;
        form.elements.name.focus();
      });
    }
  }

  /* Footer year --------------------------------------------------------------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
