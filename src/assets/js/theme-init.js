/* Runs before first paint (loaded synchronously in <head>) so the chosen
   theme never flashes. Without a saved choice, the system preference is used. */
(function () {
  var d = document.documentElement;
  d.classList.add("js");
  var saved = null;
  try { saved = localStorage.getItem("cda-theme"); } catch (e) {}
  var dark = saved ? saved === "dark" : window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  d.setAttribute("data-theme", dark ? "dark" : "light");
})();
