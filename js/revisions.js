/* Rappels du cours après une erreur, fiche dans une fenêtre, et page « Mes révisions ». Le choix du rappel est dans moteur.js. */
/* Une évaluation et la série « comme au brevet » ne montrent les rappels qu'au bilan. */
const examen = q => q.src === 'diag' || q.route === 'automatismes/brevet';
const boutonFiche = (ch, t = 'Voir la fiche') => CONTENU[ch] ? `<button type="button" class="btn gris" data-act="fiche" data-id="${ch}">${ic('book', 20)} ${t}</button>` : '';
const rappel = it => { if (!CONTENU[it.ch]) return ''; const k = cleRappel(it), t = k && texteRappel(it.ch, k, 1); return `<section class="card rappel"><h3>${ic('book', 20)} ${t ? 'À retenir' : 'Pour revoir le cours'}</h3>${t ? `<p>${fmt(t)}</p>` : ''}${boutonFiche(it.ch, 'Voir la fiche « ' + CH[it.ch].nom + ' »')}</section>`; };
const rappelExamen = q => { const c = q[5].find(c => S.seen[c] && CONTENU[c]) || q[5].find(c => CONTENU[c]); return c ? `<details class="rev"><summary>Rappel du cours : ${CH[c].nom}</summary>${rappel({ ch: c, q: '', exp: q[4] })}</details>` : ''; };

/* La fiche s'ouvre par-dessus la question : on la ferme, et on retrouve la série au même endroit. Le chronomètre du Flash attend. */
let gelee = 0;
const degeler = () => { if (gelee && Q?.fin) Q.fin += Date.now() - gelee; gelee = 0; };
A.fiche = e => {
  if ($('dialog.relire')) return; const id = e.dataset.id, d = CONTENU[id], w = document.createElement('dialog'), dans = location.hash === '#/quiz' && Q?.it; if (!d) return; w.className = 'relire vfiche'; w.setAttribute('aria-label', 'Fiche ' + CH[id].nom);
  w.innerHTML = `<div class="row sp"><h2>${CH[id].nom}</h2><button class="btn gris" data-x="1" autofocus>Fermer</button></div><h3>L’essentiel</h3><ul class="ess">${d.e.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>${figure(d.fig)}<h3>Exemple</h3><p>${fmt(d.x)}</p><h3>Le piège</h3><p>${fmt(d.p)}</p><button class="btn" data-x="1">${dans ? 'Revenir à ma série' : 'Revenir'}</button>`;
  w.addEventListener('click', x => { if (x.target === w || x.target.closest('[data-x]')) w.close(); }); w.addEventListener('close', () => { degeler(); w.remove(); });
  if (dans && Q.fin) gelee = Date.now(); document.body.append(w); w.showModal(); w.scrollTop = 0;
};
addEventListener('hashchange', degeler);

/* Mes révisions : les rappels des erreurs, par matière puis par chapitre. « Mes erreurs » fait revenir les questions, cette page garde le cours. */
V.revisions = m => {
  completerRappels(); const M = MATS.filter(x => Object.keys(S.rev).some(c => CH[c]?.mat === x && CONTENU[c])), n = rappelsARevoir(), due = erreursDues().length;
  if (!M.length) return { c: 'violet', haut: barre('autrement', 'Mes révisions'), h: dit('Rien ici pour l’instant. Quand tu te trompes, je garde le rappel du cours sur cette page.', 'ok') + lien('reviser', 'Choisir un entraînement') };
  const nbm = x => rappelsARevoir(x); m = M.includes(m) ? m : M.includes(O.rev) ? O.rev : M.find(nbm) || M[0]; O.rev = m;
  const ligne = (c, [k, e]) => { const t = texteRappel(c, k); return t ? `<li class="rap ${e.ok ? 'su' : ''}"><p>${fmt(t)}</p><div class="row wrap"><small>${pl(e.n, 'erreur')}, la dernière ${dateFr(jour(new Date(e.d)))}</small><button class="jr" data-act="rapok" data-c="${c}" data-k="${k}" aria-pressed="${!!e.ok}">${e.ok ? ic('check', 16, 4) + ' Je sais' : 'Je sais'}</button></div></li>` : ''; };
  const der = c => Math.max(...Object.values(S.rev[c]).map(e => e.d)), reste = c => Object.entries(S.rev[c]).filter(([k, e]) => !e.ok && texteRappel(c, k)).length;
  const chs = Object.keys(S.rev).filter(c => CH[c]?.mat === m && CONTENU[c] && Object.keys(S.rev[c]).length).sort((a, b) => (reste(b) > 0) - (reste(a) > 0) || der(b) - der(a));
  const bloc = (c, i) => { const L = Object.entries(S.rev[c]).sort((a, b) => b[1].d - a[1].d), F = L.filter(x => !x[1].ok), K = L.filter(x => x[1].ok), q = Object.keys(S.err).filter(x => x.split(':')[0] === c).length; return `<details class="card theme ${m}" ${(O.revc && CH[O.revc]?.mat === m ? c === O.revc : !i && F.length) ? 'open' : ''}><summary><h2>${CH[c].nom}</h2><span class="cpt">${F.length || ic('check', 16, 4)}</span></summary>${F.length ? `<ul class="raps">${F.map(x => ligne(c, x)).join('')}</ul>` : '<p class="info">Tu sais tout ce qui était à revoir ici. Bravo !</p>'}${K.length ? `<details class="rev plus"><summary>Je sais (${K.length})</summary><ul class="raps">${K.map(x => ligne(c, x)).join('')}</ul></details>` : ''}<div class="row wrap">${boutonFiche(c)}${q ? lien('erreurs/' + c, 'Refaire ' + pl(q, 'question'), 'gris') : lien('qcm/' + c, 'Faire un QCM', 'gris')}</div></details>`; };
  return { c: 'violet', haut: barre('autrement', 'Mes révisions', '', `<div class="row onglets">${M.map(x => `<a class="onglet" ${x === m ? 'aria-current="page"' : ''} href="#/revisions/${x}">${ic(x, 20)}${MATIERES[x].nom}${nbm(x) ? ` (${nbm(x)})` : ''}</a>`).join('')}</div>`), h: dit(n ? `Voici le cours lié à tes erreurs : ${pl(n, 'rappel')} à retenir. Lis-en deux ou trois à la fois.` : 'Tu as tout retenu. Un nouveau rappel arrivera si tu te trompes.', n ? 'ok' : 'wow') + (due ? lien('erreurs', 'Revoir ' + pl(Math.min(due, 12), 'question') + ' du jour') : '') + chs.map(bloc).join('') };
};
A.rapok = e => { const x = S.rev[e.dataset.c]?.[e.dataset.k]; if (!x) return; if (x.ok) delete x.ok; else x.ok = 1; save(); const y = scrollY; O.revc = e.dataset.c; rendu(); scrollTo(0, y); toast(x.ok ? 'Bien. Tu le retrouveras dans « Je sais ».' : 'Je le remets à revoir.'); };
