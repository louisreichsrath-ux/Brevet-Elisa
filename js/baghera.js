/* Baghera, le chat noir compagnon. L'image est découpée en trois (corps, tête, queue) pour pouvoir bouger. */
const ZZZ = '<g class="zzz" fill="#fff" stroke="#17171F" stroke-width="16" paint-order="stroke" font-family="Bricolage Grotesque,sans-serif" font-weight="800"><text x="250" y="470" font-size="130">z</text><text x="350" y="350" font-size="170">z</text><text x="480" y="220" font-size="220">z</text></g>';
function baghera(h = 96, m = 'ok') {
  const im = (n, x, y, l, t) => `<image href="img/baghera-${n}.webp" x="${x}" y="${y}" width="${l}" height="${t}"/>`;
  const svg = d => `<svg class="bag m-${m}" data-m="${m}" data-h="${h}" aria-hidden="true" height="${h}" viewBox="0 0 916 1230">${d}</svg>`;
  if (m === 'dodo') return svg(`<g class="dort">${im('dodo', -70, 510, 1030, 700)}</g>${ZZZ}`);
  const oeil = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="33" fill="#343236"/><path d="M${x - r + 5} ${y + 6}q${r - 5} 34 ${2 * r - 10} 0" fill="none" stroke="#0E0E12" stroke-width="7" stroke-linecap="round"/>`;
  const coeur = (x, y) => `<path d="M${x} ${y}c-60-46-86-82-62-116c20-26 50-18 62 10c12-28 42-36 62-10c24 34-2 70-62 116z"/>`;
  const etoile = (x, y) => `<path d="M${x} ${y - 70}l21 49 49 21-49 21-21 49-21-49-49-21 49-21z"/>`;
  return svg(`<g class="tout">${im('corps', 60, 348, 767, 837)}<g class="qu">${im('queue', 366, 906, 490, 292)}</g><g class="tete">${im('tete', 69, 40, 513, 506)}<g class="yeux">${oeil(241, 294, 35)}${oeil(386, 312, 38)}</g></g></g>${m === 'wow' ? `<g class="eclat" fill="#FFC91F" stroke="#7A4B00" stroke-width="9">${etoile(30, 190)}${etoile(780, 200)}${etoile(850, 620)}</g>` : ''}<g class="coeurs" fill="#E5484D" stroke="#fff" stroke-width="12">${coeur(690, 330)}${coeur(800, 200)}${coeur(660, 120)}</g>`);
}

/* Petits gestes de temps en temps, câlin quand on la touche, et sieste après 30 secondes sans activité.
   Pas de sieste ni de geste pendant un chronomètre ou une lecture à voix haute. Tout s'arrête si l'appareil demande moins d'animations. */
const SIESTE = 30000, GESTES = ['g-tete', 'g-queue', 'g-cligne', 'g-etire', 'g-coucou'];
let vuActif = Date.now(), endormie = false;
const calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const chronoLance = () => !!Q?.fin || !!O.t || (location.hash.startsWith('#/epreuve') && !!E && st()?.etat === 'cours' && !st().pause);
const occupee = () => chronoLance() || document.hidden || !!window.speechSynthesis?.speaking || !!document.querySelector('dialog[open]');
const visibles = () => [...document.querySelectorAll('.bag')].filter(b => { const r = b.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight; });
const geste = (b, g, ms = 1700) => { if (!b || calme()) return; b.classList.remove(...GESTES, 'g-calin', 'g-reveil'); void b.getBoundingClientRect(); b.classList.add(g); setTimeout(() => b.classList.remove(g), ms); };
function endormir() {
  if (endormie || occupee()) return; endormie = true;
  const l = visibles().filter(b => b.dataset.m !== 'dodo');
  l.forEach(b => { b.insertAdjacentHTML('afterend', baghera(b.dataset.h, 'dodo')); b.nextElementSibling.classList.add('sieste'); b.classList.add('cachee'); });
  if (!l.length && !visibles().length) { const d = document.createElement('div'); d.id = 'coin'; d.innerHTML = baghera(84, 'dodo'); const bas = document.getElementById('bas').getBoundingClientRect(); d.style.bottom = (document.body.dataset.bar === 'bas' ? Math.max(0, innerHeight - bas.top) : 0) + 6 + 'px'; if (document.body.dataset.bar === 'droite') d.style.right = bas.width + 10 + 'px'; document.body.append(d); }
}
function reveiller() {
  vuActif = Date.now(); if (!endormie) return; endormie = false;
  document.getElementById('coin')?.remove(); document.querySelectorAll('.bag.sieste').forEach(b => b.remove());
  document.querySelectorAll('.bag.cachee').forEach(b => { b.classList.remove('cachee'); geste(b, 'g-reveil', 1300); });
}
['pointerdown', 'pointermove', 'keydown', 'input', 'scroll', 'wheel', 'hashchange'].forEach(t => addEventListener(t, reveiller, { passive: true, capture: true }));
document.addEventListener('visibilitychange', reveiller);
document.addEventListener('click', e => { const b = e.target.closest?.('.bag'); if (b && b.dataset.m !== 'dodo') geste(b, 'g-calin', 2000); });
setInterval(() => { if (occupee()) { reveiller(); return; } if (Date.now() - vuActif >= SIESTE) endormir(); }, 1000);
setInterval(() => { if (endormie || occupee()) return; const l = visibles().filter(b => b.dataset.m !== 'dodo'); geste(l[Math.floor(Math.random() * l.length)], GESTES[Math.floor(Math.random() * GESTES.length)]); }, 7000);
