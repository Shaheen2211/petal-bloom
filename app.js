"use strict";
// All product prices are in Rupees. Update the catalog below to match your actual prices.
const products = [
  {
    id: 1,
    name: "Classic Red Roses",
    category: "roses",
    price: 1500,
    originalPrice: 2000,
    image: "asset/images/Red_Rose.jpg",
    fallback:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=700&auto=format&fit=crop",
    badge: "sale",
    rating: 5,
    reviews: 128,
    description:
      "A timeless arrangement of 12 premium red roses, hand-tied with fresh greenery and wrapped beautifully.",
  },
  {
    id: 2,
    name: "Spring Garden Bouquet",
    category: "bouquets",
    price: 2000,
    image: "asset/images/Spring_Garden.jpg",
    fallback:
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=700&auto=format&fit=crop",
    badge: "popular",
    rating: 4.5,
    reviews: 96,
    description: "A vibrant seasonal mix, full of color and joy.",
  },
  {
    id: 3,
    name: "White Lily Elegance",
    category: "wedding",
    price: 1000,
    image: "asset/images/White_Lilly.jpg",
    fallback:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700&auto=format&fit=crop",
    badge: "new",
    rating: 5,
    reviews: 54,
    description:
      "Graceful white lilies with soft greenery for elegant celebrations.",
  },
  {
    id: 4,
    name: "Sunflower Sunshine",
    category: "seasonal",
    price: 799,
    image: "asset/images/sunflowerjpg.jpg",
    fallback:
      "https://images.unsplash.com/photo-1597848212624-e6e4c1c9b0a5?w=700&auto=format&fit=crop",
    rating: 4.5,
    reviews: 73,
    description:
      "Cheerful golden sunflowers, beautifully gathered to brighten any room.",
  },
  {
    id: 5,
    name: "Orchid Paradise",
    category: "plants",
    price: 1500,
    originalPrice: 85,
    image: "asset/images/Orchid.jpg",
    fallback:
      "https://images.unsplash.com/photo-1566907225472-2c5c0c60a758?w=700&auto=format&fit=crop",
    badge: "sale",
    rating: 4,
    reviews: 42,
    description:
      "An elegant potted orchid with a decorative planter and care tips.",
  },
  {
    id: 6,
    name: "Pink Peony Dream",
    category: "bouquets",
    price: 1000,
    image: "asset/images/Pink_Peony.jpg",
    badge: "popular",
    rating: 5,
    reviews: 112,
    description: "Romantic pink blooms, delicate accents and eucalyptus.",
  },
  {
    id: 7,
    name: "Bridal Cascade",
    category: "wedding",
    price: 2000,
    image: "asset/images/Bridal.jpg",
    badge: "new",
    rating: 5,
    reviews: 38,
    description: "A graceful cascading bouquet designed for your special day.",
  },
  {
    id: 8,
    name: "Tropical Mix",
    category: "bouquets",
    price: 2000,
    image:"asset/images/Tropical_Mix.jpg",
    rating: 4,
    reviews: 67,
    description: "Bold tropical flowers and lush greens, full of personality.",
  },
  {
    id: 9,
    name: "Lavender Serenity",
    category: "seasonal",
    price: 1500,
    image: "asset/images/Lavender.jpg",
    rating: 4.5,
    reviews: 89,
    description: "Fragrant lavender bundles for a calm, comforting touch.",
  },
  {
    id: 10,
    name: "Rose Gold Romance",
    category: "roses",
    price: 899,
    originalPrice: 95,
    image:  "asset/images/Rose_Goldjpg.jpg",
    badge: "sale",
    rating: 5,
    reviews: 156,
    description: "Luxury blush-toned roses, artfully arranged for romance.",
  },
  {
    id: 11,
    name: "Succulent Garden",
    category: "plants",
    price: 599,
    image:"asset/images/Succelent.jpg",
    badge: "new",
    rating: 4,
    reviews: 35,
    description: "A charming assortment of easy-care succulents.",
  },
  {
    id: 12,
    name: "Autumn Harvest",
    category: "seasonal",
    price: 2000,
    image: "asset/images/Autum.jpg",
    badge: "popular",
    rating: 4.5,
    reviews: 61,
    description: "A warm, cozy arrangement inspired by autumn colors.",
  },
];
const $ = (id) => document.getElementById(id);

const money = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};
const safe = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
function stored(key) {
  try {
    const x = JSON.parse(localStorage.getItem(key));
    return Array.isArray(x) ? x : [];
  } catch {
    return [];
  }
}
let cart = stored("petalCart")
  .filter(
    (x) =>
      products.some((p) => p.id === x.id) &&
      Number.isInteger(x.qty) &&
      x.qty > 0,
  )
  .map((x) => ({ ...x, qty: Math.min(x.qty, 99) }));
let wishlist = stored("petalWishlist").filter((id) =>
  products.some((p) => p.id === id),
);
let filter = "all",
  sort = "default",
  wishlistOnly = false,
  activeProduct = null,
  reviewIndex = 0,
  previousFocus = null;
const persist = () => {
  localStorage.setItem("petalCart", JSON.stringify(cart));
  localStorage.setItem("petalWishlist", JSON.stringify(wishlist));
};
function toast(message) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  $("toastContainer").append(el);
  setTimeout(() => el.remove(), 3100);
}
function imageHTML(p) {
  return `<img src="${safe(p.image)}" data-fallback="${safe(p.fallback || "")}" alt="${safe(p.name)}" loading="lazy">`;
}
function bindFallbacks(root = document) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        if (img.dataset.fallback && img.src !== img.dataset.fallback) {
          img.src = img.dataset.fallback;
          img.dataset.fallback = "";
        } else {
          img.alt += " (image unavailable)";
          img.style.background = "#e8e5db";
        }
      },
      { once: false },
    );
  });
}
function renderProducts() {
  let list = products.filter(
    (p) =>
      (filter === "all" || p.category === filter) &&
      (!wishlistOnly || wishlist.includes(p.id)),
  );
  const term = $("searchInput").value.trim().toLowerCase();
  if (term)
    list = list.filter((p) =>
      [p.name, p.category, p.description].some((v) =>
        v.toLowerCase().includes(term),
      ),
    );
  if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  $("resultLine").textContent =
    `${list.length} lovely ${list.length === 1 ? "find" : "finds"}${wishlistOnly ? " in your wishlist" : ""}`;
  $("productsGrid").innerHTML = list.length
    ? list
        .map(
          (p) =>
            `<article class="product-card"><div class="product-media" data-open="${p.id}" tabindex="0" role="button" aria-label="View ${safe(p.name)}">${imageHTML(p)}${p.badge ? `<span class="badge ${p.badge}">${p.badge}</span>` : ""}<button class="heart" data-wish="${p.id}" aria-label="${wishlist.includes(p.id) ? "Remove from" : "Add to"} wishlist" aria-pressed="${wishlist.includes(p.id)}">${wishlist.includes(p.id) ? "♥" : "♡"}</button><button class="quick-view" data-open="${p.id}">Quick view ↗</button></div><div class="product-details"><span class="category">${p.category}</span><h3>${safe(p.name)}</h3><div class="rating">★★★★★ <small>(${p.reviews})</small></div><div class="product-bottom"><div class="price">${money(p.price)} ${p.originalPrice ? `<del>${money(p.originalPrice)}</del>` : ""}</div><button class="add-btn" data-add="${p.id}">Add to bag +</button></div></div></article>`,
        )
        .join("")
    : '<div class="empty-results"><h3>No blooms found 🌿</h3><p>Try another category or search.</p><button class="button dark" id="resetFilters">Show all flowers</button></div>';
  bindFallbacks($("productsGrid"));
}
function updateCounts() {
  const count = cart.reduce((a, x) => a + x.qty, 0);
  $("cartCount").textContent = count;
  $("drawerCount").textContent = `(${count})`;
  $("wishCount").textContent = wishlist.length;
}
function addToCart(id, qty = 1, note = "") {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  qty = Math.max(1, Math.min(99, Math.trunc(Number(qty) || 1)));
  const existing = cart.find((x) => x.id === id && x.note === note);
  if (existing) existing.qty = Math.min(99, existing.qty + qty);
  else cart.push({ id, qty, note });
  persist();
  renderCart();
  toast(`${p.name} added to your bag ♡`);
}
function totals() {
  const subtotal = cart.reduce(
    (a, x) => a + (products.find((p) => p.id === x.id)?.price || 0) * x.qty,
    0,
  );
  const delivery = subtotal >= 50 || !cart.length ? 0 : 5.99;
  return { subtotal, delivery, total: subtotal + delivery };
}
function renderCart() {
  updateCounts();
  $("cartItems").innerHTML = cart.length
    ? cart
        .map((x, i) => {
          const p = products.find((p) => p.id === x.id);
          return `<div class="cart-item">${imageHTML(p)}<div><h4>${safe(p.name)}</h4><p>${money(p.price)}</p>${x.note ? `<small>Note: ${safe(x.note)}</small>` : ""}<div class="qty-row"><button data-qty="${i}" data-change="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-qty="${i}" data-change="1" aria-label="Increase quantity">+</button></div></div><button class="remove-btn" data-remove="${i}" aria-label="Remove ${safe(p.name)}">✕</button></div>`;
        })
        .join("")
    : '<div class="drawer-empty"><span>✿</span><h3>Your bag is waiting to bloom.</h3><p>Find something lovely in our collection.</p><a href="#shop" id="browseFromCart" class="button dark">Browse flowers ↗</a></div>';
  bindFallbacks($("cartItems"));
  $("cartFooter").hidden = !cart.length;
  const t = totals();
  $("cartSubtotal").textContent = money(t.subtotal);
  $("cartDelivery").textContent = t.delivery ? money(t.delivery) : "FREE";
  $("cartTotal").textContent = money(t.total);
}
function lock() {
  document.body.style.overflow = "hidden";
}
function unlock() {
  if (
    !$("cartSidebar").classList.contains("open") &&
    $("modalOverlay").hidden &&
    $("checkoutOverlay").hidden
  )
    document.body.style.overflow = "";
}
function openCart() {
  previousFocus = document.activeElement;
  $("cartOverlay").hidden = false;
  $("cartSidebar").classList.add("open");
  $("cartSidebar").setAttribute("aria-hidden", "false");
  lock();
  $("cartClose").focus();
}
function closeCart() {
  $("cartSidebar").classList.remove("open");
  $("cartSidebar").setAttribute("aria-hidden", "true");
  $("cartOverlay").hidden = true;
  unlock();
  previousFocus?.focus?.();
}
function openModal(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  activeProduct = p;
  previousFocus = document.activeElement;
  $("modalImage").src = p.image;
  $("modalImage").dataset.fallback = p.fallback || "";
  $("modalImage").alt = p.name;
  $("modalCategory").textContent = p.category;
  $("modalName").textContent = p.name;
  $("modalRating").textContent =
    `★ ${p.rating.toFixed(1)} · ${p.reviews} reviews`;
  $("modalDescription").textContent = p.description;
  $("modalPrice").textContent = money(p.price);
  $("modalQty").value = 1;
  $("modalMessage").value = "";
  $("modalOverlay").hidden = false;
  lock();
  $("modalClose").focus();
}
function closeModal() {
  $("modalOverlay").hidden = true;
  $("checkoutOverlay").hidden = true;
  unlock();
  previousFocus?.focus?.();
}
function toggleWish(id) {
  wishlist = wishlist.includes(id)
    ? wishlist.filter((x) => x !== id)
    : [...wishlist, id];
  persist();
  updateCounts();
  renderProducts();
  toast(
    wishlist.includes(id)
      ? "Saved to your wishlist ♡"
      : "Removed from wishlist",
  );
}
$("productsGrid").addEventListener("click", (e) => {
  const w = e.target.closest("[data-wish]"),
    a = e.target.closest("[data-add]"),
    o = e.target.closest("[data-open]");
  if (w) toggleWish(+w.dataset.wish);
  else if (a) addToCart(+a.dataset.add);
  else if (o) openModal(+o.dataset.open);
  else if (e.target.id === "resetFilters") {
    filter = "all";
    wishlistOnly = false;
    $("searchInput").value = "";
    document
      .querySelectorAll(".filter")
      .forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
    renderProducts();
  }
});
$("productsGrid").addEventListener("keydown", (e) => {
  if (
    (e.key === "Enter" || e.key === " ") &&
    e.target.matches(".product-media")
  ) {
    e.preventDefault();
    openModal(+e.target.dataset.open);
  }
});
$("filters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-filter]");
  if (!b) return;
  filter = b.dataset.filter;
  document
    .querySelectorAll(".filter")
    .forEach((x) => x.classList.toggle("active", x === b));
  renderProducts();
});
$("sortSelect").addEventListener("change", (e) => {
  sort = e.target.value;
  renderProducts();
});
$("searchInput").addEventListener("input", () => {
  renderProducts();
  if ($("searchInput").value) location.hash = "shop";
});
$("searchToggle").addEventListener("click", () => {
  $("searchPanel").hidden = !$("searchPanel").hidden;
  if (!$("searchPanel").hidden) $("searchInput").focus();
});
$("searchClear").addEventListener("click", () => {
  $("searchInput").value = "";
  renderProducts();
});
$("wishlistToggle").addEventListener("click", () => {
  wishlistOnly = !wishlistOnly;
  $("wishlistToggle").setAttribute("aria-pressed", String(wishlistOnly));
  renderProducts();
  location.hash = "shop";
  toast(wishlistOnly ? "Showing your saved flowers" : "Showing all flowers");
});
$("cartBtn").addEventListener("click", openCart);
$("cartClose").addEventListener("click", closeCart);
$("cartOverlay").addEventListener("click", closeCart);
$("cartItems").addEventListener("click", (e) => {
  if (e.target.closest("#browseFromCart")) closeCart();
  const r = e.target.closest("[data-remove]"),
    q = e.target.closest("[data-qty]");
  if (r) cart.splice(+r.dataset.remove, 1);
  else if (q) {
    const item = cart[+q.dataset.qty];
    item.qty += +q.dataset.change;
    if (item.qty <= 0) cart.splice(+q.dataset.qty, 1);
    else item.qty = Math.min(99, item.qty);
  } else return;
  persist();
  renderCart();
});
$("clearCartBtn").addEventListener("click", () => {
  if (confirm("Clear your shopping bag?")) {
    cart = [];
    persist();
    renderCart();
    toast("Your bag is now empty");
  }
});
$("modalClose").addEventListener("click", closeModal);
$("checkoutClose").addEventListener("click", closeModal);
["modalOverlay", "checkoutOverlay"].forEach((id) =>
  $(id).addEventListener("click", (e) => {
    if (e.target === $(id)) closeModal();
  }),
);
function clampQty() {
  const el = $("modalQty");
  el.value = Math.max(1, Math.min(99, Math.trunc(Number(el.value) || 1)));
}
$("modalQtyMinus").addEventListener("click", () => {
  $("modalQty").value = Number($("modalQty").value) - 1;
  clampQty();
});
$("modalQtyPlus").addEventListener("click", () => {
  $("modalQty").value = Number($("modalQty").value) + 1;
  clampQty();
});
$("modalQty").addEventListener("change", clampQty);
$("modalAddCart").addEventListener("click", () => {
  clampQty();
  addToCart(
    activeProduct.id,
    +$("modalQty").value,
    $("modalMessage").value.trim(),
  );
  closeModal();
});
$("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return;
  closeCart();
  const date = new Date();
  date.setDate(date.getDate() + 1);
  const min = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  $("deliveryDate").min = min;
  $("deliveryDate").value = min;
  const t = totals();
  $("checkoutSummary").innerHTML =
    cart
      .map((x) => {
        const p = products.find((p) => p.id === x.id);
        return `<div><span>${safe(p.name)} × ${x.qty}</span><span>${money(p.price * x.qty)}</span></div>`;
      })
      .join("") +
    `<div><span>Delivery</span><span>${t.delivery ? money(t.delivery) : "FREE"}</span></div><div class="summary-total"><span>Total</span><span>${money(t.total)}</span></div>`;
  $("checkoutOverlay").hidden = false;
  lock();
  $("checkoutClose").focus();
});
$("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  cart = [];
  persist();
  renderCart();
  closeModal();
  e.target.reset();
  toast("Demo order recorded locally. No actual order was placed.");
});
const reviews = [
  [
    "The roses were absolutely stunning! My wife loved them. Will definitely order again.",
    "John D.",
    "Customer review",
  ],
  [
    "Beautiful wedding flowers! The arrangements exceeded all my expectations.",
    "Sarah M.",
    "Customer review",
  ],
  [
    "Fast delivery, fresh flowers, and great customer service. Highly recommend!",
    "Emily W.",
    "Customer review",
  ],
];
function showReview() {
  $("reviewQuote").textContent = "“" + reviews[reviewIndex][0] + "”";
  $("reviewAuthor").textContent = reviews[reviewIndex][1];
  $("reviewPosition").textContent = reviews[reviewIndex][2];
}
$("prevReview").addEventListener("click", () => {
  reviewIndex = (reviewIndex + reviews.length - 1) % reviews.length;
  showReview();
});
$("nextReview").addEventListener("click", () => {
  reviewIndex = (reviewIndex + 1) % reviews.length;
  showReview();
});
$("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  $("newsletterMsg").textContent =
    "Thanks for your interest! Newsletter signup is a demo until connected to a mailing service.";
  e.target.reset();
  toast("Newsletter demo submitted");
});
$("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  $("contactFeedback").textContent =
    "Message drafted! Connect an email service or backend to actually send it.";
  e.target.reset();
  toast("Contact form demo submitted");
});
$("menuToggle").addEventListener("click", () => {
  const open = $("navLinks").classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded", String(open));
});
$("navLinks").addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    $("navLinks").classList.remove("open");
    $("menuToggle").setAttribute("aria-expanded", "false");
  }
});
$("backToTop").addEventListener("click", () =>
  scrollTo({ top: 0, behavior: "smooth" }),
);
addEventListener(
  "scroll",
  () => {
    $("backToTop").classList.toggle("visible", scrollY > 550);
  },
  { passive: true },
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if ($("cartSidebar").classList.contains("open")) closeCart();
    else closeModal();
    $("navLinks").classList.remove("open");
  }
});
$("year").textContent = new Date().getFullYear();
bindFallbacks();
renderProducts();
renderCart();
showReview();
