(function () {
  var btn = document.querySelector("[data-menu-btn]");
  var nav = document.querySelector("[data-nav]");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("open")) return;
      if (nav.contains(e.target) || btn.contains(e.target)) return;
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  }

  var main = document.querySelector("[data-gallery-main]");
  if (main) {
    var img = main.querySelector("img");
    document.querySelectorAll("[data-thumb]").forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        var src = thumb.getAttribute("data-full");
        var srcset = thumb.getAttribute("data-srcset");
        var alt = thumb.getAttribute("data-alt") || "";
        if (src && img) {
          img.src = src;
          if (srcset) img.srcset = srcset;
          img.alt = alt;
        }
        document.querySelectorAll("[data-thumb]").forEach(function (t) {
          t.removeAttribute("aria-current");
        });
        thumb.setAttribute("aria-current", "true");
      });
    });
  }

  var form = document.querySelector("[data-quote-form]");
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var product = params.get("product");
    if (product && form.elements.product) {
      form.elements.product.value = product;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.elements.name && form.elements.name.value || "").trim();
      var phone = (form.elements.phone && form.elements.phone.value || "").trim();
      if (!name || !phone) {
        form.reportValidity();
        return;
      }
      var ok = form.querySelector("[data-form-ok]");
      if (ok) {
        ok.style.display = "block";
        ok.focus();
      }
      form.querySelectorAll("input,select,textarea,button[type=submit]").forEach(function (el) {
        if (el.type !== "hidden") el.disabled = true;
      });
    });
  }
})();
