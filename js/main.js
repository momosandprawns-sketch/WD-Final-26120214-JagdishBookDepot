/* ==========================================================================
   Jagdish Book Depot — Lightweight Interactive Functionality
   No external dependencies. Pure DOM & browser-native APIs.
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Mobile Navigation Drawer */
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const navClose = document.querySelector("[data-nav-close]");

  if (navToggle && navMenu) {
    const closeMenu = () => {
      navToggle.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("is-open");
      document.body.style.overflow = "";
    };

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navMenu.classList.toggle("is-open", !expanded);
      document.body.style.overflow = !expanded ? "hidden" : "";
      if (!expanded && navClose) navClose.focus();
    });

    if (navClose) {
      navClose.addEventListener("click", () => {
        closeMenu();
        navToggle.focus();
      });
    }

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  /* 2. Live Store Hours Status (IST: Daily 10:00 AM - 9:00 PM) */
  const statusEl = document.querySelector("[data-store-status]");
  if (statusEl) {
    try {
      const now = new Date();
      const istParts = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
      }).formatToParts(now);

      const hour = Number(istParts.find((p) => p.type === "hour")?.value ?? 12);
      const minute = Number(istParts.find((p) => p.type === "minute")?.value ?? 0);
      const mins = hour * 60 + minute;
      const isOpen = mins >= 10 * 60 && mins < 21 * 60;

      const dot = statusEl.querySelector(".status-dot");
      const text = statusEl.querySelector("[data-status-text]");
      if (dot && text) {
        dot.classList.toggle("is-closed", !isOpen);
        text.textContent = isOpen
          ? "Open today · 10:00 AM – 9:00 PM IST"
          : "Closed now · Opens daily 10:00 AM IST";
      }
    } catch {
      /* Graceful fallback to static text */
    }
  }

  /* 3. Catalogue Filtering & Live Search (catalogue.html) */
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const searchInput = document.querySelector("[data-catalogue-search]");
  const catalogueItems = Array.from(document.querySelectorAll("[data-category]"));
  const countEl = document.querySelector("[data-catalogue-count]");
  const emptyState = document.querySelector("[data-empty-state]");

  if (catalogueItems.length > 0) {
    let activeCategory = "all";

    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get("category");
    if (initialCat && filterButtons.some((btn) => btn.dataset.filter === initialCat)) {
      activeCategory = initialCat;
    }

    const applyFilter = () => {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visibleCount = 0;

      filterButtons.forEach((btn) => {
        const isSelected = btn.dataset.filter === activeCategory;
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      catalogueItems.forEach((item) => {
        const catMatch = activeCategory === "all" || item.dataset.category === activeCategory;
        const text = item.textContent.toLowerCase();
        const searchMatch = query === "" || text.includes(query);
        const show = catMatch && searchMatch;
        item.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (countEl) {
        countEl.textContent = `Showing ${visibleCount} of ${catalogueItems.length} sections`;
      }
      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.filter || "all";
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }

    applyFilter();
  }

  /* 4. Copy to Clipboard Helper (Address / Phone / Enquiry Summary) */
  document.querySelectorAll("[data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy-text") || "";
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch {
        btn.textContent = "Copy manually";
      }
    });
  });

  /* 5. Honest Static WhatsApp / Copyable Enquiry Builder (contact.html) */
  const enquiryForm = document.querySelector("[data-enquiry-form]");
  if (enquiryForm) {
    const params = new URLSearchParams(window.location.search);
    const prefillSection = params.get("section");
    const streamField = enquiryForm.querySelector("#enquiry-stream");
    if (prefillSection && streamField) {
      const match = Array.from(streamField.options).find(
        (opt) => opt.value.toLowerCase() === prefillSection.toLowerCase()
      );
      if (match) streamField.value = match.value;
    }

    const errorBox = document.querySelector("[data-form-error]");
    const outputBox = document.querySelector("[data-enquiry-output]");
    const previewPre = document.querySelector("[data-enquiry-preview]");
    const waLink = document.querySelector("[data-whatsapp-launch]");
    const copyBtn = document.querySelector("[data-copy-enquiry]");

    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (errorBox) errorBox.textContent = "";

      const name = enquiryForm.querySelector("#visitor-name")?.value.trim() || "";
      const type = enquiryForm.querySelector("#enquiry-type")?.value || "";
      const stream = enquiryForm.querySelector("#enquiry-stream")?.value || "";
      const details = enquiryForm.querySelector("#book-details")?.value.trim() || "";

      if (name.length < 2) {
        if (errorBox) errorBox.textContent = "Please enter your name (at least 2 characters).";
        enquiryForm.querySelector("#visitor-name")?.focus();
        return;
      }

      if (details.length < 4) {
        if (errorBox) {
          errorBox.textContent = "Please mention at least one book title, board, exam, or subject.";
        }
        enquiryForm.querySelector("#book-details")?.focus();
        return;
      }

      const message = [
        "Hello Jagdish Book Depot,",
        `Name: ${name}`,
        `Enquiry Type: ${type}`,
        `Section / Stream: ${stream}`,
        `Book / Requirement Details: ${details}`,
        "(Enquiry drafted via student concept website)",
      ].join("\n");

      if (previewPre) previewPre.textContent = message;
      if (waLink) {
        waLink.setAttribute(
          "href",
          `https://wa.me/917506265555?text=${encodeURIComponent(message)}`
        );
      }
      if (copyBtn) {
        copyBtn.setAttribute("data-copy-text", message);
      }
      if (outputBox) {
        outputBox.hidden = false;
        outputBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
})();
