/* 書本資料：What a Pretty Box!（買櫝還珠，出自《韓非子・外儲說左上》，公有領域；文字與插圖為原創改寫，貓咪、小女孩和結尾「不用盒子」為原創）
   插圖：古裝人物＋墨線淡彩。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'what-a-pretty-box',
    title: 'What a Pretty Box!',
    titleZh: '買櫝還珠',
    tags: ['12 pages', 'Easy / Challenge'],
    meta: { age: ['lv2'], genre: ['fable'] },
    art: (function () {
      const K = '#2b2b33', SK = '#f6d3b3', HR = '#4a3a34';
      /* 手繪墨線：把每個形狀的邊線加一點抖動（不用 SVG filter，平板上才會清楚） */
      const N = (x, y) => Math.sin(x * .19 + y * .07 + 1.3) * .55 + Math.sin(x * .05 - y * .23 + 4) * .55 + Math.sin(y * .41 + x * .33) * .25;
      const flat = (d) => {
        const t = d.match(/[a-zA-Z]|-?\d*\.?\d+/g) || [], subs = []; let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, cur = null;
        const n = () => +t[i++], add = (px, py) => cur.push([px, py]);
        const line = (X, Y) => { const k = Math.max(1, Math.ceil(Math.hypot(X - x, Y - y) / 5)); for (let j = 1; j <= k; j++) add(x + (X - x) * j / k, y + (Y - y) * j / k); x = X; y = Y; };
        const quad = (a, b, X, Y) => { const k = Math.max(4, Math.ceil((Math.hypot(a - x, b - y) + Math.hypot(X - a, Y - b)) / 3.5)); for (let j = 1; j <= k; j++) { const u = j / k, v = 1 - u; add(v * v * x + 2 * u * v * a + u * u * X, v * v * y + 2 * u * v * b + u * u * Y); } x = X; y = Y; };
        while (i < t.length) {
          if (/[a-zA-Z]/.test(t[i])) c = t[i++];
          const r = c === c.toLowerCase(), ox = r ? x : 0, oy = r ? y : 0, C = c.toUpperCase();
          if (C === 'M') { x = ox + n(); y = oy + n(); sx = x; sy = y; cur = []; cur.z = 0; subs.push(cur); add(x, y); c = r ? 'l' : 'L'; }
          else if (C === 'L') { const a = ox + n(), b = oy + n(); line(a, b); }
          else if (C === 'H') line(ox + n(), y);
          else if (C === 'V') line(x, oy + n());
          else if (C === 'Q') { const a = ox + n(), b = oy + n(), X = ox + n(), Y = oy + n(); quad(a, b, X, Y); }
          else if (C === 'Z') { line(sx, sy); cur.z = 1; }
          else throw new Error('path ' + c);
        }
        return subs.map((s) => s.map(([px, py], j) => (j ? 'L' : 'M') + (px + N(px, py)).toFixed(1) + ' ' + (py + N(py + 40, px)).toFixed(1)).join('') + (s.z ? 'Z' : '')).join('');
      };
      const at = (s, k) => { const m = s.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return m ? +m[1] : 0; };
      const rest = (s) => s.replace(/(?:^|\s)(?:x|y|width|height|rx|ry|cx|cy|r)="[^"]*"/g, '');
      const ink = (svg) => svg.replace(/<path([^>]*?)\sd="([^"]*)"/g, (m, a, d) => /[AaCcSsTt]/.test(d) ? m : `<path${a} d="${flat(d)}"`)
        .replace(/<rect([^>]*)\/>/g, (m, a) => { const x = at(a, 'x'), y = at(a, 'y'), w = at(a, 'width'), h = at(a, 'height'), r = Math.min(at(a, 'rx'), w / 2, h / 2), X = x + w, Y = y + h; return `<path d="${flat(r ? `M${x + r} ${y}H${X - r}Q${X} ${y} ${X} ${y + r}V${Y - r}Q${X} ${Y} ${X - r} ${Y}H${x + r}Q${x} ${Y} ${x} ${Y - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z` : `M${x} ${y}H${X}V${Y}H${x}Z`)}"${rest(a)}/>`; })
        .replace(/<(circle|ellipse)([^>]*)\/>/g, (m, k, a) => { const cx = at(a, 'cx'), cy = at(a, 'cy'), rx = k === 'circle' ? at(a, 'r') : at(a, 'rx'), ry = k === 'circle' ? rx : at(a, 'ry'); if (Math.max(rx, ry) < 7) return m; const n = Math.max(16, Math.ceil((rx + ry) * 1.1)); let p = ''; for (let j = 0; j < n; j++) { const u = j / n * 6.2832, px = cx + Math.cos(u) * rx, py = cy + Math.sin(u) * ry; p += (j ? 'L' : 'M') + (px + N(px, py)).toFixed(1) + ' ' + (py + N(py + 40, px)).toFixed(1); } return `<path d="${p}Z"${rest(a)}/>`; });
      const L = (g, w = 1.7) => `<g stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${g}</g>`;
      /* 宣紙紋理 */
      let paper = ''; for (let i = 0, a = 7; i < 170; i++) { a = (a * 7919 + 131) % 104729; const x = a % 400, y = (a >> 3) % 260; paper += i % 4 ? `M${x} ${y}h1` : `M${x} ${y}l${2 + a % 5} ${a % 3 - 1}`; }
      const PAPER = `<path stroke="#8a6f4a" stroke-width=".9" stroke-linecap="round" fill="none" opacity=".22" d="${paper}"/>`;
      let uid = 0;
      const page = (bg, g) => { const id = 'wapb' + (++uid); return `<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><defs><clipPath id="${id}"><rect width="400" height="260"/></clipPath></defs><g clip-path="url(#${id})"><rect width="400" height="260" fill="${bg}"/>${ink(g.join(''))}${PAPER}</g></svg>`; };
      const SKY = { day: ['#f7f0df', '#d5dfd8', '#bccdb9', '#d6dcae', '#c3ce98'], dusk: ['#f8dfb9', '#e6c6ae', '#d0b99c', '#dccb95', '#cbb981'], gold: ['#faeccb', '#e3dcc0', '#c8d0a8', '#dcdda6', '#c9cf90'] };
      const hills = (m) => `<path d="M-8 150 Q50 84 104 128 Q150 70 214 130 Q270 80 324 126 Q364 96 408 122 V220 H-8z" fill="${SKY[m][1]}"/><path d="M-8 176 Q90 134 190 166 Q300 132 408 168 V220 H-8z" fill="${SKY[m][2]}"/>`;
      const sun = (x, y, c = '#ee9a5f') => `<circle cx="${x}" cy="${y}" r="19" fill="${c}" opacity=".85"/>`;
      const tree = (x, y, s = 1, c = '#a9bd8c') => `<g transform="translate(${x} ${y}) scale(${s})">${L(`<path d="M-7 0 Q-3 -30 -8 -58 H8 Q4 -30 9 0z" fill="#b08a66"/><path d="M-34 -58 Q-48 -78 -28 -90 Q-26 -114 0 -112 Q26 -114 28 -90 Q48 -78 34 -58 Q18 -48 0 -54 Q-18 -48 -34 -58z" fill="${c}"/><path d="M-16 -82 q6 -6 12 0 M6 -94 q6 -5 11 1 M4 -70 q6 -5 12 0" fill="none" stroke-width="1.2" opacity=".6"/>`)}</g>`;
      const grass = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${L(`<path d="M-14 0 Q-16 -12 -22 -18 Q-10 -14 -8 -2 Q-8 -18 -4 -26 Q0 -16 0 -2 Q4 -18 12 -22 Q8 -12 8 -1 Q14 -10 22 -12 Q16 -6 15 0z" fill="#9db56e"/>`, 1.3)}</g>`;
      const shine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#e0a030" stroke-width="2.6" stroke-linecap="round"><path d="M0 -14 V-22 M12 -8 L18 -14 M-12 -8 L-18 -14 M15 3 H23 M-15 3 H-23"/></g>`;
      const q = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -12 Q-7 -22 2 -22 Q11 -22 11 -13 Q11 -7 3 -4 V3" stroke="#c9604a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="3" cy="11" r="3.2" fill="#c9604a"/></g>`;
      const idea = (x, y, s, tx, ty, inner) => { const b = `<ellipse cx="0" cy="0" rx="54" ry="38"/><circle cx="-40" cy="-14" r="20"/><circle cx="-12" cy="-30" r="20"/><circle cx="20" cy="-30" r="20"/><circle cx="44" cy="-8" r="19"/><circle cx="34" cy="20" r="16"/><circle cx="-30" cy="20" r="17"/>`;
        const p = (k) => `cx="${(x + (tx - x) * k).toFixed(1)}" cy="${(y + (ty - y) * k).toFixed(1)}"`;
        return `<g fill="#fffdf7">${L(`<circle ${p(.8)} r="5"/><circle ${p(1)} r="3.4"/>`, 1.5)}<g transform="translate(${x} ${y}) scale(${s})">${L(b, 3.4)}${b}</g></g>${inner || ''}`; };
      const G = (x, y, s, dir, r, g) => `<g transform="translate(${x} ${y}) scale(${s * dir} ${s}) rotate(${r || 0})">${g}</g>`;
      const f1 = (v) => v.toFixed(1);
      /* 手臂：寬袖。從肩膀往角度 a（度，向上為正） */
      const arm = (sx, sy, a, len, col, w = 7, hold) => { const r = a * Math.PI / 180, c = Math.cos(r), s = -Math.sin(r), ex = sx + c * len, ey = sy + s * len, px = -s, py = c, v = w * 1.45;
        return `${hold ? hold(ex + c * 4, ey + s * 4) : ''}<circle cx="${f1(ex + c * 4)}" cy="${f1(ey + s * 4)}" r="6" fill="${SK}"/><path d="M${f1(sx + px * w)} ${f1(sy + py * w)} L${f1(ex + px * v)} ${f1(ey + py * v)} L${f1(ex - px * w)} ${f1(ey - py * w)} L${f1(sx - px * w)} ${f1(sy - py * w)}z" fill="${col}"/>`; };
      const shoe = (x, y, r = 0) => `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})" d="M-8 1 v-9 h8 q11 0 11 9z" fill="#3f3a40"/>`;
      /* 腿：legs 為數字時是走路相位 */
      const feet = (ph, w) => ph === undefined || ph === null ? shoe(-w, 0) + shoe(w, 0) : shoe(-w * .4 - Math.sin(ph) * w * 1.5, -Math.max(0, -Math.cos(ph)) * 6, Math.sin(ph) * 14) + shoe(w * .4 + Math.sin(ph) * w * 1.5, -Math.max(0, Math.cos(ph)) * 6, -Math.sin(ph) * 14);
      /* 表情：眼距 e、眼高 y、嘴高 m */
      const face = (o, e, y, m, brow) => { const fc = o.face || 'calm', lx = (o.look || 0) * 3, ly = (o.up || 0) * -3;
        const arc = (d) => `<path d="M${-e - 5} ${y} q5 ${d} 10 0 M${e - 5} ${y} q5 ${d} 10 0" fill="none" stroke-width="2.5"/>`;
        const dot = `<circle cx="${-e + lx}" cy="${y + ly}" r="3" fill="${K}"/><circle cx="${e + lx}" cy="${y + ly}" r="3" fill="${K}"/>`;
        const big = (r) => `<circle cx="${-e}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${e}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${-e + lx}" cy="${y + ly}" r="2.8" fill="${K}"/><circle cx="${e + lx}" cy="${y + ly}" r="2.8" fill="${K}"/>`;
        const eyes = o.shut ? `<path d="M${-e - 5} ${y} h10 M${e - 5} ${y} h10" fill="none" stroke-width="2.4"/>` : { happy: arc(-7), wow: big(7), worry: big(6.4), strain: `<path d="M${-e - 5} ${y - 4} l9 4 l-9 4 M${e + 5} ${y - 4} l-9 4 l9 4" fill="none" stroke-width="2.4"/>`, sad: arc(5) }[fc] || dot;
        const by = y - (brow > 3 ? 12 : 11), t = { worry: [-3, 3], sad: [-3, 3], strain: [4, -3], wow: [2, 6] }[fc] || [0, 0];
        const brows = `<path d="M${-e - 7} ${by - t[0]} L${-e + 6} ${by - t[1]} M${e + 7} ${by - t[0]} L${e - 6} ${by - t[1]}" fill="none" stroke-width="${brow}"/>`;
        const op = (k) => `<path d="M-6 ${m - 2} h12 q0 ${f1(4 + k * 8)} -6 ${f1(4 + k * 8)} q-6 0 -6 -${f1(4 + k * 8)}z" fill="#a24a3f"/>`;
        const mouth = o.talk > .05 ? op(o.talk) : { happy: op(.55), wow: `<ellipse cx="0" cy="${m + 2}" rx="5" ry="6" fill="#a24a3f"/>`, worry: `<path d="M-6 ${m + 2} q6 -6 12 0" fill="none"/>`, sad: `<path d="M-6 ${m + 2} q6 -6 12 0" fill="none"/>`, strain: `<path d="M-7 ${m - 1} h14 v6 h-14z M0 ${m - 1} v6" fill="#fff" stroke-width="1.3"/>`, think: `<path d="M-3 ${m + 1} h8" fill="none" stroke-width="2"/>` }[fc] || `<path d="M-6 ${m} q6 5 12 0" fill="none" stroke-width="2"/>`;
        return eyes + brows + mouth; };
      const cheek = (e, y, r = 5) => `<ellipse cx="${-e}" cy="${y}" rx="${r}" ry="${r * .62}" fill="#ee8674" opacity=".45"/><ellipse cx="${e}" cy="${y}" rx="${r}" ry="${r * .62}" fill="#ee8674" opacity=".45"/>`;
      const tilt = (a, y, g) => a ? `<g transform="rotate(${f1(a)} 0 ${y})">${g}</g>` : g;
      const drops = (x, y, n, s = 1, k = 0) => Array.from({ length: n }, (_, i) => { const a = -2.6 + i / (n - 1) * 2.1, r = (15 + (i * 7 % 9) + k * 12) * s; return `<path transform="translate(${f1(x + Math.cos(a) * r * 1.2)} ${f1(y + Math.sin(a) * r)}) scale(${s})" d="M0 -6 Q5 1 0 5 Q-5 1 0 -6z" fill="#8fc6d2" stroke="${K}" stroke-width="1.2"/>`; }).join('');
      const shadow = (x, y, w) => `<path d="M${x - w} ${y} Q${x} ${y - w * .16} ${x + w} ${y} Q${x} ${y + w * .16} ${x - w} ${y}z" fill="#5b4a2a" opacity=".17"/>`;
      const GD = '#efc35a', JD = '#7fc4a0', WD = '#c39363';
      const heart = (x, y, s = 1, r = 0) => G(x, y, s, 1, r, L(`<path d="M0 8 Q-15 -3 -9 -11 Q-3 -15 0 -6 Q3 -15 9 -11 Q15 -3 0 8z" fill="#e0647c"/>`, 1.5));
      /* 珍珠：glow 是月光般的光暈 0~1 */
      const pearl = (x, y, r = 7, glow = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(r / 6).toFixed(3)})">` + (glow ? `<g fill="#fff3bd" stroke="none"><g transform="scale(3)"><circle cx="0" cy="0" r="6" opacity="${(.35 * glow).toFixed(2)}"/></g><g transform="scale(2)"><circle cx="0" cy="0" r="6" opacity="${(.6 * glow).toFixed(2)}"/></g></g>` : '') + `<circle cx="0" cy="0" r="6" fill="#fffdf6" stroke="${K}" stroke-width="${(8.4 / r).toFixed(2)}"/><circle cx="0" cy="0" r="4.3" fill="none" stroke="#e9bfcd" stroke-width="1.3" stroke-dasharray="6 30" stroke-linecap="round"/><circle cx="0" cy="0" r="4.3" fill="none" stroke="#a9cfe0" stroke-width="1.2" stroke-dasharray="0 9 4 30" stroke-linecap="round"/><circle cx="-2" cy="-2.2" r="1.4" fill="#fff" stroke="#f3e3c0" stroke-width=".5"/></g>`;
      const flower = (x, y, s = 1, c = '#dd5a4c') => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 1, 2, 3, 4].map((i) => `<circle cx="${f1(Math.cos(i * 1.257 - 1.57) * 4)}" cy="${f1(Math.sin(i * 1.257 - 1.57) * 4)}" r="3.1" fill="${c}" stroke="${K}" stroke-width=".7"/>`).join('')}<circle cx="0" cy="0" r="2.1" fill="${GD}"/></g>`;
      const cloud = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-9 4 H9 Q13 0 8 -3 Q6 -8 1 -5 Q-4 -9 -6 -3 Q-13 -2 -9 4z" fill="#8fb9d6" stroke="${K}" stroke-width=".9"/>`;
      const gem = (x, y, r, c = JD) => `<path d="M${x} ${y - r} L${x + r} ${y} L${x} ${y + r} L${x - r} ${y}z" fill="${c}" stroke="${K}" stroke-width="1"/>`;
      /* 盒子：底部中心在 (x,y)，正面寬 76。o.fl 花 0~5、o.cl 雲 0~2、o.gd 金玉 0~6、o.open 0~1、o.in 盒內的東西 */
      const FL = [[-25, -14], [0, -12], [25, -14], [-14, -43], [14, -43]], CL = [[-12, -26], [13, -26]];
      const box = (x, y, s = 1, o = {}) => { const op = o.open || 0, fl = o.fl ?? 5, cl2 = o.cl ?? 2, gd = o.gd ?? 6, wood = '#c9996a', lidH = 17 + op * 18;
        const feet2 = `<path d="M-34 -5 L-37 3 H-25 L-22 -5z M34 -5 L37 3 H25 L22 -5z" fill="${gd > 0 ? GD : '#a5764c'}"/>`;
        const front = `<rect x="-38" y="-35" width="76" height="32" rx="2" fill="${wood}"/><path d="M-32 -25 q14 -3 26 0 M2 -12 q14 -3 28 0 M-30 -9 q8 -2 14 0" fill="none" stroke-width=".8" opacity="${fl > 2 ? 0 : .55}"/>`;
        const lid = op > .02
          ? `<path d="M-38 -35 L${-38 + op * 3} ${-35 - lidH} H${38 - op * 3} L38 -35z" fill="${wood}"/><path d="M-32 -35 L${-32 + op * 3} ${-30 - lidH} H${32 - op * 3} L32 -35z" fill="#b8404a"/>`
          : `<path d="M-41 -35 Q-40 -46 -28 -52 H28 Q40 -46 41 -35z" fill="${wood}"/><circle cx="0" cy="-55" r="4" fill="${gd > 4 ? GD : '#a5764c'}"/>`;
        const deco = (fl ? FL.slice(0, op > .02 ? Math.min(3, fl) : fl).map((p, i) => flower(p[0], p[1], i < 3 ? 1.15 : .9, ['#dd5a4c', '#e98aa0', '#dd5a4c'][i % 3])).join('') : '') + CL.slice(0, cl2).map((p) => cloud(p[0], p[1], .8)).join('');
        const gold = (gd > 0 ? `<path d="M-38 -35 H-26 L-38 -23z M-38 -3 V-13 L-28 -3z" fill="${GD}"/>` : '') + (gd > 1 ? `<path d="M38 -35 H26 L38 -23z M38 -3 V-13 L28 -3z" fill="${GD}"/>` : '') + (gd > 2 ? `<rect x="-41" y="-38" width="82" height="5" rx="2" fill="${GD}"/>` : '') + (gd > 3 ? `<rect x="-6" y="${op > .02 ? -36 : -39}" width="12" height="13" rx="3" fill="${GD}"/>` + gem(0, op > .02 ? -29 : -32, 4) : '') + (gd > 4 ? gem(-34, -19, 3.4) + gem(34, -19, 3.4) : '') + (gd > 5 && op < .02 ? gem(-28, -43, 3.6) + gem(28, -43, 3.6) + gem(0, -45, 3.8) : '');
        return G(x, y, s, 1, o.r, L(feet2 + lid) + (op > .02 ? `<ellipse cx="0" cy="-35" rx="34" ry="5" fill="#8d2f3b"/>` : '') + (o.in || '') + L(front) + deco + L(gold, 1.3)); };
      const pot = (x, y, c, s = 1) => G(x, y, s, 1, 0, L(`<path d="M-9 0 Q-13 -8 -9 -13 H9 Q13 -8 9 0z" fill="#fbf4e4"/><ellipse cx="0" cy="-13" rx="9" ry="3" fill="${c}"/>`, 1.4));
      const hammer = (x, y, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r})">${L(`<rect x="-2.6" y="-32" width="5.2" height="42" rx="2" fill="#a5714c"/><rect x="-12" y="-43" width="24" height="13" rx="3" fill="#8f98a4"/>`, 1.5)}</g>`;
      const brush = (x, y, r = 0, c = '#d23f36') => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r})">${L(`<rect x="-14" y="-2.4" width="38" height="4.8" rx="2" fill="#a5714c"/><path d="M24 -4.6 Q34 -5 41 1 Q33 6 24 4.6z" fill="${c}"/>`, 1.4)}</g>`;
      const pouch = (x, y, s = 1, r = 0) => G(x, y, s, 1, r, L(`<path d="M-7 -12 Q-19 -2 -15 9 Q0 17 15 9 Q19 -2 7 -12z" fill="#c98a3e"/><path d="M-10 -20 Q-4 -15 0 -20 Q4 -15 10 -20 L7 -12 H-7z" fill="#c98a3e"/><path d="M-8 -12 H8" stroke="#b8404a" stroke-width="3.4"/><circle cx="0" cy="0" r="6.5" fill="${GD}"/><rect x="-1.9" y="-1.9" width="3.8" height="3.8" fill="#c98a3e" stroke-width="1"/>`, 1.5));
      const coin = (x, y, r = 6.8, sq = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${sq.toFixed(2)} 1)"><circle cx="0" cy="0" r="${r}" fill="${GD}" stroke="${K}" stroke-width="1.4"/><rect x="${-r * .28}" y="${-r * .28}" width="${r * .56}" height="${r * .56}" fill="#fff3cf" stroke="${K}" stroke-width=".9"/></g>`;
      const COINS = [[-24, -4], [-9, -4], [7, -4], [22, -4], [-16, -11], [0, -11], [15, -11], [-7, -18], [8, -18]];
      const coins = (x, y, n = 9, s = 1) => G(x, y, s, 1, 0, COINS.slice(0, n).map((p) => coin(p[0], p[1])).join(''));
      const leaf = (x, y, s = 1) => G(x, y, s, 1, 0, L(`<path d="M-48 -7 Q-44 -17 -18 -19 Q-4 -14 4 -20 Q34 -20 47 -9 Q44 4 14 6 Q-6 2 -20 6 Q-44 4 -48 -7z" fill="#8dbb74"/><path d="M0 -8 L-36 -10 M0 -8 L-22 -16 M0 -8 L24 -17 M0 -8 L38 -7 M0 -8 L18 3 M0 -8 L-22 3" fill="none" stroke="#5f8f55" stroke-width="1.3"/>`));
      /* 橘色條紋貓：坐姿，朝右，底部在 (x,y)。o.paw 前掌 0~1、o.shut、o.look、o.up、o.tail、o.eye:'wow' */
      const cat = (x, y, s = 1, dir = 1, o = {}) => { const C = '#eda45c', C2 = '#cf7f3a', T = o.tail || 0, lx = (o.look ?? .6) * 2, ly = -(o.up || 0) * 2.4;
        const eyes = o.shut ? `<path d="M-1 -39 q4 -5 8 0 M13 -39 q4 -5 8 0" fill="none" stroke-width="2"/>` : o.eye === 'wow' ? `<circle cx="3" cy="-40" r="4.8" fill="#fff"/><circle cx="17" cy="-40" r="4.8" fill="#fff"/><circle cx="${f1(3 + lx)}" cy="${f1(-40 + ly)}" r="2.2" fill="${K}"/><circle cx="${f1(17 + lx)}" cy="${f1(-40 + ly)}" r="2.2" fill="${K}"/>` : `<circle cx="${f1(3 + lx)}" cy="${f1(-40 + ly)}" r="2.5" fill="${K}"/><circle cx="${f1(17 + lx)}" cy="${f1(-40 + ly)}" r="2.5" fill="${K}"/>`;
        const p = o.paw || 0;
        return G(x, y, s, dir, o.lean, L(`<path d="M-18 -4 Q-38 -4 ${f1(-36 + T * 5)} ${f1(-26 - T * 3)}" fill="none" stroke-width="10"/><path d="M-18 -4 Q-38 -4 ${f1(-36 + T * 5)} ${f1(-26 - T * 3)}" fill="none" stroke="${C}" stroke-width="6.8"/><path d="M-20 0 Q-27 -24 -6 -34 H12 Q20 -16 17 0z" fill="${C}"/><path d="M-22 -14 q7 -1 10 3 M-19 -22 q7 -1 9 3" fill="none" stroke="${C2}" stroke-width="2.6"/><path d="M4 -24 Q14 -22 15 -4 H4z" fill="#fdeed6" stroke="none"/><rect x="-1" y="-6" width="11" height="7" rx="3.4" fill="#fdeed6"/>`)
          + tilt(o.tilt, -30, L(`<path d="M-11 -46 L-11 -64 L3 -54 M31 -46 L31 -64 L17 -54" fill="${C}"/><path d="M-13 -40 Q-14 -57 10 -57 Q34 -57 33 -40 Q32 -25 10 -25 Q-12 -25 -13 -40z" fill="${C}"/><path d="M5 -56 v7 M10 -57 v9 M15 -56 v7" fill="none" stroke="${C2}" stroke-width="2.4"/>`) + `<ellipse cx="10" cy="-31" rx="9" ry="5.4" fill="#fdeed6"/><ellipse cx="-4" cy="-33" rx="4" ry="2.4" fill="#ee8674" opacity=".5"/><ellipse cx="24" cy="-33" rx="4" ry="2.4" fill="#ee8674" opacity=".5"/>` + L(`<path d="M8 -35 h4 l-2 2.4z" fill="#d9736a"/><path d="M10 -33 q-3 5 -6 2 M10 -33 q3 5 6 2" fill="none"/><path d="M-9 -30 h-9 M-9 -34 l-8 -2 M29 -30 h9 M29 -34 l8 -2" fill="none" stroke-width="1"/>` + eyes, 1.4))
          + L(p ? `<g transform="rotate(${f1(-p * 75)} 12 -20)"><rect x="8" y="-22" width="10" height="23" rx="5" fill="${C}"/><rect x="7.4" y="-6" width="11.4" height="8" rx="4" fill="#fdeed6"/></g>` : `<rect x="9" y="-6" width="11" height="7" rx="3.4" fill="#fdeed6"/>`)); };
      /* 大人：sel 賣珠人（奶油袍＋青綠背心、青綠軟帽）、rich 有錢人（圓胖、玫瑰紅金錢紋袍、金冠黑帽、翹鬍子）、lady 婦人、gran 老爺爺 */
      const KIT = { sel: ['#f3e3bf', '#e5d1a4', '#3f827d', 25], rich: ['#d8667f', '#bd4f6a', GD, 41], lady: ['#b3a3d0', '#9d8cbd', '#e9b9b0', 25], gran: ['#b9a78f', '#a39079', '#6f6a62', 26] };
      const TL = '#5aa39d';
      const headOf = (k, o = {}) => { const hr = k === 'gran' ? '#e6e2da' : '#38303a', R = k === 'rich';
        const base = R ? `<circle cx="-37" cy="-106" r="6.5" fill="${SK}"/><circle cx="37" cy="-106" r="6.5" fill="${SK}"/><path d="M-33 -118 Q-32 -146 0 -146 Q32 -146 33 -118 Q44 -96 32 -82 Q20 -71 0 -71 Q-20 -71 -32 -82 Q-44 -96 -33 -118z" fill="${SK}"/>`
          : `<circle cx="-32" cy="-108" r="6.5" fill="${SK}"/><circle cx="32" cy="-108" r="6.5" fill="${SK}"/><path d="M-32 -114 Q-32 -146 0 -146 Q32 -146 32 -114 Q32 -76 0 -74 Q-32 -76 -32 -114z" fill="${SK}"/>`;
        const side = `<path d="M-33 -110 Q-35 -148 0 -149 Q35 -148 33 -110 L27 -127 Q0 -138 -27 -127z" fill="${hr}"/>`;
        const top = { sel: side + `<path d="M-14 -152 Q-20 -168 -4 -168 Q2 -178 13 -169 Q24 -163 14 -150z" fill="${TL}"/><path d="M-34 -124 Q-36 -156 0 -157 Q36 -156 34 -124 Q0 -140 -34 -124z" fill="${TL}"/><path d="M-34 -124 Q0 -140 34 -124 L34 -131 Q0 -147 -34 -131z" fill="#fbf4e4"/><path d="M32 -130 q13 -1 15 9 q-8 2 -15 -4z M33 -126 q9 5 8 15 q-8 -2 -10 -11z" fill="${TL}"/>`,
          rich: side + `<path d="M-35 -126 Q-37 -160 0 -160 Q37 -160 35 -126 Q0 -141 -35 -126z" fill="#3f3a4e"/><path d="M-19 -142 L-23 -166 L-11 -155 L0 -174 L11 -155 L23 -166 L19 -142 Q0 -147 -19 -142z" fill="${GD}"/><path d="M0 -161 L6 -153 L0 -145 L-6 -153z" fill="${JD}"/>`,
          lady: `<path d="M-33 -104 Q-37 -148 0 -149 Q37 -148 33 -104 Q30 -122 14 -132 Q-14 -130 -26 -122 Q-31 -114 -33 -104z" fill="${hr}"/><circle cx="-4" cy="-159" r="15" fill="${hr}"/><path d="M-20 -148 Q0 -156 16 -147" fill="none" stroke="#e98aa0" stroke-width="4.4"/>` + flower(17, -152, 1.25, '#e98aa0'),
          gran: side + `<circle cx="0" cy="-156" r="10" fill="${hr}"/><rect x="-9" y="-151" width="18" height="6" rx="3" fill="#6f6a62"/>` }[k];
        const beard = { rich: `<path d="M-6 -78 Q0 -72 6 -78 Q6 -64 0 -55 Q-6 -64 -6 -78z" fill="${hr}"/>`, gran: `<path d="M-16 -80 Q0 -70 16 -80 Q14 -50 0 -36 Q-14 -50 -16 -80z" fill="${hr}"/>` }[k] || '';
        const mus = { rich: `<path d="M-2 -94 Q-12 -87 -20 -92 Q-26 -98 -20 -102 M2 -94 Q12 -87 20 -92 Q26 -98 20 -102" stroke="${hr}" stroke-width="3.6" fill="none"/>`, gran: `<path d="M-2 -93 Q-10 -98 -20 -86 M2 -93 Q10 -98 20 -86" stroke="#cfcac0" stroke-width="4.4" fill="none"/>` }[k] || '';
        return L(base) + cheek(R ? 25 : 22, -98, R ? 7.5 : 6) + L(beard + top + mus + `<path d="M1 -106 q5 6 -2 7" fill="none"/>` + face(o, 12, -112, R ? -86 : -87, k === 'lady' ? 2 : R ? 3.4 : 2.8)); };
      const adult = (k, x, y, s = 1, dir = 1, o = {}) => { const [c, c2, bl, w] = KIT[k], R = k === 'rich', sx = R ? 27 : 18;
        const body = R ? `<path d="M-${w - 5} -6 Q-${w + 7} -48 -20 -73 Q0 -79 20 -73 Q${w + 7} -48 ${w - 5} -6 Q0 1 -${w - 5} -6z" fill="${c}"/><path d="M-${w - 5} -6 Q0 1 ${w - 5} -6 L${w - 3} -14 Q0 -7 -${w - 3} -14z" fill="${GD}"/>` + [[-24, -52], [22, -56], [-27, -24], [0, -20], [27, -24]].map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4.4" fill="${GD}" stroke-width="1"/>`).join('') + `<path d="M-13 -76 L2 -56 L15 -75" fill="#fff8e8"/><path d="M-${w} -38 Q0 -30 ${w} -38" stroke="${GD}" stroke-width="6" fill="none"/>`
          : `<path d="M-${w} -5 Q-${w - 2} -60 -16 -74 Q0 -79 16 -74 Q${w - 2} -60 ${w} -5 Q0 1 -${w} -5z" fill="${c}"/>` + (k === 'sel' ? `<path d="M-10 -76 L-4 -18 Q-14 -16 -24 -18 Q-23 -58 -16 -74z M12 -75 L6 -18 Q14 -16 24 -18 Q23 -58 16 -74z" fill="${TL}"/>` : '') + `<path d="M-10 -76 L2 -54 L12 -75" fill="#fff8e8"/><path d="M-${w - 3} -40 Q0 -34 ${w - 3} -40" stroke="${bl}" stroke-width="6" fill="none"/>` + (k === 'lady' ? `<path d="M-3 -37 v18 M3 -37 v14" stroke="#e9b9b0" stroke-width="3" fill="none"/>` : '');
        const aw = R ? 11 : 9;
        return G(x, y, s, dir, o.lean, L(feet(o.ph, 11) + arm(-sx, -62, o.b ?? -110, 26, c2, aw, o.holdB) + body) + tilt(o.tilt, -74, headOf(k, o)) + (o.mid || '') + L(arm(sx, -62, o.a ?? -70, 26, c, aw, o.hold))); };
      const seller = (...a) => adult('sel', ...a), rich = (...a) => adult('rich', ...a), lady = (...a) => adult('lady', ...a), gran = (...a) => adult('gran', ...a);
      /* 小女孩：兩條低辮子綁橘色蝴蝶結、薄荷綠衣、桃色裙 */
      const girl = (x, y, s = 1, dir = 1, o = {}) => { const M = '#8fcdb0', M2 = '#77b699', O = '#f0955a';
        const head = L(`<path d="M-27 -72 Q-44 -62 -38 -38 Q-28 -40 -24 -58z M27 -72 Q44 -62 38 -38 Q28 -40 24 -58z" fill="${HR}"/><path d="M-36 -46 l-10 -5 v11z M-36 -46 l9 -6 v11z M36 -46 l10 -5 v11z M36 -46 l-9 -6 v11z" fill="${O}"/><circle cx="-30" cy="-76" r="5.5" fill="${SK}"/><circle cx="30" cy="-76" r="5.5" fill="${SK}"/><path d="M-30 -80 Q-30 -107 0 -107 Q30 -107 30 -80 Q30 -50 0 -50 Q-30 -50 -30 -80z" fill="${SK}"/><path d="M-32 -72 Q-35 -110 0 -110 Q35 -110 32 -72 Q28 -86 20 -92 Q4 -88 -2 -98 Q-8 -86 -22 -88 Q-29 -82 -32 -72z" fill="${HR}"/>`) + cheek(19, -65) + L(face(o, 12, -75, -62, 0));
        return G(x, y, s, dir, o.lean, L(feet(o.ph, 8) + arm(-13, -41, o.b ?? -110, 15, M2, 6, o.holdB) + `<path d="M-19 -34 H19 L25 -7 Q0 -2 -25 -7z" fill="#f2b6a0"/><path d="M-19 -26 Q-18 -50 0 -52 Q18 -50 19 -26 Q0 -21 -19 -26z" fill="${M}"/><path d="M-9 -51 L3 -35 L11 -50" fill="#fff8e8"/><path d="M-19 -28 Q0 -23 19 -28" stroke="${O}" stroke-width="4" fill="none"/>`) + tilt(o.tilt, -52, head) + L(arm(13, -41, o.a ?? -70, 16, M, 6, o.hold))); };
      /* 背景：工作室（夜／日）、市集 */
      const roomBg = (m) => { const n = m === 'night', w = n ? '#7d86a3' : '#f5e7c8', fl = n ? '#666c86' : '#dcc197', wd = n ? '#5d5870' : '#b98f66';
        return `<rect x="-8" y="-8" width="416" height="300" fill="${w}"/>` + (n ? '' : `<path d="M124 66 L290 196 H150 L52 150z" fill="#fff6d2" opacity=".6"/>`) + `<path d="M-8 196 H408 V292 H-8z" fill="${fl}"/><path d="M-8 222 H408 M-8 254 H408 M60 196 L44 222 M170 196 L164 222 M280 196 L288 222 M110 222 L96 254 M230 222 V254 M340 222 L354 254" fill="none" stroke="${n ? '#585d76' : '#c4a578'}" stroke-width="1.3"/>`
          + L(`<rect x="-12" y="190" width="424" height="8" fill="${wd}"/><rect x="-12" y="-12" width="424" height="24" fill="${wd}"/><rect x="146" y="12" width="13" height="180" fill="${wd}"/><circle cx="82" cy="96" r="42" fill="${wd}"/><circle cx="82" cy="96" r="34" fill="${n ? '#3b4468' : '#cfe6e6'}"/>`)
          + (n ? `<circle cx="88" cy="90" r="15" fill="#fdf0b8"/><g fill="#fdf0b8"><circle cx="62" cy="80" r="1.8"/><circle cx="66" cy="112" r="1.6"/><circle cx="104" cy="114" r="1.8"/></g>` : `<path d="M50 108 Q70 88 86 106 Q100 92 114 106 Q104 128 82 130 Q60 128 50 108z" fill="#bccdb9"/><circle cx="94" cy="84" r="8" fill="#f3b765"/>`)
          + L(`<path d="M82 62 V130 M48 96 H116" fill="none" stroke="${wd}" stroke-width="3.4"/>`); };
      const bench = (x, y, w, m) => { const n = m === 'night', c = n ? '#a98362' : '#c9996a', c2 = n ? '#8e6c50' : '#a87a4e'; return L(`<path d="M${x - w / 2 + 14} ${y + 8} V${y + 54} h10 V${y + 8} M${x + w / 2 - 24} ${y + 8} V${y + 54} h10 V${y + 8}" fill="${c2}"/><path d="M${x - w / 2 + 10} ${y + 26} H${x + w / 2 - 10} v7 H${x - w / 2 + 10}z" fill="${c2}"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="12" rx="3" fill="${c}"/>`); };
      const stall = (x, y, w) => L(`<path d="M${x - w / 2 + 4} ${y + 6} V${y + 56} H${x + w / 2 - 4} V${y + 6}z" fill="#7fb0ab"/><path d="M${x - w / 2 + 4} ${y + 44} H${x + w / 2 - 4} v6 H${x - w / 2 + 4}z" fill="${GD}"/><path d="M${x - w / 4} ${y + 12} V${y + 42} M${x} ${y + 12} V${y + 42} M${x + w / 4} ${y + 12} V${y + 42}" fill="none" stroke-width="1" opacity=".5"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="11" rx="3" fill="#c9996a"/>`);
      const lantern = (x, y, s = 1, r = 0) => G(x, y, s, 1, r, L(`<path d="M0 0 V10" fill="none"/><path d="M-9 10 H9 Q20 22 9 35 H-9 Q-20 22 -9 10z" fill="#e0695a"/><path d="M-3 10 Q-8 22 -3 35 M3 10 Q8 22 3 35" fill="none" stroke-width="1" opacity=".6"/><rect x="-8" y="7" width="16" height="4" fill="${GD}"/><rect x="-8" y="34" width="16" height="4" fill="${GD}"/><path d="M0 38 v9" stroke="${GD}" stroke-width="3" fill="none"/>`, 1.5));
      const awning = (x, y, w, c) => { const n = Math.round(w / 18), u = w / n; let s = ''; for (let i = 0; i < n; i++) { const a = x + i * u; s += `<path d="M${f1(a)} ${y + 22} L${f1(a + 6 - i * 12 / n)} ${y} h${f1(u - 12 / n)} L${f1(a + u)} ${y + 22} Q${f1(a + u / 2)} ${y + 33} ${f1(a)} ${y + 22}z" fill="${i % 2 ? '#fbf4e4' : c}"/>`; } return s; };
      const shop = (x, w, c, inner) => L(`<rect x="${x + 6}" y="136" width="${w - 12}" height="70" fill="#8a745c"/>` + inner + `<path d="M${x + 4} 126 V206 h6 V126 M${x + w - 10} 126 V206 h6 V126" fill="#b98f66"/><rect x="${x + 2}" y="178" width="${w - 4}" height="28" fill="#c9a476"/>` + awning(x, 108, w, c), 1.4);
      const fruit = (x, y, c, n) => Array.from({ length: n }, (_, i) => `<circle cx="${x + i * 11}" cy="${y}" r="6.6" fill="${c}"/>`).join('');
      const marketBg = (m) => `<rect x="-8" y="-8" width="416" height="300" fill="${SKY[m][0]}"/>` + hills(m)
        + shop(-14, 124, '#e2a24f', fruit(4, 172, '#e98a4e', 9) + `<path d="M16 146 h16 v18 h-16z M40 146 h16 v18 h-16z M64 146 h16 v18 h-16z" fill="#d9c39b"/>`)
        + shop(140, 122, '#7fa86e', `<path d="M160 178 q-7 -14 0 -26 h9 q7 12 0 26z M184 178 q-8 -12 0 -22 h11 q8 10 0 22z M214 178 q-7 -14 0 -26 h9 q7 12 0 26z" fill="#a9c6d6"/>`)
        + shop(292, 126, '#d07c74', `<path d="M308 140 h20 v38 h-20z" fill="#e9b9b0"/><path d="M334 140 h20 v38 h-20z" fill="#b3a3d0"/><path d="M360 140 h20 v38 h-20z" fill="#8fcdb0"/>`)
        + `<path d="M-8 204 Q200 198 408 204 V292 H-8z" fill="#f1e2c0"/><path d="M20 224 h22 M120 216 h16 M250 220 h20 M330 238 h22 M70 254 h20 M214 256 h16" stroke="#d3bd8d" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
      const string = L(`<path d="M-8 42 Q100 74 200 52 Q300 74 408 42" fill="none"/>`, 1.3);
      const garland = (t = 0) => string + [[46, 55], [124, 61], [276, 61], [354, 55]].map((p, i) => lantern(p[0], p[1], .62, Math.sin(t * 1.6 + i) * 4)).join('');
      const candle = (x, y, t = 0) => `<circle cx="${x}" cy="${y - 26}" r="26" fill="#ffe9a8" opacity=".28"/>` + L(`<path d="M${x - 9} ${y} h18 l-3 -4 h-12z" fill="${GD}"/><rect x="${x - 4}" y="${y - 20}" width="8" height="17" fill="#fbf4e4"/><path d="M${x} ${y - 34} Q${f1(x + 6 + Math.sin(t * 9))} ${y - 25} ${x} ${y - 21} Q${x - 6} ${y - 25} ${x} ${y - 34}z" fill="#f6a43c"/>`, 1.3);
      const shaving = (x, y) => L(`<path d="M${x} ${y} q-6 -8 2 -10 q8 0 5 7 q-3 4 -6 0" fill="none" stroke="#d9a873" stroke-width="2.6"/>`, 1);
      const zip = (x, y, d = 1) => `<path d="M${x} ${y} h${-18 * d} M${x - 4 * d} ${y + 14} h${-22 * d} M${x} ${y + 28} h${-16 * d}" stroke="${K}" stroke-width="1.8" stroke-linecap="round" opacity=".55" fill="none"/>`;
      return { SKY, ink, PAPER, INK: L, scn: (...g) => page('#f7f0df', g), G, sun, shine, idea, q, drops, shadow, heart, pearl, flower, cloud, gem, box, FL, CL, pot, hammer, brush, pouch, coin, coins, COINS, leaf, cat, seller, rich, lady, gran, girl, headOf, roomBg, bench, stall, marketBg, garland, lantern, candle, shaving, zip };
    })(),
    pics: {"pearl":"🦪","box":"🎁","seller":"🧑‍💼","small":"🐜","flowers":"🌺","gold":"🪙","jade":"💚","market":"🏪","rich":"💰","pretty":"✨","ball":"⚽","moon":"🌕","wood":"🪵","leaf":"🍃","sun":"☀️","clouds":"☁️","painted":"🖌️","tap":"🔨","round":"⭕","hugged":"🤗","loves":"❤️","girl":"👧","man":"👨","people":"👥","wait":"✋","ran":"🏃","laughed":"😄","night":"🌙","quiet":"🤫","jumped":"🤸","big":"🐘","look":"👀","green":"🟢","red":"🔴","blue":"🔵","white":"⚪","clink":"🪙"},
    cover: A => A.scn(A.marketBg('day'), A.garland(), A.shine(268, 96, 1.7), A.shadow(268, 248, 44), A.rich(268, 248, 1.12, -1, { face: 'happy', a: -128, b: -60, mid: A.box(8, -18, .84, {}) }), A.heart(330, 84, 1.1), A.heart(350, 62, .8), A.shadow(96, 248, 28), A.seller(96, 248, 1, 1, { face: 'worry', a: 30, b: -120, hold: (x, y) => A.pearl(x + 6, y - 9, 8, 1) }), A.cat(178, 256, .85, -1, { up: 1 })),
    cast: {
      s: { en: 'Seller', zh: '賣珠人', color: 'light-dark(#23736d,#86d3cc)' },
      r: { en: 'Rich man', zh: '有錢人', color: 'light-dark(#b23a58,#f59ab0)' },
      p: { en: 'People', zh: '市集的人', color: 'light-dark(#6a54a0,#c5b3ee)' },
      g: { en: 'Little girl', zh: '小女孩', color: 'light-dark(#a8541c,#f5b483)' }
    },
    pages: [
      { art: A => A.scn(A.roomBg('night'), A.shadow(216, 246, 30), A.seller(216, 246, 1, 1, { face: 'happy', a: 42, b: -120, hold: (x, y) => A.pearl(x + 6, y - 9, 10, 1) }), A.shadow(326, 246, 26), A.cat(330, 246, 1.1, -1, { up: 1, eye: 'wow' })),
        e: [["n","What is round and white and glows like the moon? A pearl!"]],
        c: [["n","What is round and white and glows like the moon? It was a pearl! It was the best pearl the seller ever had."]],
        z: "什麼東西圓圓的、白白的，像月亮一樣會發光？是一顆珍珠！這是賣珠人最棒的一顆珍珠。", ze: "什麼東西圓圓的、白白的，像月亮一樣會發光？是珍珠！" },
      { art: A => A.scn(A.roomBg('night'), A.idea(270, 62, 1, 186, 100, A.box(270, 86, .92, {})), A.shadow(128, 246, 30), A.seller(128, 246, 1, 1, { face: 'think', up: 1, look: 1, a: 112, b: -120 }), A.bench(290, 200, 170, 'night'), A.candle(346, 200), A.pearl(276, 192, 7, 1), A.cat(222, 200, .72, 1, { look: 1 })),
        e: [["s","I will sell my pearl! But it is so small."], ["s","It needs a pretty box!"]],
        c: [["s","I will sell my pearl at the market,"], ["n","said the seller."], ["s","But it looks so small. I know! It needs a pretty box!"]],
        z: "「我要去市集賣我的珍珠，」賣珠人說。「可是它看起來好小喔。對了！它需要一個漂亮的盒子！」", ze: "「我要去賣我的珍珠！可是它好小喔。」「它需要一個漂亮的盒子！」" },
      { art: A => A.scn(A.roomBg('night'), A.seller(232, 246, 1, 1, { face: 'happy', a: 58, b: -40, hold: (x, y) => A.hammer(x, y, 24) }), A.bench(262, 200, 230, 'night'), A.candle(166, 200), A.box(310, 197, .95, { fl: 0, cl: 0, gd: 0 }), A.shaving(214, 199), A.shaving(236, 200), A.shaving(250, 199), A.shaving(120, 252), A.shaving(150, 246), A.shadow(78, 246, 24), A.cat(74, 246, 1, 1, { up: .6, look: 1 }), A.bubble(212, 30, 'Tap, tap, tap!')),
        e: [["n","Tap, tap, tap! He made a wood box."], ["s","What a pretty box!"]],
        c: [["n","Tap, tap, tap! He worked all night. He made a box of sweet-smelling wood."], ["s","What a pretty box! But it needs more!"]],
        z: "叩、叩、叩！他做了一整夜，用香香的木頭做了一個盒子。「好漂亮的盒子啊！可是還不夠！」", ze: "叩、叩、叩！他做了一個木盒子。「好漂亮的盒子啊！」" },
      { art: A => A.scn(A.roomBg('night'), A.seller(212, 246, 1, 1, { face: 'happy', a: 10, b: -120, hold: (x, y) => A.brush(x, y, 6) }), A.bench(262, 200, 230, 'night'), A.box(318, 197, 1.05, { fl: 3, cl: 1, gd: 0 }), A.pot(170, 200, '#d23f36'), A.pot(196, 200, '#8fb9d6'), A.shadow(78, 246, 24), A.cat(74, 246, 1, 1, { shut: 1, paw: .8 }), A.flower(118, 242, 1.1), A.flower(136, 252, 1.1), A.bubble(240, 34, 'More, more!')),
        e: [["s","More, more!"], ["n","He painted red flowers."], ["s","What a pretty box!"]],
        c: [["s","More, more!"], ["n","said the seller. Swish, swish! He painted red flowers and blue clouds."], ["s","What a pretty box! But it needs more!"]],
        z: "「還要、還要！」賣珠人說。刷、刷！他畫上紅紅的花和藍藍的雲。「好漂亮的盒子啊！可是還不夠！」", ze: "「還要、還要！」他畫上紅紅的花。「好漂亮的盒子啊！」" },
      { art: A => A.scn(A.roomBg('day'), A.shine(318, 134, 2.1), A.seller(212, 246, 1, 1, { face: 'happy', a: 24, b: 140, hold: (x, y) => A.gem(x + 7, y - 3, 7) }), A.bench(262, 200, 230, 'day'), A.box(318, 197, 1.12, {}), A.coins(180, 201, 4, .9), A.shadow(78, 246, 24), A.cat(74, 246, 1, 1, { eye: 'wow', look: 1 }), A.bubble(190, 32, 'More, more, more!')),
        e: [["s","More, more, more!"], ["n","He put on gold and green jade."], ["s","What a pretty box!"]],
        c: [["s","More, more, more!"], ["n","he said. Click, click! He put on shiny gold and green jade. Now the box shone like the sun."], ["s","What a pretty box!"]],
        z: "「還要、還要、還要！」他說。喀、喀！他鑲上閃亮的金子和綠綠的玉。現在，盒子像太陽一樣閃閃發亮。「好漂亮的盒子啊！」", ze: "「還要、還要、還要！」他鑲上金子和綠綠的玉。「好漂亮的盒子啊！」" },
      { art: A => A.scn(A.roomBg('day'), A.shine(206, 84, 2.4), A.bench(200, 214, 420, 'day'), A.cat(58, 214, 1.35, 1, { look: 1, eye: 'wow' }), A.box(206, 211, 2.5, { open: 1, in: A.pearl(0, -42, 5.4) })),
        e: [["n","Plop! In went the pearl."], ["n","The box was so big. The pearl was so small."]],
        c: [["n","Plop! In went the pearl. The box was so big and so bright."], ["n","The pearl was so small and so quiet. Could you see it?"]],
        z: "撲通！珍珠放進去了。盒子好大、好亮，珍珠好小、好安靜。你看得到它嗎？", ze: "撲通！珍珠放進去了。盒子好大，珍珠好小。" },
      { art: A => A.scn(A.marketBg('day'), A.garland(), A.seller(184, 236, .9, 1, { face: 'happy', a: 6, b: 140 }), A.stall(206, 200, 136), A.shine(240, 142, 1.2), A.box(240, 198, .82, {}), A.shadow(52, 244, 26), A.gran(50, 244, .86, 1, { face: 'happy', a: 30, look: .8 }), A.shadow(112, 250, 20), A.girl(110, 250, .9, 1, { face: 'wow', a: 50, b: 130 }), A.shadow(346, 244, 26), A.lady(346, 244, .88, -1, { face: 'wow', a: 50, b: 130 }), A.cat(306, 254, .72, -1, { look: .8, up: 1 }), A.bubble(178, 18, 'What a pretty box!')),
        e: [["n","At the market, people stopped."], ["p","Ooh! Aah! What a pretty box!"]],
        c: [["n","At the market, people stopped and looked and looked."], ["p","Ooh! Aah! What a pretty box!"], ["n","Nobody asked about the pearl."]],
        z: "市集上，大家都停下來，看呀看，看呀看。「喔！哇！好漂亮的盒子啊！」沒有人問起珍珠。", ze: "市集上，大家都停下來。「喔！哇！好漂亮的盒子啊！」" },
      { art: A => A.scn(A.marketBg('day'), A.garland(), A.seller(88, 236, .9, 1, { face: 'wow', a: 50, b: 130 }), A.stall(116, 200, 160), A.box(144, 198, .95, {}), A.cat(66, 200, .62, 1, { look: 1, eye: 'wow' }), A.shadow(304, 244, 38), A.rich(304, 244, .98, -1, { face: 'happy', ph: 1.3, lean: 5, a: 20, b: 120, hold: (x, y) => A.pouch(x + 6, y + 4, 1.05) }), A.zip(376, 140, -1), A.heart(222, 118, 1), A.heart(240, 96, .7), A.bubble(252, 22, 'I want it!')),
        e: [["n","A rich man ran up."], ["r","I want it! Here is my gold!"], ["n","Clink, clink!"]],
        c: [["n","A rich man ran up. He did not look inside the box."], ["r","I want it! I want it! Here is all my gold!"], ["n","Clink, clink, clink!"]],
        z: "一個有錢人跑過來。他連盒子裡面都沒看。「我要買！我要買！我的金子都給你！」叮、叮、叮！", ze: "一個有錢人跑過來。「我要買！我的金子給你！」叮、叮！" },
      { art: A => A.scn(A.marketBg('day'), A.garland(), A.shadow(92, 246, 28), A.seller(92, 226, .94, 1, { face: 'happy', a: 58, b: 122 }), A.zip(62, 246, 1), A.stall(196, 206, 96), A.coins(196, 207, 9, 1), A.cat(196, 256, .8, 1, { look: 1, tilt: 8 }), A.shadow(320, 246, 38), A.rich(320, 246, .98, 1, { face: 'happy', ph: 1.2, a: -128, b: -70, mid: A.box(16, -20, .66, {}) }), A.heart(364, 86, 1), A.heart(382, 66, .7), A.bubble(132, 24, 'He loves my pearl!')),
        e: [["s","Hooray! He loves my pearl!"], ["n","But the rich man looked only at the box."]],
        c: [["n","The seller jumped for joy."], ["s","Hooray! He loves my pearl!"], ["n","But the rich man hugged the box, and looked only at the box."]],
        z: "賣珠人高興得跳起來。「太好了！他喜歡我的珍珠！」可是，有錢人抱著盒子，眼睛只看著盒子。", ze: "「太好了！他喜歡我的珍珠！」可是，有錢人的眼睛只看著盒子。" },
      { art: A => A.scn(A.marketBg('day'), A.garland(), A.shadow(86, 246, 28), A.seller(86, 246, .96, 1, { face: 'wow', a: 34, b: -120 }), A.q(134, 88, .9), A.cat(160, 254, .8, 1, { look: 1, up: 1 }), A.shadow(286, 246, 38), A.rich(286, 246, 1, -1, { face: 'worry', ph: 1.3, lean: 6, a: 24, b: -80, hold: (x, y) => A.pearl(x + 6, y - 8, 7, .6), mid: A.box(-20, -22, .6, { open: 1 }) }), A.drops(294, 84, 5, .9), A.zip(376, 150, -1), A.bubble(214, 24, 'Wait! Wait!')),
        e: [["r","Wait! Wait!"], ["n","The rich man ran back."], ["r","You left a little ball in my box!"]],
        c: [["r","Wait! Wait!"], ["n","The rich man ran back. Puff, puff!"], ["r","Look! You left this little white ball in my box!"]],
        z: "「等一下！等一下！」有錢人跑回來了。呼、呼！「你看！你把這顆小白球忘在我的盒子裡了！」", ze: "「等一下！等一下！」有錢人跑回來了。「你把一顆小球忘在我的盒子裡了！」" },
      { art: A => A.scn(A.marketBg('day'), A.garland(), A.shadow(120, 246, 28), A.seller(120, 246, 1, 1, { face: 'wow', a: 26, b: 140, hold: (x, y) => A.pearl(x + 6, y - 9, 8, .8) }), A.cat(200, 254, .85, -1, { eye: 'wow', up: 1 }), A.shadow(326, 246, 38), A.rich(326, 246, .98, 1, { face: 'happy', ph: 1.2, a: -128, b: -70, mid: A.box(16, -20, .66, {}) }), A.heart(368, 86, 1), A.heart(384, 64, .7), A.bubble(222, 24, 'Take it back!')),
        e: [["r","Here, take it back!"], ["n","He gave back the pearl! He kept the box!"]],
        c: [["r","I do not need it. Here, take it back!"], ["n","He gave back the pearl! Then off he went with his pretty, pretty box."]],
        z: "「我不需要這個。來，還給你！」他把珍珠還回來了！然後抱著他好漂亮、好漂亮的盒子走掉了。", ze: "「來，還給你！」他把珍珠還回來了！他留下了盒子！" },
      { art: A => A.scn(A.marketBg('gold'), A.garland(), A.shadow(132, 240, 28), A.seller(122, 240, .96, 1, { face: 'happy', a: 20, b: -120 }), A.stall(208, 204, 124), A.leaf(212, 206, 1), A.pearl(212, 192, 10, 1), A.shine(212, 178, 1), A.shadow(304, 250, 22), A.girl(304, 250, 1.05, -1, { face: 'wow', a: 44, b: 130 }), A.cat(54, 252, .95, 1, { shut: 1 }), A.bubble(254, 30, 'So pretty!')),
        e: [["s","No box this time!"], ["n","said the seller."], ["g","Oh! What a pretty pearl!"], ["n","The end."]],
        c: [["n","The seller laughed and laughed."], ["s","My box was too pretty! Nobody saw my pearl."], ["n","He put the pearl on a green leaf."], ["g","Oh! What a pretty pearl!"], ["n","said a little girl. The end."]],
        z: "賣珠人笑了又笑。「我的盒子太漂亮了，都沒有人看見我的珍珠！」他把珍珠放在一片綠葉上。「哇！好漂亮的珍珠啊！」一個小女孩說。故事說完了。", ze: "「這次不用盒子了！」賣珠人說。「哇！好漂亮的珍珠啊！」故事說完了。" }
    ],
    dict: {
      "a": {"ipa":"/ə/","en":"one","zh":"一個"},
      "aah": {"ipa":"/ɑː/","en":"a sound you make when you love something","zh":"哇～（讚嘆聲）"},
      "about": {"ipa":"/əˈbaʊt/","en":"on the subject of","zh":"關於"},
      "all": {"ipa":"/ɔːl/","en":"every one; every part (all night = the whole night)","zh":"全部、整個"},
      "and": {"ipa":"/ænd/","en":"also; plus","zh":"和"},
      "asked": {"ipa":"/æskt/","en":"said a question","zh":"問"},
      "at": {"ipa":"/æt/","en":"in a place or time","zh":"在"},
      "back": {"ipa":"/bæk/","en":"to the place or person it came from","zh":"回來、歸還"},
      "ball": {"ipa":"/bɔːl/","en":"a round toy you can roll or throw","zh":"球","k":1},
      "best": {"ipa":"/best/","en":"better than all the others","zh":"最好的"},
      "big": {"ipa":"/bɪɡ/","en":"not small","zh":"大的"},
      "blue": {"ipa":"/bluː/","en":"the color of a clear sky","zh":"藍色的"},
      "box": {"ipa":"/bɑːks/","en":"you put things in it and close the lid","zh":"盒子","k":1},
      "bright": {"ipa":"/braɪt/","en":"full of light or cheerful color","zh":"明亮的"},
      "but": {"ipa":"/bʌt/","en":"a word that shows a change","zh":"但是"},
      "click": {"ipa":"/klɪk/","en":"a short, small sound","zh":"喀（小小的聲音）"},
      "clink": {"ipa":"/klɪŋk/","en":"the sound of coins hitting each other","zh":"叮、噹（錢幣碰撞聲）"},
      "clouds": {"ipa":"/klaʊdz/","en":"white, soft shapes in the sky","zh":"雲"},
      "could": {"ipa":"/kʊd/","en":"was able to","zh":"能夠"},
      "did": {"ipa":"/dɪd/","en":"past of do","zh":"做（過去式）"},
      "do": {"ipa":"/duː/","en":"a helper word (do not = don't)","zh":"助動詞（do not：不）"},
      "end": {"ipa":"/end/","en":"the last part","zh":"結束"},
      "ever": {"ipa":"/ˈevər/","en":"at any time; always","zh":"永遠、曾經"},
      "flowers": {"ipa":"/ˈflaʊərz/","en":"the pretty, colorful parts of plants","zh":"花","k":1},
      "for": {"ipa":"/fɔːr/","en":"to get or to have","zh":"為了；給"},
      "gave": {"ipa":"/ɡeɪv/","en":"handed or offered (past of give)","zh":"給了"},
      "girl": {"ipa":"/ɡɜːrl/","en":"a young woman or child","zh":"女孩"},
      "glows": {"ipa":"/ɡloʊz/","en":"gives a soft light","zh":"（柔和地）發光"},
      "gold": {"ipa":"/ɡoʊld/","en":"a shiny yellow metal; money made of it","zh":"金子","k":1},
      "green": {"ipa":"/ɡriːn/","en":"the color of grass and leaves","zh":"綠色的"},
      "had": {"ipa":"/hæd/","en":"owned (past of have)","zh":"有（過去式）"},
      "he": {"ipa":"/hiː/","en":"that boy or man","zh":"他"},
      "here": {"ipa":"/hɪr/","en":"in this place","zh":"這裡"},
      "his": {"ipa":"/hɪz/","en":"belonging to him","zh":"他的"},
      "hooray": {"ipa":"/hʊˈreɪ/","en":"a happy cheer word","zh":"太棒了"},
      "hugged": {"ipa":"/hʌɡd/","en":"held in your arms (past of hug)","zh":"抱住了"},
      "i": {"ipa":"/aɪ/","en":"me","zh":"我"},
      "in": {"ipa":"/ɪn/","en":"inside","zh":"在……裡面"},
      "inside": {"ipa":"/ɪnˈsaɪd/","en":"within the inner part","zh":"在裡面"},
      "is": {"ipa":"/ɪz/","en":"a form of be","zh":"是"},
      "it": {"ipa":"/ɪt/","en":"that thing","zh":"它"},
      "jade": {"ipa":"/dʒeɪd/","en":"a smooth green stone","zh":"玉","k":1},
      "joy": {"ipa":"/dʒɔɪ/","en":"a very happy feeling","zh":"喜悅"},
      "jumped": {"ipa":"/dʒʌmpt/","en":"leaped (past of jump)","zh":"跳"},
      "kept": {"ipa":"/kept/","en":"did not give away (past of keep)","zh":"留下、保留"},
      "know": {"ipa":"/noʊ/","en":"have it in your mind (I know! = I have an idea!)","zh":"知道"},
      "laughed": {"ipa":"/læft/","en":"made a happy sound","zh":"笑了"},
      "leaf": {"ipa":"/liːf/","en":"a flat green part of a plant","zh":"葉子"},
      "left": {"ipa":"/left/","en":"did not take with you (past of leave)","zh":"遺留、忘了帶走"},
      "like": {"ipa":"/laɪk/","en":"the same as","zh":"像"},
      "little": {"ipa":"/ˈlɪtl/","en":"small","zh":"小小的"},
      "look": {"ipa":"/lʊk/","en":"use your eyes; seem","zh":"看；看起來"},
      "looked": {"ipa":"/lʊkt/","en":"used your eyes (past of look)","zh":"看"},
      "looks": {"ipa":"/lʊks/","en":"seems to be","zh":"看起來"},
      "loves": {"ipa":"/lʌvz/","en":"likes very much","zh":"最喜歡（love 的第三人稱單數）"},
      "made": {"ipa":"/meɪd/","en":"put things together to get something new (past of make)","zh":"製作、做了"},
      "man": {"ipa":"/mæn/","en":"a grown-up boy","zh":"男人"},
      "market": {"ipa":"/ˈmɑːrkɪt/","en":"a place where people buy and sell things","zh":"市集、市場","k":1},
      "moon": {"ipa":"/muːn/","en":"the glowing round light in the night sky","zh":"月亮","k":1},
      "more": {"ipa":"/mɔːr/","en":"extra","zh":"更多、再"},
      "my": {"ipa":"/maɪ/","en":"of me","zh":"我的"},
      "need": {"ipa":"/niːd/","en":"must have","zh":"需要"},
      "needs": {"ipa":"/niːdz/","en":"must have","zh":"需要"},
      "night": {"ipa":"/naɪt/","en":"the dark time when we sleep","zh":"晚上"},
      "no": {"ipa":"/noʊ/","en":"not any","zh":"沒有"},
      "nobody": {"ipa":"/ˈnoʊbɑːdi/","en":"no person","zh":"沒有人"},
      "not": {"ipa":"/nɑːt/","en":"word that means no","zh":"不要、不"},
      "now": {"ipa":"/naʊ/","en":"at this moment","zh":"現在"},
      "of": {"ipa":"/ʌv/","en":"a word that joins two things","zh":"……的"},
      "off": {"ipa":"/ɔːf/","en":"away","zh":"離開（off he went：他走了）"},
      "oh": {"ipa":"/oʊ/","en":"a sound of surprise","zh":"喔"},
      "on": {"ipa":"/ɑːn/","en":"touching the top of","zh":"在……上面"},
      "only": {"ipa":"/ˈoʊnli/","en":"just; no more than","zh":"只有"},
      "ooh": {"ipa":"/uː/","en":"a sound you make when you see something nice","zh":"喔～（讚嘆聲）"},
      "painted": {"ipa":"/ˈpeɪntɪd/","en":"put color on with a brush (past of paint)","zh":"畫、塗上顏色"},
      "pearl": {"ipa":"/pɜːrl/","en":"a smooth, shiny round gem from a shell","zh":"珍珠","k":1},
      "people": {"ipa":"/ˈpiːpl/","en":"men, women, and children","zh":"人們"},
      "plop": {"ipa":"/plɑːp/","en":"the sound of a small thing falling in","zh":"撲通（掉進去的聲音）"},
      "pretty": {"ipa":"/ˈprɪti/","en":"nice to look at","zh":"漂亮的","k":1},
      "puff": {"ipa":"/pʌf/","en":"the sound of breathing hard","zh":"呼、呼（喘氣聲）"},
      "put": {"ipa":"/pʊt/","en":"placed (past of put)","zh":"放"},
      "quiet": {"ipa":"/ˈkwaɪət/","en":"making no sound","zh":"安靜的"},
      "ran": {"ipa":"/ræn/","en":"past of run","zh":"跑了"},
      "red": {"ipa":"/red/","en":"the color of an apple","zh":"紅色的"},
      "rich": {"ipa":"/rɪtʃ/","en":"having a lot of money","zh":"有錢的","k":1},
      "round": {"ipa":"/raʊnd/","en":"like a ball","zh":"圓的"},
      "said": {"ipa":"/sed/","en":"past of say","zh":"說"},
      "saw": {"ipa":"/sɔː/","en":"used your eyes and found (past of see)","zh":"看見"},
      "see": {"ipa":"/siː/","en":"look with your eyes","zh":"看見"},
      "sell": {"ipa":"/sel/","en":"give something and get money for it","zh":"賣"},
      "seller": {"ipa":"/ˈselər/","en":"a person who sells things","zh":"賣東西的人","k":1},
      "shiny": {"ipa":"/ˈʃaɪni/","en":"bright, with light on it","zh":"閃亮的"},
      "shone": {"ipa":"/ʃoʊn/","en":"was bright (past of shine)","zh":"發亮了"},
      "small": {"ipa":"/smɔːl/","en":"not big","zh":"小的","k":1},
      "smelling": {"ipa":"/ˈsmelɪŋ/","en":"having a smell (sweet-smelling = with a nice smell)","zh":"有……氣味的"},
      "so": {"ipa":"/soʊ/","en":"very","zh":"好、非常"},
      "stopped": {"ipa":"/stɑːpt/","en":"did not keep walking (past of stop)","zh":"停下來了"},
      "sun": {"ipa":"/sʌn/","en":"the bright star that gives us light","zh":"太陽"},
      "sweet": {"ipa":"/swiːt/","en":"nice, like sugar or flowers","zh":"甜甜的、香香的"},
      "swish": {"ipa":"/swɪʃ/","en":"the soft sound of a brush","zh":"刷（筆刷的聲音）"},
      "take": {"ipa":"/teɪk/","en":"get with your hand (take back = get again)","zh":"拿；（take back）拿回去"},
      "tap": {"ipa":"/tæp/","en":"a light hitting sound","zh":"叩（輕敲聲）"},
      "the": {"ipa":"/ðə/","en":"this one or that one","zh":"這個、那個"},
      "then": {"ipa":"/ðen/","en":"after that","zh":"然後"},
      "this": {"ipa":"/ðɪs/","en":"the one here","zh":"這個"},
      "time": {"ipa":"/taɪm/","en":"one of the times you do something (this time)","zh":"次、回（this time：這一次）"},
      "too": {"ipa":"/tuː/","en":"more than is good","zh":"太"},
      "up": {"ipa":"/ʌp/","en":"close to (ran up = ran close)","zh":"（ran up）跑過來"},
      "wait": {"ipa":"/weɪt/","en":"stop for a quick moment","zh":"等一下"},
      "want": {"ipa":"/wɑːnt/","en":"wish to have","zh":"想要"},
      "was": {"ipa":"/wʌz/","en":"past of is","zh":"是（過去式）"},
      "went": {"ipa":"/went/","en":"past of go","zh":"去了"},
      "what": {"ipa":"/wʌt/","en":"asks about a thing; how very (What a pretty box!)","zh":"什麼；多麼（感嘆）"},
      "white": {"ipa":"/waɪt/","en":"the color of snow","zh":"白色的"},
      "will": {"ipa":"/wɪl/","en":"is going to","zh":"將會"},
      "with": {"ipa":"/wɪð/","en":"having; together","zh":"帶著、和……一起"},
      "wood": {"ipa":"/wʊd/","en":"what trees are made of","zh":"木頭"},
      "worked": {"ipa":"/wɜːrkt/","en":"did a job","zh":"工作"},
      "you": {"ipa":"/juː/","en":"the person I talk to","zh":"你"}
    },
    quiz: [["What did the seller want to sell?","賣珠人想賣什麼？",[["a box","一個盒子"],["a pearl","一顆珍珠"],["a cat","一隻貓"]],1],
      ["What did he paint on the box?","他在盒子上畫了什麼？",[["red flowers","紅色的花"],["a big fish","一條大魚"],["a green tree","一棵綠樹"]],0],
      ["What did the rich man love?","有錢人喜歡什麼？",[["the pearl","珍珠"],["the market","市集"],["the box","盒子"]],2],
      ["What did the rich man give back?","有錢人還回了什麼？",[["the gold","金子"],["the pearl","珍珠"],["the box","盒子"]],1],
      ["Why did nobody see the pearl?","為什麼沒有人看見珍珠？",[["It was night.","那時是晚上"],
      ["The cat took it.","貓咪拿走了"],
      ["The box was too pretty.","盒子太漂亮了"]],2]],
    plan: [["Day 1","大人唸、孩子聽。唸到第 9 頁先停下來猜一猜：有錢人喜歡的是珍珠，還是盒子？"],
      ["Day 2","按「Read the whole book」，孩子跟著唸重複句：More, more! / What a pretty box!，越唸越大聲。順便找一找每一頁的橘貓在做什麼。"],
      ["Day 3","孩子自己唸 Easy 版，不會的字點一下看字卡。拿家裡的東西玩 What a pretty ___!（What a pretty cup! / What a pretty hat!）"],
      ["Day 4","角色扮演：孩子當有錢人、大人當賣珠人，拿空盒子和一顆小球來演 Wait! You left a little ball in my box!，演完交換角色。"],
      ["Day 5","做小測驗，再聊一聊：盒子和珍珠，哪一個比較重要？挑禮物時，你會先看包裝還是裡面？最後切到 Challenge 版，由大人唸。"]]
  });
})();
