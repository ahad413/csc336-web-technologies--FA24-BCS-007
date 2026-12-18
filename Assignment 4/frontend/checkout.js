// ===== checkout.js (checkout form on the cart page) =====
// Checks the form with regular expressions. If everything is valid and the user is
// logged in, it sends the cart to the API (POST /api/orders) to create the order.

const checkoutForm = document.getElementById("checkout-form");
const orderMessage = document.getElementById("order-message");
const loginWarning = document.getElementById("login-warning");
const orderError = document.getElementById("order-error");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const addressError = document.getElementById("address-error");

// Regular expressions (patterns the text must match). emailPattern, showError and
// clearError come from auth.js.
// Name: only letters and spaces, at least 3 characters.
const namePattern = /^[A-Za-z ]{3,}$/;
// Phone: starts with 03 and has 11 digits in total, like 03001234567.
const phonePattern = /^03[0-9]{9}$/;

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

// Show an error message from the server above the form.
function showOrderError(message) {
  orderError.textContent = message;
  orderError.hidden = false;
}

// The server created the order: show a thank-you message, then empty the cart.
function orderPlaced(customerName, data) {
  orderMessage.textContent =
    "Thank you, " + customerName + "! Order number " + data.orderId +
    " of " + formatPrice(data.total) + " has been placed.";
  orderMessage.hidden = false;

  checkoutForm.reset();
  clearCart();
  renderCart();
}

// Runs when the user clicks "Place Order".
function handleCheckoutSubmit(event) {
  // Stop the browser from submitting/reloading the page by itself.
  event.preventDefault();
  orderError.hidden = true;

  // Check all four fields. All four are called, so every error shows at once.
  const nameIsValid = validateName();
  const emailIsValid = validateEmail();
  const phoneIsValid = validatePhone();
  const addressIsValid = validateAddress();

  // If any field is wrong, stop here. The order is not sent.
  if (!nameIsValid || !emailIsValid || !phoneIsValid || !addressIsValid) {
    return;
  }

  // Only a logged-in user can place an order.
  if (!isLoggedIn()) {
    loginWarning.hidden = false;
    return;
  }

  // Turn the cart into the list the API wants: only the product id and the quantity.
  // (The server looks up the prices itself.)
  const orderItems = cart.map((item) => {
    return { productId: item.id, quantity: item.quantity };
  });

  const customerName = nameInput.value.trim();
  const orderData = {
    customerName: customerName,
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    address: addressInput.value.trim(),
    items: orderItems
  };

  // Send the order. The token goes in the Authorization header so the server knows who we are.
  fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + getToken()
    },
    body: JSON.stringify(orderData)
  })
    .then((response) => {
      return response.json().then((data) => {
        if (response.status === 201) {
          // 201 = created: the order was saved.
          orderPlaced(customerName, data);
        } else if (response.status === 401) {
          // 401 = the token is missing or expired: log out and ask the user to log in again.
          clearLogin();
          loginWarning.hidden = false;
        } else {
          // 400, 404, 500...: show the message the server sent.
          showOrderError(data.error);
        }
      });
    })
    .catch((error) => {
      showOrderError("Could not reach the server.");
      console.log("Fetch problem:", error);
    });
}

// If the user is not logged in, warn them as soon as the page opens.
if (!isLoggedIn()) {
  loginWarning.hidden = false;
}

checkoutForm.addEventListener("submit", handleCheckoutSubmit);
