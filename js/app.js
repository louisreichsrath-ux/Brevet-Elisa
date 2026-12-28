/* Navigation, événements, chronomètres, installation. */
const TABS = [['matieres', 'Matières', 'list'], ['reviser', 'Réviser', 'book'], ['brevet', 'Brevet blanc', 'clock'], ['progres', 'Progrès', 'bars'], ['reglages', 'Réglages', 'gear']];
const DE = { flash: 'reviser', quiz: 'reviser', ch: 'reviser', fiche: 'reviser', qcm: 'reviser', exos: 'reviser', seance: 'reviser', erreurs: 'reviser', automatismes: 'reviser', intensif: 'reviser', calendrier: 'reviser', methode: 'reviser', oral: 'reviser', evaluation: 'matieres', evaluer: 'matieres', nouveau: 'matieres', mini: 'matieres', matiere: 'matieres', aide: 'reglages', tuto: 'reglages', epreuve: 'brevet', profil: 'progres' };
function aller(h, remplace) { const u = '#/' + h; if (location.hash === u) return rendu(); if (remplace) { history.replaceState(null, '', u); rendu(); } else location.hash = u; }
function rendu(garde) {
  const [r, ...a] = location.hash.replace(/^#\/?/, '').split('/'), nom = V[r] ? r : 'matieres';
  if (nom !== 'quiz' && Q && !garde) { if (Q.termine || !['mini', 'flash', 'qcm', 'erreurs', 'evaluation', 'automatismes'].includes(nom)) Q = null; }
  if (nom !== 'epreuve') taire(); if (R0) couper(); if (nom !== 'exos') X = null; if (nom !== 'oral') O.t = null; if (nom !== 'nouveau') O.nv = null;
  const v = V[nom](...a.map(decodeURIComponent)); if (!v) return; /* la vue a redirigé */
  const app = $('#app'), y = scrollY, ouverts = garde ? [...app.querySelectorAll('details')].map(d => d.open) : null;
  app.className = 'c-' + v.c; const tab = v.tab || DE[nom] || nom;
  app.innerHTML = v.haut + `<main id="contenu">${aidePage(nom)}${v.h}</main>`;
  if (ouverts) app.querySelectorAll('details').forEach((d, i) => { if (ouverts[i] != null) d.open = ouverts[i]; });
  $('#nav').innerHTML = `<span class="logo">${baghera(64)}<b>Objectif brevet</b></span>` + TABS.map(([h, t, i]) => `<a href="#/${h}" ${h === tab ? 'aria-current="page"' : ''}><span>${ic(i)}</span>${t}</a>`).join('');
  document.title = ($('h1', app)?.textContent || 'Révisions') + ' · Objectif brevet';
  const on = $('.onglet[aria-current]'); if (on) on.parentElement.scrollLeft = on.offsetLeft - 60;
  if (garde) scrollTo(0, y); else { scrollTo(0, 0); const h = $('h1', app); if (h && document.activeElement !== document.body) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  tic(); barreVoix(); lectureAuto(nom);
}
let tt; const toast = t => { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(tt); tt = setTimeout(() => e.hidden = true, 3500); };
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && b.tagName !== 'FORM') A[b.dataset.act]?.(b); });
document.addEventListener('submit', e => { const f = e.target; if (f.dataset.act) { e.preventDefault(); A[f.dataset.act](f); } });
document.addEventListener('input', e => { const r = e.target.dataset.rep; if (r && E) { st().rep[r] = e.target.value; clearTimeout(document._s); document._s = setTimeout(save, 400); } });
document.addEventListener('change', e => { const c = e.target.dataset.chg; if (c === 'cible') { S.pref.cible = e.target.value; save(); } if (c === 'pdf' && e.target.files[0]) lirePdf(e.target.files[0]); if (c === 'imp' && e.target.files[0]) { lireImport(e.target.files[0]); e.target.value = ''; } if (c === 'heure' && e.target.value) { S.pref.heure = e.target.value; save(); } });
/* Courbe : le point le plus proche du doigt ou de la souris affiche sa valeur. */
const survol = e => { const c = e.target.closest?.('.courbe'); document.querySelectorAll('.courbe').forEach(x => { if (x !== c) lache(x); }); if (!c) return; const s = $('svg', c), r = s.getBoundingClientRect(), k = 340 / r.width, x = (e.clientX - r.left) * k, P = JSON.parse(c.dataset.pts), p = P.reduce((a, b) => Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a), v = $('.vis', c), l = $('.cur', c), b = $('.bulle', c); v.removeAttribute('hidden'); l.removeAttribute('hidden'); v.setAttribute('cx', p.x); v.setAttribute('cy', p.y); l.setAttribute('transform', `translate(${p.x} 0)`); b.hidden = false; b.innerHTML = `<b>${esc(p.t)}</b> ${esc(p.d)}`; b.style.left = Math.min(r.width - 70, Math.max(60, p.x / k)) + 'px'; };
const lache = c => { $('.bulle', c).hidden = true; $('.vis', c).setAttribute('hidden', ''); $('.cur', c).setAttribute('hidden', ''); };
document.addEventListener('pointermove', survol); document.addEventListener('pointerdown', survol);
/* Une seconde : chrono du quiz, de l'épreuve et de l'oral */
let dern = Date.now();
function tic() {
  const c = $('#chrono'); if (c && Q?.fin) { const r = (Q.fin - Date.now()) / 1000; c.textContent = mmss(Math.max(0, r)); if (r <= 0 && !Q.rep) { Q.it = null; Q.termine = true; Q.onEnd?.(Q); rendu(); } }
  const x = $('#xchrono'); if (x && E && st()?.etat === 'cours' && !st().pause) x.textContent = st().rest > 0 ? mmss(st().rest) : 'Temps écoulé';
  const o = $('#otemps'); if (o && O.t) { const s = (Date.now() - O.t) / 1000; o.textContent = mmss(s); o.classList.toggle('trop', s > 300); }
}
setInterval(() => { const n = Date.now(), d = (n - dern) / 1000; dern = n; if ($('#xchrono') && E && st()?.etat === 'cours' && !st().pause) { const s = st(), av = s.rest; s.rest = Math.max(0, s.rest - d); if (Math.floor(av / 10) !== Math.floor(s.rest / 10)) save(); if (av > 0 && s.rest === 0) toast('Le temps est écoulé. Termine ta phrase, puis passe à la correction.'); } tic(); }, 1000);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); INST = e; if (location.hash === '#/reglages') rendu(true); }); addEventListener('appinstalled', () => { INST = null; toast('L’application est installée.'); });
addEventListener('hashchange', () => rendu()); addEventListener('pagehide', save);
history.replaceState(null, '', location.pathname + location.search + '#/matieres'); /* on ouvre toujours sur les matières */
rendu();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) { const deja = !!navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js').catch(() => {}); navigator.serviceWorker.addEventListener('controllerchange', () => { if (!deja) return; MAJ = true; if (location.hash === '#/reglages') rendu(true); else toast('Une nouvelle version est prête. Ferme l’application, puis rouvre-la.'); }); }
