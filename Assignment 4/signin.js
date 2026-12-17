// ===== signin.js (sign in page) =====
// Checks the email with a regular expression, then looks for a user with that
// email and password in the list saved by the sign up page.

const signinForm = document.getElementById("signin-form");
const signinMessage = document.getElementById("signin-message");
const signinError = document.getElementById("signin-error");
const welcomeText = document.getElementById("welcome-text");

const signinEmailInput = document.getElementById("signin-email");
const signinPasswordInput = document.getElementById("signin-password");

const signinEmailError = document.getElementById("signin-email-error");
const signinPasswordError = document.getElementById("signin-password-error");

// Each function below returns true if the field is fine, false if it is not.

function validateSigninEmail() {
  const emailValue = signinEmailInput.value.trim();

  if (emailPattern.test(emailValue)) {
    clearError(signinEmailInput, signinEmailError);
    return true;
  }

  showError(signinEmailInput, signinEmailError, "Enter a valid email, for example name@example.com");
  return false;
}

function validateSigninPassword() {
  if (signinPasswordInput.value !== "") {
    clearError(signinPasswordInput, signinPasswordError);
    return true;
  }

  showError(signinPasswordInput, signinPasswordError, "Enter your password.");
  return false;
}

// Runs when the user clicks "Sign In".
function handleSigninSubmit(event) {
  // Stop the browser from submitting/reloading the page by itself.
  event.preventDefault();

  // Hide the messages from the last try.
  signinMessage.hidden = true;
  signinError.hidden = true;

  // Check both fields. Both are called, so both errors show at once.
  const emailIsValid = validateSigninEmail();
  const passwordIsValid = validateSigninPassword();

  // If a field is wrong, stop here.
  if (!emailIsValid || !passwordIsValid) {
    return;
  }

  // Look for a saved user with this email and this password.
  const emailValue = signinEmailInput.value.trim().toLowerCase();
  const passwordValue = signinPasswordInput.value;

  const users = getUsers();
  const matchingUser = users.find((user) => {
    return user.email === emailValue && user.password === passwordValue;
  });

  // No user found: show one general error (it does not say which part was wrong).
  if (!matchingUser) {
    signinError.textContent = "Incorrect email or password.";
    signinError.hidden = false;
    return;
  }

  // Found: remember who is signed in, and show a welcome message.
  localStorage.setItem("currentUser", JSON.stringify({ name: matchingUser.name, email: matchingUser.email }));

  welcomeText.textContent = "Welcome back, " + matchingUser.name + "!";
  signinMessage.hidden = false;
  signinForm.reset();
}

signinForm.addEventListener("submit", handleSigninSubmit);
