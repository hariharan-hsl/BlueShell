/* ══════════════════════════════════════════════════════════
   Catalog expansion — 6 new categories, 59 new products.
   Used by seed-catalog.js (catalog-only upsert: accounts,
   orders, carts and wishlists are never touched).
   Every image URL was HEAD-verified and visually reviewed.
   ══════════════════════════════════════════════════════════ */

const img = id => String(id).startsWith("/") ? id : `https://images.unsplash.com/${id}?w=800&q=85&fit=crop`;

/* ── New categories (appended after the original 8) ── */
const CATEGORIES = [
  { name: "Mobiles",          displayOrder: 9,  image: img("photo-1511707171634-5f897ff02aa9") },
  { name: "Dresses",          displayOrder: 10, image: img("photo-1572804013309-59a88b7e92f1") },
  { name: "T-shirts",         displayOrder: 11, image: img("photo-1521572163474-6864f9cf17ab") },
  { name: "Toys",             displayOrder: 12, image: img("photo-1558060370-d644479cb6f7") },
  { name: "Books",            displayOrder: 13, image: img("photo-1495446815901-a7297e633e8d") },
  { name: "Home Appliances",  displayOrder: 14, image: img("photo-1571175443880-49e1d25b2bc5") },
];

/* ── New products ──
   [name, category, price, oldPrice, discount, rating, reviews, imageId, badge] */
const ROWS = [
  /* Mobiles (10) */
  ["Apple iPhone 16 Pro Max",  "Mobiles", 134999, 144999, 7,  4.9, 512, "photo-1511707171634-5f897ff02aa9", "Best Seller"],
  ["Apple iPhone 16 Plus",     "Mobiles", 89999,  99999,  10, 4.7, 318, "photo-1592899677977-9c10ca588bbd", ""],
  ["Apple iPhone 16",          "Mobiles", 79999,  89999,  11, 4.8, 604, "photo-1510557880182-3d4d3cba35a5", "New"],
  ["Apple iPhone 15",          "Mobiles", 64999,  74999,  13, 4.7, 447, "photo-1580910051074-3eb694886505", ""],
  ["Apple iPhone 14 Plus",     "Mobiles", 59999,  69999,  14, 4.6, 389, "photo-1567581935884-3349723552ca", ""],
  ["Google Pixel 9 Pro",       "Mobiles", 84999,  99999,  15, 4.8, 231, "photo-1533228100845-08145b01de14", "New"],
  ["OnePlus 13 5G",            "Mobiles", 64999,  69999,  7,  4.7, 276, "photo-1546054454-aa26e2b734c7", ""],
  ["Motorola Edge 50 Ultra",   "Mobiles", 44999,  54999,  18, 4.5, 164, "photo-1601784551446-20c9e07cdbdb", ""],
  ["Apple iPhone 13",          "Mobiles", 47999,  59999,  20, 4.6, 712, "photo-1556656793-08538906a9f8", "Best Seller"],
  ["Samsung Galaxy S25+",      "Mobiles", 99999,  109999, 9,  4.9, 341, "photo-1583573636246-18cb2246697f", "New"],

  /* Dresses (10) */
  ["Crimson Floral Wrap Dress",     "Dresses", 2499, 3299, 24, 4.7, 189, "photo-1572804013427-4d7ca7268217", "Best Seller"],
  ["Plum Off-Shoulder Gown",        "Dresses", 3999, 5499, 27, 4.8, 142, "photo-1566174053879-31528523f8ae", ""],
  ["Coral Sun Maxi Dress",          "Dresses", 2199, 2899, 24, 4.6, 97,  "photo-1596783074918-c84cb06531ca", "New"],
  ["Scarlet Ruffle Midi Dress",     "Dresses", 2799, 3499, 20, 4.5, 121, "photo-1612336307429-8a898d10e223", ""],
  ["Seaside Floral Sundress",       "Dresses", 1899, 2499, 24, 4.6, 208, "photo-1496747611176-843222e1e57c", ""],
  ["Ivory Eyelet Day Dress",        "Dresses", 1699, 2199, 23, 4.4, 76,  "photo-1515372039744-b8f02a3ae446", ""],
  ["Maroon Polka Dot Dress",        "Dresses", 2299, 2999, 23, 4.7, 163, "photo-1502716119720-b23a93e5fe1b", ""],
  ["Berry Long-Sleeve Midi",        "Dresses", 2599, 3299, 21, 4.5, 88,  "photo-1585487000160-6ebcfceb0d03", ""],
  ["Ocean Breeze Wrap Dress",       "Dresses", 2699, 3499, 23, 4.8, 231, "photo-1539008835657-9e8e9680c956", "New"],
  ["Sapphire Lace Cocktail Dress",  "Dresses", 4499, 5999, 25, 4.9, 174, "photo-1551803091-e20673f15770", "Best Seller"],

  /* T-shirts (10) */
  ["Essential Crew Neck Tee (White)",  "T-shirts", 799,  1099, 27, 4.6, 412, "photo-1521572163474-6864f9cf17ab", "Best Seller"],
  ["Graphic Print Oversized Tee",      "T-shirts", 999,  1399, 29, 4.7, 298, "photo-1583743814966-8936f5b7be1a", ""],
  ["Bone Hands Print Tee",             "T-shirts", 1099, 1499, 27, 4.5, 143, "photo-1503341504253-dff4815485f1", "New"],
  ["Retro 70s Logo Tee",               "T-shirts", 899,  1199, 25, 4.4, 97,  "photo-1618354691373-d851c5c3a990", ""],
  ["Wanderlust Graphic Tee",           "T-shirts", 849,  1149, 26, 4.6, 221, "photo-1554568218-0f1715e72254", ""],
  ["Everyday Cotton Crew Tee",         "T-shirts", 699,  999,  30, 4.7, 508, "photo-1586790170083-2f9ceadc732d", "Best Seller"],
  ["Minimal Type Tee",                 "T-shirts", 949,  1299, 27, 4.4, 84,  "photo-1529374255404-311a2a4f1fd9", ""],
  ["Outcast Streetwear Tee",           "T-shirts", 1199, 1599, 25, 4.6, 176, "photo-1527719327859-c6ce80353573", ""],
  ["Lavender Sun Eclipse Tee",         "T-shirts", 899,  1249, 28, 4.5, 132, "photo-1622470953794-aa9c70b0fb9d", "New"],
  ["Classic Hangerback Tee",           "T-shirts", 749,  1049, 29, 4.3, 68,  "photo-1581655353564-df123a1eb820", ""],

  /* Toys (10) */
  ["Rainbow Plush Cat",            "Toys", 1899, 2499, 24, 4.7, 156, "/products/rainbow-cat.png", "New"],
  ["Cuddly Tiger Plush",           "Toys", 1499, 1999, 25, 4.9, 342, "/products/tiger-plush.png", "Best Seller"],
  ["Classic Cuddly Teddy",         "Toys", 999, 1399, 29, 4.8, 401, "/products/classic-teddy.png", "Best Seller"],
  ["Rainbow Scarf Panda",          "Toys", 1299, 1799, 28, 4.8, 228, "/products/panda-plush.png", "New"],
  ["Rainbow Bear Plush",           "Toys", 1599, 2199, 27, 4.7, 314, "/products/rainbow-bear.png", "Best Seller"],
  ["Grey Sitting Elephant",        "Toys", 1699, 2299, 26, 4.6, 196, "/products/grey-elephant.png", "New"],
  ["Wooden Railway Playset",       "Toys", 2199, 2799, 21, 4.8, 187, "photo-1596461404969-9ae70f2830c1", ""],
  ["Building Bricks Bucket 500pc", "Toys", 1799, 2399, 25, 4.7, 264, "photo-1587654780291-39c9404d746b", "Best Seller"],
  ["Vintage Roadster Ride-On",     "Toys", 2999, 3999, 25, 4.6, 119, "photo-1594787318286-3d835c1d207f", ""],
  ["Alphabet & Puzzle Block Set",  "Toys", 1299, 1699, 24, 4.5, 98,  "photo-1545558014-8692077e9b5c", ""],
  ["Brick & Word Play Mix",        "Toys", 1199, 1599, 27, 4.4, 76,  "photo-1500995617113-cf789362a3e1", ""],
  ["Wooden Sailboat Fleet",        "Toys", 1399, 1799, 22, 4.5, 89,  "photo-1560859251-d563a49c5e4a", ""],

  /* Books (10) */
  ["Founder's Reading Kit (Set of 6)", "Books", 1999, 2599, 23, 4.8, 214, "photo-1512820790803-83ca734da794", "Best Seller"],
  ["The Slow Morning Reader",          "Books", 699,  899,  22, 4.6, 132, "photo-1544716278-ca5e3f4abd8c", ""],
  ["Library Classics Collection",      "Books", 3499, 4499, 22, 4.9, 178, "photo-1524995997946-a1c2e315a42f", ""],
  ["Paperback Starter Stack (5)",      "Books", 1299, 1699, 25, 4.5, 91,  "photo-1516979187457-637abb4f9353", "New"],
  ["Young Readers Bundle",             "Books", 999,  1299, 23, 4.7, 246, "photo-1497633762265-9d179a990aa6", ""],
  ["Everyday Nonfiction Picks",        "Books", 1499, 1899, 21, 4.6, 108, "photo-1519682337058-a94d519337bc", ""],
  ["Milk & Honey — Rupi Kaur",         "Books", 399,  599,  33, 4.8, 567, "photo-1544947950-fa07a98d237f", "Best Seller"],
  ["Journal & Notebook Duo",           "Books", 799,  1099, 27, 4.5, 154, "photo-1543002588-bfa74002ed7e", ""],
  ["Vintage Literature Box Set",       "Books", 2299, 2999, 23, 4.7, 121, "photo-1550399105-c4db5fb85c18", ""],
  ["Home Library Refresh Set",         "Books", 2799, 3499, 20, 4.6, 83,  "photo-1524578271613-d550eacf6090", "New"],

  /* Home Appliances (9) */
  ["Retro Mint Refrigerator 165L",  "Home Appliances", 24999, 29999, 17, 4.7, 143, "photo-1571175443880-49e1d25b2bc5", "New"],
  ["Modular Kitchen Starter Kit",   "Home Appliances", 9999,  12999, 23, 4.5, 76,  "photo-1556911220-bff31c812dba", ""],
  ["Sharp 25L Convection Microwave","Home Appliances", 8999,  11499, 22, 4.6, 287, "photo-1585659722983-3a675dabf23d", "Best Seller"],
  ["Bosch 8kg Front-Load Washer",   "Home Appliances", 34999, 42999, 19, 4.8, 312, "photo-1626806787461-102c1bfaaea1", "Best Seller"],
  ["VitaBlend Smoothie Maker",      "Home Appliances", 3499,  4499,  22, 4.6, 198, "photo-1585515320310-259814833e62", ""],
  ["Family Kitchen Combo",          "Home Appliances", 6999,  8999,  22, 4.5, 121, "photo-1556909114-f6e7ad7d3136", ""],
  ["Double-Door Beverage Cooler",   "Home Appliances", 18999, 23999, 20, 4.6, 89,  "photo-1584568694244-14fbdf83bd30", ""],
  ["Black+Decker Toaster Oven",     "Home Appliances", 4499,  5999,  25, 4.5, 176, "photo-1574269909862-7e1d70bb8078", ""],
  ["Diamond Drum Washer 6.5kg",     "Home Appliances", 16999, 21999, 23, 4.4, 134, "photo-1610557892470-55d9e80c0bce", "New"],
];

const STOCK = [8, 15, 32, 48, 60, 75, 120];

function detectBrand(name) {
  const n = name.toLowerCase();
  if (n.includes("iphone") || n.includes("ipad") || n.includes("macbook")) return "Apple";
  if (n.includes("samsung")) return "Samsung";
  if (n.includes("google") || n.includes("pixel")) return "Google";
  if (n.includes("oneplus")) return "OnePlus";
  if (n.includes("motorola")) return "Motorola";
  if (n.includes("sharp")) return "Sharp";
  if (n.includes("bosch")) return "Bosch";
  if (n.includes("black+decker")) return "Black+Decker";
  if (n.includes("vita") || n.includes("blender")) return "VitaBlend";
  return "BlueShell";
}

const DESCRIPTIONS = {
  "Mobiles":         "Factory-unlocked 5G performance with all-day battery, a camera system that punches above its price and 1 year of brand warranty.",
  "Dresses":         "Designed for effortless elegance — soft, flowy fabric with a flattering silhouette that transitions beautifully from day to evening.",
  "T-shirts":        "Buttery-soft 100% combed cotton, pre-shrunk and built to hold its shape wash after wash. A wardrobe staple that only gets better with time.",
  "Toys":            "Safety-tested, BPA-free fun that sparks imagination — built for hours of play and easy for parents to love. Gift-ready packaging.",
  "Books":           "Original editions, crisp printing and protective packaging — curated reads across business, fiction and self-growth, dispatched fast.",
  "Home Appliances": "Energy-efficient appliances with pan-India service support, free installation on select models and easy EMI options at checkout.",
};

const PRODUCTS = ROWS.map(([name, category, price, oldPrice, discount, rating, reviews, imageId, badge], i) => ({
  name,
  category,
  price,
  oldPrice,
  discount,
  rating,
  reviews,
  image: img(imageId),
  badge,
  brand: detectBrand(name),
  description: DESCRIPTIONS[category],
  stock: STOCK[i % STOCK.length],
  status: "Active",
}));

module.exports = { CATEGORIES, PRODUCTS };
