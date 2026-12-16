// Menu data: add a dish here and it appears on the menu and home pages.
const DISHES = [
  { id: 1, name: "Hyderabadi Biryani", type: "Mains", price: 320, img: "biryani" },
  { id: 2, name: "Wood-fired Pizza", type: "Mains", price: 380, img: "pizza" },
  { id: 3, name: "Creamy Pasta", type: "Mains", price: 290, img: "pasta" },
  { id: 4, name: "Classic Burger", type: "Mains", price: 220, img: "burger" },
  { id: 5, name: "Garden Salad Bowl", type: "Starters", price: 180, img: "salad" },
  { id: 6, name: "Berry Dessert", type: "Desserts", price: 160, img: "dessert" },
  { id: 7, name: "Fresh Cooler", type: "Drinks", price: 120, img: "drink" },
];

// Cart is saved in the browser, so it stays when you change pages: { dishId: quantity }
const cart = JSON.parse(localStorage.getItem("cart") || "{}");

function change(id, by) {
  cart[id] = (cart[id] || 0) + by;
  if (cart[id] < 1) delete cart[id];
  localStorage.setItem("cart", JSON.stringify(cart));
  drawCart();
}

const card = (d) => `
  <article class="card">
    <img src="images/${d.img}.jpg" alt="${d.name}" loading="lazy">
    <div>
      <h3>${d.name}</h3>
      <p>${d.type} · ₹${d.price}</p>
      <button class="btn" onclick="change(${d.id}, 1)">Add to cart</button>
    </div>
  </article>`;

function showDishes(list) {
  document.querySelector("#dishes").innerHTML = list.map(card).join("");
}

function filter(type, button) {
  document.querySelectorAll(".filters button").forEach((b) => b.classList.toggle("on", b === button));
  showDishes(type === "All" ? DISHES : DISHES.filter((d) => d.type === type));
}

function drawCart() {
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  document.querySelector("#count").textContent = count;

  const box = document.querySelector("#cart");
  if (!box) return; // only the cart page has this
  let total = 0;
  const rows = DISHES.filter((d) => cart[d.id]).map((d) => {
    total += d.price * cart[d.id];
    return `<li><span>${d.name}</span>
      <span><button onclick="change(${d.id}, -1)" aria-label="Remove one">−</button> ${cart[d.id]}
      <button onclick="change(${d.id}, 1)" aria-label="Add one">+</button></span>
      <strong>₹${d.price * cart[d.id]}</strong></li>`;
  });
  box.innerHTML = rows.length
    ? `<ul>${rows.join("")}</ul><h2>Total: ₹${total}</h2>`
    : `<p>Your cart is empty. <a href="menu.html">See the menu</a></p>`;
}

function send(event) {
  event.preventDefault(); // demo site: nothing is really sent
  document.querySelector("#thanks").textContent = "Thanks! Your table request is noted (demo).";
  event.target.reset();
}

drawCart();
