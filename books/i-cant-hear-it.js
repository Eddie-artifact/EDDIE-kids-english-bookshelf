/* 書本資料：I Can't Hear It!（掩耳盜鈴，《呂氏春秋》寓言，公有領域；文字與插圖為原創改寫，大耳朵阿寶、灰兔、綁枕頭和結尾「當村裡的敲鐘人」為原創）
   插圖：古裝人物＋墨線淡彩。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'i-cant-hear-it',
    title: "I Can't Hear It!",
    titleZh: '掩耳盜鈴',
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
      const page = (bg, g) => { const id = 'ichi' + (++uid); return `<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><defs><clipPath id="${id}"><rect width="400" height="260"/></clipPath></defs><g clip-path="url(#${id})"><rect width="400" height="260" fill="${bg}"/>${ink(g.join(''))}${PAPER}</g></svg>`; };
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
      const GD = '#efc35a', BZ = '#c9a052', BZ2 = '#a87f3a', WD = '#a9714a', BO = '#8f86c4', BO2 = '#7a70b0', LN = '#8a5f45', LN2 = '#754e38', KD = '#f0a08c', KD2 = '#dd8875', DA = '#7fa3a0', DA2 = '#6a8d8a';
      /* 鐘：吊環在 (x,y)，高 104、寬 92；o.r 擺動角度 */
      const bell = (x, y, s = 1, o = {}) => G(x, y, s, 1, o.r, L(`<path d="M-9 4 Q-10 -9 0 -9 Q10 -9 9 4" fill="none" stroke-width="5"/><path d="M-9 4 Q-10 -9 0 -9 Q10 -9 9 4" fill="none" stroke="${BZ2}" stroke-width="2"/><path d="M-30 14 Q-26 2 0 2 Q26 2 30 14 Q35 46 38 74 Q40 90 47 98 Q24 108 0 108 Q-24 108 -47 98 Q-40 90 -38 74 Q-35 46 -30 14z" fill="${BZ}"/>`, 2) + `<path d="M14 6 Q24 8 26 15 Q31 50 35 82 Q38 94 41 99 Q30 103 20 104 Q22 50 14 6z" fill="${BZ2}" opacity=".6"/><path d="M-22 18 Q-26 44 -28 66" stroke="#fbe7b0" stroke-width="5" stroke-linecap="round" fill="none"/>` + L(`<path d="M-32 28 Q0 37 32 28 M-33 35 Q0 44 33 35 M-38 76 Q0 87 38 76 M-39 84 Q0 95 39 84" fill="none" stroke-width="1.4"/><circle cx="0" cy="61" r="9" fill="#e6c27a" stroke-width="1.4"/><path d="M-5 61 h10 M0 56 v10" fill="none" stroke-width="1.2"/>`) + [-20, 20].map((q) => `<circle cx="${q}" cy="52" r="3" fill="${K}"/><circle cx="${q}" cy="51" r="2" fill="#f0d490"/><circle cx="${q}" cy="68" r="3" fill="${K}"/><circle cx="${q}" cy="67" r="2" fill="#f0d490"/>`).join(''));
      /* 鐘亭：腳在 (x,y)，樑在 y-146 */
      const tower = (x, y) => { let t = ''; for (let i = -84; i < 84; i += 14) t += `<path d="M${x + i} ${y - 158} v8 q7 6 14 0 v-8z" fill="#6f8f8a"/>`; return L(`<rect x="${x - 80}" y="${y - 6}" width="160" height="12" rx="3" fill="#c5bda9"/><rect x="${x - 70}" y="${y - 148}" width="11" height="144" fill="${WD}"/><rect x="${x + 59}" y="${y - 148}" width="11" height="144" fill="${WD}"/><path d="M${x - 59} ${y - 116} L${x - 38} ${y - 138} M${x + 59} ${y - 116} L${x + 38} ${y - 138}" fill="none" stroke="${WD}" stroke-width="6"/><rect x="${x - 78}" y="${y - 148}" width="156" height="11" rx="2" fill="${WD}"/><path d="M${x - 98} ${y - 160} Q${x - 62} ${y - 168} ${x - 46} ${y - 190} H${x + 46} Q${x + 62} ${y - 168} ${x + 98} ${y - 160} L${x + 88} ${y - 152} H${x - 88}z" fill="#7fa19b"/><path d="M${x - 24} ${y - 188} L${x - 34} ${y - 156} M${x} ${y - 188} V${y - 156} M${x + 24} ${y - 188} L${x + 34} ${y - 156}" fill="none" stroke-width="1.1" opacity=".5"/><rect x="${x - 50}" y="${y - 195}" width="100" height="8" rx="4" fill="#6f8f8a"/>` + t, 1.5); };
      /* 聲波：k 0~1 往外擴散 */
      const rings = (x, y, k = .5, n = 3) => Array.from({ length: n }, (_, i) => { const q = (k + i / n) % 1, r = 50 + q * 44, h = 16 + q * 22; return `<path d="M${f1(x - r)} ${f1(y - h)} Q${f1(x - r - 12 - q * 8)} ${y} ${f1(x - r)} ${f1(y + h)} M${f1(x + r)} ${f1(y - h)} Q${f1(x + r + 12 + q * 8)} ${y} ${f1(x + r)} ${f1(y + h)}" fill="none" stroke="#e8772e" stroke-width="3.6" stroke-linecap="round" opacity="${f1(1 - q * .75)}"/>`; }).join('');
      const bong = (x, y, r = 0, s = 1, c = '#e8772e') => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${s})"><text text-anchor="middle" x="0" y="0" font-family="Verdana,'DejaVu Sans',sans-serif" font-weight="700" font-size="26" fill="${c}" stroke="#fffdf5" stroke-width="6" stroke-linejoin="round" paint-order="stroke">BONG!</text></g>`;
      /* 木槌：手握在 (x,y)，r 順時針角度 */
      const mallet = (x, y, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})">${L(`<rect x="-3" y="-40" width="6" height="56" rx="2.6" fill="#c08a5c"/><rect x="-21" y="-58" width="42" height="24" rx="5" fill="#8a5a3c"/><path d="M-13 -58 v24 M13 -58 v24" fill="none" stroke-width="1.3"/>`, 1.6)}</g>`;
      /* 枕頭：單獨放在地上 */
      const pillow = (x, y, s = 1, r = 0) => G(x, y, s, 1, r, L(`<path d="M-40 -2 Q-34 -12 -42 -26 Q-20 -22 0 -25 Q20 -22 42 -26 Q34 -12 40 -2 Q20 2 0 0 Q-20 2 -40 -2z" fill="#fdf3dc"/>`) + `<g fill="#7fb3c8"><circle cx="-22" cy="-14" r="2.4"/><circle cx="-7" cy="-8" r="2.4"/><circle cx="7" cy="-17" r="2.4"/><circle cx="22" cy="-10" r="2.4"/></g>`);
      const shard = (x, y, s = 1, r = 0) => G(x, y, s, 1, r, L(`<path d="M-10 6 L-7 -8 L4 -10 L11 -2 L6 7 L-2 4z" fill="${BZ}"/><path d="M-6 -2 L7 -3" fill="none" stroke-width="1.1"/>`, 1.5));
      const bee = (x, y, s = 1, t = 0) => G(x, y, s, 1, 0, L(`<ellipse cx="-3" cy="-9" rx="5" ry="${f1(7 + Math.sin(t * 40) * 1.5)}" fill="#e6f3f5"/><ellipse cx="4" cy="-9" rx="5" ry="${f1(7 - Math.sin(t * 40) * 1.5)}" fill="#e6f3f5"/><ellipse cx="0" cy="0" rx="10" ry="7" fill="#f6c944"/><path d="M-3 -6 V6 M3 -6 V6" stroke-width="2.6"/>`, 1.4) + `<circle cx="-7" cy="-1" r="1.4" fill="${K}"/>`);
      const frog = (x, y, s = 1, o = {}) => G(x, y, s, 1, 0, L(`<path d="M-20 0 Q-26 -14 -12 -16 Q0 -24 12 -16 Q26 -14 20 0z" fill="#8dbb62"/><circle cx="-8" cy="-21" r="7" fill="#8dbb62"/><circle cx="8" cy="-21" r="7" fill="#8dbb62"/><circle cx="-8" cy="-22" r="3.8" fill="#fff" stroke-width="1"/><circle cx="8" cy="-22" r="3.8" fill="#fff" stroke-width="1"/>${o.puff ? `<ellipse cx="0" cy="-6" rx="${f1(6 + o.puff * 5)}" ry="${f1(4 + o.puff * 4)}" fill="#dbe8a8" stroke-width="1.3"/>` : ''}<path d="M-8 -11 Q0 -6 8 -11" fill="none"/>`, 1.5) + `<circle cx="-9" cy="-22" r="1.8" fill="${K}"/><circle cx="7" cy="-22" r="1.8" fill="${K}"/>`);
      const flower = (x, y, s = 1, c = '#f08f7e', r = 0) => G(x, y, s, 1, r, L(`<path d="M0 0 Q-2 -14 0 -26 M0 -8 q8 -8 12 -4 q-4 7 -12 6" fill="#9db56e"/>`, 1.5) + L([0, 1, 2, 3, 4].map((i) => `<circle cx="${f1(Math.cos(i * 1.257 - 1.57) * 6.5)}" cy="${f1(-31 + Math.sin(i * 1.257 - 1.57) * 6.5)}" r="5" fill="${c}"/>`).join('') + `<circle cx="0" cy="-31" r="4" fill="#fbe08a"/>`, 1.1));
      /* 灰兔：朝右，腳底在 (x,y)。o.ear 1 豎起、0 垂下蓋住；o.eye:'wow'、o.shut、o.hop 0~1、o.look */
      const bunny = (x, y, s = 1, dir = 1, o = {}) => { const C = '#cfc8c6', C2 = '#f7efe9', e = o.ear ?? 1, an = (1 - e) * -112, lx = (o.look ?? .5) * 1.6, ly = -(o.up || 0) * 1.7, h = o.hop || 0;
        const ear = (px, r, c) => `<g transform="rotate(${f1(an + r)} ${px} -54)">` + L(`<path d="M${px - 5} -52 Q${px - 11} -76 ${px - 3} -94 Q${px + 3} -98 ${px + 6} -91 Q${px + 11} -72 ${px + 6} -52z" fill="${c}"/>`) + `<path d="M${px} -57 Q${px - 4} -74 ${px + 1} -87 Q${px + 6} -74 ${px + 3} -57z" fill="#f0a9a0"/></g>`;
        return G(x, y - h * 16, s, dir, o.lean, L(`<circle cx="-27" cy="-13" r="7.5" fill="${C2}"/><path d="M-26 -4 Q-30 -30 -8 -33 Q12 -35 17 -18 Q19 -6 14 -2 Q-6 2 -26 -4z" fill="${C}"/><path d="M-22 1 Q-26 -7 -12 -7 Q0 -7 -1 1z" fill="${C2}"/><path d="M7 1 Q6 -8 13 -8 Q22 -7 21 1z" fill="${C2}"/>`) + (e < .5 ? '' : ear(3, -12, '#bdb5b3')) + (e < .5 ? '' : ear(13, 7, C)) + L(`<path d="M-9 -42 Q-8 -60 10 -60 Q29 -59 30 -43 Q30 -28 11 -27 Q-9 -27 -9 -42z" fill="${C}"/>`) + (e < .5 ? ear(4, 6, C) : '') + `<ellipse cx="19" cy="-35" rx="4.4" ry="2.6" fill="#ee8674" opacity=".5"/>` + (o.shut ? L(`<path d="M12 -45 q5 -5 9 0" fill="none" stroke-width="2.2"/>`) : o.eye === 'wow' ? L(`<circle cx="16" cy="-46" r="5.6" fill="#fff"/>`, 1.4) + `<circle cx="${f1(16 + lx)}" cy="${f1(-46 + ly)}" r="2.7" fill="${K}"/>` : `<circle cx="${f1(16 + lx * .6)}" cy="${f1(-46 + ly)}" r="2.9" fill="${K}"/>`) + `<path d="M26 -41 l5 0 l-2.5 3.4z" fill="#d9746a" stroke="${K}" stroke-width="1"/>` + L(`<path d="M28 -37 q-1 4 -5 3" fill="none" stroke-width="1.5"/>`)); };
      /* 人物：bo 阿寶（大耳朵、亂髮、頭上一片葉子、淡紫條紋衣）、lin 林奶奶（白髮髻、咖啡袍、芥黃披肩）、dad 抱娃娃的爸爸（米色頭巾、灰綠袍）、kid 小女孩（側馬尾、珊瑚衣） */
      const PC = { bo: [BO, BO2, 27, 18, 9], lin: [LN, LN2, 29, 20, 9], dad: [DA, DA2, 28, 20, 9], kid: [KD, KD2, 23, 15, 8] };
      const pilHat = L(`<path d="M-45 -86 Q-60 -114 -49 -140 L-59 -156 Q-46 -158 -38 -156 Q-20 -168 0 -164 Q20 -168 38 -156 Q46 -158 59 -156 L49 -140 Q60 -114 45 -86 Q37 -78 29 -88 Q36 -116 22 -132 Q0 -142 -22 -132 Q-36 -116 -29 -88 Q-37 -78 -45 -86z" fill="#fdf3dc"/>`) + `<g fill="#7fb3c8"><circle cx="-44" cy="-108" r="2.6"/><circle cx="-37" cy="-140" r="2.6"/><circle cx="-14" cy="-150" r="2.6"/><circle cx="12" cy="-152" r="2.6"/><circle cx="36" cy="-141" r="2.6"/><circle cx="44" cy="-110" r="2.6"/><circle cx="-40" cy="-92" r="2.4"/><circle cx="40" cy="-94" r="2.4"/></g>` + L(`<path d="M-52 -122 Q-46 -84 0 -71 Q46 -84 52 -122" fill="none" stroke="#d2493f" stroke-width="3.6"/><path d="M0 -71 q-14 -9 -15 0 q1 8 15 0 q14 -9 15 0 q-1 8 -15 0 M-1 -70 l-6 11 M1 -70 l6 11" fill="#d2493f" stroke-width="1.3"/>`);
      const headOf = (k, o = {}) => {
        if (k === 'bo') { const eg = o.ears || 0; return L(`<circle cx="${-38 - eg}" cy="-107" r="${f1(12.5 + eg)}" fill="${SK}"/><circle cx="${38 + eg}" cy="-107" r="${f1(12.5 + eg)}" fill="${SK}"/><path d="M${-41 - eg} -113 q-5 6 1 12 M${41 + eg} -113 q5 6 -1 12" fill="none" stroke="#d98e72" stroke-width="2.2"/><path d="M-31 -112 Q-33 -146 0 -146 Q33 -146 31 -112 Q38 -92 24 -80 Q12 -72 0 -72 Q-12 -72 -24 -80 Q-38 -92 -31 -112z" fill="${SK}"/>`) + cheek(21, -96, o.red ? 9 : 6) + (o.red ? cheek(21, -96, 11) + cheek(8, -101, 7) : '') + `<g fill="#c98a68"><circle cx="-20" cy="-101" r="1.1"/><circle cx="-16" cy="-98" r="1.1"/><circle cx="20" cy="-101" r="1.1"/><circle cx="16" cy="-98" r="1.1"/></g>` + L(`<path d="M-32 -108 Q-38 -128 -31 -139 L-41 -143 L-27 -149 L-30 -162 L-13 -154 L-6 -170 L5 -155 L21 -164 L20 -151 L37 -149 L30 -140 Q38 -126 32 -108 L26 -127 L15 -133 L7 -126 L-4 -134 L-14 -126 L-26 -129z" fill="#5b3f36"/><path d="M-12 -146 q6 -5 12 -3 M10 -147 q6 -1 9 4" fill="none" stroke="#8a6656" stroke-width="1.6"/><path d="M14 -158 Q18 -174 34 -172 Q34 -158 14 -158z M16 -159 L29 -169" fill="#9cc06a" stroke-width="1.4"/><path d="M-3 -103 q3 -5 6 0 q1 5 -3 5 q-4 0 -3 -5z" fill="#efb793" stroke-width="1.3"/>` + face(o, 12, -110, -88, 3.4)) + (o.pil ? pilHat : ''); }
        if (k === 'lin') return L(`<circle cx="-32" cy="-106" r="6" fill="${SK}"/><circle cx="32" cy="-106" r="6" fill="${SK}"/><circle cx="0" cy="-157" r="13" fill="#eceae6"/><path d="M-20 -160 L20 -153" stroke="#5aa08c" stroke-width="4" fill="none"/><circle cx="-21" cy="-160" r="3.6" fill="#5aa08c"/><path d="M-31 -112 Q-33 -146 0 -146 Q33 -146 31 -112 Q37 -92 24 -80 Q12 -73 0 -73 Q-12 -73 -24 -80 Q-37 -92 -31 -112z" fill="${SK}"/>`) + cheek(21, -96, 6.5) + L(`<path d="M-32 -108 Q-40 -148 0 -149 Q40 -148 32 -108 Q28 -128 0 -136 Q-28 -128 -32 -108z" fill="#eceae6"/><path d="M-20 -137 q8 -7 18 -6 M20 -137 q-6 -5 -12 -6" fill="none" stroke-width="1.1" opacity=".6"/><path d="M-27 -108 l-4 -2 M-27 -105 l-4 1 M27 -108 l4 -2 M27 -105 l4 1 M-13 -90 q-3 3 -2 6 M13 -90 q3 3 2 6" fill="none" stroke-width="1.2" opacity=".7"/><path d="M-3 -102 q3 -5 6 0 q1 5 -3 5 q-4 0 -3 -5z" fill="#efb793" stroke-width="1.3"/>` + face(o, 12, -109, -88, 2.6));
        if (k === 'dad') return L(`<circle cx="-32" cy="-108" r="6" fill="${SK}"/><circle cx="32" cy="-108" r="6" fill="${SK}"/><path d="M-30 -112 Q-32 -146 0 -146 Q32 -146 30 -112 L28 -88 Q20 -72 0 -72 Q-20 -72 -28 -88z" fill="${SK}"/>`) + cheek(20, -97, 5) + L(`<path d="M-31 -112 L-29 -132 L-24 -126z M31 -112 L29 -132 L24 -126z" fill="${HR}"/><path d="M-32 -124 Q-36 -156 -4 -158 Q36 -158 32 -124 Q0 -138 -32 -124z" fill="#ead9b4"/><path d="M-30 -132 Q0 -150 31 -138 M-8 -158 q-2 -12 8 -13 q10 1 6 13" fill="#ead9b4" stroke-width="1.4"/><path d="M-8 -80 Q0 -76 8 -80 L5 -73 H-5z" fill="${HR}" stroke-width="1"/><path d="M-3 -104 q3 -5 6 0 q1 5 -3 5 q-4 0 -3 -5z" fill="#efb793" stroke-width="1.3"/>` + face(o, 12, -111, -89, 4));
        return L(`<circle cx="-31" cy="-104" r="6" fill="${SK}"/><circle cx="31" cy="-104" r="6" fill="${SK}"/><path d="M22 -140 Q34 -160 48 -148 Q56 -134 46 -120 Q46 -134 28 -132z" fill="#3a3540"/><path d="M-30 -110 Q-32 -144 0 -144 Q32 -144 30 -110 Q36 -92 24 -80 Q12 -73 0 -73 Q-12 -73 -24 -80 Q-36 -92 -30 -110z" fill="${SK}"/>`) + cheek(20, -95, 6.5) + L(`<path d="M-32 -106 Q-39 -148 0 -149 Q39 -148 32 -106 L28 -120 Q8 -118 -2 -130 Q-10 -118 -28 -118z" fill="#3a3540"/><circle cx="29" cy="-138" r="5" fill="#f2b04c"/>` + face(o, 12, -107, -87, 2.6)); };
      const baby = (x, y, s = 1, cry = 0, r = 0) => G(x, y, s, 1, r, L(`<path d="M-15 4 Q-20 34 0 38 Q20 34 15 4z" fill="#f7d774"/><path d="M-15 14 L10 30 M15 14 L-4 26" fill="none" stroke-width="1.4"/><circle cx="0" cy="-6" r="16" fill="${SK}"/><path d="M-4 -21 q4 -8 8 -4 q-4 1 -4 5" fill="none"/>`, 1.6) + cheek(9, 0, 4) + L(cry ? `<path d="M-10 -9 l6 3 l-6 2 M10 -9 l-6 3 l6 2" fill="none"/><path d="M-6 1 h12 q0 ${f1(4 + cry * 5)} -6 ${f1(4 + cry * 5)} q-6 0 -6 -${f1(4 + cry * 5)}z" fill="#a24a3f"/>` : `<path d="M-10 -5 q3 3 6 0 M4 -5 q3 3 6 0 M-3 3 q3 3 6 0" fill="none"/>`, 1.6));
      const person = (k, x, y, s = 1, dir = 1, o = {}) => { const [c, c2, w, sx, aw] = PC[k];
        const deco = k === 'bo' ? `<path d="M-13 -73 L-20 -6 M13 -73 L20 -6" fill="none" stroke="#f3eafa" stroke-width="4"/><path d="M-10 -76 L1 -58 L12 -75" fill="#fff8e8"/><path d="M-${w - 1} -37 Q0 -31 ${w - 1} -37" stroke="#f0c25e" stroke-width="5" fill="none"/>` : k === 'lin' ? `<path d="M-23 -67 Q0 -80 23 -67 Q28 -52 0 -34 Q-28 -52 -23 -67z" fill="#dfb04a"/><path d="M-14 -72 Q-8 -52 0 -40 M14 -72 Q8 -52 0 -40" fill="none" stroke-width="1.2"/><path d="M-22 -14 H22" stroke="#d9c09a" stroke-width="3.6" fill="none"/>` : k === 'dad' ? `<path d="M-10 -76 L1 -56 L12 -75" fill="#fff8e8"/><path d="M-${w - 1} -34 Q0 -28 ${w - 1} -34" stroke="#e7d3a4" stroke-width="5" fill="none"/>` : `<path d="M-9 -75 L1 -60 L10 -74" fill="#fff8e8"/><path d="M-${w - 2} -42 Q0 -36 ${w - 2} -42" stroke="#fff3df" stroke-width="5" fill="none"/>`;
        const ab = arm(-sx, -62, o.b ?? -110, o.lb || 26, c2, aw, o.holdB);
        return G(x, y, s, dir, o.lean, L(feet(o.ph, 11) + (o.over ? '' : ab) + `<path d="M-${w} -5 Q-${w - 1} -58 -16 -74 Q0 -79 16 -74 Q${w - 1} -58 ${w} -5 Q0 1 -${w} -5z" fill="${c}"/>` + deco) + tilt(o.tilt, -74, headOf(k, o)) + (o.mid || '') + L((o.over ? ab : '') + arm(sx, -62, o.a ?? -70, o.la || 26, c, aw, o.hold))); };
      const bo = (...a) => person('bo', ...a), lin = (...a) => person('lin', ...a), dad = (...a) => person('dad', ...a), kid = (...a) => person('kid', ...a);
      const cow = (x, y, s = 1, dir = 1, o = {}) => G(x, y, s, dir, 0, L(`<path d="M-20 -38 L-34 -46 Q-38 -38 -20 -30z M20 -38 L34 -46 Q38 -38 20 -30z" fill="#c98f63"/><path d="M-13 -50 Q-22 -58 -17 -66 Q-13 -56 -6 -54z M13 -50 Q22 -58 17 -66 Q13 -56 6 -54z" fill="#f3e6cb"/><path d="M-20 -44 Q0 -60 20 -44 Q22 -20 15 -8 Q0 2 -15 -8 Q-22 -20 -20 -44z" fill="#c98f63"/><path d="M-15 -14 Q0 -26 15 -14 Q17 2 0 3 Q-17 2 -15 -14z" fill="#f2c9ae"/><path d="M-5 -53 L0 -34 L6 -53z" fill="#fff6ea" stroke-width="1"/>`) + L(`<circle cx="-9" cy="-32" r="5" fill="#fff" stroke-width="1.3"/><circle cx="9" cy="-32" r="5" fill="#fff" stroke-width="1.3"/>` + (o.moo ? `<path d="M-7 -5 h14 q0 ${f1(3 + o.moo * 7)} -7 ${f1(3 + o.moo * 7)} q-7 0 -7 -${f1(3 + o.moo * 7)}z" fill="#a24a3f"/>` : `<path d="M-6 -3 q6 4 12 0" fill="none"/>`)) + `<circle cx="-8" cy="-32" r="2.4" fill="${K}"/><circle cx="10" cy="-32" r="2.4" fill="${K}"/><circle cx="-5" cy="-11" r="1.6" fill="${K}"/><circle cx="5" cy="-11" r="1.6" fill="${K}"/>`);
      /* 背景：山坡 */
      const HM = { day: ['#dcebe6', '#c3dccb', '#b3cf9f', '#cfe0a4', '#bdd18f', '#f6e6c0'], night: ['#3f6673', '#365966', '#44706d', '#5b8a75', '#4d7a69', '#ffe08a'], dawn: ['#f6d3c4', '#dcb9bd', '#b9b9a9', '#c5cf9c', '#b2bf89', '#ffe7a6'], gold: ['#fdeec6', '#dfe3bd', '#c0d39b', '#d6e09c', '#c5d088', '#fff1c4'] };
      const hut = (x, y, s, l) => G(x, y, s, 1, 0, L(`<rect x="-13" y="-16" width="26" height="16" fill="#f6ecd8"/><path d="M-19 -15 L-10 -28 H10 L19 -15z" fill="#8a7f86"/><rect x="-4" y="-11" width="8" height="8" fill="${l}"/>`, 1.3));
      const star = (x, y, r = 1.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fdf3c0"/>`;
      const hill = (m, o = {}) => { const c = HM[m], n = m === 'night', l = o.lit ? '#ffe08a' : n ? '#51606a' : '#9fc3c9';
        return `<rect x="-8" y="-8" width="416" height="300" fill="${c[0]}"/>` + (n ? `<path d="M52 66 Q36 82 52 100 Q28 98 26 82 Q28 66 52 66z" fill="#fdf0b8"/>` + star(90, 78) + star(128, 40) + star(20, 128) + star(170, 84, 1.5) + star(356, 74) + star(384, 112, 1.5) + star(76, 26) + star(344, 26, 1.5) : m === 'day' ? `<circle cx="48" cy="84" r="17" fill="#f7c566"/><g fill="#fff" opacity=".85"><ellipse cx="128" cy="78" rx="24" ry="7"/><ellipse cx="140" cy="72" rx="13" ry="8"/><ellipse cx="376" cy="98" rx="26" ry="7"/></g>` : `<circle cx="48" cy="${m === 'dawn' ? 138 : 88}" r="19" fill="${m === 'dawn' ? '#f29a72' : '#f5b04e'}"/>`)
          + `<path d="M-8 150 Q60 112 130 146 Q200 108 280 142 Q340 116 408 138 V220 H-8z" fill="${c[1]}"/><path d="M-8 174 Q80 150 170 172 Q290 146 408 168 V230 H-8z" fill="${c[2]}"/>` + (o.huts === false ? '' : hut(18, 176, .9, l) + hut(52, 170, .8, l) + hut(352, 170, .85, l) + hut(386, 176, .95, l))
          + `<path d="M-8 206 Q200 182 408 204 V292 H-8z" fill="${c[3]}"/><path d="M-8 256 Q120 242 240 256 Q330 264 408 250 V292 H-8z" fill="${c[4]}"/><path d="M30 226 l4 -8 l4 8 M152 214 l4 -8 l4 8 M372 224 l4 -8 l4 8 M196 270 l4 -8 l4 8 M340 274 l4 -8 l4 8" stroke="${K}" stroke-width="1.2" opacity=".4" fill="none"/>`; };
      const fire = (t = 0) => [[40, 190], [128, 126], [364, 146], [186, 208], [330, 226], [92, 150]].map((p, i) => { const x = p[0] + Math.sin(t * .8 + i * 2) * 8, y = p[1] + Math.cos(t * .7 + i) * 6; return `<circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="#f9f2a0" opacity="${f1(.15 + .12 * Math.sin(t * 3 + i * 1.7))}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="2" fill="#f9f2a0"/>`; }).join('');
      /* 村子的房子：窗裡放人物；lit 0~1 亮燈 */
      const home = (x, y, w, h, o = {}) => { const id = 'icw' + (++uid), ww = o.ww || w * .62, wh = o.wh || h * .62, wx = x - ww / 2, wy = y - h + 14; let t = ''; for (let i = -w / 2 - 12; i < w / 2 + 11; i += 12) t += `<path d="M${f1(x + i)} ${y - h - 2} v7 q6 6 12 0 v-7z" fill="${o.r2 || '#7b6b78'}"/>`;
        return L(`<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${o.c || '#efe2c8'}"/><path d="M${x - w / 2 - 16} ${y - h + 2} Q${x - w / 2 + 6} ${y - h - 10} ${x - w / 2 + 14} ${y - h - 32} H${x + w / 2 - 14} Q${x + w / 2 - 6} ${y - h - 10} ${x + w / 2 + 16} ${y - h + 2}z" fill="${o.r || '#94828f'}"/>` + t, 1.6) + `<defs><clipPath id="${id}"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}"/></clipPath></defs><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#46535f"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#ffd97a" opacity="${o.lit ?? 1}"/><g clip-path="url(#${id})">${o.in || ''}</g>` + L(`<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="none" stroke="#8a5f45" stroke-width="4"/><path d="M${wx - 6} ${wy + wh + 2} H${wx + ww + 6}" stroke="#8a5f45" stroke-width="6" fill="none"/>`); };
      const note = (x, y, s = 1) => G(x, y, s, 1, 0, `<path d="M0 0 V-16 L10 -19 V-4" fill="none" stroke="#4c7f94" stroke-width="2.6"/><ellipse cx="-3" cy="0" rx="4" ry="3" fill="#4c7f94"/><ellipse cx="7" cy="-3" rx="4" ry="3" fill="#4c7f94"/>`);
      return { arm, ink, PAPER, INK: L, scn: (...g) => page('#f7f0df', g), G, shine, idea, q, drops, shadow, bell, tower, rings, bong, mallet, pillow, shard, bee, frog, flower, bunny, headOf, baby, bo, lin, dad, kid, cow, hill, hut, fire, home, note, grass };
    })(),
    pics: {"ears":"👂","hear":"👂","heard":"👂","bell":"🔔","ring":"🔔","rings":"🔔","bong":"🔔","push":"🫸","pull":"🫷","hammer":"🔨","pillow":"🛏️","loud":"🔊","quiet":"🤫","hill":"⛰️","everybody":"👨‍👩‍👧‍👦","morning":"🌅","bee":"🐝","frog":"🐸","flower":"🌼","grass":"🌿","village":"🏘️","shiny":"✨","home":"🏠","heavy":"🏋️","night":"🌙","asleep":"😴","rabbit":"🐇","baby":"👶","cow":"🐄","grandma":"👵","hands":"🙌","head":"🙂","ran":"🏃","stop":"🛑","red":"🔴","face":"😊","idea":"💡","happy":"😄","smile":"😊","smiled":"😊","jumped":"🤸","oops":"😳","thing":"📦","pieces":"🧩"},
    cover: A => A.scn(A.hill('night'), A.fire(1), A.tower(270, 238), A.bell(270, 104, 1, { r: 5 }), A.rings(270, 160, .1), A.shadow(116, 250, 32), A.bo(116, 250, 1, 1, { face: 'happy', shut: false, pil: 1, a: 38, b: 130, hold: (x, y) => A.mallet(x, y, 18) }), A.shadow(356, 256, 22), A.bunny(356, 256, .95, -1, { ear: 0, eye: 'wow' }), A.bong(300, 34, 6, 1.1)),
    cast: {
      b: { en: 'Bo', zh: '阿寶', color: 'light-dark(#5d52a3,#bdb4f0)' },
      g: { en: 'Grandma Lin', zh: '林奶奶', color: 'light-dark(#8a4f2c,#e9b48f)' },
      v: { en: 'Everybody', zh: '大家', color: 'light-dark(#b0483a,#f5a79a)' }
    },
    pages: [
      { art: A => A.scn(A.hill('day', { huts: false }), A.flower(266, 226, 1.6), A.flower(376, 232, 1.2, '#f3c45f'), A.bee(284, 160, 1.4), A.grass(26, 238, 1.1), A.grass(94, 234, .9), A.frog(60, 248, 1.15, { puff: 1 }), A.shadow(168, 250, 32), A.bo(168, 250, 1.08, 1, { face: 'happy', ears: 2, look: .7, a: 62, la: 36, b: -120 }), A.shadow(316, 258, 22), A.bunny(324, 258, 1, -1, {}), A.note(98, 196, .9), A.note(312, 136, .9)),
        e: [["n","Bo had big, big ears."], ["n","He could hear everything!"]],
        c: [["n","Bo had big, big ears. He could hear a bee in a flower. He could hear a frog in the grass. He could hear everything!"]],
        z: "阿寶有一對大大的耳朵。花裡的蜜蜂，他聽得到；草裡的青蛙，他也聽得到。什麼聲音他都聽得到！", ze: "阿寶有一對好大、好大的耳朵。他什麼都聽得到！" },
      { art: A => A.scn(A.hill('day'), A.tower(272, 238), A.bell(272, 104), A.G(272, 158, 1, 1, 90, A.shine(0, -44, 1)), A.G(272, 158, 1, 1, -90, A.shine(0, -44, 1)), A.shadow(110, 250, 32), A.bo(110, 250, 1, 1, { face: 'wow', look: .8, a: 40, b: 130 }), A.shadow(362, 258, 20), A.bunny(362, 258, .86, -1, { up: 1 }), A.bubble(92, 26, 'It is so shiny!')),
        e: [["n","On the hill, he saw the village bell."], ["b","It is so shiny! I will take it home!"]],
        c: [["n","One day, Bo went up the hill. There he saw the village bell. It was old, and big, and very shiny."], ["b","Wow!"], ["n","said Bo."], ["b","I will take it home, and nobody will see me!"]],
        z: "有一天，阿寶爬上山坡，看到村子的大鐘。那口鐘又老、又大，還閃閃發亮。「哇！」阿寶說，「我要把它帶回家，而且不會有人看見我！」", ze: "他在山坡上看到村子的大鐘。「它好亮喔！我要把它帶回家！」" },
      { art: A => A.scn(A.hill('day'), A.tower(250, 238), A.bell(250, 104, 1, { r: -2 }), A.shadow(150, 250, 32), A.bo(150, 250, 1, 1, { face: 'strain', lean: 13, a: 6, la: 34, b: 4, lb: 40 }), A.drops(142, 84, 5, .9), A.shadow(350, 256, 22), A.bunny(350, 256, .95, -1, { ear: .9, shut: 1 }), A.bubble(170, 6, 'Push! Pull!')),
        e: [["b","Push, push, push! Pull, pull, pull!"], ["n","But the bell was too heavy."]],
        c: [["b","Push, push, push!"], ["n","The bell did not move."], ["b","Pull, pull, pull!"], ["n","The bell did not move at all. It was much too heavy!"]],
        z: "「推、推、推！」大鐘一動也不動。「拉、拉、拉！」大鐘還是一動也不動。它實在太重了！", ze: "「推、推、推！拉、拉、拉！」可是大鐘太重了。" },
      { art: A => A.scn(A.hill('night'), A.fire(2), A.tower(296, 238), A.bell(296, 104), A.idea(176, 62, .86, 126, 100, A.shard(156, 66, 1, 10) + A.shard(178, 52, 1.1, -20) + A.shard(196, 68, .9, 40) + A.shard(174, 76, .8, 90)), A.shadow(94, 250, 32), A.bo(94, 250, 1, 1, { face: 'happy', look: .8, a: 20, b: -120, hold: (x, y) => A.mallet(x, y, 14) }), A.shadow(210, 258, 22), A.bunny(210, 258, .95, -1, { up: 1, eye: 'wow' })),
        e: [["n","That night, Bo got a big hammer."], ["b","I will break it into little pieces!"]],
        c: [["n","That night, everybody was asleep. Up the hill came Bo with a big, big hammer."], ["b","I will break the bell! Then I can take home the little pieces!"]],
        z: "那天晚上，大家都睡著了。阿寶扛著一把好大、好大的槌子，又爬上山坡。「我要把鐘敲破！這樣就可以把小碎片帶回家了！」", ze: "那天晚上，阿寶拿來一把大槌子。「我要把它敲成小碎片！」" },
      { art: A => A.scn(A.hill('night'), A.fire(3), A.tower(258, 238), A.bell(258, 104, 1, { r: 7 }), A.rings(258, 160, .2), A.shadow(96, 250, 32), A.bo(96, 250, 1, 1, { face: 'wow', ears: 4, look: .7, lean: -7, a: 4, b: 128, hold: (x, y) => A.mallet(x, y, 38) }), A.drops(92, 78, 5, .9), A.shadow(362, 250, 18), A.bunny(362, 258, .95, -1, { eye: 'wow', hop: 1 }), A.bong(176, 58, -8, 1.7)),
        e: [["n","BONG! The bell was so loud!"], ["b","Oh no! Everybody will hear it!"]],
        c: [["n","BONG! The bell was very, very loud. Bo jumped. The rabbit jumped, too!"], ["b","Oh no!"], ["n","said Bo."], ["b","Everybody will hear it! They will all wake up!"]],
        z: "噹——！鐘聲好大、好大！阿寶跳了起來，兔子也跳了起來！「糟糕！」阿寶說，「大家都會聽到的！他們會全部醒過來！」", ze: "噹——！鐘聲好大！「糟糕！大家都會聽到的！」" },
      { art: A => A.scn(A.hill('night'), A.fire(4), A.tower(296, 238), A.bell(296, 104), A.shadow(134, 250, 34), A.bo(134, 250, 1.1, 1, { face: 'happy', over: 1, a: 60, la: 41, b: 120, lb: 41 }), A.shadow(222, 260, 22), A.bunny(222, 260, 1, 1, { ear: 0, shut: 1 }), A.bubble(142, 10, "I can't hear it!")),
        e: [["n","Bo put his hands on his ears."], ["b","I can't hear it! So nobody can hear it!"]],
        c: [["n","Quick, quick! Bo put his hands on his big ears. Now it was very quiet."], ["b","I can't hear it!"], ["n","said Bo."], ["b","So nobody can hear it!"]],
        z: "快、快！阿寶用兩隻手摀住大耳朵。四周一下子變得好安靜。「我聽不到了！」阿寶說，「那就沒有人聽得到了！」", ze: "阿寶用兩隻手摀住耳朵。「我聽不到了！那就沒有人聽得到了！」" },
      { art: A => A.scn(A.hill('night'), A.fire(5), A.tower(300, 238), A.bell(300, 104), A.shadow(142, 250, 36), A.bo(142, 250, 1.12, 1, { face: 'happy', pil: 1, a: 48, la: 28, b: 132, lb: 28 }), A.shadow(224, 260, 22), A.bunny(226, 260, 1, -1, { up: 1, eye: 'wow' }), A.G(56, 254, 1, 1, 70, A.mallet(0, 0, 0))),
        e: [["n","He tied a soft pillow on his head."], ["b","Now I can't hear a thing!"]],
        c: [["n","But Bo needed his hands for the hammer. So he tied a big, soft pillow on his head!"], ["b","Now I can't hear a thing!"], ["n","said Bo."], ["b","What a good idea!"]],
        z: "可是，阿寶要用手拿槌子呀！所以，他把一個又大又軟的枕頭綁在頭上！「這下子我什麼都聽不到了！」阿寶說，「這個主意真棒！」", ze: "他把一個軟軟的枕頭綁在頭上。「這下子我什麼都聽不到了！」" },
      { art: A => A.scn(A.hill('night'), A.fire(6), A.tower(262, 238), A.bell(262, 104, 1, { r: 6 }), A.rings(262, 160, .05), A.shadow(118, 250, 34), A.bo(118, 250, 1.04, 1, { face: 'happy', pil: 1, lean: 6, a: 24, b: -130, hold: (x, y) => A.mallet(x, y, 48) }), A.shadow(362, 258, 22), A.bunny(364, 258, .95, -1, { ear: 0, eye: 'wow' }), A.bong(146, 50, -10, 1), A.bong(268, 34, 3, 1.3), A.bong(350, 72, 10, 1)),
        e: [["n","BONG! BONG! BONG!"], ["b","I can't hear it!"], ["n","said Bo. He was so happy."]],
        c: [["n","BONG! went the hammer. BONG! BONG! BONG!"], ["b","I can't hear it! Nobody can hear it!"], ["n","said Bo, and he smiled a big smile."]],
        z: "噹！槌子敲下去。噹！噹！噹！「我聽不到！沒有人聽得到！」阿寶說著，笑得好開心。", ze: "噹！噹！噹！「我聽不到！」阿寶說。他好開心。" },
      { art: A => A.scn(A.hill('night', { huts: false }), A.home(66, 238, 108, 104, { ww: 78, wh: 66, in: A.dad(80, 270, .82, 1, { face: 'worry', a: -30 }) + A.baby(46, 178, .95, 1, -8) }), A.home(200, 246, 96, 96, { c: '#e3c9a0', r: '#a98a5f', r2: '#947548', ww: 70, wh: 62, in: A.cow(200, 222, 1, 1, { moo: 1 }) }), A.home(334, 238, 108, 104, { r: '#6f8f8a', r2: '#5f7d78', ww: 78, wh: 66, in: A.lin(334, 280, .86, -1, { face: 'wow' }) }), A.bong(76, 62, -8, .8), A.bong(200, 46, 3, 1), A.bong(326, 62, 8, .8)),
        e: [["n","The baby heard it. The cow heard it."], ["n","Everybody heard it!"]],
        c: [["n","But down in the village, the baby heard it. Waa! The cow heard it. Moo! Grandma Lin heard it. Everybody heard it!"]],
        z: "可是，山坡下的村子裡，小寶寶聽到了，哇——！牛聽到了，哞——！林奶奶也聽到了。大家全都聽到了！", ze: "小寶寶聽到了。牛聽到了。大家全都聽到了！" },
      { art: A => A.scn(A.hill('dawn', { lit: 1 }), A.tower(300, 238), A.bell(300, 104, 1, { r: 5 }), A.rings(300, 160, .3, 2), A.shadow(196, 252, 32), A.bo(196, 252, .98, 1, { face: 'happy', pil: 1, a: 26, b: -130, hold: (x, y) => A.mallet(x, y, 34) }), A.shadow(108, 256, 26), A.kid(106, 254, .74, 1, { face: 'wow', talk: 1, a: 50, b: 130, ph: 1.2 }), A.shadow(46, 256, 30), A.lin(46, 254, .92, 1, { face: 'wow', talk: 1, a: 40, b: -120, ph: 2 }), A.shadow(368, 260, 20), A.bunny(370, 260, .86, -1, { ear: .9, up: 1 }), A.bubble(36, 22, 'Stop, Bo! Stop!')),
        e: [["n","They all ran up the hill."], ["v","Stop, Bo! Stop!"], ["b","I can't hear you!"]],
        c: [["n","Up the hill they all ran."], ["v","Stop, Bo! Stop!"], ["n","But Bo did not stop. BONG! BONG!"], ["b","La, la, la! I can't hear a thing!"]],
        z: "大家全都跑上山坡。「阿寶，住手！快住手！」可是阿寶沒有停。噹！噹！「啦、啦、啦！我什麼都聽不到！」", ze: "大家全都跑上山坡。「阿寶，住手！快住手！」「我聽不到你們說話！」" },
      { art: A => A.scn(A.hill('dawn'), A.tower(340, 238), A.bell(340, 104), A.shadow(104, 252, 32), A.lin(104, 252, 1, 1, { face: 'calm', a: 30, la: 26, b: -120, hold: (x, y) => A.pillow(x + 14, y + 4, .85, -8) }), A.shadow(262, 252, 32), A.bo(262, 252, 1, -1, { face: 'wow', red: 1, look: .5, a: 118, b: 62 }), A.shadow(38, 256, 22), A.kid(38, 254, .7, 1, { face: 'happy', a: 104, b: -120 }), A.shadow(334, 260, 20), A.bunny(334, 260, .9, -1, { look: .8 }), A.bubble(108, 22, 'We can ALL hear it!')),
        e: [["n","Grandma Lin took off the pillow."], ["g","Bo, we can ALL hear it!"], ["b","Oops!"]],
        c: [["n","Grandma Lin took off the pillow."], ["g","Bo! You can't hear the bell, but WE can!"], ["n","Bo looked around. Everybody was there! His face got very red, and so did his big ears."], ["b","Oops!"]],
        z: "林奶奶把枕頭拿下來。「阿寶呀！你聽不到鐘聲，可是我們都聽得到呀！」阿寶轉頭一看，大家全都在那裡！他的臉變得好紅，大耳朵也變得好紅。「哎呀！」", ze: "林奶奶把枕頭拿下來。「阿寶，我們全部都聽得到！」「哎呀！」" },
      { art: A => A.scn(A.hill('gold'), A.tower(206, 238), A.bell(206, 104, 1, { r: 6 }), A.rings(206, 160, .1, 2), A.shadow(96, 252, 32), A.bo(96, 252, 1, 1, { face: 'happy', a: 30, b: 130, hold: (x, y) => A.mallet(x, y, 28) }), A.shadow(304, 256, 26), A.lin(306, 250, .9, -1, { face: 'happy', a: 22, b: -120 }), A.shadow(362, 258, 22), A.kid(362, 256, .72, -1, { face: 'happy', a: 50, b: 130 }), A.pillow(204, 262, 1), A.bunny(204, 250, .82, 1, { shut: 1, ear: .9 }), A.bong(250, 40, 5, 1.2)),
        e: [["n","Now Bo rings the bell every morning. BONG!"], ["b","Can you hear it?"], ["v","Yes, we can!"], ["n","The end."]],
        c: [["g","This bell is for everybody,"], ["n","said Grandma Lin."], ["g","Will you help us ring it?"], ["n","So now, Bo rings the bell every morning. BONG!"], ["b","Good morning! Can you hear it?"], ["v","Yes, we can!"], ["n","The end."]],
        z: "「這口鐘是大家的。」林奶奶說，「你願意幫我們敲鐘嗎？」從此以後，每天早上都是阿寶來敲鐘。噹——！「早安！你們聽得到嗎？」「聽得到！」故事說完了。", ze: "現在，阿寶每天早上都來敲鐘。噹——！「你們聽得到嗎？」「聽得到！」故事說完了。" }
    ],
    dict: {
      "a": {"ipa":"/ə/","en":"one","zh":"一個"},
      "all": {"ipa":"/ɔːl/","en":"every one; every part","zh":"全部、整個"},
      "and": {"ipa":"/ænd/","en":"also; plus","zh":"和"},
      "around": {"ipa":"/əˈraʊnd/","en":"on every side; here and there","zh":"四周、到處"},
      "asleep": {"ipa":"/əˈsliːp/","en":"sleeping; not awake","zh":"睡著的"},
      "at": {"ipa":"/æt/","en":"in a place or time","zh":"在"},
      "baby": {"ipa":"/ˈbeɪbi/","en":"a very young child","zh":"小寶寶"},
      "bee": {"ipa":"/biː/","en":"a small flying insect that makes honey","zh":"蜜蜂"},
      "bell": {"ipa":"/bel/","en":"a metal thing that rings when you hit it","zh":"鐘","k":1},
      "big": {"ipa":"/bɪɡ/","en":"not small","zh":"大的"},
      "bo": {"ipa":"/boʊ/","en":"the boy's name","zh":"阿寶（人名）"},
      "bong": {"ipa":"/bɑːŋ/","en":"the deep sound of a big bell","zh":"噹（大鐘的聲音）"},
      "break": {"ipa":"/breɪk/","en":"make something go into pieces","zh":"打破、敲破"},
      "but": {"ipa":"/bʌt/","en":"a word that shows a change","zh":"但是"},
      "came": {"ipa":"/keɪm/","en":"moved here (past of come)","zh":"來了"},
      "can": {"ipa":"/kæn/","en":"is able to","zh":"可以、能夠"},
      "can't": {"ipa":"/kænt/","en":"can not","zh":"不能"},
      "could": {"ipa":"/kʊd/","en":"was able to","zh":"能夠"},
      "cow": {"ipa":"/kaʊ/","en":"a big farm animal that gives milk","zh":"牛"},
      "day": {"ipa":"/deɪ/","en":"24 hours; not night","zh":"一天、白天"},
      "did": {"ipa":"/dɪd/","en":"a helper word (did not move = didn't move)","zh":"助動詞（過去式）"},
      "down": {"ipa":"/daʊn/","en":"to a lower place","zh":"向下"},
      "ears": {"ipa":"/ɪrz/","en":"the parts on your head for hearing","zh":"耳朵","k":1},
      "end": {"ipa":"/end/","en":"the last part","zh":"結束"},
      "every": {"ipa":"/ˈev.ri/","en":"each single one","zh":"每一個"},
      "everybody": {"ipa":"/ˈevribɑːdi/","en":"all the people","zh":"每個人、大家","k":1},
      "everything": {"ipa":"/ˈevriθɪŋ/","en":"all things","zh":"每件事、所有東西"},
      "face": {"ipa":"/feɪs/","en":"the front of your head","zh":"臉"},
      "flower": {"ipa":"/ˈflaʊər/","en":"a pretty colorful plant blossom","zh":"花朵"},
      "for": {"ipa":"/fɔːr/","en":"to be used by; to help with","zh":"給、為了"},
      "frog": {"ipa":"/frɔːɡ/","en":"a small green animal that jumps","zh":"青蛙"},
      "good": {"ipa":"/ɡʊd/","en":"nice; fine","zh":"好的"},
      "got": {"ipa":"/ɡɑːt/","en":"went and found; became (past of get)","zh":"拿來；變得"},
      "grandma": {"ipa":"/ˈɡrænmɑː/","en":"your mom or dad's mother","zh":"奶奶"},
      "grass": {"ipa":"/ɡræs/","en":"the thin green plants on the ground","zh":"草地"},
      "had": {"ipa":"/hæd/","en":"past of have","zh":"有（過去式）"},
      "hammer": {"ipa":"/ˈhæmər/","en":"a tool for hitting things","zh":"槌子","k":1},
      "hands": {"ipa":"/hændz/","en":"the parts at the end of your arms","zh":"手"},
      "happy": {"ipa":"/ˈhæpi/","en":"feeling good","zh":"開心的"},
      "he": {"ipa":"/hiː/","en":"that boy or man","zh":"他"},
      "head": {"ipa":"/hed/","en":"the top part of your body, above your neck","zh":"頭"},
      "hear": {"ipa":"/hɪr/","en":"listen to sounds with your ears","zh":"聽見","k":1},
      "heard": {"ipa":"/hɜːrd/","en":"listened to a sound (past of hear)","zh":"聽見了"},
      "heavy": {"ipa":"/ˈhevi/","en":"hard to lift or move","zh":"很重的"},
      "help": {"ipa":"/help/","en":"do something good for somebody","zh":"幫忙"},
      "hill": {"ipa":"/hɪl/","en":"a small grassy mound of land","zh":"小山坡","k":1},
      "his": {"ipa":"/hɪz/","en":"belonging to him","zh":"他的"},
      "home": {"ipa":"/hoʊm/","en":"the place where you live","zh":"家"},
      "i": {"ipa":"/aɪ/","en":"me","zh":"我"},
      "idea": {"ipa":"/aɪˈdiːə/","en":"a new thought or plan","zh":"主意、點子"},
      "in": {"ipa":"/ɪn/","en":"inside","zh":"在……裡面"},
      "into": {"ipa":"/ˈɪntuː/","en":"to the inside; to a new form","zh":"進入；變成"},
      "is": {"ipa":"/ɪz/","en":"a form of be","zh":"是"},
      "it": {"ipa":"/ɪt/","en":"that thing","zh":"它"},
      "jumped": {"ipa":"/dʒʌmpt/","en":"leaped (past of jump)","zh":"跳"},
      "la": {"ipa":"/lɑː/","en":"a singing sound","zh":"啦（唱歌聲）"},
      "lin": {"ipa":"/lɪn/","en":"Grandma's family name","zh":"林（姓）"},
      "little": {"ipa":"/ˈlɪtl/","en":"small","zh":"小小的"},
      "looked": {"ipa":"/lʊkt/","en":"used your eyes (past of look)","zh":"看"},
      "loud": {"ipa":"/laʊd/","en":"making a big sound; not quiet","zh":"大聲的","k":1},
      "me": {"ipa":"/miː/","en":"the person who is talking","zh":"我"},
      "moo": {"ipa":"/muː/","en":"the sound a cow makes","zh":"哞（牛叫聲）"},
      "morning": {"ipa":"/ˈmɔːr.nɪŋ/","en":"the early part of the day","zh":"早晨","k":1},
      "move": {"ipa":"/muːv/","en":"change place","zh":"移動"},
      "much": {"ipa":"/mʌtʃ/","en":"a lot (much too heavy = far too heavy)","zh":"非常、太過"},
      "needed": {"ipa":"/ˈniːdɪd/","en":"had to have (past of need)","zh":"需要"},
      "night": {"ipa":"/naɪt/","en":"the dark time when we sleep","zh":"晚上"},
      "no": {"ipa":"/noʊ/","en":"not any","zh":"沒有"},
      "nobody": {"ipa":"/ˈnoʊbɑːdi/","en":"no person","zh":"沒有人"},
      "not": {"ipa":"/nɑːt/","en":"word that means no","zh":"不要、不"},
      "now": {"ipa":"/naʊ/","en":"at this moment","zh":"現在"},
      "off": {"ipa":"/ɔːf/","en":"away from","zh":"脫落、離開"},
      "oh": {"ipa":"/oʊ/","en":"a sound of surprise","zh":"喔"},
      "old": {"ipa":"/oʊld/","en":"not new","zh":"舊的"},
      "on": {"ipa":"/ɑːn/","en":"touching the top of","zh":"在……上面"},
      "one": {"ipa":"/wʌn/","en":"the number 1","zh":"一"},
      "oops": {"ipa":"/ʊps/","en":"you say it when you make a mistake","zh":"哎呀"},
      "pieces": {"ipa":"/ˈpiːsɪz/","en":"small parts of a broken thing","zh":"碎片、塊"},
      "pillow": {"ipa":"/ˈpɪloʊ/","en":"a soft thing for your head in bed","zh":"枕頭","k":1},
      "pull": {"ipa":"/pʊl/","en":"move something toward you","zh":"拉","k":1},
      "push": {"ipa":"/pʊʃ/","en":"move something away from you","zh":"推","k":1},
      "put": {"ipa":"/pʊt/","en":"placed (past of put)","zh":"放"},
      "quick": {"ipa":"/kwɪk/","en":"fast","zh":"快的"},
      "quiet": {"ipa":"/ˈkwaɪət/","en":"with no sound, or only a little sound","zh":"安靜的","k":1},
      "rabbit": {"ipa":"/ˈræbɪt/","en":"a small animal with long ears","zh":"兔子"},
      "ran": {"ipa":"/ræn/","en":"past of run","zh":"跑了"},
      "red": {"ipa":"/red/","en":"the color of an apple or a strawberry","zh":"紅色的"},
      "ring": {"ipa":"/rɪŋ/","en":"make a bell sound","zh":"敲（鐘）、響"},
      "rings": {"ipa":"/rɪŋz/","en":"makes a bell sound","zh":"敲（鐘）、響"},
      "said": {"ipa":"/sed/","en":"past of say","zh":"說"},
      "saw": {"ipa":"/sɔː/","en":"used your eyes and found (past of see)","zh":"看見"},
      "see": {"ipa":"/siː/","en":"look with your eyes","zh":"看見"},
      "shiny": {"ipa":"/ˈʃaɪ.ni/","en":"bright and reflecting light","zh":"閃亮的"},
      "smile": {"ipa":"/smaɪl/","en":"a warm happy curve on your face","zh":"微笑"},
      "smiled": {"ipa":"/smaɪld/","en":"made a happy face","zh":"微笑了"},
      "so": {"ipa":"/soʊ/","en":"very; also: for this reason","zh":"好、非常；所以"},
      "soft": {"ipa":"/sɔːft/","en":"gentle to touch","zh":"軟軟的、輕柔的"},
      "stop": {"ipa":"/stɑːp/","en":"do not move","zh":"停下、站住"},
      "take": {"ipa":"/teɪk/","en":"get and carry away","zh":"拿走、帶走"},
      "that": {"ipa":"/ðæt/","en":"the one there (that night)","zh":"那個"},
      "the": {"ipa":"/ðə/","en":"this one or that one","zh":"這個、那個"},
      "then": {"ipa":"/ðen/","en":"after that","zh":"然後"},
      "there": {"ipa":"/ðer/","en":"in that place","zh":"那裡；有"},
      "they": {"ipa":"/ðeɪ/","en":"those people","zh":"他們"},
      "thing": {"ipa":"/θɪŋ/","en":"any object; not a thing = nothing","zh":"東西（not a thing：什麼都沒有）"},
      "this": {"ipa":"/ðɪs/","en":"the one here","zh":"這個"},
      "tied": {"ipa":"/taɪd/","en":"held with a string (past of tie)","zh":"綁、繫"},
      "too": {"ipa":"/tuː/","en":"also; more than you want","zh":"也；太"},
      "took": {"ipa":"/tʊk/","en":"carried away; took off = removed (past of take)","zh":"拿走；took off：拿下來"},
      "up": {"ipa":"/ʌp/","en":"to a higher place","zh":"向上"},
      "us": {"ipa":"/ʌs/","en":"you and me together","zh":"我們"},
      "very": {"ipa":"/ˈveri/","en":"really","zh":"非常"},
      "village": {"ipa":"/ˈvɪlɪdʒ/","en":"a very small town","zh":"村子"},
      "waa": {"ipa":"/wɑː/","en":"the sound of a baby crying","zh":"哇（嬰兒哭聲）"},
      "wake": {"ipa":"/weɪk/","en":"stop sleeping and open your eyes","zh":"醒來（wake up 起床）"},
      "was": {"ipa":"/wʌz/","en":"past of is","zh":"是（過去式）"},
      "we": {"ipa":"/wiː/","en":"you and I","zh":"我們"},
      "went": {"ipa":"/went/","en":"past of go","zh":"去了"},
      "what": {"ipa":"/wʌt/","en":"shows surprise (What a good idea!)","zh":"多麼（感嘆）"},
      "will": {"ipa":"/wɪl/","en":"is going to","zh":"將會"},
      "with": {"ipa":"/wɪð/","en":"together","zh":"和……一起"},
      "wow": {"ipa":"/waʊ/","en":"a word for a happy surprise","zh":"哇"},
      "yes": {"ipa":"/jes/","en":"not no","zh":"是的、好"},
      "you": {"ipa":"/juː/","en":"the person I talk to","zh":"你"}
    },
    quiz: [["What did Bo want to take home?","阿寶想把什麼帶回家？",[["a rabbit","一隻兔子"],["the village bell","村子的大鐘"],["a flower","一朵花"]],1],
      ["Why did Bo get a hammer?","阿寶為什麼去拿槌子？",[["The bell was too heavy.","鐘太重了"],
      ["The bell was too old.","鐘太舊了"],
      ["He wanted to make a bed.","他想做一張床"]],0],
      ["What did Bo tie on his head?","阿寶把什麼綁在頭上？",[["a hat","一頂帽子"],["a flower","一朵花"],["a pillow","一個枕頭"]],2],
      ["Who could hear the bell?","誰聽得到鐘聲？",[["nobody","沒有人"],["everybody","大家"],["only the cow","只有牛"]],1],
      ["What does Bo do every morning now?","現在阿寶每天早上做什麼？",[["He rings the bell.","他敲鐘"],
      ["He breaks the bell.","他敲破鐘"],
      ["He hides the bell.","他把鐘藏起來"]],0]],
    plan: [["Day 1","大人唸、孩子聽。唸到第 6 頁先停下來猜一猜：阿寶摀住耳朵以後，別人還聽得到鐘聲嗎？"],
      ["Day 2","按「Read the whole book」，孩子跟著唸重複句：Push, push, push! / Pull, pull, pull! / I can't hear it!，每一次的 BONG! 都交給孩子大聲唸。"],
      ["Day 3","孩子自己唸 Easy 版，不會的字點一下看字卡。玩耳朵遊戲：孩子閉上眼睛，大人敲杯子、拍手或翻書，孩子用 I can hear a ___! 來猜。"],
      ["Day 4","角色扮演：孩子當阿寶，用枕頭蓋住耳朵；大人當林奶奶，演 Stop, Bo! / I can't hear you! / We can ALL hear it!，演完交換角色。"],
      ["Day 5","做小測驗，再聊一聊：自己聽不到，別人就聽不到嗎？不是自己的東西，想要時可以怎麼做？最後切到 Challenge 版由大人唸。"]]
  });
})();
