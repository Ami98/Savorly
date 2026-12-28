"use strict";

import { initMobileNav } from "../modules/navigation.js";
import { initHeaderSearch } from "../modules/header-search.js";
import { initStickyHeader } from "../modules/sticky-header.js";
import { updateFavouriteCount } from "../modules/favourite.js";
import { initReadingProgress } from "../modules/reading-progress.js";

const initHeader = function () {
  initMobileNav();
  initHeaderSearch();
  initStickyHeader();
  initReadingProgress();
  updateFavouriteCount();
};

export { initHeader };
