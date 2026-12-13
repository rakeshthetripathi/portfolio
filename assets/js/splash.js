/* The Tripathi splash: about 2.8s, once per browser session, skippable, removed when done. */
(function () {
  var KEY = "tt-splash-seen";
  var root = document.documentElement;
  var splash = document.getElementById("tt-splash");
  if (!splash) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var seen = false;
  try { seen = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  if (reduce || seen) { finish(true); return; }
  try { sessionStorage.setItem(KEY, "1"); } catch (e) {}

  root.classList.add("tt-splash-active");
  var timers = [];
  var later = function (ms, fn) { timers.push(setTimeout(fn, ms)); };
  splash.classList.add("is-drawing");
  later(900, function () { splash.classList.add("is-named"); });
  later(1650, fly);
  later(2350, reveal);
  later(2800, function () { finish(false); });
  splash.addEventListener("click", skip);
  window.addEventListener("keydown", skip);

  function fly() {
    var mark = splash.querySelector(".tt-splash-mark");
    var target = document.querySelector("[data-tt-logo-mark]");
    splash.classList.add("is-flying");
    if (!mark || !target) return;
    var a = mark.getBoundingClientRect(), b = target.getBoundingClientRect();
    var dx = (b.left + b.width / 2) - (a.left + a.width / 2);
    var dy = (b.top + b.height / 2) - (a.top + a.height / 2);
    var s = b.width / a.width;
    mark.style.transform = "translate(" + dx + "px," + dy + "px) scale(" + s + ")";
  }
  function reveal() { root.classList.remove("tt-splash-active"); }
  function skip() { timers.forEach(clearTimeout); finish(false); }
  function finish(immediate) {
    window.removeEventListener("keydown", skip);
    root.classList.remove("tt-splash-active");
    if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
    splash = null;
  }
})();
