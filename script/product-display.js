import {
  items,
  cart,
  matchingItemFinder,
  calculateTotals,
  saveToCart,
} from "./items.js";
let productContainer = document.querySelector(".js-product-grid");

function remainingItem(productId) {
  const it = matchingItemFinder(productId);
  if (!it) return 0;
  let cItem = cart.find((crt) => crt.id === productId);
  if (!cItem) return it.remaining;
  return it.remaining - cItem.quantity;
}

function addToCart(selectedId) {
  if (remainingItem(selectedId) <= 0) return;
  const matchingItem = matchingItemFinder(selectedId);
  let exist = cart.find((itm) => itm.id === matchingItem.id);
  if (exist) {
    exist.quantity++;
    saveToCart();
  } else {
    cart.push({
      id: matchingItem.id,
      quantity: 1,
      price: matchingItem.price,
    });
    saveToCart();
  }
}

function render() {
  const leblebLogo = document.querySelector(".js-lebleb-logo");
  leblebLogo.addEventListener("click", () => {
    cart.length = 0;
    saveToCart();
    render();
  });
  document.querySelector(".js-cart-quantity").innerHTML =
    calculateTotals().totalQuantity || 0;
  let productHTML = "";
  items.forEach((item) => {
    productHTML += `
  <div class="product-container" data-id = "${item.id}">
    <div class="remaining-time-container">
          <div class="remaining-time-text">Remaining Time:</div>
          <div class="remaining-time">${item.remainintTime}</div>
        </div>
        <div class="product-middle">
          <div class="image-container">
            <img class="image" src="${item.image}" />
          </div>
          <div class="product-detail">
            <div class="product-description">${item.name}</div>

            <div class="detail">
              <div class="type">Price:</div>
              <div class="value">${item.price}ETB</div>
              <div class="type">Distance:</div>
              <div class="value">${item.distance}km</div>

              <div class="type">Remaining:</div>
              <div class="value">${remainingItem(item.id)}</div>
            </div>
          </div>
        </div>
        <div class="add-container">
        <div class="added-message"></div>
        <button class="add-button" data-id =${item.id}>Add</button> 
        </div>
  </div>
  `;
  });
  productContainer.innerHTML = productHTML || "Please Select Item";

  document.querySelectorAll(".add-button").forEach((button) => {
    button.addEventListener("click", () => {
      const selectedId = button.dataset.id;
      addToCart(selectedId);
      render();
    });
  });
}
render();
