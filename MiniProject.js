// ===== 1. DATA =====
const products = [
  {
    id: 1,
    name: "Tai nghe Bluetooth TWS",
    price: 320000,
    img: "https://picsum.photos/seed/mp19-tws/1200/800",
    desc: "Chống ồn nhẹ, pin 20h, kết nối ổn định.",
  },
  {
    id: 2,
    name: "Bàn phím cơ 87 phím",
    price: 790000,
    img: "https://images.unsplash.com/photo-1527814050087-3793815479db",
    desc: "Switch blue, led trắng, gõ sướng tay.",
  },
  {
    id: 3,
    name: "Chuột không dây công thái học",
    price: 450000,
    img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
    desc: "Thiết kế ergonomic, sạc USB-C.",
  },
  {
    id: 4,
    name: "USB 64GB",
    price: 120000,
    img: "https://picsum.photos/seed/mp19-usb/1200/800",
    desc: "Nhỏ gọn, tốc độ đọc/ghi ổn định.",
  },
  {
    id: 5,
    name: "Đế tản nhiệt laptop",
    price: 210000,
    img: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2",
    desc: "2 quạt gió, đỡ mỏi cổ tay.",
  },
  {
    id: 6,
    name: "Cáp sạc Type-C 1m",
    price: 80000,
    img: "https://picsum.photos/seed/mp19-cable/1200/800",
    desc: "Bọc dù, hỗ trợ sạc nhanh.",
  },
];
const productsGrid = document.getElementById("products-grid");
const productsEmpty = document.getElementById("products-empty");
const productCountBadge = document.getElementById("product-count-badge");
const cartTbody = document.getElementById("cart-tbody");
const cartEmpty = document.getElementById("cart-empty");
const cartLinesBadge = document.getElementById("cart-lines-badge");
const cartQtyBadge = document.getElementById("cart-qty-badge");
const statLines = document.getElementById("stat-lines");
const statQty = document.getElementById("stat-qty");
const statTotal = document.getElementById("stat-total");
const clearCartBtn = document.getElementById("clear-cart-btn");
const loadCart = () => {
  try {
    const data = JSON.parse(localStorage.getItem("cart"));
    return Array.isArray(data) ? data : [];
  } catch {
    localStorage.removeItem("cart");
    return [];
  }
}
const saveCart = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
}
let cart = loadCart();
const formatVND = (n) => {
  return n.toLocaleString("vi-VN") + " VNĐ";
}
const renderProducts = () => {
  if (products.length === 0) {
    productsEmpty.classList.remove("hidden");
    productsGrid.innerHTML = "";
    return;
  }
  productsEmpty.classList.add("hidden");
  productCountBadge.textContent = `${products.length} sản phẩm`;
  productsGrid.innerHTML = products.map(p => `
    <article class="card">
      <div class="card-img">
        <img src="${p.img}" alt="${p.name}" />
      </div>
      <div class="card-body">
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-footer">
          <div class="price">${formatVND(p.price)}</div>
          <button class="btn btn-primary" data-id="${p.id}">
            Thêm vào giỏ
          </button>
        </div>
      </div>
    </article>
  `).join("");
}
const addToCart = (id) => {
  const item = cart.find(i => i.id === id);

  if (item) {
    item.quantity++;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  renderCart();
}
const renderCart = () => {
  if (cart.length === 0) {
    cartEmpty.classList.remove("hidden");
    cartTbody.innerHTML = "";
  } else {
    cartEmpty.classList.add("hidden");
    cartTbody.innerHTML = cart.map(item => `
      <tr>
        <td>${item.name}</td>
        <td class="right">${formatVND(item.price)}</td>
        <td class="center">
          <button onclick="changeQty(${item.id}, -1)">-</button>
          ${item.quantity}
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </td>
        <td class="right">${formatVND(item.price * item.quantity)}</td>
        <td class="center">
          <button onclick="removeItem(${item.id})">Xóa</button>
        </td>
      </tr>
    `).join("");
  }
  updateStats();
}
const changeQty = (id, delta) => {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  saveCart();
  renderCart();
}
const removeItem = (id) => {
  const item = cart.find(i => i.id === id);
  if (confirm(`Xóa "${item.name}" khỏi giỏ?`)) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
  }
}
clearCartBtn.onclick =  () => {
  if (confirm("Bạn có chắc muốn XÓA TOÀN BỘ giỏ hàng?")) {
    cart = [];
    saveCart();
    renderCart();
  }
};
const updateStats = () => {
  let lines = cart.length;
  let qty = 0;
  let total = 0;
  cart.forEach(item => {
    qty += item.quantity;
    total += item.price * item.quantity;
  });
  statLines.textContent = lines;
  statQty.textContent = qty;
  statTotal.textContent = formatVND(total);
  cartLinesBadge.textContent = `${lines} dòng`;
  cartQtyBadge.textContent = `${qty} món`;
}
productsGrid.addEventListener("click",  (e) => {
  if (e.target.classList.contains("btn-primary")) {
    const id = +e.target.dataset.id;
    addToCart(id);
  }
});
renderProducts();
renderCart();