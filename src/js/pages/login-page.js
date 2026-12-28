"use strict";

import { appReady } from "../app.js";
import { login, isLoggedIn } from "../modules/auth.js";

// Initialize the Login page
const initLoginPage = function () {
  // Prevent logged-in users from opening the Login page
  if (isLoggedIn()) {
    window.location.href = "index.html";
    return;
  }

  // 1. Select HTML elements
  const loginForm = document.querySelector("#login-form");
  const emailInput = document.querySelector("#login-email");
  const passwordInput = document.querySelector("#login-password");
  const errorMessage = document.querySelector("#login-error");

  // 2. Listen for form submission
  loginForm.addEventListener("submit", function (e) {
    // Prevent the browser's default form submission
    e.preventDefault();

    // 3. Get values entered by the user
    const email = emailInput.value;
    const password = passwordInput.value;

    // 4. Call the login function from auth.js
    const result = login(email, password);

    // 5. Check the login result
    if (!result.success) {
      errorMessage.textContent = result.message;
      errorMessage.hidden = false;

      return;
    }

    // 6. Hide any previous error
    errorMessage.hidden = true;

    // 7. Redirect to Home page
    window.location.href = "index.html";
  });
};

// Wait until the shared layout is initialized
appReady.then(function () {
  initLoginPage();
});
