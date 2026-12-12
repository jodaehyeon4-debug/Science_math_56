/* 깊이 보는 교구실 공용 도우미 */
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const NS = 'http://www.w3.org/2000/svg';
function S(tag, at = {}, par) { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (par) par.appendChild(e); return e; }
function T(par, x, y, s, at = {}) { const e = S('text', { x, y, 'text-anchor': 'middle', 'font-size': 22, fill: '#3a2a1c', ...at }, par); e.textContent = s; return e; }
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const lcm = (a, b) => a / gcd(a, b) * b;
const divs = n => { const r = []; for (let d = 1; d <= n; d++) if (n % d == 0) r.push(d); return r; };
/* 수의 받침으로 조사 고르기: J(12,'은는') → '12는' */
const BAT = [1, 1, 0, 1, 0, 0, 1, 1, 1, 0];
const J = (n, p) => { const d = Math.abs(n) % 10, bat = BAT[d]; return n + (bat ? p[0] : p[1]); };
/* 퀴즈네르 수 막대 색 [면, 테두리, 글자] */
const ROD = { 1: ['#f6f3ea', '#9a9585', '#3a2a1c'], 2: ['#d8463b', '#9e2c24', '#fff'], 3: ['#8dc44a', '#5e8f2a', '#1e3a0e'], 4: ['#8a58a8', '#5e3878', '#fff'], 5: ['#f1c93c', '#b8951c', '#3a2e00'], 6: ['#2f7e4b', '#1d5532', '#fff'], 7: ['#3b3b3b', '#151515', '#fff'], 8: ['#8c5f35', '#5f3e1f', '#fff'], 9: ['#2f6fc9', '#1f4c8c', '#fff'], 10: ['#ee8a2c', '#b5621a', '#fff'] };
const rodCol = k => ROD[k] || ['#a6aeac', '#6f7876', '#fff'];
/* SVG 수 막대 하나: 둥근 모서리, 위쪽 밝은 띠, 아래 그림자, 가운데 숫자 */
function rod(par, x, y, k, unit, h, o = {}) {
  const [f, e, c] = rodCol(k), w = k * unit, g = S('g', { class: o.cls || '' }, par);
  if (o.delay) g.style.animationDelay = o.delay + 's';
  if (o.ghost) { S('rect', { x: x + 1, y, width: w - 2, height: h, rx: 6, fill: f, opacity: .3, stroke: e, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, g); }
  else {
    S('rect', { x: x + 1, y: y + 4, width: w - 2, height: h, rx: 6, fill: '#000', opacity: .13 }, g);
    S('rect', { x: x + 1, y, width: w - 2, height: h, rx: 6, fill: f, stroke: e, 'stroke-width': 2 }, g);
    S('rect', { x: x + 5, y: y + 3, width: Math.max(0, w - 10), height: h * .2, rx: 3, fill: '#fff', opacity: .35 }, g);
  }
  if (w >= 22 && o.num !== false) T(g, x + w / 2, y + h / 2 + Math.min(h, unit * 1.6) * .27, k, { 'font-size': Math.min(h * .62, Math.max(14, unit * .9 + 6)), fill: o.ghost ? '#7a6450' : c });
  return g;
}
/* 이름 있는 시뮬레이션 사이 이동(#s2-1 식) */
function router(def) {
  const show = () => { const id = location.hash.slice(1); const s = $$('section.sim'); const cur = s.find(x => x.id == id) || s[0];
    s.forEach(x => x.classList.toggle('on', x == cur)); $$('nav.sims a').forEach(a => a.setAttribute('aria-current', a.hash == '#' + cur.id)); if (def[cur.id]) def[cur.id](); };
  addEventListener('hashchange', show); show();
}
function pal(el, ks, cur, on) {
  el.innerHTML = ks.map(k => { const [f, e, c] = rodCol(k); return `<button style="background:${f};color:${c};border-color:${e};width:${Math.min(44 + (k - 1) * 9, 140)}px" aria-pressed="${k == cur}" data-k="${k}" aria-label="${k} 막대">${k}</button>`; }).join('');
  $$('button', el).forEach(b => b.onclick = () => on(+b.dataset.k));
}
/* 분수 막대 색(분모별) */
const FT = { 1: ['#c94b4b', '#8e2f2f', '#fff'], 2: ['#ee8a2c', '#b5621a', '#fff'], 3: ['#f1c93c', '#b8951c', '#3a2e00'], 4: ['#8dc44a', '#5e8f2a', '#1e3a0e'], 5: ['#2fa6a0', '#1d706c', '#fff'], 6: ['#2f6fc9', '#1f4c8c', '#fff'], 8: ['#8a58a8', '#5e3878', '#fff'], 10: ['#d16ba5', '#9a4277', '#fff'], 12: ['#8c5f35', '#5f3e1f', '#fff'] };
const ftCol = d => FT[d] || ['#7f8fa6', '#56657a', '#fff'];
/* SVG 세로 분수 */
function fracT(par, cx, cy, n, d, size = 22, fill = '#3a2a1c') {
  const w = Math.max(String(n).length, String(d).length) * size * .62 + 6;
  T(par, cx, cy - size * .2, n, { 'font-size': size, fill });
  S('line', { x1: cx - w / 2, y1: cy, x2: cx + w / 2, y2: cy, stroke: fill, 'stroke-width': 2 }, par);
  T(par, cx, cy + size * .9, d, { 'font-size': size, fill });
}
/* 분수 막대 조각: whole 길이의 n/d, 이름표 o.label(문자열) 또는 분수 */
function ftile(par, x, y, d, whole, h, o = {}) {
  const [f, e, c] = o.col || ftCol(d), n = o.n || 1, w = whole * n / d, g = S('g', { class: o.cls || '' }, par);
  if (o.delay) g.style.animationDelay = o.delay + 's';
  if (o.ghost) S('rect', { x: x + .5, y, width: w - 1, height: h, rx: 4, fill: f, opacity: .25, stroke: e, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, g);
  else { S('rect', { x: x + .5, y: y + 3, width: w - 1, height: h, rx: 4, fill: '#000', opacity: .12 }, g); S('rect', { x: x + .5, y, width: w - 1, height: h, rx: 4, fill: f, stroke: e, 'stroke-width': 1.6 }, g); S('rect', { x: x + 3, y: y + 2, width: Math.max(0, w - 6), height: h * .18, rx: 2, fill: '#fff', opacity: .3 }, g); }
  if (o.label === false) return g;
  const sz = Math.min(o.size || 20, h * .36, w * .42);
  if (w < 16) return g;
  if (typeof o.label == 'string') T(g, x + w / 2, y + h / 2 + sz * .38, o.label, { 'font-size': Math.min(sz * 1.25, h * .5), fill: o.ghost ? '#7a6450' : c });
  else if (d == 1 && n == 1) T(g, x + w / 2, y + h / 2 + sz * .45, 1, { 'font-size': sz * 1.3, fill: c });
  else fracT(g, x + w / 2, y + h / 2, n, d, sz, o.ghost ? '#7a6450' : c);
  return g;
}
const simplify = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
const mixT = (n, d) => { const w = Math.floor(n / d), r = n % d; return w && r ? `${w}과 ${r}/${d}` : w ? `${w}` : `${r}/${d}`; };
function sel(el, opts, cur, on) { el.innerHTML = opts.map(([v, t]) => `<button class="btn" aria-pressed="${v == cur}" data-v="${v}">${t}</button>`).join(''); $$('button', el).forEach(b => b.onclick = () => on(b.dataset.v)); }
/* HTML 세로 분수와 질문 속 {{a/b}} */
const fracH = (n, d) => `<span class="fh"><span>${n}</span><span>${d}</span></span>`;
const mixH = (w, n, d) => (w ? `${w}` : '') + (n ? fracH(n, d) : '') || '0';
function qsFrac() { $$('.qs li, .msg-static').forEach(li => li.innerHTML = li.innerHTML.replace(/\{\{(\d+) (\d+)\/(\d+)\}\}/g, (m, w, n, d) => w + fracH(n, d)).replace(/\{\{(\d+)\/(\d+)\}\}/g, (m, n, d) => fracH(n, d))); }
/* 원판 조각(부채꼴) */
function pie(par, cx, cy, r, d, filled, o = {}) {
  const [f, e] = o.col || ftCol(d), g = S('g', { class: o.cls || '' }, par);
  if (d == 1) { S('circle', { cx, cy, r, fill: filled ? f : '#fff', 'fill-opacity': filled ? 1 : .6, stroke: e, 'stroke-width': 2 }, g); return g; }
  for (let i = 0; i < d; i++) {
    const a0 = -Math.PI / 2 + 2 * Math.PI * i / d, a1 = a0 + 2 * Math.PI / d, on = typeof filled == 'number' ? i < filled : filled;
    const p = `M${cx},${cy} L${cx + r * Math.cos(a0)},${cy + r * Math.sin(a0)} A${r},${r} 0 0 1 ${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)} Z`;
    const s = S('path', { d: p, fill: on ? f : '#fff', 'fill-opacity': on ? 1 : .6, stroke: e, 'stroke-width': 2 }, g);
    if (o.off && o.off(i)) { s.setAttribute('fill', '#fff'); s.setAttribute('stroke-dasharray', '5 4'); s.setAttribute('fill-opacity', .4); }
  }
  return g;
}
