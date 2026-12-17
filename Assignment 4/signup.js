// ===== signup.js (sign up page) =====
// Checks the sign up form with regular expressions. If everything is valid,
// the new user is saved in the browser. If not, errors are shown and nothing is saved.

const signupForm = document.getElementById("signup-form");
const signupMessage = document.getElementById("signup-message");

const signupNameInput = document.getElementById("signup-name");
const signupEmailInput = document.getElementById("signup-email");
const signupPasswordInput = document.getElementById("signup-password");
const signupConfirmInput = document.getElementById("signup-confirm");

const signupNameError = document.getElementById("signup-name-error");
const signupEmailError = document.getElementById("signup-email-error");
const signupPasswordError = document.getElementById("signup-password-error");
const signupConfirmError = document.getElementById("signup-confirm-error");

// Regular expressions (patterns the text must match):
// Name: only letters and spaces, at least 3 characters.
const namePattern = /^[A-Za-z ]{3,}$/;
// Password parts: each pattern looks for at least one character of that kind.
const smallLetterPattern = /[a-z]/;
const capitalLetterPattern = /[A-Z]/;
const numberPattern = /[0-9]/;

// Each function below returns true if the field is fine, false if it is not.

function validateSignupName() {
  const nameValue = signupNameInput.value.trim();

  if (namePattern.test(nameValue)) {
    clearError(signupNameInput, signupNameError);
    return true;
  }

  showError(signupNameInput, signupNameError, "Enter your name using letters only (at least 3 letters).");
  return false;
}

function validateSignupEmail() {
  const emailValue = signupEmailInput.value.trim().toLowerCase();

  // First check the shape of the email.
  if (!emailPattern.test(emailValue)) {
    showError(signupEmailInput, signupEmailError, "Enter a valid email, for example name@example.com");
    return false;
  }

  // Then check that nobody has already signed up with this email.
  const users = getUsers();
  const existingUser = users.find((user) => {
    return user.email === emailValue;
  });

  if (existingUser) {
    showError(signupEmailInput, signupEmailError, "This email is already registered. Please sign in.");
    return false;
  }

  clearError(signupEmailInput, signupEmailError);
  return true;
}

function validateSignupPassword() {
  const passwordValue = signupPasswordInput.value;

  if (passwordValue.length < 8) {
    showError(signupPasswordInput, signupPasswordError, "Password must be at least 8 characters.");
    return false;
  }

  if (!smallLetterPattern.test(passwordValue)) {
    showError(signupPasswordInput, signupPasswordError, "Password must contain a small letter.");
    return false;
  }

  if (!capitalLetterPattern.test(passwordValue)) {
    showError(signupPasswordInput, signupPasswordError, "Password must contain a capital letter.");
    return false;
  }

  if (!numberPattern.test(passwordValue)) {
    showError(signupPasswordInput, signupPasswordError, "Password must contain a number.");
    return false;
  }

  clearError(signupPasswordInput, signupPasswordError);
  return true;
}

function validateSignupConfirm() {
  // The second password box must match the first one exactly.
  if (signupConfirmInput.value !== "" && signupConfirmInput.value === signupPasswordInput.value) {
    clearError(signupConfirmInput, signupConfirmError);
    return true;
  }

  showError(signupConfirmInput, signupConfirmError, "The two passwords do not match.");
  return false;
}

// Runs when the user clicks "Sign Up".
function handleSignupSubmit(event) {
  // Stop the browser from submitting/reloading the page by itself.
  event.preventDefault();

  // Check all four fields. All four are called, so every error shows at once.
  const nameIsValid = validateSignupName();
  const emailIsValid = validateSignupEmail();
  const passwordIsValid = validateSignupPassword();
  const confirmIsValid = validateSignupConfirm();

  // If any field is wrong, stop here. Nothing is saved.
  if (!nameIsValid || !emailIsValid || !passwordIsValid || !confirmIsValid) {
    signupMessage.hidden = true;
    return;
  }

  // Everything is valid: add the new user to the list and save the list.
  const users = getUsers();
  users.push({
    name: signupNameInput.value.trim(),
    email: signupEmailInput.value.trim().toLowerCase(),
    password: signupPasswordInput.value
  });
  saveUsers(users);

  // Show the success message and empty the form.
  signupMessage.hidden = false;
  signupForm.reset();
}

signupForm.addEventListener("submit", handleSignupSubmit);
