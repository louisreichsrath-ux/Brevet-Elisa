/* Outils : mise en forme, comparaison des réponses, icônes, Baghera, figures. */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const fmt = s => String(s).replace(/\[\[(.+?)\|(.+?)\]\]/g, '<span class="fr"><span>$1</span><span class="sr"> sur </span><span>$2</span></span>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>').replace(/« /g, '«\u00a0').replace(/ (?=[»?!:;€%])/g, '\u00a0');
const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nb = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');
const pl = (n, m, p) => n + ' ' + (n > 1 ? (p || m + 's') : m);
const jour = (d = new Date()) => { const z = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); };
const plusJours = (j, n) => { const d = new Date(j + 'T12:00'); d.setDate(d.getDate() + n); return jour(d); };
const dateFr = (j, o = { weekday: 'long', day: 'numeric', month: 'long' }) => new Date(j + 'T12:00').toLocaleDateString('fr-FR', o);
const mmss = s => (s >= 3600 ? Math.floor(s / 3600) + ':' + String(Math.floor(s % 3600 / 60)).padStart(2, '0') : Math.floor(s / 60)) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const duree = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 : '');

/* Réponses tapées : on accepte virgule ou point, espaces, unités, écritures équivalentes. */
const EXP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
const norm = s => String(s).toLowerCase().replace(/[−–]/g, '-').replace(/\s| /g, '').replace(/(\d),(\d)/g, '$1.$2').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => EXP[c]).join('')).replace(/\*/g, '×').replace(/π/g, 'pi').replace(/\.$/, '');
function valeur(e, x) {
  e = e.replace(/×/g, '*').replace(/a/g, 'x').replace(/(\d|\)|x)(?=[x(])/g, '$1*').replace(/\)(?=\d)/g, ')*').replace(/\^/g, '**');
  if (!/^[\dx+\-*/().]+$/.test(e)) return NaN;
  try { return Function('x', '"use strict";return ' + e.replace(/x/g, '(x)').replace(/^-\(x\)\*\*/, '-1*(x)**'))(x); } catch { return NaN; }
}
/* Renvoie 'oui', 'presque' (bonne valeur, écriture à revoir) ou 'non'. */
function compare(rep, attendu) {
  const u = norm(rep).replace(/^x=/, '').replace(/⁻\^?/g, '^-').replace(/^([-+]?[\d.]+)(km|m|kg|g|n)[.×]?(h|s|l|kg)\^?-1$/, '$1$2/$3').replace(/^([-+]?[\d.]+)g[.×]?cm\^?-3$/, '$1g/cm^3'); if (!u) return 'non';
  if (attendu.f) return attendu.f(u) ? 'oui' : 'non';
  let res = 'non';
  for (const a0 of attendu) {
    const a = norm(a0);
    if (u === a) return 'oui';
    if (/^-?[\d.]+$/.test(a)) {
      const m = u.match(/^([-+]?\d*\.?\d+)(€|euros?|%|°|cm\^?[23]?|mm|km\/h|km|m\/s|m\^?[23]?|min|h|s|ml|l|degrés?|séances?|voyages?|personnes?|n|w|kw|kwh|wh|v|a|ω|ohms?|j|hz|n\/kg|kg\/l|kg|g|g\/l|g\/cm\^3|bits?|ans?|pays|hab\.?\/km\^2|habitants?(?:par|\/)km\^2)?$/);
      if (m && Math.abs(+m[1] - +a) < 1e-9) return 'oui';
      if (/^[-\d./()]+$/.test(u) && Math.abs(valeur(u, 0) - +a) < 1e-9) res = 'presque';
    } else if (/^-?\d+\/\d+$/.test(a)) {
      if (/^[-\d./()]+$/.test(u) && Math.abs(valeur(u, 0) - valeur(a, 0)) < 1e-6) res = 'presque';
    } else if (/^[\dxa+\-×/().^]+$/.test(a) && /[xa]/.test(a) && a.length > 2) {
      if ([1.3, -2.7, 4.1].every(x => Math.abs(valeur(u, x) - valeur(a, x)) < 1e-6)) { if (u.length <= a.length + 1 && a.includes(')(') === /\)×?\(/.test(u)) return 'oui'; res = 'presque'; }
    }
  }
  return res;
}
/* Nombre de mots différents entre deux textes (dictée). */
const mots = t => String(t).replace(/[’`]/g, "'").replace(/[.,;:!?«»"()]/g, ' ').trim().split(/\s+/).filter(Boolean);
function diffMots(a, b) {
  const A = mots(a), B = mots(b), n = A.length, m = B.length, T = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => i ? (j ? 0 : i) : j));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) T[i][j] = Math.min(T[i - 1][j] + 1, T[i][j - 1] + 1, T[i - 1][j - 1] + (A[i - 1] !== B[j - 1]));
  const faux = []; let i = n, j = m;
  while (i || j) { if (i && j && T[i][j] === T[i - 1][j - 1] + (A[i - 1] !== B[j - 1])) { if (A[i - 1] !== B[j - 1]) faux.unshift([A[i - 1], B[j - 1]]); i--; j--; } else if (i && T[i][j] === T[i - 1][j] + 1) { faux.unshift([A[i - 1], '']); i--; } else { faux.unshift(['', B[j - 1]]); j--; } }
  return { n: T[n][m], faux };
}

const ICO = { list: '<path d="M4 6l1.5 1.5L8 5M4 13l1.5 1.5L8 12M4 20l1.5 1.5L8 19M12 6h8M12 13h8M12 20h8"/>', book: '<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>', clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', gear: '<path d="M10.2 5.2L10.5 2.5L13.5 2.5L13.8 5.2L15.5 5.9L17.6 4.2L19.8 6.4L18.1 8.5L18.8 10.2L21.5 10.5L21.5 13.5L18.8 13.8L18.1 15.5L19.8 17.6L17.6 19.8L15.5 18.1L13.8 18.8L13.5 21.5L10.5 21.5L10.2 18.8L8.5 18.1L6.4 19.8L4.2 17.6L5.9 15.5L5.2 13.8L2.5 13.5L2.5 10.5L5.2 10.2L5.9 8.5L4.2 6.4L6.4 4.2L8.5 5.9z"/><circle cx="12" cy="12" r="3"/>', bars: '<path d="M5 20v-6M12 20V9M19 20V4"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', cross: '<path d="M6 6l12 12M18 6L6 18"/>', pen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>', flash: '<path d="M13 2L5 14h6l-1 8 9-13h-6z"/>', cal: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>', loop: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>', bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 11c.7.6 1 1.200 1 2h5c0-.8.3-1.400 1-2A6 6 0 0 0 12 3z"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', tower: '<path d="M7 21V9h10v12M9 9V4h6v5M5 21h14M10 13h4M10 17h4"/>', flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>', calc: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>', lire: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>', son: '<path d="M4 10v4h4l5 4V6L8 10zM16 9c1.500 1.500 1.500 4.500 0 6M19 7c3 3 3 7 0 10"/>',
  maths: '<path d="M4 20L18 6v14z"/><path d="M14 20v-3h4"/>', fr: '<path d="M3 19L8.5 5 14 19M5 14.500h7"/><circle cx="18" cy="15.500" r="3.200"/><path d="M21.200 12v7"/>', svt: '<path d="M5 19C4 10 10 5 20 4c0 10-5 16-13 14M4 21c2-6 6-9 10-11"/>', hg: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>', emc: '<path d="M4 11h16v9H4zM8 11V4h8v7M9 15h6"/>', pc: '<path d="M9 3h6M10 3v6l-6 10c0 1 1 2 2 2h12c1 0 2-1 2-2L14 9V3M7 15h10"/>', techno: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M2 12v4M22 12v4"/>', star: '<path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>' };
const ic = (n, s = 24, sw = 2) => `<svg class="ic${n === 'star' ? ' star' : ''}" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICO[n]}</svg>`;

/* Baghera, le chat noir compagnon : pelage ébouriffé, grands yeux ronds vert pâle, oreilles bien droites. */
const POILS = (cx, cy, rx, ry, n, p, a0 = 0, a1 = 360) => { let d = ''; for (let i = 0; i <= n * 2; i++) { const a = (a0 + (a1 - a0) * i / (n * 2)) * Math.PI / 180, k = i % 2 ? 1 : 1 + p * (.75 + .25 * Math.sin(i * 1.7)); d += (i ? 'L' : 'M') + (cx + rx * k * Math.cos(a)).toFixed(1) + ' ' + (cy + ry * k * Math.sin(a)).toFixed(1); } return d + 'z'; };
function baghera(h = 96, m = 'ok') {
  const N = '#17171F', oeil = (x) => m === 'dodo' ? `<path d="M${x - 9} 58q9 8 18 0" stroke="#D9E8A0" stroke-width="3.500" fill="none"/>` : `<circle cx="${x}" cy="57" r="${m === 'wow' ? 12.5 : 11}" fill="#D9E8A0" stroke="#8DA35A" stroke-width="1.500"/><circle cx="${x}" cy="57" r="${m === 'wow' ? 8.500 : 7}" fill="#0B0B10"/><circle cx="${x + 3}" cy="53.500" r="2.600" fill="#fff"/>`;
  const bouche = { ok: 'M54 78q3 4 6 0q3 4 6 0', wow: 'M55 77q5 9 10 0z', hm: 'M55 78q5 3 10 0', dodo: 'M56 79q4 2 8 0' }[m];
  return `<svg class="bag m-${m}" aria-hidden="true" height="${h}" viewBox="0 0 120 140" stroke-linecap="round" stroke-linejoin="round"><g stroke="#fff" stroke-width="5" fill="${N}"><path class="qu" d="M88 122q26 2 22-22q-2-10 5-14" fill="none" stroke="#fff" stroke-width="15"/><path d="M30 50L24 9q1-5 6-2l28 25zM90 50l6-41q-1-5-6-2L62 32z"/><path d="${POILS(60, 112, 28, 24, 15, .1)}"/><path d="${POILS(60, 62, 37, 30, 21, .13)}"/></g><path class="qu" d="M88 122q26 2 22-22q-2-10 5-14" fill="none" stroke="${N}" stroke-width="10"/><g fill="${N}"><path d="M30 50L24 9q1-5 6-2l28 25zM90 50l6-41q-1-5-6-2L62 32z"/><path d="${POILS(60, 112, 28, 24, 15, .1)}"/><path d="${POILS(60, 62, 37, 30, 21, .13)}"/></g><path d="M33 38l-3-21 14 14zM87 38l3-21-14 14z" fill="#6B4A55"/><path d="M52 34l3 9M60 32v10M68 34l-3 9" stroke="#3A3A4A" stroke-width="2.500"/><g class="yeux">${oeil(43)}${oeil(77)}</g><path d="M56 71h8l-4 5z" fill="#6E6E80"/><path d="${bouche}" stroke="#9A9AAC" stroke-width="2.200" fill="${m === 'wow' ? '#E88A98' : 'none'}"/><path d="M34 72L14 67M34 77l-19 3M86 72l20-5M86 77l19 3" stroke="#C9CAD8" stroke-width="1.500"/><path d="${POILS(60, 98, 15, 10, 8, .2)}" fill="#25252F"/><path d="M44 133q5-5 10 0M66 133q5-5 10 0" stroke="#4A4A5A" stroke-width="2.200" fill="none"/>${m === 'wow' ? '<g class="eclat" fill="#FFC91F" stroke="#7A4B00" stroke-width="1">' + [[10, 26], [110, 24], [8, 92]].map(([x, y]) => `<path d="M${x} ${y - 8}l2.400 5.600 5.600 2.400-5.600 2.400-2.400 5.600-2.400-5.600-5.600-2.400 5.600-2.400z"/>`).join('') + '</g>' : ''}</svg>`;
}
const dit = (t, m = 'ok') => `<div class="dit">${baghera(84, m)}<p>${t}</p></div>`;
const FIN = p => p >= .8 ? ['wow', 'Superbe ! Tu maîtrises bien.'] : p >= .5 ? ['ok', 'Bon travail. Tu tiens les bases, continue.'] : ['hm', 'C’est en train de se construire. On reprend plus simple, puis on remonte.'];

const T = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const FIGS = {
  pythagore: ['Triangle ABC rectangle en A. L’hypoténuse [BC] est le côté opposé à l’angle droit.', '<path d="M40 140h150L40 30z" class="p"/><path d="M40 126h14v14" class="l"/><path d="M40 30l150 110" class="h"/>' + T(28, 152, 'A') + T(204, 152, 'C') + T(28, 28, 'B') + T(150, 74, 'hypoténuse', 'start')],
  thales: ['Droites (BC) et (DE) parallèles, coupées par deux droites sécantes en A.', '<path d="M110 16L30 144M110 16l90 128" class="l"/><path d="M71 78h82M36 134h157" class="h"/>' + T(110, 12, 'A') + T(58, 80, 'B') + T(166, 80, 'C') + T(22, 136, 'D') + T(206, 136, 'E') + T(110, 110, '(BC) // (DE)')],
  trigo: ['Triangle rectangle : côté opposé, côté adjacent et hypoténuse pour l’angle marqué.', '<path d="M30 130h160V30z" class="p"/><path d="M176 130v-14h14" class="l"/><path d="M62 130a34 34 0 0 0-5-17" class="h"/>' + T(110, 150, 'adjacent') + T(196, 84, 'opposé', 'start') + T(88, 68, 'hypoténuse', 'end') + T(76, 124, 'x', 'start')],
  affine: ['Droite de f(x) = ax + b. Elle coupe l’axe vertical en b et monte de a quand x augmente de 1.', '<path d="M40 150V14M20 130h200" class="l"/><path d="M26 107L190 25" class="h"/><path d="M80 80h40M120 80V60" class="l" stroke-dasharray="4 4"/><circle cx="40" cy="100" r="4"/>' + T(28, 100, 'b', 'end') + T(100, 95, '1') + T(130, 74, 'a', 'start') + T(214, 146, 'x') + T(54, 20, 'f(x)', 'start')]
};
const figure = f => FIGS[f] ? `<figure class="fig"><svg viewBox="0 0 270 160" role="img" aria-label="${FIGS[f][0]}">${FIGS[f][1]}</svg><figcaption>${FIGS[f][0]}</figcaption></figure>` : '';
