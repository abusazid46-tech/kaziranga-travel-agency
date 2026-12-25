/**
 * Kaziranga Travel Agency — Main UI Module
 * Handles sticky header, mobile menu, social link activation from config.js,
 * dynamic pricing & review rendering, gallery lightbox (keyboard + swipe),
 * FAQ accordion, copyright year, and optional Google Analytics injection.
 */
(function () {
  "use strict";

  const cfg = window.KTA_CONFIG || {};

  function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("mobileNav");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initCurrentYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = year;
    });
  }

  function initSocialLinks() {
    const social = cfg.social || {};
    document.querySelectorAll("[data-social]").forEach((el) => {
      const key = el.getAttribute("data-social");
      const url = social[key];
      if (url && /^https?:\/\//i.test(url)) {
        if (el.tagName === "A") {
          el.href = url;
          el.target = "_blank";
          el.rel = "noopener noreferrer";
          el.classList.remove("is-disabled");
        }
      } else {
        el.classList.add("is-disabled");
        if (el.tagName === "A") {
          el.removeAttribute("href");
          el.setAttribute("aria-disabled", "true");
          el.setAttribute("title", `${key.charAt(0).toUpperCase() + key.slice(1)} link coming soon`);
        }
      }
    });
  }

  function initPricingFromConfig() {
    if (!Array.isArray(cfg.ranges)) return;
    document.querySelectorAll("[data-range-price]").forEach((el) => {
      const rangeId = el.getAttribute("data-range-price");
      const match = cfg.ranges.find((r) => r.id === rangeId);
      if (match && match.price) {
        el.textContent = match.price;
      } else {
        el.textContent = "Contact Us for Latest Safari Price";
      }
    });
  }

  function initReviewsFromConfig() {
    const section = document.getElementById("reviewsSection");
    const grid = document.getElementById("reviewsGrid");
    if (!section || !grid) return;

    const reviews = Array.isArray(cfg.reviews) ? cfg.reviews : [];
    if (reviews.length === 0) {
      section.style.display = "none";
      return;
    }

    section.style.display = "";
    grid.innerHTML = "";
    reviews.forEach((rev) => {
      const card = document.createElement("article");
      card.className = "review-card";

      const stars = document.createElement("div");
      stars.className = "review-stars";
      const count = Math.max(1, Math.min(5, Number(rev.rating) || 5));
      stars.textContent = "★".repeat(count) + "☆".repeat(5 - count);
      stars.setAttribute("aria-label", `${count} out of 5 stars`);

      const text = document.createElement("p");
      text.className = "review-text";
      text.textContent = `"${rev.text || ""}"`;

      const author = document.createElement("div");
      author.className = "review-author";

      const avatar = document.createElement("div");
      avatar.className = "review-avatar";
      if (rev.avatar) {
        const img = document.createElement("img");
        img.src = rev.avatar;
        img.alt = rev.name || "Visitor";
        avatar.appendChild(img);
      } else {
        avatar.textContent = (rev.name || "V").charAt(0).toUpperCase();
      }

      const info = document.createElement("div");
      const name = document.createElement("div");
      name.className = "review-name";
      name.textContent = rev.name || "Verified Visitor";
      const loc = document.createElement("div");
      loc.className = "review-location";
      loc.textContent = rev.location || "";
      info.appendChild(name);
      info.appendChild(loc);

      author.appendChild(avatar);
      author.appendChild(info);
      card.appendChild(stars);
      card.appendChild(text);
      card.appendChild(author);
      grid.appendChild(card);
    });
  }

  function initFaqAccordion() {
    document.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        if (!item) return;
        const willOpen = !item.classList.contains("is-open");

        const list = item.closest(".faq-list");
        if (list) {
          list.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
            if (openItem !== item) {
              openItem.classList.remove("is-open");
              openItem.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
            }
          });
        }

        item.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });
  }

  function initLightbox() {
    const items = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    if (items.length === 0) return;

    let currentIndex = 0;
    let touchStartX = 0;

    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Photo gallery lightbox");
    lb.innerHTML = `
      <button type="button" class="lightbox-close" aria-label="Close gallery">&times;</button>
      <button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous image">&#10094;</button>
      <div class="lightbox-content">
        <img class="lightbox-img" src="" alt="">
        <div class="lightbox-caption"></div>
        <div class="lightbox-counter"></div>
      </div>
      <button type="button" class="lightbox-btn lightbox-next" aria-label="Next image">&#10095;</button>
    `;
    document.body.appendChild(lb);

    const imgEl = lb.querySelector(".lightbox-img");
    const capEl = lb.querySelector(".lightbox-caption");
    const countEl = lb.querySelector(".lightbox-counter");

    function render(index) {
      currentIndex = (index + items.length) % items.length;
      const el = items[currentIndex];
      imgEl.src = el.getAttribute("data-lightbox-src");
      imgEl.alt = el.getAttribute("data-lightbox-alt") || "";
      capEl.textContent = el.getAttribute("data-lightbox-caption") || "";
      countEl.textContent = `${currentIndex + 1} / ${items.length}`;
    }

    function open(index) {
      render(index);
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function close() {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    items.forEach((el, idx) => {
      el.addEventListener("click", () => open(idx));
    });

    lb.querySelector(".lightbox-close").addEventListener("click", close);
    lb.querySelector(".lightbox-prev").addEventListener("click", () => render(currentIndex - 1));
    lb.querySelector(".lightbox-next").addEventListener("click", () => render(currentIndex + 1));

    lb.addEventListener("click", (e) => {
      if (e.target === lb) close();
    });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") render(currentIndex - 1);
      if (e.key === "ArrowRight") render(currentIndex + 1);
    });

    lb.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lb.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        render(diff < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    }, { passive: true });
  }

  function initGoogleMaps() {
    const mapBox = document.getElementById("googleMapContainer");
    if (!mapBox) return;
    if (cfg.googleMapsEmbedUrl && /^https:\/\/www\.google\.com\/maps\/embed/i.test(cfg.googleMapsEmbedUrl)) {
      mapBox.innerHTML = `<iframe src="${cfg.googleMapsEmbedUrl}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" title="Kaziranga Travel Agency Location Map"></iframe>`;
      mapBox.style.padding = "0";
    }
  }

  function initAnalytics() {
    if (!cfg.googleAnalyticsId || !/^G-[A-Z0-9]+$/i.test(cfg.googleAnalyticsId)) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cfg.googleAnalyticsId)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", cfg.googleAnalyticsId);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initMobileMenu();
    initCurrentYear();
    initSocialLinks();
    initPricingFromConfig();
    initReviewsFromConfig();
    initFaqAccordion();
    initLightbox();
    initGoogleMaps();
    initAnalytics();
  });
})();
