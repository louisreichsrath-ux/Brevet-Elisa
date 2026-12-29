/* Les tenues de Baghera : une image par matière et une par onglet, faites avec Gemini. Largeur et hauteur de chaque image, à la même échelle. */
const TENUES = { maths: [348, 362], fr: [346, 282], svt: [326, 370], hg: [324, 348], emc: [318, 364], pc: [308, 332], techno: [356, 356], matieres: [324, 388], reviser: [356, 324], autrement: [262, 414], videos: [334, 296], brevet: [302, 402], progres: [298, 388], reglages: [330, 384] };
function tenue() {
  const [r, a, b] = location.hash.replace(/^#\/?/, '').split('/'), mat = x => TENUES[x] && MATIERES[x] ? x : CH[x]?.mat;
  if (r === 'quiz') { const m = CH[Q?.it?.ch]?.mat || mat(Q?.c); if (m) return m; }
  if (r === 'epreuve') { const e = BREVETS.find(x => x.id === a)?.epreuves.find(x => x.id === b); if (e) return e.mat; }
  if (['automatismes', 'intensif', 'mission'].includes(r)) return 'maths';
  if (['matiere', 'resume', 'ch', 'fiche', 'qcm', 'exos', 'evaluation', 'mini', 'progres', 'videos', 'evaluer'].includes(r) && mat(a)) return mat(a);
  const t = DE[r] || r; return TENUES[t] ? t : 'matieres';
}
