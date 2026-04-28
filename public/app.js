const money = new Intl.NumberFormat("ko-KR", {
  style: "currency",
  currency: "KRW",
  maximumFractionDigits: 0
});

const demoProducts = [
  {
    id: "tranex-holic-cream",
    name: "트라넥스 홀릭 크림",
    line: "Brightening Moisture",
    price: 27200,
    originalPrice: 68000,
    volume: "50g / 2개 구성",
    tag: "베스트",
    skinType: "기미, 잡티, 칙칙한 피부톤",
    ingredients: ["트라넥삼산", "나이아신아마이드", "히알루론산"],
    image: "/assets/product-detail.png",
    description: "가볍게 밀착되는 수분 크림 텍스처로 피부톤과 윤기를 함께 케어합니다."
  },
  {
    id: "aqua-seal-cream",
    name: "아쿠아 씰 수분크림",
    line: "Deep Hydration",
    price: 39000,
    originalPrice: 52000,
    volume: "60ml",
    tag: "신제품",
    skinType: "건성, 속건조",
    ingredients: ["5중 히알루론산", "세라마이드", "판테놀"],
    image: "/assets/texture.png",
    description: "피부 속 수분감을 오래 붙잡아주는 고보습 크림입니다."
  },
  {
    id: "cica-calm-cream",
    name: "시카 캄 리페어 크림",
    line: "Sensitive Care",
    price: 42000,
    originalPrice: 56000,
    volume: "50ml",
    tag: "민감피부",
    skinType: "민감성, 붉은기",
    ingredients: ["센텔라", "마데카소사이드", "베타글루칸"],
    image: "/assets/model-story.png",
    description: "예민해진 피부를 편안하게 감싸는 저자극 진정 케어입니다."
  },
  {
    id: "gold-lift-cream",
    name: "골드 리프트 리치 크림",
    line: "Premium Lift",
    price: 68000,
    originalPrice: 89000,
    volume: "50ml",
    tag: "프리미엄",
    skinType: "탄력, 잔주름",
    ingredients: ["펩타이드", "스쿠알란", "골드 콤플렉스"],
    image: "/assets/product-stage.png",
    description: "탄탄한 보습막과 은은한 광채를 남기는 고영양 크림입니다."
  },
  {
    id: "vitaglow-cream",
    name: "비타글로우 톤업 크림",
    line: "Daily Glow",
    price: 36000,
    originalPrice: 49000,
    volume: "50ml",
    tag: "데일리",
    skinType: "칙칙함, 생기 부족",
    ingredients: ["비타민 C 유도체", "글루타치온", "알란토인"],
    image: "/assets/texture.png",
    description: "화사한 첫인상과 촉촉한 데일리 마무리를 위한 톤 케어 크림입니다."
  },
  {
    id: "night-barrier-cream",
    name: "나이트 배리어 슬리핑 크림",
    line: "Night Repair",
    price: 48000,
    originalPrice: 64000,
    volume: "70ml",
    tag: "나이트",
    skinType: "장벽 약화, 건조함",
    ingredients: ["세라마이드 NP", "콜레스테롤", "시어버터"],
    image: "/assets/product-detail.png",
    description: "잠자는 동안 피부 장벽과 보습감을 차분히 채워주는 리치 크림입니다."
  }
];

const state = {
  products: loadProducts(),
  orders: loadOrders(),
  cart: new Map()
};

const els = {
  products: document.querySelector("[data-products]"),
  cart: document.querySelector("[data-cart]"),
  cartItems: document.querySelector("[data-cart-items]"),
  cartCount: document.querySelector("[data-cart-count]"),
  cartTotal: document.querySelector("[data-cart-total]"),
  checkoutForm: document.querySelector("[data-checkout-form]"),
  checkoutMessage: document.querySelector("[data-checkout-message]"),
  adminSelect: document.querySelector("[data-admin-product-select]"),
  productEditor: document.querySelector("[data-product-editor]"),
  adminMessage: document.querySelector("[data-admin-message]"),
  orders: document.querySelector("[data-orders]")
};

function loadProducts() {
  const saved = localStorage.getItem("estebu-products");
  return saved ? JSON.parse(saved) : demoProducts;
}

function saveProducts() {
  localStorage.setItem("estebu-products", JSON.stringify(state.products));
}

function loadOrders() {
  const saved = localStorage.getItem("estebu-orders");
  return saved ? JSON.parse(saved) : [];
}

function saveOrders() {
  localStorage.setItem("estebu-orders", JSON.stringify(state.orders));
}

function formatPrice(value) {
  return money.format(value);
}

function getCartItems() {
  return [...state.cart.entries()]
    .map(([id, quantity]) => {
      const product = state.products.find((entry) => entry.id === id);
      if (!product) return null;
      return { ...product, quantity, subtotal: product.price * quantity };
    })
    .filter(Boolean);
}

function renderProducts() {
  els.products.innerHTML = state.products
    .map(
      (product) => `
        <article class="product-card">
          <img src="${product.image}" alt="${product.name}" />
          <div class="product-body">
            <div class="product-top">
              <div>
                <div class="product-line">${product.line}</div>
                <h3>${product.name}</h3>
              </div>
              <span class="product-tag">${product.tag}</span>
            </div>
            <p>${product.description}</p>
            <div class="ingredient-row">
              ${product.ingredients.map((item) => `<span>${item}</span>`).join("")}
            </div>
            <div class="price-row">
              <strong>${formatPrice(product.price)}</strong>
              <del>${formatPrice(product.originalPrice)}</del>
            </div>
            <button class="add-button" type="button" data-add="${product.id}">장바구니 담기</button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderCart() {
  const items = getCartItems();
  const total = items.reduce((sum, item) => sum + item.subtotal, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  els.cartCount.textContent = count;
  els.cartTotal.textContent = formatPrice(total);
  els.cartItems.innerHTML =
    items.length === 0
      ? `<p class="form-note">아직 담긴 상품이 없습니다.</p>`
      : items
          .map(
            (item) => `
              <div class="cart-item">
                <div>
                  <h3>${item.name}</h3>
                  <p>${formatPrice(item.price)} · ${item.volume}</p>
                </div>
                <div class="quantity-control">
                  <button type="button" data-dec="${item.id}">-</button>
                  <strong>${item.quantity}</strong>
                  <button type="button" data-inc="${item.id}">+</button>
                </div>
              </div>
            `
          )
          .join("");
}

function renderAdminOptions() {
  els.adminSelect.innerHTML = state.products.map((product) => `<option value="${product.id}">${product.name}</option>`).join("");
  fillEditor(state.products[0]?.id);
}

function fillEditor(id) {
  const product = state.products.find((entry) => entry.id === id);
  if (!product) return;
  els.productEditor.elements.name.value = product.name;
  els.productEditor.elements.price.value = product.price;
  els.productEditor.elements.description.value = product.description;
}

function renderOrders() {
  els.orders.innerHTML =
    state.orders.length === 0
      ? `<p class="form-note">아직 접수된 주문이 없습니다. 보고용 데모에서는 주문이 이 브라우저에만 저장됩니다.</p>`
      : state.orders
          .map(
            (order) => `
              <article class="order-card">
                <strong>${order.id} · ${order.status}</strong>
                <p>${order.customer.name} / ${order.customer.phone}</p>
                <p>${order.items.map((item) => `${item.name} ${item.quantity}개`).join(", ")}</p>
                <p>${formatPrice(order.total)} · ${new Date(order.createdAt).toLocaleString("ko-KR")}</p>
              </article>
            `
          )
          .join("");
}

function addToCart(id) {
  state.cart.set(id, (state.cart.get(id) || 0) + 1);
  renderCart();
  els.cart.classList.add("is-open");
  els.cart.setAttribute("aria-hidden", "false");
}

document.addEventListener("click", (event) => {
  const add = event.target.closest("[data-add]");
  const inc = event.target.closest("[data-inc]");
  const dec = event.target.closest("[data-dec]");

  if (event.target.closest("[data-open-cart]")) {
    els.cart.classList.add("is-open");
    els.cart.setAttribute("aria-hidden", "false");
  }

  if (event.target.closest("[data-close-cart]") || event.target === els.cart) {
    els.cart.classList.remove("is-open");
    els.cart.setAttribute("aria-hidden", "true");
  }

  if (add) addToCart(add.dataset.add);

  if (inc) {
    state.cart.set(inc.dataset.inc, (state.cart.get(inc.dataset.inc) || 0) + 1);
    renderCart();
  }

  if (dec) {
    const next = (state.cart.get(dec.dataset.dec) || 0) - 1;
    if (next <= 0) state.cart.delete(dec.dataset.dec);
    else state.cart.set(dec.dataset.dec, next);
    renderCart();
  }

  if (event.target.closest("[data-refresh-orders]")) {
    renderOrders();
  }
});

els.adminSelect.addEventListener("change", (event) => fillEditor(event.target.value));

els.productEditor.addEventListener("submit", (event) => {
  event.preventDefault();
  const productId = els.adminSelect.value;
  const index = state.products.findIndex((product) => product.id === productId);

  state.products[index] = {
    ...state.products[index],
    name: els.productEditor.elements.name.value,
    price: Number(els.productEditor.elements.price.value),
    description: els.productEditor.elements.description.value
  };

  saveProducts();
  renderProducts();
  renderAdminOptions();
  els.adminSelect.value = productId;
  fillEditor(productId);
  els.adminMessage.textContent = "상품 정보가 이 브라우저에 저장되었습니다.";
});

els.checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const items = getCartItems();
  if (items.length === 0) {
    els.checkoutMessage.textContent = "주문할 상품을 먼저 담아주세요.";
    return;
  }

  const form = new FormData(els.checkoutForm);
  const order = {
    id: `DEMO-${Date.now().toString(36).toUpperCase()}`,
    status: "보고용 주문",
    createdAt: new Date().toISOString(),
    customer: {
      name: form.get("name"),
      phone: form.get("phone"),
      address: form.get("address")
    },
    memo: form.get("memo"),
    items,
    total: items.reduce((sum, item) => sum + item.subtotal, 0)
  };

  state.orders.unshift(order);
  saveOrders();
  state.cart.clear();
  renderCart();
  renderOrders();
  els.checkoutForm.reset();
  els.checkoutMessage.textContent = `${order.id} 주문 데모가 저장되었습니다.`;
});

renderProducts();
renderCart();
renderAdminOptions();
renderOrders();
