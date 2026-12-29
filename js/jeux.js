/* Mini-jeux de réflexion : une pause utile. Rien n'est noté et rien n'entre dans les progrès. */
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
  const vu = l.filter(x => vus(x.m || x[0]).length), base = vu.length >= 6 ? vu : l, deja = pioche[cle] ||= []; let c = base.filter(x => !deja.includes(x)); if (!c.length) { deja.length = 0; c = base; }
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
const nouveauJeu = k => { const s = J?.k === k ? J.serie : 0; if (k === 'compte') { J = compte(); J.dep = [...J.n]; } else if (k === 'intrus') { const x = pioche(INTRUS, k); J = { k, x, c: melange([...x.l, x.x]) }; } else { const x = pioche(ORDRES, k); let c; do c = melange(x[2]); while (c.every((e, i) => e === x[2][i])); J = { k, x, c, o: [] }; } J.serie = s; PAUSES.jeu[k] = J; };
const JEUX = { compte: 'Le compte est bon', intrus: 'L’intrus', ordre: 'Dans l’ordre' };
V.jeu = k => {
  if (!JEUX[k]) return V.autrement(); if (J?.k !== k) { if (PAUSES.jeu[k]) J = PAUSES.jeu[k]; else nouveauJeu(k); } J.le = Date.now();
  const suite = `<button class="btn" data-act="jeunv">Un autre</button><a class="lienb" href="#/autrement">Arrêter là</a>`, haut = barre('autrement', JEUX[k], J.serie > 1 ? J.serie + ' de suite' : '');
  const fin = (ok, t) => `<section class="cor ${ok ? 'ok' : 'ko'}" role="status"><h2>${ok ? 'Bien vu !' : 'Pas cette fois.'}</h2><p>${t}</p></section>${suite}`, note = '<p class="info">Pour jouer : ce n’est pas noté.</p>';
  if (k === 'compte') {
    const gagne = J.n.includes(J.but);
    return { c: 'violet', haut, h: `<div class="etroit"><section class="card but"><p>Atteins</p><b>${J.but}</b></section><div class="cartes" role="group" aria-label="Nombres">${J.n.map((x, i) => x == null ? '<button class="vide" disabled aria-label="Carte utilisée"></button>' : `<button data-act="jeun" data-i="${i}" aria-pressed="${J.sel === i}" ${gagne || J.vu ? 'disabled' : ''}>${x}</button>`).join('')}</div>${gagne || J.vu ? '' : `<div class="cartes ops" role="group" aria-label="Opérations">${Object.keys(OPS).map(o => `<button data-act="jeuo" data-o="${o}" aria-pressed="${J.op === o}">${o}</button>`).join('')}<button data-act="jeuz" aria-label="Annuler le dernier calcul" ${J.hist.length ? '' : 'disabled'}>↶</button></div>`}<p class="info" role="status">${J.msg || (J.dit.length ? J.dit.join(' puis ') : 'Touche un nombre, une opération, puis un autre nombre. Tu n’es pas obligée d’utiliser toutes les cartes.')}</p>${gagne ? fin(true, J.dit.join('<br>')) : J.vu ? fin(false, 'Une solution :<br>' + J.pas.join('<br>')) : '<button class="lienb" data-act="jeus">Voir une solution</button>' + note}</div>` };
  }
  if (k === 'intrus') { const fini = J.r != null, bon = J.c[J.r] === J.x.x; return { c: 'violet', haut, h: `<div class="etroit"><p class="tags"><span class="tag">${MATIERES[J.x.m].nom}</span></p><h2 class="quest">Trois vont ensemble. Lequel est l’intrus ?</h2><p>${J.x.q}</p><div class="choix images">${J.c.map((c, i) => { const cl = !fini ? '' : c === J.x.x ? 'ok' : i === J.r ? 'ko' : 'off', se = !fini && J.sel === i; return `<button data-act="jeui" data-i="${i}" ${fini ? 'disabled' : `aria-pressed="${se}"`} class="${se ? 'sel' : cl}" aria-label="${esc(c.a)}${cl === 'ok' ? ', c’est l’intrus' : ''}"><svg viewBox="0 0 100 80" aria-hidden="true">${c.d}</svg>${c.n || (fini && c.a.length < 20) ? `<span>${c.n ? fmt(c.n) : maj(c.a)}</span>` : ''}${cl === 'ok' || cl === 'ko' ? `<i>${ic(cl === 'ok' ? 'check' : 'cross', 18, 4)}</i>` : ''}</button>`; }).join('')}</div>${fini ? fin(bon, (bon ? '' : `L’intrus : <b>${J.x.x.n ? fmt(J.x.x.n) : J.x.x.a}</b>. `) + fmt(J.x.ex) + (S.pref.lire ? `<br>${lireAussi('Écouter l’explication')}` : '')) : `<button class="btn valider" data-act="jeuiv" ${J.sel == null ? 'disabled' : ''}>${J.sel == null ? 'Choisis une carte' : 'Valider'}</button>` + (S.pref.lire ? `<button class="btn gris" data-act="jeulire">${ic('son', 20)} Écouter les cartes</button>` : '') + note}</div>` }; }
  const bon = J.x[2];
  return { c: 'violet', haut, h: `<div class="etroit"><p class="tags"><span class="tag">${MATIERES[J.x[0]].nom}</span></p><h2 class="quest">${J.x[1]}</h2><p class="info">${J.fini ? '' : 'Touche les cartes dans le bon ordre. Touche-en une à nouveau pour l’enlever.'}</p><div class="ordre">${(J.fini ? bon : J.c).map((e, i) => { const p = J.o.indexOf(e), juste = J.fini && J.o[i] === e; return `<button data-act="jeur" data-i="${i}" aria-pressed="${!J.fini && p >= 0}" ${J.fini ? 'disabled' : ''} class="${J.fini ? (juste ? 'ok' : 'ko') : ''}"><i>${J.fini ? i + 1 : p >= 0 ? p + 1 : ''}</i><span>${fmt(e[0])}${J.fini && e[1] ? `<small>${e[1]}</small>` : ''}</span></button>`; }).join('')}</div>${J.fini ? fin(J.gagne, J.gagne ? 'Tout est à sa place.' : 'Voici le bon ordre. En vert, ce que tu avais bien placé.') : J.o.length === bon.length ? '<button class="btn" data-act="jeuv">Vérifier</button>' : note}</div>` };
};
const jeuFin = ok => { J.serie = ok ? (J.serie || 0) + 1 : 0; };
const maj = t => t[0].toUpperCase() + t.slice(1);
A.jeulire = () => dis('Trois vont ensemble. ' + J.x.q + ' ' + J.c.map((c, i) => 'Carte ' + (i + 1) + ' : ' + c.a).join('. ') + '.');
A.jeunv = () => { nouveauJeu(J.k); rendu(); };
A.jeui = e => { if (J.r != null) return; J.sel = +e.dataset.i; rendu(true); $('[data-act=jeuiv]')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
A.jeuiv = () => { if (J.r != null || J.sel == null) return; J.r = J.sel; J.sel = null; jeuFin(J.c[J.r] === J.x.x); rendu(true); $('main [data-act=jeunv]').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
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
