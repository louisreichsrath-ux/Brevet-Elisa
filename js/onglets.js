/* Barre d'onglets : en bas, en haut, à gauche, à droite, ou masquée. Sans choix : en bas sur téléphone, à gauche sur grand écran.
   La flèche la masque ou la fait revenir. Les six points la déplacent par glisser-déposer ; un simple appui ouvre le choix des quatre côtés.
   Masquée, il reste une petite pastille : la lecture à voix haute et la flèche. */
const COTES = { haut: 'En haut', gauche: 'À gauche', droite: 'À droite', bas: 'En bas' };
const placeBarre = () => S.pref.bar || (innerWidth >= 900 ? 'gauche' : 'bas');
function placerBarre() {
  const b = document.body, grand = innerWidth >= 900, seul = b.classList.contains('seul') && !grand, sans = !!S.pref.barm || seul, p = placeBarre(), c = sans && p !== 'haut' ? 'bas' : p; b.dataset.cote = p;
  b.dataset.bar = c; b.classList.toggle('grand', grand); b.classList.toggle('sansnav', sans);
  b.classList.toggle('mince', innerWidth - (c === 'gauche' || c === 'droite' ? (grand ? 230 : 72) : 0) <= 350);
  b.classList.toggle('replie', !!S.pref.barm);
  const e = $('#barb'), t = S.pref.barm ? 'Afficher les onglets' : 'Masquer les onglets', a = { droite: 0, bas: 90, gauche: 180, haut: 270 }[p] + (S.pref.barm ? 180 : 0);
  e.hidden = seul; e.innerHTML = `<i style="transform:rotate(${a}deg)">${ic('next', 22, 2.5)}</i>`; e.setAttribute('aria-label', t); e.title = t;
  const g = $('#barg'); g.hidden = sans; if (!g.innerHTML) g.innerHTML = ic('grip', 22, 3);
  b.style.setProperty('--hb', c === 'haut' ? $('#bas').offsetHeight + 'px' : '0px');
}
const choixBarre = () => `<p>Fais-la glisser avec les six points, ou choisis sa place ici.</p><div class="cotes" role="group" aria-label="Place de la barre">${Object.entries(COTES).map(([k, t]) => `<button class="cote" data-act="cote" data-k="${k}" aria-pressed="${!S.pref.barm && placeBarre() === k}"><i class="ec ec-${k}"></i>${t}</button>`).join('')}</div>${inter('barm', !S.pref.barm, 'Afficher la barre', 'Tu peux aussi la masquer avec la flèche, et la faire revenir avec la même flèche.')}`;
const majBarre = foyer => { save(); rendu(true); if ($('#dlgbar').open) { $('#dlgbc').innerHTML = choixBarre(); } if (foyer) ($('#dlgbar').open ? $('#dlgbc') : $('#app')).querySelector(foyer)?.focus({ preventScroll: true }); };
A.barre = () => { if (S.pref.barm) delete S.pref.barm; else S.pref.barm = 1; majBarre(); $('#barb').focus({ preventScroll: true }); };
A.barplace = () => { if (glisse.fait || $('#dlgbar').open) return; $('#dlgbc').innerHTML = choixBarre(); $('#dlgbar').showModal(); };
A.cote = e => { const k = e.dataset.k; S.pref.bar = k; delete S.pref.barm; majBarre(`[data-k=${k}]`); };
A.barm = () => { if (S.pref.barm) delete S.pref.barm; else S.pref.barm = 1; majBarre('[data-act=barm]'); };
A.barfin = () => $('#dlgbar').close();
addEventListener('resize', placerBarre);

/* Glisser-déposer : le côté le plus proche du doigt s'allume, et la barre s'y pose quand on relâche. */
const glisse = { id: null, x: 0, y: 0, cote: '', fait: 0 };
const coteProche = (x, y) => Object.entries({ gauche: x / innerWidth, droite: 1 - x / innerWidth, haut: y / innerHeight, bas: 1 - y / innerHeight }).sort((a, b) => a[1] - b[1])[0][0];
const finGlisse = () => { glisse.id = null; document.body.classList.remove('glisse'); $('#depot')?.remove(); $('#bas').style.transform = ''; };
document.addEventListener('pointerdown', e => { const g = e.target.closest?.('#barg'); glisse.fait = 0; if (!g || e.button) return; glisse.id = e.pointerId; glisse.x = e.clientX; glisse.y = e.clientY; glisse.cote = ''; g.setPointerCapture(e.pointerId); });
document.addEventListener('pointermove', e => {
  if (e.pointerId !== glisse.id) return; const dx = e.clientX - glisse.x, dy = e.clientY - glisse.y;
  if (!glisse.cote) { if (Math.hypot(dx, dy) < 10) return; document.body.classList.add('glisse'); const d = document.createElement('div'); d.id = 'depot'; document.body.append(d); }
  glisse.cote = coteProche(e.clientX, e.clientY); $('#depot').className = 'd-' + glisse.cote; $('#depot').textContent = COTES[glisse.cote]; $('#bas').style.transform = `translate(${dx}px,${dy}px) scale(.96)`;
});
document.addEventListener('pointerup', e => { if (e.pointerId !== glisse.id) return; const k = glisse.cote; finGlisse(); if (!k) A.barplace(); glisse.fait = 1; setTimeout(() => glisse.fait = 0, 400); if (!k) return; if (k !== placeBarre()) { S.pref.bar = k; majBarre(); } });
document.addEventListener('pointercancel', e => { if (e.pointerId === glisse.id) finGlisse(); });
document.addEventListener('dragstart', e => { if (glisse.id != null || e.target.closest?.('#bas')) e.preventDefault(); });
