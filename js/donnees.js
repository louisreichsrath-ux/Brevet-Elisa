/* Version, fichier d'agenda (.ics) et fichier de transfert des progrès. Aucun envoi : tout se passe sur l'appareil. */
const APP = { v: '3.9', d: '2026-12-29' }; /* à changer à chaque publication, avec VERSION dans sw.js */

/* Agenda : un événement par jour de révision, et un par épreuve blanche. L'identifiant ne change pas d'un fichier à l'autre. */
const icsTexte = t => String(t).replace(/\\/g, '\\\\').replace(/([;,])/g, '\\$1').replace(/\r?\n/g, '\\n');
function icsLigne(l) { /* 75 octets au plus par ligne (RFC 5545, 3.1) */
  const out = []; let c = '', n = 0; for (const x of l) { const o = unescape(encodeURIComponent(x)).length; if (n + o > 74) { out.push(c); c = ' '; n = 1; } c += x; n += o; } out.push(c); return out.join('\r\n');
}
const epreuveDe = k => { const [b, e] = String(k).split('/'), br = BREVETS.find(x => x.id === b), ep = br?.epreuves.find(x => x.id === e); return ep ? { br, ep } : null; };
const libelle = p => p.t === 'ch' ? MATIERES[CH[p.id].mat].nom + ' : ' + CH[p.id].nom + (p.r ? ' (reprise)' : '') : p.t === 'auto' ? 'Automatismes de maths' : p.t === 'err' ? 'Mes erreurs à revoir' : (p.r ? 'Refaire : brevet blanc, ' : 'Brevet blanc, ') + epreuveDe(p.id).ep.titre;
const aVenir = () => (S.plan?.items || []).filter(p => p.d >= jour() && !planFait(p));
function agendaIcs(url = '') {
  const js = {}, z = d => d.toISOString().replace(/[-:]|\.\d+/g, ''), now = z(new Date()), ev = [];
  const bloc = (uid, deb, fin, titre, desc) => ev.push('BEGIN:VEVENT', 'UID:' + uid + '@objectif-brevet', 'DTSTAMP:' + now, 'SEQUENCE:' + Math.floor(Date.now() / 1000), deb, fin, 'SUMMARY:' + icsTexte(titre), 'DESCRIPTION:' + icsTexte(desc), 'END:VEVENT');
  aVenir().forEach(p => (js[p.d] ||= []).push(p));
  for (const d in js) {
    let t = new Date(d + 'T' + (S.pref.heure || '17:30'));
    [js[d].filter(p => p.t === 'ep'), js[d].filter(p => p.t !== 'ep')].forEach((l, i) => { if (!l.length) return; const min = i ? S.pref.min : l.reduce((a, p) => a + epreuveDe(p.id).ep.min, 0), f = new Date(+t + min * 6e4); bloc((i ? 'revision-' : 'epreuve-') + d, 'DTSTART:' + z(t), 'DTEND:' + z(f), i ? 'Révision brevet' + (l.length === 1 ? ' : ' + libelle(l[0]) : '') : libelle(l[0]), l.map(p => '- ' + libelle(p)).join('\n') + (url ? '\n\n' + url : '')); t = f; });
  }
  if (S.plan && S.plan.fin >= jour()) { const x = d => d.replace(/-/g, ''); bloc('but-' + S.plan.fin, 'DTSTART;VALUE=DATE:' + x(S.plan.fin), 'DTEND;VALUE=DATE:' + x(plusJours(S.plan.fin, 1)), S.plan.fin === JOUR_BREVET ? 'Brevet : premier jour des épreuves écrites' : 'Mon brevet blanc', 'Bon courage !'); }
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Objectif brevet//Calendrier de revision//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...ev, 'END:VCALENDAR'].map(icsLigne).join('\r\n') + '\r\n';
}

/* Transfert : on relit le fichier champ par champ. Tout ce qui est inconnu ou mal formé est laissé de côté. */
const exporter = () => JSON.stringify({ app: 'objectif-brevet', format: 1, version: APP.v, le: Date.now(), donnees: S });
const _o = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, _l = v => Array.isArray(v) ? v : [], _n = (v, a, b) => typeof v === 'number' && v >= a && v <= b, _d = v => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) && !isNaN(new Date(v + 'T12:00')), _c = id => typeof id === 'string' && Object.hasOwn(CH, id), _t = v => _n(v, 0, 9e15);
const _f = (o, ok, f) => Object.fromEntries(Object.entries(_o(o)).filter(([k, v]) => ok(k, v)).map(([k, v]) => [k, f ? f(v) : v]));
function nettoyer(D) {
  D = _o(D); const N = VIDE(), axeOK = k => typeof k === 'string' && /^[a-z]{2}$/.test(k), id = /^\d+-\d+$/;
  N.ver = 2; N.seen = _f(D.seen, (k, v) => _c(k) && _t(v) && v > 0);
  N.log = _l(D.log).filter(x => x && _t(x.d) && _n(x.s, 0, 1) && (x.c == null || _c(x.c)) && (x.k == null || axeOK(x.k))).slice(-4000).map(x => ({ d: x.d, c: x.c, k: x.k, s: x.s, src: String(x.src ?? '').slice(0, 20), n: _n(x.n, 0, 3) ? x.n : 0, ...(Number.isInteger(x.i) && x.i >= 0 && x.i < 99 ? { i: x.i } : {}), ...(['s', 'l', 'c'].includes(x.w) ? { w: x.w } : {}) }));
  N.err = _f(D.err, (k, v) => /^\w+:\d+$/.test(k) && _c(k.split(':')[0]) && _d(v?.d) && _n(v.n, 0, 2), v => ({ d: v.d, n: v.n }));
  N.niv = _f(D.niv, (k, v) => _c(k) && [1, 2, 3].includes(v?.l), v => ({ l: v.l, s: _n(v.s, -2, 2) ? v.s : 0 }));
  N.et = _f(D.et, k => _c(k), v => _f(v, k => /^[a-z]$/.test(k), x => x ? 1 : 0));
  N.exam = _f(D.exam, (k, v) => epreuveDe(k) && ['cours', 'corr', 'fini'].includes(v?.etat), v => ({ etat: v.etat, rest: _n(v.rest, 0, 1e5) ? v.rest : 0, part: Number.isInteger(v.part) && v.part >= 0 ? v.part : 0, aide: v.aide ? 1 : 0, pause: v.pause ? 1 : 0, rep: _f(v.rep, (k, x) => id.test(k) && typeof x === 'string', x => x.slice(0, 20000)), pts: _f(v.pts, (k, x) => id.test(k) && _n(x, 0, 1)), ...(v.etat === 'fini' ? { fin: _t(v.fin) ? v.fin : 0 } : {}) }));
  for (const k in N.exam) { const m = epreuveDe(k).ep.parts.length - 1; if (N.exam[k].part > m) N.exam[k].part = m; }
  N.notes = _f(D.notes, (k, v) => Object.hasOwn(NOMMAT, k) && _n(v?.v, 0, 20) && _d(v.d), v => ({ v: v.v, d: v.d, h: _l(v.h).filter(h => _d(h?.[0]) && _n(h[1], 0, 20)).map(h => [h[0], h[1]]).slice(-20) }));
  N.diag = _f(D.diag, (k, v) => MATS.includes(k) && _d(v?.d) && _n(v.p, 0, 1) && _n(v.n, 1, 99), v => ({ d: v.d, t: _t(v.t) ? v.t : 0, p: v.p, n: v.n }));
  const P = D.plan; if (P && _t(P.cree) && _d(P.fin)) N.plan = { cree: P.cree, fin: P.fin, reste: _n(P.reste, 0, 999) ? P.reste : 0, hors: _n(P.hors, 0, 999) ? P.hors : 0, items: _l(P.items).filter(p => p && _d(p.d) && (p.t === 'ch' ? _c(p.id) : p.t === 'ep' ? epreuveDe(p.id) : ['auto', 'err'].includes(p.t))).slice(0, 2000).map(p => ({ d: p.d, t: p.t, ...(p.id ? { id: p.id } : {}), ...(p.r ? { r: 1 } : {}), ...(p.nv ? { nv: 1 } : {}), ...(p.ok ? { ok: 1 } : {}) })) };
  const e = v => Number.isInteger(v) && v >= 0 && v < 1e6 ? v : 0; N.tour = { b: e(D.tour?.b), m: e(D.tour?.m) };
  N.rep = _l(D.rep).filter(r => r && typeof r.q === 'string' && _d(r.d)).slice(-200).map(r => ({ q: r.q.slice(0, 300), m: String(r.m ?? '').slice(0, 80), d: r.d }));
  N.rev = _f(D.rev, k => _c(k), v => _f(v, (k, x) => /^(p|[eaiqx]\d{1,3})$/.test(k) && _t(x?.d) && _n(x.n, 1, 1e5), x => ({ d: x.d, n: x.n, q: _l(x.q).filter(i => Number.isInteger(i) && i >= 0 && i < 999).slice(0, 99), ...(x.ok ? { ok: 1 } : {}) })));
  const p = _o(D.pref); N.pref = { cible: _d(p.cible) ? p.cible : '', jours: Array.isArray(p.jours) ? [...new Set(p.jours)].filter(j => Number.isInteger(j) && j >= 0 && j <= 6) : N.pref.jours, min: [20, 30, 45, 60].includes(p.min) ? p.min : 30, ...(/^([01]\d|2[0-3]):[0-5]\d$/.test(p.heure) ? { heure: p.heure } : {}), ...(p.aide === 0 ? { aide: 0 } : {}), ...(p.est === 0 ? { est: 0 } : {}), ...(p.ron === 0 ? { ron: 0 } : {}), ...(['haut', 'bas', 'gauche', 'droite'].includes(p.bar) ? { bar: p.bar } : {}), ...(p.barm === 1 ? { barm: 1 } : {}), ...(p.lire === 1 ? { lire: 1 } : {}), ...(p.ecran === 1 ? { ecran: 1 } : {}), ...(p.tuto === 1 || p.tuto === 2 ? { tuto: p.tuto } : {}), ...(p.aidevu && typeof p.aidevu === 'object' ? { aidevu: Object.fromEntries(Object.entries(p.aidevu).filter(([k, v]) => /^[a-z]{2,14}$/.test(k) && (v === 0 || v === 1)).slice(0, 40)) } : {}) }; /* l'accord pour le micro n'est jamais transféré */
  N.oral = _f(D.oral, k => /^\w{1,20}$/.test(k) && !k.startsWith('_'), v => v ? 1 : 0); for (const k of ['q', 'p1', 'p2', 'p3']) { const v = _o(D.oral)[k]; delete N.oral[k]; if (typeof v === 'string' && v) N.oral[k] = v.replace(/[<>]/g, '').slice(0, 200); }
  return N;
}
function lireTransfert(txt) {
  let f; try { f = JSON.parse(String(txt).replace(/^\uFEFF/, '')); } catch { return { err: 'Ce fichier ne vient pas de l’application, ou il est abîmé. Rien n’a changé ici.' }; }
  if (f?.app !== 'objectif-brevet' || !f.donnees || typeof f.donnees !== 'object') return { err: 'Ce fichier ne vient pas de l’application. Rien n’a changé ici.' };
  if (f.format !== 1) return { err: 'Ce fichier vient d’une version plus récente. Mets d’abord l’application à jour. Rien n’a changé ici.' };
  return { le: _t(f.le) ? f.le : 0, d: nettoyer(f.donnees) };
}
/* Réunir : A est cet appareil, B le fichier. Aucune réponse n'est perdue, aucune n'est comptée deux fois. */
/* Une épreuve finie d'un côté et pas de l'autre : c'est l'élève qui choisit (par défaut, celle qui est finie). */
const conflits = (A, B) => Object.keys(B.exam).filter(k => A.exam[k] && (A.exam[k].etat === 'fini') !== (B.exam[k].etat === 'fini'));
function reunir(A, B, choix = {}) {
  const R = JSON.parse(JSON.stringify(A)), cle = x => [x.d, x.c, x.k, x.s, x.src].join('|'), nbr = {};
  A.log.forEach(x => { nbr[cle(x)] = (nbr[cle(x)] || 0) + 1; });
  R.log = [...R.log, ...B.log.filter(x => !(nbr[cle(x)]-- > 0))].sort((a, b) => a.d - b.d);
  const der = (S, c) => S.log.reduce((m, l) => l.c === c && l.d > m ? l.d : m, 0);
  R.seen = { ...B.seen, ...A.seen }; for (const c in B.niv) if (!A.niv[c] || der(B, c) > der(A, c)) R.niv[c] = B.niv[c];
  for (const i in B.err) if (!A.err[i] ? !A.log.length || der(B, i.split(':')[0]) >= der(A, i.split(':')[0]) : B.err[i].d > A.err[i].d) R.err[i] = B.err[i];
  for (const c in B.rev) { R.rev[c] ||= {}; for (const k in B.rev[c]) { const a = R.rev[c][k], b = B.rev[c][k]; R.rev[c][k] = !a ? b : { ...(b.d > a.d ? b : a), n: Math.max(a.n, b.n), q: [...new Set([...a.q, ...b.q])] }; } }
  for (const c in B.et) R.et[c] = { ...B.et[c], ...A.et[c] };
  const cf = conflits(A, B); for (const k in B.exam) { const a = A.exam[k], b = B.exam[k]; if (cf.includes(k)) { if ((choix[k] || (b.etat === 'fini' ? 'b' : 'a')) === 'b') R.exam[k] = b; } else if (!a || (a.etat === 'fini' && b.etat === 'fini' && b.fin > (a.fin || 0))) R.exam[k] = b; }
  for (const m in B.notes) { const a = A.notes[m], b = B.notes[m]; if (!a) { R.notes[m] = b; continue; } const vu = new Set(), h = [...b.h, ...(a.h || [])].filter(x => !vu.has(x.join()) && vu.add(x.join())).sort((x, y) => x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0).slice(-20); R.notes[m] = { ...(b.d > a.d ? b : a), h }; }
  for (const m in B.diag) if (!A.diag[m] || B.diag[m].t > (A.diag[m].t || 0)) R.diag[m] = B.diag[m];
  if (B.plan && (!A.plan || B.plan.cree > A.plan.cree)) R.plan = B.plan;
  if (A.plan && B.plan && A.plan.cree === B.plan.cree) R.plan.items.forEach(p => { if (B.plan.items.some(q => q.ok && q.d === p.d && q.t === p.t && q.id === p.id)) p.ok = 1; });
  R.tour = { b: Math.max(A.tour.b, B.tour.b), m: Math.max(A.tour.m, B.tour.m) };
  const cr = r => r.d + r.q + r.m, rs = new Set(A.rep.map(cr)); R.rep = [...A.rep, ...B.rep.filter(r => !rs.has(cr(r)))]; R.oral = { ...B.oral, ..._f(A.oral, (k, v) => v) };
  if (!A.log.length && !Object.keys(A.seen).length) R.pref = B.pref;
  return R;
}
/* Avant tout import, l'état de cet appareil est mis de côté. Sans copie possible, on n'importe pas. */
const CLE_IMP = CLE + '-import';
function importer(N) {
  const avant = S, brut = JSON.stringify(S), n = Math.min(4000, N.log.length);
  try { localStorage.setItem(CLE_IMP, JSON.stringify({ le: Date.now(), n, s: brut })); } catch { return false; }
  S = N; save(); if (saveOK) return true;
  S = avant; save(); try { localStorage.removeItem(CLE_IMP); } catch { /* rien à faire */ } return false;
}
/* Annuler n'est proposé que si aucune réponse n'a été donnée depuis l'import. */
function copieImport() { try { const c = JSON.parse(localStorage.getItem(CLE_IMP)); return c && c.n === S.log.length ? c : null; } catch { return null; } }
function annulerImport() { const c = copieImport(); if (!c) return false; S = JSON.parse(c.s); save(); if (saveOK) localStorage.removeItem(CLE_IMP); return saveOK; }
