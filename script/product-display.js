import {
  items,
  cart,
  matchingItemFinder,
  calculateTotals,
  saveToCart,
  remainingItem,
} from "./items.js";
const productContainer = document.querySelector(".js-product-grid");
const profielButton = document.querySelector(".profile-button");
profielButton.addEventListener("click", () => {
  const proOption = document.getElementById("profileOption");
  proOption.classList.toggle("profile-option-visible");
});
export function addToCart(selectedId) {
  if (remainingItem(selectedId) <= 0) {
    showMessage(selectedId, false);
    return 0;
  }
  showMessage(selectedId, true);
  const matchingItem = matchingItemFinder(selectedId);
  const exist = cart.find((itm) => itm.id === matchingItem.id);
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
function showMessage(selectedId, success) {
  let addedMessage = document.querySelector(`.js-added-message-${selectedId}`);

  if (success) {
    addedMessage.innerHTML = "Added";
  } else {
    addedMessage.classList.add("no-item");
    addedMessage.innerHTML = "No Item Available";
  }
  clearTimeout(addedMessage.timer);
  addedMessage.timer = setTimeout(() => {
    addedMessage.innerHTML = "";
  }, 1000);
}
function cardUpdate(selectedId) {
  document.querySelector(".js-cart-quantity").innerHTML =
    calculateTotals().totalQuantity || 0;

  document.querySelector(`.js-remaining-${selectedId}`).innerHTML =
    remainingItem(selectedId) || 0;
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
              <div class="value js-remaining-${item.id}">${remainingItem(item.id)}</div>
            </div>
          </div>
        </div>
        <div class="add-container">
        <div id="addedMessage" class="added-message js-added-message-${item.id}"> </div>
        <button class="add-button" data-id ="${item.id}">Add</button> 
        </div>
  </div>
  `;
  });
  productContainer.innerHTML = productHTML || "Please Select Item";

  document.querySelectorAll(".add-button").forEach((button) => {
    button.addEventListener("click", () => {
      const selectedId = button.dataset.id;
      addToCart(selectedId);
      cardUpdate(selectedId);
    });
  });
}
render();
