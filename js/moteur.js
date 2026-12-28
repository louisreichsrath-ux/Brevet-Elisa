/* Données de l'élève (gardées sur l'appareil), niveaux, choix des questions, calendrier. */
const CLE = 'brevet-v1';
const VIDE = () => ({ seen: {}, log: [], err: {}, niv: {}, et: {}, exam: {}, notes: {}, diag: {}, plan: null, tour: { b: 0, m: 0 }, rep: [], pref: { cible: '', jours: [1, 3, 6], min: 30 }, seance: null, oral: {} });
let S = VIDE(), saveOK = true;
try { S = { ...S, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch { saveOK = false; }
const save = () => { if (S.log.length > 4000) S.log = S.log.slice(-4000); try { localStorage.setItem(CLE, JSON.stringify(S)); saveOK = true; } catch { saveOK = false; } };

/* Index des chapitres */
const CH = {};
for (const m in MATIERES) for (const [t, l] of MATIERES[m].themes) for (const [id, nom] of l) CH[id] = { id, nom, mat: m, theme: t };
const chMat = m => Object.values(CH).filter(c => c.mat === m);
const vus = m => Object.values(CH).filter(c => S.seen[c.id] && (!m || c.mat === m));
const vusOK = m => vus(m).filter(c => CONTENU[c.id]);
const PRINC = ['maths', 'fr', 'svt'];

/* Niveau adapté : deux réussites de suite font monter, deux erreurs de suite font redescendre. */
const nivDepart = m => { const v = S.notes[m]?.v; return v == null ? 1 : v < 10 ? 1 : 2; };
const niveau = id => S.niv[id]?.l || nivDepart(CH[id].mat);
const NOMNIV = ['', 'Découverte', 'Consolidation', 'Niveau brevet'];
function noter(it, score, src) {
  S.log.push({ d: Date.now(), c: it.ch, k: it.k, s: score, src });
  if (it.ch && CH[it.ch] && src !== 'exam') { const n = S.niv[it.ch] || { l: niveau(it.ch), s: 0 }; n.s = score >= .75 ? Math.max(1, n.s + 1) : score <= .25 ? Math.min(-1, n.s - 1) : 0; if (n.s >= 2 && n.l < 3) { n.l++; n.s = 0; } if (n.s <= -2 && n.l > 1) { n.l--; n.s = 0; } S.niv[it.ch] = n; }
  if (it.id) { /* Mes erreurs : retour le lendemain, puis 3 jours, puis 7 jours après */
    const e = S.err[it.id];
    if (score < .5) S.err[it.id] = { d: plusJours(jour(), 1), n: 0 };
    else if (e && score >= .75 && e.d <= jour()) { if (e.n >= 2) delete S.err[it.id]; else S.err[it.id] = { d: plusJours(jour(), [3, 7][e.n]), n: e.n + 1 }; }
  }
  save();
}
const moy = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const matLog = m => S.log.filter(l => l.c && CH[l.c]?.mat === m);
const maitrise = id => { const a = S.log.filter(l => l.c === id).slice(-8); return a.length ? moy(a.map(l => l.s)) : null; };
const axe = (m, k) => { const a = matLog(m).filter(l => l.k === k); return { n: a.length, now: a.length >= 3 ? moy(a.slice(-12).map(l => l.s)) : null, dep: a.length >= 3 ? moy(a.slice(0, 5).map(l => l.s)) : null }; };
const palier = v => v == null ? ['Pas assez de réponses', 'x'] : v >= .8 ? ['Acquis', 'a'] : v >= .5 ? ['En bonne voie', 'b'] : ['À travailler', 'c'];

/* Questions */
const item = (id, i) => { const q = CONTENU[id]?.qcm[i]; return q && { id: id + ':' + i, ch: id, k: q[0], q: q[1], bon: q[2], choix: melange(q.slice(2, 6)), exp: q[6], n: +NIVEAUX[id][i], type: 'qcm' }; };
const itemId = s => { const [c, i] = s.split(':'); return CONTENU[c] && !i.startsWith('e') ? item(c, +i) : null; };
const items = id => (CONTENU[id]?.qcm || []).map((_, i) => item(id, i));
const auto = (g) => { const [c, n, k, f] = g, [q, r, e, u] = f(); return { ch: c, k, n, q, rep: r, exp: e, u, type: 'num' }; };
function autos(n, chs) { let l = AUTOS.filter(a => !chs || chs.includes(a[0])); if (!l.length) return []; const out = []; while (out.length < n) out.push(...melange(l)); return out.slice(0, n).map(auto); }
/* File adaptative : la question suivante est celle dont le niveau est le plus proche du niveau actuel du chapitre. */
function fileAdapt(chs, n) {
  let pool = chs.flatMap(items), faits = 0, tour = melange(chs);
  return () => { if (faits >= n || !pool.length) return null; tour = tour.filter(c => pool.some(p => p.ch === c)); const c = tour[faits % tour.length], l = niveau(c); const cand = melange(pool.filter(p => p.ch === c)).sort((a, b) => Math.abs(a.n - l) - Math.abs(b.n - l)); const q = cand[0]; pool = pool.filter(p => p !== q); faits++; return q; };
}
const fileListe = l => { l = l.slice(); return () => l.shift() || null; };
const erreursDues = () => Object.keys(S.err).filter(i => S.err[i].d <= jour() && itemId(i));
/* Du chapitre le plus fragile au plus solide. Un chapitre jamais testé compte comme moyen. */
const priorite = m => { const r = {}; return vusOK(m).sort((a, b) => (r[a.id] ??= (maitrise(a.id) ?? .55) + Math.random() * .01) - (r[b.id] ??= (maitrise(b.id) ?? .55) + Math.random() * .01)); };

/* Calendrier : chapitres fragiles d'abord, matières alternées, reprise espacée, brevets blancs de plus en plus difficiles. */
const JOUR_BREVET = '2027-06-24';
function faireplan() {
  const { cible, jours, min } = S.pref, fin = cible && cible > jour() ? cible : JOUR_BREVET, par = min >= 45 ? 2 : 1, jrs = [];
  for (let d = jour(), i = 0; d < fin && i < 400; d = plusJours(d, 1), i++) if (jours.includes(new Date(d + 'T12:00').getDay())) jrs.push(d);
  const listes = PRINC.map(m => priorite(m).map(c => c.id)), file = [];
  for (let i = 0; listes.some(l => l[i]); i++) listes.forEach(l => l[i] && file.push({ t: 'ch', id: l[i], p: maitrise(l[i]) }));
  const total = jrs.length * par, items = [], reprises = []; let cpt = 0;
  const ex = [['b1', .3], ['b2', .6], ['b3', .85]].map(([b, f]) => [Math.floor(jrs.length * f), b]);
  jrs.forEach((d, i) => { for (let j = 0; j < par; j++) {
    cpt++; const b = !j && jrs.length > 8 && ex.find(e => i >= e[0] && i < e[0] + 3);
    if (b) { items.push({ d, t: 'ep', id: b[1] + '/' + ['maths', 'fr', 'svt'][i - b[0]] }); continue; }
    if (cpt % 5 === 0) { items.push({ d, t: cpt % 10 ? 'auto' : 'err' }); continue; }
    const r = reprises.findIndex(r => r.d <= d);
    if (r >= 0 && (cpt % 3 === 0 || !file.length)) { items.push({ d, t: 'ch', id: reprises.splice(r, 1)[0].id, r: 1 }); continue; }
    const c = file.shift();
    if (c) { items.push({ d, t: 'ch', id: c.id }); reprises.push({ d: plusJours(d, c.p != null && c.p < .5 ? 5 : 14), id: c.id }); }
    else items.push({ d, t: i % 2 ? 'auto' : 'err' });
  } });
  S.plan = { cree: Date.now(), fin, items, reste: file.length }; save();
}
const planFait = p => p.ok || (p.t === 'ch' && S.log.some(l => l.c === p.id && jour(new Date(l.d)) === p.d)) || (p.t === 'ep' && S.exam[p.id]?.etat === 'fini');

/* Notes d'un brevet blanc : barème officiel sur tout le sujet, puis seulement sur les chapitres vus. */
function noteExam(ep, st) {
  let a = 0, va = 0, vt = 0; ep.parts.forEach((p, i) => p.qs.forEach((q, j) => { const r = st.pts?.[i + '-' + j] ?? 0, vu = !q[5].length || q[5].some(c => S.seen[c]); a += r * q[1]; if (vu) { va += r * q[1]; vt += q[1]; } }));
  return { brut: a, n20: a / ep.sur * 20, vu20: vt ? va / vt * 20 : null, partVu: vt / ep.sur };
}
/* Lecture d'un bulletin : cherche une matière puis la première moyenne sur la même ligne ou juste après. */
const NOMS = { maths: /math/i, fr: /fran[cç]ais/i, svt: /s\.?\s?v\.?\s?t\b|sciences?\s+(de\s+la\s+)?vie/i, hg: /hist/i, pc: /phys/i, techno: /techno/i, gen: /moyenne\s+g[ée]n[ée]rale/i };
const NOMMAT = { maths: 'Maths', fr: 'Français', svt: 'SVT', hg: 'Histoire-géo', pc: 'Physique-chimie', techno: 'Technologie', gen: 'Moyenne générale' };
function lireBulletin(txt) {
  const L = txt.split(/\n+/).map(s => s.trim()).filter(Boolean), out = {};
  L.forEach((l, i) => { for (const m in NOMS) if (out[m] == null && NOMS[m].test(l)) for (let j = i; j < Math.min(i + 3, L.length); j++) { if (j > i && Object.values(NOMS).some(r => r.test(L[j]))) break; const v = L[j].match(/(?<![\d/.,])(\d{1,2}[.,]\d{1,2})(?![\d/])/); if (v && +v[1].replace(',', '.') <= 20) { out[m] = +v[1].replace(',', '.'); break; } } });
  return out;
}
