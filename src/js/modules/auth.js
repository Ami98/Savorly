"use strict";

// 1. Predefined demo users
const users = [
  {
    id: 1,
    name: "Alexa",
    email: "alexa@savorly.com",
    password: "alexa123",
  },
  {
    id: 2,
    name: "Siri",
    email: "siri@savorly.com",
    password: "siri123",
  },
];

// 2. LocalStorage key
const STORAGE_KEY = "savorly_current_user";

// 3. Login function
const login = function (email, password) {
  const user = users.find(function (user) {
    return (
      user.email.toLowerCase() === email.trim().toLowerCase() &&
      user.password === password
    );
  });

  if (!user) {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  // Store user information without the password
  const loggedInUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedInUser));

  return {
    success: true,
    user: loggedInUser,
  };
};

// 4. Get currently logged-in user
const getCurrentUser = function () {
  const userData = localStorage.getItem(STORAGE_KEY);
  // console.log(userData);
  if (!userData) return null;

  try {
    return JSON.parse(userData);
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
};

// 5. Check login status
const isLoggedIn = function () {
  return getCurrentUser() !== null;
};

// 6. Logout function
const logout = function () {
  localStorage.removeItem(STORAGE_KEY);
};

// 7. Export functions
export { login, logout, getCurrentUser, isLoggedIn };
