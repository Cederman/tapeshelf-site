(() => {
  const pageLanguage = document.documentElement.lang;
  const url = new URL(window.location.href);
  const explicitLanguage = url.searchParams.get("lang");
  const preferenceKey = "tapeshelf-language";
  let savedLanguage;

  try {
    if (explicitLanguage === pageLanguage) {
      localStorage.setItem(preferenceKey, explicitLanguage);
    }
    savedLanguage = localStorage.getItem(preferenceKey);
  } catch {
    // The dropdown and browser preference still work with storage blocked.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const dropdown = document.querySelector("select.language-switch");
    if (!dropdown) return;
    const currentPage = dropdown.querySelector("option[selected]").value;
    dropdown.value = currentPage;
    dropdown.hidden = false;
    window.addEventListener("pageshow", () => {
      dropdown.value = currentPage;
    });
    dropdown.addEventListener("change", () => {
      const destination = new URL(dropdown.value, url);
      destination.hash = window.location.hash;
      window.location.assign(destination);
    });
  });

  // The Swedish URL is a standalone page. Only the default page detects a language.
  if (pageLanguage !== "en" || explicitLanguage === "en") return;

  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  const browserLanguage = preferences
    .map(language => language?.toLowerCase().split("-")[0])
    .find(language => language === "en" || language === "sv");
  const preferredLanguage = [explicitLanguage, savedLanguage, browserLanguage]
    .find(language => language === "en" || language === "sv");

  if (preferredLanguage === "sv") {
    const swedish = new URL("sv/index.html", url);
    swedish.search = url.search;
    swedish.hash = url.hash;
    window.location.replace(swedish);
  }
})();
