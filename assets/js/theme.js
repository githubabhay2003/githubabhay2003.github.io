/**
 * ==========================================================
 * ABHAY KUMAR SAINI — DEVOPS PORTFOLIO
 * Dark and Light Theme Controller
 * ==========================================================
 */

(() => {
  "use strict";

  /* --------------------------------------------------------
     01. Theme Configuration
  -------------------------------------------------------- */

  const STORAGE_KEY = "portfolio-theme";

  const THEMES = {
    dark: {
      color: "#050816",
      label: "Switch to light mode"
    },

    light: {
      color: "#f8fafc",
      label: "Switch to dark mode"
    }
  };

  /* --------------------------------------------------------
     02. Initialize Theme Controller
  -------------------------------------------------------- */

  function initializeTheme() {

    const root = document.documentElement;

    const themeToggle = document.getElementById("theme-toggle");

    const themeColorMeta = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (!themeToggle) {
      return;
    }

    /* ------------------------------------------------------
       03. Read Saved Theme
    ------------------------------------------------------ */

    function getSavedTheme() {
      try {
        const savedTheme = localStorage.getItem(STORAGE_KEY);

        if (savedTheme === "light" || savedTheme === "dark") {
          return savedTheme;
        }
      } catch (error) {
        // Storage may be unavailable in restricted browsers.
      }

      return "dark";
    }

    /* ------------------------------------------------------
       04. Save Theme Preference
    ------------------------------------------------------ */

    function saveTheme(theme) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (error) {
        // Theme switching still works without persistent storage.
      }
    }

    /* ------------------------------------------------------
       05. Apply Theme
    ------------------------------------------------------ */

    function applyTheme(theme) {

      const selectedTheme =
        theme === "light" ? "light" : "dark";

      const settings = THEMES[selectedTheme];

      // Apply global theme.
      root.setAttribute("data-theme", selectedTheme);

      // Update browser interface color.
      if (themeColorMeta) {
        themeColorMeta.setAttribute("content", settings.color);
      }

      // Update accessibility label.
      themeToggle.setAttribute("aria-label", settings.label);

      // Update tooltip.
      themeToggle.setAttribute("title", settings.label);
    }

    /* ------------------------------------------------------
       06. Toggle Theme
    ------------------------------------------------------ */

    function toggleTheme() {

      const currentTheme = root.getAttribute("data-theme");

      const nextTheme =
        currentTheme === "dark" ? "light" : "dark";

      applyTheme(nextTheme);

      saveTheme(nextTheme);
    }

    /* ------------------------------------------------------
       07. Theme Button Event
    ------------------------------------------------------ */

    themeToggle.addEventListener("click", toggleTheme);

    /* ------------------------------------------------------
       08. Synchronize Theme Across Browser Tabs
    ------------------------------------------------------ */

    window.addEventListener("storage", (event) => {

      if (event.key === STORAGE_KEY || event.key === null) {
        applyTheme(getSavedTheme());
      }

    });

    /* ------------------------------------------------------
       09. Restore Theme After Browser Navigation
    ------------------------------------------------------ */

    window.addEventListener("pageshow", (event) => {

      if (event.persisted) {
        applyTheme(getSavedTheme());
      }

    });

    /* ------------------------------------------------------
       10. Apply Initial Theme
    ------------------------------------------------------ */

    applyTheme(getSavedTheme());

    // Display button only after initialization succeeds.
    themeToggle.hidden = false;
  }

  /* --------------------------------------------------------
     11. DOM Initialization
  -------------------------------------------------------- */

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeTheme,
      { once: true }
    );
  } else {
    initializeTheme();
  }

})();
