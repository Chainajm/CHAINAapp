const products = [
  { id: "avocado", name: "Ripe avocados", category: "Fresh produce", categoryKey: "Produce", unit: "Pack of 3", price: 18, emoji: "🥑", bg: "#e9f0df", badge: "FRESH PICK" },
  { id: "tomatoes", name: "Garden tomatoes", category: "Fresh produce", categoryKey: "Produce", unit: "1 kg basket", price: 22, emoji: "🍅", bg: "#f8e6db", badge: "" },
  { id: "plantain", name: "Sweet plantain", category: "Fresh produce", categoryKey: "Produce", unit: "Bunch", price: 16, emoji: "🍌", bg: "#f5efd8", badge: "LOCAL" },
  { id: "greens", name: "Garden greens", category: "Fresh produce", categoryKey: "Produce", unit: "Fresh bundle", price: 12, emoji: "🥬", bg: "#e2efde", badge: "" },
  { id: "rice", name: "Premium jasmine rice", category: "Pantry staples", categoryKey: "Pantry", unit: "2 kg bag", price: 48, emoji: "🍚", bg: "#f2eee4", badge: "POPULAR" },
  { id: "oil", name: "Pure cooking oil", category: "Pantry staples", categoryKey: "Pantry", unit: "1 litre bottle", price: 35, emoji: "🫒", bg: "#edf0d8", badge: "" },
  { id: "beans", name: "Hearty red beans", category: "Pantry staples", categoryKey: "Pantry", unit: "1 kg bag", price: 25, emoji: "🫘", bg: "#f1e4dc", badge: "" },
  { id: "honey", name: "Wildflower honey", category: "Pantry staples", categoryKey: "Pantry", unit: "350 g jar", price: 42, emoji: "🍯", bg: "#f5ead1", badge: "LOCAL" },
  { id: "soap", name: "Gentle hand soap", category: "Home essentials", categoryKey: "Home", unit: "500 ml bottle", price: 24, emoji: "🧴", bg: "#e4edf0", badge: "" },
  { id: "towel", name: "Soft cotton towels", category: "Home essentials", categoryKey: "Home", unit: "Set of 2", price: 55, emoji: "🧺", bg: "#e8e7f0", badge: "" },
  { id: "citrus", name: "Sweet oranges", category: "Fresh produce", categoryKey: "Produce", unit: "1 kg net", price: 20, emoji: "🍊", bg: "#faebd9", badge: "" },
  { id: "mango", name: "Golden mangoes", category: "Fresh produce", categoryKey: "Produce", unit: "Pack of 4", price: 28, emoji: "🥭", bg: "#f5ead3", badge: "IN SEASON" }
];

const categories = [
  { name: "Produce", emoji: "🥑", bg: "#e7efdc" },
  { name: "Pantry", emoji: "🌾", bg: "#f2eddf" },
  { name: "Home", emoji: "🧺", bg: "#e8e8f0" },
  { name: "All goods", emoji: "✳", bg: "#e2ede7" }
];
const tabs = ["home", "explore", "cart","payement"C&Bmeet" "profile"];
const const formatPrice = amount =>
  `TSh ${Math.round(amount).toLocaleString("en-TZ")}`;
const loadStored = (key, fallback) => {
  const value = localStorage.getItem(key);
  if (!value) return fallback;
  try {
    return JSON.parse(value);
  } catch (error) {
    console.error(`Unable to parse saved ${key} data`, error);
    return fallback;
  }
};
const storedCart = loadStored("chaina-cart", {});
let cart = storedCart && typeof storedCart === "object" && !Array.isArray(storedCart)
  ? Object.fromEntries(Object.entries(storedCart).filter(([id, quantity]) =>
    products.some(product => product.id === id) && Number.isInteger(quantity) && quantity > 0))
  : {};
const storedProfile = loadStored("chaina-profile", {});
let profile = {
  name: typeof storedProfile?.name === "string" ? storedProfile.name : "",
  phone: typeof storedProfile?.phone === "string" ? storedProfile.phone : "",
  email: typeof storedProfile?.email === "string" ? storedProfile.email : ""
};
let selectedCategory = "All";
let toastTimer;

const saveCart = () => localStorage.setItem("chaina-cart", JSON.stringify(cart));
const saveProfile = () => localStorage.setItem("chaina-profile", JSON.stringify(profile));
const getProduct = id => products.find(product => product.id === id);
const cartQuantity = () => Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2100);
}

function setTab(tab) {
  if (!tabs.includes(tab)) return;
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === `${tab}-view`));
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.tab === tab));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (tab === "cart") renderCart();
}

function renderCategories() {
  document.querySelector("#category-row").innerHTML = categories.map(category => `
    <button class="category-item" type="button" data-category="${category.name === "All goods" ? "All" : category.name}">
      <span class="category-art" style="--cat-bg:${category.bg}">${category.emoji}</span>
      <span>${category.name}</span>
    </button>`).join("");
  document.querySelector("#filter-chips").innerHTML = ["All", "Produce", "Pantry", "Home"].map(category => `
    <button type="button" class="chip${category === selectedCategory ? " active" : ""}" data-filter-category="${category}">${category}</button>`).join("");
}

function productCard(product) {
  return `<article class="product-card">
    <div class="product-art" style="--product-bg:${product.bg}">
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
      <span aria-hidden="true">${product.emoji}</span>
    </div>
    <div class="product-info">
      <p class="product-category">${product.category}</p>
      <h3 class="product-name">${product.name}</h3>
      <p class="product-unit">${product.unit}</p>
      <div class="product-footer"><strong class="product-price">${formatPrice(product.price)}</strong>
        <button type="button" class="add-button" data-add="${product.id}" aria-label="Add ${product.name} to basket">+</button>
      </div>
    </div>
  </article>`;
}

function renderHomeProducts() {
  document.querySelector("#home-products").innerHTML = products.slice(0, 4).map(productCard).join("");
}

function renderExplore() {
  const query = document.querySelector("#explore-search-input").value.trim().toLowerCase();
  const filtered = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.categoryKey === selectedCategory;
    const matchesQuery = !query || `${product.name} ${product.category} ${product.unit}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
  document.querySelector("#results-line").textContent = `${filtered.length} ${filtered.length === 1 ? "good find" : "good finds"}`;
  document.querySelector("#explore-products").innerHTML = filtered.length
    ? filtered.map(productCard).join("")
    : `<div class="empty-state empty-products"><span class="empty-art">🔎</span><h2>No matches just yet</h2><p>Try a different search or browse all of our good finds.</p></div>`;
}

function renderCart() {
  const entries = Object.entries(cart).filter(([id, quantity]) => getProduct(id) && Number.isInteger(quantity) && quantity > 0);
  cart = Object.fromEntries(entries);
  saveCart();
  const content = document.querySelector("#cart-content");
  if (entries.length === 0) {
    content.innerHTML = `<div class="empty-state"><span class="empty-art">🧺</span><h2>Your basket is taking a breather</h2><p>Find something lovely for your everyday and add it here.</p><button class="primary-button empty-action" type="button" data-tab-link="explore">Explore the market <span>→</span></button></div>`;
    renderCartCount();
    return;
  }
  const subtotal = entries.reduce((sum, [id, quantity]) => sum + getProduct(id).price * quantity, 0);
  content.innerHTML = `
    <div class="cart-list">${entries.map(([id, quantity]) => {
      const product = getProduct(id);
      return `<article class="cart-row">
        <div class="cart-art" style="--product-bg:${product.bg}" aria-hidden="true">${product.emoji}</div>
        <div class="cart-detail"><strong>${product.name}</strong><small>${product.unit}</small><div class="cart-line-price">${formatPrice(product.price * quantity)}</div></div>
        <div class="quantity-control" aria-label="${product.name} quantity">
          <button type="button" data-quantity="${id}" data-delta="-1" aria-label="Remove one ${product.name}">−</button>
          <span>${quantity}</span>
          <button type="button" data-quantity="${id}" data-delta="1" aria-label="Add one ${product.name}">+</button>
        </div>
      </article>`;
    }).join("")}</div>
    <div class="cart-summary">
      <div class="summary-line"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      <div class="summary-line"><span>Delivery</span><span>Not available yet</span></div>
      <div class="summary-line total"><span>Estimated total</span><strong>${formatPrice(subtotal)}</strong></div>
      <button type="button" class="primary-button" data-checkout>Continue <span>→</span></button>
      <p class="checkout-note">This prototype does not place real orders or process payments.</p>
    </div>`;
  renderCartCount();
}

function renderCartCount() {
  const count = cartQuantity();
  const badge = document.querySelector("#cart-count");
  badge.textContent = count > 99 ? "99+" : String(count);
  badge.classList.toggle("hidden", count === 0);
}

function renderProfile() {
  document.querySelector("#profile-name").value = profile.name || "";
  document.querySelector("#profile-phone").value = profile.phone || "";
  document.querySelector("#profile-email").value = profile.email || "";
  const displayName = profile.name?.trim() || "Guest shopper";
  document.querySelector("#profile-name-display").textContent = displayName;
  document.querySelector("#profile-avatar").textContent = displayName === "Guest shopper" ? "G" : displayName.charAt(0).toUpperCase();
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCartCount();
  showToast(`${getProduct(id).name} added to your basket`);
}

document.addEventListener("click", event => {
  const tabButton = event.target.closest("[data-tab], [data-tab-link]");
  if (tabButton) {
    setTab(tabButton.dataset.tab || tabButton.dataset.tabLink);
    return;
  }
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    selectedCategory = categoryButton.dataset.category;
    renderCategories();
    renderExplore();
    setTab("explore");
    return;
  }
  const filterButton = event.target.closest("[data-filter-category]");
  if (filterButton) {
    selectedCategory = filterButton.dataset.filterCategory;
    renderCategories();
    renderExplore();
    return;
  }
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    addToCart(addButton.dataset.add);
    return;
  }
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    const id = quantityButton.dataset.quantity;
    cart[id] = (cart[id] || 0) + Number(quantityButton.dataset.delta);
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderCart();
    return;
  }
  if (event.target.closest("[data-checkout]")) {
    showToast("Real checkout is not available in this prototype");
  }
});

document.querySelector("#search-input").addEventListener("input", event => {
  document.querySelector("#explore-search-input").value = event.target.value;
  selectedCategory = "All";
  renderCategories();
  renderExplore();
  setTab("explore");
});
document.querySelector("#explore-search-input").addEventListener("input", renderExplore);
document.querySelector("#profile-form").addEventListener("submit", event => {
  event.preventDefault();
  profile = {
    name: document.querySelector("#profile-name").value.trim(),
    phone: document.querySelector("#profile-phone").value.trim(),
    email: document.querySelector("#profile-email").value.trim()
  };
  saveProfile();
  renderProfile();
  showToast("Your details have been saved on this device");
});

renderCategories();
renderHomeProducts();
renderExplore();
renderCartCount();
renderProfile();
