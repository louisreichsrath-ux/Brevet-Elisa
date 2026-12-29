/* Activités en pause : séries de questions, exercices, schémas, mini-jeux, séance et brevets blancs.
   Elles sont gardées sur l'appareil, à part des progrès (qui, eux, sont enregistrés à chaque réponse). */
const CLE_P = CLE + '-pauses', MAXP = 6, VIEP = 30 * 864e5;
let PAUSES = { series: [], exos: {}, sch: {}, jeu: {} };
const exoEntame = x => !!(x && (x.i > 0 || x.r || ((x.v || '') + (x.br || '')).trim())), schEntame = z => !!z && (Object.keys(z.ok).length + Object.keys(z.err).length > 0) && Object.keys(z.ok).length < SCHEMAS[z.n][4].length, jeuEntame = j => !!j && !j.fini && !j.vu && j.r == null && !j.n?.includes(j.but) && (j.serie > 0 || j.o?.length > 0 || j.hist?.length > 0);
/* L'ordre des questions suivantes est fixé au moment de la pause, pour pouvoir le garder. */
function figer(q) { if (q.suite) return; const max = q.total ? q.total - q.i : 40, orig = q.next, l = []; while (l.length < max) { const it = orig(); if (!it) break; l.push(it); } q.suite = l; q.next = () => q.suite.shift() || (q.total ? null : orig?.() || null); }
function pauser() { /* la série affichée passe en pause si au moins une réponse a été donnée */
  if (!Q?.it || Q.termine || !Q.res.length) return; if (Q.fin) Q.reste = Math.max(1000, Q.fin - Date.now()); figer(Q); Q.le = Date.now(); PAUSES.series = [Q, ...PAUSES.series.filter(s => s !== Q)].slice(0, MAXP);
}
function reprendreSerie(q, remplace) { PAUSES.series = PAUSES.series.filter(s => s !== q); Q = q; if (Q.fin) Q.fin = Date.now() + Q.reste; aller('quiz', remplace); }
function garderPauses(avecQ) {
  const f = (o, ok) => Object.fromEntries(Object.entries(o).filter(([, v]) => ok(v))); let s = PAUSES.series;
  if (avecQ && Q?.it && !Q.termine && Q.res.length) { figer(Q); s = [{ ...Q, le: Date.now(), reste: Q.fin ? Math.max(1000, Q.fin - Date.now()) : 0 }, ...s]; }
  const d = { series: s, exos: f(PAUSES.exos, exoEntame), sch: f(PAUSES.sch, schEntame), jeu: f(PAUSES.jeu, jeuEntame) };
  try { if (s.length || [d.exos, d.sch, d.jeu].some(o => Object.keys(o).length)) localStorage.setItem(CLE_P, JSON.stringify(d)); else localStorage.removeItem(CLE_P); } catch { /* pas de place : les pauses restent en mémoire */ }
}
const viderPauses = () => { PAUSES = { series: [], exos: {}, sch: {}, jeu: {} }; try { [CLE_P, CLE + '-serie'].forEach(k => localStorage.removeItem(k)); } catch { /* stockage bloqué */ } };
function ranimer(q) { /* après une fermeture, on retrouve les fonctions de la série en repassant par sa page d'origine */
  if (!q?.it || !CH[q.it.ch] || !Array.isArray(q.res) || !Array.isArray(q.suite) || Date.now() - q.le > VIEP) return null;
  const [r, ...a] = String(q.route || '').split('/'); capte = {}; try { if (r === 'mission') A.mission(); else if (['qcm', 'flash', 'evaluation', 'automatismes'].includes(r)) V[r](...a.map(decodeURIComponent)); } catch { /* la page a changé : la série continue sans elle */ } finally { const o = capte.o; capte = null; if (o) for (const k in o) if (typeof o[k] === 'function') q[k] = o[k]; }
  const orig = q.next; q.next = () => q.suite.shift() || (q.total ? null : orig?.() || null); return q;
}
function retrouverPauses() {
  const lire = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } }, d = lire(CLE_P) || {}, av = lire(CLE + '-serie'), frais = v => v && Date.now() - (v.le || 0) < VIEP;
  const pour = (o, f) => Object.entries(o || {}).forEach(([k, v]) => { try { if (frais(v)) f(k, v); } catch { /* illisible : on l'oublie */ } });
  try { PAUSES.series = [av, ...(d.series || [])].filter(Boolean).map(q => { try { return ranimer(q); } catch { return null; } }).filter(Boolean).slice(0, MAXP); } catch { PAUSES.series = []; }
  pour(d.exos, (k, x) => { if (CONTENU[k]?.exos[x.i] && x.id === k) PAUSES.exos[k] = x; });
  pour(d.sch, (k, z) => { if (SCHEMAS[k]?.[2] === z.t && z.n === +k && z.ch && SCHEMAS[k][4].every(p => z.ch.includes(p[2]))) PAUSES.sch[k] = z; });
  pour(d.jeu, (k, j) => { if (!JEUX[k] || j.k !== k) return; if (k === 'ordre') { const x = ORDRES.find(o => JSON.stringify(o) === JSON.stringify(j.x)), m = l => l.map(e => x[2].find(y => y[0] === e[0])); if (!x) return; j = { ...j, x, c: m(j.c), o: m(j.o) }; } if (k === 'intrus') { const x = INTRUS.find(o => o.ex === j.x.ex), c = x && j.c.map(e => [...x.l, x.x].find(y => y.a === e.a)); if (!x || c.some(e => !e)) return; j = { ...j, x, c }; } PAUSES.jeu[k] = j; });
  try { localStorage.removeItem(CLE + '-serie'); } catch { /* stockage bloqué */ }
}

/* Cartes « en pause » : la plus récente en entier, les autres repliées. */
const enCours = () => Object.keys(S.exam).filter(k => S.exam[k].etat === 'cours' && trouveEp(k)[1]);
function listePauses() {
  const b = (act, k, t) => `<button class="btn" data-act="${act}" data-k="${esc(k)}">${t}</button>`, stop = (q, k) => `<button class="lienb" data-act="pstop" data-q="${q}" data-k="${esc(k)}">Arrêter</button>`, L = [];
  PAUSES.series.forEach((q, i) => L.push({ le: q.le, fort: 1, t: q.titre + (q.src === 'qcm' && CH[q.route.split('/')[1]] ? ' : ' + CH[q.route.split('/')[1]].nom : ''), s: q.total ? `Question ${q.i} sur ${q.total}.` : pl(q.res.length, 'réponse donnée', 'réponses données') + (q.fin ? `, il te reste ${mmss(q.reste / 1000)}.` : '.'), a: b('serie', i, 'Reprendre ma série') + stop('series', i) }));
  Object.values(PAUSES.exos).filter(exoEntame).forEach(x => L.push({ le: x.le, t: 'Exercices : ' + CH[x.id].nom, s: `Exercice ${x.i + 1} sur ${CONTENU[x.id].exos.length}.`, a: lien('exos/' + x.id, 'Reprendre mes exercices') + stop('exos', x.id) }));
  Object.values(PAUSES.sch).filter(schEntame).forEach(z => L.push({ le: z.le, t: 'Schéma : ' + SCHEMAS[z.n][2], s: `${pl(Object.keys(z.ok).length, 'légende placée', 'légendes placées')} sur ${SCHEMAS[z.n][4].length}.`, a: lien('schema/' + z.n, 'Reprendre mon schéma') + stop('sch', z.n) }));
  if (S.seance) { const s = S.seance, pas = s.chs.flatMap(c => ETAPES.map(x => S.et[c]?.[x[0]])).concat(s.met ? [s.metok] : []), n = pas.filter(Boolean).length; if (n < pas.length) L.push({ le: s.d, t: 'Séance de ' + duree(s.min), s: `${pl(n, 'étape faite', 'étapes faites')} sur ${pas.length}.`, a: lien('seance', 'Reprendre ma séance') + stop('seance', '') }); }
  Object.keys(S.exam).forEach(k => { const [br, ep] = trouveEp(k), e = S.exam[k]; if (!ep) return; if (e.etat === 'cours') L.push({ le: Infinity, fort: 1, t: ep.titre, s: `${br.titre}. Il te reste ${mmss(e.rest)}.`, a: b('reprex', k, 'Reprendre mon épreuve') }); if (e.etat === 'corr') L.push({ le: 0, t: 'Correction : ' + ep.titre, s: `${br.titre}. Il te reste des points à choisir.`, a: lien('epreuve/' + k, 'Reprendre ma correction') }); });
  return L.sort((x, y) => y.le - x.le || 0).map(x => ({ ...x, fort: x.fort || Date.now() - x.le < 2 * 864e5 }));
}
const pauseVive = () => listePauses().some(x => x.fort); /* une carte « Reprendre » est déjà en haut de la page */
function reprises(nom) {
  if (['quiz', 'epreuve', 'tuto', 'import', 'exos', 'schema', 'jeu'].includes(nom)) return '';
  const carte = (t, s, a) => `<section class="card reprise"><p><b>${t}</b><br>${s}</p><div class="row wrap">${a}</div></section>`, entete = ['matieres', 'reviser', 'autrement', 'brevet'].includes(nom);
  const L = entete ? listePauses() : PAUSES.series.length && nom !== 'seance' ? listePauses().filter(x => x.a.includes('data-act="serie"')).slice(0, 1) : [], une = L.find(x => x.fort), R = L.filter(x => x !== une);
  return (saveOK ? '' : carte('Tes réponses ne sont plus enregistrées', 'La mémoire de cet appareil est pleine ou bloquée. Libère de la place, et garde une copie de tes progrès avant de fermer l’application.', '<a class="btn" href="#/reglages/copie">Garder une copie</a>')) + (une ? carte('En pause. ' + une.t, une.s, une.a) : '')
    + (R.length ? `<details class="card reprise autres"><summary>${R.length} ${une ? (R.length > 1 ? 'autres activités' : 'autre activité') : R.length > 1 ? 'activités' : 'activité'} en pause</summary>${R.map(x => `<div class="une"><p><b>${x.t}</b><br>${x.s}</p><div class="row wrap">${x.a}</div></div>`).join('')}</details>` : '');
}
A.serie = e => { const q = PAUSES.series[+e.dataset.k || 0]; if (q) reprendreSerie(q); };
A.pstop = e => { const { q, k } = e.dataset; if (q === 'series') PAUSES.series.splice(+k, 1); else if (q === 'seance') { S.seance = null; save(); } else { delete PAUSES[q][k]; if (q === 'exos') X = null; } garderPauses(); rendu(true); };
A.reprex = e => { S.exam[e.dataset.k].pause = 0; save(); aller('epreuve/' + e.dataset.k); };
/* Le texte commencé dans un exercice est gardé lui aussi. */
document.addEventListener('input', e => { if (e.target.id === 'br') { if (location.hash.startsWith('#/exos/')) { if (X) { X.br = e.target.value; X.le = Date.now(); } } else if (Q?.it) Q.it.br = e.target.value; return; } if (!X || !e.target.matches('#txt,form[data-act=exo] #rep')) return; if (X.r) X.r.v = e.target.value; else X.v = e.target.value; X.le = Date.now(); });
