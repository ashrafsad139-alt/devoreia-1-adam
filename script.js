
const grid = document.getElementById("productsGrid");

const cards = [...document.querySelectorAll(".product-card")];

const categories = document.querySelectorAll(".category");

const searchInput = document.getElementById("searchInput");

const priceRange = document.getElementById("priceRange");

const priceValue = document.getElementById("priceValue");

const sortProducts = document.getElementById("sortProducts");

const productCount = document.getElementById("productCount");

let activeCategory = "all";
let searchTerm = "";
let maxPrice = 900;
let selectedProduct = null;

function filterProducts() {

  let filtered = cards.filter(card => {

    const name = card.dataset.name.toLowerCase();

    const category = card.dataset.category;

    const price = Number(card.dataset.price);

    return (
      (activeCategory === "all" || category === activeCategory) &&
      name.includes(searchTerm) &&
      price <= maxPrice &&
      (!selectedProduct || card === selectedProduct)
    );

  });

  if (sortProducts.value === "low") {

    filtered.sort((a, b) =>
      Number(a.dataset.price) - Number(b.dataset.price)
    );

  }

  if (sortProducts.value === "high") {

    filtered.sort((a, b) =>
      Number(b.dataset.price) - Number(a.dataset.price)
    );

  }

  cards.forEach(card => {
    card.style.display = "none";
  });

  filtered.forEach(card => {

    card.style.display = "";

    grid.appendChild(card);

  });

  productCount.textContent =
    `Showing ${filtered.length} products`;

}

// Categories

categories.forEach(button => {

  button.addEventListener("click", () => {

    categories.forEach(item =>
      item.classList.remove("active")
    );

    button.classList.add("active");

    activeCategory = button.dataset.category;

    selectedProduct = null;

    filterProducts();

  });

});

// Search

searchInput.addEventListener("input", () => {

  searchTerm = searchInput.value.toLowerCase();

  selectedProduct = null;

  filterProducts();

});

// Price filter

priceRange.addEventListener("input", () => {

  maxPrice = Number(priceRange.value);

  priceValue.textContent = `$${maxPrice}`;

  selectedProduct = null;

  filterProducts();

});

// Sorting

sortProducts.addEventListener("change", filterProducts);

// Select product

cards.forEach(card => {

  card.addEventListener("click", event => {

    if (event.target.closest("button")) return;

    selectedProduct =
      selectedProduct === card ? null : card;

    filterProducts();

  });

  // View button

  card.querySelector(".view-btn").addEventListener("click", event => {

    event.stopPropagation();

    selectedProduct = card;

    filterProducts();

  });

  // Add to cart

  card.querySelector(".cart-btn").addEventListener("click", event => {

    event.stopPropagation();

    alert(`${card.dataset.name} added to cart!`);

  });

});

// Explore Watches

document.querySelector(".explore-btn").addEventListener("click", () => {

  activeCategory = "Watches";

  selectedProduct = null;

  categories.forEach(button => {

    button.classList.toggle(
      "active",
      button.dataset.category === "Watches"
    );

  });

  filterProducts();

});

filterProducts();
