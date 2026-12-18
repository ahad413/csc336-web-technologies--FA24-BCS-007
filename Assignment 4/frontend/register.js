// ===== register.js (register page) =====
// Checks the form with regular expressions, then sends it to the API
// (POST /api/auth/register). The server hashes the password and saves the user.

const registerForm = document.getElementById("register-form");
const registerMessage = document.getElementById("register-message");
const registerError = document.getElementById("register-error");

const registerNameInput = document.getElementById("register-name");
const registerEmailInput = document.getElementById("register-email");
const registerPasswordInput = document.getElementById("register-password");
const registerConfirmInput = document.getElementById("register-confirm");

const registerNameError = document.getElementById("register-name-error");
const registerEmailError = document.getElementById("register-email-error");
const registerPasswordError = document.getElementById("register-password-error");
const registerConfirmError = document.getElementById("register-confirm-error");

// Regular expressions (emailPattern, showError and clearError come from auth.js):
// Name: only letters and spaces, at least 3 characters.
const namePattern = /^[A-Za-z ]{3,}$/;
// Password parts: each pattern looks for at least one character of that kind.
const smallLetterPattern = /[a-z]/;
const capitalLetterPattern = /[A-Z]/;
const numberPattern = /[0-9]/;

// Each function below returns true if the field is fine, false if it is not.

function validateRegisterName() {
  const nameValue = registerNameInput.value.trim();

  if (namePattern.test(nameValue)) {
    clearError(registerNameInput, registerNameError);
    return true;
  }

  showError(registerNameInput, registerNameError, "Enter your name using letters only (at least 3 letters).");
  return false;
}

function validateRegisterEmail() {
  const emailValue = registerEmailInput.value.trim();

  if (emailPattern.test(emailValue)) {
    clearError(registerEmailInput, registerEmailError);
    return true;
  }

  showError(registerEmailInput, registerEmailError, "Enter a valid email, for example name@example.com");
  return false;
}

function validateRegisterPassword() {
  const passwordValue = registerPasswordInput.value;

  if (passwordValue.length < 8) {
    showError(registerPasswordInput, registerPasswordError, "Password must be at least 8 characters.");
    return false;
  }

  if (!smallLetterPattern.test(passwordValue)) {
    showError(registerPasswordInput, registerPasswordError, "Password must contain a small letter.");
    return false;
  }

  if (!capitalLetterPattern.test(passwordValue)) {
    showError(registerPasswordInput, registerPasswordError, "Password must contain a capital letter.");
    return false;
  }

  if (!numberPattern.test(passwordValue)) {
    showError(registerPasswordInput, registerPasswordError, "Password must contain a number.");
    return false;
  }

  clearError(registerPasswordInput, registerPasswordError);
  return true;
}

function validateRegisterConfirm() {
  // The second password box must match the first one exactly.
  if (registerConfirmInput.value !== "" && registerConfirmInput.value === registerPasswordInput.value) {
    clearError(registerConfirmInput, registerConfirmError);
    return true;
  }

  showError(registerConfirmInput, registerConfirmError, "The two passwords do not match.");
  return false;
}

// Runs when the user clicks "Register".
function handleRegisterSubmit(event) {
  // Stop the browser from submitting/reloading the page by itself.
  event.preventDefault();
  registerMessage.hidden = true;
  registerError.hidden = true;

  // Check all four fields. All four are called, so every error shows at once.
  const nameIsValid = validateRegisterName();
  const emailIsValid = validateRegisterEmail();
  const passwordIsValid = validateRegisterPassword();
  const confirmIsValid = validateRegisterConfirm();

  // If any field is wrong, stop here. Nothing is sent.
  if (!nameIsValid || !emailIsValid || !passwordIsValid || !confirmIsValid) {
    return;
  }

  // Send the new user to the API as JSON.
  fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: registerNameInput.value.trim(),
      email: registerEmailInput.value.trim(),
      password: registerPasswordInput.value
    })
  })
    .then((response) => {
      return response.json().then((data) => {
        if (response.status === 201) {
          // 201 = created: show the success message and empty the form.
          registerMessage.hidden = false;
          registerForm.reset();
        } else if (response.status === 409) {
          // 409 = this email is already registered: show it under the email box.
          showError(registerEmailInput, registerEmailError, data.error);
        } else {
          // 400 or 500: show the message the server sent.
          registerError.textContent = data.error;
          registerError.hidden = false;
        }
      });
    })
    .catch((error) => {
      registerError.textContent = "Could not reach the server.";
      registerError.hidden = false;
      console.log("Fetch problem:", error);
    });
}

registerForm.addEventListener("submit", handleRegisterSubmit);
