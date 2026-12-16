// Builds the header, footer and each page. <body data-page="menu"> picks which function runs.
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const param = (k) => new URLSearchParams(location.search).get(k);
const byId = (list, id) => list.find((x) => x.id === id);
const dish = (id) => byId(DISHES, id);
const pic = (id) => `images/dishes/${id}.jpg`;
const place = (id) => `images/place/${id}.jpg`;
const postPic = (p) => (p.folder ? place : pic)(p.img);
const money = (n) => "₹" + n;
// text typed by the visitor must be escaped before it goes into innerHTML
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Saved in the browser. "spiceRoute." prefix: all my GitHub Pages sites share one storage.
const load = (k, d) => { try { return JSON.parse(localStorage.getItem("spiceRoute." + k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem("spiceRoute." + k, JSON.stringify(v));
const cart = load("cart", {});
let likes = load("likes", []);

const NAV = [["index","Home"],["menu","Menu"],["offers","Offers"],["chefs","Chefs"],["gallery","Gallery"],["blog","Blog"],["locations","Outlets"],["events","Events"],["book","Book"]];

function layout(page) {
  document.body.insertAdjacentHTML("afterbegin", `
  <header class="top">
    <a class="logo" href="index.html">Spice<b>Route</b></a>
    <nav id="links">${NAV.map(([h, t]) => `<a href="${h}.html"${h === page ? ' class="on"' : ""}>${t}</a>`).join("")}</nav>
    <div class="tools">
      <a href="wishlist.html" aria-label="Wishlist">${HEART}<sup id="likes"></sup></a>
      <a href="cart.html" aria-label="Cart">${BAG}<sup id="count"></sup></a>
      <button id="burger" aria-label="Open menu" aria-expanded="false">${BARS}</button>
    </div>
  </header>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer>
    <div><h3>Spice Route</h3><p>Bold food, bright flavours. A demo restaurant website.</p></div>
    <div><h4>Eat</h4><a href="menu.html">Full menu</a><a href="offers.html">Offers</a><a href="wishlist.html">Wishlist</a></div>
    <div><h4>Visit</h4><a href="locations.html">Outlets</a><a href="book.html">Book a table</a><a href="events.html">Events</a></div>
    <div><h4>More</h4><a href="about.html">Our story</a><a href="reviews.html">Reviews</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a></div>
    <small>Demo content. Photos: CC0 / public domain and Unsplash.</small>
  </footer>
  <div class="bottom"><a href="index.html">Home</a><a href="menu.html">Menu</a><a href="offers.html">Offers</a><a href="book.html">Book</a><a href="cart.html">Cart</a></div>
  <div id="toast" role="status"></div>`);
  $("#burger").onclick = () => {
    const open = $("#links").classList.toggle("open");
    $("#burger").setAttribute("aria-expanded", open);
  };
  badges();
}

function badges() {
  $("#count").textContent = Object.values(cart).reduce((a, b) => a + b, 0) || "";
  $("#likes").textContent = likes.length || "";
}

function toast(text) {
  const t = $("#toast");
  t.textContent = text; t.classList.add("show");
  clearTimeout(t.timer); t.timer = setTimeout(() => t.classList.remove("show"), 1800);
}

function add(id, by = 1) {
  cart[id] = (cart[id] || 0) + by;
  if (cart[id] < 1) delete cart[id];
  save("cart", cart); badges();
  if ($("#cart")) drawCart(); else if (by > 0) toast(`${dish(id).name} added to cart`);
}

function like(id, button) {
  likes = likes.includes(id) ? likes.filter((x) => x !== id) : [...likes, id];
  save("likes", likes); badges();
  button.classList.toggle("liked", likes.includes(id));
  if (document.body.dataset.page === "wishlist") PAGES.wishlist();
}

/* ---------- small building blocks ---------- */
const icon = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const HEART = icon("M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z");
const BAG = icon("M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2");
const BARS = icon("M4 7h16M4 12h16M4 17h16");
const liked = (id) => (likes.includes(id) ? " liked" : "");
const dot = (d) => `<i class="dot ${d.veg ? "veg" : "non"}" title="${d.veg ? "Veg" : "Non-veg"}"></i>`;
const heat = (d) => ["Mild", "Medium", "Spicy", "Extra spicy"][d.spice];
const stars = (n) => `Rated ${n} / 5`;

const card = (d) => `
  <article class="card">
    <a href="dish.html?id=${d.id}"><img src="${pic(d.id)}" alt="${d.name}" loading="lazy"></a>
    <button class="heart${liked(d.id)}" onclick="like('${d.id}', this)" aria-label="Save ${d.name}">${HEART}</button>
    <span class="rate">${d.rating} / 5</span>
    <div>
      <h3>${dot(d)} <a href="dish.html?id=${d.id}">${d.name}</a></h3>
      <p>${d.desc}</p>
      <p class="meta">${d.mins} min · ${heat(d)}</p>
      <div class="buy"><strong>${money(d.price)}</strong><button class="btn" onclick="add('${d.id}')">Add +</button></div>
    </div>
  </article>`;
const cards = (list) => `<div class="grid">${list.map(card).join("")}</div>`;
const banner = (title, sub, img) => `<section class="banner" style="background-image:url('${img}')"><div><h1>${title}</h1><p>${sub}</p></div></section>`;
const head = (title, href, label = "See all →") => `<div class="head"><h2>${title}</h2>${href ? `<a href="${href}">${label}</a>` : ""}</div>`;
const points = (list) => `<ul class="ticks">${list.map((p) => `<li>${p}</li>`).join("")}</ul>`;
const offerCard = (o) => `<a class="offer" href="offer.html?code=${o.code}" style="background-image:url('${pic(o.img)}')"><div><h3>${o.title}</h3><p>${o.text}</p><code>${o.code}</code></div></a>`;
const chefCard = (c) => `<a class="chef" href="chef.html?id=${c.id}"><span>${c.name.split(" ")[1][0]}</span><h3>${c.name}</h3><p>${c.role}</p></a>`;
const postCard = (p) => `<a class="card post" href="post.html?id=${p.id}"><img src="${postPic(p)}" alt="" loading="lazy"><div><span class="tag">${p.tag}</span><h3>${p.title}</h3><p>${p.text[0]}</p></div></a>`;
const review = ([name, where, n, text]) => `<blockquote><b>${stars(n)}</b><p>“${text}”</p><cite>${esc(name)} · ${esc(where)}</cite></blockquote>`;
const notFound = () => banner("Plate not found", "This page is empty.", place("kitchen")) + `<main><a class="btn" href="index.html">Back home</a></main>`;
const show = (html) => ($("#app").innerHTML = html);

/* ---------- pages ---------- */
const PAGES = {
  index() {
    show(`
    <section class="hero">
      <div>
        <span class="tag">Bengaluru's colourful kitchen (demo)</span>
        <h1>Taste the <em>spice</em>,<br>feel the <em>joy</em></h1>
        <p>${DISHES.length} dishes, cooked fresh, from dosa to sushi.</p>
        <a class="btn" href="menu.html">Order now</a> <a class="btn ghost" href="book.html">Book a table</a>
        <div class="stats"><span><b>${DISHES.length}+</b>dishes</span><span><b>3</b>outlets</span><span><b>4</b>chefs</span></div>
      </div>
      <a href="dish.html?id=biryani"><img class="spin" src="${pic("biryani")}" alt="Hyderabadi Biryani"></a>
    </section>
    <main>
      ${head("What are you craving?", "menu.html")}
      <div class="cats">${CATS.map(([n, img]) => `<a href="menu.html?cat=${encodeURIComponent(n)}"><img src="${pic(img)}" alt=""><span>${n}</span></a>`).join("")}</div>
      ${head("Bestsellers", "menu.html")}
      ${cards([...DISHES].sort((a, b) => b.rating - a.rating).slice(0, 8))}
      ${head("Hot offers", "offers.html")}
      <div class="grid">${OFFERS.map(offerCard).join("")}</div>
      ${head("Why Spice Route", "about.html", "Our story →")}
      <div class="why">${[["Fresh daily","Vegetables arrive every morning."],["Real flame","Tandoor, wok and wood oven."],["Quick delivery","Packed hot, sealed well."],["Veg friendly","Clear green and red dots."]].map(([t, p]) => `<div><h3>${t}</h3><p>${p}</p></div>`).join("")}</div>
      ${head("Meet the chefs", "chefs.html")}
      <div class="grid small">${CHEFS.map(chefCard).join("")}</div>
      ${head("Guests say", "reviews.html")}
      <div class="grid">${REVIEWS.slice(0, 3).map(review).join("")}</div>
      ${head("From our kitchen notes", "blog.html")}
      <div class="grid">${POSTS.slice(0, 3).map(postCard).join("")}</div>
    </main>`);
  },

  menu() {
    const start = param("cat") || "All";
    show(`${banner("Our menu", "Search, filter, sort. Tap any dish for details.", place("spices"))}
    <main>
      <input id="q" type="search" placeholder="Search dish or ingredient" aria-label="Search dishes">
      <div class="chips">${["All", ...CATS.map((c) => c[0])].map((c) => `<button data-c="${c}" class="${c === start ? "on" : ""}">${c}</button>`).join("")}</div>
      <div class="controls">
        <label><input type="checkbox" id="veg"> Veg only</label>
        <label>Sort <select id="sort"><option value="">Popular</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="mins">Fastest</option></select></label>
        <span id="total"></span>
      </div>
      <div id="list"></div>
    </main>`);
    let cat = start;
    const draw = () => {
      const q = $("#q").value.trim().toLowerCase(), s = $("#sort").value;
      const list = DISHES.filter((d) => (cat === "All" || d.cat === cat) && (!$("#veg").checked || d.veg) && (d.name + d.ing).toLowerCase().includes(q))
        .sort((a, b) => s === "low" ? a.price - b.price : s === "high" ? b.price - a.price : s === "mins" ? a.mins - b.mins : b.rating - a.rating);
      $("#total").textContent = `${list.length} dishes`;
      $("#list").innerHTML = list.length ? cards(list) : "<p>Nothing matches. Try another word.</p>";
    };
    $$(".chips button").forEach((b) => (b.onclick = () => {
      cat = b.dataset.c;
      $$(".chips button").forEach((x) => x.classList.toggle("on", x === b));
      draw();
    }));
    $("#q").oninput = $("#veg").onchange = $("#sort").onchange = draw;
    draw();
  },

  dish() {
    const d = dish(param("id"));
    if (!d) return show(notFound());
    document.title = d.name + " | Spice Route";
    show(`<main>
      <p class="crumbs"><a href="menu.html">Menu</a> / <a href="menu.html?cat=${encodeURIComponent(d.cat)}">${d.cat}</a> / ${d.name}</p>
      <div class="split">
        <img class="round" src="${pic(d.id)}" alt="${d.name}">
        <section>
          <h1>${dot(d)} ${d.name}</h1>
          <p class="meta">${d.rating} / 5 · ${d.mins} min · ${heat(d)}</p>
          <p>${d.desc}</p>
          <div class="facts"><span><b>${d.kcal}</b>kcal approx.</span><span><b>${d.mins}</b>minutes</span><span><b>${d.veg ? "Veg" : "Non-veg"}</b>type</span></div>
          <h3>Ingredients</h3>${points(d.ing.split(", "))}
          <p class="note"><b>Chef's note:</b> ${d.tip}</p>
          <div class="buy"><strong>${money(d.price)}</strong><button class="btn" onclick="add('${d.id}')">Add to cart</button><button class="heart inline${liked(d.id)}" onclick="like('${d.id}', this)" aria-label="Save">${HEART}</button></div>
        </section>
      </div>
      ${head("You may also like")}
      ${cards(DISHES.filter((x) => x.cat === d.cat && x.id !== d.id).slice(0, 4))}
    </main>`);
  },

  cart() { show(`${banner("Your cart", "Almost there.", place("kitchen"))}<main><div id="cart"></div></main>`); drawCart(); },

  checkout() {
    const t = totals();
    if (!t.items.length) return (location.href = "cart.html");
    show(`${banner("Checkout", "Demo only: no payment, nothing is sent.", place("restaurant"))}<main class="split">
      <form id="f">
        <h2>Delivery details</h2>
        <input name="name" placeholder="Full name" aria-label="Full name" required>
        <input type="tel" placeholder="Phone (10 digits)" aria-label="Phone" pattern="[0-9]{10}" required>
        <textarea rows="3" placeholder="Address" aria-label="Address" required></textarea>
        <textarea rows="2" placeholder="Notes: less spicy, no onion…" aria-label="Notes"></textarea>
        <label><input type="radio" name="pay" checked> Cash on delivery</label>
        <label><input type="radio" name="pay"> UPI on delivery</label>
        <button class="btn">Place demo order</button>
      </form>
      <aside class="box"><h2>Summary</h2>${t.items.map((i) => `<p class="row"><span>${i.d.name} × ${i.n}</span><span>${money(i.d.price * i.n)}</span></p>`).join("")}${bill(t)}</aside>
    </main>`);
    $("#f").onsubmit = (e) => {
      e.preventDefault();
      save("order", { no: "SR" + Date.now().toString().slice(-6), name: e.target.elements.name.value, pay: t.pay });
      save("cart", {}); save("code", "");
      location.href = "success.html";
    };
  },

  success() {
    const o = load("order", null);
    show(o ? `<main class="center"><h1>Thank you, ${esc(o.name)}!</h1>
      <p>Demo order <b>${o.no}</b> · ${money(o.pay)}</p>
      <ol class="steps"><li>Order received</li><li>Cooking</li><li>On the way</li><li>Enjoy</li></ol>
      <a class="btn" href="menu.html">Order more</a></main>` : notFound());
  },

  wishlist() {
    show(`${banner("Wishlist", "Dishes you saved.", place("spices"))}<main>${likes.length ? cards(likes.map(dish).filter(Boolean)) : `<p>No saved dishes yet. Tap the heart on the <a href="menu.html">menu</a>.</p>`}</main>`);
  },

  offers() { show(`${banner("Offers", "Tap a card to see how it works.", place("catering"))}<main><div class="grid">${OFFERS.map(offerCard).join("")}</div></main>`); },

  offer() {
    const o = OFFERS.find((x) => x.code === param("code"));
    if (!o) return show(notFound());
    show(`${banner(o.title, o.text, pic(o.img))}<main class="center">
      <p class="code">${o.code}</p>
      ${points([`${o.off}% off the item total`, `Minimum order ${money(o.min)}`, "One code per order", "Type it in the cart and press Apply"])}
      <button class="btn" id="use">Apply to my cart</button></main>`);
    $("#use").onclick = () => { save("code", o.code); location.href = "cart.html"; };
  },

  chefs() { show(`${banner("Our chefs", "Four people, a lot of flavour.", place("kitchen"))}<main><div class="grid small">${CHEFS.map(chefCard).join("")}</div></main>`); },

  chef() {
    const c = byId(CHEFS, param("id"));
    if (!c) return show(notFound());
    show(`${banner(c.name, c.role, place("cooking"))}<main><p class="note">${c.bio} ${c.years} years in kitchens.</p>${head("Signature dishes")}${cards(c.dishes.map(dish))}</main>`);
  },

  gallery() {
    const all = [...["hero", "inside", "restaurant", "kitchen", "cooking", "spices", "tomatoes", "catering"].map(place), ...DISHES.map((d) => pic(d.id))];
    show(`${banner("Gallery", "Tap any photo to open it.", place("inside"))}<main><div class="gallery">${all.map((src, i) => `<a href="photo.html?n=${i}"><img src="${src}" alt="Photo ${i + 1}" loading="lazy"></a>`).join("")}</div></main>`);

  },

  photo() {
    const all = [...["hero", "inside", "restaurant", "kitchen", "cooking", "spices", "tomatoes", "catering"].map(place), ...DISHES.map((d) => pic(d.id))];
    const n = Math.min(Math.max(parseInt(param("n")) || 0, 0), all.length - 1);
    const d = DISHES[n - 8];
    show(`<main class="center"><img class="round full" src="${all[n]}" alt="Photo ${n + 1}">
      <h2>${d ? d.name : "Inside Spice Route"}</h2>${d ? `<p><a class="btn" href="dish.html?id=${d.id}">View dish</a></p>` : ""}
      <p class="pager"><a href="photo.html?n=${(n + all.length - 1) % all.length}">← Previous</a><a href="gallery.html">All photos</a><a href="photo.html?n=${(n + 1) % all.length}">Next →</a></p></main>`);
  },

  blog() { show(`${banner("Kitchen notes", "Short reads from our cooks.", place("tomatoes"))}<main><div class="grid">${POSTS.map(postCard).join("")}</div></main>`); },

  post() {
    const p = byId(POSTS, param("id"));
    if (!p) return show(notFound());
    show(`${banner(p.title, p.tag, postPic(p))}<main class="read">${p.text.map((t) => `<p>${t}</p>`).join("")}${head("Read next", "blog.html")}<div class="grid">${POSTS.filter((x) => x !== p).slice(0, 2).map(postCard).join("")}</div></main>`);
  },

  locations() {
    show(`${banner("Our outlets", "Three spots in Bengaluru (demo).", place("restaurant"))}<main><div class="grid">${PLACES.map((l) => `<a class="card post" href="location.html?id=${l.id}"><img src="${place(l.img)}" alt=""><div><h3>${l.name}</h3><p>${l.hours} · ${l.seats} seats</p></div></a>`).join("")}</div></main>`);
  },

  location() {
    const l = byId(PLACES, param("id"));
    if (!l) return show(notFound());
    show(`${banner(l.name, l.hours, place(l.img))}<main class="split"><section class="box"><h2>Good to know</h2>${points([...l.notes, `${l.seats} seats`, "UPI and cards accepted"])}<a class="btn" href="book.html?at=${l.id}">Book here</a></section><img class="round" src="${place("catering")}" alt="Food spread"></main>`);
  },

  events() {
    show(`${banner("Events & catering", "Parties, offices, weddings.", place("catering"))}<main><div class="grid">${EVENTS.map((e) => `<div class="box plan"><h3>${e.title}</h3><p>${e.people} guests</p><strong>${money(e.price)}<small>/plate</small></strong>${points(e.points)}<a class="btn" href="contact.html?about=${encodeURIComponent(e.title)}">Enquire</a></div>`).join("")}</div></main>`);
  },

  about() {
    show(`${banner("Our story", "From one tandoor to three kitchens (demo story).", place("kitchen"))}<main>
      <div class="split"><img class="round" src="${place("cooking")}" alt="Cooking"><section><h2>What we stand for</h2>${points(["Cook fresh, every day", "Whole spices, ground in-house", "Clear veg and non-veg marking", "Fair portions at fair prices", "Less waste in the kitchen"])}</section></div>
      ${head("Our journey")}<ol class="timeline">${[["2019","A small counter with a six-item menu."],["2021","First dine-in outlet in Indiranagar."],["2023","Koramangala opens with a late-night menu."],["2025","Whitefield opens with an open kitchen."]].map(([y, t]) => `<li><b>${y}</b>${t}</li>`).join("")}</ol></main>`);
  },

  reviews() {
    const draw = () => {
      $("#all").innerHTML = [...load("reviews", []), ...REVIEWS].map(review).join("");
    };
    show(`${banner("Reviews", "Sample reviews, plus yours (saved only in this browser).", place("inside"))}<main>
      <div class="grid" id="all"></div>
      <form id="f" class="box narrow"><h2>Write a review</h2><input name="who" placeholder="Name" aria-label="Name" required><input name="where" placeholder="Outlet" aria-label="Outlet" required>
      <select name="n" aria-label="Stars"><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option></select>
      <textarea name="text" rows="3" placeholder="Your review" aria-label="Review" required></textarea><button class="btn">Post</button></form></main>`);
    $("#f").onsubmit = (e) => {
      e.preventDefault();
      const f = e.target.elements;
      save("reviews", [[f.who.value, f.where.value, +f.n.value, esc(f.text.value)], ...load("reviews", [])]);
      e.target.reset(); draw(); toast("Review added");
    };
    draw();
  },

  faq() { show(`${banner("FAQ", "Quick answers.", place("spices"))}<main class="read">${FAQS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</main>`); },

  book() {
    show(`${banner("Book a table", "Pick an outlet and time.", place("inside"))}<main class="split"><img class="round" src="${place("restaurant")}" alt="Dining area">
      <form class="box" id="f"><input placeholder="Your name" aria-label="Your name" required><input type="tel" placeholder="Phone" aria-label="Phone" required>
      <select id="at" aria-label="Outlet">${PLACES.map((l) => `<option value="${l.id}">${l.name}</option>`).join("")}</select>
      <input type="number" min="1" max="20" value="2" aria-label="Guests"><input type="datetime-local" aria-label="Date and time" required>
      <textarea rows="3" placeholder="Birthday? Window seat?" aria-label="Notes"></textarea><button class="btn">Request table</button></form></main>`);
    if (byId(PLACES, param("at"))) $("#at").value = param("at");
    $("#f").onsubmit = (e) => { e.preventDefault(); e.target.innerHTML = "<h2>Request noted</h2><p>This is a demo, so nothing was sent.</p>"; };
  },

  contact() {
    show(`${banner("Contact", "Say hello.", place("tomatoes"))}<main class="split"><section><h2>Reach us</h2>${points(["Phone: +91 00000 00000 (demo)", "Email: hello@example.com", "Open daily, 11 am – 11 pm"])}<p><a href="faq.html">Read the FAQ →</a></p></section>
      <form class="box" id="f"><input placeholder="Name" aria-label="Name" required><input type="email" placeholder="Email" aria-label="Email" required><textarea id="msg" rows="4" placeholder="Message" aria-label="Message" required></textarea><button class="btn">Send</button></form></main>`);
    if (param("about")) $("#msg").value = `I want to know about: ${param("about")}`;
    $("#f").onsubmit = (e) => { e.preventDefault(); e.target.innerHTML = "<h2>Thank you</h2><p>This is a demo, so nothing was sent.</p>"; };
  },

  404() { show(notFound()); },
};

/* ---------- cart ---------- */
function totals() {
  const items = Object.entries(cart).map(([id, n]) => ({ d: dish(id), n })).filter((i) => i.d);
  const sub = items.reduce((s, i) => s + i.d.price * i.n, 0);
  const offer = OFFERS.find((o) => o.code === load("code", "") && sub >= o.min);
  const off = offer ? Math.round((sub * offer.off) / 100) : 0;
  const delivery = !sub || sub >= 400 ? 0 : 40;
  return { items, sub, off, delivery, pay: sub - off + delivery, offer };
}

const bill = (t) => `<p class="row"><span>Item total</span><span>${money(t.sub)}</span></p>
  <p class="row good"><span>Discount${t.offer ? ` (${t.offer.code})` : ""}</span><span>−${money(t.off)}</span></p>
  <p class="row"><span>Delivery</span><span>${t.delivery ? money(t.delivery) : "Free"}</span></p>
  <p class="row total"><span>To pay</span><span>${money(t.pay)}</span></p>`;

function drawCart() {
  const t = totals(), code = load("code", "");
  if (!t.items.length) return ($("#cart").innerHTML = `<div class="center"><p>Your cart is empty.</p><a class="btn" href="menu.html">See the menu</a></div>`);
  $("#cart").innerHTML = `<div class="split">
    <ul class="lines">${t.items.map(({ d, n }) => `<li><a href="dish.html?id=${d.id}"><img src="${pic(d.id)}" alt=""></a><div><b>${d.name}</b><span>${money(d.price)}</span></div>
      <div class="qty"><button onclick="add('${d.id}', -1)" aria-label="Remove one ${d.name}">−</button>${n}<button onclick="add('${d.id}', 1)" aria-label="Add one ${d.name}">+</button></div></li>`).join("")}</ul>
    <aside class="box"><h2>Bill</h2>
      <form class="apply" id="apply"><input id="code" placeholder="Offer code" aria-label="Offer code" value="${esc(code)}"><button class="btn">Apply</button></form>
      <p class="meta">${t.offer ? "Code applied" : code ? "Code not valid for this total" : "Try SPICE20"}</p>
      ${bill(t)}<a class="btn wide" href="checkout.html">Checkout →</a></aside></div>`;
  $("#apply").onsubmit = (e) => { e.preventDefault(); save("code", $("#code").value.trim().toUpperCase()); drawCart(); };
}

const page = document.body.dataset.page;
layout(page);
PAGES[page]();
