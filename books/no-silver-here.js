/* 書本資料：No Silver Here!（此地無銀三百兩，中國民間故事，公有領域；文字與插圖為原創改寫，包子師傅、鴨子和結尾「這裡有熱包子」為原創）
   插圖：古裝人物＋墨線淡彩。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'no-silver-here',
    title: 'No Silver Here!',
    titleZh: '此地無銀三百兩',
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
      const page = (bg, g) => { const id = 'nshr' + (++uid); return `<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><defs><clipPath id="${id}"><rect width="400" height="260"/></clipPath></defs><g clip-path="url(#${id})"><rect width="400" height="260" fill="${bg}"/>${ink(g.join(''))}${PAPER}</g></svg>`; };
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
      const GD = '#efc35a', SV = '#d5dee8', SV2 = '#aebccc', WD = '#c9996a', RS = '#dd8747', RS2 = '#c67336', OL = '#95a566', OL2 = '#7f9053';
      /* 銀元寶、陶罐、洞、土堆、鏟子、木牌、筆、燈籠、包子、蒸籠 */
      const silver = (x, y, s = 1, r = 0) => G(x, y, s, 1, r, L(`<path d="M-15 -10 Q-10 -5 -6 -7 Q0 -15 6 -7 Q10 -5 15 -10 Q15 3 7 4 H-7 Q-15 3 -15 -10z" fill="${SV}"/><path d="M-9 0 Q0 3 9 0" fill="none" stroke="#fff" stroke-width="1.6"/>`, 1.4));
      const PILE = [[-9, -51, -14], [10, -51, 12], [0, -60, 3]];
      const jar = (x, y, s = 1, o = {}) => G(x, y, s, 1, o.r, (o.open ? PILE.slice(0, o.n ?? 3).map((p) => silver(p[0], p[1], .82, p[2])).join('') : '') + L(`<path d="M-15 -46 Q-31 -36 -29 -18 Q-27 0 -16 0 H16 Q27 0 29 -18 Q31 -36 15 -46z" fill="#b9714e"/><path d="M-29 -22 Q0 -13 29 -22 L29 -14 Q0 -5 -28 -14z" fill="#e6b27c"/><rect x="-17" y="-51" width="34" height="7" rx="3" fill="#a35f3f"/>`) + `<path d="M-19 -34 q-3 7 -2 11" stroke="#dc9b78" stroke-width="3" fill="none" stroke-linecap="round"/>` + (o.open ? '' : L(`<path d="M-20 -46 Q-17 -62 0 -63 Q17 -62 20 -46 L13 -42 L7 -47 L0 -41 L-7 -47 L-13 -42z" fill="#cf4f43"/><path d="M-17 -49 Q0 -44 17 -49" fill="none" stroke="${GD}" stroke-width="3"/>`)));
      const hole = (x, y, s = 1) => G(x, y, s, 1, 0, L(`<ellipse cx="0" cy="0" rx="36" ry="10" fill="#a87a52"/>`, 1.5) + `<ellipse cx="0" cy="1.5" rx="28" ry="7" fill="#46343a"/>`);
      const dirt = (x, y, s = 1) => G(x, y, s, 1, 0, L(`<path d="M-26 0 Q-18 -14 -8 -13 Q2 -24 12 -12 Q22 -10 27 0z" fill="#b28355"/>`, 1.5) + `<path d="M-10 -5 h4 M4 -9 h4 M11 -3 h4" stroke="#7d5838" stroke-width="2" stroke-linecap="round" fill="none"/>`);
      const spade = (x, y, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})">${L(`<rect x="-2.6" y="-40" width="5.2" height="66" rx="2.4" fill="#a5714c"/><rect x="-9" y="-44" width="18" height="6" rx="3" fill="#a5714c"/><path d="M-10 22 H10 V36 Q8 46 0 50 Q-8 46 -10 36z" fill="#98a3b0"/>`, 1.5)}</g>`;
      /* 木牌：柱腳在 (x,y)，lines 是牌上的字；o.up 0~1 插進土裡的程度、o.n 已寫出的字數 */
      const board = (lines, c, w, h, n = 99) => { let k = n; return L(`<path d="M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 3} L${w / 2 + 2} ${h / 2} L${-w / 2 - 1} ${h / 2 + 2}z" fill="${c}"/><path d="M${-w / 2 + 6} ${-h / 2 + 7} h9 M${w / 2 - 16} ${h / 2 - 5} h10" fill="none" stroke-width="1" opacity=".5"/>`) + lines.map((t, i) => { const s = t.slice(0, Math.max(0, k)); k -= t.length; const fs = Math.min(17, ...lines.map((q) => (w - 14) / q.length / .66)); return `<text x="${f1(-t.length * fs * .325)}" y="${f1((i - (lines.length - 1) / 2) * 18 + 6)}" font-family="Verdana,'DejaVu Sans',sans-serif" font-weight="700" font-size="${f1(fs)}" fill="#3b2c2a" textLength="${f1(t.length * fs * .65 * (s.length / t.length) || 1)}" lengthAdjust="spacingAndGlyphs">${s}</text>`; }).join(''); };
      const sign = (x, y, s = 1, lines = [], o = {}) => { const w = o.w || 112, h = o.h || 24 + lines.length * 17; return G(x, y, s, 1, o.r, L(`<rect x="-5" y="${-48 - h}" width="10" height="${52 + h}" rx="3" fill="#9c6b47"/>`) + `<g transform="translate(0 ${-42 - h / 2})">${board(lines, o.c || '#ecd3a0', w, h, o.n)}</g>`); };
      const brush = (x, y, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})">${L(`<rect x="-16" y="-2.6" width="40" height="5.2" rx="2" fill="#a5714c"/><path d="M24 -5 Q34 -5 42 0 Q34 6 24 5z" fill="#3b3436"/>`, 1.4)}</g>`;
      const inkpot = (x, y) => L(`<path d="M${x - 11} ${y} Q${x - 15} ${y - 9} ${x - 10} ${y - 14} H${x + 10} Q${x + 15} ${y - 9} ${x + 11} ${y}z" fill="#8fb9d6"/><ellipse cx="${x}" cy="${y - 14}" rx="10" ry="3" fill="#3b3436"/>`, 1.4);
      const lamp = (x, y, t = 0) => `<circle cx="${f1(x)}" cy="${f1(y + 24)}" r="40" fill="#ffe08a" opacity=".22"/>` + G(x, y, 1, 1, Math.sin(t * 2.4) * 5, L(`<path d="M0 0 V10" fill="none"/><path d="M-11 11 H11 Q19 24 11 38 H-11 Q-19 24 -11 11z" fill="#ffd97a"/><path d="M-4 11 Q-8 24 -4 38 M4 11 Q8 24 4 38" fill="none" stroke-width="1" opacity=".55"/><rect x="-9" y="8" width="18" height="4" fill="#9c6b47"/><rect x="-9" y="37" width="18" height="4" fill="#9c6b47"/>`, 1.5));
      const bun = (x, y, s = 1) => G(x, y, s, 1, 0, L(`<path d="M-17 0 Q-22 -19 -3 -22 Q0 -27 3 -22 Q22 -19 17 0 Q0 4 -17 0z" fill="#fffaf0"/><path d="M0 -21 Q-3 -15 -8 -13 M0 -21 Q0 -15 0 -12 M0 -21 Q3 -15 8 -13" fill="none" stroke-width="1.1"/>`, 1.5));
      const steam = (x, y, t = 0, s = 1) => [-14, 0, 14].map((d, i) => { const k = (t * .5 + i * .37) % 1; return `<path transform="translate(${f1(x + d * s)} ${f1(y - k * 12)}) scale(${s})" d="M0 0 Q-7 -7 0 -14 Q7 -21 0 -28" stroke="#fff" stroke-width="4.4" stroke-linecap="round" fill="none" opacity="${f1(.85 - k * .5)}"/>`; }).join('');
      const steamer = (x, y, s = 1, o = {}) => G(x, y, s, 1, 0, (o.buns === 0 ? '' : bun(-19, -34, .92) + bun(19, -34, .92) + bun(0, -38, 1)) + L(`<rect x="-42" y="-18" width="84" height="18" rx="3" fill="#dcb274"/><rect x="-42" y="-36" width="84" height="18" rx="3" fill="#e7c489"/><path d="M-42 -9 H42 M-42 -27 H42" fill="none" stroke-width="1" opacity=".55"/><path d="M-22 -36 v36 M22 -36 v36" fill="none" stroke-width="1" opacity=".55"/>`));
      const patter = (x, y, d = 1) => `<path d="M${x} ${y} h${-18 * d} M${x - 4 * d} ${y + 14} h${-22 * d} M${x} ${y + 28} h${-16 * d}" stroke="${K}" stroke-width="1.8" stroke-linecap="round" opacity=".55" fill="none"/>`;
      /* 白鴨子：朝右，腳底在 (x,y)。o.quack 嘴巴開 0~1、o.flap 翅膀 0~1、o.eye:'wow'、o.look、o.up、o.shut、o.ph 走路 */
      const duck = (x, y, s = 1, dir = 1, o = {}) => { const W = '#fffdf6', O = '#f0973a', qk = o.quack || 0, fl = o.flap || 0, ph = o.ph, st = ph == null ? [0, 0] : [Math.sin(ph) * 5, -Math.sin(ph) * 5], lx = (o.look ?? .5) * 1.6, ly = -(o.up || 0) * 1.8;
        const foot = (fx, i) => `<path d="M${f1(fx + st[i])} -10 V-1 M${f1(fx + st[i] - 4)} 0 h12" stroke="${K}" stroke-width="6" fill="none"/><path d="M${f1(fx + st[i])} -10 V-1 M${f1(fx + st[i] - 4)} 0 h12" stroke="${O}" stroke-width="3.2" fill="none"/>`;
        const hd = L(`<path d="M3 -30 Q6 -44 3 -52 H21 Q24 -40 24 -28z" fill="${W}" stroke="none"/><path d="M3 -30 Q6 -44 3 -52 M21 -44 Q24 -38 24 -28" fill="none"/><path d="M26 -62 Q40 -66 45 -58 Q38 -53 26 -54z" fill="${O}"/>` + (qk > .05 ? `<path d="M26 -56 Q36 -54 42 ${f1(-52 + qk * 7)} Q34 ${f1(-46 + qk * 7)} 25 -51z" fill="${O}"/>` : '') + `<circle cx="13" cy="-60" r="15" fill="${W}"/><path d="M8 -74 Q4 -84 -2 -82 M12 -75 Q12 -85 7 -88" fill="none"/>`)
          + `<ellipse cx="13" cy="-54" rx="4" ry="2.4" fill="#ee8674" opacity=".55"/>` + (o.shut ? L(`<path d="M14 -62 q4 -5 8 0" fill="none" stroke-width="2.2"/>`) : o.eye === 'wow' ? L(`<circle cx="18" cy="-63" r="5.4" fill="#fff"/>`, 1.4) + `<circle cx="${f1(18 + lx)}" cy="${f1(-63 + ly)}" r="2.6" fill="${K}"/>` : `<circle cx="${f1(18 + lx * .5)}" cy="${f1(-62 + ly)}" r="2.7" fill="${K}"/>`)
          + L(`<path d="M3 -40 Q13 -34 23 -39 L24 -33 Q13 -28 3 -34z" fill="#5b8fc4"/><path d="M6 -34 l-6 10 l9 -2z" fill="#5b8fc4"/>`, 1.4);
        return G(x, y, s, dir, o.lean, L(foot(-6, 0) + foot(7, 1) + `<path d="M-30 -24 L-42 -36 Q-34 -38 -24 -33 Q-8 -36 6 -34 Q26 -30 23 -18 Q18 -6 -4 -6 Q-24 -6 -30 -24z" fill="${W}"/>`) + tilt(o.tilt, -36, hd) + L(`<path transform="rotate(${f1(fl * 62)} 4 -26)" d="M5 -28 Q-10 -31 -23 -21 Q-14 -10 1 -14 Q9 -20 5 -28z" fill="#f1ebdc"/>`)); };
      /* 大人：san 包子師傅（圓臉、白帽、橘袍、白圍裙）、wang 隔壁老王（瘦長臉、高髮髻、八字細鬍、草綠補丁袍） */
      const headOf = (k, o = {}) => { if (k === 'san') return L(`<circle cx="-36" cy="-104" r="6.5" fill="${SK}"/><circle cx="36" cy="-104" r="6.5" fill="${SK}"/><path d="M-34 -114 Q-34 -145 0 -145 Q34 -145 34 -114 Q42 -94 30 -82 Q18 -72 0 -72 Q-18 -72 -30 -82 Q-42 -94 -34 -114z" fill="${SK}"/>`) + cheek(24, -97, 7.5) + L(`<path d="M-34 -112 Q-37 -130 -30 -136 L-24 -124z M34 -112 Q37 -130 30 -136 L24 -124z" fill="${HR}"/><path d="M-13 -154 Q-17 -170 0 -172 Q17 -170 13 -154z" fill="#fffaf0"/><path d="M-13 -156 Q0 -162 13 -156" stroke="#f2b04c" stroke-width="4" fill="none"/><path d="M-34 -124 Q-36 -157 0 -158 Q36 -157 34 -124 Q0 -140 -34 -124z" fill="#fffaf0"/><path d="M-20 -143 q8 -8 16 -9 M8 -151 q8 2 13 8" fill="none" stroke-width="1.2"/><path d="M-32 -129 q-14 -2 -16 8 q9 3 16 -3z M-33 -125 q-9 6 -8 16 q8 -3 10 -12z" fill="#f2b04c"/><path d="M-34 -121 Q0 -137 34 -121 L33 -131 Q0 -147 -33 -131z" fill="#f2b04c"/><path d="M-4 -103 q4 -5 8 0 q1 6 -4 6 q-5 0 -4 -6z" fill="#efb793" stroke-width="1.4"/>` + face(o, 13, -110, -88, 4));
        return L(`<circle cx="-27" cy="-112" r="6" fill="${SK}"/><circle cx="27" cy="-112" r="6" fill="${SK}"/><path d="M-27 -122 Q-28 -154 0 -154 Q28 -154 27 -122 Q26 -84 10 -74 Q0 -69 -10 -74 Q-26 -84 -27 -122z" fill="${SK}"/>`) + cheek(18, -102, 5) + L(`<path d="M-28 -114 Q-33 -157 0 -158 Q33 -157 28 -114 L22 -134 Q10 -144 0 -136 Q-10 -144 -22 -134z" fill="#3a3540"/><path d="M-9 -156 Q-14 -178 0 -184 Q14 -178 9 -156z" fill="#3a3540"/><path d="M-10 -158 H10" stroke="${GD}" stroke-width="5" fill="none"/><path d="M-19 -168 L19 -175" stroke="#9c6b47" stroke-width="3.6" fill="none"/><path d="M1 -112 q7 9 -2 11" fill="none"/><path d="M-3 -96 Q-12 -97 -17 -84 M3 -96 Q12 -97 17 -84" stroke="#3a3540" stroke-width="2.4" fill="none"/><path d="M-3 -75 L0 -62 L3 -75z" fill="#3a3540" stroke-width="1"/>` + face(o, 10, -118, -89, 2.4)); };
      const adult = (k, x, y, s = 1, dir = 1, o = {}) => { const S = k === 'san', c = S ? RS : OL, c2 = S ? RS2 : OL2, w = S ? 32 : 22, sx = S ? 23 : 15;
        const body = S ? `<path d="M-${w - 2} -5 Q-${w + 5} -52 -18 -74 Q0 -79 18 -74 Q${w + 5} -52 ${w - 2} -5 Q0 1 -${w - 2} -5z" fill="${c}"/><path d="M-11 -76 L1 -60 L13 -75" fill="#fff8e8"/><path d="M-17 -54 H17 L23 -9 Q0 -4 -23 -9z" fill="#fffaf0"/><path d="M-17 -54 L-14 -72 M17 -54 L14 -72" fill="none" stroke="#fffaf0" stroke-width="4"/><path d="M-${w + 1} -38 Q0 -33 ${w + 1} -38" stroke="#f2b04c" stroke-width="4.6" fill="none"/><path d="M-9 -26 h18 v8 q-9 5 -18 0z" fill="#fff" stroke-width="1.2"/>`
          : `<path d="M-${w} -5 Q-${w - 3} -60 -14 -74 Q0 -79 14 -74 Q${w - 3} -60 ${w} -5 Q0 1 -${w} -5z" fill="${c}"/><path d="M-9 -76 L2 -54 L11 -75" fill="#f3e6cb"/><path d="M-${w - 3} -40 Q0 -34 ${w - 3} -40" stroke="#c98a3e" stroke-width="5.4" fill="none"/><path d="M4 -24 l12 -2 l1 12 l-12 2z" fill="#d9b86c" stroke-width="1.2"/><path d="M-14 -20 l9 1 l-1 9 l-9 -1z" fill="#b9c58e" stroke-width="1.2"/>`;
        return G(x, y, s, dir, o.lean, L(feet(o.ph, S ? 12 : 9) + arm(-sx, -62, o.b ?? -110, 26, c2, S ? 10 : 8, o.holdB) + body) + tilt(o.tilt, -74, headOf(k, o)) + (o.mid || '') + L(arm(sx, -62, o.a ?? -70, 26, c, S ? 10 : 8, o.hold))); };
      const san = (...a) => adult('san', ...a), wang = (...a) => adult('wang', ...a);
      /* 背景：院子（night／dawn／gold），分成天空和圍牆兩層，老王可以站在牆後面 */
      const GN = { night: ['#5b678f', '#4e5a80', '#a7b0c8', '#59617c', '#7c967f', '#6d8872'], dawn: ['#f8e3c4', '#d5dfd8', '#fbf4e4', '#8d97a5', '#c3d29a', '#b2c489'], gold: ['#faeccb', '#e3dcc0', '#fdf6e6', '#9aa1a8', '#d3d69c', '#c3c989'] };
      const sky = (m) => { const c = GN[m], n = m === 'night'; return `<rect x="-8" y="-8" width="416" height="300" fill="${c[0]}"/>` + (n ? `<circle cx="336" cy="88" r="30" fill="#fdf0b8" opacity=".25"/><circle cx="336" cy="88" r="20" fill="#fdf0b8"/><g fill="#fdf0b8"><circle cx="30" cy="72" r="1.8"/><circle cx="196" cy="80" r="1.8"/><circle cx="262" cy="104" r="1.6"/><circle cx="284" cy="38" r="1.8"/><circle cx="160" cy="30" r="1.6"/><circle cx="380" cy="126" r="1.7"/></g>` : sun(340, 84, m === 'gold' ? '#f3b765' : '#ee9a5f')) + `<path d="M-8 160 Q60 100 128 140 Q200 92 268 138 Q330 104 408 136 V220 H-8z" fill="${c[1]}"/>`; };
      const wall = (m) => { const c = GN[m]; let t = ''; for (let x = -10; x < 410; x += 14) t += `<path d="M${x} 152 v11 q7 6 14 0 v-11z" fill="${c[3]}"/>`; return L(`<rect x="-12" y="158" width="424" height="48" fill="${c[2]}"/><path d="M-12 144 H412 V155 H-12z" fill="${c[3]}"/>` + t, 1.4); };
      const ground = (m) => { const c = GN[m]; return `<path d="M-8 204 Q200 198 408 204 V292 H-8z" fill="${c[4]}"/><path d="M-8 256 Q120 244 240 256 Q330 264 408 252 V292 H-8z" fill="${c[5]}"/><path d="M36 226 l4 -8 l4 8 M150 218 l4 -8 l4 8 M246 226 l4 -8 l4 8 M372 222 l4 -8 l4 8 M196 270 l4 -8 l4 8 M340 274 l4 -8 l4 8" stroke="${K}" stroke-width="1.2" opacity=".45" fill="none"/>`; };
      const garden = (m) => sky(m) + wall(m) + ground(m);
      const FLW = [[-46, -106], [-26, -132], [0, -118], [22, -142], [44, -112], [-8, -148], [-60, -122], [58, -130], [12, -98], [-28, -94]];
      const plum = (x, y, s = 1, t = 0) => G(x, y, s, 1, 0, L(`<path d="M-13 0 Q-5 -30 -11 -62 Q-26 -82 -44 -92 L-39 -98 Q-18 -90 -4 -78 Q-2 -104 -10 -124 L-2 -127 Q8 -104 7 -78 Q22 -92 38 -96 L41 -90 Q20 -80 11 -58 Q7 -28 15 0z" fill="#8f6a58"/>`) + `<g transform="rotate(${f1(Math.sin(t * 1.3) * 1.2)} 0 -80)">` + L(`<path d="M-54 -86 Q-78 -92 -72 -112 Q-78 -134 -52 -138 Q-46 -162 -20 -156 Q-2 -172 18 -158 Q46 -164 52 -142 Q78 -138 70 -114 Q76 -92 50 -88 Q38 -80 26 -90 Q10 -82 -2 -92 Q-18 -80 -30 -88 Q-42 -80 -54 -86z" fill="#f3b9c4"/>`) + FLW.map((p, i) => `<g transform="translate(${p[0]} ${p[1]})">${[0, 1, 2, 3, 4].map((j) => `<circle cx="${f1(Math.cos(j * 1.257 - 1.57) * 4)}" cy="${f1(Math.sin(j * 1.257 - 1.57) * 4)}" r="3" fill="${i % 2 ? '#fff3f3' : '#e8879c'}"/>`).join('')}<circle cx="0" cy="0" r="1.8" fill="${GD}"/></g>`).join('') + '</g>');
      const petal = (x, y, r = 0) => `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})" d="M-4 0 Q0 -5 4 0 Q0 4 -4 0z" fill="#e8879c" stroke="${K}" stroke-width=".7"/>`;
      /* 廚房：方格窗、磚灶、掛著的蒜頭 */
      const kitchen = (m = 'night') => { const n = m === 'night', w = n ? '#8f8296' : '#f4dfc0', f = n ? '#6f6478' : '#d9b98c', wd = n ? '#5f4c56' : '#a87a55';
        return `<rect x="-8" y="-8" width="416" height="300" fill="${w}"/><path d="M-8 200 H408 V292 H-8z" fill="${f}"/><path d="M-8 226 H408 M-8 256 H408 M70 200 L56 226 M190 200 L186 226 M310 200 L318 226 M120 226 L108 256 M250 226 V256 M350 226 L364 256" stroke="${n ? '#5e5468' : '#c09f73'}" stroke-width="1.3" fill="none"/>`
          + L(`<rect x="-12" y="194" width="424" height="8" fill="${wd}"/><rect x="-12" y="-12" width="424" height="22" fill="${wd}"/><rect x="34" y="70" width="84" height="66" fill="${n ? '#3c4670' : '#cfe6e6'}"/>`) + (n ? `<circle cx="92" cy="92" r="11" fill="#fdf0b8"/><circle cx="52" cy="86" r="1.6" fill="#fdf0b8"/><circle cx="60" cy="118" r="1.6" fill="#fdf0b8"/>` : '')
          + L(`<path d="M55 70 V136 M76 70 V136 M97 70 V136 M34 92 H118 M34 114 H118" fill="none" stroke="${wd}" stroke-width="3"/>`); };
      const stove = (x, y) => L(`<rect x="${x - 58}" y="${y - 66}" width="116" height="66" rx="4" fill="#c4775c"/><path d="M${x - 58} ${y - 44} h116 M${x - 58} ${y - 22} h30 M${x + 28} ${y - 22} h30 M${x - 30} ${y - 66} v22 M${x + 10} ${y - 66} v22 M${x - 44} ${y - 44} v22 M${x + 44} ${y - 44} v22" fill="none" stroke-width="1" opacity=".5"/><path d="M${x - 24} ${y} V${y - 24} Q${x} ${y - 46} ${x + 24} ${y - 24} V${y}z" fill="#4a3638"/><path d="M${x - 13} ${y - 1} Q${x - 16} ${y - 14} ${x - 5} ${y - 22} Q${x - 3} ${y - 15} ${x + 2} ${y - 26} Q${x + 15} ${y - 13} ${x + 12} ${y - 1}z" fill="#f6a43c"/><rect x="${x - 64}" y="${y - 73}" width="128" height="9" rx="3" fill="#e2b48c"/>`);
      const table = (x, y, w) => L(`<path d="M${x - w / 2 + 12} ${y + 8} V${y + 54} h10 V${y + 8} M${x + w / 2 - 22} ${y + 8} V${y + 54} h10 V${y + 8}" fill="#8e6c50"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="12" rx="3" fill="#c0906a"/>`);
      const bed = (x, y) => L(`<rect x="${x - 60}" y="${y - 46}" width="9" height="46" rx="3" fill="#8e6c50"/><rect x="${x + 51}" y="${y - 34}" width="9" height="34" rx="3" fill="#8e6c50"/><rect x="${x - 54}" y="${y - 22}" width="108" height="10" fill="#c0906a"/><rect x="${x - 50}" y="${y - 34}" width="26" height="12" rx="5" fill="#fffaf0"/><path d="M${x - 22} ${y - 32} Q${x + 16} ${y - 40} ${x + 52} ${y - 28} V${y - 16} H${x - 26}z" fill="#8fc0b8"/>`, 1.5);
      /* 包子攤（最後一頁） */
      const stand = (x, y, w) => L(`<path d="M${x - w / 2 + 4} ${y + 6} V${y + 50} H${x + w / 2 - 4} V${y + 6}z" fill="#e2935a"/><path d="M${x - w / 2 + 4} ${y + 38} H${x + w / 2 - 4} v6 H${x - w / 2 + 4}z" fill="#fbf4e4"/><path d="M${x - w / 4} ${y + 12} V${y + 36} M${x} ${y + 12} V${y + 36} M${x + w / 4} ${y + 12} V${y + 36}" fill="none" stroke-width="1" opacity=".5"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="11" rx="3" fill="${WD}"/>`);
      const qk = (x, y, r = 0, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${s})"><text x="-27" y="0" font-family="Verdana,'DejaVu Sans',sans-serif" font-weight="700" font-size="17" fill="#e8772e" stroke="#fffdf5" stroke-width="4" stroke-linejoin="round" paint-order="stroke">Quack!</text></g>`;
      return { arm, ink, PAPER, INK: L, scn: (...g) => page('#f7f0df', g), G, shine, idea, q, drops, shadow, silver, jar, hole, dirt, spade, board, sign, brush, inkpot, lamp, bun, steam, steamer, patter, duck, headOf, san, wang, sky, wall, ground, garden, plum, petal, kitchen, stove, table, bed, stand, qk };
    })(),
    pics: {"silver":"🥈","hide":"🫣","hid":"🫣","dig":"⛏️","digs":"⛏️","sign":"🪧","hole":"🕳️","bun":"🥟","buns":"🥟","jar":"🏺","secret":"🤫","shh":"🤫","duck":"🦆","quack":"🦆","tree":"🌳","worried":"😟","sorry":"🙇","brush":"🖌️","bed":"🛏️","pot":"🍲","wall":"🧱","door":"🚪","night":"🌙","morning":"🌅","garden":"🏡","wood":"🪵","words":"🔤","wrote":"✍️","knock":"✊","hot":"♨️","eat":"😋","smile":"😊","smiled":"😊","plum":"🌸","looked":"👀","saw":"👀","find":"🔍","ran":"🏃","three":"3️⃣","hundred":"💯"},
    cover: A => A.scn(A.sky('night'), A.wang(318, 222, .98, -1, { face: 'think', look: .8, up: .3, a: 112, b: -120 }), A.wall('night'), A.ground('night'), A.plum(50, 218, .92), A.shadow(112, 250, 36), A.san(112, 250, .98, 1, { face: 'happy', a: 24, b: 130 }), A.sign(214, 250, 1.18, ['NO SILVER', 'HERE!']), A.dirt(214, 254, .8), A.shadow(312, 256, 26), A.duck(312, 256, 1.05, -1, { eye: 'wow', look: .6, up: 1 })),
    cast: {
      s: { en: 'San', zh: '阿三', color: 'light-dark(#a8541c,#f5b483)' },
      w: { en: 'Wang', zh: '老王', color: 'light-dark(#55691f,#bcd08a)' },
      d: { en: 'Duck', zh: '鴨子', color: 'light-dark(#2c6299,#93c1ee)' }
    },
    pages: [
      { art: A => A.scn(A.kitchen('night'), A.stove(326, 214), A.steamer(326, 142, 1), A.steam(326, 88), A.table(206, 204, 118), A.shine(222, 140, 1.7), A.jar(222, 204, .95, { open: 1 }), A.shadow(118, 250, 36), A.san(118, 250, 1, 1, { face: 'happy', look: .8, a: 100, b: -120 }), A.duck(254, 256, .8, -1, { up: 1, eye: 'wow' }), A.bubble(150, 30, 'Shh!')),
        e: [["n","Shh! San had a secret."], ["n","He had a big jar of silver!"]],
        c: [["n","Shh! San had a secret. He made hot buns, and he sold them every day."], ["n","Now he had a big jar with three hundred pieces of silver!"]],
        z: "噓！阿三有一個祕密。他每天做熱騰騰的包子去賣，現在存了一大罐銀子，整整三百兩！", ze: "噓！阿三有一個祕密。他有一大罐銀子！" },
      { art: A => A.scn(A.kitchen('night'), A.idea(214, 54, .82, 176, 108, A.G(214, 72, .62, 1, 0, A.bed(0, 0))), A.idea(336, 74, .82, 232, 128, A.steamer(336, 98, .74)), A.shadow(150, 250, 36), A.san(150, 250, 1, 1, { face: 'worry', look: .8, up: 1, a: -34, b: -146, mid: A.jar(8, -16, .8, {}) }), A.q(74, 172, 1), A.shadow(300, 252, 26), A.duck(300, 252, 1.05, -1, { tilt: -10, up: 1 })),
        e: [["s","Where can I hide it?"], ["s","Under the bed? No! In the pot? No, no!"]],
        c: [["s","Where can I hide it?"], ["n","said San."], ["s","Under the bed? No! In the bun pot? No, no! Somebody will find it!"]],
        z: "「我要藏在哪裡呢？」阿三說。「床底下？不行！包子鍋裡？不行、不行！會被人找到的！」", ze: "「我要藏在哪裡呢？」「床底下？不行！鍋子裡？不行、不行！」" },
      { art: A => A.scn(A.garden('night'), A.plum(312, 222, 1), A.dirt(256, 246, 1), A.hole(202, 252, 1), A.jar(202, 248, .62, {}), A.shadow(118, 250, 36), A.san(118, 250, 1, 1, { face: 'happy', lean: 4, a: 8, b: -60, hold: (x, y) => A.spade(x + 2, y, 14) }), A.duck(350, 256, 1, -1, { quack: 1, flap: .5 }), A.qk(316, 172, -6), A.bubble(140, 26, 'Nobody will know!')),
        e: [["n","Dig, dig, dig! He hid it under a tree."], ["s","Nobody will know!"], ["d","Quack!"]],
        c: [["n","That night, San went to his garden. Dig, dig, dig! He hid the jar under the plum tree."], ["s","Nobody will know!"], ["n","said San."], ["d","Quack!"], ["n","said the duck."]],
        z: "那天晚上，阿三來到院子。挖呀、挖呀、挖！他把罐子藏在梅樹下。「不會有人知道的！」阿三說。「呱！」鴨子說。", ze: "挖呀、挖呀、挖！他把銀子藏在樹下。「不會有人知道的！」「呱！」" },
      { art: A => A.scn(A.garden('night'), A.plum(204, 222, 1), A.dirt(204, 236, .9), A.shadow(88, 252, 36), A.san(88, 252, 1, 1, { face: 'worry', ph: 1.2, lean: 4, a: 118, b: -130 }), A.drops(90, 82, 5, .9), A.shadow(300, 254, 26), A.duck(300, 254, 1, 1, { ph: 1.4 }), A.patter(36, 178, 1), A.q(148, 92, .9)),
        e: [["n","But San was worried. Round and round the tree he went."], ["s","What if somebody digs here?"]],
        c: [["n","But San was worried. Round and round and round the tree he went. The duck went round, too."], ["s","What if somebody digs here? What if somebody finds my silver?"]],
        z: "可是阿三好擔心。他繞著樹走了一圈又一圈，鴨子也跟著走。「要是有人來這裡挖，怎麼辦？要是有人找到我的銀子，怎麼辦？」", ze: "可是阿三好擔心。他繞著樹走了一圈又一圈。「要是有人來這裡挖，怎麼辦？」" },
      { art: A => A.scn(A.kitchen('night'), A.shadow(104, 250, 36), A.san(104, 250, 1, 1, { face: 'happy', look: .8, a: 4, b: 130, hold: (x, y) => A.brush(x, y, -14) }), A.table(258, 204, 190), A.inkpot(338, 204), A.G(250, 170, 1.15, 1, -3, A.board(['NO SILVER', 'HERE!'], '#ecd3a0', 112, 58, 5)), A.shadow(356, 256, 22), A.duck(362, 258, .85, -1, { up: 1, eye: 'wow' }), A.bubble(112, 30, 'I will make a sign!')),
        e: [["s","I know! I will make a sign!"], ["n","He wrote big, big words."]],
        c: [["s","I know! I will make a sign!"], ["n","He got some wood. He got a brush. Swish, swish! He wrote big, big words."]],
        z: "「有了！我來做一個牌子！」他找來木板，拿起毛筆。刷、刷！他寫了好大、好大的字。", ze: "「有了！我來做一個牌子！」他寫了好大、好大的字。" },
      { art: A => A.scn(A.garden('night'), A.plum(330, 222, 1), A.shadow(92, 250, 36), A.san(92, 250, 1, 1, { face: 'happy', a: 34, b: 130 }), A.sign(214, 250, 1.35, ['NO SILVER', 'HERE!']), A.dirt(214, 254, 1), A.shadow(330, 256, 26), A.duck(334, 258, 1, -1, { eye: 'wow', quack: 1, up: .6 }), A.qk(338, 180, 6)),
        e: [["n","The sign said, \"NO SILVER HERE!\""], ["s","Now nobody will know!"], ["d","Quack!"]],
        c: [["n","He put the sign right under the tree. It said, \"NO SILVER HERE!\""], ["s","Now nobody will know!"], ["n","said San. He went to bed with a smile."], ["d","Quack?"], ["n","said the duck."]],
        z: "他把牌子插在樹下，上面寫著：「這裡沒有銀子！」「這下子不會有人知道了！」阿三說完，笑咪咪的去睡覺。「呱？」鴨子說。", ze: "牌子上寫著：「這裡沒有銀子！」「這下子不會有人知道了！」「呱！」" },
      { art: A => A.scn(A.sky('night'), A.wang(258, 226, .97, -1, { face: 'wow', look: .8, up: -.6, a: 96, b: -120 }), A.wall('night'), A.ground('night'), A.plum(48, 220, .95), A.sign(146, 250, 1.25, ['NO SILVER', 'HERE!']), A.dirt(146, 254, .9), A.shadow(338, 254, 26), A.duck(338, 254, 1, -1, { up: 1, look: .8 }), A.bubble(250, 8, 'No silver?')),
        e: [["n","Wang lived next door. He saw the sign."], ["w","No silver here? Hmm!"]],
        c: [["n","Wang lived next door. He looked over the wall, and he saw the sign."], ["w","No silver here? Hmm! Then why is there a sign?"]],
        z: "老王住在隔壁。他從牆頭看過來，看到了牌子。「這裡沒有銀子？嗯……那為什麼要放牌子呢？」", ze: "老王住在隔壁。他看到了牌子。「這裡沒有銀子？嗯！」" },
      { art: A => A.scn(A.garden('night'), A.plum(52, 220, .95), A.sign(132, 238, 1, ['NO SILVER', 'HERE!'], { r: -7 }), A.dirt(292, 252, 1), A.hole(196, 256, 1.05), A.shadow(262, 250, 26), A.wang(262, 250, 1, -1, { face: 'happy', a: 6, b: -64, holdB: (x, y) => A.spade(x, y, 10), mid: A.jar(20, -32, .72, { open: 1 }) }), A.shadow(354, 256, 24), A.duck(354, 258, .95, -1, { quack: 1, flap: 1, eye: 'wow' }), A.qk(350, 178, 6), A.bubble(178, 20, 'Nobody will know!')),
        e: [["n","Dig, dig, dig! Wang took the silver!"], ["w","Nobody will know!"], ["d","Quack, quack!"]],
        c: [["n","Over the wall he came. Dig, dig, dig! Wang took the jar of silver!"], ["w","Nobody will know!"], ["n","said Wang."], ["d","Quack, quack!"], ["n","said the duck."]],
        z: "他翻過牆來。挖呀、挖呀、挖！老王把整罐銀子拿走了！「不會有人知道的！」老王說。「呱、呱！」鴨子說。", ze: "挖呀、挖呀、挖！老王把銀子拿走了！「不會有人知道的！」「呱、呱！」" },
      { art: A => A.scn(A.garden('night'), A.plum(52, 220, .95), A.hole(158, 258, 1), A.sign(232, 246, 1.25, ['WANG DID NOT', 'TAKE IT!'], { w: 122, c: '#c9d6dc' }), A.dirt(232, 250, .8), A.shadow(358, 250, 26), A.wang(352, 250, 1, -1, { face: 'worry', a: 32, b: 60, look: .5 }), A.drops(356, 72, 5, .9), A.shadow(86, 262, 24), A.duck(86, 262, 1, 1, { eye: 'wow', look: .8, up: .8 })),
        e: [["n","Now Wang was worried! He made a sign, too."], ["n","It said, \"WANG DID NOT TAKE IT!\""]],
        c: [["n","But now Wang was worried, too."], ["w","What if San asks me? I know! I will make a sign, too!"], ["n","His sign said, \"WANG DID NOT TAKE IT!\""], ["w","Now nobody will know!"]],
        z: "可是，現在換老王擔心了。「要是阿三來問我，怎麼辦？有了！我也來做一個牌子！」他的牌子寫著：「老王沒有拿！」「這下子不會有人知道了！」", ze: "現在換老王擔心了！他也做了一個牌子，上面寫著：「老王沒有拿！」" },
      { art: A => A.scn(A.garden('dawn'), A.plum(48, 220, .95), A.sign(310, 246, 1.25, ['WANG DID NOT', 'TAKE IT!'], { w: 122, c: '#c9d6dc' }), A.dirt(236, 250, .9), A.hole(196, 256, 1.05), A.shadow(116, 250, 36), A.san(116, 250, 1, 1, { face: 'wow', look: .8, up: -.6, a: 58, b: 126 }), A.shadow(356, 262, 24), A.duck(350, 262, .95, -1, { quack: 1, flap: .8 }), A.bubble(170, 24, 'My silver is gone!')),
        e: [["n","In the morning, San saw a big hole."], ["s","Oh no! My silver is gone!"], ["n","Then he saw the sign."]],
        c: [["n","In the morning, San ran to the tree. He saw a big, big hole."], ["s","Oh no! My silver is gone!"], ["d","Quack!"], ["n","The duck looked at the new sign. San looked at it, too. Hmm!"]],
        z: "早上，阿三跑到樹下，看到一個好大、好大的洞。「糟糕！我的銀子不見了！」「呱！」鴨子看著新的牌子，阿三也看著牌子。嗯……！", ze: "早上，阿三看到一個大洞。「糟糕！我的銀子不見了！」然後，他看到了牌子。" },
      { art: A => A.scn(A.garden('dawn'), A.sign(202, 236, 1.15, ['WANG DID NOT', 'TAKE IT!'], { w: 122, c: '#c9d6dc' }), A.dirt(202, 240, .8), A.shadow(82, 250, 36), A.san(82, 250, 1, 1, { face: 'happy', look: .8, a: 26, b: -130 }), A.shadow(328, 250, 26), A.wang(322, 250, 1, -1, { face: 'wow', look: .5, a: 128, b: 60 }), A.q(372, 108, .9), A.shadow(204, 264, 24), A.duck(196, 266, .9, 1, { shut: 1 }), A.bubble(114, 26, 'Your sign told me!')),
        e: [["s","Wang! You took my silver!"], ["w","What? How did you know?"], ["s","Your sign told me!"]],
        c: [["n","Knock, knock!"], ["s","Wang! You took my silver!"], ["w","What? How did you know?"], ["n","San smiled."], ["s","Your sign told me! And my sign told you!"]],
        z: "叩、叩！「老王！你拿了我的銀子！」「什麼？你怎麼知道？」阿三笑了。「是你的牌子告訴我的！我的牌子，也告訴你了！」", ze: "「老王！你拿了我的銀子！」「什麼？你怎麼知道？」「你的牌子告訴我的！」" },
      { art: A => A.scn(A.garden('gold'), A.sign(212, 214, 1.15, ['HOT BUNS', 'HERE!']), A.stand(262, 206, 122), A.steamer(280, 206, .78), A.steam(280, 160, 0, .8), A.jar(224, 206, .5, {}), A.shadow(98, 250, 36), A.san(98, 250, 1, 1, { face: 'happy', a: 28, b: -120, hold: (x, y) => A.bun(x + 5, y + 2, .85) }), A.shadow(352, 250, 26), A.wang(354, 250, .97, -1, { face: 'happy', a: 60, b: -120, hold: (x, y) => A.bun(x + 3, y + 1, .8) }), A.shadow(184, 262, 24), A.duck(182, 264, .92, -1, { shut: 1, quack: .7, flap: .4 })),
        e: [["w","I am sorry,"], ["n","said Wang. He gave it back."], ["n","San made a new sign. It said, \"HOT BUNS HERE!\" The end."]],
        c: [["w","I am sorry,"], ["n","said Wang, and he gave the silver back."], ["s","Come and eat with me!"], ["n","said San. He made one more sign. It said, \"HOT BUNS HERE!\""], ["n","And this time, the sign was true. The end."]],
        z: "「對不起。」老王說，他把銀子還給阿三。「來，跟我一起吃包子吧！」阿三又做了一個牌子，上面寫著：「這裡有熱包子！」這一次，牌子說的是真話。故事說完了。", ze: "「對不起。」老王說。他把銀子還回來了。阿三做了一個新牌子，上面寫著：「這裡有熱包子！」故事說完了。" }
    ],
    dict: {
      "a": {"ipa":"/ə/","en":"one","zh":"一個"},
      "am": {"ipa":"/æm/","en":"is (with I)","zh":"是"},
      "and": {"ipa":"/ænd/","en":"also; plus","zh":"和"},
      "asks": {"ipa":"/æsks/","en":"says a question","zh":"問"},
      "at": {"ipa":"/æt/","en":"in a place or time","zh":"在"},
      "back": {"ipa":"/bæk/","en":"to the person it came from","zh":"歸還、回來"},
      "bed": {"ipa":"/bed/","en":"a soft place to sleep","zh":"床"},
      "big": {"ipa":"/bɪɡ/","en":"not small","zh":"大的"},
      "brush": {"ipa":"/brʌʃ/","en":"a tool with hair, for painting or writing","zh":"毛筆、刷子"},
      "bun": {"ipa":"/bʌn/","en":"a soft, round bread; it can have food inside","zh":"包子"},
      "buns": {"ipa":"/bʌnz/","en":"soft, round breads; they can have food inside","zh":"包子（複數）","k":1},
      "but": {"ipa":"/bʌt/","en":"a word that shows a change","zh":"但是"},
      "came": {"ipa":"/keɪm/","en":"past of come","zh":"來了"},
      "can": {"ipa":"/kæn/","en":"is able to","zh":"可以、能夠"},
      "come": {"ipa":"/kʌm/","en":"move to here","zh":"來"},
      "day": {"ipa":"/deɪ/","en":"24 hours; not night","zh":"一天"},
      "did": {"ipa":"/dɪd/","en":"a helper word (did not take = didn't take)","zh":"助動詞（過去式）"},
      "dig": {"ipa":"/dɪɡ/","en":"make a hole in the ground","zh":"挖","k":1},
      "digs": {"ipa":"/dɪɡz/","en":"makes a hole in the ground","zh":"挖"},
      "door": {"ipa":"/dɔːr/","en":"what you open to go into a house","zh":"門"},
      "duck": {"ipa":"/dʌk/","en":"a bird that swims and says quack","zh":"鴨子","k":1},
      "eat": {"ipa":"/iːt/","en":"put food in your mouth","zh":"吃"},
      "end": {"ipa":"/end/","en":"the last part","zh":"結束"},
      "every": {"ipa":"/ˈev.ri/","en":"each single one","zh":"每一個"},
      "find": {"ipa":"/faɪnd/","en":"look for something and see it","zh":"找到"},
      "finds": {"ipa":"/faɪndz/","en":"sees something after looking for it","zh":"找到"},
      "garden": {"ipa":"/ˈɡɑːrdn/","en":"a place with plants and flowers","zh":"院子、花園"},
      "gave": {"ipa":"/ɡeɪv/","en":"put in somebody's hand (past of give)","zh":"給了"},
      "gone": {"ipa":"/ɡɔːn/","en":"not here now","zh":"不見了"},
      "got": {"ipa":"/ɡɑːt/","en":"went and found (past of get)","zh":"拿來、找來"},
      "had": {"ipa":"/hæd/","en":"owned (past of have)","zh":"有（過去式）"},
      "he": {"ipa":"/hiː/","en":"that boy or man","zh":"他"},
      "here": {"ipa":"/hɪr/","en":"in this place","zh":"這裡"},
      "hid": {"ipa":"/hɪd/","en":"put where nobody can see (past of hide)","zh":"藏起來了"},
      "hide": {"ipa":"/haɪd/","en":"put a thing where nobody can see it","zh":"藏","k":1},
      "his": {"ipa":"/hɪz/","en":"of him","zh":"他的"},
      "hmm": {"ipa":"/hm/","en":"a sound you make when you think","zh":"嗯（思考聲）"},
      "hole": {"ipa":"/hoʊl/","en":"an open, empty place in the ground","zh":"洞","k":1},
      "hot": {"ipa":"/hɑːt/","en":"very warm","zh":"熱的"},
      "how": {"ipa":"/haʊ/","en":"in what way","zh":"怎麼"},
      "hundred": {"ipa":"/ˈhʌndrəd/","en":"the number 100","zh":"一百"},
      "i": {"ipa":"/aɪ/","en":"me","zh":"我"},
      "if": {"ipa":"/ɪf/","en":"a word for things that may happen (What if...?)","zh":"如果（What if...?：要是……怎麼辦？）"},
      "in": {"ipa":"/ɪn/","en":"inside","zh":"在……裡面"},
      "is": {"ipa":"/ɪz/","en":"a form of be","zh":"是"},
      "it": {"ipa":"/ɪt/","en":"that thing","zh":"它"},
      "jar": {"ipa":"/dʒɑːr/","en":"a pot with a lid, for keeping things","zh":"罐子","k":1},
      "knock": {"ipa":"/nɑːk/","en":"the sound of a hand on a door","zh":"叩（敲門聲）"},
      "know": {"ipa":"/noʊ/","en":"have it in your mind","zh":"知道"},
      "lived": {"ipa":"/lɪvd/","en":"had a home","zh":"住"},
      "looked": {"ipa":"/lʊkt/","en":"used your eyes (past of look)","zh":"看"},
      "made": {"ipa":"/meɪd/","en":"past of make","zh":"使、叫"},
      "make": {"ipa":"/meɪk/","en":"put things together to get something new","zh":"製作"},
      "me": {"ipa":"/miː/","en":"the person who is talking","zh":"我"},
      "more": {"ipa":"/mɔːr/","en":"another; extra","zh":"再、更多"},
      "morning": {"ipa":"/ˈmɔːr.nɪŋ/","en":"the early part of the day","zh":"早晨"},
      "my": {"ipa":"/maɪ/","en":"of me","zh":"我的"},
      "new": {"ipa":"/nuː/","en":"not old","zh":"新的"},
      "next": {"ipa":"/nekst/","en":"beside (next door = in the house beside you)","zh":"旁邊的（next door：隔壁）"},
      "night": {"ipa":"/naɪt/","en":"the dark time when we sleep","zh":"晚上"},
      "no": {"ipa":"/noʊ/","en":"not any; the opposite of yes","zh":"沒有；不"},
      "nobody": {"ipa":"/ˈnoʊbɑːdi/","en":"no person","zh":"沒有人"},
      "not": {"ipa":"/nɑːt/","en":"a word that means no","zh":"不、沒有"},
      "now": {"ipa":"/naʊ/","en":"at this moment","zh":"現在"},
      "of": {"ipa":"/ʌv/","en":"a word that joins two things","zh":"……的"},
      "oh": {"ipa":"/oʊ/","en":"a sound of surprise","zh":"喔"},
      "one": {"ipa":"/wʌn/","en":"the number 1","zh":"一"},
      "over": {"ipa":"/ˈoʊvər/","en":"above and across","zh":"越過"},
      "pieces": {"ipa":"/ˈpiːsɪz/","en":"single parts or things","zh":"塊、個"},
      "plum": {"ipa":"/plʌm/","en":"a small, sweet fruit; its tree has pink flowers","zh":"梅子、李子"},
      "pot": {"ipa":"/pɑːt/","en":"a deep round pan for cooking","zh":"鍋子"},
      "put": {"ipa":"/pʊt/","en":"placed (past of put)","zh":"放"},
      "quack": {"ipa":"/kwæk/","en":"the sound a duck makes","zh":"呱（鴨子叫聲）"},
      "ran": {"ipa":"/ræn/","en":"past of run","zh":"跑了"},
      "right": {"ipa":"/raɪt/","en":"just; exactly (right under = just under)","zh":"就在、正好"},
      "round": {"ipa":"/raʊnd/","en":"in a circle (round and round)","zh":"繞著、一圈一圈"},
      "said": {"ipa":"/sed/","en":"past of say","zh":"說"},
      "san": {"ipa":"/sæn/","en":"the bun maker's name","zh":"阿三（人名）"},
      "saw": {"ipa":"/sɔː/","en":"used your eyes and found (past of see)","zh":"看見"},
      "secret": {"ipa":"/ˈsiːkrət/","en":"something you do not tell others","zh":"祕密","k":1},
      "shh": {"ipa":"/ʃ/","en":"a sound that means: be quiet","zh":"噓（安靜）"},
      "sign": {"ipa":"/saɪn/","en":"a board with words that tell you something","zh":"牌子、告示","k":1},
      "silver": {"ipa":"/ˈsɪlvər/","en":"a shiny white metal; money made of it","zh":"銀子","k":1},
      "smile": {"ipa":"/smaɪl/","en":"a warm happy curve on your face","zh":"微笑"},
      "smiled": {"ipa":"/smaɪld/","en":"made a happy face","zh":"微笑了"},
      "sold": {"ipa":"/soʊld/","en":"gave for money (past of sell)","zh":"賣了"},
      "some": {"ipa":"/sʌm/","en":"a little; a few","zh":"一些"},
      "somebody": {"ipa":"/ˈsʌmbədi/","en":"a person, but we do not know who","zh":"某個人、有人"},
      "sorry": {"ipa":"/ˈsɔːri/","en":"sad because you did something wrong","zh":"對不起、抱歉的","k":1},
      "swish": {"ipa":"/swɪʃ/","en":"the soft sound of a brush","zh":"刷（毛筆的聲音）"},
      "take": {"ipa":"/teɪk/","en":"get and carry away","zh":"拿走"},
      "that": {"ipa":"/ðæt/","en":"so; the one there","zh":"那個；以致於"},
      "the": {"ipa":"/ðə/","en":"this one or that one","zh":"這個、那個"},
      "them": {"ipa":"/ðem/","en":"those people or things","zh":"它們、他們"},
      "then": {"ipa":"/ðen/","en":"after that","zh":"然後"},
      "there": {"ipa":"/ðer/","en":"used to say something is in a place","zh":"有（there is）"},
      "this": {"ipa":"/ðɪs/","en":"the one here","zh":"這個"},
      "three": {"ipa":"/θriː/","en":"the number 3","zh":"三"},
      "time": {"ipa":"/taɪm/","en":"minutes, hours, and days","zh":"時間"},
      "to": {"ipa":"/tuː/","en":"toward","zh":"到、向"},
      "told": {"ipa":"/toʊld/","en":"said to somebody (past of tell)","zh":"告訴了"},
      "too": {"ipa":"/tuː/","en":"also; more than you want","zh":"也；太"},
      "took": {"ipa":"/tʊk/","en":"got and carried away (past of take)","zh":"拿走了"},
      "tree": {"ipa":"/triː/","en":"a tall plant with a trunk","zh":"樹","k":1},
      "true": {"ipa":"/truː/","en":"real; not a lie","zh":"真的"},
      "under": {"ipa":"/ˈʌndər/","en":"below","zh":"在…下面"},
      "wall": {"ipa":"/wɔːl/","en":"a tall side made of brick or stone","zh":"牆"},
      "wang": {"ipa":"/wɑːŋ/","en":"the neighbor's name","zh":"老王（人名）"},
      "was": {"ipa":"/wʌz/","en":"past of is","zh":"是（過去式）"},
      "went": {"ipa":"/went/","en":"past of go","zh":"去了"},
      "what": {"ipa":"/wʌt/","en":"asks about a thing","zh":"什麼"},
      "where": {"ipa":"/wer/","en":"asks about a place","zh":"哪裡"},
      "why": {"ipa":"/waɪ/","en":"for what reason","zh":"為什麼"},
      "will": {"ipa":"/wɪl/","en":"is going to","zh":"將會"},
      "with": {"ipa":"/wɪð/","en":"together","zh":"和……一起"},
      "wood": {"ipa":"/wʊd/","en":"what trees are made of","zh":"木頭、木板"},
      "words": {"ipa":"/wɜːrdz/","en":"you read, write, and say them","zh":"字"},
      "worried": {"ipa":"/ˈwɜːrid/","en":"afraid that something bad will happen","zh":"擔心的","k":1},
      "wrote": {"ipa":"/roʊt/","en":"made words with a pen or brush (past of write)","zh":"寫了"},
      "you": {"ipa":"/juː/","en":"the person I talk to","zh":"你"},
      "your": {"ipa":"/jʊr/","en":"of you","zh":"你的"}
    },
    quiz: [["What was in San's jar?","阿三的罐子裡有什麼？",[["buns","包子"],["silver","銀子"],["flowers","花"]],1],
      ["Where did San hide the jar?","阿三把罐子藏在哪裡？",[["under a tree","樹下"],["under the bed","床底下"],["in the pot","鍋子裡"]],0],
      ["Who lived next door?","誰住在隔壁？",[["the duck","鴨子"],
      ["San","阿三"],
      ["Wang","老王"]],2],
      ["What did Wang's sign say?","老王的牌子寫什麼？",[["Hot buns here!","這裡有熱包子！"],
      ["Wang did not take it!","老王沒有拿！"],
      ["Good morning!","早安！"]],1],
      ["How did San know?","阿三怎麼知道是老王拿的？",[["The tree told him.","樹告訴他的"],
      ["He saw a big boat.","他看到一艘大船"],
      ["Wang's sign told him.","老王的牌子告訴他的"]],2]],
    plan: [["Day 1","大人唸、孩子聽。唸到第 6 頁先停下來猜一猜：看到「這裡沒有銀子」的牌子，你會怎麼想？"],
      ["Day 2","按「Read the whole book」，孩子跟著唸重複句：Dig, dig, dig! / Nobody will know!，鴨子的 Quack! 全部交給孩子唸。"],
      ["Day 3","孩子自己唸 Easy 版，不會的字點一下看字卡。玩藏寶遊戲：把玩具藏起來，用 Is it under the bed? / No! 來問答。"],
      ["Day 4","角色扮演：孩子當阿三、大人當老王，演 You took my silver! / How did you know? / Your sign told me!，演完交換角色。"],
      ["Day 5","做小測驗，再聊一聊：為什麼牌子反而讓祕密被發現？做錯事的時候，怎麼說比較好？最後一起做一個自己的英文牌子（___ HERE!），再切到 Challenge 版由大人唸。"]]
  });
})();
