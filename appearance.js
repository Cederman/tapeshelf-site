(() => {
  const preferenceKey = "tapeshelf-appearance";
  const root = document.documentElement;

  function read(storage) {
    try {
      const value = window[storage].getItem(preferenceKey);
      if (value === "light" || value === "dark") return value;
    } catch {
      // The switch still works on this page with storage blocked.
    }
  }

  function remember(storage, appearance) {
    try {
      window[storage].setItem(preferenceKey, appearance);
    } catch {
      // Storage can be disabled by the browser.
    }
  }

  const appearance = read("localStorage") ?? read("sessionStorage")
    ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.dataset.appearance = appearance;
  remember("sessionStorage", appearance);

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".appearance-switch");
    button.setAttribute("aria-pressed", String(root.dataset.appearance === "dark"));
    button.hidden = false;
    button.addEventListener("click", () => {
      const next = root.dataset.appearance === "dark" ? "light" : "dark";
      root.dataset.appearance = next;
      button.setAttribute("aria-pressed", String(next === "dark"));
      remember("localStorage", next);
      remember("sessionStorage", next);
    });
  });
})();
