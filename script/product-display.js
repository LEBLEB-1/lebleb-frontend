import { items } from "./items.js";
let productContainer = document.querySelector(".product-grid");
let productHTML = "";
items.forEach((item) => {
  productHTML += `
  <div class="product-container">
    <div class="remaining-time-container">
          <div class="remaining-time-text">Remaining Time:</div>
          <div class="remaining-time">${item.remainintTime}</div>
        </div>
        <div class="product-middle">
          <div class="image-container">
            <img class="image" src="Image/enjera.webp" />
          </div>
          <div class="product-detail">
            <div class="product-description">${item.name}</div>

            <div class="detail">
              <div class="type">Price:</div>
              <div class="value">${item.price}ETB</div>
              <div class="type">Distance:</div>
              <div class="value">${item.distance}km</div>

              <div class="type">Remaining:</div>
              <div class="value">${item.remaining}</div>
            </div>
          </div>
        </div>
        <button class="add-button">Add</button>
  </div>
  `;
});
productContainer.innerHTML = productHTML;
