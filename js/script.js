/**
 * CookEasy.lk - Core JavaScript Engine
 * Sri Lankan Ready-to-Cook Meal-Kit E-Commerce
 * "Everything You Need. Just Cook!"
 */

// --- 1. PRODUCT DATASET ---
const PRODUCTS = [
  {
    id: "fish-ambul-thiyal",
    name: "Fish Ambul Thiyal – Ready to Cook Kit",
    shortName: "Fish Ambul Thiyal",
    category: "seafood",
    categories: ["seafood", "sri-lankan", "under-1500", "under-35"],
    price: 1490,
    cookingTime: "30–35 mins",
    cookingTimeNum: 35,
    servings: "2 persons",
    netWeight: "500 g",
    description: "Authentic Southern Sri Lankan fish curry cooked in a traditional clay pot style with rich Goraka paste, black pepper, and aromatic spices.",
    longDescription: "Fish Ambul Thiyal is one of Sri Lanka's most iconic and deeply flavorful traditional dishes. Sourced directly from local fisheries, our premium Kelawalla (Yellowfin Tuna) is pre-cleaned and cubed, ready to be coated in our artisanal Goraka and spice paste. Cooked with garlic, ginger, and curry leaves, this dish creates a rich, dark, tangy-savory gravy that pairs magnificently with hot rice and pol sambol.",
    badge: "Signature Special",
    badgeType: "orange",
    image: "images/meal-kits/ambul-thiyal.jpg",
    isFeatured: true,
    rating: 4.9,
    reviewsCount: 128,
    mainIngredients: [
      "Fresh Kelawalla (Yellowfin Tuna) – 300 g",
      "Fresh Red Onions – 50 g",
      "Fresh Ginger Root – 15 g",
      "Peeled Garlic Cloves – 20 g",
      "Fresh Curry Leaves (Karapincha)",
      "Fresh Pandan Leaves (Rampe)"
    ],
    spicePacks: [
      "Artisanal Ambul Thiyal Goraka Paste (Measured)",
      "Pure Ceylon Turmeric Powder",
      "Crushed Ceylon Black Pepper",
      "Roasted Fenugreek Seeds",
      "Black Mustard Seeds",
      "Ceylon Cinnamon Stick",
      "Fine Iodized Salt",
      "Coconut Milk Powder"
    ],
    homeNeeds: [
      "2-3 tbsp Cooking Oil",
      "1/2 cup Clean Water",
      "Tamarind or extra lime (optional)"
    ],
    instructions: [
      {
        step: 1,
        title: "Marinate the Fish",
        desc: "Unpack the cleaned Kelawalla fish cubes into a bowl. Add the Ambul Thiyal Goraka paste, black pepper, turmeric, and half the salt. Gently mix until every piece is coated evenly. Rest for 5 minutes."
      },
      {
        step: 2,
        title: "Aromatics & Pot Setup",
        desc: "Heat 2 tbsp oil in a pot (a clay pot works best!). Add sliced red onions, minced garlic, ginger, curry leaves, and pandan leaf. Sauté on medium heat for 2 minutes until fragrant and golden."
      },
      {
        step: 3,
        title: "Layer & Simmer",
        desc: "Gently place the marinated fish pieces in a single layer at the bottom of the pot. Add cinnamon stick and mustard seeds. Pour in 1/2 cup of water around the edges."
      },
      {
        step: 4,
        title: "Slow Cook to Perfection",
        desc: "Cover with a lid and cook on low-medium heat for 20 minutes. Remove lid, reduce heat to low, and simmer for another 10 minutes until the gravy thickens into a glossy black glaze. Rest for 5 minutes before serving hot!"
      }
    ],
    storage: "Keep refrigerated between 0°C to 4°C. Cook within 3 days of delivery or freeze fish pack for up to 2 weeks.",
    foodSafety: "100% natural ingredients, no artificial food colors, no MSG, and no chemical preservatives.",
    qrLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    id: "chicken-curry",
    name: "Chicken Curry Kit",
    shortName: "Chicken Curry",
    category: "chicken",
    categories: ["chicken", "sri-lankan", "under-1500", "under-35"],
    price: 1490,
    cookingTime: "30–35 mins",
    cookingTimeNum: 35,
    servings: "2 persons",
    netWeight: "600 g",
    description: "A Sri Lankan classic packed with rich flavours, tender chicken chunks, and aromatic coconut gravy.",
    longDescription: "Nothing beats the warmth of home-style Sri Lankan Chicken Curry. Our kit contains farm-fresh skinless chicken pieces, hand-roasted Ceylon curry powder, coconut milk extract, and fragrant curry leaves for an authentic Sunday-lunch flavour in just 30 minutes.",
    badge: "Bestseller",
    badgeType: "green",
    image: "images/meal-kits/chicken-curry.jpg",
    isFeatured: true,
    rating: 4.8,
    reviewsCount: 210,
    mainIngredients: [
      "Tender Chicken Chunks (Halal) – 400 g",
      "Diced Potatoes (Ala) – 100 g",
      "Sliced Red Onions – 40 g",
      "Minced Garlic & Ginger",
      "Green Chilies & Curry Leaves"
    ],
    spicePacks: [
      "Roasted Sri Lankan Curry Powder",
      "Ceylon Chili Powder & Turmeric",
      "Cardamom & Cloves Pack",
      "Pure Coconut Milk Powder",
      "Iodized Salt"
    ],
    homeNeeds: ["2 tbsp Cooking Oil", "1 cup Water"],
    instructions: [
      { step: 1, title: "Season Chicken", desc: "Rub chicken with turmeric, chili powder, and half of the roasted curry powder." },
      { step: 2, title: "Sauté Aromatics", desc: "Fry onions, garlic, ginger, green chilies, and curry leaves in oil until golden." },
      { step: 3, title: "Simmer", desc: "Add chicken and potatoes. Stir fry for 3 minutes, then add 1 cup water and simmer for 20 mins." },
      { step: 4, title: "Finish with Coconut Milk", desc: "Dissolve coconut powder in warm water, stir into curry, and simmer for 5 minutes." }
    ],
    storage: "Refrigerate at 0–4°C. Cook within 48 hours.",
    foodSafety: "Hygienically vacuum-sealed, 100% Halal certified chicken.",
    qrLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    id: "vegetable-fried-rice",
    name: "Vegetable Fried Rice Kit",
    shortName: "Vegetable Fried Rice",
    category: "vegetarian",
    categories: ["vegetarian", "under-1500", "under-30"],
    price: 1290,
    cookingTime: "25–30 mins",
    cookingTimeNum: 30,
    servings: "2 persons",
    netWeight: "650 g",
    description: "Fragrant rice with garden fresh vegetables, scrambled egg shreds, and savoury seasonings.",
    longDescription: "A healthy, vibrant, and lightning-fast family meal. Includes pre-measured premium aged Basmati rice, freshly julienned carrots, tender leeks, sweet green peas, and CookEasy secret wok seasoning.",
    badge: "100% Vegetarian",
    badgeType: "green",
    image: "images/meal-kits/fried-rice.jpg",
    isFeatured: true,
    rating: 4.7,
    reviewsCount: 89,
    mainIngredients: [
      "Aged Basmati Rice – 250 g",
      "Julienned Fresh Carrots & Leeks – 150 g",
      "Sweet Green Peas – 50 g",
      "Spring Onions & Garlic"
    ],
    spicePacks: [
      "Wok Seasoning & Soy Blend",
      "Crushed White Pepper",
      "Sesame Oil Drizzle Pack",
      "Fine Salt"
    ],
    homeNeeds: ["2 tbsp Cooking Oil or Butter", "2 Eggs (optional)"],
    instructions: [
      { step: 1, title: "Cook Rice", desc: "Boil basmati rice with provided salt until fluffy. Spread on plate to cool." },
      { step: 2, title: "Wok Toss Veggies", desc: "In a hot wok, stir fry minced garlic, carrots, and leeks for 2 minutes on high heat." },
      { step: 3, title: "Combine & Season", desc: "Toss in cooled rice, green peas, seasoning blend, and sesame oil. Mix continuously for 3 minutes." }
    ],
    storage: "Store fresh vegetables in crisper drawer. Rice in cool, dry place.",
    foodSafety: "Pesticide-free farm veggies, vegetarian friendly.",
    qrLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    id: "creamy-chicken-pasta",
    name: "Creamy Chicken Pasta Kit",
    shortName: "Creamy Chicken Pasta",
    category: "pasta",
    categories: ["pasta", "chicken", "under-1500", "under-30"],
    price: 1390,
    cookingTime: "25–30 mins",
    cookingTimeNum: 30,
    servings: "2 persons",
    netWeight: "550 g",
    description: "Creamy, cheesy and absolutely delicious pasta with herb-seasoned chicken strips.",
    longDescription: "Italian comfort food made effortless. Perfectly portioned Italian durum wheat Penne, tender chicken breast fillets, rich creamy Alfredo herb sauce base, and parmesan dusting.",
    badge: "Kids & Family",
    badgeType: "gold",
    image: "images/meal-kits/creamy-pasta.jpg",
    isFeatured: true,
    rating: 4.9,
    reviewsCount: 165,
    mainIngredients: [
      "Italian Penne Rigate – 200 g",
      "Seasoned Chicken Breast Strips – 200 g",
      "Fresh Garlic & Sweet Onion",
      "Fresh Basil Sprig"
    ],
    spicePacks: [
      "Artisanal Alfredo Cream Base",
      "Italian Herb Blend (Oregano & Thyme)",
      "Grated Parmesan Cheese Pack",
      "Cracked Black Pepper & Salt"
    ],
    homeNeeds: ["1 tbsp Butter or Olive Oil", "1/2 cup Milk or Water"],
    instructions: [
      { step: 1, title: "Boil Pasta", desc: "Boil penne in salted water for 9 minutes until al dente. Drain and reserve 2 tbsp pasta water." },
      { step: 2, title: "Pan Sear Chicken", desc: "Sauté chicken strips in butter for 5 minutes until golden and cooked through." },
      { step: 3, title: "Sauce & Toss", desc: "Pour cream base and milk into pan, simmer for 2 mins, toss in penne and parmesan. Garnish with fresh basil." }
    ],
    storage: "Refrigerate meat and cream base at 0–4°C.",
    foodSafety: "Premium grade ingredients, no artificial thickeners.",
    qrLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    id: "devilled-chicken",
    name: "Devilled Chicken Kit",
    shortName: "Devilled Chicken",
    category: "chicken",
    categories: ["chicken", "sri-lankan", "under-1500", "under-35"],
    price: 1490,
    cookingTime: "30–35 mins",
    cookingTimeNum: 35,
    servings: "2 persons",
    netWeight: "550 g",
    description: "Spicy, tangy and full of bold Sri Lankan flavour with crispy chicken and chunky peppers.",
    longDescription: "The undisputed star of Sri Lankan bite culture and street food dining. Crispy seasoned chicken cubes tossed with crunchy capsicum, sweet banana peppers, red onions, and our signature sweet-and-spicy chili glaze.",
    badge: "Spicy Sri Lankan",
    badgeType: "orange",
    image: "images/meal-kits/devilled-chicken.jpg",
    isFeatured: true,
    rating: 4.8,
    reviewsCount: 142,
    mainIngredients: [
      "Boneless Chicken Cubes – 350 g",
      "Chunky Bell Peppers & Capsicum – 100 g",
      "Red Onion Wedges & Tomatoes",
      "Fresh Garlic & Ginger Slivers"
    ],
    spicePacks: [
      "CookEasy Signature Devilled Glaze Sauce",
      "Sri Lankan Crushed Chili Flakes",
      "Crispy Coating Seasoning",
      "Soy & Tomato Reduction"
    ],
    homeNeeds: ["Cooking Oil for pan-frying"],
    instructions: [
      { step: 1, title: "Crisp Chicken", desc: "Coat chicken in seasoning pack and shallow fry for 6-8 minutes until crispy and golden." },
      { step: 2, title: "Flash Fry Veggies", desc: "In a hot skillet, stir fry capsicum, onions, and garlic on high heat for 90 seconds (keep them crunchy!)." },
      { step: 3, title: "Glaze & Serve", desc: "Add crispy chicken and devilled glaze sauce. Toss vigorously for 1 minute until sticky and glossy." }
    ],
    storage: "Refrigerate chicken pack at 0–4°C.",
    foodSafety: "100% natural chili sauces, Halal certified.",
    qrLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    id: "dhal-curry",
    name: "Dhal Curry Kit",
    shortName: "Dhal Curry",
    category: "vegetarian",
    categories: ["vegetarian", "sri-lankan", "under-1500", "under-30"],
    price: 1090,
    cookingTime: "20–25 mins",
    cookingTimeNum: 25,
    servings: "2 persons",
    netWeight: "450 g",
    description: "Traditional Sri Lankan dhal, tasty, creamy, and comforting with tempered mustard and curry leaves.",
    longDescription: "Sri Lanka's quintessential comfort staple: golden lentils gently cooked in thick coconut milk, finished with fragrant 'Theldala' tempering of mustard seeds, fried garlic, dried red chilies, and fresh curry leaves.",
    badge: "Vegan & Comfort",
    badgeType: "green",
    image: "images/meal-kits/dhal-curry.jpg",
    isFeatured: true,
    rating: 4.9,
    reviewsCount: 195,
    mainIngredients: [
      "Polished Orange Mysore Dhal – 200 g",
      "Sliced Garlic & Red Shallots",
      "Green Chilies & Fresh Curry Leaves",
      "Dried Red Chili Pods"
    ],
    spicePacks: [
      "Ceylon Turmeric & Curry Powder",
      "Black Mustard & Cumin Seeds",
      "Creamy Coconut Milk Extract",
      "Fine Salt"
    ],
    homeNeeds: ["1 tbsp Coconut or Vegetable Oil", "1.5 cups Water"],
    instructions: [
      { step: 1, title: "Boil Lentils", desc: "Rinse dhal, add 1.5 cups water, turmeric, half the garlic, and green chilies. Simmer for 12 mins until soft." },
      { step: 2, title: "Add Coconut Milk", desc: "Stir in coconut milk extract and salt, simmer for 3 minutes on low heat." },
      { step: 3, title: "Temper (Theldala)", desc: "In a small pan, fry mustard seeds, dried chilies, shallots, and curry leaves in oil until crackling. Pour over dhal!" }
    ],
    storage: "Lentils at room temp. Fresh aromatics in fridge.",
    foodSafety: "100% plant-based, vegan, gluten-friendly.",
    qrLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    id: "thai-chicken-curry",
    name: "Thai Chicken Curry Kit",
    shortName: "Thai Chicken Curry",
    category: "thai",
    categories: ["thai", "chicken", "under-30"],
    price: 1590,
    cookingTime: "20–25 mins",
    cookingTimeNum: 25,
    servings: "2 persons",
    netWeight: "550 g",
    description: "Aromatic Thai flavours, mild, creamy and delicious with authentic kaffir lime and sweet basil.",
    longDescription: "Transport your tastebuds to Bangkok with this fragrant Thai Green Chicken Curry. Made with real coconut cream, lemongrass, galangal, kaffir lime leaves, and tender chicken fillet pieces.",
    badge: "Aromatic Thai",
    badgeType: "gold",
    image: "images/meal-kits/thai-chicken-curry.jpg",
    isFeatured: false,
    rating: 4.8,
    reviewsCount: 78,
    mainIngredients: [
      "Chicken Breast Strips – 300 g",
      "Thai Round Eggplants & Bamboo Shoots – 100 g",
      "Fresh Kaffir Lime Leaves & Sweet Basil",
      "Bird's Eye Chili"
    ],
    spicePacks: [
      "Authentic Thai Green Curry Paste",
      "Rich Coconut Cream Extract",
      "Palm Sugar & Fish Sauce Blend",
      "Aromatic Herb Sachet"
    ],
    homeNeeds: ["1 tbsp Cooking Oil", "1/2 cup Water"],
    instructions: [
      { step: 1, title: "Fry Paste", desc: "Fry green curry paste in 1 tbsp oil on medium heat until intensely fragrant (1 min)." },
      { step: 2, title: "Cook Chicken", desc: "Add chicken strips, stir for 3 minutes until coated and sealed." },
      { step: 3, title: "Add Coconut Cream & Veggies", desc: "Add coconut cream, water, eggplants, and bamboo shoots. Simmer for 8 minutes." },
      { step: 4, title: "Finish", desc: "Stir in palm sugar seasoning, torn kaffir lime leaves, and sweet basil before turning off heat." }
    ],
    storage: "Refrigerate chicken and fresh herbs at 0–4°C.",
    foodSafety: "Authentic imported herbs, Halal certified chicken.",
    qrLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  }
];

// --- 2. CART STATE MANAGEMENT (LocalStorage) ---
const CART_STORAGE_KEY = "cookeasy_cart_v1";
const COUPON_STORAGE_KEY = "cookeasy_coupon_v1";
const VALID_COUPONS = {
  "COOKEASY10": { discount: 0.10, desc: "10% Introductory Discount" },
  "FREESHIP": { discount: 0, freeShipping: true, desc: "Free Delivery Offer" }
};
const STANDARD_DELIVERY_FEE = 250;
const FREE_DELIVERY_THRESHOLD = 4000;

function getCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Failed to load cart from storage", e);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartBadges();
  } catch (e) {
    console.error("Failed to save cart to storage", e);
  }
}

function addToCart(productId, quantity = 1, showFeedback = true) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  let cart = getCart();
  const existingIndex = cart.findIndex(item => item.id === productId);

  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      shortName: product.shortName,
      price: product.price,
      image: product.image,
      servings: product.servings,
      quantity: quantity
    });
  }

  saveCart(cart);

  if (showFeedback) {
    showToast(`Added ${product.shortName} to your cart! 🛒`);
  }
}

function removeFromCart(productId) {
  let cart = getCart();
  const product = PRODUCTS.find(p => p.id === productId);
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  if (product) {
    showToast(`Removed ${product.shortName} from cart`);
  }
}

function updateCartQuantity(productId, newQty) {
  let cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  if (newQty <= 0) {
    removeFromCart(productId);
    return;
  }

  item.quantity = newQty;
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(CART_STORAGE_KEY);
  localStorage.removeItem(COUPON_STORAGE_KEY);
  updateCartBadges();
}

function getCartTotalCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartSubtotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartBadges() {
  const count = getCartTotalCount();
  const badges = document.querySelectorAll(".cart-count-badge, #cartCount");
  badges.forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  });
}

function getAppliedCoupon() {
  try {
    const raw = localStorage.getItem(COUPON_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function applyCouponCode(code) {
  const cleanCode = code.trim().toUpperCase();
  if (VALID_COUPONS[cleanCode]) {
    const couponData = {
      code: cleanCode,
      ...VALID_COUPONS[cleanCode]
    };
    localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(couponData));
    return { success: true, message: `Coupon applied: ${couponData.desc}!`, coupon: couponData };
  } else {
    return { success: false, message: "Invalid coupon code. Try COOKEASY10" };
  }
}

// --- 3. TOAST NOTIFICATION UTILITY ---
function showToast(message) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

// --- 4. NAVIGATION & MOBILE DRAWER ---
function initNavigation() {
  const header = document.querySelector(".header-sticky");
  const hamburger = document.getElementById("hamburgerBtn");
  const drawer = document.getElementById("mobileDrawer");
  const overlay = document.getElementById("drawerOverlay");

  // Sticky header scroll shadow
  window.addEventListener("scroll", () => {
    if (header) {
      if (window.scrollY > 30) {
        header.classList.add("header-scrolled");
      } else {
        header.classList.remove("header-scrolled");
      }
    }
  });

  // Mobile drawer toggle
  if (hamburger && drawer && overlay) {
    function toggleDrawer() {
      hamburger.classList.toggle("open");
      drawer.classList.toggle("open");
      overlay.classList.toggle("active");
      document.body.style.overflow = drawer.classList.contains("open") ? "hidden" : "";
    }

    hamburger.addEventListener("click", toggleDrawer);
    overlay.addEventListener("click", toggleDrawer);

    // Close drawer when clicking a link
    drawer.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        if (drawer.classList.contains("open")) {
          toggleDrawer();
        }
      });
    });
  }

  updateCartBadges();
}

// --- 5. RENDER PRODUCT CARD HELPER ---
function createProductCardHTML(product) {
  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-image-wrap">
        <a href="product-details.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </a>
        <div class="product-badge-float">
          <span class="badge badge-${product.badgeType}">${product.badge}</span>
        </div>
      </div>
      <div class="product-content">
        <div class="product-meta-row">
          <span class="product-meta-item"><i class="far fa-clock"></i> ${product.cookingTime}</span>
          <span class="product-meta-item"><i class="fas fa-user-friends"></i> ${product.servings}</span>
          <span class="product-meta-item"><i class="fas fa-weight-hanging"></i> ${product.netWeight}</span>
        </div>
        <h3 class="product-title">
          <a href="product-details.html?id=${product.id}">${product.name}</a>
        </h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <div class="product-price-box">
            <span class="product-price-label">Price</span>
            <span class="product-price">LKR ${product.price.toLocaleString()}</span>
          </div>
          <div class="product-actions-btn-group">
            <a href="product-details.html?id=${product.id}" class="btn btn-outline btn-sm">Details</a>
            <button class="btn btn-primary btn-sm" onclick="addToCart('${product.id}')">
              <i class="fas fa-cart-plus"></i> Add
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

// --- 6. HOMEPAGE LOGIC (index.html) ---
function initHomepage() {
  const featuredContainer = document.getElementById("featuredMealKitsGrid");
  if (featuredContainer) {
    // Top 6 featured products
    const featuredKits = PRODUCTS.slice(0, 6);
    featuredContainer.innerHTML = featuredKits.map(createProductCardHTML).join("");
  }

  // Initialize Dynamic Time-Based Greeting
  initDynamicGreeting();

  // Initialize Autoplaying Hero Intro Video (video3.mp4)
  initHeroIntroVideo();

  // Initialize Autoplaying Video Sequence (video1.mp4 -> video2.mp4)
  initVideoPlayer();
}

// --- 6.0 DYNAMIC TIME-BASED GREETING ---
function initDynamicGreeting() {
  const greetingEl = document.getElementById("dynamicGreeting") || document.getElementById("heroDynamicGreeting");
  if (!greetingEl) return;

  const currentHour = new Date().getHours();
  let timeText = "Good Morning";
  let emoji = "☀️";

  if (currentHour >= 5 && currentHour < 12) {
    timeText = "Good Morning";
    emoji = "☀️";
  } else if (currentHour >= 12 && currentHour < 17) {
    timeText = "Good Afternoon";
    emoji = "🌤️";
  } else {
    timeText = "Good Evening";
    emoji = "🌙";
  }

  // Target inner text spans to update content cleanly without breaking or re-triggering CSS animation
  const timeSpan = greetingEl.querySelector(".greeting-time") || document.getElementById("greetingTimeText");
  const welcomeSpan = greetingEl.querySelector(".greeting-welcome") || document.getElementById("greetingWelcomeText");

  if (timeSpan) {
    timeSpan.innerHTML = `${timeText} <span class="greeting-emoji">${emoji}</span>`;
  }
  if (welcomeSpan) {
    welcomeSpan.textContent = "Welcome to CookEasy Family!";
  }
}

// --- 6.1 HERO INTRO VIDEO CONTROLLER ---
function initHeroIntroVideo() {
  const heroVideo = document.getElementById("heroIntroVideo");
  if (!heroVideo) return;

  heroVideo.muted = true;
  heroVideo.autoplay = true;
  heroVideo.loop = true;
  heroVideo.playsInline = true;
  heroVideo.setAttribute("playsinline", "");
  heroVideo.setAttribute("muted", "");
  heroVideo.setAttribute("autoplay", "");

  const playPromise = heroVideo.play();
  if (playPromise !== undefined) {
    playPromise.catch(e => console.log("Hero intro video autoplay note:", e));
  }

  const muteBtn = document.getElementById("heroMuteToggle");
  const muteIcon = document.getElementById("heroMuteIcon");
  if (muteBtn && muteIcon) {
    muteBtn.addEventListener("click", () => {
      heroVideo.muted = !heroVideo.muted;
      if (heroVideo.muted) {
        muteIcon.className = "fas fa-volume-xmark";
      } else {
        muteIcon.className = "fas fa-volume-high";
      }
    });
  }
}

// --- 6.1 VIDEO PLAYLIST SEQUENCER ---
function initVideoPlayer() {
  const videoPlayer = document.getElementById("cookeasyVideoPlayer");
  if (!videoPlayer) return;

  const playlist = [
    { src: "videos/video1.mp4", fallback: "videos/video 01.mp4", title: "Part 1: Fresh Ingredients & Prep" },
    { src: "videos/video2.mp4", fallback: "videos/video 2.mp4", title: "Part 2: Cooking & Plating" }
  ];

  let currentVideoIndex = 0;

  // Set autoplaying, muted, and inline playback
  videoPlayer.muted = true;
  videoPlayer.autoplay = true;
  videoPlayer.playsInline = true;
  videoPlayer.setAttribute("playsinline", "");
  videoPlayer.setAttribute("muted", "");
  videoPlayer.setAttribute("autoplay", "");

  const statusBadge = document.getElementById("videoTitleText");
  const pill1 = document.getElementById("pillVideo1");
  const pill2 = document.getElementById("pillVideo2");
  const muteBtn = document.getElementById("videoMuteToggle");
  const muteIcon = document.getElementById("muteIcon");
  const playBtn = document.getElementById("videoPlayToggle");
  const playIcon = document.getElementById("playIcon");

  function updateVideoUI(index) {
    if (statusBadge) {
      statusBadge.textContent = "Now Playing: " + playlist[index].title;
    }
    if (pill1 && pill2) {
      if (index === 0) {
        pill1.classList.add("active");
        pill2.classList.remove("active");
      } else {
        pill1.classList.remove("active");
        pill2.classList.add("active");
      }
    }
  }

  function loadAndPlayVideo(index) {
    currentVideoIndex = index;
    videoPlayer.src = playlist[currentVideoIndex].src;
    videoPlayer.load();

    const playPromise = videoPlayer.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        if (playlist[currentVideoIndex].fallback) {
          videoPlayer.src = playlist[currentVideoIndex].fallback;
          videoPlayer.load();
          videoPlayer.play().catch(e => console.log("Autoplay note:", e));
        }
      });
    }
    updateVideoUI(currentVideoIndex);
  }

  // When videos/video1.mp4 ends, automatically switch and play videos/video2.mp4
  videoPlayer.addEventListener("ended", () => {
    currentVideoIndex = (currentVideoIndex + 1) % playlist.length;
    loadAndPlayVideo(currentVideoIndex);
  });

  // Manual Playlist Pill Switch
  window.switchVideo = function(index) {
    loadAndPlayVideo(index);
    if (playIcon) playIcon.className = "fas fa-pause";
  };

  // Mute / Unmute Button
  if (muteBtn && muteIcon) {
    muteBtn.addEventListener("click", () => {
      videoPlayer.muted = !videoPlayer.muted;
      if (videoPlayer.muted) {
        muteIcon.className = "fas fa-volume-xmark";
      } else {
        muteIcon.className = "fas fa-volume-high";
      }
    });
  }

  // Play / Pause Button
  if (playBtn && playIcon) {
    playBtn.addEventListener("click", () => {
      if (videoPlayer.paused) {
        videoPlayer.play();
        playIcon.className = "fas fa-pause";
      } else {
        videoPlayer.pause();
        playIcon.className = "fas fa-play";
      }
    });
  }

  videoPlayer.addEventListener("play", () => {
    if (playIcon) playIcon.className = "fas fa-pause";
  });

  videoPlayer.addEventListener("pause", () => {
    if (playIcon) playIcon.className = "fas fa-play";
  });

  // Start initial playback of videos/video1.mp4
  loadAndPlayVideo(0);
}

// --- 7. PRODUCTS CATALOG LOGIC (products.html) ---
function initProductsCatalog() {
  const catalogGrid = document.getElementById("productsCatalogGrid");
  const searchInput = document.getElementById("catalogSearch");
  const searchClear = document.getElementById("searchClearBtn");
  const filterPills = document.querySelectorAll(".filter-pill");
  const sortSelect = document.getElementById("catalogSort");
  const resultCount = document.getElementById("catalogCount");

  if (!catalogGrid) return;

  let activeFilter = "all";
  let searchQuery = "";
  let currentSort = "popular";

  function renderCatalog() {
    let filtered = PRODUCTS.filter(product => {
      // Category / Tag filter
      const matchesFilter = (activeFilter === "all") || 
        product.categories.includes(activeFilter) || 
        (activeFilter === product.category);

      // Search Query filter
      const matchesSearch = searchQuery === "" || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.mainIngredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesFilter && matchesSearch;
    });

    // Sorting
    if (currentSort === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === "time") {
      filtered.sort((a, b) => a.cookingTimeNum - b.cookingTimeNum);
    } else {
      // Default popularity / reviews
      filtered.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    if (resultCount) {
      resultCount.textContent = `${filtered.length} Meal Kit${filtered.length === 1 ? '' : 's'} Found`;
    }

    if (filtered.length === 0) {
      catalogGrid.innerHTML = `
        <div class="empty-results">
          <i class="fas fa-utensils"></i>
          <h3>No Meal Kits Found</h3>
          <p>We couldn't find any meal kits matching your search or filters.</p>
          <button class="btn btn-primary" style="margin-top: 1rem;" onclick="resetCatalogFilters()">Reset All Filters</button>
        </div>
      `;
    } else {
      catalogGrid.innerHTML = filtered.map(createProductCardHTML).join("");
    }
  }

  // Event Listeners
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      if (searchClear) {
        searchClear.classList.toggle("active", searchQuery.length > 0);
      }
      renderCatalog();
    });
  }

  if (searchClear) {
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      searchClear.classList.remove("active");
      renderCatalog();
    });
  }

  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      filterPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.getAttribute("data-filter");
      renderCatalog();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      currentSort = e.target.value;
      renderCatalog();
    });
  }

  window.resetCatalogFilters = function() {
    activeFilter = "all";
    searchQuery = "";
    currentSort = "popular";
    if (searchInput) searchInput.value = "";
    if (searchClear) searchClear.classList.remove("active");
    if (sortSelect) sortSelect.value = "popular";
    filterPills.forEach(p => {
      p.classList.toggle("active", p.getAttribute("data-filter") === "all");
    });
    renderCatalog();
  };

  // URL query parameter filter support (e.g. products.html?filter=seafood)
  const urlParams = new URLSearchParams(window.location.search);
  const paramFilter = urlParams.get("filter");
  const paramSearch = urlParams.get("search");

  if (paramFilter) {
    const targetPill = document.querySelector(`.filter-pill[data-filter="${paramFilter}"]`);
    if (targetPill) {
      filterPills.forEach(p => p.classList.remove("active"));
      targetPill.classList.add("active");
      activeFilter = paramFilter;
    }
  }

  if (paramSearch && searchInput) {
    searchInput.value = paramSearch;
    searchQuery = paramSearch;
  }

  renderCatalog();
}

// --- 8. PRODUCT DETAILS LOGIC (product-details.html) ---
function initProductDetails() {
  const detailsContainer = document.getElementById("productDetailView");
  if (!detailsContainer) return;

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id") || "fish-ambul-thiyal";
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

  // Update Page Title
  document.title = `${product.name} | CookEasy.lk`;

  // Render Breadcrumb & Product Details
  const breadcrumbName = document.getElementById("breadcrumbProductName");
  if (breadcrumbName) breadcrumbName.textContent = product.name;

  detailsContainer.innerHTML = `
    <div class="product-detail-grid">
      <!-- Media Gallery -->
      <div class="detail-gallery">
        <img src="${product.image}" alt="${product.name}" class="detail-main-img" id="detailMainImg" />
      </div>

      <!-- Info & Purchase Column -->
      <div class="detail-info">
        <div>
          <span class="badge badge-${product.badgeType}" style="margin-bottom: 0.5rem;">${product.badge}</span>
          <h1 class="detail-title">${product.name}</h1>
        </div>

        <div class="product-meta-row" style="font-size: 0.95rem;">
          <span>⭐ <strong>${product.rating}</strong> (${product.reviewsCount} customer reviews)</span>
          <span>•</span>
          <span style="color: var(--primary-fresh); font-weight: 600;"><i class="fas fa-truck-fast"></i> Next Day Delivery</span>
        </div>

        <div class="detail-price-tag">
          LKR ${product.price.toLocaleString()}
        </div>

        <p class="product-desc" style="font-size: 1rem; color: var(--text-main);">
          ${product.longDescription || product.description}
        </p>

        <!-- Specs Bar -->
        <div class="detail-specs-bar">
          <div class="detail-spec-item">
            <i class="far fa-clock"></i>
            <div class="label">Cook Time</div>
            <div class="val">${product.cookingTime}</div>
          </div>
          <div class="detail-spec-item">
            <i class="fas fa-user-friends"></i>
            <div class="label">Portion Size</div>
            <div class="val">${product.servings}</div>
          </div>
          <div class="detail-spec-item">
            <i class="fas fa-weight-hanging"></i>
            <div class="label">Net Weight</div>
            <div class="val">${product.netWeight}</div>
          </div>
        </div>

        <!-- Quantity & Buy Actions -->
        <div class="detail-qty-cta">
          <div class="qty-control">
            <button class="qty-btn" type="button" onclick="adjustDetailQty(-1)">-</button>
            <input type="number" id="detailQtyInput" class="qty-input" value="1" min="1" max="20" readonly />
            <button class="qty-btn" type="button" onclick="adjustDetailQty(1)">+</button>
          </div>
          <button class="btn btn-primary btn-lg" onclick="handleDetailAddToCart('${product.id}')">
            <i class="fas fa-cart-plus"></i> ADD TO CART
          </button>
          <button class="btn btn-secondary btn-lg" onclick="handleDetailBuyNow('${product.id}')">
            <i class="fas fa-bolt"></i> BUY NOW
          </button>
        </div>

        <!-- QR Recipe Code Card -->
        <div class="qr-preview-box" style="background: var(--bg-canvas); border-color: var(--border-light); margin-top: 1rem;">
          <img src="images/meal-kits/qr-code.svg" alt="Scan for Recipe Video" class="qr-mini-thumb" />
          <div class="qr-preview-text" style="color: var(--text-main);">
            <strong style="color: var(--primary-dark);">Recipe &amp; Cooking Video Included</strong>
            Scan the QR code on your meal-kit box for step-by-step video instructions.
          </div>
        </div>
      </div>
    </div>

    <!-- Tabbed Detailed Sections -->
    <div class="details-tabs-section">
      <div class="tabs-nav">
        <button class="tab-btn active" onclick="switchDetailTab(event, 'tab-ingredients')">
          <i class="fas fa-seedling"></i> Ingredients Included
        </button>
        <button class="tab-btn" onclick="switchDetailTab(event, 'tab-spices')">
          <i class="fas fa-mortar-pestle"></i> Measured Spice Packs
        </button>
        <button class="tab-btn" onclick="switchDetailTab(event, 'tab-home')">
          <i class="fas fa-house"></i> What You Need at Home
        </button>
        <button class="tab-btn" onclick="switchDetailTab(event, 'tab-instructions')">
          <i class="fas fa-book-open"></i> Cooking Instructions
        </button>
        <button class="tab-btn" onclick="switchDetailTab(event, 'tab-storage')">
          <i class="fas fa-snowflake"></i> Storage &amp; Safety
        </button>
      </div>

      <!-- Tab 1: Ingredients Included -->
      <div class="tab-panel active" id="tab-ingredients">
        <h3 style="margin-bottom: 1.25rem;">Fresh Ingredients in This Kit</h3>
        <div class="ingredient-list-grid">
          ${product.mainIngredients.map(ing => `
            <div class="ingredient-item">
              <i class="fas fa-check-circle"></i>
              <span>${ing}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Tab 2: Spice Packs -->
      <div class="tab-panel" id="tab-spices">
        <h3 style="margin-bottom: 1.25rem;">Measured Spices &amp; Pastes</h3>
        <div class="ingredient-list-grid">
          ${product.spicePacks.map(sp => `
            <div class="ingredient-item">
              <i class="fas fa-pepper-hot" style="color: var(--accent-orange);"></i>
              <span>${sp}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Tab 3: What you need at home -->
      <div class="tab-panel" id="tab-home">
        <h3 style="margin-bottom: 1.25rem;">Basic Kitchen Items You'll Need</h3>
        <div class="ingredient-list-grid">
          ${product.homeNeeds.map(hn => `
            <div class="ingredient-item">
              <i class="fas fa-utensils"></i>
              <span>${hn}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Tab 4: Cooking Instructions -->
      <div class="tab-panel" id="tab-instructions">
        <h3 style="margin-bottom: 1.5rem;">Step-by-Step Cooking Guide</h3>
        <div class="cooking-steps-list">
          ${product.instructions.map(inst => `
            <div class="cooking-step">
              <div class="cooking-step-num">${inst.step}</div>
              <div class="cooking-step-content">
                <h4>${inst.title}</h4>
                <p>${inst.desc}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Tab 5: Storage & Safety -->
      <div class="tab-panel" id="tab-storage">
        <h3 style="margin-bottom: 1rem;">Storage Instructions</h3>
        <p style="margin-bottom: 1.5rem;">${product.storage}</p>
        <h3 style="margin-bottom: 1rem;">Food Safety &amp; Quality Guarantee</h3>
        <p>${product.foodSafety}</p>
      </div>
    </div>

    <!-- Related Products -->
    <div style="margin-top: 4rem;">
      <h2 class="section-title" style="margin-bottom: 2rem;">You May Also Like</h2>
      <div class="products-grid">
        ${PRODUCTS.filter(p => p.id !== product.id).slice(0, 3).map(createProductCardHTML).join("")}
      </div>
    </div>
  `;

  window.adjustDetailQty = function(delta) {
    const input = document.getElementById("detailQtyInput");
    if (!input) return;
    let val = parseInt(input.value) + delta;
    if (val < 1) val = 1;
    if (val > 20) val = 20;
    input.value = val;
  };

  window.handleDetailAddToCart = function(pId) {
    const input = document.getElementById("detailQtyInput");
    const qty = input ? parseInt(input.value) : 1;
    addToCart(pId, qty);
  };

  window.handleDetailBuyNow = function(pId) {
    const input = document.getElementById("detailQtyInput");
    const qty = input ? parseInt(input.value) : 1;
    addToCart(pId, qty, false);
    window.location.href = "checkout.html";
  };

  window.switchDetailTab = function(evt, tabId) {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    evt.currentTarget.classList.add("active");
    const target = document.getElementById(tabId);
    if (target) target.classList.add("active");
  };
}

// --- 9. SHOPPING CART PAGE LOGIC (cart.html) ---
function initCartPage() {
  const cartContainer = document.getElementById("cartItemsContainer");
  const cartSummaryBox = document.getElementById("cartSummaryBox");
  if (!cartContainer) return;

  function renderCart() {
    const cart = getCart();
    const subtotal = getCartSubtotal();
    const coupon = getAppliedCoupon();

    if (cart.length === 0) {
      cartContainer.innerHTML = `
        <div class="empty-results" style="grid-column: 1 / -1; padding: 4rem 2rem;">
          <i class="fas fa-shopping-bag" style="font-size: 4rem; color: var(--text-light); margin-bottom: 1rem;"></i>
          <h2>Your Cart is Currently Empty</h2>
          <p style="margin-bottom: 1.5rem;">Explore our delicious Sri Lankan meal kits and start cooking today!</p>
          <a href="products.html" class="btn btn-primary btn-lg">BROWSE MEAL KITS</a>
        </div>
      `;
      if (cartSummaryBox) cartSummaryBox.style.display = "none";
      return;
    }

    if (cartSummaryBox) cartSummaryBox.style.display = "flex";

    // Delivery fee & threshold calculation
    let deliveryFee = STANDARD_DELIVERY_FEE;
    if (subtotal >= FREE_DELIVERY_THRESHOLD || (coupon && coupon.freeShipping)) {
      deliveryFee = 0;
    }

    // Coupon discount calculation
    let discountAmount = 0;
    if (coupon && coupon.discount) {
      discountAmount = Math.round(subtotal * coupon.discount);
    }

    const total = Math.max(0, subtotal - discountAmount + deliveryFee);

    // Free delivery progress calculation
    const progressPercent = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
    const amountNeeded = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

    cartContainer.innerHTML = `
      <!-- Free Shipping Progress Tracker -->
      <div class="free-shipping-bar">
        <div style="display: flex; justify-content: space-between; font-size: 0.88rem; font-weight: 600;">
          <span>
            ${deliveryFee === 0 ? '🎉 Congratulations! You have unlocked <strong>FREE Delivery</strong>' : `Add <strong>LKR ${amountNeeded.toLocaleString()}</strong> more for FREE Delivery!`}
          </span>
          <span>${progressPercent}%</span>
        </div>
        <div class="shipping-progress-track">
          <div class="shipping-progress-fill" style="width: ${progressPercent}%;"></div>
        </div>
      </div>

      <!-- Items Table -->
      <div class="cart-table-wrapper">
        <table class="cart-table">
          <thead>
            <tr>
              <th>Meal Kit</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${cart.map(item => `
              <tr>
                <td>
                  <div class="cart-item-flex">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-thumb" />
                    <div class="cart-item-info">
                      <h4><a href="product-details.html?id=${item.id}">${item.shortName || item.name}</a></h4>
                      <span>${item.servings}</span>
                    </div>
                  </div>
                </td>
                <td><strong>LKR ${item.price.toLocaleString()}</strong></td>
                <td>
                  <div class="qty-control">
                    <button class="qty-btn" type="button" onclick="updateCartQuantity('${item.id}', ${item.quantity - 1}); renderCart();">-</button>
                    <input type="number" class="qty-input" value="${item.quantity}" readonly />
                    <button class="qty-btn" type="button" onclick="updateCartQuantity('${item.id}', ${item.quantity + 1}); renderCart();">+</button>
                  </div>
                </td>
                <td><strong>LKR ${(item.price * item.quantity).toLocaleString()}</strong></td>
                <td>
                  <button class="cart-remove-btn" title="Remove Item" onclick="removeFromCart('${item.id}'); renderCart();">
                    <i class="fas fa-trash-alt"></i>
                  </button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem; flex-wrap: wrap; gap: 1rem;">
        <a href="products.html" class="btn btn-outline">
          <i class="fas fa-arrow-left"></i> Continue Shopping
        </a>
        <button class="btn btn-outline" style="color: #ef4444; border-color: #ef4444;" onclick="clearCart(); renderCart();">
          <i class="fas fa-trash"></i> Clear Cart
        </button>
      </div>
    `;

    // Render Order Summary Box
    if (cartSummaryBox) {
      cartSummaryBox.innerHTML = `
        <h3 style="padding-bottom: 0.75rem; border-bottom: 1px solid var(--border-light);">Order Summary</h3>
        <div class="summary-row">
          <span>Subtotal (${getCartTotalCount()} items)</span>
          <strong>LKR ${subtotal.toLocaleString()}</strong>
        </div>
        <div class="summary-row">
          <span>Delivery Charge (Colombo)</span>
          <span>${deliveryFee === 0 ? '<strong style="color: var(--primary-fresh);">FREE</strong>' : `LKR ${deliveryFee}`}</span>
        </div>
        ${discountAmount > 0 ? `
          <div class="summary-row" style="color: var(--accent-orange);">
            <span>Coupon Discount (${coupon.code})</span>
            <strong>- LKR ${discountAmount.toLocaleString()}</strong>
          </div>
        ` : ''}
        
        <!-- Coupon Form -->
        <div style="margin-top: 0.5rem;">
          <label style="font-size: 0.82rem; font-weight: 700; color: var(--primary-dark);">Have a Coupon Code?</label>
          <div class="coupon-box">
            <input type="text" id="cartCouponInput" class="coupon-input" placeholder="e.g. COOKEASY10" value="${coupon ? coupon.code : ''}" />
            <button class="btn btn-secondary btn-sm" onclick="handleApplyCartCoupon()">Apply</button>
          </div>
          <p class="coupon-msg" id="cartCouponMsg" style="color: var(--primary-fresh);">
            ${coupon ? `Applied: ${coupon.desc}` : 'Try <strong>COOKEASY10</strong> for 10% off'}
          </p>
        </div>

        <div class="summary-row total">
          <span>Total</span>
          <span style="color: var(--accent-orange);">LKR ${total.toLocaleString()}</span>
        </div>

        <a href="checkout.html" class="btn btn-primary btn-lg btn-full" style="margin-top: 0.5rem;">
          PROCEED TO CHECKOUT <i class="fas fa-arrow-right"></i>
        </a>
      `;
    }
  }

  window.handleApplyCartCoupon = function() {
    const input = document.getElementById("cartCouponInput");
    if (!input) return;
    const res = applyCouponCode(input.value);
    showToast(res.message);
    renderCart();
  };

  window.renderCart = renderCart;
  renderCart();
}

// --- 10. CHECKOUT PAGE LOGIC (checkout.html) ---
function initCheckoutPage() {
  const checkoutItemsList = document.getElementById("checkoutItemsList");
  const checkoutSubtotal = document.getElementById("checkoutSubtotal");
  const checkoutDelivery = document.getElementById("checkoutDelivery");
  const checkoutDiscountRow = document.getElementById("checkoutDiscountRow");
  const checkoutDiscountAmount = document.getElementById("checkoutDiscountAmount");
  const checkoutTotal = document.getElementById("checkoutTotal");
  const checkoutForm = document.getElementById("checkoutForm");

  if (!checkoutForm) return;

  const cart = getCart();
  if (cart.length === 0) {
    window.location.href = "cart.html";
    return;
  }

  const subtotal = getCartSubtotal();
  const coupon = getAppliedCoupon();

  let deliveryFee = STANDARD_DELIVERY_FEE;
  if (subtotal >= FREE_DELIVERY_THRESHOLD || (coupon && coupon.freeShipping)) {
    deliveryFee = 0;
  }

  let discountAmount = 0;
  if (coupon && coupon.discount) {
    discountAmount = Math.round(subtotal * coupon.discount);
  }

  const total = Math.max(0, subtotal - discountAmount + deliveryFee);

  // Render Items Summary
  if (checkoutItemsList) {
    checkoutItemsList.innerHTML = cart.map(item => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0; border-bottom: 1px dashed var(--border-light); font-size: 0.9rem;">
        <div>
          <strong>${item.quantity}x</strong> ${item.shortName || item.name}
        </div>
        <div>LKR ${(item.price * item.quantity).toLocaleString()}</div>
      </div>
    `).join("");
  }

  if (checkoutSubtotal) checkoutSubtotal.textContent = `LKR ${subtotal.toLocaleString()}`;
  if (checkoutDelivery) checkoutDelivery.textContent = deliveryFee === 0 ? "FREE" : `LKR ${deliveryFee}`;

  if (checkoutDiscountRow && checkoutDiscountAmount) {
    if (discountAmount > 0) {
      checkoutDiscountRow.style.display = "flex";
      checkoutDiscountAmount.textContent = `- LKR ${discountAmount.toLocaleString()} (${coupon.code})`;
    } else {
      checkoutDiscountRow.style.display = "none";
    }
  }

  if (checkoutTotal) checkoutTotal.textContent = `LKR ${total.toLocaleString()}`;

  // Payment option details switch
  document.querySelectorAll("input[name='paymentMethod']").forEach(radio => {
    radio.addEventListener("change", (e) => {
      document.querySelectorAll(".payment-method-card").forEach(c => c.classList.remove("selected"));
      e.target.closest(".payment-method-card").classList.add("selected");

      const bankDetails = document.getElementById("bankTransferDetails");
      if (bankDetails) {
        bankDetails.style.display = e.target.value === "bank" ? "block" : "none";
      }
    });
  });

  // Handle Form Submission
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const email = document.getElementById("custEmail").value.trim();
    const address = document.getElementById("custAddress").value.trim();
    const city = document.getElementById("custCity").value.trim();
    const notes = document.getElementById("custNotes") ? document.getElementById("custNotes").value.trim() : "";
    const paymentMethod = document.querySelector("input[name='paymentMethod']:checked").value;

    // Sri Lankan Phone validation (10 digits e.g. 0771234567 or 07XXXXXXXX)
    const phoneRegex = /^(?:0|94|\+94)?(?:7[0-9]{8})$/;
    if (!phoneRegex.test(phone.replace(/[\s-]/g, ''))) {
      alert("Please enter a valid 10-digit Sri Lankan phone number (e.g. 077 123 4567)");
      return;
    }

    // Generate Order Number
    const orderNumber = `#CE-${Math.floor(100000 + Math.random() * 900000)}`;

    // Prepare WhatsApp Confirmation Link
    const paymentMethodName = paymentMethod === "cod" ? "Cash on Delivery" : (paymentMethod === "bank" ? "Bank Transfer" : "Online Payment");
    const itemsSummary = cart.map(i => `${i.quantity}x ${i.shortName}`).join(", ");
    const waText = encodeURIComponent(`Hello CookEasy Lanka! 🍲\nI placed an order on CookEasy.lk:\nOrder ID: ${orderNumber}\nName: ${fullName}\nPhone: ${phone}\nAddress: ${address}, ${city}\nItems: ${itemsSummary}\nTotal: LKR ${total.toLocaleString()}\nPayment: ${paymentMethodName}`);
    const waUrl = `https://wa.me/94771234567?text=${waText}`;

    // Show Confirmation Modal
    const modal = document.getElementById("orderConfirmationModal");
    const modalOrderId = document.getElementById("modalOrderId");
    const modalWaBtn = document.getElementById("modalWhatsAppBtn");

    if (modalOrderId) modalOrderId.textContent = orderNumber;
    if (modalWaBtn) modalWaBtn.href = waUrl;

    if (modal) {
      modal.classList.add("active");
    }

    // Clear Cart
    clearCart();
  });
}

// --- 11. CONTACT FORM & FAQ (contact.html) ---
function initContactPage() {
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Thank you! Your message has been sent to CookEasy team.");
      contactForm.reset();
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    if (question) {
      question.addEventListener("click", () => {
        const isOpen = item.classList.contains("active");
        faqItems.forEach(i => i.classList.remove("active"));
        if (!isOpen) {
          item.classList.add("active");
        }
      });
    }
  });
}

// --- 12. INITIALIZATION ON DOM READY ---
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHomepage();
  initProductsCatalog();
  initProductDetails();
  initCartPage();
  initCheckoutPage();
  initContactPage();

  // Newsletter Submit Listener
  const newsletterForms = document.querySelectorAll(".newsletter-form");
  newsletterForms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector(".newsletter-input");
      if (input && input.value) {
        showToast("Thanks for subscribing to CookEasy recipes & deals! ✉️");
        input.value = "";
      }
    });
  });
});
