// Comptador de visites (GoatCounter, sense galetes).
(function () {
  window.goatcounter = { path: location.pathname.replace(/index\.html$/, '') };
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://davidgc.goatcounter.com/count');
  document.head.appendChild(s);
})();
