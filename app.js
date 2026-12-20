(function () {
  "use strict";
  const header = document.querySelector(".site-header");
  const menuBtn = document.querySelector(".mobile-menu-btn");
  if (header && menuBtn) {
    menuBtn.addEventListener("click", () => {
      const open = header.classList.toggle("nav-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    header.querySelectorAll(".nav a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("nav-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const tabs = document.querySelectorAll(".tab-btn");
  const cards = document.querySelectorAll(".card[data-category]");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      cards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        card.classList.toggle("hidden", filter !== "all" && cat !== filter);
      });
    });
  });

  const serviceSelect = document.getElementById("quote-service");
  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-select-service");
      if (serviceSelect && val) serviceSelect.value = val;
      document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const form = document.getElementById("quote-form");
  const successBox = document.getElementById("quote-success");
  if (form && successBox) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const name = document.getElementById("quote-name").value.trim();
      const service = serviceSelect ? serviceSelect.value : "Enquiry";
      const refCode = "WCD-" + Math.floor(1000 + Math.random() * 9000);
      successBox.innerHTML =
        `<strong>Preview request captured (${refCode}).</strong> Thanks, ${escapeHtml(name)} &mdash; ` +
        `on the live website, this request for <strong>${escapeHtml(service)}</strong> ` +
        `will go directly to <strong>hello@winkcardetailing.com.au</strong>.`;
      successBox.classList.add("visible");
      form.reset();
    });
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
})();
