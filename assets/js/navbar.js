/**
 * ==========================================================
 * ABHAY KUMAR SAINI — DEVOPS PORTFOLIO
 * Responsive Navigation Controller
 * ==========================================================
 */

(() => {
  "use strict";

  function initializeNavigation() {

    /* ------------------------------------------------------
       01. DOM Elements
    ------------------------------------------------------ */

    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (!header || !menuToggle || !navMenu) {
      return;
    }

    const navbar = header.querySelector(".navbar");
    const navActions = header.querySelector(".nav-actions");
    const navLinks = navMenu.querySelectorAll("a");

    if (!navbar || !navActions) {
      return;
    }

    /* ------------------------------------------------------
       02. Configuration
    ------------------------------------------------------ */

    const mobileQuery = window.matchMedia("(max-width: 1024px)");
    const scrollThreshold = 20;

    let scrollScheduled = false;

    /* ------------------------------------------------------
       03. Menu State
    ------------------------------------------------------ */

    function isMenuOpen() {
      return menuToggle.getAttribute("aria-expanded") === "true";
    }

    function openMenu() {
      if (!mobileQuery.matches) {
        return;
      }

      navMenu.classList.add("is-open");

      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close navigation menu");

      header.classList.add("menu-open");
    }

    function closeMenu(restoreFocus = false) {
      navMenu.classList.remove("is-open");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");

      header.classList.remove("menu-open");

      if (restoreFocus && mobileQuery.matches) {
        menuToggle.focus({ preventScroll: true });
      }
    }

    function toggleMenu() {
      if (isMenuOpen()) {
        closeMenu();
      } else {
        openMenu();
      }
    }

    /* ------------------------------------------------------
       04. Responsive Layout
    ------------------------------------------------------ */

    function updateNavigationLayout() {
      const focusInsideMenu = navMenu.contains(document.activeElement);

      closeMenu();

      if (mobileQuery.matches) {

        // Keep mobile keyboard navigation in visual order.
        navbar.appendChild(navMenu);

        menuToggle.hidden = false;

        if (focusInsideMenu) {
          menuToggle.focus({ preventScroll: true });
        }

      } else {

        // Restore original desktop navigation order.
        navbar.insertBefore(navMenu, navActions);

        if (document.activeElement === menuToggle) {
          navMenu.querySelector("a")?.focus({ preventScroll: true });
        }

        menuToggle.hidden = true;
      }
    }

    /* ------------------------------------------------------
       05. Hamburger Menu
    ------------------------------------------------------ */

    menuToggle.addEventListener("click", toggleMenu);

    /* ------------------------------------------------------
       06. Close Menu After Link Selection
    ------------------------------------------------------ */

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileQuery.matches && isMenuOpen()) {
          closeMenu();
        }
      });
    });

    /* ------------------------------------------------------
       07. Outside Click Detection
    ------------------------------------------------------ */

    document.addEventListener("click", (event) => {
      if (!isMenuOpen()) {
        return;
      }

      const clickedMenu = navMenu.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedMenu && !clickedToggle) {
        closeMenu();
      }
    });

    /* ------------------------------------------------------
       08. Escape Key Support
    ------------------------------------------------------ */

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isMenuOpen()) {
        event.preventDefault();
        closeMenu(true);
      }
    });

    /* ------------------------------------------------------
       09. Keyboard Focus Management
    ------------------------------------------------------ */

    document.addEventListener("focusin", (event) => {
      if (!isMenuOpen()) {
        return;
      }

      if (!header.contains(event.target)) {
        closeMenu();
      }
    });

    /* ------------------------------------------------------
       10. Sticky Header Scroll Effect
    ------------------------------------------------------ */

    function updateScrollState() {
      header.classList.toggle(
        "scrolled",
        window.scrollY > scrollThreshold
      );

      scrollScheduled = false;
    }

    function handleScroll() {
      if (scrollScheduled) {
        return;
      }

      scrollScheduled = true;

      window.requestAnimationFrame(updateScrollState);
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    /* ------------------------------------------------------
       11. Responsive Breakpoint Listener
    ------------------------------------------------------ */

    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", updateNavigationLayout);
    } else {
      mobileQuery.addListener(updateNavigationLayout);
    }

    /* ------------------------------------------------------
       12. Browser Back / Forward Navigation
    ------------------------------------------------------ */

    window.addEventListener("pageshow", () => {
      closeMenu();
      updateScrollState();
    });

    /* ------------------------------------------------------
       13. Initialize Navigation
    ------------------------------------------------------ */

    updateNavigationLayout();
    updateScrollState();

    header.classList.add("nav-ready");
  }

  /* --------------------------------------------------------
     Initialize When DOM Is Ready
  -------------------------------------------------------- */

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeNavigation,
      { once: true }
    );
  } else {
    initializeNavigation();
  }

})();
