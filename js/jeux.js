/* Mini-jeux de réflexion : une pause utile. Rien n'est noté et rien n'entre dans les progrès. */
/* L'intrus : matière, consigne facultative, trois éléments qui vont ensemble, l'intrus, l'explication. */
const INTRUS = [
  ['maths', ['21', '33', '45'], '35', '21, 33 et 45 sont des multiples de 3. 3 + 5 = 8, donc 35 n’en est pas un.'],
  ['maths', ['4', '9', '25'], '15', '4, 9 et 25 sont des carrés parfaits : 2², 3² et 5². 15 n’en est pas un.'],
  ['maths', ['2', '11', '23'], '27', '2, 11 et 23 sont premiers. 27 est divisible par 3 et par 9.'],
  ['maths', ['[[1|2]]', '0,5', '50 %'], '[[5|2]]', 'Les trois premiers valent tous 0,5. [[5|2]] vaut 2,5.'],
  ['maths', ['cylindre', 'cône', 'boule'], 'pyramide', 'Une pyramide n’a que des faces planes. Les trois autres ont une surface courbe.'],
  ['maths', ['10³', '1 000', '10² × 10'], '10 × 3', '10 × 3 = 30. Les trois autres valent 1 000.'],
  ['fr', ['métaphore', 'comparaison', 'personnification'], 'alexandrin', 'L’alexandrin est un vers de douze syllabes. Les autres sont des figures de style.'],
  ['fr', ['mais', 'donc', 'car'], 'très', '« Très » est un adverbe. Les autres sont des conjonctions de coordination.'],
  ['fr', ['doucement', 'rapidement', 'joliment'], 'monument', '« Monument » est un nom. Les autres sont des adverbes en -ment.'],
  ['fr', ['imparfait', 'passé simple', 'futur simple'], 'subjonctif', 'Le subjonctif est un mode. Les autres sont des temps de l’indicatif.'],
  ['fr', ['sujet', 'attribut du sujet', 'COD'], 'adjectif', 'L’adjectif est une classe grammaticale. Les autres sont des fonctions.'],
  ['svt', ['estomac', 'intestin grêle', 'œsophage'], 'poumon', 'Le poumon sert à la respiration. Les autres font partie du tube digestif.'],
  ['svt', ['pétrole', 'charbon', 'gaz naturel'], 'vent', 'Le vent est une énergie renouvelable. Les autres sont des énergies fossiles.'],
  ['svt', ['ovaire', 'utérus', 'trompe'], 'testicule', 'Le testicule appartient à l’appareil reproducteur masculin.'],
  ['svt', ['bactérie', 'virus', 'levure'], 'anticorps', 'Un anticorps est une molécule de défense. Les autres sont des micro-organismes.'],
  ['svt', ['séisme', 'cyclone', 'éruption'], 'vaccination', 'La vaccination est un geste de santé. Les autres sont des aléas naturels.'],
  ['hg', ['Guadeloupe', 'Martinique', 'La Réunion'], 'Corse', 'La Corse est en France métropolitaine. Les autres sont des départements et régions d’outre-mer.'],
  ['hg', ['Staline', 'Hitler', 'Mussolini'], 'Churchill', 'Churchill dirige le Royaume-Uni, une démocratie. Les autres sont des dictateurs.'],
  ['hg', ['France', 'Allemagne', 'Italie'], 'Suisse', 'La Suisse n’est pas membre de l’Union européenne.'],
  ['hg', ['Jean Moulin', 'Lucie Aubrac', 'Charles de Gaulle'], 'Philippe Pétain', 'Pétain dirige le régime de Vichy, qui collabore. Les autres incarnent la Résistance.'],
  ['pc', ['Na⁺', 'Cl⁻', 'Fe²⁺'], 'H₂O', 'H₂O est une molécule. Les autres sont des ions, ils portent une charge.'],
  ['pc', ['volt', 'ampère', 'watt'], 'pile', 'La pile est un générateur. Les autres sont des unités.'],
  ['pc', ['fer', 'cuivre', 'aluminium'], 'verre', 'Le verre n’est pas un métal.'],
  ['techno', ['capteur de lumière', 'capteur de température', 'capteur de distance'], 'moteur', 'Le moteur agit. Les capteurs, eux, mesurent.'],
  ['emc', ['liberté', 'égalité', 'fraternité'], 'sécurité', 'La devise de la République est « Liberté, Égalité, Fraternité ».']
];
/* Dans l'ordre : matière, consigne, éléments déjà dans le bon ordre [texte, repère]. */
const ORDRES = [
  ['hg', 'Du plus ancien au plus récent', [['Attentat de Sarajevo', '1914'], ['Bataille de Verdun', '1916'], ['Révolution russe', '1917'], ['Armistice du 11 novembre', '1918']]],
  ['hg', 'Du plus ancien au plus récent', [['Invasion de la Pologne', '1939'], ['Appel du général de Gaulle', '1940'], ['Attaque de Pearl Harbor', '1941'], ['Débarquement de Normandie', '1944']]],
  ['hg', 'Du plus ancien au plus récent', [['Plan Marshall', '1947'], ['Construction du mur de Berlin', '1961'], ['Crise de Cuba', '1962'], ['Chute du mur de Berlin', '1989'], ['Fin de l’URSS', '1991']]],
  ['hg', 'Du plus ancien au plus récent', [['Traité de la CECA', '1951'], ['Traité de Rome', '1957'], ['Traité de Maastricht', '1992'], ['Pièces et billets en euros', '2002']]],
  ['hg', 'Du plus ancien au plus récent', [['Droit de vote des femmes', '1944'], ['Loi Neuwirth sur la contraception', '1967'], ['Loi Veil', '1975'], ['Loi sur la parité', '2000']]],
  ['svt', 'Le trajet des aliments', [['Bouche', 'mastication'], ['Œsophage', 'passage'], ['Estomac', 'brassage'], ['Intestin grêle', 'passage des nutriments dans le sang'], ['Gros intestin', 'ce qui n’est pas digéré']]],
  ['svt', 'Le trajet du message nerveux', [['Récepteur', 'il capte'], ['Nerf sensitif', 'il transmet au centre'], ['Centre nerveux', 'il traite'], ['Nerf moteur', 'il transmet l’ordre'], ['Muscle', 'il agit']]],
  ['svt', 'D’une cellule à la naissance', [['Ovulation', 'l’ovule est libéré'], ['Fécondation', 'les deux cellules s’unissent'], ['Nidation', 'l’embryon s’implante dans l’utérus'], ['Naissance', 'après environ neuf mois']]],
  ['pc', 'Du plus petit au plus grand', [['Atome', 'environ 0,1 nanomètre'], ['Virus', 'environ 100 nanomètres'], ['Cellule humaine', 'environ 10 micromètres'], ['Grain de riz', 'quelques millimètres']]],
  ['pc', 'De la plus petite distance à la plus grande', [['Rayon de la Terre', 'environ 6 400 km'], ['Terre-Lune', 'environ 384 000 km'], ['Terre-Soleil', 'environ 150 millions de km'], ['Une année-lumière', 'environ 9 500 milliards de km']]],
  ['maths', 'Du plus petit au plus grand', [['−2', ''], ['−0,5', ''], ['[[1|4]]', '0,25'], ['0,3', ''], ['[[2|3]]', 'environ 0,67']]],
  ['maths', 'Du plus petit au plus grand', [['10⁻²', '0,01'], ['0,1', ''], ['√4', '2'], ['2²', '4'], ['2³', '8']]],
  ['maths', 'Rédiger avec le théorème de Pythagore', [['Dire que le triangle est rectangle', 'la condition'], ['Écrire l’égalité avec les lettres', 'le théorème'], ['Remplacer par les longueurs', 'le calcul'], ['Conclure avec l’unité', 'la réponse']]],
  ['fr', 'Un paragraphe argumenté', [['Annoncer son idée', 'l’argument'], ['Expliquer cette idée', 'pourquoi'], ['Donner un exemple précis', 'la preuve'], ['Revenir à la question', 'la conclusion']]],
  ['techno', 'Le cycle de vie d’un objet', [['Extraire les matières premières', ''], ['Fabriquer', ''], ['Transporter vers les magasins', ''], ['Utiliser', ''], ['Recycler', '']]]
];
let J = null;
const pioche = (l, cle) => { /* on ne reprend pas les derniers tirés, et on préfère les matières déjà vues */
  const vu = l.filter(x => vus(x[0]).length), base = vu.length >= 6 ? vu : l, deja = pioche[cle] ||= []; let c = base.filter(x => !deja.includes(x)); if (!c.length) { deja.length = 0; c = base; }
  const x = melange(c)[0]; deja.push(x); return x;
};
/* Le compte est bon : on part d'une suite de calculs juste, donc une solution existe toujours. */
const OPS = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b };
function compte() {
  for (;;) {
    const n = Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 10)), pas = []; let r = n[0];
    for (let i = 1; i < 4; i++) { const o = melange(Object.keys(OPS)).find(o => { const v = OPS[o](r, n[i]); return v > 0 && v <= 120; }); const v = OPS[o](r, n[i]); pas.push(`${r} ${o} ${n[i]} = ${v}`); r = v; }
    if (r >= 12 && r <= 99 && !n.includes(r) && pas.filter(p => p.includes('×')).length <= 2) return { k: 'compte', but: r, n: melange(n), dep: null, pas, sel: null, op: null, hist: [], dit: [] };
  }
}
const nouveauJeu = k => { const s = J?.k === k ? J.serie : 0; if (k === 'compte') { J = compte(); J.dep = [...J.n]; } else if (k === 'intrus') { const x = pioche(INTRUS, k); J = { k, x, c: melange([...x[1], x[2]]) }; } else { const x = pioche(ORDRES, k); let c; do c = melange(x[2]); while (c.every((e, i) => e === x[2][i])); J = { k, x, c, o: [] }; } J.serie = s; PAUSES.jeu[k] = J; };
const JEUX = { compte: 'Le compte est bon', intrus: 'L’intrus', ordre: 'Dans l’ordre' };
V.jeu = k => {
  if (!JEUX[k]) return V.autrement(); if (J?.k !== k) { if (PAUSES.jeu[k]) J = PAUSES.jeu[k]; else nouveauJeu(k); } J.le = Date.now();
  const suite = `<button class="btn" data-act="jeunv">Un autre</button><a class="lienb" href="#/autrement">Arrêter là</a>`, haut = barre('autrement', JEUX[k], J.serie > 1 ? J.serie + ' de suite' : '');
  const fin = (ok, t) => `<section class="cor ${ok ? 'ok' : 'ko'}" role="status"><h2>${ok ? 'Bien vu !' : 'Pas cette fois.'}</h2><p>${t}</p></section>${suite}`, note = '<p class="info">Pour jouer : ce n’est pas noté.</p>';
  if (k === 'compte') {
    const gagne = J.n.includes(J.but);
    return { c: 'violet', haut, h: `<div class="etroit"><section class="card but"><p>Atteins</p><b>${J.but}</b></section><div class="cartes" role="group" aria-label="Nombres">${J.n.map((x, i) => x == null ? '<button class="vide" disabled aria-label="Carte utilisée"></button>' : `<button data-act="jeun" data-i="${i}" aria-pressed="${J.sel === i}" ${gagne || J.vu ? 'disabled' : ''}>${x}</button>`).join('')}</div>${gagne || J.vu ? '' : `<div class="cartes ops" role="group" aria-label="Opérations">${Object.keys(OPS).map(o => `<button data-act="jeuo" data-o="${o}" aria-pressed="${J.op === o}">${o}</button>`).join('')}<button data-act="jeuz" aria-label="Annuler le dernier calcul" ${J.hist.length ? '' : 'disabled'}>↶</button></div>`}<p class="info" role="status">${J.msg || (J.dit.length ? J.dit.join(' puis ') : 'Touche un nombre, une opération, puis un autre nombre. Tu n’es pas obligée d’utiliser toutes les cartes.')}</p>${gagne ? fin(true, J.dit.join('<br>')) : J.vu ? fin(false, 'Une solution :<br>' + J.pas.join('<br>')) : '<button class="lienb" data-act="jeus">Voir une solution</button>' + note}</div>` };
  }
  if (k === 'intrus') return { c: 'violet', haut, h: `<div class="etroit"><p class="tags"><span class="tag">${MATIERES[J.x[0]].nom}</span></p><h2 class="quest">Trois vont ensemble. Lequel est l’intrus ?</h2><div class="choix">${J.c.map((c, i) => `<button data-act="jeui" data-i="${i}" ${J.r != null ? 'disabled' : ''} class="${J.r == null ? '' : c === J.x[2] ? 'ok' : i === J.r ? 'ko' : 'off'}"><i>${'ABCD'[i]}</i><span>${fmt(c)}</span></button>`).join('')}</div>${J.r == null ? note : fin(J.c[J.r] === J.x[2], fmt(J.x[3]))}</div>` };
  const bon = J.x[2];
  return { c: 'violet', haut, h: `<div class="etroit"><p class="tags"><span class="tag">${MATIERES[J.x[0]].nom}</span></p><h2 class="quest">${J.x[1]}</h2><p class="info">${J.fini ? '' : 'Touche les cartes dans le bon ordre. Touche-en une à nouveau pour l’enlever.'}</p><div class="ordre">${(J.fini ? bon : J.c).map((e, i) => { const p = J.o.indexOf(e), juste = J.fini && J.o[i] === e; return `<button data-act="jeur" data-i="${i}" aria-pressed="${!J.fini && p >= 0}" ${J.fini ? 'disabled' : ''} class="${J.fini ? (juste ? 'ok' : 'ko') : ''}"><i>${J.fini ? i + 1 : p >= 0 ? p + 1 : ''}</i><span>${fmt(e[0])}${J.fini && e[1] ? `<small>${e[1]}</small>` : ''}</span></button>`; }).join('')}</div>${J.fini ? fin(J.gagne, J.gagne ? 'Tout est à sa place.' : 'Voici le bon ordre. En vert, ce que tu avais bien placé.') : J.o.length === bon.length ? '<button class="btn" data-act="jeuv">Vérifier</button>' : note}</div>` };
};
const jeuFin = ok => { J.serie = ok ? (J.serie || 0) + 1 : 0; };
A.jeunv = () => { nouveauJeu(J.k); rendu(); };
A.jeui = e => { if (J.r != null) return; J.r = +e.dataset.i; jeuFin(J.c[J.r] === J.x[2]); rendu(true); };
A.jeur = e => { if (J.fini) return; const x = J.c[+e.dataset.i], p = J.o.indexOf(x); if (p >= 0) J.o.splice(p, 1); else J.o.push(x); rendu(true); };
A.jeuv = () => { if (J.fini) return; J.fini = 1; J.gagne = J.x[2].every((e, i) => J.o[i] === e); jeuFin(J.gagne); rendu(true); };
A.jeuo = e => { J.op = J.op === e.dataset.o ? null : e.dataset.o; J.msg = J.sel == null ? 'Choisis d’abord un nombre.' : ''; if (J.sel == null) J.op = null; rendu(true); };
A.jeuz = () => { const h = J.hist.pop(); if (!h) return; J.n = h; J.dit.pop(); J.sel = J.op = null; J.msg = ''; rendu(true); };
A.jeus = () => { J.vu = 1; jeuFin(false); rendu(true); };
A.jeun = e => {
  const i = +e.dataset.i; J.msg = '';
  if (J.sel == null || J.op == null || J.sel === i) { J.sel = J.sel === i ? null : i; J.op = J.sel == null ? null : J.op; return rendu(true); }
  const a = J.n[J.sel], b = J.n[i], v = OPS[J.op](a, b); if (v <= 0) { J.msg = `${a} ${J.op} ${b} ne donne pas un nombre positif. Essaie dans l’autre sens.`; J.op = null; return rendu(true); }
  J.hist.push([...J.n]); J.dit.push(`${a} ${J.op} ${b} = ${v}`); J.n[J.sel] = null; J.n[i] = v; J.sel = J.op = null; if (v === J.but) jeuFin(true); rendu(true);
};
