// Only contact GitHub when a visitor follows a GitHub link. A private
// repository or missing release otherwise lands visitors on a 404 page.
(() => {
  const dialog = document.querySelector("dialog.access");
  if (!dialog?.showModal || !window.fetch) return;
  const project = "https://github.com/Cederman/TapeShelf";
  const endpoint = "https://api.github.com/repos/Cederman/TapeShelf";
  let pending;

  function cancel() {
    pending?.abort();
    pending = null;
  }

  window.addEventListener("pagehide", cancel);
  document.addEventListener("click", async event => {
    cancel();
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href]");
    if (!link || dialog.contains(link) ||
        !(link.href === project || link.href.startsWith(project + "/"))) return;

    event.preventDefault();
    const url = link.href;
    const release = url.startsWith(project + "/releases/latest");
    const current = new AbortController();
    pending = current;
    const timeout = setTimeout(() => current.abort(), 3000);
    link.setAttribute("aria-busy", "true");
    let unavailable = false;
    try {
      const response = await fetch(endpoint + (release ? "/releases/latest" : ""), {
        signal: current.signal, credentials: "omit", referrerPolicy: "no-referrer"
      });
      unavailable = response.status === 404;
      if (response.ok && url.endsWith("/TapeShelf.dmg")) {
        const { assets } = await response.json();
        unavailable = !assets.some(asset => asset.name === "TapeShelf.dmg");
      }
    } catch {
      // If the API is blocked or slow, keep the original link working.
    } finally {
      clearTimeout(timeout);
      link.removeAttribute("aria-busy");
    }

    if (pending !== current) return;
    pending = null;
    if (!unavailable) {
      window.location.assign(url);
      return;
    }
    dialog.querySelector(".release").hidden = !release;
    dialog.querySelector(".project").hidden = release;
    dialog.querySelector("a").href = release ? project + "/releases" : url;
    dialog.showModal();
  });
})();
