/* ==========================================================================
   GDEDROPS STORE — Goodness Digital Enterprise
   Shared application logic: catalog, currency, destination, cart, session,
   orders, notifications, and per-page rendering. One business logic for
   both desktop and mobile experiences.
   ========================================================================== */
"use strict";

/* --------------------------------------------------------------------------
   Icons (inline SVG, stroke = currentColor)
   -------------------------------------------------------------------------- */
const I = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1.2 13H4.8L6 7Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/></svg>',
  chevD: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  chevR: '<svg class="chev-r" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  tick: '<svg class="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.3a5 5 0 1 1 7.5 6.3Z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 8h13v9H1zM14 11h4l4 4v2h-8"/><circle cx="6" cy="19" r="1.6"/><circle cx="18" cy="19" r="1.6"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 11.5 2 2 4-4.5"/></svg>',
  rotate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="2.5" y="13" width="4.5" height="6" rx="2"/><rect x="17" y="13" width="4.5" height="6" rx="2"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20"/></svg>',
  bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-6 9 6M4 9v9M20 9v9M2 21h20M8 12v4M12 12v4M16 12v4"/></svg>',
  cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  checkC: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8"/></svg>',
  warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.8 1.9 18a1.7 1.7 0 0 0 1.4 2.5h17.4a1.7 1.7 0 0 0 1.4-2.5L13.7 3.8a1.7 1.7 0 0 0-3.4 0Z"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21 5 17l4-4M5 17h11a4 4 0 0 0 0-8h-1"/><path d="M15 3l4 4-4 4"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v2.5a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 3.7 2 2 0 0 1 4.1 1.5h2.5a2 2 0 0 1 2 1.7c.13.96.36 1.9.68 2.8a2 2 0 0 1-.45 2.1L7.8 9.1a16 16 0 0 0 6 6l1.03-1.03a2 2 0 0 1 2.1-.45c.9.32 1.84.55 2.8.68a2 2 0 0 1 1.7 2Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  arrowR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/></svg>',
};

/* --------------------------------------------------------------------------
   Catalog data — single source of truth for desktop & mobile
   -------------------------------------------------------------------------- */
const CATEGORIES = [
  { id: "electronics", name: "Electronics", img: "assets/img/p-speaker.jpg?v=v17polish", blurb: "Audio, smart devices & more" },
  { id: "fashion", name: "Fashion", img: "assets/img/p-sneakers.jpg?v=v17polish", blurb: "Sneakers, bags & apparel" },
  { id: "home", name: "Home & Living", img: "assets/img/p-lamp.jpg?v=v17polish", blurb: "Lighting & homeware" },
  { id: "beauty", name: "Beauty", img: "assets/img/p-skincare.jpg?v=v17polish", blurb: "Skincare & self care" },
  { id: "accessories", name: "Accessories", img: "assets/img/p-watch.jpg?v=v17polish", blurb: "Watches, eyewear & extras" },
];

const PRODUCTS = [
  { id: "aurora-headphones", name: "Aurora ANC Wireless Headphones", cat: "electronics", price: 185000, compare: 235000, rating: 4.8, reviews: 214, img: "assets/img/p-headphones.jpg?v=v17polish", tag: "sale", stock: 14, ships: "WW", featured: true,
    variants: { label: "Colour", options: ["Midnight Black", "Navy & Gold", "Ivory Gold"] },
    desc: "Flagship over-ear headphones with hybrid active noise cancellation, 45-hour battery life and GDE-tuned 40mm gold-plated drivers for a warm, detailed soundstage.",
    specs: { "Battery life": "45 hours (ANC on)", "Driver": "40mm gold-plated dynamic", Bluetooth: "5.3 with multipoint", "Charging": "USB-C, 10 min = 5 hrs", Weight: "254 g", Warranty: "12 months" } },
  { id: "chrono-gold-watch", name: "Chrono Gold Minimalist Watch", cat: "accessories", price: 145000, rating: 4.9, reviews: 96, img: "assets/img/p-watch.jpg?v=v17polish", tag: "new", stock: 9, ships: "WW", featured: true,
    variants: { label: "Strap", options: ["Black Leather", "Gold Steel", "Navy Leather"] },
    desc: "A refined 40mm dress watch with a brushed gold case, sapphire-coated glass and Japanese quartz movement. Understated, precise, unmistakably GDE.",
    specs: { "Case size": "40 mm brushed gold", Glass: "Sapphire-coated mineral", Movement: "Japanese quartz", "Water resistance": "5 ATM", "Strap width": "20 mm quick-release", Warranty: "24 months" } },
  { id: "velocity-sneakers", name: "Velocity Knit Sneakers", cat: "fashion", price: 98000, compare: 120000, rating: 4.7, reviews: 332, img: "assets/img/p-sneakers.jpg?v=v17polish", tag: "sale", stock: 22, ships: ["NG", "GH", "KE", "US"], featured: true,
    variants: { label: "Size (EU)", options: ["40", "41", "42", "43", "44", "45"] },
    desc: "Feather-light knit runners with responsive gold-fleck foam cushioning and a breathable one-piece upper. Built for city pace.",
    specs: { Upper: "Engineered stretch knit", Midsole: "Gold-fleck EVA foam", Outsole: "Anti-slip rubber pods", Weight: "245 g (size 43)", Fit: "True to size", Warranty: "6 months" } },
  { id: "terra-tote", name: "Terra Structured Leather Tote", cat: "fashion", price: 78000, compare: 92000, tag: "sale", rating: 4.6, reviews: 78, img: "assets/img/p-tote.jpg?v=v17polish", stock: 11, ships: ["NG", "GH", "KE"], featured: true,
    variants: { label: "Colour", options: ["Noir Black", "Deep Navy"] },
    desc: "Full-grain leather tote with polished gold hardware, suede lining and a padded 14-inch laptop sleeve. Carries a full day, beautifully.",
    specs: { Material: "Full-grain leather", Lining: "Micro-suede", "Fits laptop": "Up to 14 inches", Strap: "Double handle + detachable strap", Hardware: "Polished gold-tone", Warranty: "12 months" } },
  { id: "lumina-lamp", name: "Lumina Minimal Desk Lamp", cat: "home", price: 42000, rating: 4.5, reviews: 120, img: "assets/img/p-lamp.jpg?v=v17polish", stock: 18, ships: "WW", featured: true,
    variants: { label: "Finish", options: ["Black & Gold", "All Black"] },
    desc: "A sculptural desk lamp with a brushed gold stem, touch dimming and three warm-to-cool colour temperatures for focused work or slow evenings.",
    specs: { Brightness: "800 lm, stepless dimming", "Colour temp": "2700K–5000K (3 modes)", Control: "Touch-sensitive stem", Power: "USB-C, 12 W", Height: "42 cm adjustable", Warranty: "12 months" } },
  { id: "pulse-speaker", name: "Pulse 360 Smart Speaker", cat: "electronics", price: 88000, compare: 105000, rating: 4.7, reviews: 410, img: "assets/img/p-speaker.jpg?v=v17polish", tag: "sale", stock: 16, ships: "WW", featured: true,
    variants: { label: "Colour", options: ["Black / Gold Ring", "Navy"] },
    desc: "Room-filling 360° sound in a compact cylinder, with deep bass radiators, voice assistant support and an elegant brushed-gold base ring.",
    specs: { Output: "30 W, 360° dispersion", Battery: "18 hours playtime", Bluetooth: "5.2 + AUX", "Voice control": "Alexa / Google ready", Rating: "IPX5 splash-proof", Warranty: "12 months" } },
  { id: "silk-skincare", name: "Silk Glow Skincare Ritual Set", cat: "beauty", price: 65000, rating: 4.8, reviews: 169, img: "assets/img/p-skincare.jpg?v=v17polish", tag: "new", stock: 7, ships: ["NG", "GH"], featured: true,
    variants: { label: "Set", options: ["3-Piece Ritual", "5-Piece Deluxe"] },
    desc: "A complete amber-glass ritual: vitamin-C serum, hydrating essence and silk-finish moisturiser with 24k gold peptide complex. Region-formulated.",
    specs: { Includes: "Serum 30ml, Essence 100ml, Cream 50g", "Key actives": "Vitamin C, hyaluronic acid, gold peptide", "Skin type": "All skin types", "Free from": "Parabens, sulphates", "Shelf life": "12 months opened", Origin: "Formulated for West Africa" } },
  { id: "nomad-backpack", name: "Nomad Travel Backpack 25L", cat: "fashion", price: 72000, rating: 4.6, reviews: 87, img: "assets/img/p-backpack.jpg?v=v17polish", stock: 13, ships: "WW", featured: true,
    variants: { label: "Colour", options: ["Onyx Black", "Midnight Navy"] },
    desc: "A weatherproof 25L carry with padded 16-inch laptop bay, hidden passport pocket, USB pass-through and premium gold-tone zips.",
    specs: { Capacity: "25 L expandable", Laptop: "Padded 16-inch bay", Fabric: "900D weatherproof canvas", Extras: "USB pass-through, luggage strap", Weight: "1.1 kg", Warranty: "24 months" } },
  { id: "orbit-charger", name: "Orbit Mag Wireless Charger", cat: "electronics", price: 28500, rating: 4.4, reviews: 203, img: "assets/img/p-charger.jpg?v=v17polish", stock: 30, ships: "WW", featured: true,
    variants: { label: "Finish", options: ["Black / Gold Ring"] },
    desc: "15W magnetic fast-charging pad with perfect-align magnets, a brushed gold halo and a braided USB-C cable in the box.",
    specs: { Output: "15W fast wireless", Alignment: "Magnetic snap ring", Cable: "1.5m braided USB-C included", Safety: "Foreign-object & heat detection", Thickness: "6.5 mm", Warranty: "12 months" } },
];

/* --------------------------------------------------------------------------
   Commerce configuration — identical rules on every device
   -------------------------------------------------------------------------- */
const CURRENCIES = {
  NGN: { code: "NGN", sym: "₦", rate: 1, locale: "en-NG", label: "Naira", frac: 0 },
  USD: { code: "USD", sym: "$", rate: 1 / 1520, locale: "en-US", label: "US Dollar", frac: 2 },
  GBP: { code: "GBP", sym: "£", rate: 1 / 1930, locale: "en-GB", label: "Pound", frac: 2 },
  EUR: { code: "EUR", sym: "€", rate: 1 / 1660, locale: "de-DE", label: "Euro", frac: 2 },
};

// Detailed lanes for our core markets — every other country ships on the standard international lane.
const COUNTRY_CORE = {
  NG: { code: "NG", name: "Nigeria", flag: "🇳🇬", fee: 2500, freeOver: 300000, eta: "1–4 business days", expressFee: 6500, expressEta: "Same / next day (major cities)" },
  GH: { code: "GH", name: "Ghana", flag: "🇬🇭", fee: 12000, freeOver: 0, eta: "3–6 business days", expressFee: 20000, expressEta: "2–3 business days" },
  KE: { code: "KE", name: "Kenya", flag: "🇰🇪", fee: 14000, freeOver: 0, eta: "3–7 business days", expressFee: 23000, expressEta: "2–4 business days" },
  GB: { code: "GB", name: "United Kingdom", flag: "🇬🇧", fee: 26000, freeOver: 0, eta: "5–9 business days", expressFee: 42000, expressEta: "3–5 business days" },
  US: { code: "US", name: "United States", flag: "🇺🇸", fee: 28500, freeOver: 0, eta: "6–10 business days", expressFee: 46000, expressEta: "3–6 business days" },
};
const flagOf = (cc) => cc.replace(/./g, (ch) => String.fromCodePoint(ch.charCodeAt(0) + 127397));
const INTL_SHIP = { fee: 30000, freeOver: 0, eta: "7–14 business days", expressFee: 55000, expressEta: "4–8 business days" };
const COUNTRY_NAMES = [
  ["AD", "Andorra"], ["AE", "United Arab Emirates"], ["AF", "Afghanistan"], ["AG", "Antigua and Barbuda"], ["AI", "Anguilla"], ["AL", "Albania"], ["AM", "Armenia"], ["AO", "Angola"], ["AQ", "Antarctica"], ["AR", "Argentina"], ["AS", "American Samoa"], ["AT", "Austria"], ["AU", "Australia"], ["AW", "Aruba"], ["AX", "Åland Islands"], ["AZ", "Azerbaijan"],
  ["BA", "Bosnia and Herzegovina"], ["BB", "Barbados"], ["BD", "Bangladesh"], ["BE", "Belgium"], ["BF", "Burkina Faso"], ["BG", "Bulgaria"], ["BH", "Bahrain"], ["BI", "Burundi"], ["BJ", "Benin"], ["BL", "Saint Barthélemy"], ["BM", "Bermuda"], ["BN", "Brunei"], ["BO", "Bolivia"], ["BQ", "Caribbean Netherlands"], ["BR", "Brazil"], ["BS", "Bahamas"], ["BT", "Bhutan"], ["BV", "Bouvet Island"], ["BW", "Botswana"], ["BY", "Belarus"], ["BZ", "Belize"],
  ["CA", "Canada"], ["CC", "Cocos (Keeling) Islands"], ["CD", "DR Congo"], ["CF", "Central African Republic"], ["CG", "Congo"], ["CH", "Switzerland"], ["CI", "Côte d'Ivoire"], ["CK", "Cook Islands"], ["CL", "Chile"], ["CM", "Cameroon"], ["CN", "China"], ["CO", "Colombia"], ["CR", "Costa Rica"], ["CU", "Cuba"], ["CV", "Cabo Verde"], ["CW", "Curaçao"], ["CX", "Christmas Island"], ["CY", "Cyprus"], ["CZ", "Czechia"],
  ["DE", "Germany"], ["DJ", "Djibouti"], ["DK", "Denmark"], ["DM", "Dominica"], ["DO", "Dominican Republic"], ["DZ", "Algeria"],
  ["EC", "Ecuador"], ["EE", "Estonia"], ["EG", "Egypt"], ["EH", "Western Sahara"], ["ER", "Eritrea"], ["ES", "Spain"], ["ET", "Ethiopia"],
  ["FI", "Finland"], ["FJ", "Fiji"], ["FK", "Falkland Islands"], ["FM", "Micronesia"], ["FO", "Faroe Islands"], ["FR", "France"],
  ["GA", "Gabon"], ["GD", "Grenada"], ["GE", "Georgia"], ["GF", "French Guiana"], ["GG", "Guernsey"], ["GI", "Gibraltar"], ["GL", "Greenland"], ["GM", "Gambia"], ["GN", "Guinea"], ["GP", "Guadeloupe"], ["GQ", "Equatorial Guinea"], ["GR", "Greece"], ["GS", "South Georgia"], ["GT", "Guatemala"], ["GU", "Guam"], ["GW", "Guinea-Bissau"], ["GY", "Guyana"],
  ["HK", "Hong Kong"], ["HM", "Heard & McDonald Islands"], ["HN", "Honduras"], ["HR", "Croatia"], ["HT", "Haiti"], ["HU", "Hungary"],
  ["ID", "Indonesia"], ["IE", "Ireland"], ["IL", "Israel"], ["IM", "Isle of Man"], ["IN", "India"], ["IO", "British Indian Ocean Territory"], ["IQ", "Iraq"], ["IR", "Iran"], ["IS", "Iceland"], ["IT", "Italy"],
  ["JE", "Jersey"], ["JM", "Jamaica"], ["JO", "Jordan"], ["JP", "Japan"],
  ["KG", "Kyrgyzstan"], ["KH", "Cambodia"], ["KI", "Kiribati"], ["KM", "Comoros"], ["KN", "Saint Kitts and Nevis"], ["KP", "North Korea"], ["KR", "South Korea"], ["KW", "Kuwait"], ["KY", "Cayman Islands"], ["KZ", "Kazakhstan"],
  ["LA", "Laos"], ["LB", "Lebanon"], ["LC", "Saint Lucia"], ["LI", "Liechtenstein"], ["LK", "Sri Lanka"], ["LR", "Liberia"], ["LS", "Lesotho"], ["LT", "Lithuania"], ["LU", "Luxembourg"], ["LV", "Latvia"], ["LY", "Libya"],
  ["MA", "Morocco"], ["MC", "Monaco"], ["MD", "Moldova"], ["ME", "Montenegro"], ["MF", "Saint Martin"], ["MG", "Madagascar"], ["MH", "Marshall Islands"], ["MK", "North Macedonia"], ["ML", "Mali"], ["MM", "Myanmar"], ["MN", "Mongolia"], ["MO", "Macau"], ["MP", "Northern Mariana Islands"], ["MQ", "Martinique"], ["MR", "Mauritania"], ["MS", "Montserrat"], ["MT", "Malta"], ["MU", "Mauritius"], ["MV", "Maldives"], ["MW", "Malawi"], ["MX", "Mexico"], ["MY", "Malaysia"], ["MZ", "Mozambique"],
  ["NA", "Namibia"], ["NC", "New Caledonia"], ["NE", "Niger"], ["NF", "Norfolk Island"], ["NI", "Nicaragua"], ["NL", "Netherlands"], ["NO", "Norway"], ["NP", "Nepal"], ["NR", "Nauru"], ["NU", "Niue"], ["NZ", "New Zealand"],
  ["OM", "Oman"],
  ["PA", "Panama"], ["PE", "Peru"], ["PF", "French Polynesia"], ["PG", "Papua New Guinea"], ["PH", "Philippines"], ["PK", "Pakistan"], ["PL", "Poland"], ["PM", "Saint Pierre and Miquelon"], ["PN", "Pitcairn Islands"], ["PR", "Puerto Rico"], ["PS", "Palestine"], ["PT", "Portugal"], ["PW", "Palau"], ["PY", "Paraguay"],
  ["QA", "Qatar"],
  ["RE", "Réunion"], ["RO", "Romania"], ["RS", "Serbia"], ["RU", "Russia"], ["RW", "Rwanda"],
  ["SA", "Saudi Arabia"], ["SB", "Solomon Islands"], ["SC", "Seychelles"], ["SD", "Sudan"], ["SE", "Sweden"], ["SG", "Singapore"], ["SH", "Saint Helena"], ["SI", "Slovenia"], ["SJ", "Svalbard and Jan Mayen"], ["SK", "Slovakia"], ["SL", "Sierra Leone"], ["SM", "San Marino"], ["SN", "Senegal"], ["SO", "Somalia"], ["SR", "Suriname"], ["SS", "South Sudan"], ["ST", "São Tomé and Príncipe"], ["SV", "El Salvador"], ["SX", "Sint Maarten"], ["SY", "Syria"], ["SZ", "Eswatini"],
  ["TC", "Turks and Caicos Islands"], ["TD", "Chad"], ["TF", "French Southern Territories"], ["TG", "Togo"], ["TH", "Thailand"], ["TJ", "Tajikistan"], ["TK", "Tokelau"], ["TL", "Timor-Leste"], ["TM", "Turkmenistan"], ["TN", "Tunisia"], ["TO", "Tonga"], ["TR", "Türkiye"], ["TT", "Trinidad and Tobago"], ["TV", "Tuvalu"], ["TW", "Taiwan"], ["TZ", "Tanzania"],
  ["UA", "Ukraine"], ["UG", "Uganda"], ["UM", "U.S. Outlying Islands"], ["UY", "Uruguay"], ["UZ", "Uzbekistan"],
  ["VA", "Vatican City"], ["VC", "Saint Vincent and the Grenadines"], ["VE", "Venezuela"], ["VG", "British Virgin Islands"], ["VI", "U.S. Virgin Islands"], ["VN", "Vietnam"], ["VU", "Vanuatu"],
  ["WF", "Wallis and Futuna"], ["WS", "Samoa"],
  ["YE", "Yemen"], ["YT", "Mayotte"],
  ["ZA", "South Africa"], ["ZM", "Zambia"], ["ZW", "Zimbabwe"],
];
const COUNTRIES = { ...COUNTRY_CORE };
COUNTRY_NAMES.forEach(([code, name]) => { COUNTRIES[code] = { code, name, flag: flagOf(code), ...INTL_SHIP }; });
// Nigeria pinned to the top, every other country alphabetical
const countriesSorted = Object.values(COUNTRIES).sort((a, b) => (a.code === "NG" ? -1 : b.code === "NG" ? 1 : a.name.localeCompare(b.name)));
// Currency rule: the 4 supported currencies stay as-is. A country whose currency is one of
// them prices in it (NG→NGN, GB→GBP, US→USD, eurozone→EUR); every other country proceeds in USD.
const EUROZONE = new Set(["AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES", "AD", "MC", "SM", "VA", "ME", "GP", "MQ", "RE", "YT", "GF", "PM", "BL", "MF"]);
const currencyForCountry = (cc) => (cc === "NG" ? "NGN" : cc === "GB" ? "GBP" : cc === "US" ? "USD" : EUROZONE.has(cc) ? "EUR" : "USD");

const PROMO_CODES = { GOLD10: 0.10, GDEDROPS5: 0.05 };

/* --------------------------------------------------------------------------
   Tiny store over localStorage
   -------------------------------------------------------------------------- */
const store = {
  get(k, fb) { try { const v = localStorage.getItem("gde_" + k); return v === null ? fb : JSON.parse(v); } catch { return fb; } },
  set(k, v) { localStorage.setItem("gde_" + k, JSON.stringify(v)); },
};

let currency = store.get("currency", "NGN");
let country = store.get("country", "NG");
if (!CURRENCIES[currency]) currency = "NGN";
if (!COUNTRIES[country]) country = "NG";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* --------------------------------------------------------------------------
   Money — changing currency only re-renders prices, never the catalog
   -------------------------------------------------------------------------- */
function money(ngn) {
  const c = CURRENCIES[currency];
  const val = ngn * c.rate;
  try {
    return new Intl.NumberFormat(c.locale, { style: "currency", currency: c.code, minimumFractionDigits: c.frac, maximumFractionDigits: c.frac }).format(val);
  } catch {
    return c.sym + val.toFixed(c.frac);
  }
}
function setCurrency(code) {
  if (!CURRENCIES[code] || code === currency) return;
  currency = code; store.set("currency", code);
  document.dispatchEvent(new CustomEvent("gde:prefs"));
  syncPrefUI();
  toast(`Prices now shown in ${CURRENCIES[code].label} (${code})`, "success");
}
function setCountry(code) {
  if (!COUNTRIES[code] || code === country) return;
  country = code; store.set("country", code);
  // Auto-resolve payment currency: NG→NGN, GB→GBP, US→USD, eurozone→EUR, everything else→USD.
  const cur = currencyForCountry(code);
  if (cur !== currency) { currency = cur; store.set("currency", cur); }
  document.dispatchEvent(new CustomEvent("gde:prefs"));
  syncPrefUI();
  toast(`Delivering to ${COUNTRIES[code].name} · only items that ship there are shown. Prices in ${CURRENCIES[currency].label} (${currency}).`, "success");
}
// "WW" = ships worldwide; otherwise an explicit list of country codes. Anything that
// cannot ship to the selected country is never displayed.
const shipsTo = (p, cc = country) => p.ships === "WW" || p.ships.includes(cc);

/* --------------------------------------------------------------------------
   Toasts
   -------------------------------------------------------------------------- */
function toast(msg, type = "info", ic) {
  let zone = $(".toast-zone");
  if (!zone) { zone = document.createElement("div"); zone.className = "toast-zone"; document.body.appendChild(zone); }
  const t = document.createElement("div");
  t.className = "toast " + (type === "success" ? "t-success" : type === "error" ? "t-error" : "");
  t.innerHTML = `${ic || (type === "success" ? I.checkC : type === "error" ? I.warn : I.bell)}<span>${esc(msg)}</span>`;
  zone.appendChild(t);
  setTimeout(() => { t.classList.add("leaving"); setTimeout(() => t.remove(), 300); }, 3200);
}

/* --------------------------------------------------------------------------
   Overlay + drawers
   -------------------------------------------------------------------------- */
let openLayers = [];
function lockScroll() { document.body.classList.toggle("no-scroll", openLayers.length > 0); }
function openLayer(el) {
  const overlay = $("#overlay");
  el.classList.add("show"); overlay.classList.add("show");
  if (!openLayers.includes(el)) openLayers.push(el);
  lockScroll();
  const closeBtn = $("[data-close]", el); if (closeBtn) closeBtn.focus({ preventScroll: true });
}
function closeLayer(el) {
  el.classList.remove("show");
  openLayers = openLayers.filter((x) => x !== el);
  if (!openLayers.length) $("#overlay").classList.remove("show");
  lockScroll();
}
function closeAllLayers() { [...openLayers].forEach(closeLayer); }
function bindLayers() {
  $("#overlay").addEventListener("click", closeAllLayers);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAllLayers(); });
  $$("[data-close]").forEach((b) => b.addEventListener("click", () => closeLayer(b.closest(".drawer, .sheet"))));
}

/* --------------------------------------------------------------------------
   Header / footer injection — one source, every page
   -------------------------------------------------------------------------- */
const LOGO_SVG = `<span class="gde-logo-mark" aria-hidden="true">GDE</span>`;

/* Payment brand marks — self-contained inline SVG wordmark approximations
   (no external images, fully offline/preview-safe) */
const PAYMARK = {
  visa: `<svg viewBox="0 0 48 15" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><text x="2" y="11.6" font-family="Arial, Helvetica, sans-serif" font-size="12.5" font-weight="900" font-style="italic" fill="#1a1f71" letter-spacing="1.2">VISA</text><path d="M1.5 3.2 7.2 1.5 5.2 5.5Z" fill="#ec6608"/></svg>`,
  mc: `<svg viewBox="0 0 34 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="12" cy="9" r="8" fill="#eb001b"/><circle cx="22" cy="9" r="8" fill="#f79e1b"/><path d="M17 2.76a8 8 0 0 1 0 12.48a8 8 0 0 1 0-12.48Z" fill="#ff5f00"/></svg>`,
  verve: `<svg viewBox="0 0 52 15" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><text x="1" y="10.6" font-family="Arial, Helvetica, sans-serif" font-size="11.5" font-weight="800" fill="#e05b26" letter-spacing="0.5">verve</text><path d="M2 12.6q23 3 48-0.6" stroke="#e05b26" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`,
  transfer: `<svg viewBox="0 0 20 15" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 0 19.6 4.6H0.4Z" fill="#3a3f47"/><rect x="2.6" y="5.6" width="2.6" height="6.2" fill="#3a3f47"/><rect x="8.7" y="5.6" width="2.6" height="6.2" fill="#3a3f47"/><rect x="14.8" y="5.6" width="2.6" height="6.2" fill="#3a3f47"/><rect x="0.7" y="12.5" width="18.6" height="1.9" rx="0.6" fill="#3a3f47"/></svg>`,
};
const PAYKEYS = { visa: "Visa", mc: "Mastercard", verve: "Verve", transfer: "Bank transfer" };
function payChips(keys, cls) {
  return keys
    .map(
      (k) =>
        `<span class="pay-chip${cls ? " " + cls : ""}" title="${PAYKEYS[k]}" role="img" aria-label="${PAYKEYS[k]}">${PAYMARK[k]}${
          k === "transfer" ? `<span class="pay-chip-txt">Bank transfer</span>` : ""
        }</span>`
    )
    .join("");
}

function headerHTML() {
  const navLinks = [
    ["index.html", "Home"],
    ["shop.html", "Shop All"],
    ["shop.html?cat=electronics", "Electronics"],
    ["shop.html?cat=fashion", "Fashion"],
    ["shop.html?cat=home", "Home & Living"],
    ["shop.html?cat=beauty", "Beauty"],
    ["dashboard.html", "My Account"],
  ];
  const page = document.body.dataset.page;
  const deskNav = navLinks.map(([h, t]) => {
    const active = (page === "home" && h === "index.html") || (page === "shop" && h.startsWith("shop")) || (page === "dashboard" && h.startsWith("dashboard"));
    return `<a href="${h}" class="${active && !h.includes("cat=") ? "is-active" : ""}">${t}</a>`;
  }).join("");

  return `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="top-strip">
      <div class="container">
        <span class="strip-note"><strong>This week:</strong> 25% off the pieces we love most · code GOLD10 at checkout.</span>
        <span class="only-desktop">Nationwide delivery · Secure card &amp; transfer payments · +234 800 GDE SHOP</span>
      </div>
    </div>
    <div class="header-main">
      <div class="container">
        <button class="icon-btn nav-toggle only-mobile" id="navToggle" aria-label="Open menu" aria-controls="navDrawer">${I.menu}</button>
        <a class="brand" href="index.html" aria-label="GDEDROPS Store — home">
          ${LOGO_SVG}
          <span class="brand-word">
            <span class="brand-name">GDE<span class="gold-text">DROPS</span></span>
            <span class="brand-sub">Premium Store by GDE</span>
          </span>
        </a>
        <form class="header-search" id="searchDesktop" role="search">
          <span class="search-ic">${I.search}</span>
          <input class="input" type="search" name="q" placeholder="Search products, brands and categories…" autocomplete="off" aria-label="Search products">
          <button type="submit">Search</button>
        </form>
        <div class="header-actions">
          <button class="icon-btn search-toggle only-mobile" id="searchToggle" aria-expanded="false" aria-controls="searchMobileRow" aria-label="Search">${I.search}</button>
          <div class="pill-select" id="curPill" data-pref="currency"></div>
          <div class="pill-select only-desktop" id="ctyPill" data-pref="country"></div>
          <a class="icon-btn acct-btn only-desktop" id="acctBtn" href="auth.html"></a>
          <button class="icon-btn" id="cartBtn" aria-label="Open cart">
            ${I.cart}<span class="badge-dot" id="cartCount" hidden>0</span>
          </button>
        </div>
      </div>
    </div>
    <div class="mobile-search-row only-mobile" id="searchMobileRow">
      <div class="container">
        <form class="header-search" id="searchMobile" role="search">
          <span class="search-ic">${I.search}</span>
          <input class="input" type="search" name="q" placeholder="Search GDEDROPS…" autocomplete="off" aria-label="Search products">
          <button type="submit" aria-label="Search">Go</button>
        </form>
      </div>
    </div>
    <nav class="main-nav" aria-label="Primary">
      <div class="container">
        ${deskNav}
        <a class="nav-cta" href="shop.html?tag=sale">This week's offers</a>
      </div>
    </nav>
  </header>`;
}

function footerHTML() {
  return `
  <footer class="site-footer">
    <div class="footer-top">
      <div class="container footer-grid">
        <div class="footer-brand">
          <a class="brand" href="index.html" aria-label="GDEDROPS Store — home">
            ${LOGO_SVG}
            <span class="brand-word">
              <span class="brand-name">GDE<span class="gold-text">DROPS</span></span>
              <span class="brand-sub">Premium Store by GDE</span>
            </span>
          </a>
          <p>GDEDROPS is the premium storefront of Goodness Digital Enterprise · curated tech and lifestyle essentials, delivered across Nigeria and beyond.</p>
          <ul class="footer-contact mt-2">
            <li>${I.pin}<span>24 Admiralty Way, Lekki Phase 1, Lagos, Nigeria</span></li>
            <li>${I.phone}<a href="tel:+2348000000000"><span>+234 800 000 0000</span></a></li>
            <li>${I.mail}<a href="mailto:hello@gdedrops.store"><span>hello@gdedrops.store</span></a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-title">Shop</h4>
          <div class="footer-links">
            <a href="shop.html">All Products</a>
            <a href="shop.html?cat=electronics">Electronics</a>
            <a href="shop.html?cat=fashion">Fashion</a>
            <a href="shop.html?cat=home">Home &amp; Living</a>
            <a href="shop.html?cat=beauty">Beauty</a>
            <a href="shop.html?cat=accessories">Accessories</a>
          </div>
        </div>
        <div>
          <h4 class="footer-title">Customer Care</h4>
          <div class="footer-links">
            <a href="dashboard.html#orders">Track your order</a>
            <a href="dashboard.html#delivery">Delivery details</a>
            <a href="dashboard.html#notifications">Notifications</a>
            <a href="${getUser() ? "dashboard.html" : "auth.html"}" id="footAuthLink">${getUser() ? "My Account" : "Sign in / Register"}</a>
            <a href="checkout.html">Checkout</a>
          </div>
        </div>
        <div>
          <h4 class="footer-title">Company</h4>
          <div class="footer-links">
            <a href="about.html">About Us</a>
            <a href="contact.html">Contact Us</a>
            <a href="community.html">Join Our Community</a>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <span>© ${new Date().getFullYear()} Goodness Digital Enterprise (GDE) · Made with care in Lagos.</span>
        <div class="pay-badges">${payChips(["visa", "mc", "verve", "transfer"])}</div>
      </div>
    </div>
  </footer>`;
}

/* Navigation drawer + filter sheet + cart drawer shells (shared) */
function shellHTML() {
  const cats = CATEGORIES.map((c) => `<a href="shop.html?cat=${c.id}">${I.grid}${esc(c.name)} ${I.chevR}</a>`).join("");
  const user = store.get("user", null);
  return `
  <div class="overlay" id="overlay"></div>

  <aside class="drawer" id="navDrawer" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="drawer-head">
      <a class="brand" href="index.html">${LOGO_SVG}
        <span class="brand-word"><span class="brand-name">GDE<span class="gold-text">DROPS</span></span><span class="brand-sub">Premium Store</span></span>
      </a>
      <button class="icon-btn" data-close aria-label="Close menu">${I.close}</button>
    </div>
    <div class="drawer-body">
      <nav class="drawer-nav" aria-label="Mobile">
        <a href="index.html">${I.home} Home</a>
        <a href="shop.html">${I.grid} Shop All Products ${I.chevR}</a>
        ${cats}
        <a href="shop.html?tag=sale"><span style="color:var(--gold)">★</span> This week's offers ${I.chevR}</a>
      </nav>
      <div class="drawer-hr"></div>
      <p class="drawer-label">Account</p>
      <nav class="drawer-nav" id="drawerAccount">
        ${user
          ? `<a href="dashboard.html">${I.user} ${esc(user.name)} · Dashboard</a>
             <button class="linklike" id="drawerSignOut">${I.out} Sign out</button>`
          : `<a href="auth.html">${I.user} Sign in / Create account</a>`}
      </nav>
      <div class="drawer-hr"></div>
      <p class="drawer-label">Preferences</p>
      <div class="field-row-2">
        <div class="field" style="margin:0">
          <label for="drawerCurrency">Currency</label>
          <select class="select" id="drawerCurrency">
            ${Object.values(CURRENCIES).map((c) => `<option value="${c.code}" ${c.code === currency ? "selected" : ""}>${c.code} (${c.sym})</option>`).join("")}
          </select>
        </div>
        <div class="field" style="margin:0">
          <label for="drawerCountry">Deliver to</label>
          <select class="select" id="drawerCountry">
            ${countriesSorted.map((c) => `<option value="${c.code}" ${c.code === country ? "selected" : ""}>${c.flag} ${esc(c.name)}</option>`).join("")}
          </select>
        </div>
      </div>
    </div>
    <div class="drawer-foot small muted">© ${new Date().getFullYear()} Goodness Digital Enterprise</div>
  </aside>

  <aside class="drawer drawer--right" id="cartDrawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
    <div class="drawer-head">
      <span class="drawer-title">Your Cart <span class="muted small" id="cartDrawerCount"></span></span>
      <button class="icon-btn" data-close aria-label="Close cart">${I.close}</button>
    </div>
    <div class="drawer-body" id="cartDrawerBody"></div>
    <div class="drawer-foot" id="cartDrawerFoot"></div>
  </aside>

  <div class="sheet" id="filterSheet" role="dialog" aria-modal="true" aria-label="Filters">
    <div class="drawer-head">
      <span class="drawer-title">Filters</span>
      <button class="icon-btn" data-close aria-label="Close filters">${I.close}</button>
    </div>
    <div class="drawer-body" id="filterSheetBody"></div>
    <div class="drawer-foot" style="display:flex;gap:10px">
      <button class="btn btn-dark btn-block" id="filtersClear">Clear all</button>
      <button class="btn btn-block" data-close>Show results</button>
    </div>
  </div>`;
}

/* --------------------------------------------------------------------------
   Preference pill dropdowns (currency / country) in header
   -------------------------------------------------------------------------- */
function pillHTML(kind) {
  if (kind === "currency") {
    const cur = CURRENCIES[currency];
    return `
      <button type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="Currency: ${cur.code}">
        <span class="gold-text" style="font-weight:800">${cur.sym}</span>
        <span>${cur.code}</span><span class="sel-sub muted" style="font-weight:500">&nbsp;· NGN base</span>${I.chevD}
      </button>
      <div class="pill-menu" role="listbox" aria-label="Choose currency">
        ${Object.values(CURRENCIES).map((c) => `
          <button type="button" role="option" data-cur="${c.code}" aria-checked="${c.code === currency}">
            <span>${c.sym} ${c.code} · ${c.label}</span>${I.tick}
          </button>`).join("")}
      </div>`;
  }
  const cty = COUNTRIES[country];
  return `
    <button type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="Deliver to: ${cty.name}">
      <span>${cty.flag}</span><span class="sel-sub">Deliver to</span><span>${esc(cty.name)}</span>${I.chevD}
    </button>
    <div class="pill-menu" role="listbox" style="min-width:210px" aria-label="Choose delivery country">
      ${countriesSorted.map((c) => `
        <button type="button" role="option" data-cty="${c.code}" aria-checked="${c.code === country}">
          <span>${c.flag} ${esc(c.name)}</span>${I.tick}
        </button>`).join("")}
    </div>`;
}

function syncPrefUI() {
  $$(".pill-select").forEach((pill) => { pill.innerHTML = pillHTML(pill.dataset.pref); });
  const dc = $("#drawerCurrency"), dct = $("#drawerCountry");
  if (dc) dc.value = currency;
  if (dct) dct.value = country;
}

function bindPills() {
  document.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill-select");
    // close others when clicking outside
    if (!pill) { $$(".pill-select.open").forEach((p) => { p.classList.remove("open"); $("button", p).setAttribute("aria-expanded", "false"); }); return; }
    const menuBtn = e.target.closest("button[aria-haspopup]");
    const optCur = e.target.closest("[data-cur]");
    const optCty = e.target.closest("[data-cty]");
    if (menuBtn) {
      const was = pill.classList.contains("open");
      $$(".pill-select.open").forEach((p) => { p.classList.remove("open"); $("button", p).setAttribute("aria-expanded", "false"); });
      pill.classList.toggle("open", !was);
      menuBtn.setAttribute("aria-expanded", String(!was));
    } else if (optCur) { setCurrency(optCur.dataset.cur); pill.classList.remove("open"); }
    else if (optCty) { setCountry(optCty.dataset.cty); pill.classList.remove("open"); }
  });
}

/* --------------------------------------------------------------------------
   Cart — single logic shared across every page
   -------------------------------------------------------------------------- */
const getCart = () => store.get("cart", []);
const saveCart = (c) => { store.set("cart", c); renderCartCount(); renderCartDrawer(); document.dispatchEvent(new CustomEvent("gde:cart")); };

function addToCart(id, variant, qty = 1, silent = false) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  if (!shipsTo(p)) { toast(`“${p.name}” is not yet available for delivery to ${COUNTRIES[country].name}.`, "error"); return; }
  const cart = getCart();
  const key = id + "|" + (variant || "");
  const line = cart.find((l) => l.key === key);
  if (line) line.qty = Math.min(line.qty + qty, p.stock);
  else cart.push({ key, id, variant: variant || "", qty: Math.min(qty, p.stock) });
  saveCart(cart);
  if (!silent) { toast(`${p.name} added to cart`, "success"); openLayer($("#cartDrawer")); }
}
function setQty(key, qty) {
  const cart = getCart();
  const line = cart.find((l) => l.key === key);
  if (!line) return;
  const p = PRODUCTS.find((x) => x.id === line.id);
  line.qty = Math.max(1, Math.min(qty, p ? p.stock : 99));
  saveCart(cart);
}
function removeLine(key) { saveCart(getCart().filter((l) => l.key !== key)); }
function cartDetailed() {
  return getCart().map((l) => {
    const p = PRODUCTS.find((x) => x.id === l.id);
    return p ? { ...l, p, line: p.price * l.qty, available: shipsTo(p) } : null;
  }).filter(Boolean);
}
const cartCount = () => getCart().reduce((s, l) => s + l.qty, 0);
const cartSubtotal = () => cartDetailed().reduce((s, l) => s + l.line, 0);
function deliveryFee(sub, method = "standard") {
  const c = COUNTRIES[country];
  if (method === "express") return c.expressFee;
  if (c.freeOver && sub >= c.freeOver) return 0;
  return c.fee;
}

function renderCartCount() {
  const n = cartCount();
  const b = $("#cartCount");
  if (b) { b.textContent = n; b.hidden = n === 0; }
  const dcc = $("#cartDrawerCount");
  if (dcc) dcc.textContent = n ? `· ${n} item${n > 1 ? "s" : ""}` : "";
}

function renderCartDrawer() {
  const body = $("#cartDrawerBody"), foot = $("#cartDrawerFoot");
  if (!body) return;
  const items = cartDetailed();
  if (!items.length) {
    body.innerHTML = `<div class="empty-state" style="margin-top:24px">
      ${I.cart}<h3>Your cart is empty</h3><p>Nothing here yet · go find something you'll love.</p>
      <a class="btn" href="shop.html">Start shopping</a></div>`;
    foot.innerHTML = "";
    renderCartCount();
    return;
  }
  body.innerHTML = items.map((l) => `
    <div class="cd-item">
      <a href="product.html?id=${l.id}"><img src="${l.p.img}" alt="${esc(l.p.name)}"></a>
      <div>
        <div class="cd-name">${esc(l.p.name)}</div>
        <div class="cd-meta">${l.variant ? esc(l.variant) + " · " : ""}${money(l.p.price)}</div>
        <div class="cd-qty">
          <button data-cdq="-1" data-key="${l.key}" aria-label="Decrease quantity">−</button>
          <span>${l.qty}</span>
          <button data-cdq="1" data-key="${l.key}" aria-label="Increase quantity">+</button>
        </div>
        ${!l.available ? `<div class="p-unavail-note">${I.warn} Unavailable for ${COUNTRIES[country].name}</div>` : ""}
      </div>
      <div class="cd-right">
        <b>${money(l.line)}</b>
        <button class="rm" data-rm="${l.key}">Remove</button>
      </div>
    </div>`).join("");
  const sub = cartSubtotal();
  foot.innerHTML = `
    <div class="sum-row" style="font-size:15px"><span>Subtotal</span><b style="color:var(--gold-2);font-family:var(--font-head)">${money(sub)}</b></div>
    <div class="small muted" style="margin:4px 0 12px">Delivery calculated at checkout · ${COUNTRIES[country].flag} ${COUNTRIES[country].name}</div>
    <div style="display:grid;gap:9px">
      <a class="btn btn-block" href="checkout.html">Checkout securely</a>
      <a class="btn btn-dark btn-block" href="cart.html">View cart</a>
    </div>`;
  renderCartCount();
}

/* --------------------------------------------------------------------------
   Wishlist (light)
   -------------------------------------------------------------------------- */
const getWish = () => store.get("wish", []);
function toggleWish(id, btn) {
  let w = getWish();
  if (w.includes(id)) { w = w.filter((x) => x !== id); toast("Removed from wishlist"); }
  else { w.push(id); toast("Saved to wishlist", "success", I.heart); }
  store.set("wish", w);
  if (btn) btn.classList.toggle("is-on", w.includes(id));
}

/* --------------------------------------------------------------------------
   Session / auth
   -------------------------------------------------------------------------- */
const getUser = () => store.get("user", null);
function signIn(name, email) {
  store.set("user", { name, email, phone: "" });
  seedUserData(email);
  syncAccountUI();
}
function signOut() { localStorage.removeItem("gde_user"); toast("Signed out. See you soon!"); setTimeout(() => (location.href = "index.html"), 500); }
function seedUserData(email) {
  if (!store.get("orders", null)) {
    store.set("orders", [
      { no: "GDE-841207", date: "2026-10-13", status: "In transit", items: [{ id: "aurora-headphones", variant: "Midnight Black", qty: 1 }], total: 187500, dest: country },
      { no: "GDE-836502", date: "2026-09-28", status: "Delivered", items: [{ id: "lumina-lamp", variant: "Black & Gold", qty: 1 }, { id: "orbit-charger", variant: "Black / Gold Ring", qty: 1 }], total: 73000, dest: country },
      { no: "GDE-827744", date: "2026-09-05", status: "Delivered", items: [{ id: "pulse-speaker", variant: "Black / Gold Ring", qty: 1 }], total: 90500, dest: country },
    ]);
  }
  if (!store.get("notifs", null)) {
    store.set("notifs", [
      { id: 1, type: "order", title: "Order GDE-841207 is on its way", body: "Your Aurora ANC Headphones left our Lagos hub and will arrive within 1–4 business days.", time: "2 hours ago", read: false },
      { id: 2, type: "promo", title: "Gold Week: up to 25% off", body: "Member prices are live on headphones, speakers and sneakers until Sunday.", time: "1 day ago", read: false },
      { id: 3, type: "account", title: "Welcome to GDEDROPS", body: "Your account is ready. Save a delivery address to check out faster next time.", time: "3 days ago", read: true },
    ]);
  }
  if (!store.get("addresses", null)) {
    store.set("addresses", [
      { id: "a1", label: "Home", name: getUser()?.name || "Customer", phone: "+234 803 000 1122", line: "12B Fola Osibo Rd, Lekki Phase 1", city: "Lagos", state: "Lagos", country: "NG", def: true },
      { id: "a2", label: "Office", name: getUser()?.name || "Customer", phone: "+234 805 000 8899", line: "Plot 14 Woji Estate, GRA Phase 2", city: "Port Harcourt", state: "Rivers", country: "NG", def: false },
    ]);
  }
}
function syncAccountUI() {
  const u = getUser();
  const acct = $("#acctBtn");
  if (acct) acct.innerHTML = u ? `${I.user}<span class="acct-label">${esc(u.name.split(" ")[0])}</span>` : `${I.user}<span class="acct-label">Account</span>`;
  if (acct) acct.href = u ? "dashboard.html" : "auth.html";
  const footLink = $("#footAuthLink");
  if (footLink) { footLink.href = u ? "dashboard.html" : "auth.html"; footLink.textContent = u ? "My Account" : "Sign in / Register"; }
}

/* --------------------------------------------------------------------------
   Product card renderer (shared by home/shop/related)
   -------------------------------------------------------------------------- */
function starsHTML(r) {
  let h = "";
  for (let i = 1; i <= 5; i++) h += `<svg viewBox="0 0 24 24" fill="${i <= Math.round(r) ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.6"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`;
  return `<span class="stars">${h}</span>`;
}
function productCard(p) {
  const ok = shipsTo(p);
  const wish = getWish().includes(p.id);
  return `
  <article class="p-card" data-pid="${p.id}">
    <a class="p-media" href="product.html?id=${p.id}" aria-label="${esc(p.name)}">
      <img src="${p.img}" alt="${esc(p.name)}" loading="lazy">
      <span class="p-flags">
        ${p.tag === "sale" ? `<span class="flag flag--sale">-${Math.round((1 - p.price / p.compare) * 100)}%</span>` : ""}
        ${p.tag === "new" ? `<span class="flag flag--new">New</span>` : ""}
        ${!ok ? `<span class="flag flag--unavail">Not in ${country}</span>` : ""}
      </span>
    </a>
    <button class="p-wish ${wish ? "is-on" : ""}" data-wish="${p.id}" aria-label="Save to wishlist">${I.heart}</button>
    <div class="p-body">
      <span class="p-cat">${esc(CATEGORIES.find((c) => c.id === p.cat)?.name || p.cat)}</span>
      <h3 class="p-name"><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
      <div class="p-rating">${starsHTML(p.rating)}<span>${p.rating} (${p.reviews})</span></div>
      <div class="p-price-row"><span class="p-price">${money(p.price)}</span>${p.compare ? `<span class="p-compare">${money(p.compare)}</span>` : ""}</div>
      ${!ok ? `<div class="p-unavail-note">${I.warn} Doesn't ship to ${COUNTRIES[country].name} yet</div>` : ""}
      <div class="p-foot">
        <button class="btn ${ok ? "" : "btn-dark"}" data-add="${p.id}" ${ok ? "" : "disabled"}>${ok ? "Add to cart" : "Unavailable here"}</button>
      </div>
    </div>
  </article>`;
}

/* global click delegation for cards */
function bindCardActions() {
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) { addToCart(add.dataset.add, "", 1); return; }
    const w = e.target.closest("[data-wish]");
    if (w) { toggleWish(w.dataset.wish, w); return; }
  });
}

/* qty delegation inside cart drawer */
function bindCartDrawer() {
  document.addEventListener("click", (e) => {
    const q = e.target.closest("[data-cdq]");
    if (q) { const l = getCart().find((x) => x.key === q.dataset.key); if (l) setQty(q.dataset.key, l.qty + Number(q.dataset.cdq)); return; }
    const rm = e.target.closest("[data-rm]");
    if (rm) { removeLine(rm.dataset.rm); toast("Item removed"); }
  });
}

/* ==========================================================================
   PAGE: HOME
   ========================================================================== */
function initHome() {
  const renderGrids = () => {
    $("#featuredGrid").innerHTML = PRODUCTS.filter((p) => shipsTo(p) && p.featured).slice(0, 8).map(productCard).join("");
    $("#dealsGrid").innerHTML = PRODUCTS.filter((p) => shipsTo(p) && p.compare).slice(0, 4).map(productCard).join("");
  };
  renderGrids();
  document.addEventListener("gde:prefs", renderGrids); // re-price & re-flag on currency/destination change
  $("#catGrid").innerHTML = CATEGORIES.map((c) => {
    const n = PRODUCTS.filter((p) => p.cat === c.id && shipsTo(p)).length;
    return `<a class="cat-tile" href="shop.html?cat=${c.id}">
      <img src="${c.img}" alt="${esc(c.name)}" loading="lazy">
      <span class="cat-meta"><span><b>${esc(c.name)}</b><span>${n} products</span></span>${I.arrowR}</span>
    </a>`;
  }).join("");
  // countdown to Sunday midnight
  const cd = $("#promoCountdown");
  if (cd) {
    const tick = () => {
      const now = new Date(); const end = new Date(now);
      end.setDate(now.getDate() + ((7 - now.getDay()) % 7 || 7)); end.setHours(23, 59, 59, 0);
      let s = Math.max(0, Math.floor((end - now) / 1000));
      const d = Math.floor(s / 86400); s %= 86400;
      const h = Math.floor(s / 3600); s %= 3600;
      const m = Math.floor(s / 60); const sec = s % 60;
      cd.innerHTML = `<b>${d}<small>days</small></b><b>${String(h).padStart(2, "0")}<small>hrs</small></b><b>${String(m).padStart(2, "0")}<small>min</small></b><b>${String(sec).padStart(2, "0")}<small>sec</small></b>`;
    };
    tick(); setInterval(tick, 1000);
  }
}

/* ==========================================================================
   PAGE: SHOP
   ========================================================================== */
const shopState = { q: "", cats: new Set(), min: "", max: "", onSale: false, sort: "relevance", page: 1 };
const PER_PAGE = 8;

function shopFilterList() {
  let list = PRODUCTS.filter((p) => {
    if (shopState.cats.size && !shopState.cats.has(p.cat)) return false;
    if (shopState.q && !(p.name.toLowerCase().includes(shopState.q) || p.cat.includes(shopState.q))) return false;
    if (shopState.min && p.price < shopState.min * 1) return false;
    if (shopState.max && p.price > shopState.max * 1) return false;
    if (!shipsTo(p)) return false; // never display items that can't be delivered to the selected country
    if (shopState.onSale && !p.compare) return false;
    return true;
  });
  const s = shopState.sort;
  if (s === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (s === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (s === "rating") list.sort((a, b) => b.rating - a.rating);
  else if (s === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  else list.sort((a, b) => (b.tag === "new") - (a.tag === "new") || b.reviews - a.reviews);
  return list;
}

function filterPanelHTML() {
  const priceMax = Math.max(...PRODUCTS.map((p) => p.price));
  return `
  <div class="filter-panel" id="filterPanel">
    <div class="fgroup">
      <div class="fgroup-title">Category</div>
      ${CATEGORIES.map((c) => {
        const n = PRODUCTS.filter((p) => p.cat === c.id && shipsTo(p)).length;
        return `<label class="fcheck"><input type="checkbox" data-fcat="${c.id}" ${shopState.cats.has(c.id) ? "checked" : ""}><span>${esc(c.name)}</span><span class="cnt">${n}</span></label>`;
      }).join("")}
    </div>
    <div class="fgroup">
      <div class="fgroup-title">Price (₦)</div>
      <div class="price-range">
        <input class="input" id="fmin" type="number" inputmode="numeric" placeholder="Min" min="0" value="${shopState.min}">
        <span class="muted">—</span>
        <input class="input" id="fmax" type="number" inputmode="numeric" placeholder="${priceMax.toLocaleString()}" min="0" value="${shopState.max}">
      </div>
    </div>
    <div class="fgroup">
      <div class="fgroup-title">Offers</div>
      <label class="fcheck"><input type="checkbox" id="fsale" ${shopState.onSale ? "checked" : ""}><span>On sale this week</span></label>
    </div>
  </div>`;
}

function renderFilterChips() {
  const zone = $("#activeChips");
  const chips = [];
  shopState.cats.forEach((c) => chips.push({ label: CATEGORIES.find((x) => x.id === c).name, clear: `cat:${c}` }));
  if (shopState.min) chips.push({ label: `Min ₦${Number(shopState.min).toLocaleString()}`, clear: "min" });
  if (shopState.max) chips.push({ label: `Max ₦${Number(shopState.max).toLocaleString()}`, clear: "max" });
  if (shopState.onSale) chips.push({ label: "On sale", clear: "sale" });
  if (shopState.q) chips.push({ label: `“${shopState.q}”`, clear: "q" });
  zone.innerHTML = chips.length
    ? chips.map((c) => `<span class="chip-x">${esc(c.label)}<button data-chclear="${c.clear}" aria-label="Remove filter">${I.close}</button></span>`).join("") +
      `<button class="chip-x" id="chipClearAll" style="background:transparent;color:var(--muted)">Clear all</button>`
    : "";
}

function renderShop() {
  const list = shopFilterList();
  const total = list.length;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  shopState.page = Math.min(shopState.page, pages);
  const start = (shopState.page - 1) * PER_PAGE;
  const pageItems = list.slice(start, start + PER_PAGE);

  $("#resultCount").innerHTML = total ? `<b>${total}</b> product${total > 1 ? "s" : ""} found` : "No products found";
  const grid = $("#shopGrid");
  grid.innerHTML = pageItems.length
    ? pageItems.map(productCard).join("")
    : `<div class="empty-state" style="grid-column:1/-1">${I.search}<h3>Nothing matches your filters</h3><p>Try widening your price range or clearing a filter or two.</p><button class="btn" id="emptyClear">Clear all filters</button></div>`;

  const pag = $("#pagination");
  pag.innerHTML = pages > 1
    ? Array.from({ length: pages }, (_, i) => `<button class="${i + 1 === shopState.page ? "is-current" : ""}" data-page-no="${i + 1}" aria-label="Page ${i + 1}">${i + 1}</button>`).join("")
    : "";
  renderFilterChips();
}

function initShop() {
  const params = new URLSearchParams(location.search);
  if (params.get("q")) shopState.q = params.get("q").toLowerCase();
  if (params.get("cat")) shopState.cats.add(params.get("cat"));
  if (params.get("tag") === "sale") shopState.onSale = true;

  const titleMap = { electronics: "Electronics", fashion: "Fashion", home: "Home & Living", beauty: "Beauty", accessories: "Accessories" };
  const cat = params.get("cat");
  $("#shopTitle").textContent = shopState.q ? `Results for “${params.get("q")}”` : cat && titleMap[cat] ? titleMap[cat] : params.get("tag") === "sale" ? "This week's offers" : "Shop all products";

  // mount filter panel — sidebar on desktop, bottom sheet on mobile
  const panelWrap = document.createElement("div");
  panelWrap.innerHTML = filterPanelHTML();
  const panel = panelWrap.firstElementChild;
  const place = () => {
    const desktop = matchMedia("(min-width:1024px)").matches;
    const slot = desktop ? $("#filterSlot") : $("#filterSheetBody");
    if (slot && panel.parentElement !== slot) slot.appendChild(panel);
  };
  place();
  matchMedia("(min-width:1024px)").addEventListener("change", place);

  // events (delegated on document so panel works in both mounts)
  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-fcat]")) {
      e.target.checked ? shopState.cats.add(e.target.dataset.fcat) : shopState.cats.delete(e.target.dataset.fcat);
      shopState.page = 1; renderShop(); syncURL();
    }
    if (e.target.id === "fsale") { shopState.onSale = e.target.checked; shopState.page = 1; renderShop(); syncURL(); }
    if (e.target.id === "sortSel") { shopState.sort = e.target.value; shopState.page = 1; renderShop(); }
  });
  let priceT;
  document.addEventListener("input", (e) => {
    if (e.target.id === "fmin" || e.target.id === "fmax") {
      clearTimeout(priceT);
      priceT = setTimeout(() => { shopState.min = $("#fmin")?.value || ""; shopState.max = $("#fmax")?.value || ""; shopState.page = 1; renderShop(); }, 450);
    }
  });
  document.addEventListener("click", (e) => {
    const pg = e.target.closest("[data-page-no]");
    if (pg) { shopState.page = Number(pg.dataset.pageNo); renderShop(); $("#shopTitle").scrollIntoView({ behavior: "smooth", block: "start" }); }
    if (e.target.closest("#emptyClear") || e.target.closest("#chipClearAll") || e.target.closest("#filtersClear")) {
      shopState.cats.clear(); shopState.min = shopState.max = shopState.q = ""; shopState.onSale = false; shopState.page = 1;
      refreshFilterPanel(); renderShop(); history.replaceState({}, "", "shop.html"); $("#shopTitle").textContent = "Shop All Products";
    }
    const cc = e.target.closest("[data-chclear]");
    if (cc) {
      const k = cc.dataset.chclear;
      if (k.startsWith("cat:")) shopState.cats.delete(k.slice(4));
      else if (k === "min") shopState.min = "";
      else if (k === "max") shopState.max = "";
      else if (k === "sale") shopState.onSale = false;
      else if (k === "q") shopState.q = "";
      shopState.page = 1; refreshFilterPanel(); renderShop();
    }
    if (e.target.closest("#filterOpen")) openLayer($("#filterSheet"));
  });
  function refreshFilterPanel() {
    const fresh = document.createElement("div"); fresh.innerHTML = filterPanelHTML();
    panel.replaceWith(fresh.firstElementChild);
  }
  function syncURL() {
    const p = new URLSearchParams();
    if (shopState.cats.size === 1) p.set("cat", [...shopState.cats][0]);
    history.replaceState({}, "", "shop.html" + (p.toString() ? "?" + p : ""));
  }

  $("#sortSel").value = shopState.sort;
  renderShop();
  document.addEventListener("gde:prefs", () => { renderShop(); refreshFilterPanel(); }); // re-flag availability / reformat prices
}

/* ==========================================================================
   PAGE: PRODUCT DETAILS
   ========================================================================== */
function initProduct() {
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find((x) => x.id === id) || PRODUCTS[0];
  document.title = `${p.name} — GDEDROPS Store`;
  const ok = shipsTo(p);
  let variant = p.variants ? p.variants.options[0] : "";
  let qty = 1;

  $("#crumbHere").textContent = p.name;
  $("#crumbCat").textContent = CATEGORIES.find((c) => c.id === p.cat).name;
  $("#crumbCat").href = `shop.html?cat=${p.cat}`;

  $("#pdMedia").innerHTML = `
    <img src="${p.img}" alt="${esc(p.name)}">
    <span class="p-flags">${p.tag === "sale" ? `<span class="flag flag--sale">-${Math.round((1 - p.price / p.compare) * 100)}% OFF</span>` : p.tag === "new" ? `<span class="flag flag--new">New arrival</span>` : ""}</span>`;

  const specsRows = Object.entries(p.specs).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("");

  $("#pdInfo").innerHTML = `
    <span class="eyebrow">${esc(CATEGORIES.find((c) => c.id === p.cat).name)}</span>
    <h1>${esc(p.name)}</h1>
    <div class="pd-meta">
      ${starsHTML(p.rating)} <span>${p.rating} · ${p.reviews} verified reviews</span>
      <span aria-hidden="true">•</span>
      <span>${p.stock > 5 ? `<span style="color:var(--success)">In stock</span>` : `<span style="color:var(--warn)">Only ${p.stock} left</span>`}</span>
    </div>
    <div class="pd-price-row">
      <span class="pd-price" data-js-price>${money(p.price)}</span>
      ${p.compare ? `<span class="pd-compare" data-js-compare>${money(p.compare)}</span>` : ""}
      ${p.compare ? `<span class="pd-save">Save ${money(p.compare - p.price)}</span>` : ""}
    </div>
    <p class="pd-tax-note">Price shown in ${currency} · No hidden fees at checkout.</p>

    ${p.variants ? `
    <div class="opt-block">
      <div class="opt-label"><span>${esc(p.variants.label)}</span><span id="optChosen">${esc(variant)}</span></div>
      <div class="opt-chips" role="radiogroup" aria-label="${esc(p.variants.label)}">
        ${p.variants.options.map((o, i) => `<button class="opt-chip ${i === 0 ? "is-active" : ""}" role="radio" aria-checked="${i === 0}" data-opt="${esc(o)}">${esc(o)}</button>`).join("")}
      </div>
    </div>` : ""}

    <div class="qty-row">
      <div class="qty-stepper" aria-label="Quantity">
        <button type="button" id="qtyMinus" aria-label="Decrease quantity">−</button>
        <input id="qtyInput" type="number" value="1" min="1" max="${p.stock}" aria-label="Quantity">
        <button type="button" id="qtyPlus" aria-label="Increase quantity">+</button>
      </div>
      <button class="btn btn-lg" id="pdAdd" ${ok ? "" : "disabled"}>${I.cart} Add to cart</button>
    </div>
    <div class="pd-actions-secondary">
      <button class="btn btn-ghost" id="pdBuy" ${ok ? "" : "disabled"} style="flex:1.4">Buy it now</button>
      <button class="btn btn-dark" id="pdWish" style="flex:1">${I.heart} Wishlist</button>
    </div>

    <div class="delivery-card">
      ${ok ? `
      <div class="d-row">${I.truck}<span>Delivering to <b>${COUNTRIES[country].flag} ${esc(COUNTRIES[country].name)}</b> · standard ${COUNTRIES[country].eta} · ${deliveryFee(0) === 0 ? "FREE" : money(COUNTRIES[country].fee)}${COUNTRIES[country].freeOver ? ` (free over ${money(COUNTRIES[country].freeOver)})` : ""}</span></div>
      <div class="d-row">${I.rotate}<span><b>14-day returns.</b> Changed your mind? Easy returns, full refund.</span></div>
      <div class="d-row">${I.shield}<span><b>Secure checkout</b> · card, bank transfer or pay on delivery (NG).</span></div>`
      : `<div class="d-row">${I.warn}<span class="d-warn"><b>Not available for delivery to ${esc(COUNTRIES[country].name)} yet.</b> Switch your delivery country in the header to see availability there.</span></div>`}
    </div>

    <div class="accordion">
      <div class="acc-item open">
        <button class="acc-head" aria-expanded="true">Description ${I.chevD}</button>
        <div class="acc-body">${esc(p.desc)}</div>
      </div>
      <div class="acc-item">
        <button class="acc-head" aria-expanded="false">Specifications ${I.chevD}</button>
        <div class="acc-body"><table class="spec-table">${specsRows}</table></div>
      </div>
      <div class="acc-item">
        <button class="acc-head" aria-expanded="false">Delivery &amp; returns ${I.chevD}</button>
        <div class="acc-body">Orders are processed at our Lagos fulfilment hub within 24 hours, then handed to the courier. To ${COUNTRIES[country].flag} ${esc(COUNTRIES[country].name)}: <b>standard</b> ${COUNTRIES[country].eta} · ${deliveryFee(0) === 0 ? "FREE" : money(COUNTRIES[country].fee)}${COUNTRIES[country].freeOver ? ` (free over ${money(COUNTRIES[country].freeOver)})` : ""}, or <b>express</b> ${COUNTRIES[country].expressEta} · ${money(COUNTRIES[country].expressFee)}. You choose between the two at checkout, which calculates totals from these same rates. Every order is tracked end-to-end and covered by the GDEDROPS 14-day return promise.</div>
      </div>
    </div>`;

  // sticky mobile bar
  $("#stickyBar").innerHTML = `
    <div class="sp-price"><b data-js-price>${money(p.price)}</b><span>${ok ? `Delivers to ${country}` : "Unavailable here"}</span></div>
    <button class="btn" id="stickyAdd" ${ok ? "" : "disabled"}>${ok ? "Add to cart" : "Unavailable"}</button>`;
  document.body.classList.add("has-sticky-bar");

  // interactions
  $$("#pdInfo .opt-chip").forEach((chip) => chip.addEventListener("click", () => {
    $$("#pdInfo .opt-chip").forEach((c) => { c.classList.remove("is-active"); c.setAttribute("aria-checked", "false"); });
    chip.classList.add("is-active"); chip.setAttribute("aria-checked", "true");
    variant = chip.dataset.opt; $("#optChosen").textContent = variant;
  }));
  const qIn = $("#qtyInput");
  const setQ = (v) => { qty = Math.max(1, Math.min(v, p.stock)); qIn.value = qty; };
  $("#qtyMinus").addEventListener("click", () => setQ(qty - 1));
  $("#qtyPlus").addEventListener("click", () => setQ(qty + 1));
  qIn.addEventListener("change", () => setQ(Number(qIn.value) || 1));
  $("#pdAdd").addEventListener("click", () => addToCart(p.id, variant, qty));
  $("#stickyAdd").addEventListener("click", () => addToCart(p.id, variant, qty));
  $("#pdBuy").addEventListener("click", () => { addToCart(p.id, variant, qty, true); location.href = "checkout.html"; });
  $("#pdWish").addEventListener("click", (e) => toggleWish(p.id, null));
  $$(".acc-head").forEach((h) => h.addEventListener("click", () => {
    const it = h.parentElement; const open = it.classList.toggle("open");
    h.setAttribute("aria-expanded", String(open));
  }));

  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id && shipsTo(x)).slice(0, 4);
  $("#relatedGrid").innerHTML = (related.length ? related : PRODUCTS.filter((x) => x.id !== p.id && shipsTo(x)).slice(0, 4)).map(productCard).join("");

  document.addEventListener("gde:prefs", () => location.reload());
}

/* ==========================================================================
   PAGE: CART
   ========================================================================== */
function initCart() {
  const zone = $("#cartZone");
  function render() {
    const items = cartDetailed();
    if (!items.length) {
      zone.innerHTML = `<div class="empty-state">${I.cart}<h3>Your cart is empty</h3>
        <p>Browse the GDEDROPS catalog and add something premium.</p>
        <a class="btn" href="shop.html">Continue shopping</a></div>`;
      document.body.classList.remove("has-sticky-bar");
      return;
    }
    const sub = cartSubtotal();
    const fee = deliveryFee(sub);
    const promo = store.get("promo", null);
    const disc = promo ? Math.round(sub * PROMO_CODES[promo]) : 0;
    const total = sub - disc + fee;

    zone.innerHTML = `
    <div class="cart-layout">
      <div>
        ${items.map((l) => `
        <div class="cart-item">
          <a class="ci-img" href="product.html?id=${l.id}"><img src="${l.p.img}" alt="${esc(l.p.name)}"></a>
          <div class="ci-main">
            <div class="ci-top">
              <div>
                <div class="ci-name">${esc(l.p.name)}</div>
                <div class="ci-variant">${l.variant ? esc(l.variant) + " · " : ""}${money(l.p.price)} each</div>
                ${!l.available ? `<div class="p-unavail-note">${I.warn} Not deliverable to ${esc(COUNTRIES[country].name)}</div>` : ""}
              </div>
              <button class="ci-remove" data-rm="${l.key}" aria-label="Remove ${esc(l.p.name)}">${I.trash}</button>
            </div>
            <div class="ci-bottom">
              <div class="qty-stepper">
                <button data-cdq="-1" data-key="${l.key}" aria-label="Decrease quantity">−</button>
                <input type="number" value="${l.qty}" min="1" max="${l.p.stock}" data-qty="${l.key}" aria-label="Quantity for ${esc(l.p.name)}">
                <button data-cdq="1" data-key="${l.key}" aria-label="Increase quantity">+</button>
              </div>
              <div class="ci-prices"><b>${money(l.line)}</b><span>${l.qty} × ${money(l.p.price)}</span></div>
            </div>
          </div>
        </div>`).join("")}
        <a class="btn btn-dark" href="shop.html" style="margin-top:6px">${I.arrowR} Continue shopping</a>
      </div>
      <aside class="summary-card" aria-label="Order summary">
        <h3>Order Summary</h3>
        <div class="promo-row">
          <input class="input" id="promoInput" placeholder="Promo code (try GOLD10)" value="${promo || ""}">
          <button class="btn btn-dark" id="promoApply">Apply</button>
        </div>
        ${promo ? `<div class="small" style="color:var(--success)">Code ${promo} applied · ${PROMO_CODES[promo] * 100}% off</div>` : ""}
        <div class="sum-row mt-1"><span>Subtotal (${cartCount()} items)</span><span>${money(sub)}</span></div>
        ${disc ? `<div class="sum-row"><span>Gold discount</span><span style="color:var(--success)">−${money(disc)}</span></div>` : ""}
        <div class="sum-row"><span>Delivery (${COUNTRIES[country].flag} ${esc(COUNTRIES[country].name)})</span><span>${fee === 0 ? "FREE" : money(fee)}</span></div>
        <div class="sum-row big"><span>Total</span><span>${money(total)}</span></div>
        <a class="btn btn-block btn-lg mt-2 only-desktop" id="checkoutBtn" href="checkout.html" style="display:inline-flex">Proceed to checkout</a>
        <p class="sum-note">${I.shield.replace("<svg", '<svg style="display:inline;vertical-align:-3px;width:13px;height:13px"')} Secure checkout · ${currency} pricing · Fully encrypted</p>
      </aside>
    </div>`;

    // mobile sticky CTA
    let cta = $(".cart-sticky-cta");
    if (!cta) { cta = document.createElement("div"); cta.className = "cart-sticky-cta only-mobilex"; $("main").appendChild(cta); }
    cta.classList.add("only-mobile-bar");
    cta.innerHTML = `<div class="tt"><span>Total</span><b>${money(total)}</b></div><a class="btn" href="checkout.html">Checkout</a>`;
    document.body.classList.add("has-sticky-bar");

    $("#promoApply").addEventListener("click", () => {
      const v = ($("#promoInput").value || "").trim().toUpperCase();
      if (!v) { store.set("promo", null); render(); return; }
      if (PROMO_CODES[v]) { store.set("promo", v); toast(`Promo ${v} applied!`, "success"); }
      else { store.set("promo", null); toast("That promo code isn't valid.", "error"); }
      render();
    });
  }
  zone.addEventListener("input", (e) => { const q = e.target.closest("[data-qty]"); if (q) setQty(q.dataset.qty, Number(q.value) || 1); });
  render();
  document.addEventListener("gde:cart", render);
  document.addEventListener("gde:prefs", render);
}

/* ==========================================================================
   PAGE: CHECKOUT
   ========================================================================== */
function initCheckout() {
  const zone = $("#checkoutZone");
  const user = getUser();
  const savedAddrs = store.get("addresses", []);
  let shipMethod = "standard", payMethod = "card";
  let paintTotalsNow = () => {};
  zone.addEventListener("change", (e) => {
    if (e.target.name === "ship") { shipMethod = e.target.value; paintTotalsNow(); }
    if (e.target.name === "pay") payMethod = e.target.value;
    if (e.target.id === "coCountry") setCountry(e.target.value);
  });

  function render() {
    const items = cartDetailed();
    if (!items.length) {
      zone.innerHTML = `<div class="empty-state" style="margin-top:30px">${I.cart}
        <h3>Your cart is empty</h3><p>Looks like your cart's feeling light · that one's on us to fix.</p>
        <a class="btn" href="shop.html">Browse the shop</a></div>`;
      return;
    }
    // Snapshot the typed form so a country/currency switch never wipes details or choices
    let snap = null;
    if ($("#coForm", zone)) {
      snap = { fields: {}, ship: shipMethod, pay: payMethod };
      $$("#coForm input[id], #coForm select[id], #coForm textarea[id]", zone).forEach((el) => { snap.fields[el.id] = el.type === "checkbox" ? el.checked : el.value; });
    }
    const addr = savedAddrs.find((a) => a.def) || savedAddrs[0] || {};
    const sub = cartSubtotal();
    const promo = store.get("promo", null);
    const disc = promo ? Math.round(sub * PROMO_CODES[promo]) : 0;

    function totals() {
      const fee = deliveryFee(sub - disc, shipMethod);
      return { fee, total: sub - disc + fee };
    }

    zone.innerHTML = `
    <div class="checkout-steps">
      <span class="step done"><i>${I.check}</i> Cart</span>${I.chevR}
      <span class="step now"><i>2</i> Details &amp; Payment</span>${I.chevR}
      <span class="step"><i>3</i> Confirmation</span>
    </div>
    <div class="checkout-layout">
      <form id="coForm" novalidate>
        <div class="co-card">
          <h2>${I.user} Contact</h2>
          <div class="form-row">
            <div class="field"><label for="coEmail">Email address</label><input class="input" id="coEmail" type="email" value="${esc(user?.email || "")}" placeholder="you@example.com" required><span class="error-msg">Enter a valid email address.</span></div>
            <div class="field"><label for="coPhone">Phone (for delivery updates)</label><input class="input" id="coPhone" type="tel" value="${esc(user?.phone || "")}" placeholder="+234 800 000 0000" required><span class="error-msg">Enter a phone number.</span></div>
          </div>
        </div>

        <div class="co-card">
          <h2>${I.pin} Delivery address</h2>
          <div class="form-row">
            <div class="field"><label for="coFirst">First name</label><input class="input" id="coFirst" value="${esc((user?.name || addr.name || "").split(" ")[0] || "")}" required><span class="error-msg">Required.</span></div>
            <div class="field"><label for="coLast">Last name</label><input class="input" id="coLast" value="${esc((user?.name || addr.name || "").split(" ").slice(1).join(" ") || "")}" required><span class="error-msg">Required.</span></div>
          </div>
          <div class="field"><label for="coAddr">Street address</label><input class="input" id="coAddr" value="${esc(addr.line || "")}" placeholder="House number, street, landmark" required><span class="error-msg">Enter your street address.</span></div>
          <div class="form-row">
            <div class="field"><label for="coCity">City</label><input class="input" id="coCity" value="${esc(addr.city || "")}" required><span class="error-msg">Required.</span></div>
            <div class="field"><label for="coState">State / Region</label><input class="input" id="coState" value="${esc(addr.state || "")}" required><span class="error-msg">Required.</span></div>
          </div>
          <div class="form-row">
            <div class="field"><label for="coCountry">Country</label>
              <select class="select" id="coCountry">${countriesSorted.map((c) => `<option value="${c.code}" ${c.code === country ? "selected" : ""}>${c.flag} ${esc(c.name)}</option>`).join("")}</select>
            </div>
            <div class="field"><label for="coZip">Postal code <span class="muted">(optional)</span></label><input class="input" id="coZip" placeholder="100001"></div>
          </div>
          <label class="check"><input type="checkbox" id="coSaveAddr" checked> Save this address to my GDE account</label>
        </div>

        <div class="co-card">
          <h2>${I.truck} Delivery method</h2>
          <div class="stack">
            <label class="radio-card"><input type="radio" name="ship" value="standard" checked>
              <span class="rc-body"><span class="rc-icon">${I.truck}</span>
              <span><span class="rc-title">Standard delivery</span><span class="rc-sub" id="stdEta">${COUNTRIES[country].eta}</span></span>
              <span class="rc-price" id="stdFee"></span></span></label>
            <label class="radio-card"><input type="radio" name="ship" value="express">
              <span class="rc-body"><span class="rc-icon">${I.box}</span>
              <span><span class="rc-title">Express delivery</span><span class="rc-sub" id="expEta">${COUNTRIES[country].expressEta}</span></span>
              <span class="rc-price" id="expFee"></span></span></label>
          </div>
        </div>

        <div class="co-card">
          <h2>${I.card} Payment</h2>
          <div class="stack">
            <label class="radio-card"><input type="radio" name="pay" value="card" checked>
              <span class="rc-body"><span class="rc-icon">${I.card}</span>
              <span><span class="rc-title">Card payment</span><span class="rc-sub">Secure debit &amp; credit card payment</span>
              <span class="rc-brands">${payChips(["visa", "mc", "verve"], "mini")}</span></span></span></label>
            <label class="radio-card"><input type="radio" name="pay" value="transfer">
              <span class="rc-body"><span class="rc-icon">${I.bank}</span>
              <span><span class="rc-title">Bank transfer</span><span class="rc-sub">Secure, instant confirmation</span>
              <span class="rc-brands">${payChips(["transfer"], "mini")}</span></span></span></label>
            ${country === "NG" ? `
            <label class="radio-card"><input type="radio" name="pay" value="pod">
              <span class="rc-body"><span class="rc-icon">${I.cash}</span>
              <span><span class="rc-title">Pay on delivery</span><span class="rc-sub">Cash or POS at your doorstep (Nigeria only)</span></span></span></label>` : ""}
          </div>
        </div>

        <div id="coError" class="hidden" style="color:var(--danger);font-size:13.5px;margin-bottom:12px"></div>
        <button class="btn btn-lg" id="coSubmit" type="submit">${I.shield} <span id="coSubmitLabel">Pay now</span></button>
        <p class="form-note">By placing this order you agree to the GDEDROPS terms &amp; returns policy.</p>
      </form>

      <aside class="summary-card" aria-label="Order summary">
        <h3>Your order</h3>
        <div class="co-summary-items">
          ${items.map((l) => `
            <div class="co-sum-item">
              <span class="imgwrap"><img src="${l.p.img}" alt=""><span class="qtyb">${l.qty}</span></span>
              <span><span class="nm">${esc(l.p.name)}</span><br><span class="vr">${esc(l.variant || "")}</span></span>
              <b>${money(l.line)}</b>
            </div>`).join("")}
        </div>
        <div class="sum-row"><span>Subtotal</span><span>${money(sub)}</span></div>
        ${disc ? `<div class="sum-row"><span>Promo ${promo}</span><span style="color:var(--success)">−${money(disc)}</span></div>` : ""}
        <div class="sum-row"><span>Delivery</span><span id="sumFee"></span></div>
        <div class="sum-row big"><span>Total</span><span id="sumTotal"></span></div>
        <p class="sum-note">Prices locked in ${currency} · Delivering to ${COUNTRIES[country].flag} ${esc(COUNTRIES[country].name)}</p>
      </aside>
    </div>`;

    function paintTotals() {
      const { fee, total } = totals();
      $("#stdFee").textContent = deliveryFee(sub - disc, "standard") === 0 ? "FREE" : money(deliveryFee(sub - disc, "standard"));
      $("#expFee").textContent = money(COUNTRIES[country].expressFee);
      $("#sumFee").textContent = fee === 0 ? "FREE" : money(fee);
      $("#sumTotal").textContent = money(total);
      $("#coSubmitLabel").textContent = `Pay ${money(total)}`;
    }
    paintTotals();
    paintTotalsNow = paintTotals;

    if (snap) {
      Object.entries(snap.fields).forEach(([id, v]) => {
        if (id === "coCountry") return; // select is rebuilt with the current country selected
        const el = $("#" + id, zone); if (!el) return;
        if (el.type === "checkbox") el.checked = v; else el.value = v;
      });
      shipMethod = snap.ship; payMethod = snap.pay === "pod" && country !== "NG" ? "card" : snap.pay;
      const shipR = $(`input[name="ship"][value="${shipMethod}"]`, zone); if (shipR) shipR.checked = true;
      const payR = $(`input[name="pay"][value="${payMethod}"]`, zone); if (payR) payR.checked = true;
      paintTotals(); // totals must follow the restored delivery method
    }

    $("#coForm").addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      $$("#coForm [required]").forEach((inp) => {
        const bad = !inp.value.trim() || (inp.type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value));
        inp.closest(".field").classList.toggle("has-error", bad);
        if (bad) valid = false;
      });
      if (!valid) {
        const er = $("#coError"); er.textContent = "Please complete the highlighted fields to place your order."; er.classList.remove("hidden");
        $(".field.has-error input")?.focus(); return;
      }
      const btn = $("#coSubmit");
      btn.disabled = true; btn.innerHTML = `<svg class="spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-9-9"/></svg> Processing payment…`;
      setTimeout(() => placeOrder(), 1400); // simulate gateway
    });

    function placeOrder() {
      const { fee, total } = totals();
      const no = "GDE-" + String(Math.floor(100000 + Math.random() * 899999));
      const orders = store.get("orders", []);
      orders.unshift({
        no, date: new Date().toISOString().slice(0, 10), status: "Processing",
        items: cartDetailed().map((l) => ({ id: l.id, variant: l.variant, qty: l.qty })),
        total, dest: country, ship: shipMethod, pay: payMethod,
        addr: `${$("#coAddr").value}, ${$("#coCity").value}, ${$("#coState").value}`,
      });
      store.set("orders", orders);
      const notifs = store.get("notifs", []);
      notifs.unshift({ id: Date.now(), type: "order", title: `Order ${no} confirmed`, body: `We've received your order of ${cartCount()} item(s) totalling ${money(total)}. It ships to ${COUNTRIES[country].name} within ${COUNTRIES[country].eta}.`, time: "Just now", read: false });
      store.set("notifs", notifs);
      if ($("#coSaveAddr").checked && user) {
        const addrs = store.get("addresses", []);
        addrs.unshift({ id: "a" + Date.now(), label: "Home", name: `${$("#coFirst").value} ${$("#coLast").value}`.trim(), phone: $("#coPhone").value, line: $("#coAddr").value, city: $("#coCity").value, state: $("#coState").value, country: $("#coCountry").value, def: addrs.length === 0 });
        store.set("addresses", addrs);
      }
      saveCart([]); store.set("promo", null);
      renderSuccess(no, total);
    }

    function renderSuccess(no, total) {
      zone.innerHTML = `
      <div class="checkout-steps">
        <span class="step done"><i>${I.check}</i> Cart</span>${I.chevR}
        <span class="step done"><i>${I.check}</i> Details &amp; Payment</span>${I.chevR}
        <span class="step now"><i>3</i> Confirmation</span>
      </div>
      <div class="success-wrap">
        <div class="success-ic">${I.check}</div>
        <h1>Order confirmed. Thank you<span class="gold-text">!</span></h1>
        <div class="order-no">${no}</div>
        <p>Your payment of <b class="gold-text">${money(total)}</b> was successful. A confirmation and live tracking link have been sent to your email. We'll notify you at every step of the journey.</p>
        <div class="hero-cta" style="justify-content:center;margin-top:26px">
          <a class="btn" href="dashboard.html#orders">Track my order</a>
          <a class="btn btn-ghost" href="shop.html">Continue shopping</a>
        </div>
      </div>`;
      zone.scrollIntoView({ behavior: "smooth" });
    }
  }
  render();
  document.addEventListener("gde:prefs", () => { if (cartDetailed().length) render(); });
}

/* ==========================================================================
   PAGE: AUTH
   ========================================================================== */
function initAuth() {
  if (getUser()) { location.href = "dashboard.html"; return; }
  const tabs = $$(".auth-tabs button");
  const panes = { login: $("#paneLogin"), register: $("#paneRegister") };
  tabs.forEach((t) => t.addEventListener("click", () => {
    tabs.forEach((x) => x.classList.remove("is-active")); t.classList.add("is-active");
    Object.entries(panes).forEach(([k, el]) => el.classList.toggle("hidden", k !== t.dataset.tab));
  }));

  function bindForm(formId, isReg) {
    $(formId).addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target;
      let valid = true;
      $$("[required]", f).forEach((inp) => {
        const bad = !inp.value.trim() || (inp.type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value)) || (inp.type === "password" && inp.value.length < 6) || (isReg && inp.name === "confirm" && inp.value !== $("#regPass").value);
        inp.closest(".field").classList.toggle("has-error", bad);
        if (bad) valid = false;
      });
      if (!valid) return;
      const email = $("#" + (isReg ? "regEmail" : "logEmail")).value.trim();
      const name = isReg ? $("#regName").value.trim() : email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      signIn(name, email);
      toast(`Welcome${isReg ? " to GDEDROPS" : " back"}, ${name.split(" ")[0]}!`, "success");
      const next = new URLSearchParams(location.search).get("next") || "dashboard.html";
      setTimeout(() => (location.href = next), 600);
    });
  }
  bindForm("#formLogin", false);
  bindForm("#formRegister", true);
}

/* ==========================================================================
   PAGE: DASHBOARD
   ========================================================================== */
function initDashboard() {
  const user = getUser();
  if (!user) { location.href = "auth.html?next=dashboard.html"; return; }

  const SECTIONS = [
    ["overview", "Overview", I.grid],
    ["delivery", "Delivery Details", I.pin],
    ["orders", "My Orders", I.box],
    ["account", "My Account", I.user],
    ["notifications", "Notifications", I.bell],
  ];

  // nav html — shared between desktop sidebar and mobile drawer
  function navHTML() {
    return `
      <div class="dash-user-card">
        <span class="avatar">${esc(user.name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase())}</span>
        <div style="min-width:0"><b>${esc(user.name)}</b><span>${esc(user.email)}</span></div>
      </div>
      <nav class="drawer-nav" aria-label="Dashboard">
        ${SECTIONS.map(([id, label, ic]) => `<a href="#${id}" data-dsec="${id}">${ic} ${label}</a>`).join("")}
      </nav>
      <div class="drawer-hr"></div>
      <nav class="drawer-nav"><button class="linklike" id="btnSignOut" style="color:var(--danger)">${I.out} Sign out</button></nav>`;
  }
  $("#dashSide").innerHTML = navHTML();
  const drawer = document.createElement("aside");
  drawer.className = "drawer"; drawer.id = "dashDrawer";
  drawer.setAttribute("role", "dialog"); drawer.setAttribute("aria-modal", "true");
  drawer.innerHTML = `
    <div class="drawer-head">
      <span class="drawer-title">My Account</span>
      <button class="icon-btn" data-close aria-label="Close account menu">${I.close}</button>
    </div>
    <div class="drawer-body">${navHTML()}</div>`;
  document.body.appendChild(drawer);
  $("#dashMenuBtn")?.addEventListener("click", () => openLayer(drawer));
  $$("[data-close]", drawer).forEach((b) => b.addEventListener("click", () => closeLayer(drawer)));
  document.addEventListener("click", (e) => {
    if (e.target.closest("#btnSignOut")) signOut();
    const sec = e.target.closest("[data-dsec]");
    if (sec) { location.hash = sec.dataset.dsec; closeAllLayers(); } // drawer closes on navigation
  });

  /* ---- section router ---- */
  function route() {
    const hash = (location.hash || "#overview").slice(1);
    const valid = SECTIONS.some(([id]) => id === hash) ? hash : "overview";
    $$(".dash-section").forEach((s) => s.classList.toggle("is-active", s.id === "sec-" + valid));
    $$("[data-dsec]").forEach((a) => a.classList.toggle("is-active", a.dataset.dsec === valid));
    const label = SECTIONS.find(([id]) => id === valid)[1];
    $("#dashPageTitle").textContent = label;
  }
  window.addEventListener("hashchange", route);

  /* ---- renderers ---- */
  const orders = () => store.get("orders", []);
  const addrs = () => store.get("addresses", []);
  const notifs = () => store.get("notifs", []);
  const fmtDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const statusCls = (s) => s === "Delivered" ? "st-delivered" : s === "In transit" ? "st-transit" : "st-processing";
  const orderLine = (o) => o.items.map((it) => {
    const p = PRODUCTS.find((x) => x.id === it.id);
    return p ? `<img src="${p.img}" alt="${esc(p.name)}" title="${esc(p.name)} × ${it.qty}">` : "";
  }).join("");
  const orderNames = (o) => o.items.map((it) => {
    const p = PRODUCTS.find((x) => x.id === it.id);
    return p ? `${esc(p.name)}${it.qty > 1 ? " × " + it.qty : ""}` : "";
  }).join(" · ");

  function renderOverview() {
    const o = orders(), a = addrs(), n = notifs();
    const inTransit = o.filter((x) => x.status !== "Delivered").length;
    const unread = n.filter((x) => !x.read).length;
    $("#sec-overview").innerHTML = `
      <div class="welcome-band">
        <div style="min-width:0">
          <h1>Welcome back, ${esc(user.name.split(" ")[0])} <span class="gold-text">✦</span></h1>
          <p>Signed in as ${esc(user.email)} · ${COUNTRIES[country].flag} Delivering to ${esc(COUNTRIES[country].name)} · Prices in ${currency}</p>
        </div>
        <a class="btn" href="shop.html">Shop new drops</a>
      </div>
      <div class="stat-grid">
        <div class="stat-card"><span class="ic">${I.box}</span><div><b>${o.length}</b><span>Total orders</span></div></div>
        <div class="stat-card"><span class="ic">${I.truck}</span><div><b>${inTransit}</b><span>In transit</span></div></div>
        <div class="stat-card"><span class="ic">${I.pin}</span><div><b>${a.length}</b><span>Saved addresses</span></div></div>
        <div class="stat-card"><span class="ic">${I.bell}</span><div><b>${unread}</b><span>Unread alerts</span></div></div>
      </div>
      <div class="panel">
        <div class="panel-head"><h3>Recent order</h3><a class="btn btn-dark btn-sm" href="#orders">View all orders</a></div>
        ${o.length ? orderCard(o[0]) : `<p class="muted small">No orders yet · your purchases will appear here.</p>`}
      </div>`;
  }
  function orderCard(o) {
    return `<div class="order-card">
      <div class="order-top">
        <div><span class="oid">${o.no}</span><span class="odate"> · Placed ${fmtDate(o.date)}</span></div>
        <span class="status-chip ${statusCls(o.status)}">${o.status}</span>
      </div>
      <div class="order-lines">${orderLine(o)}<span class="small">${orderNames(o)}</span></div>
      ${o.addr ? `<div class="small muted mt-1" style="overflow-wrap:anywhere">${I.pin.replace("<svg", '<svg style="display:inline;vertical-align:-3px;width:13px;height:13px"')} ${esc(o.addr)}</div>` : ""}
      <div class="order-foot">
        <span class="small muted">${o.items.reduce((s, i) => s + i.qty, 0)} item(s) · ${o.pay === "pod" ? "Pay on delivery" : o.pay === "transfer" ? "Bank transfer" : "Card"}</span>
        <b>${money(o.total)}</b>
      </div>
    </div>`;
  }
  function renderOrders() {
    const o = orders();
    $("#sec-orders").innerHTML = `
      <div class="panel">
        <div class="panel-head"><h3>Order history</h3><span class="small muted">${o.length} order(s)</span></div>
        ${o.length ? o.map(orderCard).join("") : `<div class="empty-state">${I.box}<h3>No orders yet</h3><p>When you place an order it will show up here with live status.</p><a class="btn" href="shop.html">Start shopping</a></div>`}
      </div>`;
  }

  let editingAddr = null;
  function renderDelivery() {
    const list = addrs();
    $("#sec-delivery").innerHTML = `
      <div class="panel">
        <div class="panel-head"><h3>Saved delivery addresses</h3><button class="btn btn-sm" id="addrAdd">${I.plus} Add new address</button></div>
        <div class="addr-grid">
          ${list.map((a) => `
          <div class="addr-card ${a.def ? "is-default" : ""}">
            ${a.def ? `<span class="tag-default">Default</span>` : ""}
            <b>${esc(a.label)} · ${esc(a.name)}</b>
            <p>${esc(a.line)}, ${esc(a.city)}, ${esc(a.state)}${COUNTRIES[a.country] ? ", " + esc(COUNTRIES[a.country].name) : ""}<br>${esc(a.phone)}</p>
            <div class="addr-actions">
              <button class="btn btn-dark" data-aedit="${a.id}">${I.edit} Edit</button>
              ${!a.def ? `<button class="btn btn-dark" data-adef="${a.id}">Set default</button>` : ""}
              <button class="btn btn-dark" data-adel="${a.id}" style="color:var(--danger)">${I.trash} Delete</button>
            </div>
          </div>`).join("") || `<p class="muted small">No saved addresses.</p>`}
        </div>
      </div>
      <div class="panel hidden" id="addrFormPanel">
        <div class="panel-head"><h3 id="addrFormTitle">Add address</h3></div>
        <form id="addrForm" novalidate>
          <div class="form-row">
            <div class="field"><label for="afLabel">Label</label><input class="input" id="afLabel" placeholder="Home / Office / Mum's place" required><span class="error-msg">Required.</span></div>
            <div class="field"><label for="afName">Recipient full name</label><input class="input" id="afName" required><span class="error-msg">Required.</span></div>
          </div>
          <div class="field"><label for="afPhone">Phone number</label><input class="input" id="afPhone" type="tel" required><span class="error-msg">Required.</span></div>
          <div class="field"><label for="afLine">Street address</label><input class="input" id="afLine" required><span class="error-msg">Required.</span></div>
          <div class="form-row">
            <div class="field"><label for="afCity">City</label><input class="input" id="afCity" required><span class="error-msg">Required.</span></div>
            <div class="field"><label for="afState">State / Region</label><input class="input" id="afState" required><span class="error-msg">Required.</span></div>
          </div>
          <div class="form-row" style="align-items:end">
            <div class="field"><label for="afCountry">Country</label><select class="select" id="afCountry">${countriesSorted.map((c) => `<option value="${c.code}">${c.flag} ${esc(c.name)}</option>`).join("")}</select></div>
            <label class="check" style="margin-bottom:20px"><input type="checkbox" id="afDef"> Make default address</label>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn" type="submit">Save address</button>
            <button class="btn btn-dark" type="button" id="addrCancel">Cancel</button>
          </div>
        </form>
      </div>`;

    const panel = () => $("#addrFormPanel");
    function openForm(a) {
      editingAddr = a || null;
      $("#addrFormTitle").textContent = a ? "Edit address" : "Add address";
      panel().classList.remove("hidden");
      if (a) { afLabel.value = a.label; afName.value = a.name; afPhone.value = a.phone; afLine.value = a.line; afCity.value = a.city; afState.value = a.state; afCountry.value = COUNTRIES[a.country] ? a.country : "NG"; afDef.checked = a.def; }
      else { $("#addrForm").reset(); afCountry.value = country; }
      panel().scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    $("#sec-delivery").addEventListener("click", (e) => {
      if (e.target.closest("#addrAdd")) openForm(null);
      if (e.target.closest("#addrCancel")) { panel().classList.add("hidden"); editingAddr = null; }
      const ed = e.target.closest("[data-aedit]"); if (ed) openForm(addrs().find((a) => a.id === ed.dataset.aedit));
      const df = e.target.closest("[data-adef]"); if (df) { store.set("addresses", addrs().map((a) => ({ ...a, def: a.id === df.dataset.adef }))); toast("Default address updated", "success"); renderDelivery(); }
      const dl = e.target.closest("[data-adel]"); if (dl) { store.set("addresses", addrs().filter((a) => a.id !== dl.dataset.adel)); toast("Address deleted"); renderDelivery(); }
    });
    $("#sec-delivery").addEventListener("submit", (e) => {
      if (e.target.id !== "addrForm") return;
      e.preventDefault();
      let valid = true;
      $$("#addrForm [required]").forEach((inp) => { const bad = !inp.value.trim(); inp.closest(".field").classList.toggle("has-error", bad); if (bad) valid = false; });
      if (!valid) return;
      let list = addrs();
      const data = { label: afLabel.value.trim(), name: afName.value.trim(), phone: afPhone.value.trim(), line: afLine.value.trim(), city: afCity.value.trim(), state: afState.value.trim(), country: afCountry.value, def: afDef.checked || list.length === 0 };
      if (data.def) list = list.map((a) => ({ ...a, def: false }));
      if (editingAddr) list = list.map((a) => (a.id === editingAddr.id ? { ...a, ...data } : a));
      else list.unshift({ id: "a" + Date.now(), ...data });
      store.set("addresses", list);
      toast(editingAddr ? "Address updated" : "Address added", "success");
      renderDelivery();
    });
  }

  function renderAccount() {
    $("#sec-account").innerHTML = `
      <div class="panel">
        <div class="panel-head"><h3>Profile</h3></div>
        <form id="profForm" novalidate>
          <div class="form-row">
            <div class="field"><label for="pfName">Full name</label><input class="input" id="pfName" value="${esc(user.name)}" required><span class="error-msg">Required.</span></div>
            <div class="field"><label for="pfPhone">Phone</label><input class="input" id="pfPhone" type="tel" value="${esc(user.phone || "")}" placeholder="+234 800 000 0000"></div>
          </div>
          <div class="field"><label for="pfEmail">Email address</label><input class="input" id="pfEmail" value="${esc(user.email)}" disabled style="opacity:.6;overflow-wrap:anywhere"><span class="small muted">Email can't be changed · it links your orders &amp; payment history.</span></div>
          <button class="btn" type="submit">Save changes</button>
        </form>
      </div>
      <div class="panel">
        <div class="panel-head"><h3>Password</h3></div>
        <form id="passForm" novalidate>
          <div class="form-row">
            <div class="field"><label for="pw1">New password</label><input class="input" id="pw1" type="password" required minlength="6" placeholder="Minimum 6 characters"><span class="error-msg">Minimum 6 characters.</span></div>
            <div class="field"><label for="pw2">Confirm new password</label><input class="input" id="pw2" type="password" required><span class="error-msg">Passwords must match.</span></div>
          </div>
          <button class="btn btn-dark" type="submit">Update password</button>
        </form>
      </div>`;
    $("#profForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#pfName").value.trim();
      if (!name) { $("#pfName").closest(".field").classList.add("has-error"); return; }
      store.set("user", { ...user, name, phone: $("#pfPhone").value.trim() });
      toast("Profile updated", "success"); syncAccountUI(); renderOverview();
    });
    $("#passForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const okLen = $("#pw1").value.length >= 6, okMatch = $("#pw1").value === $("#pw2").value;
      $("#pw1").closest(".field").classList.toggle("has-error", !okLen);
      $("#pw2").closest(".field").classList.toggle("has-error", !okMatch);
      if (!okLen || !okMatch) return;
      e.target.reset(); toast("Password updated successfully", "success");
    });
  }

  function renderNotifs() {
    const n = notifs();
    const iconFor = (t) => t === "order" ? I.box : t === "promo" ? I.bell : I.user;
    $("#sec-notifications").innerHTML = `
      <div class="panel">
        <div class="panel-head"><h3>Notifications</h3><button class="btn btn-dark btn-sm" id="markAll">Mark all as read</button></div>
        ${n.length ? n.map((x) => `
        <div class="notif-item ${x.read ? "" : "unread"}">
          <span class="ni-ic">${iconFor(x.type)}</span>
          <div style="min-width:0;flex:1"><b>${esc(x.title)}</b><p>${esc(x.body)}</p><time>${esc(x.time)}</time></div>
          ${x.read ? "" : `<span class="ni-dot" aria-label="Unread"></span>`}
        </div>`).join("") : `<p class="muted small">You're all caught up.</p>`}
      </div>
      <div class="panel">
        <div class="panel-head"><h3>Alert preferences</h3></div>
        <div class="pref-row"><div><b>Order updates</b><span>Dispatch, transit &amp; delivery alerts</span></div><label class="switch"><input type="checkbox" checked><i></i></label></div>
        <div class="pref-row"><div><b>Price drops &amp; Gold Week</b><span>Member deals on wishlist items</span></div><label class="switch"><input type="checkbox" checked><i></i></label></div>
        <div class="pref-row"><div><b>New arrivals</b><span>Fresh drops in your favourite categories</span></div><label class="switch"><input type="checkbox"><i></i></label></div>
      </div>`;
    $("#markAll").addEventListener("click", () => {
      store.set("notifs", notifs().map((x) => ({ ...x, read: true })));
      toast("All notifications marked as read", "success"); renderNotifs();
    });
  }

  renderOverview(); renderDelivery(); renderOrders(); renderAccount(); renderNotifs();
  document.addEventListener("gde:prefs", () => { renderOverview(); renderOrders(); });
  route();
}

/* --------------------------------------------------------------------------
   Smooth display: scroll-reveal for sections, cards and panels
   -------------------------------------------------------------------------- */
function setupReveals() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const targets = $$(".hero, .trust-item, .section-head, .cat-tile, .p-card, .promo-band, .panel, .welcome-band, .stat-card, .order-card, .addr-card, .co-card, .pd-gallery, .pd-info, .auth-card, .auth-aside, .empty-state, .checkout-steps, .footer-grid > *");
  if (!targets.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.06, rootMargin: "0px 0px -18px 0px" });
  targets.forEach((t) => { if (!t.classList.contains("rv")) { t.classList.add("rv"); io.observe(t); } });
}

/* ==========================================================================
   Boot — shared chrome on every page
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  document.body.insertAdjacentHTML("afterbegin", headerHTML());
  document.body.insertAdjacentHTML("beforeend", footerHTML() + shellHTML());

  bindLayers(); bindPills(); bindCardActions(); bindCartDrawer();
  syncPrefUI(); syncAccountUI(); renderCartCount(); renderCartDrawer();

  $("#navToggle")?.addEventListener("click", () => openLayer($("#navDrawer")));
  const searchToggle = $("#searchToggle"), searchMobileRow = $("#searchMobileRow");
  searchToggle?.addEventListener("click", () => {
    const isOpen = searchMobileRow.classList.toggle("open");
    searchToggle.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) searchMobileRow.querySelector("input")?.focus({ preventScroll: true });
  });
  $("#cartBtn").addEventListener("click", () => { renderCartDrawer(); openLayer($("#cartDrawer")); });

  ["searchDesktop", "searchMobile"].forEach((fid) => {
    const f = $("#" + fid);
    f?.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = $("input", f).value.trim();
      location.href = "shop.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  });

  $("#drawerCurrency")?.addEventListener("change", (e) => setCurrency(e.target.value));
  $("#drawerCountry")?.addEventListener("change", (e) => setCountry(e.target.value));
  $("#drawerSignOut")?.addEventListener("click", signOut);

  $("#contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault(); e.target.reset();
    toast("Message received · the GDE team will reply within 24 hours.", "success", I.mail);
  });

  const page = document.body.dataset.page;
  ({ home: initHome, shop: initShop, product: initProduct, cart: initCart, checkout: initCheckout, auth: initAuth, dashboard: initDashboard }[page] || (() => {}))();
  setupReveals();
});
