/**
 * Portfolio animation controller
 * Handles animation preferences and accessibility.
 */

(() => {
  "use strict";

  const hero = document.getElementById("overview");

  if (!hero) return;

  const container = hero.querySelector(".hero-container");

  if (!container || document.getElementById("motion-toggle")) {
    return;
  }

  const STORAGE_KEY = "portfolio-motion";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const pauseIcon = `
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false">
      <rect x="6" y="4" width="4" height="16" rx="1.5"/>
      <rect x="14" y="4" width="4" height="16" rx="1.5"/>
    </svg>
  `;

  const playIcon = `
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false">
      <path d="M7 4.5v15a1 1 0 0 0 1.53.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5Z"/>
    </svg>
  `;

  function readPreference() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "paused";
    } catch {
      return false;
    }
  }

  function savePreference(paused) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        paused ? "paused" : "running"
      );
    } catch {
      // The control remains usable without local storage.
    }
  }

  let userPaused = readPreference();

  const button = document.createElement("button");

  button.type = "button";
  button.id = "motion-toggle";
  button.className = "motion-toggle";
  button.hidden = true;

  container.appendChild(button);

  function updateMotion() {
    const paused = reducedMotion.matches || userPaused;

    hero.classList.toggle("motion-paused", paused);

    button.hidden = reducedMotion.matches;

    const label = paused
      ? "Resume animations"
      : "Pause animations";

    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);

    button.dataset.state = paused ? "paused" : "running";

    button.innerHTML = paused ? playIcon : pauseIcon;
  }

  button.addEventListener("click", () => {
    userPaused = !userPaused;

    savePreference(userPaused);
    updateMotion();
  });

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", updateMotion);
  } else {
    reducedMotion.addListener(updateMotion);
  }

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      userPaused = readPreference();
      updateMotion();
    }
  });

  updateMotion();
})();
