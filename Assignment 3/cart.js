// ===== cart.js =====
// Loaded on EVERY page. It holds the cart and the small functions that change it.

// The cart is an array. Each item in it looks like:
// { id: 1, name: "...", price: 78999, image: "...", quantity: 2 }
let cart = [];

// A normal JavaScript variable is wiped when the user goes to another page.
// So the cart is also saved in the browser (localStorage) as text (JSON).
// Here we load the saved cart, if there is one.
const savedCart = localStorage.getItem("cart");
if (savedCart !== null) {
  cart = JSON.parse(savedCart);
}

// Save the cart array in the browser as JSON text.
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Turn a number like 78999 into the text "Rs 78,999".
function formatPrice(price) {
  return "Rs " + price.toLocaleString("en-US");
}

// Make sure a quantity is a whole number between 1 and 10.
function cleanQuantity(value) {
  let quantity = Math.floor(Number(value));
  if (isNaN(quantity) || quantity < 1) {
    quantity = 1;
  }
  if (quantity > 10) {
    quantity = 10;
  }
  return quantity;
}

// Add up the quantities of all items (reduce turns the array into one number).
function getCartItemCount() {
  return cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
}

// Add up price x quantity of all items (reduce again).
function getCartTotal() {
  return cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

// Show the number of items in the header, next to the word Cart.
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  cartCount.textContent = getCartItemCount();
}

// Add a product to the cart. If it is already there, only increase its quantity.
function addToCart(product, quantity) {
  const existingItem = cart.find((item) => {
    return item.id === product.id;
  });

  if (existingItem) {
    existingItem.quantity = cleanQuantity(existingItem.quantity + cleanQuantity(quantity));
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: cleanQuantity(quantity)
    });
  }

  saveCart();
  updateCartCount();
}

// Remove one item: filter keeps every item EXCEPT the one with this id.
function removeFromCart(productId) {
  cart = cart.filter((item) => {
    return item.id !== productId;
  });

  saveCart();
  updateCartCount();
}

// Change the quantity of one item that is already in the cart.
function changeQuantity(productId, newQuantity) {
  const itemToChange = cart.find((item) => {
    return item.id === productId;
  });

  if (itemToChange) {
    itemToChange.quantity = cleanQuantity(newQuantity);
  }

  saveCart();
  updateCartCount();
}

// Empty the cart (used after an order is placed).
function clearCart() {
  cart = [];
  saveCart();
  updateCartCount();
}

// When a page loads, show the saved count in the header straight away.
updateCartCount();
