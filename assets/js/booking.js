/**
 * Kaziranga Travel Agency — WhatsApp Booking Module
 * Handles hero booking widget, booking modal, validation, date guards,
 * pre-selection, pricing enquiries, contact enquiries, and WhatsApp Click-to-Chat URL generation.
 */
(function () {
  "use strict";

  const cfg = window.KTA_CONFIG || {};
  const WA_NUMBER = cfg.whatsappNumber || "917896331298";

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function sanitizeText(value) {
    return String(value || "").trim().replace(/\s+/g, " ");
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function openWhatsApp(message) {
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function setDateMinLimits() {
    const today = getTodayISO();
    document.querySelectorAll('input[type="date"]').forEach((input) => {
      input.setAttribute("min", today);
      if (input.value && input.value < today) {
        input.value = "";
      }
    });
  }

  function clearFieldError(fieldEl) {
    const wrapper = fieldEl.closest(".form-field");
    if (wrapper) wrapper.classList.remove("has-error");
  }

  function setFieldError(fieldEl, message) {
    const wrapper = fieldEl.closest(".form-field");
    if (!wrapper) return;
    wrapper.classList.add("has-error");
    const errEl = wrapper.querySelector(".form-error");
    if (errEl && message) errEl.textContent = message;
  }

  // Build exact booking message required by spec
  function buildBookingMessage(data) {
    const additional = data.requirements ? data.requirements : "None";
    return [
      "Hello Kaziranga Travel Agency,",
      "I would like to book a Jeep Safari at Kaziranga National Park.",
      "",
      "Booking Details",
      `Name: ${data.name}`,
      `Mobile Number: ${data.mobile}`,
      `Safari Range: ${data.range}`,
      `Safari Date: ${data.date}`,
      `Preferred Time: ${data.time}`,
      `Adults: ${data.adults}`,
      `Children: ${data.children}`,
      `Jeeps Required: ${data.jeeps}`,
      `Additional Requirements: ${additional}`,
      "",
      "Please confirm safari availability, total charges and booking procedure.",
      "Thank you."
    ].join("\n");
  }

  // Inject Booking Modal HTML once into body if not already present
  function ensureBookingModal() {
    if (document.getElementById("bookingModal")) return;

    const modalHtml = `
      <div class="modal-backdrop" id="bookingModal" role="dialog" aria-modal="true" aria-labelledby="bookingModalTitle" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-header">
            <h3 id="bookingModalTitle">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              Complete Your Jeep Safari Request
            </h3>
            <button type="button" class="modal-close" id="closeBookingModal" aria-label="Close booking form">&times;</button>
          </div>
          <div class="modal-body">
            <form id="modalBookingForm" novalidate>
              <div class="form-grid-2">
                <div class="form-field">
                  <label for="mbName">Full Name *</label>
                  <input class="form-control" type="text" id="mbName" name="fullName" placeholder="Enter your full name" required autocomplete="name">
                  <div class="form-error">Please enter your full name.</div>
                </div>
                <div class="form-field">
                  <label for="mbMobile">Mobile Number *</label>
                  <input class="form-control" type="tel" id="mbMobile" name="mobile" placeholder="e.g. +91 9876543210" required autocomplete="tel">
                  <div class="form-error">Please enter a valid mobile number (at least 10 digits).</div>
                </div>
              </div>

              <div class="form-grid-2">
                <div class="form-field">
                  <label for="mbRange">Safari Range *</label>
                  <select class="form-control" id="mbRange" name="range" required>
                    <option value="">Select Safari Range</option>
                    <option value="Central Range – Kohora">Central Range – Kohora</option>
                    <option value="Western Range – Bagori">Western Range – Bagori</option>
                    <option value="Eastern Range – Agaratoli">Eastern Range – Agaratoli</option>
                    <option value="Burapahar Range – Ghorakati">Burapahar Range – Ghorakati</option>
                    <option value="Help Me Choose">Help Me Choose</option>
                  </select>
                  <div class="form-error">Please select a safari range.</div>
                </div>
                <div class="form-field">
                  <label for="mbDate">Safari Date *</label>
                  <input class="form-control" type="date" id="mbDate" name="date" required>
                  <div class="form-error">Please select today or a future safari date.</div>
                </div>
              </div>

              <div class="form-field">
                <label for="mbTime">Preferred Time Slot *</label>
                <select class="form-control" id="mbTime" name="time" required>
                  <option value="">Select Preferred Time</option>
                  <option value="Morning Safari">Morning Safari</option>
                  <option value="Afternoon Safari">Afternoon Safari</option>
                </select>
                <div class="form-error">Please choose Morning or Afternoon Safari.</div>
              </div>

              <div class="form-grid-3">
                <div class="form-field">
                  <label for="mbAdults">Adults *</label>
                  <input class="form-control" type="number" id="mbAdults" name="adults" min="1" max="50" value="2" required>
                  <div class="form-error">At least 1 adult required.</div>
                </div>
                <div class="form-field">
                  <label for="mbChildren">Children</label>
                  <input class="form-control" type="number" id="mbChildren" name="children" min="0" max="50" value="0">
                  <div class="form-error">Enter 0 or more.</div>
                </div>
                <div class="form-field">
                  <label for="mbJeeps">Jeeps Required *</label>
                  <input class="form-control" type="number" id="mbJeeps" name="jeeps" min="1" max="20" value="1" required>
                  <div class="form-error">At least 1 jeep required.</div>
                </div>
              </div>

              <div class="form-field">
                <label for="mbReq">Additional Requirements (Optional)</label>
                <textarea class="form-control" id="mbReq" name="requirements" rows="3" placeholder="Any preferred timing notes, senior citizens, children ages, or questions..."></textarea>
              </div>

              <button type="submit" class="btn btn-whatsapp">
                <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.75 1.24 1.61 2 1.11.99 2.04 1.29 2.33 1.44.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.22.56.34.07.12.07.69-.17 1.37z"/></svg>
                Send Booking Request via WhatsApp
              </button>

              <p class="modal-note">
                Booking requests are subject to availability, official park permits and confirmation by our team through WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHtml);
  }

  let lastFocusedEl = null;

  function openBookingModal(prefill) {
    ensureBookingModal();
    setDateMinLimits();

    const modal = document.getElementById("bookingModal");
    const mbRange = document.getElementById("mbRange");
    const mbDate = document.getElementById("mbDate");
    const mbTime = document.getElementById("mbTime");
    const mbAdults = document.getElementById("mbAdults");
    const mbName = document.getElementById("mbName");

    if (prefill) {
      if (prefill.range) mbRange.value = prefill.range;
      if (prefill.date) mbDate.value = prefill.date;
      if (prefill.time) mbTime.value = prefill.time;
      if (prefill.visitors) {
        const parsed = parseInt(prefill.visitors, 10);
        if (!Number.isNaN(parsed) && parsed > 0) mbAdults.value = parsed;
      }
    }

    lastFocusedEl = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    setTimeout(() => {
      if (mbName) mbName.focus();
    }, 60);
  }

  function closeBookingModal() {
    const modal = document.getElementById("bookingModal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  // Expose helper globally
  window.openKazirangaBooking = openBookingModal;

  function initHeroBookingWidget() {
    const heroForm = document.getElementById("heroBookingForm");
    if (!heroForm) return;

    heroForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const range = document.getElementById("heroRange")?.value || "";
      const date = document.getElementById("heroDate")?.value || "";
      const time = document.getElementById("heroTime")?.value || "";
      const visitors = document.getElementById("heroVisitors")?.value || "";

      const today = getTodayISO();
      const dateEl = document.getElementById("heroDate");
      if (date && date < today) {
        setFieldError(dateEl, "Please select today or a future date.");
        return;
      }
      if (dateEl) clearFieldError(dateEl);

      openBookingModal({ range, date, time, visitors });
    });
  }

  function initModalEvents() {
    ensureBookingModal();
    const modal = document.getElementById("bookingModal");
    const closeBtn = document.getElementById("closeBookingModal");
    const form = document.getElementById("modalBookingForm");

    closeBtn.addEventListener("click", closeBookingModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeBookingModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeBookingModal();
      }
    });

    form.querySelectorAll(".form-control").forEach((el) => {
      el.addEventListener("input", () => clearFieldError(el));
      el.addEventListener("change", () => clearFieldError(el));
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const nameEl = document.getElementById("mbName");
      const mobileEl = document.getElementById("mbMobile");
      const rangeEl = document.getElementById("mbRange");
      const dateEl = document.getElementById("mbDate");
      const timeEl = document.getElementById("mbTime");
      const adultsEl = document.getElementById("mbAdults");
      const childrenEl = document.getElementById("mbChildren");
      const jeepsEl = document.getElementById("mbJeeps");
      const reqEl = document.getElementById("mbReq");

      let valid = true;
      const name = sanitizeText(nameEl.value);
      const mobile = sanitizeText(mobileEl.value);
      const mobileDigits = mobile.replace(/\D/g, "");
      const range = sanitizeText(rangeEl.value);
      const date = sanitizeText(dateEl.value);
      const time = sanitizeText(timeEl.value);
      const adults = parseInt(adultsEl.value, 10);
      const children = parseInt(childrenEl.value || "0", 10);
      const jeeps = parseInt(jeepsEl.value, 10);
      const requirements = sanitizeText(reqEl.value);
      const today = getTodayISO();

      if (name.length < 2) {
        setFieldError(nameEl, "Please enter your full name.");
        valid = false;
      }
      if (mobileDigits.length < 10) {
        setFieldError(mobileEl, "Please enter a valid mobile number (at least 10 digits).");
        valid = false;
      }
      if (!range) {
        setFieldError(rangeEl, "Please select a safari range.");
        valid = false;
      }
      if (!date || date < today) {
        setFieldError(dateEl, "Please select today or a future safari date.");
        valid = false;
      }
      if (!time) {
        setFieldError(timeEl, "Please select a preferred time slot.");
        valid = false;
      }
      if (Number.isNaN(adults) || adults < 1) {
        setFieldError(adultsEl, "Please enter at least 1 adult.");
        valid = false;
      }
      if (Number.isNaN(children) || children < 0) {
        setFieldError(childrenEl, "Please enter 0 or more.");
        valid = false;
      }
      if (Number.isNaN(jeeps) || jeeps < 1) {
        setFieldError(jeepsEl, "Please enter at least 1 jeep.");
        valid = false;
      }

      if (!valid) return;

      const message = buildBookingMessage({
        name,
        mobile,
        range,
        date,
        time,
        adults,
        children,
        jeeps,
        requirements
      });

      openWhatsApp(message);
    });
  }

  function initTriggerButtons() {
    // Any element with [data-open-booking]
    document.addEventListener("click", (e) => {
      const bookBtn = e.target.closest("[data-open-booking]");
      if (bookBtn) {
        e.preventDefault();
        const range = bookBtn.getAttribute("data-range") || "";
        openBookingModal({ range });
        return;
      }

      // Pricing enquiry buttons with [data-price-enquiry]
      const priceBtn = e.target.closest("[data-price-enquiry]");
      if (priceBtn) {
        e.preventDefault();
        const rangeName = priceBtn.getAttribute("data-price-enquiry") || "Kaziranga Jeep Safari";
        const msg = `Hello Kaziranga Travel Agency, please share the latest Jeep Safari price and availability for ${rangeName}.`;
        openWhatsApp(msg);
      }
    });
  }

  function initContactForm() {
    const contactForm = document.getElementById("contactEnquiryForm");
    if (!contactForm) return;

    contactForm.querySelectorAll(".form-control").forEach((el) => {
      el.addEventListener("input", () => clearFieldError(el));
    });

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const nameEl = document.getElementById("cfName");
      const phoneEl = document.getElementById("cfPhone");
      const emailEl = document.getElementById("cfEmail");
      const messageEl = document.getElementById("cfMessage");

      let valid = true;
      const name = sanitizeText(nameEl.value);
      const phone = sanitizeText(phoneEl.value);
      const email = sanitizeText(emailEl.value);
      const message = sanitizeText(messageEl.value);

      if (name.length < 2) {
        setFieldError(nameEl, "Please enter your name.");
        valid = false;
      }
      if (phone.replace(/\D/g, "").length < 10) {
        setFieldError(phoneEl, "Please enter a valid phone number.");
        valid = false;
      }
      if (message.length < 5) {
        setFieldError(messageEl, "Please enter your message or safari enquiry.");
        valid = false;
      }
      if (!valid) return;

      const waText = [
        "Hello Kaziranga Travel Agency,",
        "I have an enquiry from your website.",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        `Message: ${message}`,
        "",
        "Thank you."
      ]
        .filter(Boolean)
        .join("\n");

      openWhatsApp(waText);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setDateMinLimits();
    initModalEvents();
    initHeroBookingWidget();
    initTriggerButtons();
    initContactForm();
  });
})();
