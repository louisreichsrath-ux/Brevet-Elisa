/* Baghera, le chat noir compagnon. L'image est découpée en trois (corps, tête, queue) pour pouvoir bouger. */
const ZZZ = '<g class="zzz" fill="#fff" stroke="#17171F" stroke-width="16" paint-order="stroke" font-family="Bricolage Grotesque,sans-serif" font-weight="800"><text x="250" y="470" font-size="130">z</text><text x="350" y="350" font-size="170">z</text><text x="480" y="220" font-size="220">z</text></g>';
function baghera(h = 96, m = 'ok', t = tenue()) {
  const T = TENUES[t];
  const im = (n, x, y, l, t) => `<image href="img/baghera-${n}.webp" x="${x}" y="${y}" width="${l}" height="${t}"/>`;
  const svg = d => `<svg class="bag m-${m}" data-m="${m}" data-h="${h}" aria-hidden="true" height="${h}" viewBox="0 0 ${T && m !== 'dodo' ? Math.round(T[0] * 1200 / 414) : 916} 1230">${d}</svg>`;
  if (m === 'dodo') return svg(`<g class="dort">${im('dodo', -70, 510, 1030, 700)}</g>${ZZZ}`);
  const oeil = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="33" fill="#343236"/><path d="M${x - r + 5} ${y + 6}q${r - 5} 34 ${2 * r - 10} 0" fill="none" stroke="#0E0E12" stroke-width="7" stroke-linecap="round"/>`;
  const etoile = (x, y) => `<path d="M${x} ${y - 70}l21 49 49 21-49 21-21 49-21-49-49-21 49-21z"/>`;
  const etoiles = l => m === 'wow' ? `<g class="eclat" fill="#FFC91F" stroke="#7A4B00" stroke-width="9">${l.map(p => etoile(...p)).join('')}</g>` : '';
  const ron = (x, y) => `<g class="ronrons" fill="#17171F" stroke="#fff" stroke-width="22" stroke-linejoin="round" paint-order="stroke" font-family="Bricolage Grotesque,sans-serif" font-weight="800"><text x="${x}" y="${y + 300}" font-size="130">ron</text><text x="${x + 40}" y="${y + 150}" font-size="150">ron</text><text x="${x - 40}" y="${y}" font-size="170">ron…</text></g>`;
  if (T) { const k = 1200 / 414, l = Math.round(T[0] * k), ht = Math.round(T[1] * k); return svg(`<g class="tout seul">${im(t, 0, 1215 - ht, l, ht)}</g>${etoiles([[60, 1250 - ht], [l - 60, 1260 - ht], [l - 20, 780]])}${ron(l - 420, 1330 - ht)}`); }
  return svg(`<g class="tout">${im('corps', 60, 348, 767, 837)}<g class="qu">${im('queue', 366, 906, 490, 292)}</g><g class="tete">${im('tete', 69, 40, 513, 506)}<g class="yeux">${oeil(241, 294, 35)}${oeil(386, 312, 38)}</g></g></g>${etoiles([[30, 190], [780, 200], [850, 620]])}${ron(600, 120)}`);
}

/* Petits gestes de temps en temps, ronron quand on la touche, et sieste après 30 secondes sans activité.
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
document.addEventListener('click', e => { const b = e.target.closest?.('.bag'); if (b && b.dataset.m !== 'dodo') { geste(b, 'g-calin', 2600); if (S.pref.ron !== 0) ronronner(); } });
setInterval(() => { if (occupee()) { reveiller(); return; } if (Date.now() - vuActif >= SIESTE) endormir(); }, 1000);
setInterval(() => { if (endormie || occupee()) return; const l = visibles().filter(b => b.dataset.m !== 'dodo'); geste(l[Math.floor(Math.random() * l.length)], GESTES[Math.floor(Math.random() * GESTES.length)]); }, 7000);

/* Le ronron est fabriqué par l'appareil : un souffle grave qui bat 25 fois par seconde, fort en inspirant, plus doux en soufflant. Aucun fichier son. */
let sonRon = null, ronFin = 0;
function ronronner() {
  if (Date.now() < ronFin || window.speechSynthesis?.speaking) return; ronFin = Date.now() + 2400;
  try { navigator.vibrate?.(Array(24).fill(0).flatMap(() => [18, 32])); } catch { /* pas de vibreur */ }
  try {
    const c = sonRon ||= new (window.AudioContext || window.webkitAudioContext)(); c.resume(); const t = c.currentTime, n = Math.floor(c.sampleRate * 2.4), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let g = 0;
    for (let i = 0; i < n; i++) { const s = i / c.sampleRate; g = .92 * g + .08 * (Math.random() * 2 - 1); d[i] = g * Math.pow(.5 + .5 * Math.sin(2 * Math.PI * 25 * s), 3) + .12 * Math.sin(2 * Math.PI * 100 * s) * (.5 + .5 * Math.sin(2 * Math.PI * 25 * s)); }
    const src = c.createBufferSource(), f = c.createBiquadFilter(), v = c.createGain(); src.buffer = b; f.type = 'lowpass'; f.frequency.value = 900;
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.7, t + .35); v.gain.linearRampToValueAtTime(.25, t + 1.15); v.gain.linearRampToValueAtTime(.55, t + 1.5); v.gain.linearRampToValueAtTime(0, t + 2.35);
    src.connect(f).connect(v).connect(c.destination); src.start();
  } catch { /* pas de son sur cet appareil : le mot « ron » reste visible */ }
}
/* Appui long sur Baghera ou sur un logo : pas de menu « Télécharger l'image ». */
document.addEventListener('contextmenu', e => { if (e.target.closest?.('.bag,.logo,#ouv,img')) e.preventDefault(); });
