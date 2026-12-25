# Kaziranga Travel Agency Website

Production-ready static website exclusively for **Kaziranga National Park Jeep Safari booking** via WhatsApp.

- **Domain:** https://kazirangatravelagency.com
- **Phone / WhatsApp:** +91 7896331298
- **Email:** info@kazirangatravelagency.com
- **Developed By:** Jajabor AI

## Hostinger Deployment (`public_html`)

1. Log in to your Hostinger hPanel and open **File Manager**.
2. Open the `public_html` directory for `kazirangatravelagency.com`.
3. Upload the contents of this folder (or upload `kaziranga-travel-agency.zip` and click **Extract** inside `public_html`).
4. Ensure `index.html`, `assets/`, `robots.txt`, `sitemap.xml`, and `favicon.svg` sit directly inside `public_html/`.
5. Verify HTTPS/SSL is enabled in Hostinger.

## Easy Configuration (`assets/js/config.js`)

Edit `assets/js/config.js` to update:
- Business details (phone, WhatsApp number, email, domain)
- Safari prices (set `price: "₹..."` per range, or leave `null` to display *"Contact Us for Latest Safari Price"*)
- Social media links (`facebook`, `instagram`, `youtube` — icons activate automatically once real URLs are added)
- Verified Google Maps embed URL (`googleMapsEmbedUrl`)
- Google Analytics 4 Measurement ID (`googleAnalyticsId`)
- Genuine customer reviews (`reviews` array — section stays hidden automatically while empty)

## Structure

- `index.html` — Homepage matching reference design
- `jeep-safari.html` — Jeep Safari overview & tips
- `safari-ranges.html` — Detailed guide to Kohora, Bagori, Agaratoli & Burapahar
- `safari-pricing.html` — Pricing cards driven by `config.js`
- `about.html` — About Kaziranga & responsible tourism
- `gallery.html` — Responsive wildlife photo gallery with lightbox (keyboard + swipe)
- `contact.html` — Contact details, WhatsApp enquiry form & location map
- `privacy-policy.html`, `terms-and-conditions.html`, `cancellation-policy.html` — Legal pages
- `404.html` — Custom not-found page
- `robots.txt` & `sitemap.xml` — Search engine files
- `favicon.svg` — Site icon
- `assets/css/style.css` — Master responsive stylesheet
- `assets/js/config.js`, `assets/js/main.js`, `assets/js/booking.js` — Modular JS
- `assets/images/` — Local bundled wildlife photographs
