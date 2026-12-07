(function () {
  window.__monetritBootAt = window.performance && performance.now ? performance.now() : 0;
  window.__monetritInstall = null;
  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    window.__monetritInstall = event;
    try {
      window.dispatchEvent(new CustomEvent('monetrit:installavailable'));
    } catch (err) { /* старые браузеры */ }
  });
  window.addEventListener('appinstalled', function () {
    window.__monetritInstall = null;
  });
})();
