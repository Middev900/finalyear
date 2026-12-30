// The theme follows the device until the student picks the other one.
// The choice is kept in localStorage; <html data-theme> drives all the colours in globals.css.
const KEY = "theme";

/** Runs in <head> before the first paint. Same logic as applyTheme, kept as a string so it needs no bundle. */
export const themeScript = `(function(){var t=null;try{t=localStorage.getItem("${KEY}")}catch(e){}document.documentElement.dataset.theme=t==="light"||t==="dark"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"})()`;

const system = () => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

/** Swap every colour at once: without this, buttons fade through grey while the page has already changed. */
function setTheme(theme: string) {
  const root = document.documentElement;
  if (root.dataset.theme === theme) return;
  root.dataset.switching = "";
  root.dataset.theme = theme;
  void root.offsetHeight;
  delete root.dataset.switching;
}

export function applyTheme() {
  let saved: string | null = null;
  try { saved = localStorage.getItem(KEY); } catch {}
  setTheme(saved === "light" || saved === "dark" ? saved : system());
}

export function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  // Choosing what the device already uses goes back to following the device.
  try {
    if (next === system()) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, next);
  } catch {}
  setTheme(next);
}
