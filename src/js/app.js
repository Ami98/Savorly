"use strict";

import { initLayout } from "./core/layout.js";
import { initHeader } from "./core/header.js";
import { initBackToTop } from "./core/footer.js";
import { initAuthUI } from "./modules/logout.js";

const initApp = async function () {
  // 1. Load shared HTML components
  await initLayout();

  // 2. Initialize shared header features
  initHeader();
  initAuthUI();

  // 3. Initialize shared footer features
  initBackToTop();
};

const appReady = initApp();

export { appReady };
