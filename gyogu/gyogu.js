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
