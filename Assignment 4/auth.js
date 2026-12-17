// ===== auth.js =====
// Shared by the sign in and sign up pages: the users list, the email pattern,
// and the two functions that show / clear an error under an input.

// Regular expression for an email:
// some text, then @, then some text, then a dot, then some text.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Get the list of registered users from the browser.
// Each user looks like: { name: "Ahad Ata", email: "ahad@example.com", password: "Abc12345" }
function getUsers() {
  const savedUsers = localStorage.getItem("users");

  // Nobody has signed up yet, so the list is empty.
  if (savedUsers === null) {
    return [];
  }

  return JSON.parse(savedUsers);
}

// Save the list of users in the browser as JSON text.
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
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
