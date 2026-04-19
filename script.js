const phoneNumber = "6283817752816";

let cart = [];

const products = [
  { 
    name: "Abon Ayam", 
    price: 25000, 
    image: "https://picsum.photos/300" 
  },
  { 
    name: "Abon Sapi", 
    price: 45000, 
    image: "https://picsum.photos/301" 
  },
  { 
    name: "Abon Nila Merah", 
    price: 25000, 
    image: "https://picsum.photos/302" 
  }
];

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("search");
const cartItemsEl = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

function formatRupiah(num) {
  return "Rp " + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function addToCart(name, price) {
  const item = cart.find(p => p.name === name);

  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  renderCart();
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  renderCart();
}

function renderCart() {
  cartItemsEl.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <span>${item.name} (${item.qty})</span>
      <button onclick="removeFromCart('${item.name}')">x</button>
    `;

    cartItemsEl.appendChild(div);
  });

  totalPriceEl.innerText = "Total: " + formatRupiah(total);
}

function sendToWhatsApp() {
  if (cart.length === 0) {
    alert("Keranjang kosong!");
    return;
  }

  let message = "Halo, saya ingin pesan:\n";

  cart.forEach(item => {
    message += `- ${item.name} (${item.qty} pcs)\n`;
  });

  const link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(link, "_blank");
}

function renderProducts(list) {
  grid.innerHTML = "";

  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}" />
      <div class="card-body">
        <div class="card-title">${product.name}</div>
        <div class="price">${formatRupiah(product.price)}</div>
        <button class="btn" onclick="addToCart('${product.name}', ${product.price})">
          Masukkan ke Keranjang
        </button>
      </div>
    `;

    grid.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(keyword)
  );
  renderProducts(filtered);
});

renderProducts(products);
renderCart();
