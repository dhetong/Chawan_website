const products = window.CH_PRODUCTS || [];
const grid = document.querySelector("#product-grid");
const filters = document.querySelectorAll(".filter");
const dialog = document.querySelector("#product-dialog");
const dialogBody = document.querySelector("#dialog-body");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

function productCard(product) {
  return `
    <article class="product-card" data-category="${product.category}">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}" style="object-position: ${product.imagePosition};" />
      </div>
      <div class="product-card-content">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>${product.capacity}</span>
          <span>${product.available ? "Available" : "Sold"}</span>
        </div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-footer">
          <span class="price">${product.price}</span>
          <button class="text-button" type="button" data-product="${product.id}">View details</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(category = "all") {
  const visibleProducts =
    category === "all" ? products : products.filter((product) => product.category === category);

  grid.innerHTML = visibleProducts.map(productCard).join("");
}

function openProduct(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  dialogBody.innerHTML = `
    <img src="${product.image}" alt="${product.name}" style="object-position: ${product.imagePosition};" />
    <div class="dialog-copy">
      <p class="eyebrow">${product.category}</p>
      <h2>${product.name}</h2>
      <p>${product.description}</p>
      <div class="detail-list">
        <div><strong>Price</strong><span>${product.price}</span></div>
        <div><strong>Capacity</strong><span>${product.capacity}</span></div>
        <div><strong>Clay</strong><span>${product.clay}</span></div>
        <div><strong>Filter</strong><span>${product.filter}</span></div>
      </div>
      <p><strong>Notes:</strong> ${product.notes.join(", ")}</p>
      <a class="button primary" href="#contact">Enquire about this piece</a>
    </div>
  `;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  }
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (button) openProduct(button.dataset.product);
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  dialog.close();
});

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", () => {
  nav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
});

renderProducts();
