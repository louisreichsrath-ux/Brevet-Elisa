/* Vérifie les contenus et les calculs. Lancer : node tests/valider.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.join(__dirname, '..'), lire = f => fs.readFileSync(path.join(R, f), 'utf8');
const mem = {}, ctx = { console, localStorage: { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } } }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext([...lire('index.html').matchAll(/src="((?:content|js\/(?:util|moteur)).*?)"/g)].map(m => lire(m[1])).join('\n;'), ctx);
let ko = 0, n = 0; ctx.ok = (c, m) => { n++; if (!c) { ko++; console.log('ERREUR', m); } }; ctx.existe = f => fs.existsSync(path.join(R, f));
vm.runInContext(`(() => {
  const vus0 = new Set();
  for (const m in MATIERES) for (const [, l] of MATIERES[m].themes) for (const [id] of l) { ok(!vus0.has(id), 'doublon ' + id); vus0.add(id); if (MATIERES[m].complet) ok(CONTENU[id], 'contenu absent ' + id); }
  for (const id in CONTENU) { const d = CONTENU[id], A = AXES[CH[id].mat]; ok(NIVEAUX[id]?.length === d.qcm.length, 'niveaux ' + id); if (d.fig) ok(FIGS[d.fig], 'figure ' + id);
    d.qcm.forEach((q, i) => { ok(q.length === 7 && A[q[0]] && q.every(Boolean), 'qcm ' + id + ' ' + i); ok(new Set(q.slice(2, 6)).size === 4, 'choix identiques ' + id + ' ' + i); });
    d.exos.forEach((e, i) => { ok(A[e[0]] && e[3], 'exo ' + id + ' ' + i); if (e[2]) e[2].forEach(r => ok(compare(r, e[2]) === 'oui', 'réponse refusée ' + id + ' ' + r)); }); }
  AUTOS.forEach((a, i) => { for (let k = 0; k < 200; k++) { const q = a[3](); ok(!/undefined|NaN|− −|\\+ −/.test(q.join()), 'automatisme ' + i + ' ' + q); ok(compare(q[1][0], q[1]) === 'oui', 'automatisme refusé ' + i + ' ' + q[1]); } });
  METHODES.forEach(m => { ok(m.q.length === 6, m.id); m.src.forEach(s => ok(SOURCES[s], 'source ' + s)); });
  BREVETS.forEach(b => b.epreuves.forEach(e => { let s = 0; e.parts.forEach(p => { ((p.intro || '') + p.qs.map(q => q[2] + q[4]).join('')).replace(/img\\/[\\w-]+\\.webp/g, f => ok(existe(f), 'image ' + f)); p.qs.forEach(q => { s += q[1]; q[5].forEach(c => ok(CH[c], 'chapitre ' + c)); q[5].forEach(c => ok(AXES[CH[c].mat][q[6]], 'axe ' + b.id + ' ' + q[0] + ' ' + c)); if (Array.isArray(q[3])) q[3].forEach(r => ok(compare(r, q[3]) === 'oui', 'réponse refusée ' + b.id + ' ' + r)); }); }); ok(Math.abs(s - e.sur) < .02, 'barème ' + b.id + '/' + e.id + ' ' + s); }));
  [['0,75', ['0.75'], 'oui'], ['3/4', ['0,75'], 'presque'], ['6/8', ['3/4'], 'presque'], ['x = 6', ['6'], 'oui'], ['12 cm', ['12'], 'oui'], ['13', ['12'], 'non'], ['', ['1'], 'non'], ['7+3x', ['3x+7'], 'oui']].forEach(([a, b, r]) => ok(compare(a, b) === r, 'compare ' + a + ' ' + compare(a, b)));
  const B = lireBulletin('MATHEMATIQUES 14,25 11,80\\nFRANÇAIS\\n13,50 12,10\\nMoyenne générale 13,80'); ok(B.maths === 14.25 && B.fr === 13.5 && B.gen === 13.8, 'bulletin');
  ok(diffMots('le chat dort', 'le chien dort').n === 1, 'dictée');
  ok(mmss(65) === '1:05' && mmss(7200) === '2:00:00', 'chrono');
  const it = item('pythagore', 0); noter(it, 0, 'qcm'); noter(it, 0, 'qcm'); ok(niveau('pythagore') === 1 && S.err['pythagore:0'].n === 0, 'niveau bas'); noter(it, 1, 'qcm'); noter(it, 1, 'qcm'); ok(niveau('pythagore') === 2, 'niveau monte');
  S.err['pythagore:0'].d = jour(); [1, 2, 3].forEach(() => { if (S.err['pythagore:0']) { S.err['pythagore:0'].d = jour(); noter(it, 1, 'err'); } }); ok(!S.err['pythagore:0'], 'erreur retirée après trois réussites');
  Object.keys(CONTENU).slice(0, 9).forEach(c => S.seen[c] = 1); faireplan(); ok(S.plan.items.length > 5 && S.plan.reste === 0, 'calendrier'); ok(S.plan.items.every(p => p.t !== 'ch' || S.seen[p.id]), 'calendrier hors chapitres vus');
  const avant = S.plan.items.length; S.diag.hg = { d: jour(), t: Date.now() - 5 }; S.plan.cree = Date.now() - 5; S.seen.guerre14 = Date.now(); majPlan(); ok(S.plan.items.length === avant + 1 && nouveaux('hg').length === 1, 'nouveau chapitre ajouté au calendrier'); majPlan(); ok(S.plan.items.length === avant + 1, 'pas de doublon'); delete S.seen.guerre14; majPlan(); ok(S.plan.items.length === avant, 'chapitre décoché retiré');
  chMat('emc').forEach(c => S.seen[c.id] = 1); ok(partVue('emc') === 100 && partVue('hg') === 0, 'part du programme vue');
})()`, ctx);
for (const [, f] of lire('sw.js').split('self.')[0].matchAll(/'([\w./-]+\.\w+)'/g)) ctx.ok(ctx.existe(f), 'fichier hors connexion ' + f);
console.log(n + ' vérifications, ' + ko + ' erreur' + (ko > 1 ? 's' : '')); process.exit(ko ? 1 : 0);
