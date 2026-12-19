(() => {
  const storageKey = "portfolio-theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let preference;
  let toggle;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch {
    // The theme still works when storage is unavailable.
  }

  function applyTheme() {
    const theme = preference ?? (systemTheme.matches ? "dark" : "light");
    root.dataset.theme = theme;
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(theme === "dark"));
      toggle.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const thumbnails = document.querySelectorAll("[data-animate-thumbnail]");
    if (!thumbnails.length || !("IntersectionObserver" in window) ||
        !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < 0.5) continue;
        observer.unobserve(target);
        target.src += "#animate";
      }
    }, { threshold: 0.5 });
    thumbnails.forEach((thumbnail) => observer.observe(thumbnail));
  });

  document.addEventListener("DOMContentLoaded", () => {
    const row = document.querySelector("#project-row");
    if (!row) return;

    const controls = document.querySelector(".project-arrows");
    const [previous, next] = controls.querySelectorAll("button");

    function updateArrows() {
      const end = row.scrollWidth - row.clientWidth;
      controls.hidden = end <= 1;
      previous.disabled = row.scrollLeft <= 1;
      next.disabled = row.scrollLeft >= end - 1;
    }

    function move(direction) {
      const [first, second] = row.children;
      const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
      row.scrollBy({ left: direction * step });
    }

    previous.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    row.addEventListener("scroll", updateArrows);
    new ResizeObserver(updateArrows).observe(row);
    updateArrows();
  });

  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;

    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme();
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the choice for this page even if it cannot be saved.
      }
    });
  });
})();
