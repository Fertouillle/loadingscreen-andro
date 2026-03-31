/* ═══════════════════════════════════════════════════════════
   ANDROMÈDE — Loading Screen
   main.js
═══════════════════════════════════════════════════════════ */

// ── GMod HOOKS ───────────────────────────────────────────────────────────────
// Appelées automatiquement par le moteur GMod — rien à modifier.
// SetStatusChanged  → met à jour le texte de statut
// SetDownloadProgress → met à jour la barre (valeur entre 0.0 et 1.0)

function SetStatusChanged(status) {
  document.getElementById('progress-status').textContent = status;
}

function SetDownloadProgress(p) {
  var pct = Math.round(p * 100);
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-pct').textContent  = pct + '%';
}

// ── SIMULATION PREVIEW ───────────────────────────────────────────────────────
// Uniquement pour tester dans un navigateur.
// En jeu, GMod écrase ces appels avec les vraies valeurs.
// Tu peux supprimer ce bloc en production si tu veux.
(function() {
  var steps = [
    { p: 0.04, s: 'Connexion au serveur...' },
    { p: 0.15, s: 'Réception des fichiers...' },
    { p: 0.31, s: 'Chargement des assets...' },
    { p: 0.52, s: 'Chargement des assets...' },
    { p: 0.68, s: 'Initialisation de la carte...' },
    { p: 0.82, s: 'Chargement des entités...' },
    { p: 0.93, s: 'Synchronisation...' },
    { p: 1.00, s: 'Bienvenue sur Andromède.' },
  ];
  var i = 0;
  function next() {
    if (i >= steps.length) { i = 0; }
    SetStatusChanged(steps[i].s);
    SetDownloadProgress(steps[i].p);
    i++;
    setTimeout(next, Math.random() * 900 + 400);
  }
  setTimeout(next, 900);
})();

// ── QUOTES ROTATIVES ─────────────────────────────────────────────────────────
// Ajoute ou modifie les citations ici.

var quotes = [
  {
    t: '"La République ne se bâtit pas seulement sur les champs de bataille. Elle se bâtit dans le cœur de ceux qui choisissent de la défendre."',
    a: '— Obi-Wan Kenobi'
  },
  {
    t: '"Nos hommes sont plus que des soldats. Ils sont nos frères."',
    a: '— Rex, Capitaine · 501ème Légion'
  },
  {
    t: '"Nous nous battons pour que d\'autres n\'aient pas à le faire."',
    a: '— Anakin Skywalker, Général Jedi'
  },
  {
    t: '"Changer le destin de la galaxie, même les plus petites actions peuvent."',
    a: '— Yoda, Maître du Conseil Jedi'
  },
  {
    t: '"La victoire et la défaite dépendent toujours de ceux qui ont le courage de se lever."',
    a: '— Padmé Amidala, Sénatrice de Naboo'
  },
];

var qi = 0;
var qt = document.getElementById('quote-text');
var qa = document.getElementById('quote-author');

setInterval(function() {
  qt.style.transition = qa.style.transition = 'opacity 0.7s';
  qt.style.opacity = qa.style.opacity = '0';
  setTimeout(function() {
    qi = (qi + 1) % quotes.length;
    qt.textContent = quotes[qi].t;
    qa.textContent = quotes[qi].a;
    qt.style.opacity = qa.style.opacity = '1';
  }, 700);
}, 8000);

// ── TIPS RP ROTATIFS ─────────────────────────────────────────────────────────
// Ajoute ou modifie les tips ici.

var tips = [
  'Parlez toujours en RP dans le jeu principal.',
  'Lisez le règlement sur notre Discord avant de jouer.',
  'En cas de litige, contactez un staff en jeu.',
  'Le RDM et le failRP sont sanctionnés immédiatement.',
  'Rejoignez un régiment pour progresser plus vite.',
  'Respectez la hiérarchie militaire en toutes circonstances.',
];

var ti = 0;
var tipEl = document.getElementById('tip-text');

setInterval(function() {
  tipEl.style.transition = 'opacity 0.5s';
  tipEl.style.opacity = '0';
  setTimeout(function() {
    ti = (ti + 1) % tips.length;
    tipEl.textContent = tips[ti];
    tipEl.style.opacity = '1';
  }, 500);
}, 6000);

// ── HEURE SERVEUR ────────────────────────────────────────────────────────────
// Affiche l'heure locale en temps réel (hh:mm:ss).

(function() {
  var el = document.getElementById('server-time');
  function tick() {
    var now = new Date();
    var h = String(now.getHours()).padStart(2, '0');
    var m = String(now.getMinutes()).padStart(2, '0');
    var s = String(now.getSeconds()).padStart(2, '0');
    el.textContent = h + ':' + m + ':' + s;
  }
  tick();
  setInterval(tick, 1000);
})();
