export const INTRO_KEY = "intro-played";

// Runs before the page shows, so the intro never flashes on a repeat visit
export const introScript = `(function () {
  var done = location.pathname !== "/" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  try { done = done || sessionStorage.getItem("${INTRO_KEY}") === "1"; } catch (e) {}
  document.documentElement.dataset.intro = done ? "done" : "play";
})();`;
