const form = document.getElementById("registerForm");

const countSpan = document.getElementById("registration-count");
let successfulRegistrations = 0;

function validateForm() {
  let isValid = true;

  const fullname = document.getElementById("fullname");
  const fullnameError = document.getElementById("fullname-error");
  if (fullname.value.trim() === "") {
    fullnameError.textContent = "Full Name is required";
    isValid = false;
  } else {
    fullnameError.textContent = "";
  }

  const username = document.getElementById("username");
  const usernameError = document.getElementById("username-error");
  if (username.value.trim() === "") {
    usernameError.textContent = "Username is required";
    isValid = false;
  } else {
    usernameError.textContent = "";
  }

  const email = document.getElementById("email");
  const emailError = document.getElementById("email-error");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    emailError.textContent = "Enter a valid email";
    isValid = false;
  } else {
    emailError.textContent = "";
  }

  const phone = document.getElementById("phone");
  const phoneError = document.getElementById("phone-error");
  if (phone.value.trim() === "") {
    phoneError.textContent = "Phone number is required";
    isValid = false;
  } else {
    phoneError.textContent = "";
  }

  const password = document.getElementById("password");
  const passwordError = document.getElementById("password-error");
  if (password.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    isValid = false;
  } else {
    passwordError.textContent = "";
  }

  return isValid;
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  if (validateForm()) {
    successfulRegistrations++;
    countSpan.textContent = successfulRegistrations;

    alert("Registration successful!");
    
    form.reset();
  }
});
