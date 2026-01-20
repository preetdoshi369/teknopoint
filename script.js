const actionBtn = document.getElementById("actionBtn");
const message = document.getElementById("message");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("messageInput");
const successMsg = document.getElementById("successMsg");

/* Button Click */
actionBtn.addEventListener("click", () => {
  message.textContent = "Button clicked successfully!";
});

/* Mobile Menu */
menuBtn.addEventListener("click", () => {
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
});

/* Allow only alphabets in name */
nameInput.addEventListener("input", () => {
  nameInput.value = nameInput.value.replace(/[^A-Za-z\s]/g, "");
});

/* Form Validation */
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  // Name validation
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    isValid = false;
  } else {
    clearError(nameInput);
  }

  // Email validation
  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email is required");
    isValid = false;
  } else if (!validateEmail(emailInput.value)) {
    showError(emailInput, "Enter a valid email");
    isValid = false;
  } else {
    clearError(emailInput);
  }

  // Message optional
  clearError(messageInput);

  if (isValid) {
    successMsg.textContent = "Form submitted successfully!";
    form.reset();
  } else {
    successMsg.textContent = "";
  }
});

function showError(input, msg) {
  input.nextElementSibling.textContent = msg;
}

function clearError(input) {
  input.nextElementSibling.textContent = "";
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
