/* Barre d'onglets : en bas, en haut, à gauche, à droite, ou masquée. Sans choix : en bas sur téléphone, à gauche sur grand écran.
   Masquée, il reste une ligne en bas avec la lecture à voix haute et le bouton « Afficher les onglets ». */
const COTES = { haut: 'En haut', gauche: 'À gauche', droite: 'À droite', bas: 'En bas' };
const placeBarre = () => S.pref.bar || (innerWidth >= 900 ? 'gauche' : 'bas');
function placerBarre() {
  const b = document.body, grand = innerWidth >= 900, seul = b.classList.contains('seul') && !grand, sans = !!S.pref.barm || seul, p = placeBarre(), c = sans && p !== 'haut' ? 'bas' : p;
  b.dataset.bar = c; b.classList.toggle('grand', grand); b.classList.toggle('sansnav', sans);
  b.classList.toggle('mince', innerWidth - (c === 'gauche' || c === 'droite' ? (grand ? 230 : 72) : 0) <= 350);
  const e = $('#barb'); e.hidden = seul; e.innerHTML = S.pref.barm ? ic('list', 20) + '<span>Afficher les onglets</span>' : ic('cadre', 22);
  e.setAttribute('aria-label', S.pref.barm ? 'Afficher les onglets' : 'Déplacer ou masquer les onglets');
  b.style.setProperty('--hb', c === 'haut' ? $('#bas').offsetHeight + 'px' : '0px');
}
const choixBarre = () => `<p>Choisis sa place sur l’écran.</p><div class="cotes" role="group" aria-label="Place de la barre">${Object.entries(COTES).map(([k, t]) => `<button class="cote" data-act="cote" data-k="${k}" aria-pressed="${!S.pref.barm && placeBarre() === k}"><i class="ec ec-${k}"></i>${t}</button>`).join('')}</div>${inter('barm', !S.pref.barm, 'Afficher la barre', 'Masquée, elle revient avec le bouton « Afficher les onglets », en bas de l’écran.')}`;
const majBarre = foyer => { save(); rendu(true); if ($('#dlgbar').open) { $('#dlgbc').innerHTML = choixBarre(); } if (foyer) ($('#dlgbar').open ? $('#dlgbc') : $('#app')).querySelector(foyer)?.focus({ preventScroll: true }); };
A.barre = () => { if (S.pref.barm) { delete S.pref.barm; majBarre(); return toast('Les onglets sont de retour.'); } $('#dlgbc').innerHTML = choixBarre(); $('#dlgbar').showModal(); };
A.cote = e => { const k = e.dataset.k; S.pref.bar = k; delete S.pref.barm; majBarre(`[data-k=${k}]`); };
A.barm = () => { if (S.pref.barm) delete S.pref.barm; else S.pref.barm = 1; majBarre('[data-act=barm]'); };
A.barfin = () => $('#dlgbar').close();
addEventListener('resize', placerBarre);
