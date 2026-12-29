/* Calculatrice scientifique de type collège : fractions, puissances, racine, π, trigonométrie en degrés. */
function calcule(e, rep = 0) { /* renvoie un nombre, ou NaN si l'écriture n'est pas complète */
  const s = String(e).toLowerCase().replace(/[\s\u00a0]/g, '').replace(/[−–]/g, '-').replace(/[*·]/g, '×').replace(/[:÷]/g, '÷').replace(/,/g, '.').replace(/arc(sin|cos|tan)/g, 'a$1').replace(/pi/g, 'π').replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^(' + [...m].map(c => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).map(i => i ? i - 1 : '-').join('') + ')');
  let i = 0; const voit = t => s.startsWith(t, i), pris = t => voit(t) && (i += t.length, true), D = Math.PI / 180, net = x => Math.abs(x - Math.round(x * 1e12) / 1e12) < 1e-14 ? Math.round(x * 1e12) / 1e12 : x;
  const somme = () => { let v = produit(); for (;;) { if (pris('+')) v += produit(); else if (pris('-')) v -= produit(); else return v; } };
  const produit = () => { let v = signe(); for (;;) { if (pris('×')) v *= signe(); else if (pris('÷') || pris('/')) v /= signe(); else if (i < s.length && /[\d(√πsctar]/.test(s[i])) v *= frac(); else return v; } };
  const signe = () => pris('-') ? -signe() : pris('+') ? signe() : frac();
  const frac = () => { let v = puis(); while (pris('⁄')) v /= pris('-') ? -puis() : puis(); return v; };
  const puis = () => { let v = base(); while (pris('%')) v /= 100; if (pris('^')) v = v ** (pris('-') ? -puis() : puis()); return v; };
  const arg = () => pris('(') ? ferme() : puis(), ferme = () => { const v = somme(); if (i < s.length && !pris(')')) throw 0; return v; };
  const base = () => {
    if (pris('(')) return ferme(); if (pris('√')) return Math.sqrt(arg()); if (pris('π')) return Math.PI; if (pris('rep')) return rep;
    for (const [n, f] of [['asin', x => Math.asin(x) / D], ['acos', x => Math.acos(x) / D], ['atan', x => Math.atan(x) / D], ['sin', x => Math.sin(x * D)], ['cos', x => Math.cos(x * D)], ['tan', x => Math.abs(Math.cos(x * D)) < 1e-12 ? NaN : Math.tan(x * D)]]) if (pris(n)) return net(f(arg()));
    const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/); if (!m) throw 0; i += m[0].length; return +m[0];
  };
  try { if (!s) return NaN; const v = somme(); return i === s.length && Number.isFinite(v) ? v : NaN; } catch { return NaN; }
}
/* Un calcul laissé tel quel (8² + 15², √64, 3 × 4), quand la réponse attendue est un nombre : il reste une étape, ce n'est pas une erreur. */
const calculSeul = (v, att) => { if (!Array.isArray(att) || !/^[-−]?\d[\d\s.,]*(?:\/\d+)?$/.test(String(att[0]))) return false; const t = String(v).replace(/\s/g, ''); return /[√π]|\d[²³^+×*÷:]|\)|\d[-−]|\d\/\d+\D|\D\d+\/\d.*\//.test(t.replace(/^[-−]/, '')) && Number.isFinite(calcule(t)); };
const arrondi = v => { const a = Math.abs(v); if (a && (a >= 1e12 || a < 1e-6)) { const [m, e] = v.toExponential(9).split('e'); return String(+m).replace('.', ',') + ' × 10^' + +e; } return String(+v.toPrecision(11)).replace('.', ',').replace('-', '−').replace(/^(−?\d+)/, x => x.replace(/\B(?=(\d{3})+$)/g, ' ')); };
const enFrac = v => { if (Number.isInteger(v)) return null; for (let d = 2; d <= 9999; d++) { const n = Math.round(v * d); if (n && Math.abs(v - n / d) < 1e-13 * Math.max(1, Math.abs(v))) return [n, d]; } return null; };
const exact = v => Math.abs(v * 1e6 - Math.round(v * 1e6)) < 1e-6 && Math.abs(v) < 1e9;
const K = { e: '', v: null, rep: 0, fr: 0, err: '' };
const TOUCHES = [['cos', 'cos('], ['sin', 'sin('], ['tan', 'tan('], ['arccos', 'arccos('], ['arcsin', 'arcsin('], ['arctan', 'arctan('], ['√', '√('], ['x²', '²', 'au carré'], ['xⁿ', '^', 'puissance'], ['π', 'π', 'pi'], ['(', '(', 'ouvrir la parenthèse'], [')', ')', 'fermer la parenthèse'], ['7', '7'], ['8', '8'], ['9', '9'], ['÷', '÷', 'divisé par'], ['⌫', 'DEL', 'effacer un signe'], ['AC', 'AC', 'tout effacer'], ['4', '4'], ['5', '5'], ['6', '6'], ['×', '×', 'fois'], ['a/b', '⁄', 'fraction'], ['%', '%', 'pour cent'], ['1', '1'], ['2', '2'], ['3', '3'], ['−', '−', 'moins'], ['×10ⁿ', '×10^', 'fois dix puissance'], ['Rep', 'Rep', 'dernier résultat'], ['0', '0'], [',', ',', 'virgule'], ['a/b ⇄ 0,5', 'SD', 'passer de la fraction au nombre décimal'], ['+', '+', 'plus'], ['=', '=', 'égal']];
const lisible = e => esc(e).replace(/\^(\(?[−-]?[\d,]*\)?)/g, (m, x) => `<sup>${x || '▫'}</sup>`);
/* La case à remplir : celle de la question, ou la dernière case touchée dans un brevet blanc. */
const champRep = () => { const c = $('#rep'); if (c) return c.disabled ? null : c; return dernier?.isConnected && dernier.matches('[data-rep]') ? dernier : null; };
function ecranCalc() {
  const f = K.v != null && K.fr ? enFrac(K.v) : null, r = K.v == null ? K.err : f ? `<span class="fr"><span>${f[0] < 0 ? '−' : ''}${Math.abs(f[0])}</span><span class="sr"> sur </span><span>${f[1]}</span></span>` : (exact(K.v) || Math.abs(K.v) >= 1e9 ? '= ' : '≈ ') + arrondi(K.v).replace(/\^(-?\d+)/, '<sup>$1</sup>');
  $('#calce').innerHTML = lisible(K.e) + '<i></i>'; $('#calcr').innerHTML = r; $('#calce').scrollLeft = 9999;
  $('#calcm').hidden = !champRep(); $('#calcm').disabled = !K.e && K.v == null; $('#calcn').hidden = !$('#br'); $('#calcn').disabled = K.v == null; $('#calct').hidden = !!champRep();
}
A.calc = () => { const d = $('#calc'); if (!d.hidden) return A.calcx(); if (!$('.touches', d)) d.innerHTML = `<div class="row sp hautc"><b id="calct">Calculatrice</b><button class="btn ok" id="calcm" data-act="calcm">Résultat validé</button><button class="btn gris" id="calcn" data-act="calcn">Brouillon</button><button class="btn gris" data-act="calcx" aria-label="Fermer la calculatrice">${ic('cross', 20, 3)}</button></div><div class="ecran" role="status"><small>degrés</small><div id="calce"></div><div id="calcr"></div></div><div class="touches">${TOUCHES.map(([s, k, a]) => `<button type="button" data-act="calck" data-k="${k}" ${a ? `aria-label="${a}"` : ''} class="${/^\d$|^,$/.test(k) ? 'ch' : k === '=' ? 'eg' : ['DEL', 'AC'].includes(k) ? 'ef' : ''}${s.length > 5 ? ' pt' : ''}">${s}</button>`).join('')}</div>`; document.activeElement?.blur?.(); d.hidden = false; document.body.classList.add('calco'); document.body.style.setProperty('--hc', d.offsetHeight + 'px'); ecranCalc(); $('.quest')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); document.querySelectorAll('[data-act=calc]').forEach(b => b.setAttribute('aria-expanded', 'true')); };
A.calcx = () => { $('#calc').hidden = true; document.body.classList.remove('calco'); document.querySelectorAll('[data-act=calc]').forEach(b => b.setAttribute('aria-expanded', 'false')); };
A.calck = b => {
  const k = b.dataset.k; K.err = '';
  if (k === 'AC') { K.e = ''; K.v = null; } else if (k === 'DEL') { K.e = K.e.replace(/(?:arc)?(?:sin|cos|tan)\($|√\($|×10\^$|Rep$|.$/, ''); K.v = null; }
  else if (k === 'SD') { if (K.v != null && !enFrac(K.v)) toast('Ce résultat ne s’écrit pas simplement en fraction.'); else K.fr = K.fr ? 0 : 1; }
  else if (k === '=') { const v = calcule(K.e, K.rep); if (Number.isNaN(v)) { K.v = null; K.err = K.e ? 'Calcul incomplet ou impossible' : ''; } else { K.ex = K.e.replace(/Rep/g, arrondi(K.rep)); K.v = v; K.rep = v; } }
  else { if (K.v != null) { K.e = /^[²^+−×÷⁄%]|^×10/.test(k) ? 'Rep' : ''; K.v = null; } if (K.e.length < 60) K.e += k; }
  ecranCalc();
};
/* « Résultat validé » calcule si besoin, puis écrit le résultat dans la case. Elle garde la main pour valider sa réponse. */
A.calcm = () => { const c = champRep(); if (!c) return; if (K.v == null) A.calck({ dataset: { k: '=' } }); if (K.v == null) return; const f = K.fr && enFrac(K.v), t = f ? f[0] + '/' + f[1] : arrondi(K.v).replace(/\s/g, '').replace('−', '-'); c.value = c.tagName === 'TEXTAREA' && c.value.trim() ? c.value.trimEnd() + ' ' + t : t; if (!f && !exact(K.v)) toast('Résultat arrondi par la calculatrice. Donne le nombre de chiffres demandé.'); c.dispatchEvent(new Event('input', { bubbles: true })); A.calcx(); };
A.calcn = () => { const c = $('#br'); if (!c || K.v == null) return; const f = K.fr && enFrac(K.v), d = c.closest('details'); if (d) d.open = true; c.value = (c.value.trim() ? c.value.trimEnd() + '\n' : '') + `${K.ex} ${f || exact(K.v) ? '=' : '≈'} ${f ? f[0] + '/' + f[1] : arrondi(K.v)}\n`; c.dispatchEvent(new Event('input', { bubbles: true })); c.scrollTop = 9999; toast('Noté dans ton brouillon.'); };
/* Clavier d'ordinateur, quand la calculatrice est ouverte et qu'on n'écrit pas dans un champ. */
document.addEventListener('keydown', e => { if ($('#calc').hidden || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input,textarea,select')) return; if (e.key === 'Escape') { e.preventDefault(); return A.calcx(); } const k = { Enter: '=', '=': '=', Backspace: 'DEL', Delete: 'AC', '*': '×', '/': '÷', '-': '−', '.': ',', '²': '²' }[e.key] || (/^[\d+(),%^]$/.test(e.key) ? e.key : ''); if (!k || (k === '=' && e.key === 'Enter' && e.target.closest?.('button'))) return; e.preventDefault(); e.stopImmediatePropagation(); A.calck({ dataset: { k } }); }, true);
document.addEventListener('pointerdown', e => { if (e.target.closest('.touches button')) e.preventDefault(); });
/* Pas de calculatrice là où le calcul à la main est justement ce qu'on travaille : automatismes et chapitres de calcul (sauf exercices). */
const SANS = ['relatifs', 'puissances', 'racine', 'premiers', 'litteral', 'equations'];
const boutonCalc = (ch, src, num) => { const m = CH[ch]?.mat; return !(['maths', 'pc'].includes(m) || (num && ['svt', 'techno'].includes(m))) || src === 'auto' || (src !== 'exo' && SANS.includes(ch)) ? '' : `<button type="button" class="btn gris calcb" data-act="calc" aria-expanded="false">${ic('calc', 20)} Calculatrice</button>`; };
