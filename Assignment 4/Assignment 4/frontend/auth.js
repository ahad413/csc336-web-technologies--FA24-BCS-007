// ===== auth.js =====
// Loaded on EVERY page (after cart.js). It keeps the login token in the browser,
// shows Login/Register or "Hi, name / Logout" in the header, and has the helpers
// that the forms use to show errors.

// Regular expression for an email:
// some text, then @, then some text, then a dot, then some text.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The token the server gave us at login. null means "not logged in".
function getToken() {
  return localStorage.getItem("token");
}

// The logged-in user ({ id, name, email }) or null.
function getCurrentUser() {
  const savedUser = localStorage.getItem("user");

  if (savedUser === null) {
    return null;
  }

  return JSON.parse(savedUser);
}

// True if a token is saved.
function isLoggedIn() {
  return getToken() !== null;
}

// Save the token and the user after a successful login.
function saveLogin(token, user) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

// Remove the token and the user (logout), then update the header.
function clearLogin() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  showAuthLinks();
}

// Runs when the Logout link is clicked.
function handleLogoutClick(event) {
  event.preventDefault();
  clearLogin();
  window.location.href = "index.html";
}

// Fill the header: the user's name and Logout if logged in, otherwise Login and Register.
function showAuthLinks() {
  const authLinks = document.getElementById("auth-links");
  const currentUser = getCurrentUser();

  if (isLoggedIn() && currentUser !== null) {
    authLinks.innerHTML =
      '<span>Hi, <span id="user-name"></span></span>' +
      '<a href="#" id="logout-link" class="text-white">Logout</a>';

    // textContent puts the name in as plain text (safe).
    document.getElementById("user-name").textContent = currentUser.name;
    document.getElementById("logout-link").addEventListener("click", handleLogoutClick);
  } else {
    authLinks.innerHTML =
      '<a href="login.html" class="text-white text-decoration-none">Login</a>' +
      '<a href="register.html" class="text-white text-decoration-none">Register</a>';
  }
}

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

// When a page loads, show the right header links straight away.
showAuthLinks();
