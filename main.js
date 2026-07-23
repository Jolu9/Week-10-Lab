import { Product } from "./product.js";

// Tasks 01 & 02: Fetch & Display, Loading & Error States
const loadUsersBtn = document.querySelector("#load-users-btn");
const usersDiv = document.querySelector("#users");

loadUsersBtn.addEventListener("click", async () => {
  usersDiv.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();

    usersDiv.innerHTML = data
      .map(user => `
        <div class="card">
          <strong>${user.name}</strong><br>
          ${user.email}
        </div>
      `)
      .join("");

  } catch (err) {
    usersDiv.innerHTML = "<p class='error'>Could not load users. Please try again.</p>";
  }
});

// Task 03: Using the Product class
const products = [
  new Product("Notebook", 25),
  new Product("Pen", 5),
  new Product("USB Cable", 40),
];

const productsDiv = document.querySelector("#products");

function renderProducts() {
  productsDiv.innerHTML = products
    .map((p, index) => `
      <div class="card">
        ${p.name} — K${p.withTax().toFixed(2)} (incl. tax)
        <button class="add-to-cart-btn" data-index="${index}">Add to Cart</button>
      </div>
    `)
    .join("");
}

renderProducts();

// Task 05: Persistent cart (localStorage)
const cartListEl = document.querySelector("#cart-list");
const cartTotalEl = document.querySelector("#cart-total");
const clearCartBtn = document.querySelector("#clear-cart-btn");

function loadCart() {
  const saved = localStorage.getItem("cart");
  return saved ? JSON.parse(saved) : [];
}

let cart = loadCart();

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Task 06: cart rendering + live total
function renderCart() {
  cartListEl.innerHTML = cart
    .map(name => `<li>${name}</li>`)
    .join("");

  const total = cart.reduce((sum, name) => {
    const product = products.find(p => p.name === name);
    return sum + (product ? product.withTax() : 0);
  }, 0);

  cartTotalEl.textContent = total.toFixed(2);
}

// one listener on the parent handles clicks for every product card
productsDiv.addEventListener("click", (e) => {
  if (e.target.matches(".add-to-cart-btn")) {
    const index = e.target.dataset.index;
    const product = products[index];

    cart.push(product.name);
    saveCart();
    renderCart();
  }
});

clearCartBtn.addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});

renderCart();