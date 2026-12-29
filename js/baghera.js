/* Baghera, le chat noir compagnon. L'image est découpée en trois (corps, tête, queue) pour pouvoir bouger. */
const ZZZ = '<g class="zzz" fill="#fff" stroke="#17171F" stroke-width="16" paint-order="stroke" font-family="Bricolage Grotesque,sans-serif" font-weight="800"><text x="250" y="470" font-size="130">z</text><text x="350" y="350" font-size="170">z</text><text x="480" y="220" font-size="220">z</text></g>';
function baghera(h = 96, m = 'ok', t = tenue()) {
  const T = TENUES[t];
  const im = (n, x, y, l, t) => `<image href="img/baghera-${n}.webp" x="${x}" y="${y}" width="${l}" height="${t}"/>`;
  const svg = d => `<svg class="bag m-${m}${T || m === 'dodo' ? '' : ' dessin'}" data-m="${m}" data-h="${h}" aria-hidden="true" height="${h}" viewBox="0 0 ${T && m !== 'dodo' ? Math.round(T[0] * 1200 / 414) : 916} 1230">${d}</svg>`;
  if (m === 'dodo') return svg(`<g class="dort">${im('dodo', -70, 522, 1030, 693)}</g>${ZZZ}`);
  const oeil = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="33" fill="#343236"/><path d="M${x - r + 5} ${y + 6}q${r - 5} 34 ${2 * r - 10} 0" fill="none" stroke="#0E0E12" stroke-width="7" stroke-linecap="round"/>`;
  const etoile = (x, y) => `<path d="M${x} ${y - 70}l21 49 49 21-49 21-21 49-21-49-49-21 49-21z"/>`;
  const etoiles = l => m === 'wow' || m === 'bravo' ? `<g class="eclat" fill="#FFC91F" stroke="#7A4B00" stroke-width="9">${l.map(p => etoile(...p)).join('')}</g>` : '';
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
/* Cinq petits films fournis par la famille (3 secondes chacun) : elle s'endort, se réveille, se lèche la patte, ronronne, félicite.
   Le film se pose à la place du dessin, dans la même case, puis le dessin revient. Largeur et hauteur en pixels. */
const FILMS = { endort: [512, 373], reveil: [523, 391], leche: [420, 364], ronron: [324, 380], bravo: [571, 378] }, FILM_MS = 3000, boites = {};
const boite = n => boites[n] ||= fetch(`img/anim-${n}.webp`).then(r => { if (!r.ok) throw r.status; return r.blob(); }).catch(() => { delete boites[n]; return null; });
const oterFilm = b => { clearTimeout(b.fin); b.film = null; b.classList.remove('filme', 'fige'); b.querySelectorAll('.film,.zfilm').forEach(x => x.remove()); };
/* « garde » : le film reste sur sa dernière image. Une adresse neuve à chaque fois, sinon le navigateur ne rejoue pas le film. */
async function filmer(b, n, garde) {
  if (b.classList.contains('dessin')) return; /* le dessin du tutoriel n'est pas le chat des films : il garde ses propres gestes */
  const jeton = b.film = { n, le: Date.now() }, f = await boite(n); if (b.film !== jeton || !b.isConnected) return; if (!f) { oterFilm(b); return; }
  const [W, H] = FILMS[n], vb = b.viewBox.baseVal.width, l = Math.min(vb + 330, W * 1200 / H), h = l * H / W, u = URL.createObjectURL(f);
  const im = document.createElementNS('http://www.w3.org/2000/svg', 'image'); Object.entries({ class: 'film', x: (vb - l) / 2, y: 1215 - h, width: l, height: h }).forEach(([k, v]) => im.setAttribute(k, v));
  im.onload = () => {
    URL.revokeObjectURL(u); if (b.film !== jeton) { im.remove(); return; }
    b.querySelectorAll('.film').forEach(x => { if (x !== im) x.remove(); }); b.classList.add('filme'); clearTimeout(b.fin);
    b.fin = setTimeout(() => { if (!garde) { oterFilm(b); return; } b.classList.add('fige'); b.insertAdjacentHTML('beforeend', `<g class="zfilm">${ZZZ}</g>`); }, FILM_MS);
  };
  im.onerror = () => oterFilm(b); im.setAttribute('href', u); b.insertBefore(im, b.querySelector('.eclat,.ronrons'));
}
/* Le film de félicitations est réservé aux vraies réussites : l'humeur « bravo » (fin de série réussie, brevet blanc réussi, séance terminée). */
const feliciter = () => { if (!calme()) document.querySelectorAll('#app .bag.m-bravo').forEach(b => filmer(b, 'bravo')); };
let coinFin = 0;
function endormir() {
  if (endormie || occupee()) return; endormie = true;
  const l = visibles().filter(b => b.dataset.m !== 'dodo' && !b.classList.contains('dessin'));
  if (calme()) l.forEach(b => { b.insertAdjacentHTML('afterend', baghera(b.dataset.h, 'dodo')); b.nextElementSibling.classList.add('sieste'); b.classList.add('cachee'); });
  else l.forEach(b => filmer(b, 'endort', true));
  if (!l.length && !visibles().length) { clearTimeout(coinFin); document.getElementById('coin')?.remove(); const d = document.createElement('div'); d.id = 'coin'; d.innerHTML = baghera(84, 'dodo'); const bas = document.getElementById('bas').getBoundingClientRect(); d.style.bottom = (document.body.dataset.bar === 'bas' ? Math.max(0, innerHeight - bas.top) : 0) + 6 + 'px'; if (document.body.dataset.bar === 'droite') d.style.right = bas.width + 10 + 'px'; document.body.append(d); if (!calme()) filmer(d.firstChild, 'endort', true); }
}
function reveiller() {
  vuActif = Date.now(); if (!endormie) return; endormie = false;
  const c = document.getElementById('coin'); if (c) { if (calme()) c.remove(); else { c.querySelectorAll('.zfilm').forEach(x => x.remove()); filmer(c.firstChild, 'reveil', true); clearTimeout(coinFin); coinFin = setTimeout(() => c.remove(), FILM_MS - 200); } }
  document.querySelectorAll('.bag.sieste').forEach(b => b.remove()); document.querySelectorAll('.bag.cachee').forEach(b => b.classList.remove('cachee'));
  document.querySelectorAll('.bag').forEach(b => { if (!b.film || b.closest('#coin')) return; b.querySelectorAll('.zfilm').forEach(x => x.remove()); b.classList.remove('fige'); clearTimeout(b.fin); filmer(b, 'reveil'); });
}
['pointerdown', 'pointermove', 'keydown', 'input', 'scroll', 'wheel', 'hashchange'].forEach(t => addEventListener(t, reveiller, { passive: true, capture: true }));
document.addEventListener('visibilitychange', reveiller);
addEventListener('hashchange', () => document.getElementById('coin')?.remove()); /* nouvelle page : le coin se libère tout de suite */
document.addEventListener('click', e => { const b = e.target.closest?.('.bag'); if (b && b.dataset.m !== 'dodo') { if (!calme() && !(b.film && (b.film.n === 'ronron' || Date.now() - b.film.le < 900))) { geste(b, 'g-calin', 2600); filmer(b, 'ronron'); } if (S.pref.ron !== 0) ronronner(); } });
setInterval(() => { if (occupee()) { reveiller(); return; } if (Date.now() - vuActif >= SIESTE) endormir(); }, 1000);
/* La toilette de la patte est rare, et jamais pendant une question. Les autres gestes sont plus courts et plus discrets. */
let lecheLe = Date.now();
setInterval(() => {
  if (endormie || occupee()) return; const l = visibles().filter(b => b.dataset.m !== 'dodo' && !b.film), b = l[Math.floor(Math.random() * l.length)]; if (!b) return;
  if (!Q && !calme() && Date.now() - lecheLe > 60000) { lecheLe = Date.now(); filmer(b, 'leche'); return; }
  geste(b, GESTES[Math.floor(Math.random() * GESTES.length)]);
}, 7000);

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
