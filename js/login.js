const storeProducts = [
  { id: 1, name: "T-SHIRT WITH TAPE DETAILS", price: 5000 },
  { id: 2, name: "SKINNY FIT JEANS", price: 6500 },
  { id: 3, name: "CHECKERED SHIRT", price: 12000 },
  { id: 4, name: "SLEEVE STRIPED T-SHIRT", price: 8000 },
  { id: 5, name: "VERTICAL STRIPED SHIRT", price: 7000 },
  { id: 6, name: "COURAGE GRAPHIC T-SHIRT", price: 25000 },
  { id: 7, name: "LOOSE FIT BERMUDA SHORTS", price: 25000 },
  { id: 8, name: "FADED SKINNY JEANS  ", price: 25000 },
];

let cart = [];

document.addEventListener("DOMContentLoaded", () => {
  const productListDiv = document.getElementById("product-list");
  const cartItemsBody = document.getElementById("cart-items");
  const totalPriceSpan = document.getElementById("total-price");

  function displayStoreProducts() {
    productListDiv.innerHTML = "";
    storeProducts.forEach(product => {
      const card = document.createElement("div");
      card.classList.add("product-card");

      card.innerHTML = `
        <h4>${product.name}</h4>
        <div class="price">${product.price.toLocaleString("uz-UZ")} USD</div>
        <button class="btn add-to-cart-btn" data-id="${product.id}">
          Savatga qo‘shish
        </button>
      `;
      productListDiv.appendChild(card);
    });
  }

  function updateCartDisplay() {
    cartItemsBody.innerHTML = "";
    let grandTotal = 0;

    cart.forEach(cartItem => {
      const product = storeProducts.find(p => p.id === cartItem.id);
      if (!product) return;

      const itemTotal = product.price * cartItem.quantity;
      grandTotal += itemTotal;

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${product.name}</td>
        <td>${product.price.toLocaleString("uz-UZ")} USD</td>
        <td>
          <button class="btn qty-btn decrease-qty" data-id="${product.id}">-</button>
          ${cartItem.quantity}
          <button class="btn qty-btn increase-qty" data-id="${product.id}">+</button>
        </td>
        <td>${itemTotal.toLocaleString("uz-UZ")} USD</td>
        <td>
          <button class="btn remove-btn" data-id="${product.id}">O‘chirish</button>
        </td>
      `;
      cartItemsBody.appendChild(row);
    });

    totalPriceSpan.textContent = grandTotal.toLocaleString("uz-UZ");
  }

  productListDiv.addEventListener("click", e => {
    if (e.target.classList.contains("add-to-cart-btn")) {
      const id = parseInt(e.target.dataset.id);
      const existing = cart.find(item => item.id === id);

      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ id, quantity: 1 });
      }
      updateCartDisplay();
    }
  });

  cartItemsBody.addEventListener("click", e => {
    const id = parseInt(e.target.dataset.id);
    const item = cart.find(i => i.id === id);
    if (!item) return;

    if (e.target.classList.contains("increase-qty")) {
      item.quantity++;
    } else if (e.target.classList.contains("decrease-qty")) {
      if (item.quantity > 1) item.quantity--;
      else cart = cart.filter(i => i.id !== id);
    } else if (e.target.classList.contains("remove-btn")) {
      cart = cart.filter(i => i.id !== id);
    }
    updateCartDisplay();
  });

  displayStoreProducts();
  updateCartDisplay();
});
