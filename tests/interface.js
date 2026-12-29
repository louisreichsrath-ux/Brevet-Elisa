/* Teste l'application dans un vrai navigateur, comme une élève sur téléphone. Lancer : node tests/interface.js
   Il faut Chrome et le module playwright-core (npm install --no-save playwright-core). CHROME et PLAYWRIGHT permettent de donner d'autres chemins. */
const fs = require('fs'), path = require('path'), http = require('http'), R = path.join(__dirname, '..');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright-core');
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };
const serveur = http.createServer((q, r) => {
  let f = path.join(R, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  if (!f.startsWith(R) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
let n = 0, ko = 0, titre = ''; const ok = (c, t) => { n++; if (!c) { ko++; console.log('  ERREUR', titre, ':', t); } };
(async () => {
  await new Promise(r => serveur.listen(0, '127.0.0.1', r)); const URL0 = `http://127.0.0.1:${serveur.address().port}/`;
  const nav = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ouvrir = async (o = {}, init) => {
    const c = await nav.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', ...o }), p = await c.newPage(); p.setDefaultTimeout(8000);
    p.on('pageerror', e => ok(0, 'erreur JavaScript : ' + e.message)); p.on('dialog', d => d.accept());
    await p.addInitScript(() => { sessionStorage.ouv = 1; }); if (init) await p.addInitScript(init.f, init.a); await p.goto(URL0); return p;
  };
  const tout = p => p.evaluate(() => { S.pref.tuto = 1; S.pref.ron = 0; Object.keys(CH).forEach(k => { S.seen[k] = 1; }); MATS.forEach(m => { S.diag[m] = { d: jour(), t: 1, p: .5, n: 10 }; }); save(); });
  const aller = async (p, h, ms = 15) => { await p.evaluate(h => { location.hash = '#/' + h; }, h); await p.waitForTimeout(ms); };
  const partie = async (t, f) => { titre = t; const a = n, b = ko, d = Date.now(); try { await f(); } catch (e) { ok(0, String(e.message).split('\n')[0]); } console.log(ko === b ? 'ok    ' : 'ERREUR', t, `(${n - a} vérifications, ${Math.round((Date.now() - d) / 1000)} s)`); };

  await partie('QCM et exercices de tous les chapitres', async () => {
    const p = await ouvrir(); await tout(p);
    const r = await p.evaluate(async () => {
      const pb = [], q = s => document.querySelector(s), att = ms => new Promise(r => setTimeout(r, ms)), lire = t => { if (/\bundefined\b|\bNaN\b|\[object/.test(q('#app').textContent)) pb.push('texte illisible ' + t); }; let nb = 0;
      for (const id in CONTENU) {
        PAUSES.series.length = 0; Q = null; location.hash = '#/qcm/' + id; await att(25);
        for (let k = 0; Q && !Q.termine && k < 20; k++) {
          if (Q.it.type === 'multi') { nb++; const B = () => document.querySelectorAll('.choix button'), bons = Q.it.choix.map((c, i) => c[1] ? i : -1).filter(i => i >= 0), faux = Q.it.choix.findIndex(c => !c[1]), t = k % 3; if (B().length !== 5 || !q('.plusieurs')) pb.push('cinq cases ' + Q.it.id); (t ? t === 1 ? bons : bons.slice(1) : [faux]).forEach(i => B()[i].click()); if (Q.rep) pb.push('comptée sans validation ' + Q.it.id); q('[data-act=valmulti]').click(); if (t === 1 ? Q.rep.s !== 1 || !q('.cor.ok') : Q.rep.s >= .75 || !q('.cor.ko') || !q('.rappel')) pb.push('note des cases ' + Q.it.id + ' ' + Q.rep.s); if (document.querySelectorAll('.choix small').length !== 5) pb.push('chaque choix est expliqué ' + Q.it.id); lire(Q.it.id); q('[data-act=suite]').click(); continue; }
          nb++; const b = document.querySelectorAll('.choix button'), juste = k % 3 > 0; if (b.length !== 4 || new Set(Q.it.choix).size !== 4) { pb.push('quatre choix différents ' + Q.it.id); break; }
          b[Q.it.choix.findIndex(x => (x === Q.it.bon) === juste)].click(); if (q('.cor') || Q.rep) pb.push('réponse comptée sans validation ' + Q.it.id); q('[data-act=valider]').click(); if (!juste && !q('.rappel [data-act=fiche]')) pb.push('rappel absent ' + Q.it.id); if (!q('.cor.' + (juste ? 'ok' : 'ko'))) pb.push('correction absente ' + Q.it.id); lire(Q.it.id); q('[data-act=suite]').click();
        }
        if (!Q?.termine) pb.push('pas de bilan ' + id); lire('bilan ' + id); if (![...document.querySelectorAll('a')].some(a => a.textContent === 'Faire une autre série')) pb.push('autre série absente ' + id);
        PAUSES.exos = {}; X = null; location.hash = '#/exos/' + id; await att(25);
        for (let i = 0; i < CONTENU[id].exos.length; i++) {
          nb++; const e = CONTENU[id].exos[i]; if (X?.i !== i) { pb.push('exercice sauté ' + id + ' ' + i); break; }
          if (e[2]) { q('#rep').value = e[2][0]; q('form .btn').click(); if (!X.r?.s) pb.push('bonne réponse refusée ' + id + ' ' + i); }
          else { q('#txt').value = 'Ma réponse'; q('[data-act=voir]').click(); document.querySelectorAll('.grille button').forEach(b => b.click()); q('[data-act=grok]')?.click(); }
          lire('exercice ' + id + ' ' + i); const s = q('[data-act=exosuite]'); if (!s) { pb.push('pas de suite ' + id + ' ' + i); break; } s.click();
        }
        if (!/terminés/.test(q('#app').textContent)) pb.push('fin des exercices ' + id);
      }
      return { pb, nb };
    });
    n += r.nb; r.pb.forEach(x => ok(0, x)); await p.context().close();
  });

  await partie('Séries sans répétition', async () => {
    const p = await ouvrir(); await tout(p);
    const r = await p.evaluate(() => Object.keys(CONTENU).map(id => { const vus = [], N = CONTENU[id].qcm.length; S.log = []; while (vus.length < N) { const f = fileAdapt([id], 8); for (let q; vus.length < N && (q = f());) { vus.push(q.id); S.log.push({ d: 1, c: id, i: +q.id.split(':')[1], k: q.k, s: 1, src: 'qcm', n: 1 }); } } return [id, new Set(vus).size, N, inedites(id)]; }));
    r.forEach(([id, a, b, c]) => ok(a === b && c === 0, `${id} : ${a} questions différentes sur ${b}`)); await p.context().close();
  });

  await partie('Brevets blancs de bout en bout', async () => {
    const p = await ouvrir(); await tout(p);
    for (const k of await p.evaluate(() => BREVETS.flatMap(b => b.epreuves.map(e => b.id + '/' + e.id)))) {
      await aller(p, 'epreuve/' + k, 60);
      const t = await p.evaluate(async k => {
        const q = s => document.querySelector(s); q('[data-act=exstart]').click(); let g = 0;
        while (q('[data-act=part][data-d="1"]') && g++ < 9) { document.querySelectorAll('[data-rep]').forEach(x => { x.value = '12'; x.dispatchEvent(new Event('input', { bubbles: true })); }); q('[data-act=part][data-d="1"]').click(); }
        q('[data-act=exfin]').click(); await new Promise(r => setTimeout(r, 50)); if (S.exam[k].etat === 'cours') q('dialog button.btn:not(.gris)')?.click();
        return [S.exam[k].etat, /undefined|NaN/.test(q('#app').textContent)];
      }, k); ok(t[0] !== 'cours' && !t[1], k + ' ' + t);
    }
    await p.context().close();
  });

  for (const w of [320, 360, 1280]) await partie(`Toutes les pages à ${w} pixels de large`, async () => {
    const p = await ouvrir({ viewport: { width: w, height: 740 } }); await tout(p);
    const H = await p.evaluate(court => [...TABS.map(t => t[0]), 'evaluer', 'oral', 'aide', 'semaine', 'revisions', 'jeux', 'schemas', ...Object.keys(MATIERES).flatMap(m => ['matiere/' + m, 'progres/' + m, 'resume/' + m, 'videos/' + m]), ...METHODES.map(m => 'methode/' + m.id), ...Object.keys(CH).filter((_, i) => !court || i % 4 === 0).flatMap(i => ['ch/' + i, 'fiche/' + i]), 'qcm/zzz', 'inconnu', '%E0%A4%A'], w !== 360);
    for (const h of H) { await aller(p, h, 12); const t = await p.evaluate(() => ({ trop: document.documentElement.scrollWidth - innerWidth, x: /undefined|NaN|\[object/.test(document.querySelector('#app').textContent), v: document.querySelector('main')?.children.length })); ok(t.trop <= 0 && !t.x && t.v, h + ' ' + JSON.stringify(t)); }
    ok(await p.locator('#nav a:visible').count() === await p.evaluate(() => TABS.length), 'tous les onglets sont visibles'); await p.context().close();
  });

  await partie('Baghera : sieste, réveil, ronron, félicitations', async () => {
    const p = await ouvrir(); await tout(p); await aller(p, 'matieres', 300); const film = () => p.evaluate(() => document.querySelector('#app .bag')?.film?.n || null);
    await p.evaluate(() => { vuActif = Date.now() - 31000; }); await p.waitForTimeout(1600); ok(await film() === 'endort', 'elle s’endort après 30 secondes');
    await p.mouse.move(100, 400); await p.mouse.move(110, 410); await p.waitForTimeout(200); ok(await film() === 'reveil', 'elle se réveille'); await p.waitForTimeout(3600); ok(await film() === null, 'elle retrouve sa tenue');
    await p.locator('#app .bag').first().click({ force: true }); await p.waitForTimeout(300); ok(await film() === 'ronron', 'elle ronronne');
    for (const f of await p.evaluate(() => Object.keys(FILMS))) ok(fs.existsSync(path.join(R, `img/anim-${f}.webp`)), 'film ' + f);
    await aller(p, 'flash/5', 200); await p.evaluate(() => { vuActif = Date.now() - 31000; }); await p.waitForTimeout(1500); ok(!await p.evaluate(() => endormie), 'pas de sieste pendant un chronomètre'); await p.context().close();
  });

  await partie('Résultats et progrès conservés', async () => {
    /* sauvegarde.json : les réponses d'une élève fictive, enregistrées par une ancienne version. Rien ne doit disparaître. */
    const txt = fs.readFileSync(path.join(__dirname, 'sauvegarde.json'), 'utf8'), avant = JSON.parse(txt);
    const p = await ouvrir({}, { f: v => { if (!sessionStorage.mis) { sessionStorage.mis = 1; localStorage.setItem('brevet-v1', v); } }, a: txt });
    for (let i = 0; i < 2; i++) {
      const S1 = await p.evaluate(() => JSON.parse(JSON.stringify(S)));
      for (const k of ['seen', 'log', 'err', 'niv', 'et', 'notes', 'diag', 'tour', 'oral']) ok(JSON.stringify(S1[k]) === JSON.stringify(avant[k]), k + ' est identique');
      for (const k in avant.exam) ok(S1.exam[k]?.etat === avant.exam[k].etat, 'épreuve ' + k); ok(S1.log.length === avant.log.length && avant.log.length > 0, 'nombre de réponses');
      ok(await p.evaluate(() => Object.keys(S.err).every(itemId) && S.log.every(l => CONTENU[l.c])), 'chaque réponse retrouve sa question'); await p.evaluate(() => save()); await p.reload();
    }
    await p.context().close();
    for (const v of ['{', 'null', '[]', '{"seen":5}', '{"log":{"a":1},"exam":null,"plan":"x"}']) { const q = await ouvrir({}, { f: v => localStorage.setItem('brevet-v1', v), a: v }); ok(await q.locator('main').count() === 1 && await q.evaluate(() => Array.isArray(S.log)), 'sauvegarde abîmée ' + v); await q.context().close(); }
  });

  await partie('Valider, rappel du cours et révisions', async () => {
    const p = await ouvrir(); await tout(p); await aller(p, 'qcm/pythagore', 150); const ch = p.locator('.choix button');
    ok(await p.locator('[data-act=valider]').isDisabled(), 'rien à valider au départ'); const faux = await p.evaluate(() => Q.it.choix.findIndex(x => x !== Q.it.bon)), bon = await p.evaluate(() => Q.it.choix.indexOf(Q.it.bon));
    await ch.nth(bon).click(); await ch.nth(faux).click(); ok(await p.evaluate(() => S.log.length === 0 && !Q.rep), 'changer d’avis ne compte pas'); await p.click('[data-act=valider]'); ok(await p.evaluate(i => S.log.length === 1 && Q.rep.i === i, faux), 'le dernier choix compte une seule fois');
    await p.click('.rappel [data-act=fiche]'); ok(await p.locator('dialog.vfiche[open]').count() === 1, 'la fiche s’ouvre après la réponse'); await p.click('dialog.vfiche > .btn'); await p.waitForTimeout(60); ok(!await p.locator('dialog').evaluateAll(l => l.some(d => d.open)) && await p.evaluate(() => Q.i === 1 && !!Q.rep) && await p.locator('[data-act=suite]').count() === 1, 'retour à la même question');
    const e = await p.evaluate(() => Object.keys(S.rev.pythagore || {})); ok(e.length === 1, 'rappel enregistré'); await p.evaluate(() => { const it = Q.it; garderRappel(it); garderRappel(it); }); ok(await p.evaluate(() => Object.keys(S.rev.pythagore).length === 1 && Object.values(S.rev.pythagore)[0].n === 3), 'pas de doublon');
    await aller(p, 'revisions', 100); ok(await p.locator('.rap').count() === 1, 'page Mes révisions'); await p.click('[data-act=rapok]'); await p.waitForTimeout(60); ok(await p.evaluate(() => rappelsARevoir()) === 0, '« Je sais »');
    await p.evaluate(() => { S.rev = {}; S.err = { 'thales:1': { d: jour(), n: 0 } }; completerRappels(); }); ok(await p.evaluate(() => Object.values(S.rev.thales)[0].q[0]) === 1, 'une ancienne erreur a son rappel');
    ok(await p.evaluate(() => { const N = nettoyer(JSON.parse(JSON.stringify(S))); return JSON.stringify(N.rev) === JSON.stringify(S.rev) && JSON.stringify(reunir(S, N).rev) === JSON.stringify(S.rev); }), 'révisions transférées sans doublon');
    await p.evaluate(() => { PAUSES.series = []; Q = null; }); await aller(p, 'evaluation/maths', 150); await p.evaluate(() => { Q.voc = null; const b = document.querySelectorAll('.choix button'); b[Q.it.choix.findIndex(x => x !== Q.it.bon)].click(); document.querySelector('[data-act=valider]').click(); }); ok(await p.locator('.rappel').count() === 0, 'pas de fiche pendant une évaluation');
    await aller(p, 'flash/5', 150); await p.evaluate(() => { while (Q.it.type !== 'qcm') { suivante(); } rendu(true); document.querySelectorAll('.choix button')[Q.it.choix.findIndex(x => x !== Q.it.bon)].click(); document.querySelector('[data-act=valider]').click(); }); const f0 = await p.evaluate(() => Q.fin - Date.now()); await p.click('.rappel [data-act=fiche]'); await p.waitForTimeout(1200); await p.keyboard.press('Escape'); await p.waitForTimeout(100); const f1 = await p.evaluate(() => Q.fin - Date.now()); ok(f0 - f1 < 900, 'le chronomètre attend pendant la fiche ' + (f0 - f1));
    await p.context().close();
  });

  await partie('Plusieurs bonnes réponses', async () => {
    const p = await ouvrir(); await tout(p); const pose = (c, h = 'qcm') => p.evaluate(([c]) => { PAUSES.series = []; S.err = {}; S.rev = {}; const i = CONTENU[c].qcm.findIndex(q => q.multi), it = item(c, i); lancer({ titre: 'Essai', src: 'qcm', total: 1, next: fileListe([it]), ret: 'reviser' }); return it.choix.map(c => c[1]); }, [c]);
    /* chaque question est jouée une fois : tout cocher ne suffit pas, tout juste donne 100 % */
    const r = await p.evaluate(() => { const pb = []; let nb = 0; for (const c in CONTENU) CONTENU[c].qcm.forEach((q, i) => { if (!q.multi) return; nb++; for (const tous of [1, 0]) { const it = item(c, i); Q = null; PAUSES.series = []; lancer({ titre: 'Essai', src: 'qcm', total: 1, next: fileListe([it]), ret: 'reviser' }); it.choix.forEach((x, j) => { if (tous || x[1]) document.querySelectorAll('.choix button')[j].click(); }); document.querySelector('[data-act=valmulti]').click(); if (tous ? Q.rep.s >= .5 : Q.rep.s !== 1) pb.push(it.id + ' ' + Q.rep.s); if (/undefined|NaN|\[\[|\|/.test(document.querySelector('#app').textContent)) pb.push('texte ' + it.id); if (document.documentElement.scrollWidth > innerWidth) pb.push('débordement ' + it.id); } }); return { pb, nb }; });
    n += r.nb; r.pb.forEach(x => ok(0, x)); ok(r.nb >= 180, r.nb + ' questions');
    const v = await pose('climat'), b = p.locator('.choix button'); ok(await p.locator('[data-act=valmulti]').isDisabled(), 'rien à valider'); await b.nth(0).click(); await b.nth(0).click(); ok(await p.locator('[data-act=valmulti]').isDisabled(), 'on peut décocher');
    await b.nth(v.indexOf(true)).click(); await p.click('[data-act=valmulti]'); ok(await p.evaluate(() => Object.keys(S.err).length === 1 && Object.keys(S.rev.climat).length === 1), 'réponse incomplète gardée dans Mes erreurs et Mes révisions');
    await pose('climat'); await p.evaluate(() => entendu(['réponses A et C'])); ok(await p.locator('.choix [aria-checked=true]').count() === 2 && await p.evaluate(() => !Q.rep), 'deux lettres dites, à valider'); ok(await p.evaluate(() => /Plusieurs réponses.*Réponse E/.test(texteQuestion())), 'lecture des cinq choix');
    await p.context().close();
  });

  await partie('Tutoriel', async () => {
    const js = fs.readdirSync(path.join(R, 'js')).filter(f => f !== 'aides.js').map(f => fs.readFileSync(path.join(R, 'js', f), 'utf8')).join('\n');
    const p = await ouvrir({ viewport: { width: 320, height: 640 } }), n = await p.evaluate(() => TUTO.length);
    const { onglets, texte } = await p.evaluate(() => ({ onglets: TABS.map(t => t[1]), texte: TUTO.map(t => t[2]).join(' ') }));
    for (const o of onglets) ok(texte.includes(o), 'onglet absent du tutoriel : ' + o);
    for (const [, l] of texte.matchAll(/« (.+?) »/g)) ok(js.includes(l), 'le tutoriel cite un bouton disparu : ' + l);
    await aller(p, 'tuto', 200); await p.evaluate(() => { vuActif = Date.now() - 31000; }); await p.waitForTimeout(1300); ok(await p.locator('.tuto .bag.dessin image[href*="baghera-tete"]').count() === 1 && !await p.locator('.tuto .film').count(), 'le tutoriel garde le dessin de Baghera'); for (let i = 1; i < n; i++) { ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'débordement étape ' + i); await p.click('main a.btn'); await p.waitForTimeout(80); }
    await p.click('[data-act=tutofin]'); await p.waitForTimeout(100); ok(await p.evaluate(() => S.pref.tuto) === 2 && !await p.locator('[href="#/tuto"]').count(), 'tutoriel terminé, plus d’invitation');
    await p.evaluate(() => { S.pref.tuto = 1; rendu(); }); ok(await p.locator('.tutom').count() === 1, 'nouvelle version proposée à qui a vu l’ancienne'); await p.click('.tutom button'); ok(await p.locator('.tutom').count() === 0, 'refus gardé'); await p.context().close();
  });

  await partie('Garder l’écran allumé', async () => {
    const p = await ouvrir({}, { f: () => { window.verrous = 0; Object.defineProperty(navigator, 'wakeLock', { value: { request: async () => { verrous++; const e = new EventTarget(); e.release = async () => { verrous--; e.dispatchEvent(new Event('release')); }; return e; } } }); } }); await tout(p); await aller(p, 'reglages', 100);
    const nb = () => p.evaluate(async () => { await veillerEcran(); return verrous; }), touche = () => p.evaluate(() => document.querySelector('[data-act=recran]').click());
    ok(await nb() === 0, 'éteint au départ'); await touche(); await p.waitForTimeout(100); ok(await nb() === 1 && await nb() === 1, 'un seul verrou après activation'); ok(await p.locator('[data-act=recran][aria-checked=true]').count() === 1, 'interrupteur allumé');
    await p.evaluate(() => { vuActif = Date.now() - 700000; }); ok(await nb() === 0, 'rendu après 10 minutes sans activité'); await p.evaluate(() => { vuActif = Date.now(); }); ok(await nb() === 1, 'repris au retour');
    await touche(); await p.waitForTimeout(100); ok(await nb() === 0, 'rendu quand on désactive'); await p.context().close();
  });

  await partie('Hors connexion', async () => {
    const p = await ouvrir({ serviceWorkers: 'allow' }); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(1500); await p.context().setOffline(true); await p.reload(); await p.waitForTimeout(500);
    ok(await p.locator('main').count() === 1, 'l’application s’ouvre sans internet');
    const images = fs.readdirSync(path.join(R, 'img')).map(f => 'img/' + f);
    const manque = await p.evaluate(async l => { const r = await Promise.all([...document.scripts].map(x => x.src).concat(l).map(async u => [u, await fetch(u).then(r => r.ok).catch(() => false)])); return r.filter(x => !x[1]).map(x => x[0]); }, images); ok(!manque.length, 'fichiers absents : ' + manque);
    await p.context().close();
  });

  await nav.close(); serveur.close(); console.log(`${n} vérifications, ${ko} erreur${ko > 1 ? 's' : ''}`); process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
