// ===== login.js (login page) =====
// Checks the email with a regular expression, then sends the email and password to the API
// (POST /api/auth/login). If the server accepts them, the token is saved and we go to the homepage.

const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

const loginEmailInput = document.getElementById("login-email");
const loginPasswordInput = document.getElementById("login-password");

const loginEmailError = document.getElementById("login-email-error");
const loginPasswordError = document.getElementById("login-password-error");

// Each function below returns true if the field is fine, false if it is not.

function validateLoginEmail() {
  const emailValue = loginEmailInput.value.trim();

  if (emailPattern.test(emailValue)) {
    clearError(loginEmailInput, loginEmailError);
    return true;
  }

  showError(loginEmailInput, loginEmailError, "Enter a valid email, for example name@example.com");
  return false;
}

function validateLoginPassword() {
  if (loginPasswordInput.value !== "") {
    clearError(loginPasswordInput, loginPasswordError);
    return true;
  }

  showError(loginPasswordInput, loginPasswordError, "Enter your password.");
  return false;
}

// Runs when the user clicks "Login".
function handleLoginSubmit(event) {
  // Stop the browser from submitting/reloading the page by itself.
  event.preventDefault();
  loginError.hidden = true;

  // Check both fields. Both are called, so both errors show at once.
  const emailIsValid = validateLoginEmail();
  const passwordIsValid = validateLoginPassword();

  if (!emailIsValid || !passwordIsValid) {
    return;
  }

  // Send the email and password to the API as JSON.
  fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: loginEmailInput.value.trim(),
      password: loginPasswordInput.value
    })
  })
    .then((response) => {
      return response.json().then((data) => {
        if (response.status === 200) {
          // Logged in: keep the token and the user, then go to the homepage.
          saveLogin(data.token, data.user);
          window.location.href = "index.html";
        } else {
          // 400 or 401: show the message the server sent.
          loginError.textContent = data.error;
          loginError.hidden = false;
        }
      });
    })
    .catch((error) => {
      loginError.textContent = "Could not reach the server.";
      loginError.hidden = false;
      console.log("Fetch problem:", error);
    });
}

loginForm.addEventListener("submit", handleLoginSubmit);
