// ===== checkout.js (checkout form on the cart page) =====
// Checks the form with regular expressions. If anything is wrong, it shows an
// error message and does not place the order.

const checkoutForm = document.getElementById("checkout-form");
const orderMessage = document.getElementById("order-message");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const addressError = document.getElementById("address-error");

// Regular expressions (patterns the text must match):
// Name: only letters and spaces, at least 3 characters.
const namePattern = /^[A-Za-z ]{3,}$/;
// Email: some text, then @, then some text, then a dot, then some text.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Phone: starts with 03 and has 11 digits in total, like 03001234567.
const phonePattern = /^03[0-9]{9}$/;

// Make the input red (Bootstrap class is-invalid) and show the error text under it.
function showError(input, errorElement, message) {
  input.classList.add("is-invalid");
  errorElement.textContent = message;
}

// Remove the red border and the error text.
function clearError(input, errorElement) {
  input.classList.remove("is-invalid");
  errorElement.textContent = "";
}

// Each function below returns true if the field is fine, false if it is not.

function validateName() {
  const nameValue = nameInput.value.trim();

  if (namePattern.test(nameValue)) {
    clearError(nameInput, nameError);
    return true;
  }

  showError(nameInput, nameError, "Enter your name using letters only (at least 3 letters).");
  return false;
}

function validateEmail() {
  const emailValue = emailInput.value.trim();

  if (emailPattern.test(emailValue)) {
    clearError(emailInput, emailError);
    return true;
  }

  showError(emailInput, emailError, "Enter a valid email, for example name@example.com");
  return false;
}

function validatePhone() {
  const phoneValue = phoneInput.value.trim();

  if (phonePattern.test(phoneValue)) {
    clearError(phoneInput, phoneError);
    return true;
  }

  showError(phoneInput, phoneError, "Enter an 11-digit phone number starting with 03, for example 03001234567");
  return false;
}

function validateAddress() {
  const addressValue = addressInput.value.trim();

  if (addressValue.length >= 10) {
    clearError(addressInput, addressError);
    return true;
  }

  showError(addressInput, addressError, "Enter your full address (at least 10 characters).");
  return false;
}

// Runs when the user clicks "Place Order".
function handleCheckoutSubmit(event) {
  // Stop the browser from submitting/reloading the page by itself.
  event.preventDefault();

  // Check all four fields. All four are called, so every error shows at once.
  const nameIsValid = validateName();
  const emailIsValid = validateEmail();
  const phoneIsValid = validatePhone();
  const addressIsValid = validateAddress();

  // If any field is wrong, stop here. The order is not placed.
  if (!nameIsValid || !emailIsValid || !phoneIsValid || !addressIsValid) {
    return;
  }

  // Everything is valid: show a thank-you message, then empty the cart.
  const customerName = nameInput.value.trim();
  const orderTotal = getCartTotal();

  orderMessage.textContent =
    "Thank you, " + customerName + "! Your order of " + formatPrice(orderTotal) + " has been placed.";
  orderMessage.hidden = false;

  checkoutForm.reset();
  clearCart();
  renderCart();
}

checkoutForm.addEventListener("submit", handleCheckoutSubmit);
