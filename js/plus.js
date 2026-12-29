/* Version 2 : grille de relecture, causes des erreurs, schémas à compléter, bilan de la semaine, dernière ligne droite. */

/* Rédaction guidée : par où commencer, puis une grille après la correction. */
const AMORCES = {
  tx: ['Je réponds à la question en une phrase.', 'Je cite un mot ou un groupe de mots du texte, entre guillemets.', 'J’explique : « Cela montre que… »'],
  im: ['Je décris ce que je vois.', 'Je nomme le choix de l’artiste : cadrage, couleur, lumière…', 'Je dis l’effet : « Cela donne l’impression que… »'],
  gr: ['Je repère le verbe ou le mot concerné.', 'J’applique la règle de la fiche.', 'Je vérifie avec un test : remplacer, déplacer ou supprimer.'],
  ec: ['Je note mes idées sans faire de phrases.', 'Je les numérote dans l’ordre.', 'J’écris une idée par phrase, avec un exemple précis.'],
  ra: ['Je relève les données utiles : « On sait que… »', 'Je les relie à une connaissance : « Or… »', 'Je conclus : « Donc… »'],
  ex: ['Je définis le mot important.', 'J’explique dans l’ordre : « d’abord », « puis », « enfin ».', 'Je termine par une phrase qui répond à la question.'],
  de: ['Je liste le matériel ou les données.', 'J’écris les étapes, une par ligne.', 'Je dis ce que l’on doit observer.']
};
AMORCES.or = AMORCES.vo = AMORCES.gr; AMORCES.pr = AMORCES.ce = AMORCES.de;
const amorce = k => `<details class="aide"><summary>${ic('pen', 20)} Par où commencer ?</summary><ol class="etapes">${(AMORCES[k] || AMORCES.ra).map(x => `<li>${x}</li>`).join('')}</ol></details>`;
const RELU = 'J’ai relu mes accords, mes verbes et ma ponctuation.|Relis ta réponse une fois, seulement pour l’orthographe.';
const grille = (id, i) => { const g = GRILLES[id + ':' + i]; if (!g) return null; return [...g, ...(['ec', 'ex'].includes(CONTENU[id].exos[i][0]) ? [RELU] : [])].map(x => x.split('|')); };
function vueGrille() {
  const g = grille(X.id, X.i), r = X.r; r.g ||= {};
  if (!r.fini) return `<section class="card"><h3>Relis ta réponse et coche ce qui y est</h3>${g.map((x, i) => `<div class="coche"><button class="cb" role="checkbox" aria-checked="${!!r.g[i]}" data-act="gr" data-i="${i}"><i>${ic('check', 20, 4)}</i><span>${x[0]}</span></button></div>`).join('')}<p class="info">Coche seulement ce qui est vraiment écrit. Personne d’autre ne voit cette grille.</p><button class="btn" data-act="grok">Voir quoi améliorer</button></section>`;
  const m = g.filter((_, i) => !r.g[i]), n = g.length - m.length;
  return `<section class="card ${m.length ? '' : 'fo'} prete" role="status"><h3>${m.length ? `${n} sur ${g.length}. ${n ? 'Voici comment la compléter' : 'On construit la réponse ensemble'} :` : 'Tout y est, bravo !'}</h3>${m.length ? `<ul class="ess">${m.map(x => `<li>${x[1]}</li>`).join('')}</ul><p class="info">Tu peux compléter ta réponse juste au-dessus, puis continuer.</p>` : ''}</section><button class="btn" data-act="exosuite">Continuer</button>`;
}
A.gr = e => { const t = $('#txt'); if (t && !t.disabled) X.r.v = t.value; X.r.g[e.dataset.i] = X.r.g[e.dataset.i] ? 0 : 1; rendu(true); };
A.grok = () => { const g = grille(X.id, X.i); if (X.r.fini) return; X.r.fini = 1; X.r.s = g.filter((_, i) => X.r.g[i]).length / g.length; finExo(X.r.s); rendu(true); };

/* Comprendre ses erreurs : la cause est notée avec la réponse, et une action est proposée. */
const CAUSES = { s: 'Je ne savais pas', l: 'J’ai mal lu', c: 'Erreur de calcul' };
function cause(ch, num) {
  const l = S.log[S.log.length - 1]; if (!l || l.c !== ch) return ''; const m = CH[ch]?.mat, ks = Object.keys(CAUSES).filter(k => k !== 'c' || num || m === 'maths' || m === 'pc');
  const CONS = { s: 'Ça s’apprend. Relis le rappel et la fiche « ' + CH[ch].nom + ' ».', l: 'Le réflexe : relire la question et repérer le verbe, puis les petits mots comme « ne… pas » ou « au moins ».', c: 'Le réflexe : poser le calcul étape par étape, puis vérifier l’ordre de grandeur.' }[l.w];
  return `<section class="cause"><p><b>Qu’est-ce qui s’est passé ?</b> <small>Facultatif</small></p><div class="row wrap">${ks.map(k => `<button class="jr" data-act="cause" data-k="${k}" aria-pressed="${l.w === k}">${CAUSES[k]}</button>`).join('')}</div>${CONS ? `<p role="status">${CONS}</p>` : ''}</section>`;
}
A.cause = e => { const l = S.log[S.log.length - 1], k = e.dataset.k; if (l.w === k) delete l.w; else l.w = k; save(); rendu(true); };
const causes = depuis => { const L = S.log.filter(l => l.w && l.d >= depuis), n = { s: 0, l: 0, c: 0 }; L.forEach(l => n[l.w]++); return { n, t: L.length, max: Object.keys(n).sort((a, b) => n[b] - n[a])[0] }; };
const CONSEIL = { s: ['Relire la fiche avant de refaire le QCM.', 'erreurs', 'Revoir mes erreurs'], l: ['Lire chaque question deux fois, et entourer le verbe.', 'methode/consigne', 'Comprendre une consigne'], c: ['Faire une série d’automatismes, deux fois par semaine.', 'automatismes', 'M’entraîner au calcul'] };
const carteCauses = () => { const c = causes(Date.now() - 30 * 864e5); if (c.t < 3) return ''; const k = CONSEIL[c.max]; return `<section class="card"><h2>D’où viennent mes erreurs</h2><p class="info">Selon mes choix des 30 derniers jours, toutes matières réunies.</p>${Object.keys(CAUSES).map(x => `<div><p class="row sp"><span>${CAUSES[x]}</span><b>${c.n[x]}</b></p>${jauge(c.n[x], c.t, CAUSES[x] + ' : ' + c.n[x] + ' sur ' + c.t)}</div>`).join('')}<p><b>Le plus utile :</b> ${k[0]}</p>${lien(k[1], k[2], 'gris')}</section>`; };

/* Schémas à compléter */
const schemasDe = id => SCHEMAS.map((s, i) => ({ s, i })).filter(x => x.s[0] === id);
const dessin = (s, bons, cour) => `<svg class="sch" viewBox="0 0 320 220" role="img" aria-label="${esc(s[2])}">${s[3]}${s[4].map((p, i) => `<g ${bons ? `data-act="schp" data-i="${i}"` : ''} class="num ${!bons ? '' : bons[i] ? 'ok' : i === cour ? 'la' : ''}"><circle cx="${p[0]}" cy="${p[1]}" r="20" fill="transparent" stroke="none"/><circle class="r" cx="${p[0]}" cy="${p[1]}" r="12"/><text x="${p[0]}" y="${p[1] + 5}" text-anchor="middle">${i + 1}</text></g>`).join('')}</svg>`;
const legende = (s, bons) => `<ol class="ess">${s[4].map((p, i) => bons && !bons[i] ? '<li>…</li>' : `<li><b>${p[2]}.</b> ${fmt(p[3])}</li>`).join('')}</ol>`;
const schemaFiche = id => CONTENU[id].fig ? '' : schemasDe(id).map(({ s, i }) => `<section class="card"><h2>${s[2]}</h2>${dessin(s)}${legende(s)}<a class="btn gris" href="#/schema/${i}">Le compléter de mémoire</a></section>`).join('');
let Z = null;
V.schema = n => {
  const s = SCHEMAS[n]; if (!s) return V.schemas(); if (Z?.n !== +n) Z = PAUSES.sch[n] ||= { n: +n, t: s[2], i: 0, ok: {}, err: {}, non: [], ch: melange([...s[4].map(p => p[2]), ...s[5]]) };
  Z.le = Date.now(); const id = s[0], fini = Object.keys(Z.ok).length === s[4].length; if (fini) delete PAUSES.sch[n]; const nb1 = s[4].filter((_, i) => !Z.err[i]).length, pris = s[4].filter((_, i) => Z.ok[i]).map(p => p[2]);
  return { c: CH[id].mat, haut: barre('ch/' + id, s[2], Object.keys(Z.ok).length + ' sur ' + s[4].length), h: `<div class="etroit"><section class="card">${dessin(s, Z.ok, Z.i)}</section>${fini ? dit(`${nb1} du premier coup sur ${s[4].length}. ${nb1 === s[4].length ? 'Superbe !' : 'Refais-le demain de mémoire, tu verras la différence.'}`, nb1 === s[4].length ? 'wow' : 'ok') + `<section class="card"><h2>Le schéma complet</h2>${legende(s)}</section>${lien('ch/' + id, 'Retour au chapitre')}<button class="lienb" data-act="schr">Recommencer ce schéma</button>` : `<h2 class="quest">Quelle est la légende du numéro ${Z.i + 1} ?</h2><div class="choix">${Z.ch.filter(c => !pris.includes(c)).map(c => `<button data-act="schc" data-l="${esc(c)}" ${Z.non.includes(c) ? 'disabled class="ko"' : `aria-pressed="${Z.sel === c}" class="${Z.sel === c ? 'sel' : ''}"`}><span>${c}</span></button>`).join('')}</div><button class="btn valider" data-act="schv" ${Z.sel ? '' : 'disabled'}>${Z.sel ? 'Valider' : 'Choisis une légende'}</button><p class="info" role="status">${Z.msg || 'Touche un autre numéro sur le dessin pour changer de légende.'}</p>`}<button class="lienb" data-act="signaler" data-q="schéma ${esc(s[2])}">Signaler ce schéma</button></div>` };
};
A.schp = e => { const i = +e.dataset.i; if (Z.ok[i]) return; Z.i = i; Z.sel = null; Z.non = []; Z.msg = ''; rendu(true); };
A.schc = e => { Z.sel = e.dataset.l; rendu(true); $('[data-act=schv]')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
A.schv = () => {
  const s = SCHEMAS[Z.n], p = s[4][Z.i], l = Z.sel; if (!l) return; Z.sel = null;
  if (l !== p[2]) { Z.err[Z.i] = 1; Z.non.push(l); const j = s[4].findIndex(x => x[2] === l); Z.msg = j >= 0 ? `« ${l} » est bien sur le dessin, mais pas au numéro ${Z.i + 1}.` : `« ${l} » n’est pas sur ce dessin.`; return rendu(true); }
  Z.ok[Z.i] = 1; Z.non = []; Z.msg = `<b>${p[2]}.</b> ${fmt(p[3])}`; const n = s[4].length;
  if (Object.keys(Z.ok).length === n) noter({ ch: s[0], k: s[1] }, s[4].filter((_, i) => !Z.err[i]).length / n, 'schema');
  else do Z.i = (Z.i + 1) % n; while (Z.ok[Z.i]);
  rendu(true); scrollTo({ top: 0, behavior: 'smooth' });
};
A.schr = () => { delete PAUSES.sch[Z.n]; Z = null; rendu(); };
V.schemas = () => {
  const l = SCHEMAS.map((s, i) => ({ s, i })).filter(x => S.seen[x.s[0]]), M = ['svt', 'maths'].filter(m => l.some(x => CH[x.s[0]].mat === m));
  return { c: 'violet', haut: barre('autrement', 'Schémas à compléter'), h: l.length ? dit('Place chaque légende sur le dessin. C’est un bon moyen de vérifier que tu as compris.') + M.map(m => `<h2 class="tit">${MATIERES[m].nom}</h2><div class="tuiles">${l.filter(x => CH[x.s[0]].mat === m).map(x => tuile('schema/' + x.i, m, x.s[2], CH[x.s[0]].nom)).join('')}</div>`).join('') : dit('Les schémas concernent la SVT et les maths. Coche d’abord les chapitres vus en classe.', 'hm') + lien('matieres', 'Choisir mes chapitres') };
};

/* Bilan de la semaine : les sept derniers jours. Rien n'est envoyé sans un appui sur « Partager ». */
function semaine() {
  const deb = plusJours(jour(), -6), t0 = +new Date(deb + 'T00:00'), L = S.log.filter(l => l.d >= t0 && l.c && CH[l.c]), av = S.log.filter(l => l.d < t0), m = a => moy(a.map(l => l.s)), chs = [...new Set(L.map(l => l.c))];
  const js = new Set(L.map(l => jour(new Date(l.d)))).size, pc = L.length ? Math.round(m(L) * 100) : null;
  const pr = chs.map(c => { const a = av.filter(l => l.c === c).slice(-8), b = L.filter(l => l.c === c); return a.length >= 3 && b.length >= 3 ? { c, a: m(a), b: m(b.slice(-8)) } : null; }).filter(x => x && x.b - x.a >= .1).sort((x, y) => (y.b - y.a) - (x.b - x.a))[0];
  const mx = chs.map(c => ({ c, l: L.filter(l => l.c === c) })).filter(x => x.l.length >= 3).map(x => ({ c: x.c, v: m(x.l) })).sort((a, b) => b.v - a.v)[0], ex = Object.entries(S.exam).filter(([, e]) => e.etat === 'fini' && e.fin >= t0);
  const progres = !L.length ? '' : pr ? `« ${CH[pr.c].nom} » : de ${Math.round(pr.a * 100)} % à ${Math.round(pr.b * 100)} % de réussite.` : mx && mx.v >= .5 ? `« ${CH[mx.c].nom} » : ${Math.round(mx.v * 100)} % de réussite cette semaine.` : `J’ai travaillé ${pl(js, 'jour')} et répondu à ${pl(L.length, 'question')}. La régularité compte.`;
  const faibles = MATS.flatMap(m => vusOK(m)).map(c => ({ c, v: maitrise(c.id) })).filter(x => x.v != null && x.v < .8).sort((a, b) => a.v + (PRINC.includes(a.c.mat) ? 0 : .1) - b.v - (PRINC.includes(b.c.mat) ? 0 : .1)), neuf = MATS.flatMap(m => vusOK(m)).find(c => maitrise(c.id) == null), pri = faibles[0]?.c || neuf || null;
  return { deb, L, js, pc, chs, progres, pri, ex, k: causes(t0) };
}
const texteSemaine = b => { const D = d => dateFr(d, { day: 'numeric', month: 'long' }); return `Mon bilan de révision, du ${D(b.deb)} au ${D(jour())}\n\nTravail : ${pl(b.L.length, 'réponse')}, sur ${pl(b.js, 'jour')} et ${pl(b.chs.length, 'chapitre')}.\n${b.pc == null ? '' : `Réussite : ${b.pc} %.\n`}${b.ex.map(([k, e]) => { const [br, ep] = trouveEp(k); return ep ? `Brevet blanc : ${ep.titre}, ${br.titre}, ${nb(noteExam(ep, e).n20)} sur 20.\n` : ''; }).join('')}${b.progres ? 'Ma réussite : ' + b.progres + '\n' : ''}${b.pri ? `Ma priorité : ${CH[b.pri.id].nom} (${MATIERES[b.pri.mat].nom}).\n` : ''}`; };
V.semaine = () => {
  const b = semaine(), haut = hero('Ma semaine', `Du ${dateFr(b.deb, { day: 'numeric', month: 'long' })} à aujourd’hui`, b.js >= 3 ? 'wow' : 'ok');
  if (!b.L.length) return { c: 'jaune', tab: 'progres', haut, h: dit('Pas encore de réponse ces sept derniers jours. Cinq minutes suffisent pour repartir.') + lien('flash/5', 'Faire un Flash de 5 min') };
  return { c: 'jaune', tab: 'progres', haut, h: `<div class="etroit"><div class="g2"><section class="card fo"><h3>${b.js > 1 ? 'Jours travaillés' : 'Jour travaillé'}</h3><p>${b.js}</p></section><section class="card fo"><h3>${b.L.length > 1 ? 'Réponses' : 'Réponse'}</h3><p>${b.L.length}</p></section></div>
  <section class="card"><h2>${ic('star', 24)} Ma réussite</h2><p>${b.progres}</p><p class="info">${b.pc} % de bonnes réponses en tout, sur ${pl(b.chs.length, 'chapitre')}. Les questions deviennent plus difficiles quand tu progresses.</p></section>
  ${b.pri ? `<section class="card"><h2>${ic('flag', 24)} Ma priorité</h2><p><b>${b.pri.nom}</b>, en ${nomBas(b.pri.mat)}.</p>${b.k.t >= 3 ? `<p>Cause la plus fréquente de mes erreurs : « ${CAUSES[b.k.max].toLowerCase()} ». ${CONSEIL[b.k.max][0]}</p>` : ''}${lien('ch/' + b.pri.id, 'Travailler ce chapitre')}</section>` : ''}
  <section class="card"><h2>Le partager, si tu veux</h2><p>Tu choisis. Rien n’est envoyé tout seul. Voici le texte exact :</p><p class="ta">${esc(texteSemaine(b)).replace(/\n/g, '<br>')}</p><button class="btn gris" data-act="partsem">Partager ce bilan</button></section></div>` };
};
A.partsem = async () => { const t = texteSemaine(semaine()); try { if (navigator.share) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); toast('Bilan copié. Tu peux le coller dans un message.'); } } catch (e) { if (e?.name !== 'AbortError') toast('Le partage n’a pas marché. Tu peux copier le texte à la main.'); } };

/* Dernière ligne droite : les six dernières semaines. Le calendrier (moteur.js) s'y resserre. */
const joursAvant = () => Math.round((new Date(JOUR_BREVET + 'T12:00') - new Date(jour() + 'T12:00')) / 864e5);
function carteDroite() {
  const j = joursAvant(), D = x => dateFr(x, { day: 'numeric', month: 'long' }); if (j <= 0) return '';
  if (jour() < DROITE) return `<section class="card"><h2>${ic('flag', 24)} Dernière ligne droite</h2><p>Elle commence le ${D(DROITE)}, six semaines avant le brevet. Le calendrier se resserre : une activité de plus par jour, un brevet blanc par semaine, puis une dernière semaine plus légère.</p></section>`;
  const fait = S.plan && S.plan.fin === JOUR_BREVET && jour(new Date(S.plan.cree)) >= DROITE;
  return `<section class="card evc"><h2>${ic('flag', 24)} Dernière ligne droite : J−${j}</h2><p>${j <= 7 ? 'Dernière semaine : on relit, on revoit ses erreurs et on dort bien. Plus de brevet blanc.' : 'Un brevet blanc par semaine, tes chapitres fragiles et tes erreurs. Un jour manqué se rattrape, sans panique.'}</p>${fait ? lien('calendrier', 'Voir mon calendrier') : '<button class="btn" data-act="droite">Resserrer mon calendrier</button>'}</section>`;
}
A.droite = () => { if (!S.pref.jours.length) return toast('Choisis au moins un jour dans ton calendrier.'); S.pref.cible = ''; faireplan(); toast('Ton calendrier est prêt jusqu’au brevet.'); aller('calendrier'); rendu(); };
