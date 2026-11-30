# GDEDROPS Store — Goodness Digital Enterprise (GDE)

Premium, fully responsive e-commerce storefront in **true black + metallic gold**.
Pure static HTML/CSS/JS — **no build step**, works on any static host.

---

## 1. What's inside

```
gdedrops/
├── index.html        Home (hero, trust strip, categories, featured, Gold Week promo + countdown, deals)
├── shop.html         Catalog: category / price / availability filters, sort, search, pagination, mobile filter sheet
├── product.html      Product detail: gallery, variants, qty, accordions, related items, sticky mobile add-to-cart
├── cart.html         Cart + promo codes (GOLD10 / GDEDROPS5) + sticky mobile checkout bar
├── checkout.html     Contact, address, delivery methods, payment options w/ brand cards, order summary
├── auth.html         Sign in / create account (demo local session)
├── dashboard.html    5 tabs: Overview, Delivery Details, My Orders, My Account, Notifications
├── about.html        Company story page
├── contact.html      Contact info + message form
├── community.html    "GDE Gold Circle" — WhatsApp / Telegram / Instagram / X hub
├── assets/
│   ├── css/main.css  Complete design system + polish layer
│   ├── js/app.js     All logic: catalog data, header/footer mount, cart, auth, dashboards, toasts
│   └── img/          10 branded black-gold images
└── serve.py          Local preview server (development only — see below)
```

Shared shell (header, drawers, footer with payment-brand chips) is injected by `app.js` on every page
identified by `body[data-page]`. Assets are cache-busted with `?v=` tokens — bump the token after
every file change (search/replace across all `.html` + `app.js`).

## 2. Run locally

```bash
cd gdedrops
python3 serve.py            # → http://localhost:8000  (sends Cache-Control: no-store)
# or any static server:
python3 -m http.server 8000
```

## 3. Deploy (replace your current website)

The site is 100% static — upload the **contents of this folder** to your host's web root:

- **cPanel / shared hosting**: copy everything into `public_html/` (or your domain's doc root);
  set `index.html` as the default document (standard).
- **Netlify / Vercel / Cloudflare Pages / GitHub Pages**: push the folder as the repo/site root; no build command, publish directory = root.
- **Nginx / Apache**: point the server block's root at this folder.

No environment variables, no database. `serve.py` is optional and only used for local previews.

## 4. Customize before going live

- **Products, prices (₦), stock, variants, shipping countries** → `PRODUCTS` in `assets/js/app.js`
- **Promo codes** → `GOLD10`, `GDEDROPS5` in `app.js` (cart/checkout logic)
- **Contact details** (address, phone, email) → `footerHTML()` in `app.js` + `contact.html`
- **Community links** — WhatsApp/Telegram/Instagram/X in `community.html` are **placeholders**; replace with your real channel URLs
- **Payment brand chips** (footer + checkout) → `PAYMARK` / `payChips()` in `app.js` — streamlined inline-SVG demo marks; swap in official brand assets if required
- **Demo auth**: sign-in is a front-end demo (localStorage), and orders/toasts are simulated — connect your real backend/API before production traffic

## 5. Brand notes

- Palette: true black `#070706`, metallic gold `#d4af37` with a 5-stop gradient, Sora + Inter type
- Header has the animated traveling gold ring (`@property --ring-angle`), 4 s cycle, disabled under `prefers-reduced-motion`
- Official GDE logo plaque is a pure-CSS lockup (`.gde-logo-mark`), sized per breakpoint; favicon matches
- All animations are transform/opacity-based with a media-query fallback for reduced motion
