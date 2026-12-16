// Select the email box and the message paragraph.
var emailInput = document.getElementById("email-input");
var emailMessage = document.getElementById("email-message");

// The pattern: some text, then @, then some text, then a dot, then some text.
var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Show a green check message.
function showValidMessage() {
  emailMessage.textContent = "✓ Valid email";
  emailMessage.className = "valid";
}

// Show a red error message.
function showInvalidMessage() {
  emailMessage.textContent = "✗ Invalid email. Example: name@example.com";
  emailMessage.className = "invalid";
}

// Clear the message when the box is empty.
function clearMessage() {
  emailMessage.textContent = "";
  emailMessage.className = "";
}

// Check the typed text against the pattern and show the right message.
function checkEmail() {
  var typedEmail = emailInput.value;

  if (typedEmail === "") {
    clearMessage();
  } else if (emailPattern.test(typedEmail)) {
    showValidMessage();
  } else {
    showInvalidMessage();
  }
}

// Run the check every time the user types or deletes a character.
emailInput.addEventListener("input", checkEmail);
