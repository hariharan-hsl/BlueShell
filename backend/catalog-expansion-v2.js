/* Catalog-only expansion for high-resolution Unsplash product photography.
   This file is consumed by seed-catalog.js as an idempotent upsert.
 */
const image = id => `https://images.unsplash.com/${id}?w=1200&q=90&fit=crop`;

const ROWS = [
  /* Electronics — 20 products */
  ["Samsung Galaxy Z Fold6", "Electronics", 164999, 174999, "Samsung", "photo-1610945415295-d9bbf067e59c", "New"],
  ["Samsung Galaxy Watch7", "Electronics", 34999, 39999, "Samsung", "photo-1434493789847-2f02dc6ca35d", "Best Seller"],
  ["Google Pixel 9", "Electronics", 74999, 79999, "Google", "photo-1598327105666-5b89351aff97", ""],
  ["Sony WH-1000XM5 Headphones", "Electronics", 29990, 34990, "Sony", "photo-1505740420928-5e560c06d30e", "Best Seller"],
  ["Bose QuietComfort Earbuds", "Electronics", 24990, 27990, "Bose", "photo-1590658268037-6bf12165a8df", ""],
  ["Apple AirPods Pro 2", "Electronics", 24900, 26900, "Apple", "photo-1606220945770-b5b6c2c55bf1", "New"],
  ["Logitech MX Master 3S", "Electronics", 9499, 10995, "Logitech", "photo-1527814050087-3793815479db", ""],
  ["Mechanical RGB Gaming Keyboard", "Electronics", 6499, 7999, "BlueShell", "photo-1587829741301-dc798b83add3", "New"],
  ["Anker 250W GaN Charging Hub", "Electronics", 12999, 14999, "Anker", "photo-1583863788434-e58a36330cf0", ""],
  ["Eufy Security Camera 4K", "Electronics", 14999, 17999, "Eufy", "photo-1557324232-b8917d3c3dcb", ""],
  ["Canon EOS R50 Mirrorless Kit", "Electronics", 61995, 69995, "Canon", "photo-1516035069371-29a1b244cc32", "Best Seller"],
  ["Sony Alpha 6400 Camera", "Electronics", 74990, 84990, "Sony", "photo-1502920917128-1aa500764cbd", ""],
  ["DJI Mini 4K Drone", "Electronics", 54999, 59999, "DJI", "photo-1473968512647-3e447244af8f", "New"],
  ["Samsung 32-inch Smart Monitor", "Electronics", 24999, 29999, "Samsung", "photo-1527443224154-c4a3942d3acf", ""],
  ["Apple Studio Display", "Electronics", 159900, 169900, "Apple", "photo-1527443224154-c4a3942d3acf", "Premium"],
  ["JBL Flip 6 Portable Speaker", "Electronics", 9999, 11999, "JBL", "photo-1608043152269-423dbba4e7e1", "Best Seller"],
  ["Marshall Emberton II", "Electronics", 11999, 14999, "Marshall", "photo-1589003077984-894e133dabab", ""],
  ["Nintendo Switch OLED", "Electronics", 34999, 39999, "Nintendo", "photo-1578303512597-81e6cc155b3e", "New"],
  ["Meta Quest 3 VR Headset", "Electronics", 49999, 54999, "Meta", "photo-1622979135225-d2ba269cf1ac", ""],
  ["Amazon Kindle Paperwhite", "Electronics", 14999, 16999, "Amazon", "photo-1592496001020-d31bd830651f", "Best Seller"],

  /* Dresses — 15 products */
  ["Midnight Velvet Evening Dress", "Dresses", 5499, 6999, "BlueShell", "photo-1566174053879-31528523f8ae", "New"],
  ["Rose Embroidered Maxi Dress", "Dresses", 3299, 4299, "BlueShell", "photo-1496747611176-843222e1e57c", "Best Seller"],
  ["Emerald Satin Slip Dress", "Dresses", 2899, 3799, "BlueShell", "photo-1539008835657-9e8e9680c956", ""],
  ["Ivory Cotton Summer Dress", "Dresses", 2499, 3199, "BlueShell", "photo-1515372039744-b8f02a3ae446", "New"],
  ["Scarlet Floral Midi Dress", "Dresses", 2799, 3499, "BlueShell", "photo-1572804013309-59a88b7e92f1", "Best Seller"],
  ["Navy Pleated Occasion Dress", "Dresses", 4799, 5999, "BlueShell", "photo-1595777457583-95e059d581b8", ""],
  ["Peach Wrap Party Dress", "Dresses", 3199, 3999, "BlueShell", "photo-1596783074918-c84cb06531ca", "New"],
  ["Black Lace Cocktail Dress", "Dresses", 4499, 5799, "BlueShell", "photo-1551803091-e20673f15770", "Best Seller"],
  ["Lilac Tiered Ruffle Dress", "Dresses", 2999, 3799, "BlueShell", "photo-1612336307429-8a898d10e223", ""],
  ["Classic Blue Denim Dress", "Dresses", 2699, 3499, "BlueShell", "photo-1585487000160-6ebcfceb0d03", ""],
  ["Blush Polka Dot Tea Dress", "Dresses", 2399, 2999, "BlueShell", "photo-1502716119720-b23a93e5fe1b", "New"],
  ["Golden Sequin Celebration Dress", "Dresses", 5999, 7499, "BlueShell", "photo-1566206091558-7f218b696731", "Premium"],
  ["Sage Linen Shirt Dress", "Dresses", 3499, 4499, "BlueShell", "photo-1529139574466-a303027c1d8b", ""],
  ["Cherry Red Fit-and-Flare Dress", "Dresses", 2899, 3699, "BlueShell", "photo-1595777457583-95e059d581b8", "Best Seller"],
  ["White Broderie Anglaise Dress", "Dresses", 3799, 4799, "BlueShell", "photo-1515886657613-9f3515b0c78f", "New"],

  /* Other storefront categories */
  ["Galaxy Pro Mobile Gaming Phone", "Mobiles", 57999, 64999, "Samsung", "photo-1511707171634-5f897ff02aa9", "New"],
  ["Titan Mini 5G Smartphone", "Mobiles", 32999, 37999, "BlueShell", "photo-1592899677977-9c10ca588bbd", ""],
  ["Midnight Oversized Street Tee", "T-shirts", 1199, 1599, "BlueShell", "photo-1583743814966-8936f5b7be1a", "New"],
  ["Premium Cotton White Crew Tee", "T-shirts", 899, 1199, "BlueShell", "photo-1521572163474-6864f9cf17ab", "Best Seller"],
  ["Junior STEM Robot Builder", "Toys", 2499, 3199, "BlueShell", "photo-1558060370-d644479cb6f7", "New"],
  ["Classic Wooden Learning Blocks", "Toys", 1399, 1799, "BlueShell", "photo-1587654780291-39c9404d746b", "Best Seller"],
  ["Modern Business Bestseller Set", "Books", 2499, 3199, "BlueShell", "photo-1512820790803-83ca734da794", "Best Seller"],
  ["Mindful Living Hardcover Collection", "Books", 1899, 2399, "BlueShell", "photo-1497633762265-9d179a990aa6", "New"],
  ["Smart Wi-Fi Washing Machine", "Home Appliances", 39999, 47999, "Samsung", "photo-1626806787461-102c1bfaaea1", "Best Seller"],
  ["Multi-Function Air Fryer Oven", "Home Appliances", 11999, 14999, "BlueShell", "photo-1556909114-f6e7ad7d3136", "New"],
  ["Slim Fit Business Suit", "Men", 7499, 9499, "BlueShell", "photo-1594938298603-c8148c4dae35", "Premium"],
  ["Classic Leather Oxford Shoes", "Men", 3999, 4999, "BlueShell", "photo-1614252369475-531eba835eb1", "Best Seller"],
  ["Contemporary Linen Co-ord Set", "Women", 3999, 4999, "BlueShell", "photo-1529139574466-a303027c1d8b", "New"],
  ["Premium Leather Handbag", "Women", 3499, 4499, "BlueShell", "photo-1584917865442-de89df76afd3", "Best Seller"],
  ["CloudRunner Sport Sneakers", "Shoes", 3799, 4799, "BlueShell", "photo-1542291026-7eec264c27ff", "Best Seller"],
  ["Minimal Leather Crossbody Bag", "Accessories", 2499, 3199, "BlueShell", "photo-1553062407-98eeb64c6a62", "New"],
  ["Vitamin C Glow Skincare Set", "Beauty", 1999, 2599, "BlueShell", "photo-1556228578-8c89e6adf883", "Best Seller"],
  ["Modern Ceramic Table Lamp", "Home", 2199, 2799, "BlueShell", "photo-1507473885765-e6ed057f782c", "New"],
  ["Professional Adjustable Dumbbell Set", "Sports", 4999, 5999, "BlueShell", "photo-1534438327276-14e5300c3a48", "Best Seller"],
];

const descriptions = {
  Electronics: "Premium technology engineered for fast, reliable everyday performance, backed by a 1-year BlueShell warranty.",
  Dresses: "Premium fabric, flattering tailoring and a polished finish designed for celebrations, workdays and weekend outings.",
  Mobiles: "5G-ready performance, vivid display quality and all-day battery support with a verified 1-year brand warranty.",
  "T-shirts": "Soft, breathable cotton with a modern fit and durable print that holds up through repeated washes.",
  Toys: "Safety-tested play equipment with engaging details, durable materials and gift-ready packaging.",
  Books: "Carefully curated editions with crisp printing and protective packaging for fast, damage-free delivery.",
  "Home Appliances": "Energy-efficient performance, easy controls and dependable service support for a more comfortable home.",
  Men: "Modern, tailored styling made from comfortable premium fabric for effortless everyday wear.",
  Women: "Elegant, versatile styling with quality fabric and a comfortable silhouette made for all-day wear.",
  Shoes: "Cushioned support, breathable construction and dependable grip for all-day comfort.",
  Accessories: "A refined everyday essential with durable construction and a premium finish.",
  Beauty: "A carefully selected skincare and beauty formula made for effective, gentle daily routines.",
  Home: "Thoughtful modern design with durable materials and easy-care finishes for everyday spaces.",
  Sports: "High-quality training equipment designed for comfort, durability and consistent performance.",
};

function discountPercent(price, oldPrice) {
  return oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
}

const PRODUCTS = ROWS.map(([name, category, price, oldPrice, brand, photoId, badge], i) => ({
  name,
  category,
  brand,
  price,
  oldPrice,
  discount: discountPercent(price, oldPrice),
  rating: (4.4 + (i % 6) * 0.1).toFixed(1) * 1,
  reviews: 80 + ((i * 73) % 620),
  image: image(photoId),
  badge,
  stock: [12, 18, 26, 38, 54, 72, 96][i % 7],
  status: "Active",
  description: descriptions[category],
}));

module.exports = { PRODUCTS };
