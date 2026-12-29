/* Affiche la figure d'une question (content/figures.js), une carte, une frise ou un schéma. Une figure qui échoue ne bloque jamais la question. */
const VUES = { europe: ['europe', -72, -610, 365, 262, 6.5, 10], france: ['europe', -62, -518, 160, 108, 6.5, 10], est: ['europe', 60, -610, 262, 188, 6.5, 10], asie: ['monde', -8, -186, 408, 232, 2.55, 3], monde: ['monde', -462, -240, 924, 412, 2.55, 3] };
function carte([v, C, P]) {
  const [f, x, y, l, h, kx, ky] = VUES[v], z = l / 280, pays = Object.entries(FONDS[f]).sort((a, b) => C.includes(a[0]) - C.includes(b[0]));
  return `<svg viewBox="${x} ${y} ${l} ${h}" role="img" aria-label="Carte${P.length ? ' avec ' + P.map(p => p[2]).join(', ') : ''}"><rect x="${x}" y="${y}" width="${l}" height="${h}" fill="#CFE6FA"/>${pays.map(([k, d]) => `<path d="${d}" fill="${C.includes(k) ? '#FFD23F' : '#F7F4EA'}" stroke="#8A90B8" stroke-width="1" vector-effect="non-scaling-stroke"/>`).join('')}${P.map(([a, b, n, c]) => { const X = a * kx, Y = -b * ky, g = c === 'g'; return `<circle cx="${X}" cy="${Y}" r="${5 * z}" fill="#C8361B" stroke="#fff" stroke-width="${1.5 * z}"/><text x="${X + (g ? -9 : 9) * z}" y="${Y + 5 * z}" text-anchor="${g ? 'end' : 'start'}" font-size="${14 * z}" stroke="#fff" stroke-width="${3.5 * z}" paint-order="stroke" fill="#1A1D47" font-weight="700">${n}</text>`; }).join('')}</svg><figcaption>Frontières actuelles. Fond de carte : Natural Earth.</figcaption>`;
}
const frise = ([F, k]) => `<ol class="frise">${F.map((x, i) => `<li class="${k.includes(i) ? 'la' : ''}"><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ol>`;
function imageQ(ch, q, id, apres) {
  try {
    const o = FQ(ch, q, id), f = apres ? o.ap : o.av, L = [];
    if (f) L.push(`<svg viewBox="0 0 280 ${f[2] || 168}" role="img" aria-label="${esc(f[0])}">${f[1]}</svg>${/dessin schématique/i.test(f[1]) ? '' : !apres && CH[ch].mat === 'maths' ? '<figcaption>Dessin d’aide, pas toujours à l’échelle.</figcaption>' : ''}`);
    if (apres && o.sch != null) { const s = SCHEMAS[o.sch]; L.push(dessin(s) + `<p class="info">${s[4].map((p, i) => `<b>${i + 1}.</b> ${p[2]}`).join('  ')}</p>`); }
    if (apres && o.carte) L.push(carte(o.carte)); if (apres && o.frise) return L.map(x => `<figure class="figq">${x}</figure>`).join('') + frise(o.frise);
    return L.map(x => `<figure class="figq">${x}</figure>`).join('');
  } catch (e) { console.warn('figure', id, e); return ''; }
}
