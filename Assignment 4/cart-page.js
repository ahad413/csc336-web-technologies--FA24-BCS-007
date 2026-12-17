// ===== cart-page.js (cart page) =====
// Draws the cart table and the total from the cart array.
// It is drawn again every time the cart changes.

const emptyCartMessage = document.getElementById("empty-cart-message");
const cartContent = document.getElementById("cart-content");
const cartTableBody = document.getElementById("cart-table-body");
const cartTotal = document.getElementById("cart-total");
const checkoutSection = document.getElementById("checkout-section");

// Draw everything on the page from the current cart array.
function renderCart() {
  // If the cart is empty, show the empty message and hide the table and the form.
  if (cart.length === 0) {
    emptyCartMessage.hidden = false;
    cartContent.hidden = true;
    checkoutSection.hidden = true;
    return;
  }

  // Otherwise show the table and the form, and hide the empty message.
  emptyCartMessage.hidden = true;
  cartContent.hidden = false;
  checkoutSection.hidden = false;

  // map turns each cart item into one table row (as HTML text).
  const rowsHtml = cart.map((item) => {
    return `
      <tr>
        <td>
          <img src="${item.image}" alt="${item.name}" class="cart-image" />
          ${item.name}
        </td>
        <td>${formatPrice(item.price)}</td>
        <td>
          <input type="number" class="form-control quantity-input" value="${item.quantity}" min="1" max="10" data-id="${item.id}" />
        </td>
        <td>${formatPrice(item.price * item.quantity)}</td>
        <td>
          <button class="btn btn-outline-danger btn-sm remove-button" data-id="${item.id}">Remove</button>
        </td>
      </tr>
    `;
  });

  cartTableBody.innerHTML = rowsHtml.join("");

  // Show the running total.
  cartTotal.textContent = formatPrice(getCartTotal());

  // The inputs and buttons were just created, so we add their events now.
  const quantityInputs = document.querySelectorAll(".quantity-input");
  quantityInputs.forEach((input) => {
    input.addEventListener("change", handleQuantityChange);
  });

  const removeButtons = document.querySelectorAll(".remove-button");
  removeButtons.forEach((button) => {
    button.addEventListener("click", handleRemoveClick);
  });
}

// Runs when the user changes a quantity box.
function handleQuantityChange(event) {
  const itemId = Number(event.target.dataset.id);
  changeQuantity(itemId, event.target.value);
  renderCart();
}

// Runs when the user clicks a Remove button.
function handleRemoveClick(event) {
  const itemId = Number(event.target.dataset.id);
  removeFromCart(itemId);
  renderCart();
}

// Draw the cart when the page loads.
renderCart();
