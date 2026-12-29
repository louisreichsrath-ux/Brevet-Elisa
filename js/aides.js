/* Lecture à voix haute, réponse orale (après accord), tutoriel et aide de chaque page. */
const HAUT = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
/* Un texte écrit devient un texte à dire : fractions, puissances, symboles. */
function enMots(t) {
  return String(t).replace(/\[\[(.+?)\|(.+?)\]\]/g, ' $1 sur $2 ').replace(/\*\*|<[^>]+>/g, '').replace(/\bcm²/g, 'centimètres carrés').replace(/\bcm³/g, 'centimètres cubes').replace(/\bm²/g, 'mètres carrés').replace(/\bm³/g, 'mètres cubes')
    .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => m === '²' ? ' au carré' : m === '³' ? ' au cube' : ' puissance ' + [...m].map(c => HAUT[c]).join('').replace('-', 'moins '))
    .replace(/_{2,}|…{2,}|\.{4,}/g, ' à compléter ').replace(/×/g, ' fois ').replace(/÷/g, ' divisé par ').replace(/=/g, ' égale ').replace(/≈/g, ' environ égal à ').replace(/≤/g, ' inférieur ou égal à ').replace(/≥/g, ' supérieur ou égal à ').replace(/√/g, ' racine carrée de ').replace(/(^|[\s(])[−–-]\s?(?=[\dxa-z])/g, '$1 moins ').replace(/−/g, ' moins ').replace(/→/g, ' donne ').replace(/[«»]/g, '').replace(/\s+/g, ' ').trim();
}
function dis(t) {
  if (!S.pref.lire) return;
  if (!window.speechSynthesis) return toast('Ce navigateur ne sait pas lire à voix haute.');
  taire(); const l = t.match(/[^.!?:;]+[.!?:;]*/g) || [], v = voix(); /* phrase par phrase : certains navigateurs coupent les textes longs */
  l.forEach(p => { const u = new SpeechSynthesisUtterance(p.trim()); u.lang = 'fr-FR'; u.rate = .95; if (v) u.voice = v; speechSynthesis.speak(u); });
}
const texteQuestion = () => { if (Q?.it) { const it = Q.it; return enMots(it.q) + (/[.?!]$/.test(it.q) ? ' ' : '. ') + (it.type === 'num' ? '' : (it.type === 'multi' ? 'Plusieurs réponses sont possibles. ' : '') + it.choix.map((c, i) => 'Réponse ' + 'ABCDE'[i] + ' : ' + enMots(it.type === 'multi' ? c[0] : c)).join('. ') + '.'); } return X ? enMots(CONTENU[X.id].exos[X.i][1]) : ''; };
A.lireq = () => dis(texteQuestion());
A.lirec = () => { if (Q?.rep) dis((Q.rep.s >= .75 ? 'Bien vu. ' : (Q.it.type === 'multi' ? 'Les bonnes réponses sont : ' : 'La réponse est : ') + enMots(Q.it.type === 'num' ? Q.it.rep[0] : Q.it.bon) + '. ') + enMots(Q.it.exp)); else if (J?.r != null && location.hash === '#/jeu/intrus') dis('L’intrus : ' + J.x.x.a + '. ' + enMots(J.x.ex)); else if (X?.r) dis(enMots(CONTENU[X.id].exos[X.i][3])); };
const lireAussi = t => S.pref.lire ? `<button class="lienb" data-act="lirec">${ic('son', 18)} ${t}</button>` : '';
A.liref = e => { const d = CONTENU[e.dataset.id]; dis('L’essentiel. ' + d.e.map(enMots).join('. ') + '. Exemple. ' + enMots(d.x) + '. Le piège. ' + enMots(d.p)); };
/* Bouton visible sur tous les écrans : il autorise ou coupe la lecture. Coupé au départ. */
const barreVoix = () => { const b = $('#voix'); b.setAttribute('aria-checked', !!S.pref.lire); b.innerHTML = `${ic('son', 20)}<span>Lecture à voix haute</span><i></i>`; };
function lectureAuto(nom) { if (S.pref.lire && nom === 'quiz' && Q?.it && !Q.rep && Q.lu !== Q.it) { Q.lu = Q.it; dis(texteQuestion()); } }

/* Réponse orale. Rien n'est écouté avant l'accord, et chaque écoute commence par un appui. */
const SR = () => window.SpeechRecognition || window.webkitSpeechRecognition;
let R0 = null; /* écoute en cours */
const barreAudio = () => !S.pref.lire && !SR() ? '' : `<div class="row wrap audio">${S.pref.lire ? `<button class="btn gris" data-act="lireq">${ic('son', 20)} Réécouter</button>` : ''}${SR() ? `<button class="btn gris" data-act="micro" aria-pressed="${!!R0}">${ic('mic', 20)} ${R0 ? 'Je t’écoute…' : 'Répondre à voix haute'}</button>` : ''}</div><p class="info" id="micm" role="status"></p>`;
const micMsg = t => { const e = $('#micm'); if (e) e.textContent = t; };
const couper = () => { const r = R0; R0 = null; try { r?.abort(); } catch { /* déjà arrêtée */ } };
A.micro = () => { if (R0) { try { R0.stop(); } catch { couper(); } return; } if (!S.pref.micro) { const d = $('#dlgmic'); d.dataset.go = 1; return d.showModal(); } ecouter(); };
A.micoui = () => { const d = $('#dlgmic'), go = d.dataset.go; S.pref.micro = 1; save(); d.close(); if (go) ecouter(); else rendu(true); };
A.micnon = () => { $('#dlgmic').close(); };
async function ecouter() {
  const C = SR(); if (!C || R0) return; taire(); const r = new C(), cible = Q?.it || X?.id + '/' + X?.i; r.lang = 'fr-FR'; r.maxAlternatives = 5; r.interimResults = false; r.continuous = false; R0 = r;
  /* Si l'appareil sait reconnaître la voix sans internet, on l'impose : le son ne sort pas de l'appareil. */
  try { if (await C.available?.({ langs: ['fr-FR'], processLocally: true }) === 'available') r.processLocally = true; } catch { /* non proposé par ce navigateur */ }
  /* Android refuse de demander l'accès au micro quand la bulle d'une autre appli flotte sur l'écran. */
  let demande = false; try { demande = (await navigator.permissions.query({ name: 'microphone' })).state === 'prompt'; } catch { /* non proposé par ce navigateur */ }
  if (R0 !== r) return;
  const bouton = on => { const b = $('[data-act=micro]'); if (b) { b.setAttribute('aria-pressed', on); b.lastChild.textContent = on ? ' Je t’écoute…' : ' Répondre à voix haute'; } };
  let recu = false;
  r.onresult = e => { recu = true; const l = [...e.results[0]].map(a => a.transcript.trim()).filter(Boolean); R0 = null; if ((Q?.it || X?.id + '/' + X?.i) === cible) entendu(l); };
  r.onerror = e => { if (e.error === 'aborted') return; recu = true; micMsg({ 'not-allowed': 'Le micro n’est pas autorisé. Si une bulle d’une autre appli flotte sur l’écran, ferme-la, puis réessaie. Sinon, autorise le micro dans les réglages du navigateur, ou réponds avec les boutons.', 'service-not-allowed': 'La reconnaissance vocale est bloquée ici. Réponds avec les boutons.', 'no-speech': 'Je n’ai rien entendu. Réessaie, plus près du micro.', network: 'Il faut internet pour reconnaître ta voix. Réponds avec les boutons.', 'audio-capture': 'Je ne trouve pas de micro.' }[e.error] || 'Ça n’a pas marché. Réessaie ou réponds avec les boutons.'); };
  r.onend = () => { if (R0 === r) R0 = null; bouton(false); if (!recu) micMsg('Je n’ai rien entendu. Réessaie, plus près du micro.'); };
  try { r.start(); bouton(true); micMsg(Q?.it?.type === 'multi' ? 'Dis les lettres, par exemple « A et C ».' : Q?.it?.type === 'qcm' ? 'Dis « réponse A », ou dis la réponse.' : 'Dis ta réponse.'); if (demande) micMsg('Ton appareil va demander l’accès au micro : accepte. S’il refuse de demander, ferme la bulle de l’autre appli qui flotte sur l’écran, puis réessaie.'); } catch { R0 = null; bouton(false); micMsg('Le micro ne démarre pas. Réponds avec les boutons.'); }
}
const simple = t => enMots(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
/* Quelle réponse a été dite ? D'abord le texte exact, puis la lettre ou le rang, puis les mots en commun. -1 si on n'est pas sûr. */
/* « A et C », « réponses B, D » : plusieurs lettres dites d'un coup. Vide si un autre mot se glisse dans la phrase. */
const LETTRES = { a: 0, ah: 0, b: 1, be: 1, bee: 1, c: 2, ce: 2, ces: 2, d: 3, de: 3, des: 3, dee: 3, e: 4, euh: 4 };
function lettresDites(l) { for (const d of l.map(simple)) { const m = d.replace(/^(je (coche|dis|choisis) )?(la |les )?(reponses?|lettres?) /, '').split(' ').filter(x => x && x !== 'et' && x !== 'puis'); if (m.length && m.length <= 5 && m.every(x => x in LETTRES)) return [...new Set(m.map(x => LETTRES[x]))]; } return []; }
function choixDit(l, choix) {
  const C = choix.map(simple), D = l.map(simple).filter(Boolean);
  for (const d of D) { const i = C.indexOf(d); if (i >= 0) return i; }
  const LET = [['a', 'ah', 'as'], ['b', 'be', 'bee', 'bes'], ['c', 'ce', 'ces', 'ses', 'sait', 'c est'], ['d', 'de', 'des', 'dee']], RG = [['premiere', 'premier', '1', '1re', '1ere', 'un', 'une'], ['deuxieme', 'seconde', '2', '2e', 'deux'], ['troisieme', '3', '3e', 'trois'], ['quatrieme', 'derniere', '4', '4e', 'quatre']];
  for (const d of D) { const m = d.match(/^(?:(?:c est |je dis |je choisis )?(?:la )?(?:reponse|lettre|proposition) )(?:la )?(.+)$/), x = m ? m[1] : d; let i = LET.findIndex(L => L.includes(x)); if (i < 0 && m) i = RG.findIndex(L => L.includes(x)); if (i < 0) i = RG.findIndex(L => 'la ' + L[0] === x || L[0] === x); if (i >= 0 && i < choix.length) return i; }
  let best = [-1, 0], sec = 0; for (const d of D) { const M = new Set(d.split(' ')); C.forEach((c, i) => { const W = [...new Set(c.split(' '))], n = W.filter(w => M.has(w)).length, s = 2 * n / (W.length + M.size); if (i === best[0]) best[1] = Math.max(best[1], s); else if (s > best[1]) { sec = best[1]; best = [i, s]; } else sec = Math.max(sec, s); }); }
  return best[1] >= .6 && best[1] - sec >= .15 ? best[0] : -1;
}
const MOTSN = { zero: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60, cent: 100, mille: 1000 };
const nombreDit = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/[a-z]+/g, m => m in MOTSN ? MOTSN[m] : m).replace(/\bmoins\s*/g, '-').replace(/\s*\bplus\b\s*/g, '+').replace(/\s*\bvirgule\b\s*/g, ',').replace(/\s*\bsur\b\s*/g, '/').replace(/\s*\bfois\b\s*/g, '×').replace(/\s*\bau carre\b/g, '²').replace(/\s*\bau cube\b/g, '³').replace(/\s*\begale?\b\s*/g, '=').replace(/(\d) (?=\d{3}\b)/g, '$1').trim();
/* On montre toujours ce qui a été compris. C'est l'élève qui valide : une mauvaise écoute ne compte jamais comme une erreur. */
function entendu(l) {
  if (!l.length) return micMsg('Je n’ai rien entendu. Réessaie.');
  if (Q?.it && !Q.rep && Q.it.type === 'multi') { const L = lettresDites(l), i = L.length ? -1 : choixDit(l, Q.it.choix.map(c => c[0])); if (i >= 0) L.push(i); if (!L.length) return micMsg('J’ai entendu « ' + l[0] + ' », mais je ne sais pas quelles réponses cocher. Dis par exemple « A et C ».'); L.forEach(i => cocherCase(i, true)); return micMsg('J’ai entendu « ' + l[0] + ' ». J’ai coché ' + L.map(i => 'ABCDE'[i]).join(', ') + '. Corrige si besoin, puis valide.'); }
  if (Q?.it && !Q.rep && Q.it.type === 'qcm') { const i = choixDit(l, Q.it.choix); if (i < 0) return micMsg('J’ai entendu « ' + l[0] + ' », mais je ne sais pas quelle réponse choisir. Dis « réponse A », B, C ou D.'); choisir(i); return micMsg('J’ai entendu « ' + l[0] + ' ». Si c’est bien ça, valide.'); }
  const c = $('#rep'), t = $('#txt'); if (c && !c.disabled) { c.value = /\d/.test(nombreDit(l[0])) ? nombreDit(l[0]) : l[0]; micMsg('J’ai entendu « ' + l[0] + ' ». Corrige si besoin, puis valide.'); c.focus(); } else if (t && !t.disabled) { t.value = (t.value ? t.value.trimEnd() + ' ' : '') + l[0]; micMsg('C’est ajouté. Relis et corrige si besoin.'); }
}

/* Aide de chaque page : une phrase ou deux, repliable, et désactivable dans Réglages. */
const AIDES = {
  matieres: 'Touche une matière, puis coche les chapitres vus en classe.',
  matiere: 'La case : je l’ai vu en classe. La flèche : j’ouvre le chapitre.',
  nouveau: 'Coche ce que tu viens de voir en classe. Quelques questions vérifient ensuite que c’est bien compris.',
  evaluer: 'Choisis une matière. Réponds sans chercher ailleurs, même si tu hésites.',
  reviser: 'Choisis selon le temps que tu as.',
  autrement: 'Tes erreurs, tes révisions, les fiches résumés, ton calendrier, l’oral, et des petits jeux pour faire une pause utile.',
  videos: 'Choisis une matière, puis touche un chapitre pour voir ses vidéos et ses cours. Ils s’ouvrent en dehors de l’application.',
  ch: 'Suis les étapes dans l’ordre : la fiche, le QCM, puis les exercices. Tu peux refaire le QCM : les questions changent.',
  fiche: 'Lis l’essentiel, puis l’exemple. Le piège est l’erreur la plus fréquente à éviter.',
  exos: 'Essaie d’abord sans l’indice. Pour les réponses rédigées, la grille te dit quoi améliorer.',
  erreurs: 'Tes questions ratées reviennent le lendemain, puis 3 jours et 7 jours après. Elles partent quand tu les réussis.',
  revisions: 'Après une erreur, le rappel du cours est gardé ici, par matière et par chapitre. Touche « Je sais » quand tu l’as retenu.',
  automatismes: 'Des calculs rapides, de tête ou au brouillon, comme dans la première partie de l’épreuve de maths, où la calculatrice est interdite. Dans les autres séries de maths, tu as une calculatrice quand il en faut une.',
  intensif: 'Chaque bonne réponse d’une mission ajoute une brique à ta tour. Une mission mélange calculs rapides et chapitres fragiles.',
  resumes: 'À lire avant une série ou un contrôle. Au brevet, aucune fiche n’est autorisée : elles ne s’ouvrent donc qu’après ta réponse.',
  resume: 'Lis une ligne, cache-la, puis redis-la. Pour les explications et l’exemple, ouvre la fiche complète.',
  schemas: 'Choisis un dessin. Il montre seulement les chapitres que tu as cochés.',
  schema: 'Choisis la légende du numéro en couleur. Tu peux toucher un autre numéro sur le dessin.',
  semaine: 'Ce bilan regarde les sept derniers jours. Tu décides de le garder pour toi ou de le partager.',
  methode: 'Ces méthodes servent dans plusieurs matières. Lis-en une avant de faire un exercice du même type.',
  oral: 'Prépare ta soutenance étape par étape, puis chronomètre-toi.',
  calendrier: 'Choisis tes jours et ton temps, puis crée ton calendrier. Les chapitres fragiles passent en premier.',
  agenda: 'Tu enregistres un fichier, puis tu l’ouvres dans Google Agenda sur un ordinateur.',
  brevet: 'Les épreuves sont chronométrées et de plus en plus difficiles. Tu peux faire une pause et reprendre plus tard.',
  progres: 'Change de matière en haut. Le radar montre tes points forts, la courbe montre ton évolution.',
  profil: 'Ajoute ton bulletin en PDF ou écris tes moyennes. Elles servent à choisir ton niveau de départ.',
  reglages: 'Touche un titre pour l’ouvrir. Tu peux y revoir le tutoriel, dans « Aide et voix ».' };
const aideActive = () => S.pref.aide !== 0;
const aidePage = nom => aideActive() && AIDES[nom] ? `<details class="aidec" ${S.pref.aidevu?.[nom] ? '' : 'open'}><summary data-act="aidec" data-n="${nom}">${ic('bulb', 20)} Aide sur cette page</summary><p>${AIDES[nom]}</p></details>` : '';
A.aidec = e => { const ferme = e.parentElement.open; (S.pref.aidevu ||= {})[e.dataset.n] = ferme ? 1 : 0; save(); };

/* Tutoriel : court, à passer quand on veut, à revoir dans Réglages. */
const TUTO = [
  ['wow', 'Bonjour, moi c’est Baghera !', 'Je t’accompagne jusqu’au brevet. Je te montre l’application en huit petites étapes. Touche-moi quand tu veux : je ronronne.', null],
  ['ok', '1. Coche ce que tu as vu', 'Dans Matières, coche les chapitres vus en classe. Je ne te questionne que sur ceux-là. Plus tard, touche « J’ai vu un nouveau chapitre » pour en ajouter.', 'list'],
  ['ok', '2. Fais une petite évaluation', 'Dix questions au maximum par matière. Ce n’est pas une note : c’est pour savoir par où commencer.', 'check'],
  ['ok', '3. Révise selon ton temps', 'Dans Réviser, choisis 5 minutes, 30 minutes ou une heure. Tu peux aussi ouvrir un chapitre : la fiche, le QCM, puis les exercices. À la fin d’un QCM, « Faire une autre série » te donne d’autres questions.', 'book'],
  ['hm', '4. Aide-toi pendant les questions', 'Choisis ta réponse, puis touche « Valider » : avant, tu peux changer d’avis. Si tu vois « Plusieurs réponses possibles », coche toutes les bonnes : une case fausse retire des points. Un indice, une calculatrice ou un brouillon s’affichent quand ils sont utiles. Tu peux t’arrêter et reprendre plus tard.', 'calc'],
  ['ok', '5. Révise autrement', 'Dans Autrement, tes erreurs reviennent jusqu’à ce que tu les réussisses, et « Mes révisions » garde le rappel du cours de chacune. Tu y trouves aussi les fiches résumés, ton calendrier, l’oral et des mini-jeux. L’onglet Vidéos complète tes fiches.', 'bulb'],
  ['ok', '6. Entraîne-toi en vrai', 'Dans Brevet, les épreuves sont chronométrées et notées comme à l’examen. Commence par la première marche.', 'clock'],
  ['ok', '7. Regarde tes progrès', 'Dans Progrès, ton radar et ta courbe avancent avec toi. « Je suis prête » s’affiche quand une matière est solide.', 'bars'],
  ['wow', '8. Règle l’application à ton goût', 'Balaye la page pour changer d’onglet. Tu peux masquer ou déplacer la barre. Dans Réglages, choisis la lecture à voix haute, la réponse orale ou l’écran allumé.', 'gear']];
V.tuto = n => {
  const i = Math.min(TUTO.length - 1, Math.max(0, +n || 0)), [m, t, x, p] = TUTO[i], fin = i === TUTO.length - 1;
  return { c: 'jaune', tab: 'reglages', haut: barre(i ? 'tuto/' + (i - 1) : 'matieres', 'Découvrir l’application', (i + 1) + ' sur ' + TUTO.length, `<div class="pts" aria-hidden="true">${TUTO.map((_, j) => `<i class="${j <= i ? 'ok' : ''}"></i>`).join('')}</div>`), h: `<div class="etroit tuto">${baghera(170, m, null)}<h2>${p ? ic(p, 26) + ' ' : ''}${t}</h2><p>${x}</p>${fin ? '<button class="btn" data-act="tutofin">C’est parti !</button>' : lien('tuto/' + (i + 1), 'Suivant')}${fin ? '' : '<button class="lienb" data-act="tutofin">Passer le tutoriel</button>'}</div>` };
};
A.tutofin = () => { S.pref.tuto = 2; save(); aller('matieres'); };
A.tutonon = () => { S.pref.tuto = 2; save(); rendu(true); toast('Tu le retrouveras dans Réglages.'); };
/* 1 : ancien tutoriel vu ou refusé, on propose une seule fois la nouvelle version. 2 : à jour. */
const inviteTuto = () => S.pref.tuto === 2 ? '' : S.pref.tuto ? '<p class="pied tutom">L’application a changé. <a href="#/tuto">Revoir le tutoriel</a> <button class="lienb" data-act="tutonon">Non merci</button></p>' : `<section class="card tutoi"><p><b>Première visite ?</b> Je te montre tout en une minute.</p><div class="row wrap"><a class="btn gris" href="#/tuto">Voir le tutoriel</a><button class="lienb" data-act="tutonon">Non merci</button></div></section>`;

/* Réglages : interrupteurs */
const inter = (act, on, t, s) => `<button class="inter" role="switch" aria-checked="${!!on}" data-act="${act}"><span><b>${t}</b><small>${s}</small></span><i></i></button>`;
const reglagesAide = () => pli(`<section class="card"><h2>Barre d’onglets</h2>${choixBarre()}</section>`) + pli(`<section class="card"><h2>Aide et voix</h2>${inter('raide', aideActive(), 'Aide sur chaque page', 'Une phrase d’explication en haut des pages.')}${inter('rlire', S.pref.lire, 'Lecture à voix haute', 'Les questions des quiz sont lues, et un bouton lit les fiches et les corrections. Le même bouton est visible sur tous les écrans.')}${SR() ? inter('rmicro', S.pref.micro, 'Répondre à voix haute', 'Demande ton accord. Ta voix peut être envoyée à l’éditeur du navigateur, par exemple Google.') : '<p class="info">Ce navigateur ne permet pas de répondre à voix haute.</p>'}${inter('rron', S.pref.ron !== 0, 'Ronron de Baghera', 'Un petit son quand tu la touches.')}${navigator.wakeLock ? inter('recran', S.pref.ecran, 'Garder l’écran allumé', 'Pour lire une fiche ou écrire au brouillon. S’arrête après 10 minutes sans rien toucher, sauf pendant un chronomètre. Use un peu plus la batterie.') : '<p class="info">Ce navigateur ne permet pas de garder l’écran allumé.</p>'}${inter('rest', S.pref.est !== 0, 'Estimation sur 20', 'Dans Progrès, une estimation face au brevet. Tu peux la masquer si elle te stresse.')}<a class="btn gris" href="#/tuto">Revoir le tutoriel</a></section>`);
A.raide = () => { S.pref.aide = aideActive() ? 0 : 1; if (S.pref.aide) S.pref.aidevu = {}; save(); rendu(true); };
A.rron = () => { S.pref.ron = S.pref.ron === 0 ? 1 : 0; save(); rendu(true); if (S.pref.ron) ronronner(); };
A.recran = async () => { S.pref.ecran = S.pref.ecran ? 0 : 1; save(); rendu(true); await veillerEcran(); if (S.pref.ecran && !verrou) toast('Le téléphone refuse pour l’instant. L’économie de batterie est peut-être active.', 5000); };
/* Écran allumé : le navigateur rend le verrou quand l'application passe à l'arrière-plan, on le redemande au retour.
   Oubliée sur une table, l'application laisse l'écran s'éteindre après 10 minutes, sauf si un chronomètre tourne. */
let verrou = null, demandeEcran = false;
async function veillerEcran() {
  const veut = !!S.pref.ecran && !document.hidden && (chronoLance() || Date.now() - vuActif < 6e5);
  if (!veut) { const v = verrou; verrou = null; try { await v?.release(); } catch { /* déjà rendu */ } return; }
  if (verrou || demandeEcran || !navigator.wakeLock) return; demandeEcran = true;
  try { const v = await navigator.wakeLock.request('screen'); verrou = v; v.addEventListener('release', () => { if (verrou === v) verrou = null; }); } catch { /* batterie faible ou refus : on réessaiera */ }
  demandeEcran = false;
}
setInterval(veillerEcran, 5000); document.addEventListener('visibilitychange', veillerEcran);
A.rest = () => { S.pref.est = S.pref.est === 0 ? 1 : 0; save(); rendu(true); };
A.rlire = () => { S.pref.lire = S.pref.lire ? 0 : 1; if (!S.pref.lire) taire(); if (Q) Q.lu = null; save(); rendu(true); };
A.rmicro = () => { if (S.pref.micro) { couper(); S.pref.micro = 0; save(); return rendu(true); } const d = $('#dlgmic'); delete d.dataset.go; d.showModal(); };
