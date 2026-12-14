export const items = [
  {
    id: "1",
    name: "Pure Teff White Enjera",
    price: 35,
    category: "food",
    image: "Image/enjera.webp",
    remaining: 57,
    remainintTime: "3d 4hr 3m",
    distance: 5,
  },
  {
    id: "2",
    name: "NIKE Jordan shoes",
    price: 3500,
    category: "cloth",
    image: "Image/shoes.avif",
    remaining: 15,
    remainintTime: "1d 23hr 5m",
    distance: 3,
  },
  {
    id: "3",
    name: "Doro wet",
    price: 2000,
    category: "food",
    image: "Image/doro-wat.jpg",
    remaining: 7,
    remainintTime: "3d 3hr 53m",
    distance: 7,
  },
  {
    id: "4",
    name: "Gurage kitfo",
    price: 1700,
    category: "food",
    image: "Image/kitfo.webp",
    remaining: 5,
    remainintTime: "5d 2hr 7m",
    distance: 6,
  },
  {
    id: "5",
    name: "Red Row Tomato",
    price: 250,
    category: "food",
    image: "Image/tomato.jpg",
    remaining: 17,
    remainintTime: "4d 13hr 9m",
    distance: 4,
  },
  {
    id: "6",
    name: "Habesha banana",
    price: 115,
    category: "food",
    image: "Image/banana.jpg",
    remaining: 50,
    remainintTime: "1d 3hr 6m",
    distance: 5,
  },
];

export let cart = JSON.parse(localStorage.getItem("cart")) || [];

export function calculateTotals() {
  let totalQuantity = 0;
  let totalPrice = 0;
  cart.forEach((element) => {
    totalQuantity += element.quantity;
    totalPrice += element.price;
  });
  return { totalPrice, totalQuantity };
}
export function matchingItemFinder(selectedId) {
  const matchingItem = items.find((it) => it.id === selectedId);
  return matchingItem;
}
export function saveToCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function remainingItem(productId) {
  const it = matchingItemFinder(productId);
  if (!it) return 0;
  let cItem = cart.find((crt) => crt.id === productId);
  if (!cItem) return it.remaining;
  return it.remaining - cItem.quantity;
}
