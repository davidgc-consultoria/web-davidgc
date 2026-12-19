// Comptador de visites (GoatCounter, sense galetes).
// Si l'enllaç porta ?r=codi, la visita surt a part al panell: "/fent-poble/demo/ · r=codi".
// El codi ha de ser d'una organització, mai d'una persona.
(function () {
  var r = (new URLSearchParams(location.search).get('r') || '')
    .toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40);
  var path = location.pathname.replace(/index\.html$/, '');
  window.goatcounter = { path: path + (r ? ' · r=' + r : '') };
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://davidgc.goatcounter.com/count');
  document.head.appendChild(s);
})();
