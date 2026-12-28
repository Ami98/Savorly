"use strict";
import { getCurrentUser, logout } from "./auth.js";

const initAuthUI = function () {
  // 1. Select header account elements
  const loginLink = document.querySelector("#header-login");
  const accountLink = document.querySelector("#header-my-account");
  const logoutButton = document.querySelector("#header-logout");

  // 2. Stop if the account elements are not available
  if (!loginLink || !accountLink || !logoutButton) return;

  // 3. Check the current login session
  const currentUser = getCurrentUser();
  console.log(currentUser);
  // 4. Show the correct header options
  if (currentUser) {
    loginLink.hidden = true;
    accountLink.hidden = false;
    logoutButton.hidden = false;
  } else {
    loginLink.hidden = false;
    accountLink.hidden = true;
    logoutButton.hidden = true;
  }

  // 5. Handle Logout
  logoutButton.addEventListener("click", function () {
    logout();
    window.location.href = "./login.html";
  });
};

export { initAuthUI };
