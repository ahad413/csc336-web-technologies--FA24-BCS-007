// Select the two buttons and the number display from the page.
var decreaseButton = document.getElementById("decrease-button");
var increaseButton = document.getElementById("increase-button");
var quantityNumber = document.getElementById("quantity-number");

// Store the current quantity, starting at 1.
var quantity = 1;

// Show the current quantity on the page.
function showQuantity() {
  quantityNumber.textContent = quantity;
}

// Add 1 to the quantity and update the display.
function increaseQuantity() {
  quantity = quantity + 1;
  showQuantity();
}

// Subtract 1 from the quantity only if it is above 1, then update the display.
function decreaseQuantity() {
  if (quantity > 1) {
    quantity = quantity - 1;
  }
  showQuantity();
}

// Run the matching function when each button is clicked.
increaseButton.addEventListener("click", increaseQuantity);
decreaseButton.addEventListener("click", decreaseQuantity);
