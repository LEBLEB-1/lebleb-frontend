import { items as cart } from "./items.js";
let cartHtml = "";
const grid = document.querySelector(".js-checkout-grid");
cart.forEach((item) => {
  cartHtml += `
    <div class="item-container">
          <div class="image-container">
            <img class="item-image" src="${item.image}" />
          </div>
          <div class="item-detail-container">
            <div class="item-name">${item.name}</div>
            <div class="item-quantity">Quantity 6</div>
            <div class="update-delete-container">
              <div class="update">update</div>
              <div class="delete">delete</div>
            </div>
          </div>
        </div>
  `;
});
grid.innerHTML = cartHtml;
