/* Données de l'élève (gardées sur l'appareil), niveaux, choix des questions, calendrier. */
const CLE = 'brevet-v1';
const VIDE = () => ({ seen: {}, log: [], err: {}, niv: {}, et: {}, exam: {}, notes: {}, diag: {}, plan: null, tour: { b: 0, m: 0 }, rep: [], pref: { cible: '', jours: [1, 3, 6], min: 30 }, seance: null, oral: {}, rev: {} });
let S = VIDE(), saveOK = true, alerteSauve = null; /* alerteSauve : prévient dès que la sauvegarde se bloque (app.js) */
try { S = { ...S, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch { saveOK = false; }
/* Un champ abîmé reprend sa valeur vide, sans bloquer l'application ni toucher aux autres. Les données d'origine sont copiées avant. */
{ const N = VIDE(), type = x => Array.isArray(x) ? 'l' : x === null ? 'n' : typeof x, faux = Object.keys(N).filter(k => type(S[k]) !== type(N[k]) && !(N[k] === null && type(S[k]) === 'object')); if (faux.length) { try { localStorage.setItem(CLE + '-abime', localStorage.getItem(CLE)); } catch { /* pas de place */ } faux.forEach(k => { S[k] = N[k]; }); } }
/* Une mise à jour garde toujours la même clé et les mêmes champs. Par prudence, on copie les données avant la première écriture de la version 2. */
if (saveOK && !S.ver) { try { const v = localStorage.getItem(CLE); if (v) localStorage.setItem(CLE + '-copie', v); } catch { /* pas de place : les données d'origine restent en place */ } S.ver = 2; }
const save = () => { if (S.log.length > 4000) S.log = S.log.slice(-4000); try { localStorage.setItem(CLE, JSON.stringify(S)); saveOK = true; } catch { const avant = saveOK; saveOK = false; if (avant) alerteSauve?.(); } };

/* Index des chapitres */
const CH = {};
for (const m in MATIERES) for (const [t, l] of MATIERES[m].themes) for (const [id, nom] of l) CH[id] = { id, nom, mat: m, theme: t };
const chMat = m => Object.values(CH).filter(c => c.mat === m);
const vus = m => Object.values(CH).filter(c => S.seen[c.id] && (!m || c.mat === m));
const vusOK = m => vus(m).filter(c => CONTENU[c.id]);
const PRINC = ['maths', 'fr', 'svt'], AUTRES = ['hg', 'emc', 'pc', 'techno'], MATS = [...PRINC, ...AUTRES];
const nomBas = m => ({ svt: 'SVT', emc: 'EMC' })[m] || MATIERES[m].nom.toLowerCase();
/* Part du programme déjà vue : un compte de chapitres, à ne pas confondre avec la maîtrise. */
const partVue = m => { const t = m ? chMat(m).length : Object.keys(CH).length; return Math.round(vus(m).length / t * 100); };
/* « Révisé » : un chapitre vu, avec au moins quatre réponses. C'est cette part que montrent les barres, jamais les cases cochées. */
const revises = m => { const k = {}; S.log.forEach(l => { k[l.c] = (k[l.c] || 0) + 1; }); return vusOK(m).filter(c => k[c.id] >= 4).length; };
const aEvaluer = () => MATS.filter(m => !S.diag[m] && vusOK(m).length);
/* Chapitres cochés après l'évaluation de la matière, sans aucune réponse pour l'instant. */
const nouveaux = m => vusOK(m).filter(c => S.diag[c.mat] && S.seen[c.id] > (S.diag[c.mat].t || 1) && !S.log.some(l => l.c === c.id));

/* Niveau adapté : deux réussites de suite font monter, deux erreurs de suite font redescendre. */
const nivDepart = m => { const v = S.notes[m]?.v; return v == null ? 1 : v < 10 ? 1 : 2; };
const niveau = id => S.niv[id]?.l || nivDepart(CH[id].mat);
const NOMNIV = ['', 'Découverte', 'Consolidation', 'Niveau brevet'];
function noter(it, score, src) {
  S.log.push({ d: Date.now(), c: it.ch, k: it.k, s: score, src, n: it.n || 0, ...(it.id ? { i: +it.id.split(':')[1] } : {}) });
  if (it.ch && CH[it.ch] && src !== 'exam') { const n = S.niv[it.ch] || { l: niveau(it.ch), s: 0 }; n.s = score >= .75 ? Math.max(1, n.s + 1) : score <= .25 ? Math.min(-1, n.s - 1) : 0; if (n.s >= 2 && n.l < 3) { n.l++; n.s = 0; } if (n.s <= -2 && n.l > 1) { n.l--; n.s = 0; } S.niv[it.ch] = n; }
  if (it.id) { /* Mes erreurs : retour le lendemain, puis 3 jours, puis 7 jours après */
    const e = S.err[it.id];
    if (score < .75) S.err[it.id] = { d: plusJours(jour(), 1), n: 0 };
    else if (e && score >= .75 && e.d <= jour()) { if (e.n >= 2) delete S.err[it.id]; else S.err[it.id] = { d: plusJours(jour(), [3, 7][e.n]), n: e.n + 1 }; }
  }
  if (score < (it.id ? .75 : .5)) garderRappel(it); else if (it.id && score >= .75) rappelsSus(it.ch);
  save();
}
/* Rappel du cours après une erreur : la ligne de la fiche la plus proche de la question, d'après les mots en commun.
   Sans ligne assez proche : l'indice de la question en sciences, sinon la question elle-même avec sa réponse. */
const OUTILS = new Set('avec dans pour plus sans cette sont être etre leur leurs elle elles nous vous tout tous toute toutes comme quand quel quelle quels quelles entre fait faire peut chaque meme aussi autre autres donc dont mais alors ainsi tres moins apres avant deux trois quatre question phrase texte reponse bonne quoi celle celui ceux lors vers sous est une des les par pas que qui sur aux son ses ont'.split(' '));
const motsDe = t => [...new Set((String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z]{3,}/g) || []).filter(m => !OUTILS.has(m)).map(m => m.length > 5 ? m.replace(/(es|s|e|x|ent|er|ee|ees)$/, '').slice(0, 7) : m.replace(/s$/, '')))];
function cleRappel(it) {
  const d = CONTENU[it.ch]; if (!d) return null; const L = [...d.e.map((t, i) => ['e' + i, t]), ['p', d.p]].map(([k, t]) => ({ k, m: motsDe(t) })), df = {}; L.forEach(l => l.m.forEach(m => { df[m] = (df[m] || 0) + 1; }));
  const B = motsDe(it.type === 'num' ? '' : it.bon), q = motsDe(it.q), x = motsDe(it.exp), n = m => (B.includes(m) ? 2 : 0) + (q.includes(m) ? 1 : 0) + (x.includes(m) ? 1 : 0);
  L.forEach(l => { l.s = l.m.reduce((a, m) => a + Math.log(1 + L.length / df[m]) * n(m), 0) / Math.sqrt(l.m.length + 4); }); L.sort((a, b) => b.s - a.s);
  const i = String(it.id || '').split(':')[1]; if (L[0].s >= 1.5) return L[0].k; if (it.g != null && INDICES.auto[it.g]) return 'a' + it.g; if (i && INDICES[it.ch]?.[i]) return 'i' + i; return i ? 'q' + i : it.rx || null;
}
/* Texte d'un rappel. « court » : sans la question, quand elle est déjà affichée. */
function texteRappel(ch, k, court) {
  const d = CONTENU[ch], n = +k.slice(1); if (!d) return ''; if (k === 'p') return d.p;
  if (k[0] === 'e') return d.e[n] || ''; if (k[0] === 'a') return INDICES.auto[n] || ''; if (k[0] === 'i') return INDICES[ch]?.[n] || '';
  if (k[0] === 'x') { const e = d.exos[n]; return !e || court ? '' : e[1] + '\n' + e[3]; }
  if (k[0] === 'q') { const x = court ? null : item(ch, n); return x ? x.q + '\n**' + x.bon + '**. ' + x.exp : ''; } return '';
}
/* Révisions : S.rev[chapitre][rappel] = { d: dernière erreur, n: nombre d'erreurs, q: questions ratées, ok: 1 si c'est su }. Un rappel n'est gardé qu'une fois. */
function garderRappel(it, d = Date.now()) {
  const k = cleRappel(it); if (!k) return null; const R = (S.rev[it.ch] ||= {}), e = R[k] ||= { d, n: 0, q: [] }; e.d = d; e.n++; delete e.ok;
  if (it.id) { const i = +it.id.split(':')[1]; if (!e.q.includes(i)) e.q.push(i); } return k;
}
/* Quand toutes les questions d'un rappel sont sorties de « Mes erreurs », il passe dans « Je sais ». */
const rappelsSus = ch => Object.values(S.rev[ch] || {}).forEach(e => { if (e.q.length && !e.q.some(i => S.err[ch + ':' + i])) e.ok = 1; });
/* Les erreurs déjà en attente, d'avant cette version, ont elles aussi leur rappel. */
const completerRappels = () => { let n = 0; Object.keys(S.err).forEach(id => { const [c, i] = id.split(':'); if (Object.values(S.rev[c] || {}).some(e => e.q.includes(+i))) return; const it = itemId(id); if (it && garderRappel(it, S.log.findLast?.(l => l.c === c && l.i === +i)?.d || Date.now())) n++; }); if (n) save(); };
const rappelsARevoir = m => Object.keys(S.rev).filter(c => CONTENU[c] && (!m || CH[c].mat === m)).reduce((a, c) => a + Object.entries(S.rev[c]).filter(([k, e]) => !e.ok && texteRappel(c, k)).length, 0);
const moy = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const matLog = m => S.log.filter(l => l.c && CH[l.c]?.mat === m);
const maitrise = id => { const a = S.log.filter(l => l.c === id).slice(-8); return a.length ? moy(a.map(l => l.s)) : null; };
const axe = (m, k) => { const a = matLog(m).filter(l => l.k === k); return { n: a.length, now: a.length >= 3 ? moy(a.slice(-12).map(l => l.s)) : null, dep: a.length >= 3 ? moy(a.slice(0, 5).map(l => l.s)) : null }; };
const palier = v => v == null ? ['Pas assez de réponses', 'x'] : v >= .8 ? ['Acquis', 'a'] : v >= .5 ? ['En bonne voie', 'b'] : ['À travailler', 'c'];

/* Questions */
/* Une question à valeurs variables est une fonction : elle donne de nouveaux nombres à chaque appel. */
const axeQ = q => q.k || q[0];
const item = (id, i) => { let q = CONTENU[id]?.qcm[i]; if (typeof q === 'function') q = q(); if (q?.multi) { const V = q.multi.filter(c => c[1]); return { id: id + ':' + i, ch: id, k: q[0], q: q[1], bon: V.map(c => c[0]).join(' ; '), choix: melange(q.multi), exp: V.map(c => c[0].replace(/\.$/, '') + ' : ' + c[2]).join('\n'), n: +NIVEAUX[id][i], type: 'multi' }; } return q && { id: id + ':' + i, ch: id, k: q[0], q: q[1], bon: q[2], choix: melange(q.slice(2, 6)), exp: q[6], n: +NIVEAUX[id][i], type: 'qcm' }; };
/* Plusieurs bonnes réponses : chaque case juste rapporte, chaque case fausse retire autant. Tout cocher ne suffit donc jamais. */
const pointsMulti = (choix, sel) => { const v = choix.filter(c => c[1]).length, j = sel.filter(i => choix[i][1]).length; return Math.max(0, 2 * j - sel.length) / v; };
const itemId = s => { const [c, i] = s.split(':'); return CONTENU[c] && !i.startsWith('e') ? item(c, +i) : null; };
const items = id => (CONTENU[id]?.qcm || []).map((_, i) => item(id, i));
const auto = (g) => { const [c, n, k, f] = g, [q, r, e, u] = f(); return { g: AUTOS.indexOf(g), ch: c, k, n, q, rep: r, exp: e, u, type: 'num' }; };
function autos(n, chs) { let l = AUTOS.filter(a => !chs || chs.includes(a[0])); if (!l.length) return []; const out = []; while (out.length < n) out.push(...melange(l)); return out.slice(0, n).map(auto); }
/* File adaptative : la question suivante est celle dont le niveau est le plus proche du niveau actuel du chapitre. */
function fileAdapt(chs, n) {
  /* Les questions jamais posées passent d'abord, puis les moins posées. À égalité, la plus proche du niveau actuel. */
  const deja = {}; S.log.forEach(l => { if (l.i != null) deja[l.c + ':' + l.i] = (deja[l.c + ':' + l.i] || 0) + 1; });
  let pool = chs.flatMap(items), faits = 0, tour = melange(chs);
  return () => { if (faits >= n || !pool.length) return null; tour = tour.filter(c => pool.some(p => p.ch === c)); const c = tour[faits % tour.length], l = niveau(c); const cand = melange(pool.filter(p => p.ch === c)).map(p => [p, (deja[p.id] || 0) * 10 + Math.abs(p.n - l)]).sort((a, b) => a[1] - b[1]).map(x => x[0]); const q = cand[0]; pool = pool.filter(p => p !== q); faits++; return q; };
}
/* Nombre de questions du chapitre jamais posées en série. */
const inedites = id => { const d = new Set(S.log.filter(l => l.c === id && l.i != null).map(l => l.i)); return CONTENU[id].qcm.filter((_, i) => !d.has(i)).length; };
/* Évaluation : on interroge en priorité trois axes encore peu connus (il faut 3 réponses pour placer un axe sur le radar), en variant les chapitres. */
function fileDiag(m, chs, n) {
  let pool = melange(chs.flatMap(items)), i = 0; const fois = {}, c0 = {}; matLog(m).forEach(l => { c0[l.k] = (c0[l.k] || 0) + 1; });
  const nq = k => pool.filter(p => p.k === k).length, ks = Object.keys(AXES[m]).filter(k => nq(k) >= 3).sort((a, b) => (c0[a] || 0) - (c0[b] || 0) || nq(b) - nq(a)).slice(0, 3);
  return () => {
    if (i >= n || !pool.length) return null; const k = ks[i % ks.length]; let c = pool.filter(p => p.k === k); if (!c.length) c = pool;
    const q = c.slice().sort((a, b) => (fois[a.ch] || 0) - (fois[b.ch] || 0) || Math.abs(a.n - niveau(a.ch)) - Math.abs(b.n - niveau(b.ch)))[0];
    fois[q.ch] = (fois[q.ch] || 0) + 1; pool = pool.filter(p => p !== q); i++; return q;
  };
}
const fileListe = l => { l = l.slice(); return () => l.shift() || null; };
const erreursDues = () => Object.keys(S.err).filter(i => S.err[i].d <= jour() && itemId(i));
/* Du chapitre le plus fragile au plus solide. Un chapitre jamais testé compte comme moyen. */
const priorite = m => { const r = {}; return vusOK(m).sort((a, b) => (r[a.id] ??= (maitrise(a.id) ?? .55) + Math.random() * .01) - (r[b.id] ??= (maitrise(b.id) ?? .55) + Math.random() * .01)); };

/* Calendrier : chapitres fragiles d'abord, matières alternées, reprise espacée, brevets blancs de plus en plus difficiles. */
const JOUR_BREVET = '2027-06-24', DROITE = plusJours(JOUR_BREVET, -42); /* dernière ligne droite : six semaines */
/* Un brevet blanc par semaine pendant cinq semaines, puis une semaine légère. */
const SEMAINES = [['b1/maths', 'b1/fr', 'b1/svt'], ['b2/maths', 'b2/fr', 'b2/svt'], ['b3/fr', 'b3/maths', 'b3/hg'], ['b4/maths', 'b3/svt', 'b3/pc'], ['b3/fr', 'b3/maths', 'b3/hg'], []];
function faireplan() {
  const { cible, jours, min } = S.pref, fin = cible && cible > jour() ? cible : JOUR_BREVET, par = min >= 45 ? 2 : 1, jrs = [];
  for (let d = jour(), i = 0; d < fin && i < 400; d = plusJours(d, 1), i++) if (jours.includes(new Date(d + 'T12:00').getDay())) jrs.push(d);
  /* À chaque tour, un chapitre de maths, de français et de SVT, puis un chapitre d'une autre matière. */
  const second = AUTRES.map(m => priorite(m).map(c => c.id)), sec = []; for (let i = 0; second.some(l => l[i]); i++) second.forEach(l => l[i] && sec.push(l[i]));
  const listes = [...PRINC.map(m => priorite(m).map(c => c.id)), sec], file = [];
  for (let i = 0; listes.some(l => l[i]); i++) listes.forEach(l => l[i] && file.push({ t: 'ch', id: l[i], p: maitrise(l[i]) }));
  const droite = fin === JOUR_BREVET, serre = droite ? jrs.filter(d => d >= DROITE) : []; if (droite) jrs.splice(jrs.length - serre.length);
  const items = [], reprises = []; let cpt = 0;
  const ex = (droite ? [['b1', .5]] : [['b1', .3], ['b2', .6], ['b3', .85]]).map(([b, f]) => [Math.floor(jrs.length * f), b]);
  const EP = b => b === 'b3' ? ['maths', 'fr', 'hg', 'svt', 'pc'] : ['maths', 'fr', 'svt'];
  jrs.forEach((d, i) => { for (let j = 0; j < par; j++) {
    cpt++; const b = !j && jrs.length > 8 && ex.find(e => i >= e[0] && i < e[0] + EP(e[1]).length);
    if (b) { items.push({ d, t: 'ep', id: b[1] + '/' + EP(b[1])[i - b[0]] }); continue; }
    if (cpt % 5 === 0) { items.push({ d, t: cpt % 10 ? 'auto' : 'err' }); continue; }
    const r = reprises.findIndex(r => r.d <= d);
    if (r >= 0 && (cpt % 3 === 0 || !file.length)) { items.push({ d, t: 'ch', id: reprises.splice(r, 1)[0].id, r: 1 }); continue; }
    const c = file.shift();
    if (c) { items.push({ d, t: 'ch', id: c.id }); reprises.push({ d: plusJours(d, c.p != null && c.p < .5 ? 5 : 14), id: c.id }); }
    else items.push({ d, t: i % 2 ? 'auto' : 'err' });
  } });
  /* Les six dernières semaines : une activité de plus par jour, un brevet blanc par semaine, les chapitres fragiles et les erreurs. */
  const pris = new Set(items.filter(p => p.t === 'ep').map(p => p.id)), fragiles = MATS.flatMap(m => priorite(m).slice(0, PRINC.includes(m) ? 4 : 1).map(c => c.id)), sem = {}; let fr = 0;
  serre.forEach(d => (sem[Math.min(5, Math.floor((new Date(d + 'T12:00') - new Date(DROITE + 'T12:00')) / 6048e5))] ||= []).push(d));
  for (const w in sem) { const eps = SEMAINES[w]; sem[w].forEach((d, k) => {
    const e = eps[k]; if (e) { const deja = pris.has(e) || S.exam[e]?.etat === 'fini'; pris.add(e); items.push({ d, t: 'ep', id: e, ...(deja ? { r: 1 } : {}) }); }
    for (let j = e ? 1 : 0; j < (w === '5' ? par : par + 1); j++) {
      cpt++; const c = cpt % 3 && (file.shift() || (fragiles.length && { id: fragiles[fr++ % fragiles.length], r: 1 }));
      items.push(c ? { d, t: 'ch', id: c.id, ...(c.r ? { r: 1 } : {}) } : { d, t: cpt % 2 ? 'err' : 'auto' });
    }
  }); }
  S.plan = { cree: Date.now(), fin, items, reste: file.length }; save();
}
/* Le programme vu change : on complète le calendrier sans toucher à ce qui est déjà fait. */
function majPlan() {
  const P = S.plan; if (!P) return; const j = jour();
  P.items = P.items.filter(p => p.t !== 'ch' || S.seen[p.id] || p.d < j || planFait(p));
  const max = (S.pref.min >= 45 ? 2 : 1) + 1, ds = {}; P.items.forEach(p => { if (p.d > j) ds[p.d] = (ds[p.d] || 0) + 1; });
  P.hors = 0;
  vusOK().filter(c => S.seen[c.id] > P.cree && !P.items.some(p => p.t === 'ch' && p.id === c.id)).forEach(c => {
    const d = Object.keys(ds).filter(d => ds[d] < max).sort()[0]; if (!d) { P.hors++; return; } ds[d]++; P.items.push({ d, t: 'ch', id: c.id, nv: 1 });
  });
  P.items.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
}
const planFait = p => p.ok || (p.t === 'ch' && S.log.some(l => l.c === p.id && jour(new Date(l.d)) === p.d)) || (p.t === 'ep' && S.exam[p.id]?.etat === 'fini' && (!p.r || jour(new Date(S.exam[p.id].fin || 0)) >= plusJours(p.d, -6))); /* une épreuve à refaire doit avoir été refaite récemment */

/* Notes d'un brevet blanc : barème officiel sur tout le sujet, puis seulement sur les chapitres vus. */
function noteExam(ep, st) {
  let a = 0, va = 0, vt = 0; ep.parts.forEach((p, i) => p.qs.forEach((q, j) => { const r = st.pts?.[i + '-' + j] ?? 0, vu = !q[5].length || q[5].some(c => S.seen[c]); a += r * q[1]; if (vu) { va += r * q[1]; vt += q[1]; } }));
  return { brut: a, n20: a / ep.sur * 20, vu20: vt ? va / vt * 20 : null, partVu: vt / ep.sur };
}
/* Dernière note de brevet blanc d'une matière, au barème officiel. L'EMC est notée avec l'histoire-géo. */
function derniereNote(m) {
  const id = m === 'emc' ? 'hg' : m, l = BREVETS.flatMap(b => b.epreuves.filter(e => e.id === id).map(e => ({ b, e, st: S.exam[b.id + '/' + e.id] }))).filter(x => x.st?.etat === 'fini').sort((a, b) => b.st.fin - a.st.fin)[0];
  return l ? { v: noteExam(l.e, l.st).n20, t: l.b.titre } : null;
}
/* « Je suis prête » : quatre conditions calculées sur ses résultats. Les seuils sont ceux de l'application. */
function pret(m) {
  const v = vusOK(m), L = matLog(m).slice(-20), r = moy(L.map(l => l.s)), nb75 = Math.ceil(v.length * .75);
  const tenus = v.filter(c => maitrise(c.id) >= .5).length, forts = v.filter(c => maitrise(c.id) != null && niveau(c.id) >= 2).length;
  const bb = derniereNote(m), col = S.notes[m === 'emc' ? 'hg' : m]?.v, note = bb ? bb.v : col ?? null, aEp = m !== 'techno';
  const C = [
    { ok: L.length >= 20 && r >= .8, t: 'Au moins 80 % de réussite sur mes 20 dernières réponses', s: L.length < 20 ? pl(L.length, 'réponse') + ' sur 20 pour l’instant' : Math.round(r * 100) + ' % aujourd’hui', h: 'reviser', a: 'Répondre à d’autres questions' },
    { ok: v.length > 0 && tenus >= nb75, t: 'Trois chapitres vus sur quatre en bonne voie', s: tenus + ' sur ' + v.length + ', il en faut ' + nb75, h: 'fiche/', a: 'Travailler le chapitre le plus fragile' },
    { ok: v.length > 0 && forts >= nb75, t: 'Trois chapitres vus sur quatre au niveau Consolidation ou Niveau brevet', s: forts + ' sur ' + v.length + ', il en faut ' + nb75, h: 'qcm/', a: 'Faire monter un chapitre de niveau' },
    { ok: note != null && note >= 12, t: 'Au moins 12 sur 20', s: bb ? nb(bb.v) + ' au brevet blanc « ' + bb.t + ' »' : col != null ? nb(col, 2) + ' de moyenne au collège' : 'pas encore de note', h: aEp ? 'brevet' : 'profil', a: aEp ? 'Faire un brevet blanc' : 'Ajouter ma moyenne' }];
  const n = C.filter(c => c.ok).length, x = priorite(m), fr = x[0], bas = x.find(c => niveau(c.id) < 2) || fr;
  if (fr) { C[1].h += fr.id; C[2].h += bas.id; }
  const e = !v.length || !matLog(m).length ? 0 : n === 4 ? 3 : n >= 2 ? 2 : 1;
  return { C, n, e, nom: ['Pas commencé', 'En route', 'Presque prête', 'Je suis prête'][e] };
}
/* Courbe : à la fin de chaque jour travaillé, réussite moyenne sur les 20 dernières réponses de la matière. */
function progression(m) {
  const L = matLog(m), out = []; L.forEach((l, i) => { const d = jour(new Date(l.d)), a = L.slice(Math.max(0, i - 19), i + 1), p = { d, v: moy(a.map(x => x.s)) * 100, n: a.length }; if (out.length && out[out.length - 1].d === d) out[out.length - 1] = p; else out.push(p); });
  return out;
}
/* Lecture d'un bulletin : cherche une matière puis la première moyenne sur la même ligne ou juste après. */
const NOMS = { maths: /math/i, fr: /fran[cç]ais/i, svt: /s\.?\s?v\.?\s?t\b|sciences?\s+(de\s+la\s+)?vie/i, hg: /hist/i, pc: /phys/i, techno: /techno/i, gen: /moyenne\s+g[ée]n[ée]rale/i };
const NOMMAT = { maths: 'Maths', fr: 'Français', svt: 'SVT', hg: 'Histoire-géo', pc: 'Physique-chimie', techno: 'Technologie', gen: 'Moyenne générale' };
function lireBulletin(txt) {
  const L = txt.split(/\n+/).map(s => s.trim()).filter(Boolean), out = {};
  L.forEach((l, i) => { for (const m in NOMS) if (out[m] == null && NOMS[m].test(l)) for (let j = i; j < Math.min(i + 3, L.length); j++) { if (j > i && Object.values(NOMS).some(r => r.test(L[j]))) break; const v = L[j].match(/(?<![\d/.,])(\d{1,2}[.,]\d{1,2})(?![\d/])/); if (v && +v[1].replace(',', '.') <= 20) { out[m] = +v[1].replace(',', '.'); break; } } });
  return out;
}
