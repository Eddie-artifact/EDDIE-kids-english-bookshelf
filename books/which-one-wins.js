/* 書本資料：Which One Wins?（自相矛盾，《韓非子》寓言，公有領域；文字與插圖為原創改寫，南瓜串、撞盾的山羊、小豆和「午餐贏」的結局為原創）
   插圖：古裝人物＋墨線淡彩。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'which-one-wins',
    title: 'Which One Wins?',
    titleZh: '自相矛盾',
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
      const page = (bg, g) => { const id = 'wowp' + (++uid); return `<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><defs><clipPath id="${id}"><rect width="400" height="260"/></clipPath></defs><g clip-path="url(#${id})"><rect width="400" height="260" fill="${bg}"/>${ink(g.join(''))}${PAPER}</g></svg>`; };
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
        const swirl = (X, d) => { let p = ''; for (let i = 0; i <= 22; i++) { const r = 1 + i * .32, u = i * .62 * d + (o.spin || 0) * d; p += (i ? 'L' : 'M') + (X + Math.cos(u) * r).toFixed(1) + ' ' + (y + Math.sin(u) * r).toFixed(1); } return `<polyline points="${p.replace(/^M|L/g, (m, i) => i ? ' ' : '')}" fill="none" stroke-width="1.9"/>`; };
        const eyes = fc === 'dizzy' ? swirl(-e, 1) + swirl(e, -1) : o.shut ? `<path d="M${-e - 5} ${y} h10 M${e - 5} ${y} h10" fill="none" stroke-width="2.4"/>` : { happy: arc(-7), wow: big(7), worry: big(6.4), strain: `<path d="M${-e - 5} ${y - 4} l9 4 l-9 4 M${e + 5} ${y - 4} l-9 4 l9 4" fill="none" stroke-width="2.4"/>`, sad: arc(5) }[fc] || dot;
        const by = y - (brow > 3 ? 12 : 11), t = { worry: [-3, 3], dizzy: [-3, 3], sad: [-3, 3], strain: [4, -3], wow: [2, 6] }[fc] || [0, 0];
        const brows = `<path d="M${-e - 7} ${by - t[0]} L${-e + 6} ${by - t[1]} M${e + 7} ${by - t[0]} L${e - 6} ${by - t[1]}" fill="none" stroke-width="${brow}"/>`;
        const op = (k) => `<path d="M-6 ${m - 2} h12 q0 ${f1(4 + k * 8)} -6 ${f1(4 + k * 8)} q-6 0 -6 -${f1(4 + k * 8)}z" fill="#a24a3f"/>`;
        const mouth = o.talk > .05 ? op(o.talk) : { happy: op(.55), wow: `<ellipse cx="0" cy="${m + 2}" rx="5" ry="6" fill="#a24a3f"/>`, worry: `<path d="M-6 ${m + 2} q6 -6 12 0" fill="none"/>`, sad: `<path d="M-6 ${m + 2} q6 -6 12 0" fill="none"/>`, strain: `<path d="M-7 ${m - 1} h14 v6 h-14z M0 ${m - 1} v6" fill="#fff" stroke-width="1.3"/>`, dizzy: `<path d="M-8 ${m + 1} q3 -5 6 0 q3 5 6 0 q3 -5 5 -1" fill="none" stroke-width="2"/>`, think: `<path d="M-3 ${m + 1} h8" fill="none" stroke-width="2"/>` }[fc] || `<path d="M-6 ${m} q6 5 12 0" fill="none" stroke-width="2"/>`;
        return eyes + brows + mouth; };
      const cheek = (e, y, r = 5) => `<ellipse cx="${-e}" cy="${y}" rx="${r}" ry="${r * .62}" fill="#ee8674" opacity=".45"/><ellipse cx="${e}" cy="${y}" rx="${r}" ry="${r * .62}" fill="#ee8674" opacity=".45"/>`;
      const tilt = (a, y, g) => a ? `<g transform="rotate(${f1(a)} 0 ${y})">${g}</g>` : g;
      const drops = (x, y, n, s = 1, k = 0) => Array.from({ length: n }, (_, i) => { const a = -2.6 + i / (n - 1) * 2.1, r = (15 + (i * 7 % 9) + k * 12) * s; return `<path transform="translate(${f1(x + Math.cos(a) * r * 1.2)} ${f1(y + Math.sin(a) * r)}) scale(${s})" d="M0 -6 Q5 1 0 5 Q-5 1 0 -6z" fill="#8fc6d2" stroke="${K}" stroke-width="1.2"/>`; }).join('');
      const shadow = (x, y, w) => `<path d="M${x - w} ${y} Q${x} ${y - w * .16} ${x + w} ${y} Q${x} ${y + w * .16} ${x - w} ${y}z" fill="#5b4a2a" opacity=".17"/>`;
      const WD = '#b98a5c', WD2 = '#94683f', RED = '#d9584a', NV = '#46608f', GD = '#eebb4d', PK = '#ee9440';
      const bong = (x, y, t, r = 0, s = 1, c = '#d9603a') => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${s})"><text text-anchor="middle" x="0" y="0" font-family="Verdana,'DejaVu Sans',sans-serif" font-weight="700" font-size="26" fill="${c}" stroke="#fffdf5" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${t}</text></g>`;
      /* 南瓜：底在 (x,y)；face 表情小彩蛋不用，保持簡單 */
      const pumpkin = (x, y, s = 1, r = 0, c = PK) => G(x, y, s, 1, r, L(`<path d="M-3 -29 Q-4 -38 4 -42 L9 -38 Q4 -35 5 -29z" fill="#7f9a55"/><path d="M-14 -30 Q-30 -30 -29 -14 Q-28 1 -13 0 Q0 3 13 0 Q28 1 29 -14 Q30 -30 14 -30 Q0 -34 -14 -30z" fill="${c}"/><path d="M-9 -30 Q-18 -15 -9 -1 M9 -30 Q18 -15 9 -1 M0 -31 V0" fill="none" stroke-width="1.3" opacity=".65"/>`) + `<path d="M-23 -20 Q-22 -26 -16 -27" fill="none" stroke="#fff3d6" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`);
      /* 矛：握把在 (x,y)，r=0 尖端朝上；o.up 握把以上長度、o.dn 以下、o.n 串了幾顆南瓜、o.k 南瓜位置（0~1 由尖端滑下） */
      const spear = (x, y, r = 0, s = 1, o = {}) => { const u = o.up || 92, d = o.dn ?? 44, sh = L(`<rect x="-3" y="${-u}" width="6" height="${u + d}" rx="2.500" fill="${WD}"/>`);
        const tip = L(`<path d="M-4 ${-u + 4} Q-15 ${-u + 14} -11 ${-u + 26} Q-5 ${-u + 20} 0 ${-u + 25} Q5 ${-u + 20} 11 ${-u + 26} Q15 ${-u + 14} 4 ${-u + 4}z" fill="#e2574c"/><rect x="-6" y="${-u - 4}" width="12" height="9" rx="3" fill="${GD}"/><path d="M-5 ${-u - 4} Q-13 ${-u - 16} 0 ${-u - 35} Q13 ${-u - 16} 5 ${-u - 4}z" fill="#dce6ec"/><path d="M0 ${-u - 7} V${-u - 26}" fill="none" stroke-width="1.200"/>`);
        const pk = Array.from({ length: o.n || 0 }, (_, i) => `<g transform="translate(0 ${f1(-u + 38 + i * 31)}) rotate(${-r}) translate(0 14)">${pumpkin(0, 0, .82, 0, ['#ee9440', '#f2a84c', '#e5803a'][i % 3])}</g>`).join('');
        return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})">${sh}${pk}${tip}</g>`; };
      const hex = (cx, cy, r) => { let p = ''; for (let i = 0; i < 6; i++) p += (i ? 'L' : 'M') + f1(cx + Math.cos(i * 1.0472) * r) + ' ' + f1(cy + Math.sin(i * 1.0472) * r); return p + 'z'; };
      /* 盾：烏龜殼花紋，圓心在 (x,y)；w 是左右壓扁程度（側面看） */
      const shield = (x, y, s = 1, w = 1, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${f1(w * 100) / 100 * s} ${s})">` + L(`<circle cx="0" cy="0" r="46" fill="${GD}"/><circle cx="0" cy="0" r="38" fill="#5fa58c"/>`) + `<g stroke="#3d7a66" stroke-width="2.400" stroke-linejoin="round"><path d="${hex(0, 0, 16)}" fill="#8cc9a4"/><path d="M16 0 H37 M8 14 L18 33 M-8 14 L-18 33 M-16 0 H-37 M-8 -14 L-18 -33 M8 -14 L18 -33" fill="none"/></g>` + [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${f1(Math.cos(i * 1.0472 + .52) * 42)}" cy="${f1(Math.sin(i * 1.0472 + .52) * 42)}" r="2.200" fill="#fff3d0"/>`).join('') + `<path d="M-28 -14 Q-24 -26 -12 -31" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>`;
      /* 糖葫蘆：竹籤底在 (x,y) */
      const candy = (x, y, r = 0, s = 1, n = 3) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})">${L(`<rect x="-1.500" y="-46" width="3" height="54" fill="#e4c08c"/>` + Array.from({ length: n }, (_, i) => `<circle cx="0" cy="${-40 + i * 13}" r="7.200" fill="#d8413c"/>`).join(''), 1.4)}${Array.from({ length: n }, (_, i) => `<circle cx="-2.600" cy="${-42.6 + i * 13}" r="1.900" fill="#fff" opacity=".85"/>`).join('')}</g>`;
      const kite = (x, y, s = 1, r = 0, c = '#e8705f', t = 0) => G(x, y, s, 1, r, L(`<path d="M0 -26 L20 0 L0 28 L-20 0z" fill="${c}"/><path d="M0 -26 V28 M-20 0 H20" fill="none" stroke-width="1.200"/><path d="M0 28 Q${f1(8 + Math.sin(t * 3) * 6)} 40 0 50 Q${f1(-8 - Math.sin(t * 3) * 6)} 60 2 70" fill="none"/><path d="M0 42 l-7 -4 v8z M0 42 l7 -4 v8z M0 60 l-7 -4 v8z M0 60 l7 -4 v8z" fill="#fbe08a" stroke-width="1.100"/>`, 1.5) + `<circle cx="-7" cy="-2" r="2" fill="${K}"/><circle cx="7" cy="-2" r="2" fill="${K}"/><path d="M-5 5 q5 5 10 0" fill="none" stroke="${K}" stroke-width="1.600"/>`);
      const bowl = (x, y, st = -1, s = 1) => G(x, y, s, 1, 0, L(`<path d="M-14 -8 H14 Q12 6 0 6 Q-12 6 -14 -8z" fill="#7fb3c8"/><ellipse cx="0" cy="-8" rx="14" ry="4" fill="#f5a94e"/>`, 1.5) + (st < 0 ? '' : steam(0, -14, st, .6)));
      const steam = (x, y, t = 0, s = 1) => [-1, 0, 1].map((i) => { const a = Math.sin(t * 2.4 + i * 2) * 5; return `<path d="M${f1(x + i * 11 * s)} ${f1(y)} q${f1((a - 6) * s)} ${f1(-9 * s)} 0 ${f1(-18 * s)} q${f1((6 - a) * s)} ${f1(-9 * s)} 0 ${f1(-16 * s)}" fill="none" stroke="#fff" stroke-width="${3 * s}" stroke-linecap="round" opacity=".8"/>`; }).join('');
      /* 盾翻過來當湯鍋：柴火在下面 */
      const pot = (x, y, s = 1, t = 0) => { const a = Math.sin(t * 9) * 3, b = Math.sin(t * 11 + 2) * 3; return G(x, y, s, 1, 0, L(`<path d="M-30 2 L26 -6 L28 0 L-28 8z M30 2 L-26 -6 L-28 0 L28 8z" fill="${WD2}"/>`) + `<path d="M-22 -2 Q${f1(-25 + a)} -18 ${f1(-12 + b)} -32 Q-5 -20 ${f1(3 - a)} ${f1(-36 + b)} Q8 -20 ${f1(14 + a)} -30 Q26 -16 22 -2z" fill="#f59a3c"/><path d="M-11 -2 Q-10 -14 ${f1(-2 + b)} -20 Q12 -12 11 -2z" fill="#ffe07a"/>` + L(`<path d="M-58 6 L-46 -46 M58 6 L46 -46" fill="none" stroke-width="7.500"/><path d="M-58 6 L-46 -46 M58 6 L46 -46" fill="none" stroke="${WD}" stroke-width="4"/><path d="M-50 -58 Q-42 -24 0 -22 Q42 -24 50 -58z" fill="#5fa58c"/>`) + `<path d="M-15 -56 L-20 -42 L-8 -30 H8 L20 -42 L15 -56 M-20 -42 H-43 M20 -42 H43" fill="none" stroke="#3d7a66" stroke-width="2.200"/>` + L(`<ellipse cx="0" cy="-58" rx="52" ry="11" fill="${GD}"/><ellipse cx="0" cy="-58" rx="44" ry="7.500" fill="#f5a94e"/><path d="M-22 -60 l7 -4 l6 4 l-6 4z M6 -57 l7 -4 l6 4 l-6 4z M22 -61 l5 -3 l5 3 l-5 3z" fill="#ec7f35" stroke-width="1.100"/>`) + steam(0, -70, t, 1.1)); };
      /* 山羊：朝右，蹄在 y。o.ph 跑步、o.sit 坐下、o.face 'happy'|'dizzy'|'mad'、o.low 低頭角度、o.eat 嘴裡的東西 */
      const goat = (x, y, s = 1, dir = 1, o = {}) => { const W = '#fbf6ea', W2 = '#e6dcc8', ph = o.ph, sw = (d) => ph == null ? 0 : Math.sin(ph + d) * 26, up = ph == null ? 0 : Math.abs(Math.sin(ph)) * 4, fc = o.face;
        const leg = (lx, ly, a, c) => `<g transform="translate(${lx} ${ly}) rotate(${f1(a)})"><path d="M-5 -4 L-4 18 H5 L6 -4z" fill="${c}"/><path d="M-5 16 h11 l1 7 h-13z" fill="#6b5a55"/></g>`;
        const ey = fc === 'dizzy' ? L(`<path d="M9 -19 l7 7 M16 -19 l-7 7" fill="none" stroke-width="2.200"/>`) : fc === 'happy' || o.shut ? L(`<path d="M8 -14 q4.500 -6 9 0" fill="none" stroke-width="2.200"/>`) : L(`<ellipse cx="12" cy="-15" rx="4.600" ry="5.200" fill="#fff"/>`, 1.3) + `<circle cx="13.400" cy="-15" r="2.200" fill="${K}"/>` + (fc === 'mad' ? L(`<path d="M5 -24 L17 -20" fill="none" stroke-width="2.800"/>`) : '');
        const hd = (hx, hy, r) => `<g transform="translate(${hx} ${hy}) rotate(${f1(r)})">` + L(`<path d="M2 -26 Q-2 -46 -20 -46 Q-14 -40 -10 -24z" fill="#c8a878"/><path d="M9 -27 Q9 -48 -7 -54 Q-3 -42 0 -26z" fill="#d9bc8c"/><path d="M-9 -20 Q-26 -25 -29 -14 Q-20 -8 -7 -12z" fill="${W2}"/><path d="M14 4 Q18 20 9 26 Q4 16 4 4z" fill="${W2}"/><path d="M-10 -10 Q-10 -30 7 -29 Q19 -27 23 -12 Q36 -9 34 1 Q30 9 14 8 Q-8 8 -10 -10z" fill="${W}"/>${o.open ? `<path d="M19 1 Q26 4 32 0 Q30 10 23 9 Q19 8 19 1z" fill="#a24a3f"/>` : `<path d="M20 2 q5 4 10 0" fill="none"/>`}`) + `<circle cx="29.500" cy="-6" r="1.500" fill="${K}"/><ellipse cx="14" cy="-5" rx="5" ry="3" fill="#ee8674" opacity=".5"/>` + ey + (o.eat || '') + '</g>';
        const tail = `<g transform="rotate(${f1(o.tail || 0)} -34 -44)">` + L(`<path d="M-32 -44 Q-46 -58 -50 -46 Q-46 -36 -32 -38z" fill="${W2}"/>`) + '</g>';
        if (o.sit) return G(x, y, s, dir, 0, L(`<path d="M-26 -4 Q-34 -40 -8 -52 Q14 -54 18 -26 Q20 0 0 1 Q-20 2 -26 -4z" fill="${W}"/>`) + L(leg(10, -8, -82, W2) + leg(2, -6, -74, W) + leg(10, -34, -36, W)) + L(`<path d="M-14 -52 Q-2 -42 14 -46" fill="none" stroke="#e2574c" stroke-width="5"/>`) + hd(2, -56, o.low || 0));
        return G(x, y - up * s, s, dir, 0, tail + L(leg(-20, -23, sw(2.5), W2) + leg(17, -23, sw(1), W2)) + L(leg(-28, -23, sw(0), W) + `<path d="M-38 -34 Q-38 -56 -10 -54 Q10 -52 24 -56 Q32 -40 26 -26 Q10 -17 -14 -19 Q-36 -18 -38 -34z" fill="${W}"/><path d="M-22 -40 q4 4 8 0 M-6 -32 q4 4 8 0 M-24 -28 q4 4 8 0" fill="none" stroke-width="1.200" opacity=".5"/>` + leg(24, -23, sw(3.6), W)) + `<g transform="rotate(${f1((o.low || 0) * .5)} 20 -48)">` + L(`<path d="M10 -52 Q14 -66 24 -72 L38 -60 Q34 -46 27 -38z" fill="${W}"/><path d="M12 -54 Q24 -44 33 -48" fill="none" stroke="#e2574c" stroke-width="5"/>`) + hd(30, -66, (o.low || 0) * .5) + '</g>'); };
      /* 人物：kai 阿凱（紅藍對半長袍、紅藍頭巾打大蝴蝶結、山羊鬍）、bean 小豆（光頭留一撮毛、黃衣、豆子肚兜）、
         pum 南瓜阿嬸（扁草帽、橄欖綠袍）、sch 高瘦書生（方帽、八字細鬍）、kit 風箏姊姊（兩個髮圈、珊瑚衣） */
      const PC = { kai: [RED, RED, 28, 19, 9], bean: ['#f6cf5a', '#e2b941', 27, 18, 9], pum: ['#a5ad62', '#8d954e', 33, 21, 9], sch: ['#a7bdd0', '#8fa7bd', 25, 17, 8], kit: ['#f0a08e', '#dc8674', 26, 18, 8] };
      const skull = `<path d="M-31 -112 Q-33 -146 0 -146 Q33 -146 31 -112 Q37 -92 24 -80 Q12 -73 0 -73 Q-12 -73 -24 -80 Q-37 -92 -31 -112z" fill="${SK}"/>`, earsL = `<circle cx="-32" cy="-106" r="6" fill="${SK}"/><circle cx="32" cy="-106" r="6" fill="${SK}"/>`, nose = `<path d="M-3 -103 q3 -5 6 0 q1 5 -3 5 q-4 0 -3 -5z" fill="#efb793" stroke-width="1.3"/>`;
      const headOf = (k, o = {}) => { const bl = o.blush ? cheek(21, -96, 9) + cheek(21, -96, 9) : '';
        if (k === 'kai') { const e = o.ear || 0; return L(`<g transform="rotate(${f1(-e)} -6 -150)"><path d="M-3 -150 Q-14 -178 -36 -174 Q-46 -164 -38 -150 Q-24 -142 -3 -146z" fill="${RED}"/><path d="M-8 -150 q-10 -10 -20 -12" fill="none" stroke-width="1.200"/></g><g transform="rotate(${f1(e)} 6 -150)"><path d="M3 -150 Q14 -178 36 -174 Q46 -164 38 -150 Q24 -142 3 -146z" fill="${NV}"/><path d="M8 -150 q10 -10 20 -12" fill="none" stroke-width="1.200"/></g>` + earsL + skull) + cheek(21, -95, 6) + bl + `<g fill="#cf8a62"><circle cx="-20" cy="-99" r="1.100"/><circle cx="-24" cy="-96" r="1.100"/><circle cx="20" cy="-99" r="1.100"/><circle cx="24" cy="-96" r="1.100"/></g>` + L(`<path d="M-31 -116 Q-34 -124 -30 -128 L-25 -126 Q-28 -116 -27 -108z M31 -116 Q34 -124 30 -128 L25 -126 Q28 -116 27 -108z" fill="#4a332c"/><path d="M-6 -78 Q0 -81 6 -78 Q7 -66 ${f1(1 + (o.gt || 0))} -58 Q-7 -66 -6 -78z" fill="#4a332c"/>` + nose + face(o, 12, -109, -88, 4.4) + `<path d="M-34 -122 Q-34 -152 0 -153 L0 -133 Q-18 -132 -34 -122z" fill="${RED}"/><path d="M34 -122 Q34 -152 0 -153 L0 -133 Q18 -132 34 -122z" fill="${NV}"/><circle cx="0" cy="-149" r="7" fill="${GD}"/>`); }
        if (k === 'bean') return L(`<path d="M-4 -146 Q-14 -160 -3 -172 Q0 -164 4 -174 Q15 -162 4 -146z" fill="#3d3030"/>` + earsL + skull) + cheek(21, -95, 7.5) + bl + L(`<path d="M-15 -145 Q0 -150 15 -145 Q14 -130 0 -127 Q-14 -130 -15 -145z" fill="#3d3030"/><path d="M-6 -149 Q0 -153 6 -149" fill="none" stroke="#5aa86a" stroke-width="5"/>` + nose + face(o, 12.5, -107, -87, 2.8));
        if (k === 'pum') return L(earsL + skull) + cheek(21, -95, 7) + L(`<path d="M-33 -104 Q-36 -136 0 -138 Q36 -136 33 -104 Q26 -124 8 -128 Q-18 -126 -33 -104z" fill="#8d8078"/>` + nose + face(o, 12, -107, -87, 3.4) + `<path d="M-24 -138 Q-22 -160 0 -160 Q22 -160 24 -138z" fill="#e8c983"/><path d="M-50 -130 Q0 -152 50 -130 Q52 -137 34 -141 Q0 -150 -34 -141 Q-52 -137 -50 -130z" fill="#f2dba0"/><path d="M-24 -142 Q0 -149 24 -142" fill="none" stroke="${PK}" stroke-width="4.500"/><path d="M20 -146 Q30 -160 40 -150 Q36 -140 24 -142z" fill="#7fa45a" stroke-width="1.300"/>`);
        if (k === 'sch') return L(earsL + skull) + cheek(21, -96, 5) + L(`<path d="M-32 -110 L-30 -130 H30 L32 -110 L26 -122 H-26z" fill="#3a3540"/><path d="M-2 -93 Q-12 -94 -17 -78 M2 -93 Q12 -94 17 -78" fill="none" stroke-width="2.200"/>` + nose + face(o, 12, -109, -86, 3) + `<path d="M-31 -126 L-35 -164 Q0 -171 35 -164 L31 -126 Q0 -133 -31 -126z" fill="#5a5f7a"/><path d="M-32 -136 Q0 -143 32 -136" fill="none" stroke="#d9dde8" stroke-width="3.500"/>`);
        return L(`<circle cx="-34" cy="-132" r="14" fill="#5b3b33"/><circle cx="34" cy="-132" r="14" fill="#5b3b33"/><circle cx="-35" cy="-133" r="5" fill="#f7f0df" stroke-width="1.400"/><circle cx="35" cy="-133" r="5" fill="#f7f0df" stroke-width="1.400"/>` + earsL + skull) + cheek(21, -95, 6.5) + L(`<path d="M-32 -108 Q-38 -150 0 -150 Q38 -150 32 -108 Q30 -122 24 -124 Q0 -130 -24 -124 Q-30 -122 -32 -108z" fill="#5b3b33"/><path d="M-26 -140 Q-18 -148 -12 -140 M12 -140 Q18 -148 26 -140" fill="none" stroke="#ffd45e" stroke-width="4"/>` + nose + face(o, 12, -107, -87, 2.8)); };
      const person = (k, x, y, s = 1, dir = 1, o = {}) => { const [c, c2, w, sx, aw] = PC[k], front = k === 'kai' ? NV : c;
        const deco = k === 'kai' ? `<path d="M0 -76 Q8 -77 16 -74 Q${w - 1} -58 ${w} -5 Q14 -2 0 -2z" fill="${NV}"/><path d="M-11 -76 L0 -58 L11 -76" fill="#fff8e8"/><path d="M-${w - 1} -36 Q0 -30 ${w - 1} -36" stroke="${GD}" stroke-width="5.500" fill="none"/><path d="M-4 -33 L-7 -16 M3 -33 L6 -18" fill="none" stroke="${GD}" stroke-width="3.500"/>`
          : k === 'bean' ? `<path d="M-16 -72 Q0 -62 16 -72 L20 -22 Q0 -10 -20 -22z" fill="#fff4dc"/><path d="M-6 -48 Q-10 -36 -2 -31 Q8 -28 10 -37 Q9 -44 2 -43 Q-1 -51 -6 -48z" fill="#6fb36a" stroke-width="1.400"/>`
            : k === 'pum' ? `<path d="M-10 -76 L1 -58 L12 -75" fill="#fff8e8"/><path d="M-22 -46 Q0 -40 22 -46 L25 -10 Q0 -4 -25 -10z" fill="#f7e3b8"/>${''}<path d="M-${w - 3} -47 Q0 -41 ${w - 3} -47" stroke="${PK}" stroke-width="5" fill="none"/>`
              : k === 'sch' ? `<path d="M-10 -76 L2 -52 L12 -75" fill="#fff"/><path d="M-3 -54 L-5 -3 M7 -58 L6 -3" fill="none" stroke-width="1.300" opacity=".7"/><path d="M-${w - 1} -38 Q0 -33 ${w - 1} -38" stroke="#5a5f7a" stroke-width="4.500" fill="none"/>`
                : `<path d="M-10 -76 L1 -57 L12 -75" fill="#fff8e8"/><path d="M-${w - 1} -40 Q0 -34 ${w - 1} -40" stroke="#ffd45e" stroke-width="5" fill="none"/><path d="M-${w} -12 Q0 -7 ${w} -12" stroke="#fff3df" stroke-width="3.500" fill="none"/>`;
        const ab = arm(-sx, -62, o.b ?? -110, o.lb || 26, c2, aw, o.holdB);
        return G(x, y, s, dir, o.lean, L((o.legs ?? feet(o.ph, 11)) + (o.over ? '' : ab) + `<path d="M-${w} -5 Q-${w - 1} -58 -16 -74 Q0 -79 16 -74 Q${w - 1} -58 ${w} -5 Q0 1 -${w} -5z" fill="${c}"/>` + deco) + (o.mid || '') + tilt(o.tilt, -74, headOf(k, o)) + L((o.over ? ab : '') + arm(sx, -62, o.a ?? -70, o.la || 26, front, aw, o.hold))); };
      const P = (k) => (...a) => person(k, ...a), kai = P('kai'), bean = P('bean'), pum = P('pum'), sch = P('sch'), kit = P('kit');
      const fan = (x, y, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})">${L(`<path d="M0 2 L-20 -20 Q0 -36 20 -20z" fill="#fffaf0"/><path d="M0 2 L-10 -26 M0 2 L0 -28 M0 2 L10 -26" fill="none" stroke-width="1.100" opacity=".7"/>`, 1.5)}</g>`;
      const crate = (x, y, w = 74, h = 26) => L(`<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="2" fill="#d3a873"/><path d="M${x - w / 2} ${y - h / 2} H${x + w / 2} M${x - w / 2 + 12} ${y - h} V${y} M${x + w / 2 - 12} ${y - h} V${y}" fill="none" stroke-width="1.300"/>`);
      /* 攤子：油紙傘＋桌子。kind：pumpkin / kite / candy */
      const stall = (x, y, s, c, c2, kind) => G(x, y, s, 1, 0, L(`<rect x="-3" y="-96" width="6" height="96" fill="${WD2}"/>`) + (kind === 'kite' ? kite(-26, -46, .62, -8, '#7db3cf') + kite(26, -46, .62, 8, '#e8705f') : '')
        + L(`<rect x="-46" y="-30" width="92" height="30" fill="${kind === 'kite' ? '#d9c08f' : '#c99a6c'}"/><path d="M-46 -20 H46" fill="none" stroke-width="1.200" opacity=".6"/>`)
        + (kind === 'pumpkin' ? pumpkin(-28, -29, .7) + pumpkin(4, -29, .78, 0, '#e5803a') + pumpkin(33, -29, .62, 0, '#f2b45c') : kind === 'candy' ? L(`<rect x="-12" y="-62" width="24" height="32" rx="6" fill="#ecd49a"/>`) + [-34, -12, 12, 34].map((r, i) => candy(-9 + i * 6, -56, r, .62)).join('') : '')
        + L(`<path d="M-62 -88 Q-42 -122 0 -126 Q42 -122 62 -88 Q50 -94 41 -88 Q31 -95 20 -88 Q10 -95 0 -88 Q-10 -95 -20 -88 Q-31 -95 -41 -88 Q-50 -94 -62 -88z" fill="${c}"/><path d="M0 -126 Q-16 -110 -20 -88 Q-31 -95 -41 -88 Q-32 -114 0 -126z M0 -126 Q16 -110 20 -88 Q31 -95 41 -88 Q32 -114 0 -126z" fill="${c2}" stroke-width="1.200"/><circle cx="0" cy="-128" r="4" fill="${WD2}"/>`));
      const hut = (x, y, s, c) => G(x, y, s, 1, 0, L(`<rect x="-24" y="-28" width="48" height="28" fill="#f8ecd2"/><path d="M-36 -24 Q-26 -30 -20 -46 H20 Q26 -30 36 -24 Q0 -32 -36 -24z" fill="${c}"/><rect x="-7" y="-19" width="14" height="19" fill="${WD}"/>`, 1.5));
      /* 銀杏樹：秋天的市集地標 */
      const gingko = (x, y, s = 1) => G(x, y, s, 1, 0, L(`<path d="M-11 0 Q-5 -40 -14 -76 L-3 -66 L6 -84 L8 -60 L20 -74 Q8 -38 13 0z" fill="#a98160"/><path d="M-52 -72 Q-74 -94 -50 -112 Q-54 -140 -24 -142 Q-2 -164 22 -142 Q54 -142 52 -112 Q74 -92 50 -74 Q30 -60 14 -72 Q-2 -58 -18 -70 Q-36 -60 -52 -72z" fill="#f3c74f"/><path d="M-34 -104 q8 -9 17 0 M-2 -124 q8 -9 17 0 M12 -94 q8 -9 17 0 M-16 -86 q7 -8 14 0" fill="none" stroke-width="1.300" opacity=".5"/>`));
      const leaf = (x, y, r, c = '#f3c74f') => G(x, y, 1, 1, r, L(`<path d="M0 7 L0 1 Q-10 0 -9 -7 Q-3 -9 0 -5 Q3 -9 9 -7 Q10 0 0 1z" fill="${c}"/>`, 1.1));
      const TM2 = { day: ['#dff0ee', '#f1d8a4', '#e4b777', '#f4e3bf', '#e8cf9f', '#f7c566'], gold: ['#fde6bd', '#f2c58e', '#dd9f6d', '#f6dcae', '#e6c48e', '#f29a62'] };
      const town = (m = 'day', o = {}) => { const c = TM2[m];
        return `<rect x="-20" y="-20" width="440" height="320" fill="${c[0]}"/><circle cx="${o.sx ?? 354}" cy="${m === 'gold' ? 96 : 74}" r="18" fill="${c[5]}"/><g fill="#fff" opacity=".85"><ellipse cx="84" cy="88" rx="26" ry="7"/><ellipse cx="96" cy="82" rx="13" ry="8"/><ellipse cx="262" cy="80" rx="24" ry="6"/></g><path d="M-20 142 Q50 98 112 134 Q170 94 232 132 Q296 100 350 130 Q390 112 420 128 V220 H-20z" fill="${c[1]}"/><path d="M-20 168 Q70 138 170 160 Q290 136 420 160 V220 H-20z" fill="${c[2]}"/>`
          + hut(66, 184, .8, '#8f7f86') + hut(140, 180, .72, '#7f93a0') + hut(214, 183, .8, '#a07f6d') + hut(284, 180, .72, '#8f7f86') + hut(352, 184, .8, '#7f93a0')
          + `<path d="M-20 184 Q200 176 420 184 V300 H-20z" fill="${c[3]}"/><path d="M-20 256 Q120 246 240 256 Q330 264 420 252 V300 H-20z" fill="${c[4]}"/><path d="M20 222 h22 M150 206 h16 M236 226 h24 M340 212 h18 M70 246 h16 M190 270 h22 M352 268 h20 M110 276 h18" stroke="#b08d5c" stroke-width="2" opacity=".45" fill="none"/>`
          + (o.bare ? '' : gingko(o.tx ?? 18, 212, .92) + stall(o.p1 ?? 120, 214, .74, '#e8895f', '#f7e0b4', 'pumpkin') + stall(o.p2 ?? 216, 212, .74, '#7fb0a4', '#e6f0d8', 'kite') + stall(o.p3 ?? 312, 214, .74, '#d9707a', '#fbe3d4', 'candy')) + leaf(52, 236, 40) + leaf(150, 250, -20) + leaf(300, 240, 80); };
      /* 頭昏時的漩渦背景 */
      const whirl = (t = 0) => { let g = `<rect x="-60" y="-60" width="520" height="420" fill="#fbe8bd"/>`; for (let i = 0; i < 10; i++) { const a = i * .6283 + t * .5, b = a + .3142; g += `<path d="M200 150 L${f1(200 + Math.cos(a) * 420)} ${f1(150 + Math.sin(a) * 420)} L${f1(200 + Math.cos(b) * 420)} ${f1(150 + Math.sin(b) * 420)}z" fill="#f6d391"/>`; } return g; };
      const bump = (x, y, s = 1) => { let p = ''; for (let i = 0; i < 20; i++) { const a = i * .31416, r = i % 2 ? 22 : 40; p += (i ? 'L' : 'M') + f1(Math.cos(a) * r) + ' ' + f1(Math.sin(a) * r); } return G(x, y, s, 1, 0, L(`<path d="${p}z" fill="#ffe07a"/>`)); };
      const stars = (x, y, t = 0, r = 26) => [0, 1, 2].map((i) => { const a = t * 3.2 + i * 2.1; return `<path transform="translate(${f1(x + Math.cos(a) * r)} ${f1(y + Math.sin(a) * r * .3)})" d="M0 -8 L2.300 -2.500 L8 -2 L3.600 1.800 L5 7.500 L0 4.500 L-5 7.500 L-3.600 1.800 L-8 -2 L-2.300 -2.500z" fill="#ffd43b" stroke="${K}" stroke-width="1.200"/>`; }).join('');
      return { arm, ink, PAPER, INK: L, scn: (...g) => page('#f7f0df', g), G, shine, idea, q, drops, shadow, bong, pumpkin, spear, shield, candy, kite, bowl, steam, pot, goat, headOf, kai, bean, pum, sch, kit, fan, crate, stall, gingko, leaf, town, whirl, bump, stars };
    })(),
    pics: {"spear":"🔱","shield":"🛡️","pumpkin":"🎃","pumpkins":"🎃","poke":"👉","goat":"🐐","lunch":"🍲","market":"🏪","candy":"🍡","through":"➡️","question":"❓","wins":"🏆","best":"🥇","kites":"🪁","fans":"🪭","soup":"🥣","bowl":"🥣","bonk":"💥","wow":"😮","oops":"😳","fire":"🔥","turtle's":"🐢","people":"👨‍👩‍👧","hand":"✋","head":"🙂","face":"😀","box":"📦","bean":"🫘","thinking":"🤔","world":"🌏","laugh":"😄","laughed":"😄","quiet":"🤫","baa":"🐐","shiny":"✨","sell":"💰","ask":"🙋","clip":"🐐","clop":"🐐"},
    cover: A => A.scn(A.town('day', { tx: 28, p1: 390, p2: -60, p3: 470 }), A.shadow(168, 252, 42), A.kai(168, 252, 1.12, 1, { face: 'happy', a: 52, b: 172, hold: (x, y) => A.spear(x, y, 8, .92, { up: 80 }), holdB: (x, y) => A.shield(x - 26, y + 4, .86) }), A.shadow(300, 254, 24), A.bean(300, 254, .8, -1, { face: 'think', look: .6, up: 1, a: 58, hold: (x, y) => A.candy(x, y, 8, 1.1) }), A.shadow(366, 254, 30), A.goat(362, 254, .66, -1, {}), A.q(316, 76, 1.3)),
    cast: {
      k: { en: 'Kai', zh: '阿凱', color: 'light-dark(#b8412f,#f5a595)' },
      b: { en: 'Bean', zh: '小豆', color: 'light-dark(#2f7d45,#9fdcab)' },
      g: { en: 'Goat', zh: '山羊', color: 'light-dark(#7a5a3a,#dcc0a0)' },
      a: { en: 'Everybody', zh: '大家', color: 'light-dark(#3f5f86,#a9c8ee)' }
    },
    pages: [
      { art: A => A.scn(A.town('day', { tx: 20, p1: 116, p2: 212, p3: 372 }), A.kite(206, 44, .8, 14), A.shadow(120, 252, 30), A.pum(56, 252, .84, 1, { face: 'happy', a: 40, hold: (x, y) => A.pumpkin(x + 6, y + 10, .7) }), A.shadow(56, 252, 32), A.kit(148, 254, .82, 1, { face: 'happy', a: 62, b: -120 }), A.shadow(276, 254, 36), A.spear(222, 210, -8, .8, { up: 60 }), A.kai(276, 252, .96, -1, { face: 'happy', a: 28, b: 146 }), A.shield(214, 222, .62, 1, -8), A.shadow(358, 256, 22), A.bean(356, 256, .66, -1, { face: 'happy', a: 58, hold: (x, y) => A.candy(x, y, 6, 1.1) })),
        e: [["n","Pumpkins, kites, and candy! It was market day."], ["n","Kai had two things to sell."]],
        c: [["n","Pumpkins, kites, fans, and candy! On market day, you could find everything. You could find Kai, too. He had a big smile, and two things to sell."]],
        z: "南瓜、風箏、扇子，還有糖葫蘆！在市集這一天，什麼東西都找得到。你還會找到阿凱。他笑咪咪的，帶來兩樣東西要賣。", ze: "南瓜、風箏，還有糖葫蘆！今天是市集日。阿凱有兩樣東西要賣。" },
      { art: A => A.scn(A.town('day', { tx: 380, p1: 40, p2: -60, p3: 268 }), A.crate(150, 252, 84, 28), A.kai(150, 226, .98, 1, { face: 'happy', a: 54, b: 134, hold: (x, y) => A.spear(x, y, 6, .95, { up: 78 }) }), A.shine(208, 46, .9), A.shadow(256, 256, 24), A.bean(256, 256, .7, -1, { face: 'wow', up: 1, a: 30, hold: (x, y) => A.candy(x, y, 10, 1) }), A.shadow(342, 254, 40), A.goat(340, 254, .82, -1, { eye: 1 }), A.bubble(10, 14, 'Come and see!')),
        e: [["k","Come and see my spear!"], ["n","It was long, and it was shiny."]],
        c: [["n","Kai jumped up on a box. He held up a long, shiny spear."], ["k","Come and see! Come and see!"], ["n","The people came to look. A goat came to look, too."]],
        z: "阿凱跳到木箱上，高高舉起一枝又長又亮的矛。「來看喔！來看喔！」大家都圍過來看，連一隻山羊也跑來了。", ze: "「來看看我的矛！」它又長又亮。" },
      { art: A => A.scn(A.town('day', { tx: 392, p1: 150, p2: 60, p3: 460 }), A.shadow(120, 252, 40), A.kai(120, 252, 1.04, 1, { face: 'happy', lean: -4, a: 48, b: 134, talk: 1, hold: (x, y) => A.spear(x, y, 28, .95, { up: 80 }) }), A.shadow(236, 254, 28), A.kit(236, 254, .82, -1, { face: 'wow', a: 56, b: 130 }), A.shadow(300, 254, 30), A.sch(300, 254, .92, -1, { face: 'wow', a: 20, hold: (x, y) => A.fan(x, y, 20) }), A.shadow(366, 256, 34), A.pum(364, 256, .84, -1, { face: 'wow', a: 50 }), A.bubble(214, 14, 'ANYTHING!')),
        e: [["k","My spear is the best! It can go through anything!"], ["n","\"Wow!\" said the people."]],
        c: [["k","This is the best spear in the world!"], ["n","said Kai."], ["k","It can go through anything! Anything at all!"], ["n","\"Wow!\" said the people. \"Show us!\""]],
        z: "「這是全世界最厲害的矛！」阿凱說。「它什麼都刺得穿！不管什麼東西都可以！」「哇！」大家說：「表演給我們看！」", ze: "「我的矛最厲害！它什麼都刺得穿！」「哇！」大家說。" },
      { art: A => A.scn(A.town('day', { tx: 20, p1: 470, p2: -70, p3: 300 }), A.shadow(104, 252, 44), A.kai(104, 252, 1, 1, { face: 'happy', lean: 7, legs: '', ph: 1.4, a: 26, la: 28, b: 150, hold: (x, y) => A.spear(x - 10, y + 4, 58, .98, { up: 128, dn: 50, n: 3 }) }), A.shadow(340, 256, 24), A.bean(340, 256, .72, -1, { face: 'happy', a: 60, b: 130, hold: (x, y) => A.candy(x, y, 4, 1.2) }), A.shadow(222, 256, 34), A.pumpkin(214, 254, .7), A.pumpkin(250, 258, .6, 0, '#f2b45c'), A.bong(56, 48, 'Poke!', -8, .9), A.bong(164, 38, 'Poke!', 2, .9), A.bong(272, 50, 'Poke!', 8, .9)),
        e: [["n","Poke! One pumpkin. Poke! Two pumpkins. Poke! Three pumpkins!"], ["b","It looks like my candy!"]],
        c: [["n","Poke! The spear went through one pumpkin. Poke! It went through two pumpkins. Poke! It went through three!"], ["n","A little boy looked at the pumpkins. Then he looked at the candy in his hand."], ["b","Ha! It looks like my candy!"]],
        z: "噗！矛刺穿了一顆南瓜。噗！刺穿兩顆南瓜。噗！刺穿三顆！有個小男孩看看那串南瓜，又看看自己手上的糖葫蘆。「哈！好像我的糖葫蘆喔！」", ze: "噗！一顆南瓜。噗！兩顆南瓜。噗！三顆南瓜！「好像我的糖葫蘆喔！」" },
      { art: A => A.scn(A.town('day', { tx: 380, p1: 60, p2: 300, p3: -70 }), A.crate(196, 254, 92, 28), A.spear(290, 206, 8, .9, { up: 76, dn: 46 }), A.kai(196, 228, .98, 1, { face: 'happy', a: 26, b: 154, la: 22, lb: 22 }), A.shield(196, 196, .84), A.shine(196, 38, 1.1), A.shadow(70, 256, 40), A.goat(72, 256, .8, 1, {}), A.shadow(346, 256, 24), A.bean(346, 256, .7, -1, { face: 'wow', a: 40, hold: (x, y) => A.candy(x, y, 6, 1, 2) })),
        e: [["n","Then Kai held up his shield."], ["n","It was big, and it was round."]],
        c: [["n","Then Kai put down the spear, and he held up a shield. It was big and round, and as hard as a turtle's back."], ["k","Look at this!"]],
        z: "接著，阿凱放下矛，舉起一面盾。盾又大又圓，像烏龜殼一樣硬。「大家看看這個！」", ze: "接著，阿凱舉起他的盾。它又大又圓。" },
      { art: A => A.scn(A.town('day', { tx: 14, p1: 120, p2: 460, p3: 250 }), A.shadow(270, 252, 42), A.kai(270, 252, 1.04, -1, { face: 'happy', lean: -4, talk: 1, a: 40, b: 134, hold: (x, y) => A.shield(x + 26, y - 6, .82) }), A.shadow(36, 256, 34), A.pum(38, 256, .84, 1, { face: 'wow', a: 50 }), A.shadow(98, 254, 30), A.sch(100, 254, .9, 1, { face: 'wow', a: 24, hold: (x, y) => A.fan(x, y, 20) }), A.shadow(362, 256, 28), A.kit(364, 256, .82, -1, { face: 'wow', a: 60, b: 130 }), A.bubble(206, 14, 'NOTHING!')),
        e: [["k","My shield is the best! Nothing can go through it!"], ["n","\"Wow!\" said the people."]],
        c: [["k","This is the best shield in the world!"], ["n","said Kai."], ["k","Nothing can go through it! Nothing at all!"], ["n","\"Wow!\" said the people. The goat did not say wow. The goat put its head down."]],
        z: "「這是全世界最厲害的盾！」阿凱說。「什麼都刺不穿它！不管什麼東西都不行！」「哇！」大家說。山羊沒有說「哇」。山羊把頭低了下來。", ze: "「我的盾最厲害！什麼都刺不穿它！」「哇！」大家說。" },
      { art: A => A.scn(A.town('day', { tx: 14, p1: 470, p2: 116, p3: -70 }), A.shadow(110, 254, 44), A.kai(110, 254, 1, 1, { face: 'strain', lean: -9, a: 0, la: 24, b: 160 }), A.shadow(300, 256, 40), A.bump(196, 176, 1.25), A.shield(166, 188, .84, .62), A.goat(306, 254, .98, -1, { sit: 1, face: 'dizzy', low: -8 }), A.stars(300, 128, .4, 34), A.bong(210, 66, 'BONK!', -6, 1.6)),
        e: [["n","The goat ran at the shield. Bonk!"], ["n","The shield was fine. The goat sat down."]],
        c: [["n","Clip, clop, clip, clop... The goat ran at the shield as fast as it could. BONK! There was not one mark on the shield. The goat sat down and blinked."], ["g","Baa?"]],
        z: "噠噠噠噠……山羊用最快的速度衝向盾牌。咚！盾上連一點痕跡都沒有。山羊一屁股坐下來，眨了眨眼睛。「咩？」", ze: "山羊衝向盾牌。咚！盾好好的。山羊一屁股坐了下來。" },
      { art: A => A.scn(A.town('day', { tx: 392, p1: 30, p2: 290, p3: -80 }), A.shadow(106, 254, 34), A.kai(106, 252, .94, 1, { face: 'calm', look: 1, a: 60, b: 176, hold: (x, y) => A.spear(x, y, 6, .84, { up: 74 }), holdB: (x, y) => A.shield(x - 14, y + 16, .6) }), A.shadow(236, 254, 34), A.bean(236, 254, 1, -1, { face: 'think', up: 1, a: 58, la: 40, b: -120 }), A.shadow(318, 256, 28), A.sch(312, 254, .8, -1, { face: 'calm', look: 1, a: 10, hold: (x, y) => A.fan(x, y, 20) }), A.shadow(370, 256, 28), A.kit(370, 256, .76, -1, { face: 'calm', look: 1 }), A.bubble(216, 14, 'A question!')),
        e: [["n","The little boy put up his hand. His name was Bean."], ["b","I have a question!"]],
        c: [["n","Then a small hand went up. It was the little boy. His name was Bean, and he had been thinking and thinking."], ["b","Kai, I have a question!"], ["k","Yes, yes! Ask me anything!"]],
        z: "這時候，有一隻小手舉了起來，是那個小男孩。他叫小豆，他剛剛一直想呀想。「阿凱，我有一個問題！」「好呀，好呀！什麼都可以問我！」", ze: "小男孩舉起手。他叫小豆。「我有一個問題！」" },
      { art: A => A.scn(A.town('day', { tx: 14, p1: -80, p2: 470, p3: 480 }), A.idea(226, 76, 1.36, 122, 128, A.spear(196, 80, 90, .56, { up: 44, dn: 34 }) + A.shield(268, 80, .62, .8) + A.q(232, 44, .8)), A.shadow(86, 254, 34), A.bean(86, 254, 1.04, 1, { face: 'happy', a: 30, b: 130, holdB: (x, y) => A.candy(x, y, -14, 1.1, 2) }), A.shadow(330, 254, 36), A.kai(330, 254, .94, -1, { face: 'wow', a: 60, b: 130 })),
        e: [["b","Your spear hits your shield."], ["b","Which one wins?"]],
        c: [["b","Your spear can go through anything. And nothing can go through your shield. So... what if your spear hits your shield? Which one wins?"], ["n","It was very, very quiet."]],
        z: "「你的矛什麼都刺得穿，你的盾什麼都刺不穿。那……如果用你的矛，去刺你的盾，哪一個會贏？」四周變得好安靜、好安靜。", ze: "「用你的矛，去刺你的盾。」「哪一個會贏？」" },
      { art: A => A.scn(A.whirl(0), A.shadow(200, 254, 44), A.kai(200, 252, 1.12, 1, { face: 'dizzy', a: 60, b: 124, ear: 10 }), A.spear(76, 146, -24, .95, { up: 66, dn: 46 }), A.shield(326, 140, .92, 1, 12), A.q(120, 60, 1.1), A.q(284, 62, 1.1), A.drops(200, 58, 5, .9), A.bong(72, 236, 'spear!', -6, .8), A.bong(328, 236, 'shield!', 6, .8, '#3d7a66')),
        e: [["k","The spear! No, the shield! No, the spear! No..."], ["n","Kai's head went round and round."]],
        c: [["k","The spear wins, of course! It goes through... oh. No, the shield wins! Nothing can... oh. No, no, the spear! No, no, no, the shield!"], ["n","Kai's head went round and round and round."]],
        z: "「當然是矛贏！它可以刺穿……咦。不對，是盾贏！什麼都不能……咦。不對不對，是矛！不對不對不對，是盾！」阿凱的頭轉呀轉，轉呀轉，轉個不停。", ze: "「是矛！不對，是盾！不對，是矛！不對……」阿凱的頭轉呀轉。" },
      { art: A => A.scn(A.town('day', { tx: 392, p1: 100, p2: 210, p3: 480 }), A.shadow(214, 252, 44), A.kai(206, 252, 1.04, 1, { face: 'worry', blush: 1, a: 66, la: 24, b: -120 }), A.shield(150, 218, .7, 1, -10), A.spear(262, 250, 82, .76, { up: 62, dn: 50 }), A.shadow(38, 256, 30), A.pum(38, 256, .8, 1, { face: 'happy', a: 40 }), A.shadow(94, 256, 26), A.kit(94, 256, .78, 1, { face: 'happy', a: -50, b: 130 }), A.shadow(306, 246, 24), A.bean(306, 246, .74, -1, { face: 'happy', a: 40, b: 134 }), A.shadow(372, 254, 28), A.sch(368, 254, .84, -1, { face: 'happy', a: -10, hold: (x, y) => A.fan(x, y, 20) }), A.bubble(196, 12, 'Oops!')),
        e: [["n","Everybody laughed. Kai's face was red."], ["k","Oops! They can't both be the best!"]],
        c: [["n","Everybody laughed. The goat laughed, too. Kai's face was as red as candy. Then he started to laugh."], ["k","Oops! They can't both be the best! It is a good spear, and it is a good shield. That is all."]],
        z: "大家都笑了，連山羊也笑了。阿凱的臉紅得像糖葫蘆，然後他自己也笑了出來。「哎呀！它們不可能兩個都是最厲害的！這是一枝好矛，這是一面好盾。就是這樣而已。」", ze: "大家都笑了。阿凱的臉紅了。「哎呀！它們不可能兩個都是最厲害的！」" },
      { art: A => A.scn(A.town('gold', { tx: 14, p1: -80, p2: 470, p3: 480 }), A.shadow(196, 252, 62), A.shadow(88, 252, 36), A.kai(88, 250, .96, 1, { face: 'happy', a: 46, b: 134, hold: (x, y) => A.spear(x, y, 34, .8, { up: 124, dn: 40, n: 3 }) }), A.pot(206, 250, .92, 1), A.shadow(312, 252, 24), A.bean(312, 252, .74, -1, { face: 'happy', a: 30, hold: (x, y) => A.bowl(x + 4, y, 0) }), A.shadow(366, 256, 30), A.pum(368, 256, .8, -1, { face: 'happy', a: -14, hold: (x, y) => A.bowl(x + 4, y, 2) }), A.goat(40, 260, .52, 1, { face: 'happy', open: 1 }), A.bubble(262, 14, 'Lunch!')),
        e: [["n","The spear held the pumpkins. The shield held the soup."], ["b","Which one wins?"], ["a","Lunch wins!"], ["n","The end."]],
        c: [["n","Soon there was a fire, and something smelled so good. The spear held the pumpkins. The shield held the soup. Everybody had a big bowl, and the goat had two."], ["b","So, which one wins?"], ["a","Lunch wins!"], ["n","The end."]],
        z: "沒多久，大家生起了火，飄來好香好香的味道。矛串著南瓜，盾裝著熱湯。每個人都喝了一大碗，山羊喝了兩碗。「所以，到底哪一個贏？」小豆問。大家一起說：「午餐贏！」故事說完了。", ze: "矛串著南瓜，盾裝著熱湯。「哪一個贏？」「午餐贏！」故事說完了。" }
    ],
    dict: {
      "a": {"ipa":"/ə/","en":"one","zh":"一個"},
      "all": {"ipa":"/ɔːl/","en":"every part; at all = even a little; that is all = nothing more","zh":"全部；at all：完全、任何"},
      "and": {"ipa":"/ænd/","en":"also; plus","zh":"和"},
      "anything": {"ipa":"/ˈeniθɪŋ/","en":"any thing; it does not matter which","zh":"任何東西"},
      "as": {"ipa":"/æz/","en":"as red as = red like","zh":"像……一樣"},
      "ask": {"ipa":"/æsk/","en":"say a question to somebody","zh":"問"},
      "at": {"ipa":"/æt/","en":"in a place or time","zh":"在"},
      "baa": {"ipa":"/bɑː/","en":"the sound a goat makes","zh":"咩（羊叫聲）"},
      "back": {"ipa":"/bæk/","en":"the part of the body behind you","zh":"背、背部"},
      "be": {"ipa":"/biː/","en":"to live, stay, or feel","zh":"是、在"},
      "bean": {"ipa":"/biːn/","en":"a small seed you can eat; here, the boy's name","zh":"豆子；小豆（人名）"},
      "been": {"ipa":"/bɪn/","en":"had been thinking = was thinking for some time","zh":"一直在（been thinking：一直在想）"},
      "best": {"ipa":"/best/","en":"better than all the others","zh":"最好的、最厲害的","k":1},
      "big": {"ipa":"/bɪɡ/","en":"not small","zh":"大的"},
      "blinked": {"ipa":"/blɪŋkt/","en":"closed and opened the eyes quickly","zh":"眨了眨眼"},
      "bonk": {"ipa":"/bɑːŋk/","en":"the sound of a head hitting something hard","zh":"咚（撞到的聲音）"},
      "both": {"ipa":"/boʊθ/","en":"the two together","zh":"兩個都"},
      "bowl": {"ipa":"/boʊl/","en":"a deep, round dish for soup or rice","zh":"碗"},
      "box": {"ipa":"/bɑːks/","en":"a thing with sides for keeping things in","zh":"箱子"},
      "boy": {"ipa":"/bɔɪ/","en":"a child who will grow up to be a man","zh":"男孩"},
      "came": {"ipa":"/keɪm/","en":"past of come","zh":"來了"},
      "can": {"ipa":"/kæn/","en":"is able to","zh":"可以、能夠"},
      "can't": {"ipa":"/kænt/","en":"can not","zh":"不能"},
      "candy": {"ipa":"/ˈkændi/","en":"a sweet thing to eat","zh":"糖果；這裡指糖葫蘆","k":1},
      "clip": {"ipa":"/klɪp/","en":"clip, clop: the sound of feet like a goat's","zh":"噠（羊蹄聲）"},
      "clop": {"ipa":"/klɑːp/","en":"clip, clop: the sound of feet like a goat's","zh":"噠（羊蹄聲）"},
      "come": {"ipa":"/kʌm/","en":"move to here","zh":"來"},
      "could": {"ipa":"/kʊd/","en":"was able to","zh":"能夠"},
      "course": {"ipa":"/kɔːrs/","en":"of course = yes, sure","zh":"of course：當然"},
      "day": {"ipa":"/deɪ/","en":"24 hours; not night","zh":"一天、白天"},
      "did": {"ipa":"/dɪd/","en":"past of do","zh":"做（過去式）"},
      "down": {"ipa":"/daʊn/","en":"to a lower place","zh":"向下"},
      "end": {"ipa":"/end/","en":"the last part","zh":"結束"},
      "everybody": {"ipa":"/ˈevribɑːdi/","en":"all the people","zh":"大家、每個人"},
      "everything": {"ipa":"/ˈevriθɪŋ/","en":"all things","zh":"每樣東西"},
      "face": {"ipa":"/feɪs/","en":"the front of your head","zh":"臉"},
      "fans": {"ipa":"/fænz/","en":"things you wave to make cool air","zh":"扇子"},
      "fast": {"ipa":"/fæst/","en":"quickly","zh":"快、快速地"},
      "find": {"ipa":"/faɪnd/","en":"look for and see","zh":"找到"},
      "fine": {"ipa":"/faɪn/","en":"okay; not hurt or broken","zh":"好好的、沒事"},
      "fire": {"ipa":"/faɪr/","en":"something hot and bright that burns","zh":"火"},
      "go": {"ipa":"/ɡoʊ/","en":"move to a place","zh":"去、走"},
      "goat": {"ipa":"/ɡoʊt/","en":"an animal with horns and a little beard","zh":"山羊","k":1},
      "goes": {"ipa":"/ɡoʊz/","en":"moves (he, she, or it goes)","zh":"去、（穿）過去"},
      "good": {"ipa":"/ɡʊd/","en":"nice; fine","zh":"好的"},
      "ha": {"ipa":"/hɑː/","en":"the sound of laughing","zh":"哈"},
      "had": {"ipa":"/hæd/","en":"past of have","zh":"有（過去式）；had been：一直"},
      "hand": {"ipa":"/hænd/","en":"the part of your arm with five fingers","zh":"手"},
      "hard": {"ipa":"/hɑːrd/","en":"not soft, like a rock","zh":"硬的"},
      "have": {"ipa":"/hæv/","en":"own or hold","zh":"有"},
      "he": {"ipa":"/hiː/","en":"that boy or man","zh":"他"},
      "head": {"ipa":"/hed/","en":"the top part of your body","zh":"頭"},
      "held": {"ipa":"/held/","en":"had in the hand; held up = lifted high","zh":"拿著；held up：舉起"},
      "his": {"ipa":"/hɪz/","en":"belonging to him","zh":"他的"},
      "hits": {"ipa":"/hɪts/","en":"touches something hard and fast","zh":"打到、刺到"},
      "i": {"ipa":"/aɪ/","en":"me","zh":"我"},
      "if": {"ipa":"/ɪf/","en":"what if = what will happen when","zh":"如果（what if：如果……會怎樣）"},
      "in": {"ipa":"/ɪn/","en":"inside","zh":"在……裡面"},
      "is": {"ipa":"/ɪz/","en":"a form of be","zh":"是"},
      "it": {"ipa":"/ɪt/","en":"that thing","zh":"它"},
      "its": {"ipa":"/ɪts/","en":"of it","zh":"牠的、它的"},
      "jumped": {"ipa":"/dʒʌmpt/","en":"leaped (past of jump)","zh":"跳"},
      "kai": {"ipa":"/kaɪ/","en":"the seller's name","zh":"阿凱（人名）"},
      "kai's": {"ipa":"/kaɪz/","en":"of Kai","zh":"阿凱的"},
      "kites": {"ipa":"/kaɪts/","en":"toys that fly in the wind on a string","zh":"風箏"},
      "laugh": {"ipa":"/læf/","en":"make a happy sound","zh":"笑"},
      "laughed": {"ipa":"/læft/","en":"made a happy sound","zh":"笑了"},
      "like": {"ipa":"/laɪk/","en":"the same as","zh":"像"},
      "little": {"ipa":"/ˈlɪtl/","en":"small","zh":"小小的"},
      "long": {"ipa":"/lɔːŋ/","en":"not short","zh":"長的"},
      "look": {"ipa":"/lʊk/","en":"use your eyes","zh":"看"},
      "looked": {"ipa":"/lʊkt/","en":"used your eyes (past of look)","zh":"看"},
      "looks": {"ipa":"/lʊks/","en":"looks like = is almost the same as","zh":"看起來（looks like：看起來像）"},
      "lunch": {"ipa":"/lʌntʃ/","en":"the meal in the middle of the day","zh":"午餐","k":1},
      "mark": {"ipa":"/mɑːrk/","en":"a small line or spot on something","zh":"痕跡"},
      "market": {"ipa":"/ˈmɑːrkɪt/","en":"a place where people buy and sell things","zh":"市集、市場","k":1},
      "me": {"ipa":"/miː/","en":"the person who is talking","zh":"我"},
      "my": {"ipa":"/maɪ/","en":"of me","zh":"我的"},
      "name": {"ipa":"/neɪm/","en":"what we call a person","zh":"名字"},
      "no": {"ipa":"/noʊ/","en":"not yes","zh":"不、不對"},
      "not": {"ipa":"/nɑːt/","en":"word that means no","zh":"不要、不"},
      "nothing": {"ipa":"/ˈnʌθɪŋ/","en":"not one thing","zh":"沒有任何東西"},
      "of": {"ipa":"/ʌv/","en":"a word that joins two things","zh":"……的"},
      "oh": {"ipa":"/oʊ/","en":"a sound of surprise","zh":"喔"},
      "on": {"ipa":"/ɑːn/","en":"touching the top of","zh":"在……上面"},
      "one": {"ipa":"/wʌn/","en":"the number 1","zh":"一"},
      "oops": {"ipa":"/ʊps/","en":"a silly word for a small mistake","zh":"哎呀"},
      "people": {"ipa":"/ˈpiːpl/","en":"men, women, and children","zh":"人們"},
      "poke": {"ipa":"/poʊk/","en":"push something with a pointed thing","zh":"戳、刺","k":1},
      "pumpkin": {"ipa":"/ˈpʌmpkɪn/","en":"a big, round, orange vegetable","zh":"南瓜","k":1},
      "pumpkins": {"ipa":"/ˈpʌmpkɪnz/","en":"more than one pumpkin","zh":"南瓜"},
      "put": {"ipa":"/pʊt/","en":"moved to a place; put up a hand = lifted it","zh":"放；put up：舉起"},
      "question": {"ipa":"/ˈkwestʃən/","en":"words you say when you want to know something","zh":"問題","k":1},
      "quiet": {"ipa":"/ˈkwaɪət/","en":"with no sound","zh":"安靜的"},
      "ran": {"ipa":"/ræn/","en":"past of run","zh":"跑了"},
      "red": {"ipa":"/red/","en":"the color of an apple","zh":"紅色的"},
      "round": {"ipa":"/raʊnd/","en":"like a circle; round and round = turning again and again","zh":"圓的；round and round：轉呀轉"},
      "said": {"ipa":"/sed/","en":"past of say","zh":"說"},
      "sat": {"ipa":"/sæt/","en":"past of sit","zh":"坐下了"},
      "say": {"ipa":"/seɪ/","en":"speak words","zh":"說"},
      "see": {"ipa":"/siː/","en":"look with your eyes","zh":"看見"},
      "sell": {"ipa":"/sel/","en":"give something and get money for it","zh":"賣"},
      "shield": {"ipa":"/ʃiːld/","en":"a big, hard thing that keeps you safe","zh":"盾、盾牌","k":1},
      "shiny": {"ipa":"/ˈʃaɪ.ni/","en":"bright and reflecting light","zh":"閃亮的"},
      "show": {"ipa":"/ʃoʊ/","en":"let somebody see","zh":"給……看"},
      "small": {"ipa":"/smɔːl/","en":"not big","zh":"小的"},
      "smelled": {"ipa":"/smeld/","en":"had a smell (past of smell)","zh":"聞起來"},
      "smile": {"ipa":"/smaɪl/","en":"a warm happy curve on your face","zh":"微笑"},
      "so": {"ipa":"/soʊ/","en":"very; also: then","zh":"好、非常；那麼"},
      "something": {"ipa":"/ˈsʌmθɪŋ/","en":"a thing not named yet","zh":"某個東西"},
      "soon": {"ipa":"/suːn/","en":"in a short time","zh":"很快地"},
      "soup": {"ipa":"/suːp/","en":"a warm liquid dish in a bowl","zh":"湯"},
      "spear": {"ipa":"/spɪr/","en":"a long stick with a sharp end","zh":"矛、長矛","k":1},
      "started": {"ipa":"/ˈstɑːrtɪd/","en":"began","zh":"開始"},
      "that": {"ipa":"/ðæt/","en":"the thing we talked about","zh":"那個、那"},
      "the": {"ipa":"/ðə/","en":"this one or that one","zh":"這個、那個"},
      "then": {"ipa":"/ðen/","en":"after that","zh":"然後"},
      "there": {"ipa":"/ðer/","en":"in that place","zh":"那裡；有"},
      "they": {"ipa":"/ðeɪ/","en":"those people","zh":"他們"},
      "things": {"ipa":"/θɪŋz/","en":"more than one thing","zh":"東西"},
      "thinking": {"ipa":"/ˈθɪŋkɪŋ/","en":"using your head to find an answer","zh":"思考、想"},
      "this": {"ipa":"/ðɪs/","en":"the one here","zh":"這個"},
      "three": {"ipa":"/θriː/","en":"the number 3","zh":"三"},
      "through": {"ipa":"/θruː/","en":"in one side and out the other","zh":"穿過","k":1},
      "to": {"ipa":"/tuː/","en":"toward","zh":"到、向"},
      "too": {"ipa":"/tuː/","en":"also; more than you want","zh":"也；太"},
      "turtle's": {"ipa":"/ˈtɜːrtlz/","en":"of a turtle, an animal with a hard shell","zh":"烏龜的"},
      "two": {"ipa":"/tuː/","en":"the number 2","zh":"二"},
      "up": {"ipa":"/ʌp/","en":"to a higher place","zh":"向上"},
      "us": {"ipa":"/ʌs/","en":"you and me; the people talking","zh":"我們"},
      "very": {"ipa":"/ˈveri/","en":"really","zh":"非常"},
      "was": {"ipa":"/wʌz/","en":"past of is","zh":"是（過去式）"},
      "went": {"ipa":"/went/","en":"past of go","zh":"去了"},
      "what": {"ipa":"/wʌt/","en":"what if = what will happen when","zh":"什麼（what if：如果……會怎樣）"},
      "which": {"ipa":"/wɪtʃ/","en":"what one of these","zh":"哪一個"},
      "wins": {"ipa":"/wɪnz/","en":"is the best at the end of a game","zh":"贏","k":1},
      "world": {"ipa":"/wɜːrld/","en":"the earth and everything on it","zh":"世界"},
      "wow": {"ipa":"/waʊ/","en":"you say it when something is great","zh":"哇"},
      "yes": {"ipa":"/jes/","en":"not no","zh":"是的、好"},
      "you": {"ipa":"/juː/","en":"the person I talk to","zh":"你"},
      "your": {"ipa":"/jʊr/","en":"of you","zh":"你的"}
    },
    quiz: [["What two things did Kai have to sell?","阿凱要賣哪兩樣東西？",[["a kite and a fan","風箏和扇子"],["a spear and a shield","矛和盾"],["a goat and a pumpkin","山羊和南瓜"]],1],
      ["What did the spear go through?","矛刺穿了什麼？",[["three pumpkins","三顆南瓜"],["the shield","盾"],["a big box","一個大箱子"]],0],
      ["What did the goat do?","山羊做了什麼？",[["It ate the candy.","牠吃了糖葫蘆"],
      ["It took the spear.","牠拿走了矛"],
      ["It ran at the shield.","牠衝向盾牌"]],2],
      ["What did Bean ask?","小豆問了什麼問題？",[["Which one wins?","哪一個會贏？"],
      ["Where is my goat?","我的山羊在哪裡？"],
      ["Can I have a kite?","我可以要一個風箏嗎？"]],0],
      ["What was the shield at the end?","最後，盾變成了什麼？",[["a hat","一頂帽子"],["a big pot for soup","裝湯的大鍋子"],["a kite","一個風箏"]],1]],
    plan: [["Day 1","大人唸、孩子聽。唸到第 9 頁先停下來猜一猜：如果用阿凱的矛去刺阿凱的盾，哪一個會贏？為什麼？"],
      ["Day 2","按「Read the whole book」，孩子跟著唸 Poke! One pumpkin. Poke! Two pumpkins.，一邊用手指戳；聽到 Bonk! 時輕輕拍一下抱枕。"],
      ["Day 3","孩子自己唸 Easy 版，不會的字點一下看字卡。玩「哪裡怪怪的」遊戲：大人說一句自己打架的話（例：I never talk! 或 This box is full and empty!），孩子找出哪裡矛盾，再換孩子出題。"],
      ["Day 4","角色扮演：用筷子當矛、鍋蓋當盾，尖端不要對著人。孩子當小豆問 Which one wins?，大人當阿凱，演 The spear! No, the shield!，演完交換角色。"],
      ["Day 5","做小測驗，再聊一聊：你有沒有說過「最厲害」「絕對不會」，後來發現說得太誇張？最後切到 Challenge 版由大人唸。"]]
  });
})();
