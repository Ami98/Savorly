"use strict";

import { appReady } from "../app.js";
import { getCurrentUser } from "../modules/auth.js";

// Initialize My Account page
const initMyAccountPage = function () {
  // 1. Get the currently logged-in user
  const currentUser = getCurrentUser();

  // 2. If nobody is logged in, redirect to Login
  if (!currentUser) {
    window.location.href = "./login.html";
    return;
  }

  // 3. Select HTML elements
  const welcomeName = document.querySelector("#account-user-name");
  const profileName = document.querySelector("#account-profile-name");
  const profileEmail = document.querySelector("#account-profile-email");

  // 4. Display the user's information
  welcomeName.textContent = currentUser.name;
  profileName.textContent = currentUser.name;
  profileEmail.textContent = currentUser.email;
};

// Wait until the shared layout is initialized
appReady.then(function () {
  initMyAccountPage();
});
