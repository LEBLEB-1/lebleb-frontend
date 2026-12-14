import {
  cart,
  matchingItemFinder,
  calculateTotals,
  saveToCart,
} from "./items.js";

function render() {
  const totalBeforeTax = Number(calculateTotals().totalPrice);

  const tax = Number(totalBeforeTax) / 10;
  const cHTML = document.querySelector(".js-checkout-review");
  if (cart.length <= 0) {
    cHTML.innerHTML = "Please Select Item";
    cHTML.classList.remove("checkout-review");
  } else {
    cHTML.innerHTML = `
    <div class="checkout-review-detail" id ="checkoutId">
          <div>Total Item</div>
          <div>${calculateTotals().totalQuantity}</div>
          <div>Total Befor Tax</div>
          <div>${totalBeforeTax} ETB</div>
          <div>Tax 10%</div>
          <div>${tax.toFixed(2)} ETB</div>
          <div>Total</div>
          <div>${(totalBeforeTax + tax).toFixed(2)} ETB</div>
        </div>
        <button class="pay-button">Pay</button>
  `;
  }

  let cartHtml = "";
  const checkoutGrid = document.querySelector(".js-checkout-grid");
  cart.forEach((item) => {
    const matchingItem = matchingItemFinder(item.id);
    cartHtml += `
    <div class="item-container">
          <div class="image-container">
            <img class="item-image" src="${matchingItem.image}" />
          </div>
          <div class="item-detail-container">
            <div class="item-name">${matchingItem.name}</div>
            <div class="item-price item-value">
              <div>Price</div>
              <div>
                ${matchingItem.price}ETB
              </div>
            </div>
            <div class="item-quantity item-value">
              <div>Quantity</div>
              <div>
                ${item.quantity}
              </div>
            </div>
            <div class="update-delete-container">
              <div class="update js-update">update</div>
              <div class="delete js-delete" data-id="${item.id}">delete</div>
            </div>
          </div>
        </div>
  `;
  });
  checkoutGrid.innerHTML = cartHtml;

  document.querySelectorAll(".js-delete").forEach((deleteBtn) => {
    deleteBtn.addEventListener("click", () => {
      const index = cart.findIndex(
        (element) => element.id === deleteBtn.dataset.id,
      );
      cart.splice(index, 1);
      saveToCart();
      render();
    });
  });
}
render();
