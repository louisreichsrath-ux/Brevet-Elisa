/* Réglages : installer, mettre à jour, transférer, effacer. Et l'ajout du calendrier à un agenda. */
let INST = null, MAJ = false, F = null; /* invite d'installation, nouvelle version prête, fichier choisi */
const installee = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const jourMs = t => dateFr(jour(new Date(t)), { day: 'numeric', month: 'long', year: 'numeric' });
const resume = D => `${pl(Object.keys(D.seen).length, 'chapitre vu', 'chapitres vus')}, ${pl(D.log.length, 'réponse')}, ${pl(Object.values(D.exam).filter(e => e.etat === 'fini').length, 'épreuve blanche terminée', 'épreuves blanches terminées')}`;
/* Date de la dernière sauvegarde dans un fichier : simple repère, gardé sur l'appareil. */
const noterSauve = () => { S.pref.sauve = Date.now(); save(); if (location.hash.startsWith('#/reglages')) rendu(true); };
const agoSauve = () => S.pref.sauve ? Math.max(0, Math.round((Date.now() - S.pref.sauve) / 864e5)) : null;
const rappelSauve = () => { const j = agoSauve(); return S.log.length >= 100 && (j == null || j > 30) ? `<p class="info">${j == null ? 'Tes progrès ne sont enregistrés que sur cet appareil.' : `Ta dernière sauvegarde date de ${j} jours.`} <a href="#/reglages/copie">En faire une copie</a></p>` : ''; };
const vierge = D => !D.log.length && !Object.keys(D.seen).length && !Object.keys(D.exam).length && !Object.keys(D.notes).length;
function telecharger(nom, txt, type) { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([txt], { type })); a.href = u; a.download = nom; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); }
const fichierProgres = () => new File([exporter()], 'progres-brevet-' + jour() + '.txt', { type: 'text/plain' });
const peutPartager = () => { try { return !!navigator.canShare?.({ files: [new File(['x'], 'x.txt', { type: 'text/plain' })] }); } catch { return false; } };

V.reglages = ou => {
  const c = copieImport();
  return { c: 'jaune', tab: 'reglages', haut: hero('Réglages', 'L’application, tes données et tes fichiers.'), h: `<div class="cols">
  <section class="card"><h2>Version ${APP.v}</h2><p>Publiée le ${dateFr(APP.d, { day: 'numeric', month: 'long', year: 'numeric' })}.</p><p id="majm" role="status">${MAJ ? 'Une nouvelle version est prête.' : ''}</p>${MAJ ? '<button class="btn" data-act="relancer">Relancer l’application</button>' : '<button class="btn" data-act="maj">Vérifier les mises à jour</button>'}<p class="info">Une mise à jour garde toujours tes résultats et tes progrès.</p></section>
  ${reglagesAide()}
  ${(x => ou === 'copie' ? x.replace('<details', '<details open') : x)(pli(`<section class="card"><h2>Passer sur un autre appareil</h2><p>Tes réponses, tes notes et ton calendrier restent sur cet appareil. Pour les retrouver ailleurs, enregistre-les dans un fichier.</p><p class="info">Dernière sauvegarde : ${agoSauve() == null ? 'aucune pour l’instant' : agoSauve() ? 'il y a ' + pl(agoSauve(), 'jour') : 'aujourd’hui'}.</p><p><b>1. Ici</b></p>${peutPartager() ? '<button class="btn" data-act="partager">Partager mon fichier</button><button class="lienb" data-act="exporter">Enregistrer le fichier sur l’appareil</button>' : '<button class="btn" data-act="exporter">Enregistrer mon fichier</button>'}<p><b>2. Sur l’autre appareil</b></p><p>Ouvre l’application, puis l’onglet Réglages, et choisis ce fichier.</p><label class="btn gris" for="imp">Ouvrir un fichier<input type="file" id="imp" accept=".txt,.json,text/plain,application/json" data-chg="imp"></label><p id="impm" class="info" role="status">Le fichier contient tes notes. Envoie-le seulement à toi-même ou à tes parents.</p>${c ? `<button class="lienb" data-act="annimp">${O.ann ? 'Confirmer : revenir à l’état d’avant' : 'Annuler le dernier import'}</button>` : ''}</section>`))}
  ${pli(`<section class="card"><h2>Mon calendrier dans Google Agenda</h2><p>Ajoute tes jours de révision à ton agenda.</p>${lien('agenda', 'Ajouter à mon agenda')}</section>`)}
  ${pli(`<section class="card"><h2>Installer l’application</h2>${installee() ? '<p>L’application est installée sur cet appareil. Elle fonctionne aussi sans internet.</p>' : `${INST ? '<p>Elle s’ouvre alors comme les autres applis, même sans internet.</p><button class="btn" data-act="installer">Installer l’application</button>' : ''}<p><b>Android :</b> dans Chrome, menu ⋮, puis « Ajouter à l’écran d’accueil » ou « Installer ».</p><p><b>Ordinateur :</b> dans Chrome ou Edge, l’icône d’installation apparaît dans la barre d’adresse.</p>`}</section>`)}
  ${pli(`<section class="card"><h2>Mes données</h2><p>Il n’y a ni compte, ni publicité, ni suivi.</p>${saveOK ? '' : '<p class="fort">Attention : la sauvegarde est bloquée par ce navigateur.</p>'}<button class="btn gris" data-act="raz">${O.raz ? 'Confirmer : tout effacer' : 'Effacer mes progrès'}</button>${O.raz ? '<button class="lienb" data-act="nonraz">Ne rien effacer</button>' : ''}</section>`)}
  ${pli(`<section class="card"><h2>Aide et sources</h2><p>D’où vient le contenu, et la liste des questions signalées.</p><a class="btn gris" href="#/aide">Ouvrir l’aide</a></section>`)}
  <section class="marque"><img src="img/logo.webp" width="720" height="720" alt="All Intelligent"></section></div>` };
};
A.nonraz = () => { O.raz = 0; rendu(true); };
A.installer = async () => { const i = INST; if (!i) return; INST = null; i.prompt(); try { await i.userChoice; } catch { /* fenêtre fermée */ } if (location.hash.startsWith('#/reglages')) rendu(true); };
A.relancer = () => { save(); location.reload(); };
A.maj = async b => {
  const m = t => { const e = $('#majm'); if (e) e.textContent = t; }; if (!('serviceWorker' in navigator)) return m('Ce navigateur ne permet pas la vérification. Recharge la page.');
  m('Vérification en cours…'); b.disabled = true;
  try {
    const r = await navigator.serviceWorker.getRegistration(); if (!r) throw 0; await r.update(); const n = r.installing || r.waiting;
    if (n) { m('Une nouvelle version arrive…'); await new Promise((ok, ko) => { const f = () => n.state === 'activated' ? ok() : n.state === 'redundant' ? ko() : 0; n.addEventListener('statechange', f); f(); setTimeout(ko, 6e4); }); MAJ = true; }
    if (MAJ) { if (location.hash.startsWith('#/reglages')) rendu(true); return; } m('Tu as déjà la dernière version.');
  } catch { m('Je n’ai pas pu vérifier. Regarde ta connexion, puis réessaie.'); }
  b.disabled = false;
};

/* Transfert */
A.exporter = () => { const f = fichierProgres(); f.text().then(t => { telecharger(f.name, t, 'text/plain'); noterSauve(); toast('Fichier enregistré dans tes téléchargements.'); }); };
A.partager = async () => { try { await navigator.share({ files: [fichierProgres()], title: 'Mes progrès, Objectif brevet' }); noterSauve(); } catch (e) { if (e?.name !== 'AbortError') A.exporter(); } };
async function lireImport(f) {
  const m = $('#impm'); if (f.size > 8e6) { m.textContent = 'Ce fichier est trop gros pour venir de l’application. Rien n’a changé ici.'; return; }
  let r; try { r = lireTransfert(await f.text()); if (!r.err && vierge(r.d)) r = { err: 'Ce fichier ne contient aucun progrès. Rien n’a changé ici.' }; } catch { r = { err: 'Je n’arrive pas à lire ce fichier. Rien n’a changé ici.' }; }
  if (r.err) { m.textContent = r.err; return; } F = r; O.rmp = 0; aller('import');
}
V.import = () => {
  if (!F) return V.reglages(); const v = vierge(S), cf = conflits(S, F.d), enc = Object.keys(F.d.exam).filter(k => S.exam[k] && S.exam[k].etat !== 'fini' && !cf.includes(k)); F.ch ||= {};
  const etatEx = (k, e) => e.etat === 'fini' ? `finie, ${nb(noteExam(trouveEp(k)[1], e).n20)} sur 20` : e.etat === 'corr' ? 'à corriger' : 'en cours', choixEx = k => { const [br, ep] = trouveEp(k), g = F.ch[k] || (F.d.exam[k].etat === 'fini' ? 'b' : 'a'); return `<div role="group" aria-label="${ep.titre}, ${br.titre}"><p><b>${ep.titre}, ${br.titre}</b><br>Quelle version garder ?</p><div class="row wrap">${[['a', 'Cet appareil', S.exam[k]], ['b', 'Le fichier', F.d.exam[k]]].map(([v, t, e]) => `<button class="jr" data-act="garder" data-k="${k}" data-v="${v}" aria-pressed="${g === v}">${t} : ${etatEx(k, e)}</button>`).join('')}</div></div>`; };
  return { c: 'jaune', tab: 'reglages', haut: barre('reglages', 'Mon fichier'), h: `<div class="etroit"><section class="card"><h2>Rien n’est encore changé</h2><table class="nt"><tr><td>Le fichier${F.le ? ', du ' + jourMs(F.le) : ''}</td><td>${resume(F.d)}</td></tr><tr><td>Cet appareil</td><td>${v ? 'aucun progrès' : resume(S)}</td></tr></table></section>
  <section class="card">${v ? '<button class="btn" data-act="reunir">Installer ces progrès ici</button>' : `<h2>Réunir les deux</h2><p>Les réponses du fichier s’ajoutent à celles d’ici. Rien n’est compté deux fois.</p>${cf.map(choixEx).join('')}${enc.length ? '<p class="info">Une épreuve blanche est en cours sur cet appareil. Elle est gardée telle quelle.</p>' : ''}<button class="btn" data-act="reunir">Réunir les deux</button>`}<button class="lienb" data-act="nonimp">Ne rien changer</button></section>
  ${v ? '' : `<section class="card"><h2>Remplacer</h2><p>Les progrès de cet appareil (${pl(S.log.length, 'réponse')}) sont remplacés par ceux du fichier.</p><button class="btn gris" data-act="remplacer">${O.rmp ? 'Confirmer : remplacer les progrès d’ici' : 'Remplacer par le fichier'}</button></section>`}</div>` };
};
const finImport = N => { if (!importer(N)) return toast('Il n’y a pas assez de place. Rien n’a changé.'); F = null; Q = X = E = null; viderPauses(); O.rmp = O.ann = 0; toast('C’est fait. Tes progrès sont à jour.'); aller('progres', true); };
A.reunir = () => { if (F) finImport(reunir(S, F.d, F.ch)); };
A.garder = e => { F.ch[e.dataset.k] = e.dataset.v; rendu(true); };
A.remplacer = () => { if (!F) return; if (!O.rmp) { O.rmp = 1; return rendu(true); } finImport(F.d); };
A.nonimp = () => { F = null; aller('reglages'); };
A.annimp = () => { if (!O.ann) { O.ann = 1; return rendu(true); } O.ann = 0; toast(annulerImport() ? 'L’import est annulé.' : 'Je n’ai pas pu annuler.'); rendu(true); };

/* Agenda */
V.agenda = () => {
  const n = new Set(aVenir().map(p => p.d)).size, h = barre('calendrier', 'Vers mon agenda');
  if (!n) return { c: 'jaune', tab: 'reviser', haut: h, h: `<div class="etroit">${dit('Crée d’abord ton calendrier. Ensuite, je le prépare pour ton agenda.')}${lien('calendrier', 'Voir mon calendrier')}</div>` };
  return { c: 'jaune', tab: 'reviser', haut: h, h: `<div class="cols"><section class="card"><h2>1. Prépare le fichier</h2><p>${pl(n, 'jour')} de révision, jusqu’au ${dateFr(S.plan.fin, { day: 'numeric', month: 'long' })}. Les activités déjà faites n’y sont pas.</p><label for="heure">Je commence à</label><input type="time" id="heure" value="${S.pref.heure || '17:30'}" data-chg="heure"><button class="btn" data-act="ics">Enregistrer le fichier d’agenda</button><p class="info">Le fichier s’appelle « revisions-brevet.ics ».</p></section>
  <section class="card"><h2>2. Ouvre-le dans Google Agenda</h2><p>Google prévoit cet import <b>sur un ordinateur</b>. Les événements apparaissent ensuite sur le téléphone, avec le même compte Google.</p><ol class="etapes"><li>Ouvre <a href="https://calendar.google.com/" target="_blank" rel="noopener">Google Agenda</a>, puis Paramètres.</li><li>Choisis « Importer et exporter ».</li><li>Sélectionne le fichier, choisis l’agenda, puis « Importer ».</li></ol><p class="info">Conseil : crée un agenda à part, par exemple « Révisions ». Si ton calendrier change, tu pourras le supprimer et importer le nouveau, sans doublons.</p><p class="info">Agenda ne se met pas à jour tout seul : après un changement, refais le fichier.</p><details class="src"><summary>Sources</summary><p><a href="https://support.google.com/calendar/answer/37118?hl=fr" target="_blank" rel="noopener">Aide Google Agenda : importer des événements</a></p></details></section></div>` };
};
A.ics = () => { telecharger('revisions-brevet.ics', agendaIcs(location.origin + location.pathname), 'text/calendar'); toast('Fichier d’agenda enregistré.'); };
