/* Navigation, événements, chronomètres, installation. */
const TABS = [['matieres', 'Matières', 'list'], ['reviser', 'Réviser', 'book'], ['autrement', 'Autrement', 'bulb'], ['videos', 'Vidéos', 'lire'], ['brevet', 'Brevet', 'clock'], ['progres', 'Progrès', 'bars'], ['reglages', 'Réglages', 'gear']];
const DE = { flash: 'reviser', quiz: 'reviser', ch: 'reviser', fiche: 'reviser', qcm: 'reviser', exos: 'reviser', seance: 'reviser', erreurs: 'autrement', automatismes: 'autrement', intensif: 'autrement', calendrier: 'autrement', methode: 'autrement', oral: 'autrement', jeu: 'autrement', evaluation: 'matieres', evaluer: 'matieres', nouveau: 'matieres', mini: 'matieres', schema: 'autrement', schemas: 'autrement', semaine: 'progres', matiere: 'matieres', aide: 'reglages', tuto: 'reglages', epreuve: 'brevet', profil: 'progres' };
function aller(h, remplace) { const u = '#/' + h; if (location.hash === u) return rendu(); if (remplace) { history.replaceState(null, '', u); rendu(); } else location.hash = u; }
/* Ce qui est resté en route : une série de questions (gardée tant que l'app est ouverte) ou une épreuve (gardée sur l'appareil). */
const LANCE = ['mini', 'flash', 'qcm', 'erreurs', 'evaluation', 'automatismes'];
let SERIE = null;
/* Une série interrompue par un rechargement de la page est gardée à part, puis proposée dans le bandeau « en pause ». */
const CLE_SERIE = CLE + '-serie';
function garderSerie() {
  const q = Q && Q.it && !Q.termine ? Q : SERIE;
  try {
    if (!q) return localStorage.removeItem(CLE_SERIE);
    const max = q.total ? q.total - q.i : 60, suite = [], orig = q.next; while (suite.length < max) { const it = orig(); if (!it) break; suite.push(it); }
    q.next = () => suite.shift() || (q.total ? null : orig()); /* l'ordre des questions suivantes est fixé à partir d'ici */
    localStorage.setItem(CLE_SERIE, JSON.stringify({ ...q, suite, le: Date.now(), reste: q === Q && q.fin ? Math.max(1000, q.fin - Date.now()) : q.reste }));
  } catch { /* pas de place : la série reste en mémoire */ }
}
function retrouverSerie() {
  try {
    const q = JSON.parse(localStorage.getItem(CLE_SERIE) || 'null'); localStorage.removeItem(CLE_SERIE); if (!q?.it || !CH[q.it.ch] || Date.now() - q.le > 7 * 864e5) return;
    const [r, ...a] = String(q.route || '').split('/'); capte = {}; try { if (r === 'mission') A.mission(); else if (['qcm', 'flash', 'evaluation', 'automatismes'].includes(r)) V[r](...a.map(decodeURIComponent)); } finally { const o = capte.o; capte = null; if (o) for (const k in o) if (typeof o[k] === 'function') q[k] = o[k]; }
    const suite = q.suite, orig = q.next; delete q.suite; q.next = () => suite.shift() || (q.total ? null : orig?.() || null); SERIE = q;
  } catch { /* série illisible : on l'oublie */ }
}
alerteSauve = () => toast('Attention : tes réponses ne sont plus enregistrées sur cet appareil. Ouvre Réglages.', 9000);
const enCours = () => Object.keys(S.exam).filter(k => S.exam[k].etat === 'cours' && trouveEp(k)[1]);
function reprises(nom) {
  if (['quiz', 'epreuve', 'tuto', 'import'].includes(nom)) return '';
  const k = ['matieres', 'reviser', 'autrement', 'brevet'].includes(nom) && enCours()[0], [br, ep] = k ? trouveEp(k) : [], carte = (t, s, a) => `<section class="card reprise"><p><b>${t}</b><br>${s}</p><div class="row wrap">${a}</div></section>`;
  return (saveOK ? '' : carte('Tes réponses ne sont plus enregistrées', 'La mémoire de cet appareil est pleine ou bloquée. Libère de la place, et garde une copie de tes progrès avant de fermer l’application.', '<a class="btn" href="#/reglages/copie">Garder une copie</a>')) + (SERIE ? carte(SERIE.titre + ' en pause', SERIE.total ? `Question ${SERIE.i} sur ${SERIE.total}.` : pl(SERIE.res.length, 'réponse donnée', 'réponses données') + '.', '<button class="btn" data-act="serie">Reprendre ma série</button><button class="lienb" data-act="seriefin">Arrêter</button>') : '') + (ep ? carte(ep.titre + ' en pause', `${br.titre}. Il te reste ${mmss(S.exam[k].rest)}.`, `<button class="btn" data-act="reprex" data-k="${k}">Reprendre mon épreuve</button>`) : '');
}
A.serie = () => { if (!SERIE) return; Q = SERIE; SERIE = null; if (Q.fin) Q.fin = Date.now() + Q.reste; aller('quiz'); };
A.seriefin = () => { SERIE = null; rendu(true); };
A.reprex = e => { S.exam[e.dataset.k].pause = 0; save(); aller('epreuve/' + e.dataset.k); };
function rendu(garde) {
  const [r, ...a] = location.hash.replace(/^#\/?/, '').split('/'), nom = V[r] ? r : 'matieres';
  const lance = LANCE.includes(nom) && (nom === 'automatismes' ? !!a[0] : nom !== 'erreurs' || !!a[0] || erreursDues().length > 0); /* ces deux pages ont aussi un simple menu */
  if (nom !== 'quiz' && Q && !garde && !Q.termine && Q.it && !lance) { SERIE = Q; if (Q.fin) Q.reste = Math.max(1000, Q.fin - Date.now()); }
  if (nom !== 'quiz' && Q && !garde) { if (Q.termine || !lance) Q = null; }
  if (nom !== 'epreuve') taire(); if (R0) couper(); if (nom !== 'reglages') O.raz = O.ann = 0; if (nom !== 'import') O.rmp = 0; if (nom !== 'epreuve' && E && st()?.etat === 'cours' && !st().pause) { st().pause = 1; save(); } if (nom !== 'oral') O.t = null; if (nom !== 'nouveau') O.nv = null; if (nom !== 'schema') Z = null;
  const v = V[nom](...a.map(decodeURIComponent)); if (!v) return; /* la vue a redirigé */
  const app = $('#app'), y = scrollY, ouverts = garde ? [...app.querySelectorAll('details')].map(d => d.open) : null;
  app.className = 'c-' + v.c; const tab = v.tab || DE[nom] || nom;
  app.innerHTML = v.haut + `<main id="contenu">${reprises(nom)}${aidePage(nom)}${v.h}</main>`;
  if (ouverts) app.querySelectorAll('details').forEach((d, i) => { if (ouverts[i] != null) d.open = ouverts[i]; });
  document.body.classList.toggle('seul', (nom === 'quiz' && !!Q?.it) || nom === 'exos' && !!X || (nom === 'epreuve' && !!E && st()?.etat === 'cours'));
  placerBarre();
  $('#nav').innerHTML = `<span class="logo">${baghera(64)}<b>Objectif brevet</b></span>` + TABS.map(([h, t, i]) => `<a href="#/${h}" ${h === tab ? 'aria-current="page"' : ''}><span>${ic(i)}</span>${t}</a>`).join('');
  document.title = ($('h1', app)?.textContent || 'Révisions') + ' · Objectif brevet';
  const on = $('.onglet[aria-current]'); if (on) on.parentElement.scrollLeft = on.offsetLeft - 60;
  if (garde) scrollTo(0, y); else { scrollTo(0, 0); const h = $('h1', app); if (h && document.activeElement !== document.body) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  if (!garde && AIDES[nom] && S.pref.aidevu?.[nom] == null) { (S.pref.aidevu ||= {})[nom] = 1; save(); } /* l'aide s'ouvre seule la première fois, puis reste repliée */
  tic(); barreVoix(); lectureAuto(nom);
}
let tt; const toast = (t, ms = 3500) => { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(tt); tt = setTimeout(() => e.hidden = true, ms); };
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && b.tagName !== 'FORM') A[b.dataset.act]?.(b); });
document.addEventListener('submit', e => { const f = e.target; if (f.dataset.act) { e.preventDefault(); A[f.dataset.act](f); } });
document.addEventListener('input', e => { const r = e.target.dataset.rep; if (r && E) { st().rep[r] = e.target.value; clearTimeout(document._s); document._s = setTimeout(save, 400); } const o = e.target.dataset.oral; if (o) { S.oral[o] = e.target.value.slice(0, 200); clearTimeout(document._s); document._s = setTimeout(save, 400); } });
document.addEventListener('focusout', e => { if (e.target.dataset?.rep && E) save(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); garderSerie(); } else try { localStorage.removeItem(CLE_SERIE); } catch { /* stockage bloqué */ } });
document.addEventListener('change', e => { const c = e.target.dataset.chg; if (c === 'cible') { S.pref.cible = e.target.value; save(); } if (c === 'pdf' && e.target.files[0]) lirePdf(e.target.files[0]); if (c === 'imp' && e.target.files[0]) { lireImport(e.target.files[0]); e.target.value = ''; } if (c === 'heure' && e.target.value) { S.pref.heure = e.target.value; save(); } });
/* Courbe : le point le plus proche du doigt ou de la souris affiche sa valeur. */
const survol = e => { if (!$('.courbe')) return; const c = e.target.closest?.('.courbe'); document.querySelectorAll('.courbe').forEach(x => { if (x !== c) lache(x); }); if (!c) return; const s = $('svg', c), r = s.getBoundingClientRect(), k = 340 / r.width, x = (e.clientX - r.left) * k, P = JSON.parse(c.dataset.pts), p = P.reduce((a, b) => Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a), v = $('.vis', c), l = $('.cur', c), b = $('.bulle', c); v.removeAttribute('hidden'); l.removeAttribute('hidden'); v.setAttribute('cx', p.x); v.setAttribute('cy', p.y); l.setAttribute('transform', `translate(${p.x} 0)`); b.hidden = false; b.innerHTML = `<b>${esc(p.t)}</b> ${esc(p.d)}`; b.style.left = Math.min(r.width - 70, Math.max(60, p.x / k)) + 'px'; };
const lache = c => { $('.bulle', c).hidden = true; $('.vis', c).setAttribute('hidden', ''); $('.cur', c).setAttribute('hidden', ''); };
document.addEventListener('pointermove', survol); document.addEventListener('pointerdown', survol);
/* Clavier d'ordinateur : A, B, C, D ou 1, 2, 3, 4 pour répondre à un QCM. Entrée passe à la suite. */
document.addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.closest?.('input,textarea,select,dialog') || !Q?.it || Q.rep || Q.it.type !== 'qcm') return; const k = e.key.toLowerCase(), i = Math.max('abcd'.indexOf(k), '1234'.indexOf(k)), b = i >= 0 && k.length === 1 && document.querySelectorAll('.choix button')[i]; if (b) { e.preventDefault(); b.click(); } });
/* Barre de symboles : le clavier du téléphone reste ouvert et le signe s'ajoute à l'endroit du curseur. */
document.addEventListener('pointerdown', e => { if (e.target.closest('.symb button')) e.preventDefault(); });
A.symb = b => { const c = b.closest('form,.q')?.querySelector('input'); if (!c || c.disabled) return; if (document.activeElement !== c) c.focus({ preventScroll: true }); c.setRangeText(b.dataset.s, c.selectionStart, c.selectionEnd, 'end'); c.dispatchEvent(new Event('input', { bubbles: true })); };
/* Une seconde : chrono du quiz, de l'épreuve et de l'oral */
let dern = Date.now();
function tic() {
  const c = $('#chrono'); if (c && Q?.fin) { const r = (Q.fin - Date.now()) / 1000; c.textContent = mmss(Math.max(0, r)); if (r <= 0 && !Q.rep) { Q.it = null; Q.termine = true; Q.onEnd?.(Q); rendu(); } }
  const x = $('#xchrono'); if (x && E && st()?.etat === 'cours' && !st().pause) x.textContent = st().rest > 0 ? mmss(st().rest) : 'Temps écoulé';
  const o = $('#otemps'); if (o && O.t) { const s = (Date.now() - O.t) / 1000; o.textContent = mmss(s); o.classList.toggle('trop', s > 300); }
}
setInterval(() => { const n = Date.now(), d = (n - dern) / 1000; dern = n; if ($('#xchrono') && E && st()?.etat === 'cours' && !st().pause) { const s = st(), av = s.rest; s.rest = Math.max(0, s.rest - d); if (Math.floor(av / 10) !== Math.floor(s.rest / 10)) save(); if (av > 0 && s.rest === 0) toast('Le temps est écoulé. Termine ta phrase, puis passe à la correction.'); } tic(); }, 1000);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); INST = e; if (location.hash === '#/reglages') rendu(true); }); addEventListener('appinstalled', () => { INST = null; toast('L’application est installée.'); });
addEventListener('hashchange', () => rendu()); addEventListener('pagehide', () => { save(); garderSerie(); });
history.replaceState(null, '', location.pathname + location.search + '#/matieres'); /* on ouvre toujours sur les matières */
enCours().forEach(k => { S.exam[k].pause = 1; }); /* une épreuve interrompue attend qu'on la reprenne */
retrouverSerie();
rendu();
{ const o = $('#ouv'); if (o) { o.onclick = () => o.remove(); o.addEventListener('animationend', () => o.remove()); } } /* écran d'ouverture : une seconde et demie, ou un appui pour passer */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) { const deja = !!navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js').catch(() => {}); navigator.serviceWorker.addEventListener('controllerchange', () => { if (!deja) return; MAJ = true; if (location.hash === '#/reglages') rendu(true); else toast('Une nouvelle version est prête. Ferme l’application, puis rouvre-la.'); }); }
