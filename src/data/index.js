// Picsum photos with seeds for consistent images
const pi = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

// ===== IMAGES =====
export const IMAGES = {
  heroBg: "/hero-slide-1.jpg",
  men: "/collection-men.jpg",
  women: "/collection-women.jpg",
  kids: "/collection-kids.jpg",
  banner: "/discover-banner.png",
  saveBig: pi("saveBig", 600, 500),
  pageBanner: pi("pageBanner", 1440, 400),
};

// ===== PRODUCTS =====
export const PRODUCTS = [
  { id: 1, name: "Breathable Mesh Slip-Ons", brand: "AirWalk", price: 25, oldPrice: null, image: "/sneakers1.jpg", hoverImage: "/sneakers1-hover.jpg", badge: null, soldOut: false },
  { id: 2, name: "Chunky Platform Sandals", brand: "BoldWalks", price: 25, oldPrice: 30, image: "/sneakers1.jpg", hoverImage: "/sneakers1-hover.jpg", badge: "SALE", soldOut: false },
  { id: 3, name: "Classic Leather Sneakers", brand: "UrbanStep", price: 21, oldPrice: null, image: "/sneakers1.jpg", hoverImage: "/sneakers1-hover.jpg", badge: null, soldOut: false },
  { id: 4, name: "Classic White Tennis Sneakers", brand: "SportyFeet", price: 25, oldPrice: null, image: "/sneakers1.jpg", hoverImage: "/sneakers1-hover.jpg", badge: null, soldOut: false },
  { id: 5, name: "Cushioned Trail Running Shoes", brand: "TrailGear", price: 15, oldPrice: null, image: "/sneakers1.jpg", hoverImage: "/sneakers1-hover.jpg", badge: null, soldOut: false },
  { id: 6, name: "Elegant Block Heel Pumps", brand: "LuxeFeet", price: 15, oldPrice: null, image: "/sneakers1.jpg", hoverImage: "/sneakers1-hover.jpg", badge: null, soldOut: false },
  { id: 7, name: "High-Top Canvas Sneakers", brand: "TrendyKent", price: 25, oldPrice: null, image: "/sneakers1.jpg", hoverImage: "/sneakers1-hover.jpg", badge: null, soldOut: false },
  { id: 8, name: "Lightweight Running Shoes", brand: "SprintMax", price: 0, oldPrice: 3, image: "/sneakers1.jpg", hoverImage: "/sneakers1-hover.jpg", badge: "SOLD OUT", soldOut: true },
  { id: 9, name: "Minimalist Sandals With Ankle Strap", brand: "SimplyShoes", price: 25, oldPrice: null, image: "/sneakers1.jpg", hoverImage: "/sneakers1-hover.jpg", badge: null, soldOut: false },
  { id: 10, name: "Premium Leather Chelsea Boots", brand: "LuxeFeet", price: 25, oldPrice: null, image: pi("chelsea", 400, 400), badge: null, soldOut: false },
  { id: 11, name: "Slip-Resistant Work Shoes", brand: "ProSteps", price: 20, oldPrice: null, image: pi("workshoe", 400, 400), badge: null, soldOut: false },
  { id: 12, name: "Soft Leather Moccasins", brand: "ComfortCreek", price: 25, oldPrice: null, image: pi("moccasin", 400, 400), badge: null, soldOut: false },
];

// ===== CATEGORIES =====
export const CATEGORIES = [
  { name: "Athletic Footwear", count: 8, image: pi("catAthletic", 220, 220) },
  { name: "Boots for Every Occasion", count: 8, image: pi("catBoots", 220, 220) },
  { name: "Luxury Leather Shoes", count: 8, image: pi("catLuxury", 220, 220) },
  { name: "Sandals & Slides", count: 8, image: pi("catSandals", 220, 220) },
  { name: "Sneakerhead's Haven", count: 10, image: pi("catSneaker", 220, 220) },
];

// ===== BOOT IMAGES =====
export const BOOT_IMAGES = [
  "/col-1.png",
  "/col-2.png",
  "/col-3.png",
  "/col-4.png",
];

// ===== TIMELESS IMAGES =====
export const TIMELESS_ITEMS = [
  { title: "Discover shoes that look great", image: "/five-col-banner-1.png", big: true },
  { title: "Find the perfect pair of shoes", image: "/five-col-banner-2.png" },
  { title: "The latest trends in footwear", image: "/five-col-banner-3.png" },
  { title: "Find your favorite soles and styles", image: "/five-col-banner-4.png" },
  { title: "Shop our latest arrivals and discounts", image: "/five-col-banner-5.png" },
];

// ===== BRANDS =====
export const BRANDS = [
  "peHome", "POWER", "CONNECT", "vogoda", "intrum",
  "Renové", "ELEVATE", "ZIVANA", "RIVAL", "volume",
];

// ===== BLOG POSTS =====
export const BLOG_POSTS = [
  { title: "The Future Of Footwear: A Look Ahead", date: "Jun 05", image: pi("blogFuture", 400, 260) },
  { title: "Eco-Friendly Footwear: Sustainable Style", date: "Jun 05", image: pi("blogEco", 400, 260) },
  { title: "The Ultimate Guide to Sneaker Care", date: "Jun 05", image: pi("blogCare", 400, 260) },
  { title: "How to Style Your Favorite Sneakers", date: "Jun 05", image: pi("blogStyle", 400, 260) },
];

// ===== FILTER DATA =====
export const FILTER_SECTIONS = [
  { key: "collection", label: "Collection", items: CATEGORIES.map(c => `${c.name} (${c.count})`) },
  { key: "availability", label: "Availability", items: ["In stock (16)", "Out of stock (10)"] },
  { key: "price", label: "Price", type: "range" },
  { key: "brand", label: "Brand", items: ["AirWalk (1)", "BoldWalks (1)", "ComfortCreek (1)", "CosySteps (1)", "LuxeFeet (2)", "ProSteps (1)", "SimplyShoes (1)", "SportyFeet (1)", "SprintMax (1)", "TrailGear (1)", "TrendyKent (1)", "UrbanStep (1)"] },
  { key: "color", label: "Color", type: "color" },
  { key: "material", label: "Material", items: ["Material 1 (1)", "Material 2 (1)", "Material 3 (1)", "Material 4 (1)"] },
  { key: "size", label: "Size", type: "size" },
  { key: "productType", label: "Product type", items: ["Boots (2)", "Heels (1)", "Hiking Boots (1)", "Loafers (1)", "Moccasins (1)", "Pumps (1)", "Running Shoes (2)", "Sandals (2)", "Slip-Ons (1)", "Sneakers (1)"] },
];

export const FILTER_COLORS = [
  "#000", "#1a3a5c", "#2d5da1", "#8b5e3c", "#d4a574",
  "#f5c6d0", "#a8d8a8", "#d4a8d4", "#e8c8a0", "#c8a0e8", "#e85090", "#333",
];

// ===== COLLECTION CARDS (Home) =====
export const COLLECTION_CARDS = [
  { name: "Men Collections", image: IMAGES.men },
  { name: "Women Collections", image: IMAGES.women },
  { name: "Kid Collections", image: IMAGES.kids },
];
