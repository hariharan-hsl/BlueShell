/* ── Shared helpers + curated content for BlueShell ── */

/* Storage keys */
export const LS = {
  cart: "blueshell_cart",
  wish: "blueshell_wishlist",
  token: "blueshell_token",
  user: "blueshell_user",
  guest: "blueshell_guest_id",
};

export const SITE_PREFERENCE_KEY = "blueshell_admin_preferences";
export const SITE_THEMES = [
  { id: "ocean", label: "Ocean", color: "#2874f0" },
  { id: "emerald", label: "Emerald", color: "#16855b" },
  { id: "violet", label: "Violet", color: "#7353c6" },
  { id: "sunset", label: "Sunset", color: "#d75b38" },
  { id: "dark", label: "Dark", color: "#202b40" },
];

/* Money formatter (Indian grouping) */
export const money = n => `₹${Math.round(Number(n || 0)).toLocaleString("en-IN")}`;

/* Safe localStorage JSON */
export const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

export function applySitePreferences(preferences = read(SITE_PREFERENCE_KEY, {})) {
  const root = document.documentElement;
  root.dataset.storeTheme = SITE_THEMES.some(theme => theme.id === preferences.theme) ? preferences.theme : "ocean";
  root.dataset.storeTextSize = ["comfortable", "large", "extra-large"].includes(preferences.textSize)
    ? preferences.textSize
    : "comfortable";
  root.dataset.storeBold = String(Boolean(preferences.bold));
}

/* Currently signed-in user (or null) */
export const user = () => read(LS.user, null);

/* Stable guest id for cart/wishlist before sign-in */
export const guestId = () => {
  let id = localStorage.getItem(LS.guest);
  if (!id) {
    id = `guest_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(LS.guest, id);
  }
  return id;
};

/* ── Category artwork ──
   Keys match the seeded categories (Men, Women, Shoes, …) so every tile
   has a matching photo; extras act as graceful fallbacks. */
export const CATEGORY_ART = {
  Men:          "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=85&fit=crop",
  Women:        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=85&fit=crop",
  Fashion:      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=85&fit=crop",
  Electronics:  "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=85&fit=crop",
  Home:         "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=85&fit=crop",
  Beauty:       "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=85&fit=crop",
  Shoes:        "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=85&fit=crop",
  Sports:       "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=85&fit=crop",
  Accessories:  "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=85&fit=crop",
  Kids:         "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=85&fit=crop",
  Books:        "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=85&fit=crop",
  Automotive:   "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=85&fit=crop",
  Mobiles:      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=85&fit=crop",
  Dresses:      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=85&fit=crop",
  "T-shirts":   "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=85&fit=crop",
  Toys:         "/products/rainbow-cat.png",
  "Home Appliances": "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&q=85&fit=crop",
};

/* Category strip shown in the header + home rails (order matters).
   The nav rail scrolls horizontally, so the six new catalog
   categories ride along after the original eight. */
export const NAV_CATEGORIES = [
  "Men", "Women", "Shoes", "Accessories", "Beauty", "Electronics", "Home", "Sports",
  "Mobiles", "Toys", "Books", "Dresses", "T-shirts", "Home Appliances",
];

/* ── Hero slides (used until the CMS banners load, or as fallback) ── */
export const HERO_SLIDES = [
  {
    kicker: "BLUE SHELL DAYS · UP TO 60% OFF",
    title: "Fresh finds for\nthe way you live.",
    description: "Fashion, tech and home upgrades — hand-picked and priced for everyday.",
    buttonText: "Explore the deals",
    buttonUrl: "/deals",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=88&fit=crop",
    tone: "dark",
  },
  {
    kicker: "NEW SEASON · MEN & WOMEN",
    title: "Looks that\nearn a second glance.",
    description: "The latest drops from the brands you rate, in sizes that fit real life.",
    buttonText: "Shop fashion",
    buttonUrl: "/shop?cat=Women",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&q=88&fit=crop",
    tone: "dark",
  },
  {
    kicker: "TECH THAT KEEPS UP",
    title: "Big screens.\nBigger sound.",
    description: "Phones, audio and laptops from Apple, Samsung, Sony and more.",
    buttonText: "Shop electronics",
    buttonUrl: "/shop?cat=Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600&q=88&fit=crop",
    tone: "dark",
  },
  {
    kicker: "FREE DELIVERY OVER ₹999",
    title: "Home, but\nlovelier.",
    description: "Small upgrades that make everyday living feel a little more special.",
    buttonText: "Refresh your space",
    buttonUrl: "/shop?cat=Home",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&q=88&fit=crop",
    tone: "dark",
  },
];

/* ── Local hero banners ──
   Artwork dropped into frontend/public/banners/ (see the README there).
   Each entry is probed at runtime: files that aren't present yet are
   skipped, so the hero keeps its normal slides until the art lands.
   Text is baked into these images, so they render bare (no overlay copy). */
export const HERO_BANNERS = [
  { image: "/banners/mega-toy-sale.png",  to: "/shop?cat=Toys", label: "Mega toy sale — plushies, teddy bears and playsets" },
  { image: "/banners/toys-sale.png",        to: "/shop?cat=Toys",  label: "Mega toy sale — cars & vehicles collection" },
  { image: "/banners/appliances-sale.png",  to: "/shop?cat=Home Appliances", label: "Christmas mega sale — home appliances" },
  { image: "/banners/fashion-sale.png",     to: "/shop?cat=Women", label: "Mega sale — men's & women's dress collections" },
  { image: "/banners/new-arrivals.png",     to: "/new-arrivals",         label: "New arrivals — fresh styles and tech" },
  { image: "/banners/season-sale.png",      to: "/shop?cat=Accessories", label: "New season — everyday fashion and accessories" },
  { image: "/banners/books-sale.png",       to: "/shop?cat=Books", label: "Mega book sale — bestsellers & new releases" },
  { image: "/banners/gym-fitness.png",      to: "/shop?cat=Sports", label: "Gym & fitness — premium workout gear" },
];

/* ── Category store pages (Flipkart-style) ──
   When a category is selected (/shop?cat=…) the listing page opens with a
   banner hero, a banner-image offer row and a brand rail, so every category
   click lands on a proper "store" instead of a bare grid. */

/* Offer cards drawn next to the category banner image */
export const OFFER_CARDS = {
  exchange:  { icon: "refresh",  title: "Exchange bonus", text: "Up to ₹8,000 off when you trade in your old phone." },
  emi:       { icon: "card",     title: "No-cost EMI",    text: "3 & 6-month plans on orders above ₹4,999." },
  coupon:    { icon: "percent",  title: "Extra 10% off",  text: "Use code BLUESHELL10 — stacks with sale prices." },
  delivery:  { icon: "truck",    title: "Free delivery",  text: "On every order over ₹999, anywhere in India." },
  returns:   { icon: "return",   title: "Easy returns",   text: "7-day free returns, no questions asked." },
  support:   { icon: "headset",  title: "Real support",   text: "Humans reply the same day, 9am–9pm." },
};

/* Per-category hero copy. Anything missing gets a tasteful generic line. */
export const STORE_COPY = {
  Mobiles:         { eyebrow: "THE MOBILE STORE",   tagline: "Flagship 5G phones with exchange bonuses and no-cost EMI — upgrade for less.", perks: ["Exchange up to ₹8,000", "No-cost EMI"], offers: ["exchange", "emi"] },
  Men:             { eyebrow: "MEN'S SHOP",         tagline: "Smart casuals, denim and sneakers that work from desk to weekend.", perks: ["Free delivery ₹999+", "7-day returns"], offers: ["coupon", "delivery"] },
  Women:           { eyebrow: "WOMEN'S SHOP",       tagline: "Dresses, everyday tops and statement pieces at prices worth a second look.", perks: ["Extra 10% off", "Free delivery ₹999+"], offers: ["coupon", "returns"] },
  Dresses:         { eyebrow: "THE DRESS SHOP",     tagline: "From sundresses to cocktail lace — silhouettes for every invitation.", perks: ["Extra 10% off", "Free delivery ₹999+"], offers: ["coupon", "returns"] },
  "T-shirts":      { eyebrow: "THE TEE SHOP",       tagline: "Buttery-soft cotton staples and graphic prints that only get better with time.", perks: ["Buy 2, save 10%", "Free delivery ₹999+"], offers: ["coupon", "delivery"] },
  Shoes:           { eyebrow: "THE SHOE STORE",     tagline: "Sneakers, formals and everyday comfort — sizes that actually fit.", perks: ["Free delivery ₹999+", "7-day returns"], offers: ["coupon", "returns"] },
  Accessories:     { eyebrow: "ACCESSORIES EDIT",   tagline: "Watches, bags and small details that finish the whole look.", perks: ["New season in", "Free delivery ₹999+"], offers: ["coupon", "delivery"] },
  Beauty:          { eyebrow: "BEAUTY & CARE",      tagline: "Genuine skincare, makeup and grooming — sealed, fresh and fast.", perks: ["100% genuine", "Free delivery ₹999+"], offers: ["delivery", "returns"] },
  Electronics:     { eyebrow: "ELECTRONICS STORE",  tagline: "Laptops, audio and smart gear from the brands you already trust.", perks: ["No-cost EMI", "1-yr warranty"], offers: ["emi", "coupon"] },
  Home:            { eyebrow: "THE HOME STORE",     tagline: "Small upgrades that make everyday living feel a little more special.", perks: ["Free delivery ₹999+", "7-day returns"], offers: ["delivery", "returns"] },
  "Home Appliances": { eyebrow: "HOME APPLIANCES",  tagline: "Fridge, washer and kitchen upgrades with free installation on select models.", perks: ["Free installation", "No-cost EMI"], offers: ["emi", "delivery"] },
  Sports:          { eyebrow: "GYM & FITNESS",      tagline: "Training essentials and gear that keeps up with every rep.", perks: ["Up to 40% off", "Free delivery ₹999+"], offers: ["coupon", "delivery"] },
  Toys:            { eyebrow: "THE TOY BOX",        tagline: "Safety-tested play that sparks imagination — gift-ready packaging.", perks: ["Safety-tested", "Gift-ready"], offers: ["delivery", "returns"] },
  Books:           { eyebrow: "THE BOOKSTORE",      tagline: "Curated reads across business, fiction and self-growth, dispatched fast.", perks: ["Buy 2, get 1 free", "Free delivery ₹999+"], offers: ["coupon", "delivery"] },
};

export const storeCopy = cat =>
  STORE_COPY[cat] || {
    eyebrow: `${String(cat || "SHOP").toUpperCase()} STORE`,
    tagline: `Fresh picks in ${cat || "the store"} at prices worth a second look — free delivery over ₹999.`,
    perks: ["Free delivery ₹999+", "7-day returns"],
    offers: ["coupon", "delivery"],
  };

/* Banner image row on the store page: local drop-in art first (text baked
   in), stock photography + drawn copy as the graceful fallback — same rule
   as the home promo strip. */
const art = c => CATEGORY_ART[c] || CATEGORY_ART.Fashion;

export const STORE_BANNERS = {
  Toys:             { image: "/banners/mega-toy-sale.png", fallback: art("Toys"), eyebrow: "MEGA TOY SALE", title: "Plushies & cuddly friends", text: "Soft, gift-ready plush toys for every little smile.", cta: "Shop plush toys", to: "/shop?cat=Toys" },
  Sports:           { image: "/banners/gym-fitness.jpg",   fallback: art("Sports"),           eyebrow: "GYM & FITNESS",      title: "Premium workout gear",   text: "Training essentials at up to 40% off.",        cta: "Shop sports",    to: "/shop?cat=Sports" },
  Books:            { image: "/banners/books-sale.jpg",    fallback: art("Books"),            eyebrow: "MEGA BOOK SALE",     title: "Bestsellers & new releases", text: "Buy 2, get 1 free across the store.",   cta: "Shop books",     to: "/shop?cat=Books" },
  Toys:             { image: "/banners/toys-sale.jpg",     fallback: art("Toys"),             eyebrow: "MEGA TOY SALE",      title: "Cars & vehicles collection", text: "Ride-ons, racers and building sets up to 35% off.", cta: "Shop toys", to: "/shop?cat=Toys" },
  "Home Appliances": { image: "/banners/appliances-sale.jpg", fallback: art("Home Appliances"), eyebrow: "MEGA APPLIANCE SALE", title: "Kitchen & laundry event", text: "Washers, microwaves and combos up to 30% off.", cta: "Shop appliances", to: "/shop?cat=Home%20Appliances" },
  Women:            { image: "/banners/fashion-sale.jpg",  fallback: art("Women"),            eyebrow: "MEGA SALE",          title: "Men's & women's fashion", text: "The season's most-loved fits, now up to 50% off.", cta: "Shop fashion", to: "/shop?cat=Women" },
  Dresses:          { image: "/banners/fashion-sale.jpg",  fallback: art("Dresses"),          eyebrow: "MEGA SALE",          title: "Dress collections",      text: "Sundresses to cocktail lace — up to 50% off.",  cta: "Shop dresses",  to: "/shop?cat=Dresses" },
  Accessories:      { image: "/banners/season-sale.jpg",   fallback: art("Accessories"),      eyebrow: "NEW SEASON",         title: "Everyday accessories",   text: "Watches, bags and shades to finish the look.",  cta: "Shop accessories", to: "/shop?cat=Accessories" },
};

export const storeBanner = cat =>
  STORE_BANNERS[cat] || {
    image: art(cat),
    fallback: art(cat),
    copy: true, /* stock art has no baked text — always draw our copy */
    eyebrow: "TODAY'S OFFER",
    title: `Extra 10% off ${cat}`,
    text: "Use code BLUESHELL10 at checkout — stacks with sale prices.",
    cta: `Shop ${cat}`,
    to: `/shop?cat=${encodeURIComponent(cat || "")}`,
  };

/* Logo lookup for the store-page brand rail: slug on simpleicons (every
   entry was HEAD-verified; anything else returns null → letter badge),
   or a local file for our own mark. */
const BRAND_LOGOS = {
  blueshell: ["/favicon.svg"],
  apple: ["apple", "111111"], samsung: ["samsung", "1428A0"], google: ["google", "4285F4"],
  oneplus: ["oneplus", "F50514"], motorola: ["motorola", "0057B8"], xiaomi: ["xiaomi", "FF6900"],
  sony: ["sony", "111111"], lg: ["lg", "A50034"], hp: ["hp", "0096D6"], dell: ["dell", "007DB8"],
  jbl: ["jbl", "FF6600"], bose: ["bose", "111111"], meta: ["meta", "0081FB"],
  dji: ["dji", "111111"], nike: ["nike", "111111"], adidas: ["adidas", "111111"],
  puma: ["puma", "111111"], lenovo: ["lenovo", "E2231A"], ikea: ["ikea", "0051BA"],
  garmin: ["garmin", "007CC3"], fitbit: ["fitbit", "00B0B9"], zara: ["zara", "111111"],
};

export const brandLogoSrc = brand => {
  const entry = BRAND_LOGOS[String(brand || "").toLowerCase().replace("+", "").replace(/\s+/g, "")];
  if (!entry) return null;
  return entry[0].startsWith("/") ? entry[0] : `https://cdn.simpleicons.org/${entry[0]}/${entry[1]}`;
};

/* ── Editorial / promo imagery ── */
export const EDITORIAL = {
  promo: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1100&q=85&fit=crop",
  about: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=85&fit=crop",
  contact: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=1200&q=85&fit=crop",
  story: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=85&fit=crop",
};

/* Team photos — served from frontend/public/images/team */
export const TEAM = [
  { name: "Hariharan", role: "Founder & Engineering", photo: "/images/team/hariharan.png" },
  { name: "Kaviarasu", role: "Design Lead", photo: "/images/team/kaviarasu.png" },
  { name: "Danush Kumar", role: "Growth & Partnerships", photo: "/images/team/danush.png" },
  { name: "Dhanush", role: "Customer Experience", photo: "/images/team/dhanush.png" },
];

/* Announcement ticker messages */
export const ANNOUNCEMENTS = [
  "BlueShell Days is live — up to 60% off sitewide",
  "Free delivery on orders over ₹999",
  "Easy 7-day returns on everything",
  "Extra 10% off with code BLUESHELL10",
];
