"use strict";

const initReadingProgress = function () {
  const progressContainer = document.querySelector("#reading-progress");
  const progressBar = document.querySelector("#reading-progress-bar");

  // Stop if the progress bar elements don't exist
  if (!progressContainer || !progressBar) return;

  let ticking = false;

  const updateProgress = function () {
    // Avoid scheduling multiple animation frames
    if (ticking) return;

    window.requestAnimationFrame(function () {
      // Calculate the total scrollable page height
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      // Calculate how far the user has scrolled (between 0 and 1)
      const progress =
        scrollableHeight > 0
          ? Math.min(window.scrollY / scrollableHeight, 1)
          : 0;

      // Update the visual progress bar
      progressBar.style.transform = `scaleX(${progress})`;

      // Update the accessible progress value
      progressContainer.setAttribute(
        "aria-valuenow",
        String(Math.round(progress * 100)),
      );

      ticking = false;
    });

    ticking = true;
  };

  // Update progress while scrolling
  window.addEventListener("scroll", updateProgress, { passive: true });

  // Recalculate when the browser window is resized
  window.addEventListener("resize", updateProgress);

  // Set the initial progress
  updateProgress();
};

export { initReadingProgress };
