/* Fetch and insert shared header and footer */

"use strict";

// Load shared HTML components
const loadComponent = async function (containerId, filePath) {
  const container = document.querySelector(containerId);
  // console.log(container);
  if (!container) return;

  try {
    const response = await fetch(filePath);
    // console.log(response);

    if (!response.ok) {
      throw new Error(`Could not load ${filePath}`);
    }

    const html = await response.text();
    // console.log(html);
    container.innerHTML = html;
  } catch (error) {
    console.error("Component loading failed:", error);
  }
};

// Load header and footer
const initLayout = async function () {
  await Promise.all([
    loadComponent(
      "#header-container",
      new URL("../../components/header.txt", import.meta.url),
    ),
    loadComponent(
      "#footer-container",
      new URL("../../components/footer.txt", import.meta.url),
    ),
  ]);
  // console.log(import.meta.url);
};

export { initLayout };
