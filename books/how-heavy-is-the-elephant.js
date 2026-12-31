/* 書本資料：How Heavy Is the Elephant?（曹沖秤象，出自《三國志・魏書》，公有領域；文字與插圖為原創改寫，西瓜船的線索和結尾噴水為原創）
   插圖：古裝人物＋墨線淡彩。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'how-heavy-is-the-elephant',
    title: 'How Heavy Is the Elephant?',
    titleZh: '曹沖秤象',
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
      const page = (bg, g) => { const id = 'chong' + (++uid); return `<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><defs><clipPath id="${id}"><rect width="400" height="260"/></clipPath></defs><g clip-path="url(#${id})"><rect width="400" height="260" fill="${bg}"/>${ink(g.join(''))}${PAPER}</g></svg>`; };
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
        const by = y - (brow > 3 ? 12 : 11), t = { worry: [-3, 3], sad: [-3, 3], strain: [4, -3], wow: [-3, -3] }[fc] || [0, 0];
        const brows = `<path d="M${-e - 7} ${by - t[0]} L${-e + 6} ${by - t[1]} M${e + 7} ${by - t[0]} L${e - 6} ${by - t[1]}" fill="none" stroke-width="${brow}"/>`;
        const op = (k) => `<path d="M-6 ${m - 2} h12 q0 ${f1(4 + k * 8)} -6 ${f1(4 + k * 8)} q-6 0 -6 -${f1(4 + k * 8)}z" fill="#a24a3f"/>`;
        const mouth = o.talk > .05 ? op(o.talk) : { happy: op(.55), wow: `<ellipse cx="0" cy="${m + 2}" rx="5" ry="6" fill="#a24a3f"/>`, worry: `<path d="M-6 ${m + 2} q6 -6 12 0" fill="none"/>`, sad: `<path d="M-6 ${m + 2} q6 -6 12 0" fill="none"/>`, strain: `<path d="M-7 ${m - 1} h14 v6 h-14z M0 ${m - 1} v6" fill="#fff" stroke-width="1.3"/>`, think: `<path d="M-3 ${m + 1} h8" fill="none" stroke-width="2"/>` }[fc] || `<path d="M-6 ${m} q6 5 12 0" fill="none" stroke-width="2"/>`;
        return eyes + brows + mouth; };
      const cheek = (e, y, r = 5) => `<ellipse cx="${-e}" cy="${y}" rx="${r}" ry="${r * .62}" fill="#ee8674" opacity=".45"/><ellipse cx="${e}" cy="${y}" rx="${r}" ry="${r * .62}" fill="#ee8674" opacity=".45"/>`;
      const tilt = (a, y, g) => a ? `<g transform="rotate(${f1(a)} 0 ${y})">${g}</g>` : g;
      /* 曹沖：五、六歲，頭頂一個小髻綁金帶、厚瀏海，朱紅短衣、玉佩 */
      const CR = '#dd6a4c', CR2 = '#c65a40', GD = '#efc35a';
      const chongHead = (o = {}) => L(`<path d="M5 -112 q16 -7 22 3 q-9 0 -20 4z M-5 -112 q-14 -9 -21 -1 q9 1 18 5z" fill="${GD}"/><ellipse cx="0" cy="-116" rx="10" ry="10" fill="${HR}"/><rect x="-8" y="-111" width="16" height="6" rx="3" fill="${GD}"/><circle cx="-30" cy="-76" r="5.5" fill="${SK}"/><circle cx="30" cy="-76" r="5.5" fill="${SK}"/><path d="M-30 -80 Q-30 -107 0 -107 Q30 -107 30 -80 Q30 -50 0 -50 Q-30 -50 -30 -80z" fill="${SK}"/><path d="M-31 -76 Q-34 -109 0 -109 Q34 -109 31 -76 Q28 -83 26 -89 Q18 -84 12 -90 Q4 -84 -3 -90 Q-11 -84 -18 -89 Q-24 -85 -26 -88 Q-28 -82 -31 -76z" fill="${HR}"/>`) + cheek(19, -65) + L(face(o, 12, -75, -62, 0));
      const chong = (x, y, s = 1, dir = 1, o = {}) => G(x, y, s, dir, o.lean, L((o.sit ? `<path d="M-4 -18 H18 Q28 -18 28 -8 V6 H17 V-4 H-6z" fill="#7a6a9c"/>` + shoe(22, 12) : `<rect x="-12" y="-20" width="24" height="${o.ph == null ? 16 : 12}" fill="#7a6a9c"/>` + feet(o.ph, 8)) + arm(-13, -41, o.b ?? -110, 15, CR2, 6, o.holdB) + `<path d="M-22 -12 Q-21 -50 0 -52 Q21 -50 22 -12 Q0 -7 -22 -12z" fill="${CR}"/><path d="M-9 -51 L3 -35 L11 -50" fill="#fff8e8"/><path d="M-21 -27 Q0 -23 21 -27" stroke="${GD}" stroke-width="5" fill="none"/><path d="M7 -25 v7" fill="none"/><circle cx="7" cy="-14" r="4.2" fill="#9ccfae"/>`) + tilt(o.tilt, -52, chongHead(o)) + L(arm(13, -41, o.a ?? -70, 16, CR, 6, o.hold)));
      /* 大人：k = cao 曹操（紫袍黑長鬚高冠）／guard 衛兵（綠背心頭盔）／min 大臣（赭黃袍白鬍）／farmer 農夫（斗笠） */
      const KIT = { cao: ['#7a5c93', '#66497e', GD, 34], guard: ['#7f9a6b', '#e9d9b4', '#8a5b3c', 26], min: ['#c99a4e', '#b3853d', '#5d6f86', 28], farmer: ['#c2a883', '#ab916c', '#6f7f5c', 25] };
      const headOf = (k, o = {}) => { const c = KIT[k], hr = k === 'min' ? '#e6e2da' : '#38303a';
        const base = `<circle cx="-32" cy="-108" r="6.5" fill="${SK}"/><circle cx="32" cy="-108" r="6.5" fill="${SK}"/><path d="M-32 -114 Q-32 -146 0 -146 Q32 -146 32 -114 Q32 -76 0 -74 Q-32 -76 -32 -114z" fill="${SK}"/>`;
        const side = `<path d="M-33 -112 Q-35 -148 0 -149 Q35 -148 33 -112 L27 -128 Q0 -138 -27 -128z" fill="${hr}"/>`;
        const top = { cao: side + `<path d="M-20 -140 L-15 -172 H13 L24 -140 Q2 -148 -20 -140z" fill="#3f3a4e"/><path d="M-23 -138 Q0 -148 27 -138 L26 -131 Q0 -141 -22 -131z" fill="${GD}"/><path d="M-32 -154 H34" stroke-width="3.2" stroke="${GD}"/><circle cx="1" cy="-157" r="4.6" fill="#c9604a"/>`,
          guard: `<path d="M-35 -110 Q-38 -152 0 -154 Q38 -152 35 -110 L28 -126 Q0 -134 -28 -126z" fill="#8f98a4"/><path d="M-34 -124 Q0 -136 34 -124 L34 -131 Q0 -143 -34 -131z" fill="#b5803f"/><path d="M-6 -152 L-2 -166 H2 L6 -152z" fill="#b5803f"/><path d="M0 -166 Q14 -176 26 -164 Q30 -156 26 -148 Q18 -158 0 -160z" fill="#c9604a"/>`,
          min: side + `<path d="M-31 -130 Q-30 -160 0 -160 Q30 -160 31 -130 Q0 -141 -31 -130z" fill="#465066"/><path d="M-31 -136 q-19 -3 -27 7 q15 5 28 0z M31 -136 q19 -3 27 7 q-15 5 -28 0z" fill="#465066"/>`,
          farmer: side + `<path d="M-52 -124 Q-22 -140 0 -166 Q22 -140 52 -124 Q0 -140 -52 -124z" fill="#e3c27a"/><path d="M-30 -132 L0 -164 M30 -132 L0 -164 M-10 -136 L0 -164 M10 -136 L0 -164" fill="none" stroke-width="1" opacity=".6"/>` }[k];
        const beard = { cao: `<path d="M-28 -100 Q-22 -88 -11 -92 Q0 -96 11 -92 Q22 -88 28 -100 Q32 -74 15 -58 Q4 -48 0 -38 Q-4 -48 -15 -58 Q-32 -74 -28 -100z" fill="${hr}"/><ellipse cx="0" cy="-85" rx="10" ry="7" fill="${SK}" stroke="none"/>`,
          min: `<path d="M-16 -80 Q0 -70 16 -80 Q14 -50 0 -36 Q-14 -50 -16 -80z" fill="${hr}"/>`, guard: '', farmer: `<path d="M-6 -75 Q0 -62 6 -75z" fill="${hr}"/>` }[k];
        const mus = { cao: `<path d="M-2 -95 Q-10 -100 -18 -92 M2 -95 Q10 -100 18 -92" stroke="${hr}" stroke-width="4.4" fill="none"/>`, min: `<path d="M-2 -93 Q-10 -98 -20 -86 M2 -93 Q10 -98 20 -86" stroke="#cfcac0" stroke-width="4.4" fill="none"/>`, guard: '', farmer: '' }[k];
        return L(base) + cheek(22, -98, 6) + L(beard + top + mus + `<path d="M1 -106 q5 6 -2 7" fill="none"/>` + face(o, 12, -112, -87, k === 'cao' ? 4 : k === 'guard' ? 3.4 : 2.6)); };
      const adult = (k, x, y, s = 1, dir = 1, o = {}) => { const [c, c2, bl, w] = KIT[k], long = k === 'cao' || k === 'min', hem = long ? -5 : -19;
        const body = `<path d="M-${w} ${hem} Q-${w - 2} -60 -16 -74 Q0 -79 16 -74 Q${w - 2} -60 ${w} ${hem} Q0 ${hem + 6} -${w} ${hem}z" fill="${c}"/>` + (long ? `<path d="M-${w} ${hem} Q0 ${hem + 6} ${w} ${hem} L${w - 1} ${hem - 8} Q0 ${hem - 2} -${w - 1} ${hem - 8}z" fill="${bl}"/>` : '') + `<path d="M-10 -76 L2 -54 L12 -75" fill="#fff8e8"/>` + (k === 'guard' ? `<path d="M-23 -52 Q0 -46 23 -52 M-13 -36 v10 M0 -34 v10 M13 -36 v10" fill="none" stroke-width="1.2"/>` : '') + `<path d="M-${w - 3} -40 Q0 -34 ${w - 3} -40" stroke="${bl}" stroke-width="6" fill="none"/>`;
        return G(x, y, s, dir, o.lean, L((long ? '' : `<rect x="-15" y="-24" width="30" height="${o.ph == null ? 18 : 12}" fill="#7d7468"/>`) + feet(o.ph, 10) + arm(-18, -62, o.b ?? -110, 26, c2, long ? 9 : 7, o.holdB) + body) + tilt(o.tilt, -74, headOf(k, o)) + L(arm(18, -62, o.a ?? -70, 26, k === 'guard' ? c2 : c, long ? 9 : 7, o.hold))); };
      const cao = (...a) => adult('cao', ...a), guard = (...a) => adult('guard', ...a), minister = (...a) => adult('min', ...a), farmer = (...a) => adult('farmer', ...a);
      /* 大象：朝右，腳底在 (x,y)。o.ph 走路、o.ta 鼻根角度（度，向下為負）、o.tb 鼻子彎度、o.tc 鼻尖再彎、o.ear 0~1、o.shut、o.face */
      const EG = '#a9b4c2', EG2 = '#93a0b1', EP = '#e9b9b0';
      const trunk = (o = {}) => { let a = (o.ta ?? -62) * Math.PI / 180, x = 86, y = -86; const n = 11, u = [], d = []; const b = (o.tb ?? -30) * Math.PI / 180 / n, c = (o.tc ?? 70) * Math.PI / 180 / n;
        for (let i = 0; i <= n; i++) { const w = 12.5 - i * .72, px = Math.sin(a), py = Math.cos(a); u.push([x - px * w, y - py * w]); d.push([x + px * w, y + py * w]); if (i < n) { x += Math.cos(a) * 7.4; y -= Math.sin(a) * 7.4; a += b + (i > 5 ? c * 2 : 0); } }
        return { d: 'M' + [...u, ...d.reverse()].map((p) => p.map(f1).join(' ')).join('L') + 'z', tip: [x, y], a, u, lo: d }; };
      const elephant = (x, y, s = 1, dir = 1, o = {}) => { const T = trunk(o), ph = o.ph, leg = (lx, k, c) => { const m = ph == null ? 0 : Math.sin(ph + k), up = ph == null ? 0 : Math.max(0, Math.cos(ph + k)) * 5; return `<g transform="translate(${lx} -44) rotate(${f1(-m * 13)})"><path d="M-13 -8 V${f1(40 - up)} Q-13 ${f1(44 - up)} -8 ${f1(44 - up)} H9 Q14 ${f1(44 - up)} 13 ${f1(39 - up)} V-8z" fill="${c}"/><path d="M-8 ${f1(43 - up)} q2 -6 5 0 M0 ${f1(43 - up)} q3 -6 6 0" fill="none" stroke-width="1.2"/></g>`; };
        const e = o.ear || 0, bob = ph == null ? 0 : Math.abs(Math.sin(ph)) * 2, fx = o.face || 'smile';
        const wr = T.u.slice(2, -2).filter((_, i) => i % 2 === 0).map((p, i) => { const q = T.lo[T.lo.length - 1 - (2 + i * 2)]; return `M${f1(p[0])} ${f1(p[1])}L${f1(p[0] + (q[0] - p[0]) * .4)} ${f1(p[1] + (q[1] - p[1]) * .4)}`; }).join('');
        const eye = o.shut || fx === 'happy' ? `<path d="M68 -92 q5 ${o.shut ? 4 : -7} 10 0" fill="none" stroke-width="2.6"/>` : fx === 'worry' ? `<circle cx="73" cy="-93" r="5.6" fill="#fff"/><circle cx="74" cy="-93" r="2.7" fill="${K}"/><path d="M66 -101 l10 -4" fill="none" stroke-width="2.4"/>` : `<circle cx="73" cy="-93" r="3.6" fill="${K}"/><circle cx="74.4" cy="-94.4" r="1.2" fill="#fff" stroke="none"/><path d="M67 -101 q5 -4 10 -1" fill="none" stroke-width="1.8"/>`;
        return G(x, y, s, dir, o.lean, L(`<path d="M-62 -84 Q-80 -72 ${f1(-78 + (o.tail || 0) * 8)} -46" fill="none" stroke-width="4"/><path d="M${f1(-78 + (o.tail || 0) * 8)} -48 q-7 6 -5 15 q9 -3 9 -14z" fill="${HR}"/>`) + L(leg(-28, Math.PI, EG2) + leg(36, 0, EG2) + `<g transform="translate(0 ${f1(-bob)})"><path d="M-64 -70 Q-64 -118 -8 -120 Q40 -122 56 -96 Q64 -66 46 -40 Q0 -26 -48 -40 Q-64 -52 -64 -70z" fill="${EG}"/></g>` + leg(-46, 0, EG) + leg(20, Math.PI, EG))
          + `<g transform="translate(0 ${f1(-bob)})">` + (o.bare ? '' : L(`<path d="M-42 -116 Q-14 -123 14 -120 Q20 -92 17 -66 Q-12 -58 -42 -66 Q-46 -92 -42 -116z" fill="#c9604a"/><path d="M-43 -76 Q-12 -68 18 -76 L17 -66 Q-12 -58 -42 -66z" fill="${GD}"/><circle cx="-13" cy="-96" r="9" fill="${GD}"/><circle cx="-13" cy="-96" r="3.6" fill="#c9604a"/>`)) + tilt(o.tilt, -84, L(`<path d="${T.d}" fill="${EG}"/><path d="M34 -98 Q36 -130 66 -130 Q96 -128 98 -96 Q98 -68 74 -62 Q42 -62 34 -98z" fill="${EG}"/><path d="${wr}" fill="none" stroke-width="1.1" opacity=".55"/><path d="M80 -70 q4 12 20 12 q-6 -7 -6 -16z" fill="#fffaf0"/><path d="M70 -66 q6 5 12 2" fill="none"/>` + eye) + `<ellipse cx="66" cy="-80" rx="7" ry="4.5" fill="${EP}" opacity=".9"/>`
          + `<g transform="translate(50 -104) rotate(${f1(e * 16)}) scale(${f1(1 + e * .1)} 1)">${L(`<path d="M4 -10 Q-24 -22 -34 4 Q-40 34 -20 48 Q0 46 6 22 Q10 6 4 -10z" fill="${EG2}"/><path d="M-2 -2 Q-20 -8 -26 8 Q-28 28 -17 38 Q-4 32 -1 16z" fill="${EP}" stroke-width="1"/>`)}</g>`) + `</g>`); };
      /* 石頭、西瓜 */
      const RC = ['#b9b4a8', '#a7a59c', '#c6bfae', '#9d9f9c'];
      const rock = (x, y, r, i = 0) => L(`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${i * 47 % 40 - 20})"><path d="M${f1(-r)} ${f1(r * .3)} Q${f1(-r * 1.1)} ${f1(-r * .6)} ${f1(-r * .3)} ${f1(-r * .85)} Q${f1(r * .7)} ${f1(-r)} ${f1(r)} ${f1(-r * .1)} Q${f1(r * 1.05)} ${f1(r * .75)} ${f1(r * .2)} ${f1(r * .8)} Q${f1(-r * .7)} ${f1(r * .9)} ${f1(-r)} ${f1(r * .3)}z" fill="${RC[i % 4]}"/><path d="M${f1(-r * .45)} ${f1(-r * .35)} q${f1(r * .3)} ${f1(-r * .25)} ${f1(r * .6)} ${f1(-r * .1)}" fill="none" stroke-width="1.1" opacity=".6"/></g>`, 1.5);
      const PILE = [[-52, -8], [-30, -9], [-7, -8], [16, -9], [39, -8], [60, -7], [-41, -25], [-18, -26], [5, -25], [28, -26], [48, -23], [-29, -42], [-6, -43], [17, -42], [6, -58]];
      const pile = (x, y, n = 15, s = 1) => G(x, y, s, 1, 0, PILE.slice(0, n).map((p, i) => rock(p[0], p[1], 13 + i % 3, i)).join(''));
      const melon = (x, y, r = 13, a = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a})">${L(`<ellipse cx="0" cy="0" rx="${r}" ry="${r * .82}" fill="#8db36a"/><path d="M${-r * .5} ${-r * .66} q${-r * .35} ${r * .66} 0 ${r * 1.32} M0 ${-r * .8} v${r * 1.6} M${r * .5} ${-r * .66} q${r * .35} ${r * .66} 0 ${r * 1.32}" fill="none" stroke="#4f7a45" stroke-width="2.2"/>`, 1.5)}</g>`;
      /* 船：甲板中心在 (x,y)。back 先畫、放完貨再畫 hull */
      const boatBack = (x, y, s = 1) => G(x, y, s, 1, 0, L(`<path d="M-104 -22 Q-60 -6 0 -6 Q60 -6 104 -22 L88 4 H-88z" fill="#9a7450"/>`));
      const boatHull = (x, y, s = 1) => G(x, y, s, 1, 0, L(`<path d="M-104 -22 Q-64 0 0 0 Q64 0 104 -22 Q98 22 72 44 H-72 Q-98 22 -104 -22z" fill="#c39363"/><path d="M-98 -2 Q-60 17 0 17 Q60 17 98 -2 M-88 17 Q-50 31 0 31 Q50 31 88 17" fill="none" stroke-width="1.2" opacity=".55"/><path d="M-104 -22 Q-64 0 0 0 Q64 0 104 -22 L103 -14 Q62 7 0 7 Q-62 7 -103 -14z" fill="#a87a4e"/>`));
      const line = (x, y, k = 1, w = 92) => `<path d="M${f1(x - w / 2)} ${f1(y)} H${f1(x - w / 2 + w * k)}" stroke="#d23f36" stroke-width="5" stroke-linecap="round" fill="none"/>`;
      const plank = (x1, y1, x2, y2) => L(`<path d="M${x1} ${y1} L${x2} ${y2} V${y2 + 7} L${x1} ${y1 + 7}z" fill="#d2a876"/>`);
      /* 前景的水：水面在 y，半透明，讓船吃水看得出來 */
      const water = (y = 200, t = 0, x0 = 96) => { let d = `M${x0} ${y}`; for (let x = x0; x <= 410; x += 6) d += `L${x} ${f1(y + Math.sin(x * .11 + t * 2.4) * 1.5)}`; const w = (yy, k) => { let s = ''; for (let i = 0; i < 7; i++) { const x = x0 + 14 + ((i * 53 + k * 21 + t * 7) % (400 - x0)); s += `M${f1(x)} ${yy} q5 -4 10 0 q5 4 10 0`; } return s; };
        return `<path d="${d}L410 300L${x0} 300z" fill="#8fc0c4" opacity=".8"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2.2" opacity=".85"/><path d="${w(y + 16, 0)}${w(y + 32, 1)}${w(y + 52, 2)}" fill="none" stroke="#5f9aa3" stroke-width="1.5" stroke-linecap="round" opacity=".65"/>`; };
      const drops = (x, y, n, s = 1, k = 0) => Array.from({ length: n }, (_, i) => { const a = -2.6 + i / (n - 1) * 2.1, r = (15 + (i * 7 % 9) + k * 12) * s; return `<path transform="translate(${f1(x + Math.cos(a) * r * 1.2)} ${f1(y + Math.sin(a) * r)}) scale(${s})" d="M0 -6 Q5 1 0 5 Q-5 1 0 -6z" fill="#8fc6d2" stroke="${K}" stroke-width="1.2"/>`; }).join('');
      /* 秤：大木秤（壞掉的角度 br）、小秤 */
      const bigScale = (x, y, s = 1, br = 0, r = 0) => G(x, y, s, 1, 0, L(`<path d="M-5 0 L-3 -150 H5 L7 0z" fill="#a87a4e"/><path d="M-26 0 L0 -44 L28 0" fill="none" stroke-width="6" stroke="#8a6240"/><g transform="translate(0 -146) rotate(${r})"><g transform="rotate(${-br})"><path d="M-96 -5 H2 V5 H-96z" fill="#c39363"/></g><g transform="rotate(${br * .9})"><path d="M-2 -5 H92 V5 H-2z" fill="#c39363"/></g></g><circle cx="1" cy="-146" r="8" fill="${GD}"/>`));
      const pan = (x, y, len, w, inner = '') => L(`<path d="M${x} ${y} L${x - w} ${y + len} M${x} ${y} L${x + w} ${y + len}" fill="none" stroke-width="1.5"/>`) + inner + L(`<path d="M${x - w - 4} ${y + len} H${x + w + 4} Q${x + w - 6} ${y + len + 15} ${x} ${y + len + 15} Q${x - w + 6} ${y + len + 15} ${x - w - 4} ${y + len}z" fill="${GD}"/>`);
      const steel = (x, y, s = 1, r = 0, inner = '', w = 0) => { const a = r * Math.PI / 180, L1 = 46, R1 = 58 + w; return G(x, y, s, 1, 0, L(`<path d="M-4 0 L-3 -108 H3 L4 0z" fill="#a87a4e"/><path d="M-26 0 H26 L18 -9 H-18z" fill="#8a6240"/>`) + pan(-L1 * Math.cos(a), -104 - L1 * Math.sin(a), 46, 24, inner) + L(`<path d="M${f1(R1 * Math.cos(a))} ${f1(-104 + R1 * Math.sin(a))} v16" fill="none"/><path d="M${f1(R1 * Math.cos(a) - 8)} ${f1(-88 + R1 * Math.sin(a))} h16 l3 18 h-22z" fill="#7b8794"/><g transform="translate(0 -104) rotate(${f1(r)})"><rect x="-52" y="-3.5" width="138" height="7" rx="3" fill="#c39363"/><path d="M14 -2 v4 M26 -2 v4 M38 -2 v4 M50 -2 v4 M62 -2 v4 M74 -2 v4" stroke-width="1.3" fill="none"/></g><circle cx="0" cy="-104" r="5" fill="${GD}"/>`)); };
      /* 毛筆：握在 (x,y)，筆尖朝右 */
      const brush = (x, y, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r})">${L(`<rect x="-16" y="-2.6" width="50" height="5.2" rx="2" fill="#a5714c"/><path d="M34 -5 Q46 -5 54 1 Q44 6 34 5z" fill="#d23f36"/>`, 1.4)}</g>`;
      const gong = (x, y, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r})">${L(`<path d="M0 0 V14" fill="none" stroke="#c9604a" stroke-width="2.6"/><circle cx="0" cy="28" r="16" fill="${GD}"/><circle cx="0" cy="28" r="7" fill="#dba83d"/>`)}</g>`;
      const ribbon = (x, y, s = 1) => G(x, y, s, 1, 0, L(`<path d="M0 0 Q-20 -18 -26 -4 Q-24 8 0 0 Q20 -18 26 -4 Q24 8 0 0z" fill="#c9604a"/><path d="M0 0 L-10 20 L0 15 L10 20z" fill="#c9604a"/><circle cx="0" cy="0" r="5" fill="${GD}"/>`));
      const shadow = (x, y, w) => `<path d="M${x - w} ${y} Q${x} ${y - w * .16} ${x + w} ${y} Q${x} ${y + w * .16} ${x - w} ${y}z" fill="#5b4a2a" opacity=".17"/>`;
      /* 背景（畫到 y=290，影片往上移 54 也夠用） */
      const roof = (x, y, w, h = 20) => L(`<path d="M${x - w / 2 - 20} ${y + 4} Q${x - w / 2} ${y - 2} ${x - w / 2 + 10} ${y - h} H${x + w / 2 - 10} Q${x + w / 2} ${y - 2} ${x + w / 2 + 20} ${y + 4}z" fill="#7f8c9e"/><path d="M${x - w / 2 + 6} ${y - h * .38} H${x + w / 2 - 6}" fill="none" stroke-width="1" opacity=".5"/>`);
      const courtBg = (m) => [`<rect x="-8" y="-8" width="416" height="300" fill="${SKY[m][0]}"/>`, hills(m),
        L(`<rect x="-12" y="124" width="424" height="72" fill="#fbf1dc"/><path d="M-12 178 H412 V196 H-12z" fill="#d9c7a4"/>`) + L(`<path d="M-14 126 V112 H414 V126z" fill="#7f8c9e"/><path d="M-14 119 H414" fill="none" stroke-width="1" opacity=".5"/>`),
        `<path d="M-8 196 H408 V292 H-8z" fill="#eadfc3"/>` + `<path d="M-8 214 H408 M-8 238 H408 M-8 266 H408 M40 196 L20 214 M130 196 L120 214 M220 196 V214 M310 196 L320 214 M76 214 L58 238 M176 214 L170 238 M280 214 L288 238 M370 214 L388 238 M20 238 L-6 266 M120 238 L106 266 M230 238 L232 266 M330 238 L348 266" stroke="#c9b88f" stroke-width="1.2" fill="none"/>`].join('');
      const streetBg = (m) => [`<rect x="-8" y="-8" width="416" height="300" fill="${SKY[m][0]}"/>`, hills(m), L(`<path d="M-12 118 h8 v-10 h16 v10 h14 v-10 h16 v10 h14 v-10 h16 v10 H92 V202 H-12z" fill="#e2d3b3"/><path d="M92 202 V88 H226 V202z" fill="#d6c5a2"/><path d="M118 202 V150 Q118 122 159 122 Q200 122 200 150 V202z" fill="#5f5a66"/>`), roof(159, 88, 142, 24), L(`<path d="M226 202 V118 h10 v-10 h16 v10 h14 v-10 h16 v10 h14 v-10 h16 v10 h14 v-10 h16 v10 h14 v-10 h16 v10 h20 V202z" fill="#e2d3b3"/>`), `<path d="M-8 200 Q200 192 408 200 V292 H-8z" fill="${SKY[m][3]}"/><path d="M-8 214 Q200 204 408 214 V292 H-8z" fill="#f3e7c8"/>`].join('');
      const riverBg = (m) => [`<rect x="-8" y="-8" width="416" height="300" fill="${SKY[m][0]}"/>`, hills(m), `<path d="M-8 164 Q200 154 408 164 V200 H-8z" fill="${SKY[m][3]}"/><path d="M-8 178 Q200 172 408 178 V292 H-8z" fill="${{ day: '#a9d0cf', dusk: '#c9b9a6', gold: '#b9d2c0' }[m]}"/><path d="M150 188 q6 -4 12 0 q6 4 12 0 M250 184 q6 -4 12 0 M340 190 q6 -4 12 0 q6 4 12 0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/>`].join('');
      const bank = (m, w = 116) => L(`<path d="M-12 198 Q${w * .5} 191 ${w} 200 Q${w + 9} 206 ${w + 2} 224 Q${w - 4} 250 ${w - 10} 300 H-12z" fill="${SKY[m][4]}"/>`) + `<path d="M12 226 q4 -7 7 0 M44 244 q4 -7 7 0 M78 222 q4 -7 7 0" fill="none" stroke="#7f9456" stroke-width="1.6"/>`;
      const reed = (x, y, s = 1, r = 0) => G(x, y, s, 1, r, L(`<path d="M-6 0 Q-9 -26 -14 -40 M0 0 V-50 M6 0 Q9 -24 13 -36" fill="none" stroke="#7f9456" stroke-width="3"/><rect x="-3.4" y="-66" width="7" height="20" rx="3.5" fill="#a5714c"/>`, 1.4));
      const spray = (x1, y1, x2, y2, h, k = 1, t = 0) => { let s = ''; for (let i = 0; i < 44; i++) { const u = (i * .618 + t * .9) % 1; if (u > k) continue; const e = Math.sin(i * 12.9898) * 43758.5 % 1, x = x1 + (x2 - x1) * u * (1 + e * .16), y = y1 + (y2 - y1) * u - Math.sin(u * Math.PI) * h * (1 + e * .45) + e * u * 5, z = .55 + u * .55 + (i % 3) * .12; s += `<path transform="translate(${f1(x)} ${f1(y)}) scale(${z.toFixed(2)})" d="M0 -6 Q5 1 0 5 Q-5 1 0 -6z" fill="${i % 3 ? '#8fc6d2' : '#c3e4ea'}" stroke="${K}" stroke-width="1.3"/>`; } return s; };
      return { SKY, ink, PAPER, INK: L, scn: (...g) => page('#f7f0df', g), courtBg, streetBg, riverBg, bank, water, reed, inkTree: tree, grass, shine, idea, q, sun, chong, chongHead, cao, guard, minister, farmer, headOf, elephant, trunkTip: (o) => trunk(o).tip, rock, pile, PILE, melon, boatBack, boatHull, line, plank, drops, bigScale, pan, steel, gong, brush, ribbon, shadow, spray };
    })(),
    pics: {"elephant":"🐘","gift":"🎁","heavy":"🏋️","lift":"💪","scale":"⚖️","river":"🏞️","boat":"🛶","idea":"💡","line":"➖","stones":"🪨","weighed":"⚖️","splash":"💦","guard":"💂","guards":"💂","father":"👨","melons":"🍉","farmer":"👨‍🌾","brush":"🖌️","crack":"💥","shower":"🚿","town":"🏯","house":"🏠","boy":"👦","thump":"👣","red":"🔴","water":"💧","happy":"😄","wow":"😮","up":"⬆️","down":"⬇️","thought":"💭","broke":"💥","big":"🐘","pushed":"🫸","street":"🛣️","high":"⬆️"},
    cover: A => A.scn(A.riverBg('day'), A.sun(52, 48), A.boatBack(262, 184, 1.06), A.elephant(252, 184, .98, 1, { ta: 25, tb: 50, tc: 60, face: 'happy', ear: .6 }), A.boatHull(262, 184, 1.06), A.line(206, 201, 1, 62), A.water(203), A.bank('day', 122), A.reed(20, 236, .9, -4), A.chong(92, 226, 1.12, 1, { face: 'happy', a: 8, b: -130, hold: (x, y) => A.brush(x, y, 6) })),
    cast: {
      c: { en: 'Chong', zh: '曹沖', color: 'light-dark(#b8452b,#f59a80)' },
      f: { en: 'Father', zh: '爸爸（曹操）', color: 'light-dark(#6a4a86,#c9a8e6)' },
      g: { en: 'Guards', zh: '衛兵', color: 'light-dark(#4d7038,#a9cf8e)' },
      m: { en: 'Wise old man', zh: '老先生', color: 'light-dark(#8f6312,#eec06a)' }
    },
    pages: [
      { art: A => A.scn(A.streetBg('day'), A.shadow(20, 240, 110), A.elephant(-14, 240, 1.42, 1, { ta: -20, tb: 40, tc: 60, ear: .3 }), A.shadow(246, 242, 26), A.guard(246, 242, .84, 1, { face: 'happy', a: -14, b: 150, hold: (x, y) => A.gong(x + 2, y) }), A.shadow(334, 244, 24), A.chong(334, 244, 1.08, -1, { face: 'wow', a: 60, b: 130 }), A.bubble(196, 30, 'Make way!')),
        e: [["g","Make way! Make way!"], ["n","Thump, thump! Something big came to town."]],
        c: [["g","Make way! Make way!"], ["n","shouted the guard. Thump, thump, thump! Something very big was coming down the street."]],
        z: "「讓路！讓路！」衛兵大喊。咚、咚、咚！有個好大好大的東西從街上走過來了。", ze: "「讓路！讓路！」咚、咚！有個好大的東西進城了。" },
      { art: A => A.scn(A.courtBg('day'), A.shadow(118, 240, 86), A.elephant(118, 240, 1.1, 1, { ta: 42, tb: 40, tc: 40, face: 'happy', ear: .5 }), A.ribbon(188, 98, .95), A.shadow(278, 244, 24), A.chong(278, 244, 1.05, -1, { face: 'happy', a: 70, b: 130 }), A.shadow(350, 238, 32), A.cao(350, 238, .88, -1, { face: 'wow', a: 20 }), A.bubble(262, 34, 'Wow!')),
        e: [["n","It was an elephant! It was a gift for Chong's father."], ["c","Wow! So big!"]],
        c: [["n","It was an elephant! It was a gift for Chong's father, the lord of the land."], ["c","Wow!"], ["n","said little Chong."], ["c","It is as big as a house!"]],
        z: "原來是一頭大象！這是送給曹沖爸爸的禮物，他是這片土地的主人。「哇！」小曹沖說，「牠跟房子一樣大！」", ze: "是一頭大象！這是送給曹沖爸爸的禮物。「哇！好大喔！」" },
      { art: A => A.scn(A.courtBg('day'), A.idea(136, 52, .92, 124, 90, A.elephant(125, 72, .34, 1, { bare: 1, ta: -30, tb: 30 }) + A.q(168, 48, .75)), A.shadow(98, 242, 34), A.cao(98, 242, .84, 1, { face: 'think', up: 1, a: 100, b: -120 }), A.shadow(196, 238, 28), A.minister(196, 238, .8, -1, { face: 'worry', a: 40, b: 140 }), A.shadow(274, 238, 24), A.guard(274, 238, .8, -1, { face: 'worry', a: 40, b: 140 }), A.shadow(348, 244, 22), A.chong(348, 244, 1, -1, { face: 'think', up: 1, a: 110 }), A.q(236, 84, .9), A.q(316, 100, .8)),
        e: [["f","How heavy is the elephant?"], ["n","asked Father."], ["n","Nobody knew."]],
        c: [["f","How heavy is this elephant?"], ["n","asked Father. The guards looked at the wise old man. The wise old man looked at the guards. Nobody knew!"]],
        z: "「這頭大象有多重呢？」爸爸問。衛兵看看聰明的老先生，聰明的老先生看看衛兵。沒有人知道！", ze: "「這頭大象有多重呢？」爸爸問。沒有人知道。" },
      { art: A => A.scn(A.courtBg('day'), A.shadow(156, 240, 84), A.guard(46, 242, .86, 1, { face: 'strain', lean: 16, a: 12, b: 0 }), A.elephant(158, 240, 1, 1, { ta: -8, tb: 12, tc: 0, face: 'smile' }), A.shadow(344, 244, 26), A.guard(346, 244, .86, -1, { face: 'strain', lean: -7, a: 26, b: 150 }), A.drops(40, 100, 4, .8), A.drops(352, 92, 4, .8), A.bubble(190, 18, 'One, two, three!')),
        e: [["g","Let us lift it! One, two, three!"], ["n","It was too heavy!"]],
        c: [["g","Let us lift it!"], ["n","said the guards."], ["g","One, two, three!"], ["n","They pushed. They pulled. Their faces turned red. It was too heavy!"]],
        z: "「我們把牠抬起來！」衛兵們說。「一、二、三！」他們推呀推，拉呀拉，臉都紅了。太重了！", ze: "「我們把牠抬起來！一、二、三！」太重了！" },
      { art: A => A.scn(A.courtBg('day'), A.bigScale(236, 226, .92, 26), A.pan(150, 118, 0, 0), A.shadow(104, 242, 86), A.INK('<path d="M14 236 H200 Q190 254 108 254 Q24 254 14 236z" fill="#efc35a"/>'), A.elephant(104, 238, .96, 1, { ta: -60, tb: 10, tc: 60, face: 'worry', ear: .6 }), A.shadow(336, 242, 28), A.minister(336, 242, .88, -1, { face: 'wow', a: 50, b: 140 }), A.bubble(238, 26, 'Crack!')),
        e: [["m","Let us make a big scale!"], ["n","Crack! It was too heavy!"]],
        c: [["m","Let us make a giant scale!"], ["n","said the wise old man. They worked all day. Crack! The scale broke. It was too heavy!"]],
        z: "「我們做一個好大好大的秤吧！」聰明的老先生說。他們做了一整天。啪！秤斷了。太重了！", ze: "「我們做一個大秤吧！」啪！太重了！" },
      { art: A => A.scn(A.riverBg('day'), A.boatBack(292, 184, .8), A.farmer(330, 186, .7, -1, { face: 'happy', a: 10, hold: (x, y) => A.melon(x + 8, y - 4, 13) }), A.melon(240, 176, 13), A.melon(264, 178, 13, 20), A.melon(290, 178, 13), A.melon(254, 160, 13, -10), A.melon(278, 160, 13), A.boatHull(292, 184, .8), A.water(200), A.bank('day', 126), A.reed(16, 240, .95, -5), A.reed(38, 252, .8, 4), A.shadow(82, 236, 26), A.chong(78, 222, 1.12, 1, { sit: 1, face: 'think', look: .9, a: 100, b: -100 })),
        e: [["n","Chong sat by the river. A farmer put melons in his boat."], ["n","The boat went down, down, down."]],
        c: [["n","Chong sat by the river and thought. Plop, plop! A farmer put big melons in his boat."], ["n","The boat went down, down, down in the water."]],
        z: "曹沖坐在河邊想呀想。撲通、撲通！農夫把大西瓜放上船，船在水裡往下沉、往下沉、再往下沉。", ze: "曹沖坐在河邊。農夫把西瓜放上船。船往下沉、往下沉、再往下沉。" },
      { art: A => A.scn(A.riverBg('day'), A.boatBack(286, 172, 1), A.boatHull(286, 172, 1), A.water(200), A.bank('day', 150), A.plank(120, 200, 214, 162), A.elephant(92, 206, .9, 1, { ta: -10, tb: 40, tc: 60, ph: .9, face: 'happy' }), A.chong(276, 172, .86, -1, { face: 'happy', a: 40, b: 150 }), A.bubble(204, 12, 'I have an idea!')),
        e: [["c","I have an idea!"], ["n","said Chong."], ["c","Elephant, please get in the boat."]],
        c: [["c","Father! I have an idea!"], ["n","said Chong."], ["c","Elephant, please get in the boat."], ["n","Step, step, step. The elephant walked into a big boat."]],
        z: "「爸爸，我有一個主意！」曹沖說。「大象，請你上船。」一步、一步、又一步，大象走上了大船。", ze: "「我有一個主意！」曹沖說。「大象，請你上船。」" },
      { art: A => A.scn(A.riverBg('day'), A.boatBack(262, 188, 1.02), A.elephant(250, 188, .9, 1, { ta: -52, tb: 10, tc: 90 }), A.boatHull(262, 188, 1.02), A.line(204, 200, .8, 66), A.water(203), A.bank('day', 124), A.reed(18, 244, .9, -4), A.shadow(88, 230, 26), A.chong(86, 230, 1.12, 1, { face: 'calm', lean: 5, a: -8, b: -140, hold: (x, y) => A.brush(x, y, 12) })),
        e: [["n","The boat went down, down, down."], ["n","Chong drew a red line at the water."]],
        c: [["n","The boat went down, down, down."], ["n","Chong took a brush. He drew a red line on the boat, right at the water."]],
        z: "船往下沉、往下沉、再往下沉。曹沖拿起筆，在水面的地方，在船身畫了一條紅線。", ze: "船往下沉、往下沉、再往下沉。曹沖在水面的地方畫了一條紅線。" },
      { art: A => A.scn(A.riverBg('day'), A.boatBack(290, 168, 1), A.boatHull(290, 168, 1), A.line(236, 180, 1, 64), A.water(202), A.INK('<path d="M352 150 V122 M352 118 l-8 10 M352 118 l8 10 M376 152 V130 M376 126 l-7 9 M376 126 l7 9" fill="none" stroke="#d23f36" stroke-width="3.4"/>'), A.bank('day', 164), A.elephant(98, 222, .82, -1, { ta: -66, tb: 10, tc: 90, ph: 1.1, face: 'happy' }), A.shadow(162, 244, 20), A.chong(162, 244, .96, 1, { face: 'happy', a: 40, b: 130 }), A.bubble(196, 38, 'Up, up, up!')),
        e: [["n","The elephant got out."], ["n","Up, up, up went the boat!"]],
        c: [["n","Then the elephant got out. Up, up, up went the boat!"], ["n","Now the red line was high above the water."]],
        z: "大象下了船。船往上浮、往上浮、再往上浮！現在，紅線高高的在水面上。", ze: "大象下了船。船往上浮、往上浮、再往上浮！" },
      { art: A => A.scn(A.riverBg('day'), A.boatBack(284, 187, 1), A.pile(280, 191, 14, 1), A.boatHull(284, 187, 1), A.line(230, 200, 1, 64), A.water(202), A.rock(252, 104, 13, 1), A.rock(226, 78, 12, 2), A.bank('day', 160), A.rock(20, 246, 13, 0), A.rock(44, 250, 12, 3), A.rock(32, 230, 12, 2), A.shadow(134, 236, 22), A.guard(134, 236, .84, 1, { face: 'strain', a: 40, b: 60, hold: (x, y) => A.rock(x + 6, y - 9, 14, 0) }), A.shadow(62, 246, 22), A.chong(66, 246, 1, 1, { face: 'happy', a: 50, b: -120 }), A.bubble(222, 18, 'Plop, plop!')),
        e: [["c","Now we need stones!"], ["n","Plop, plop, plop! Down went the boat, down to the red line."]],
        c: [["c","Now we need stones, lots of stones!"], ["n","Plop, plop, plop! The guards put stones in the boat."], ["n","Down, down, down it went, until the red line touched the water."]],
        z: "「現在我們需要石頭，好多好多石頭！」撲通、撲通、撲通！衛兵們把石頭放上船。船往下沉、往下沉、再往下沉，一直到紅線碰到水面。", ze: "「現在我們需要石頭！」撲通、撲通、撲通！船往下沉，沉到那條紅線。" },
      { art: A => A.scn(A.courtBg('gold'), A.shadow(180, 240, 40), A.steel(180, 238, 1.2, 0, A.rock(-46, -67, 15, 0)), A.pile(74, 252, 9, .66), A.shadow(42, 240, 24), A.guard(42, 238, .8, 1, { face: 'happy', a: 20, b: 40, hold: (x, y) => A.rock(x + 6, y - 6, 12, 2) }), A.shadow(306, 246, 22), A.chong(306, 246, 1.02, -1, { face: 'happy', a: 60 }), A.minister(366, 238, .8, -1, { face: 'wow', a: 30 }), A.bubble(210, 30, 'One by one!')),
        e: [["c","The stones are as heavy as the elephant!"], ["n","They weighed the stones, one by one."]],
        c: [["c","The stones are as heavy as the elephant!"], ["n","said Chong. So they weighed the stones, one by one, and added them all up."]],
        z: "「這些石頭和大象一樣重！」曹沖說。他們把石頭一顆一顆拿來秤，再全部加起來。", ze: "「這些石頭和大象一樣重！」他們把石頭一顆一顆拿來秤。" },
      { art: A => A.scn(A.riverBg('gold'), A.sun(46, 56, '#f0b36a'), A.bank('gold', 430), A.shadow(94, 242, 84), A.elephant(92, 242, 1, 1, { ta: 50, tb: -10, tc: -60, face: 'happy', ear: .8 }), A.spray(244, 100, 346, 118, 34, 1, 0), A.shadow(290, 246, 24), A.chong(284, 246, 1.02, -1, { face: 'happy', a: 60, b: 130 }), A.shadow(358, 240, 32), A.cao(358, 240, .84, -1, { face: 'happy', a: 40, b: 150 }), A.bubble(150, 26, 'Splash!')),
        e: [["f","Now we know! What a good idea!"], ["n","said Father."], ["n","The elephant was happy, too. Splash! The end."]],
        c: [["f","Now we know!"], ["n","said Father."], ["f","It was a big problem, but a small boy had a good idea!"], ["n","The happy elephant gave everyone a shower. Splash! The end."]],
        z: "「現在我們知道了！」爸爸說。「這是一個大問題，可是一個小男孩想到了好主意！」開心的大象幫大家沖了個澡。嘩啦！故事說完了。", ze: "「現在我們知道了！好棒的主意！」爸爸說。大象也好開心。嘩啦！故事說完了。" }
    ],
    dict: {
      "a": {"ipa":"/ə/","en":"one","zh":"一個"},
      "above": {"ipa":"/əˈbʌv/","en":"higher than","zh":"在……上方"},
      "added": {"ipa":"/ˈædɪd/","en":"put numbers together (past of add)","zh":"加起來"},
      "all": {"ipa":"/ɔːl/","en":"every one; every part (all day = the whole day)","zh":"全部、整個"},
      "an": {"ipa":"/æn/","en":"one (before a vowel sound)","zh":"一個"},
      "and": {"ipa":"/ænd/","en":"also; plus","zh":"和"},
      "are": {"ipa":"/ɑːr/","en":"a form of be","zh":"是"},
      "as": {"ipa":"/æz/","en":"the same (as heavy as = just the same weight)","zh":"和……一樣（as … as）"},
      "asked": {"ipa":"/æskt/","en":"said a question","zh":"問"},
      "at": {"ipa":"/æt/","en":"in a place","zh":"在"},
      "big": {"ipa":"/bɪɡ/","en":"not small","zh":"大的"},
      "boat": {"ipa":"/boʊt/","en":"you ride in it on water","zh":"船","k":1},
      "boy": {"ipa":"/bɔɪ/","en":"a child who will be a man","zh":"男孩"},
      "broke": {"ipa":"/broʊk/","en":"went into pieces (past of break)","zh":"斷了、壞了"},
      "brush": {"ipa":"/brʌʃ/","en":"a tool for painting or writing","zh":"毛筆、刷子"},
      "but": {"ipa":"/bʌt/","en":"a word that shows something different","zh":"但是"},
      "by": {"ipa":"/baɪ/","en":"next to; (one by one = one, then the next)","zh":"在……旁邊；（one by one）一個一個"},
      "came": {"ipa":"/keɪm/","en":"past of come","zh":"來了"},
      "chong": {"ipa":"/tʃʊŋ/","en":"the little boy's name","zh":"曹沖（男孩的名字）"},
      "chong's": {"ipa":"/tʃʊŋz/","en":"belonging to Chong","zh":"曹沖的"},
      "coming": {"ipa":"/ˈkʌmɪŋ/","en":"moving this way","zh":"正在過來"},
      "crack": {"ipa":"/kræk/","en":"the sound of something breaking","zh":"啪！（斷裂聲）"},
      "day": {"ipa":"/deɪ/","en":"the time from morning to night","zh":"一天、白天"},
      "down": {"ipa":"/daʊn/","en":"to a lower place","zh":"向下"},
      "drew": {"ipa":"/druː/","en":"made a line or picture (past of draw)","zh":"畫了"},
      "elephant": {"ipa":"/ˈelɪfənt/","en":"a very big gray animal with a long nose","zh":"大象","k":1},
      "end": {"ipa":"/end/","en":"the last part","zh":"結束"},
      "everyone": {"ipa":"/ˈevriwʌn/","en":"all the people","zh":"每個人、大家"},
      "faces": {"ipa":"/ˈfeɪsɪz/","en":"the fronts of heads","zh":"臉"},
      "farmer": {"ipa":"/ˈfɑːrmər/","en":"a person who grows food on a farm","zh":"農夫"},
      "father": {"ipa":"/ˈfɑːðər/","en":"dad","zh":"爸爸、父親"},
      "for": {"ipa":"/fɔːr/","en":"to give to someone","zh":"給"},
      "gave": {"ipa":"/ɡeɪv/","en":"handed or offered (past of give)","zh":"給了"},
      "get": {"ipa":"/ɡet/","en":"move into or out of (get in)","zh":"進入；（get in）上船"},
      "giant": {"ipa":"/ˈdʒaɪənt/","en":"very, very big","zh":"巨大的"},
      "gift": {"ipa":"/ɡɪft/","en":"a present","zh":"禮物","k":1},
      "good": {"ipa":"/ɡʊd/","en":"nice; fine","zh":"好的"},
      "got": {"ipa":"/ɡɑːt/","en":"moved out or in (past of get)","zh":"（got out）下來、出來"},
      "guard": {"ipa":"/ɡɑːrd/","en":"a person who keeps a place safe","zh":"衛兵"},
      "guards": {"ipa":"/ɡɑːrdz/","en":"people who keep a place safe","zh":"衛兵們"},
      "had": {"ipa":"/hæd/","en":"owned (past of have)","zh":"有（過去式）"},
      "happy": {"ipa":"/ˈhæpi/","en":"feeling good","zh":"開心的"},
      "have": {"ipa":"/hæv/","en":"own or hold","zh":"有"},
      "he": {"ipa":"/hiː/","en":"that boy or man","zh":"他"},
      "heavy": {"ipa":"/ˈhevi/","en":"hard to lift","zh":"重的","k":1},
      "high": {"ipa":"/haɪ/","en":"far up from the ground","zh":"高高的"},
      "his": {"ipa":"/hɪz/","en":"belonging to him","zh":"他的"},
      "house": {"ipa":"/haʊs/","en":"a building to live in","zh":"房子"},
      "how": {"ipa":"/haʊ/","en":"in what way","zh":"怎麼"},
      "i": {"ipa":"/aɪ/","en":"me","zh":"我"},
      "idea": {"ipa":"/aɪˈdiːə/","en":"a new thought or plan","zh":"主意、點子","k":1},
      "in": {"ipa":"/ɪn/","en":"inside","zh":"在……裡面"},
      "into": {"ipa":"/ˈɪntuː/","en":"to the inside","zh":"進入"},
      "is": {"ipa":"/ɪz/","en":"a form of be","zh":"是"},
      "it": {"ipa":"/ɪt/","en":"that thing","zh":"它"},
      "knew": {"ipa":"/nuː/","en":"past of know","zh":"知道了"},
      "know": {"ipa":"/noʊ/","en":"have it in your mind","zh":"知道"},
      "land": {"ipa":"/lænd/","en":"a country; the ground","zh":"國家、土地"},
      "let": {"ipa":"/let/","en":"(let us = a plan to do something together)","zh":"讓（let us：我們一起來）"},
      "lift": {"ipa":"/lɪft/","en":"move something up","zh":"抬起來","k":1},
      "line": {"ipa":"/laɪn/","en":"a long, thin mark","zh":"線","k":1},
      "little": {"ipa":"/ˈlɪtl/","en":"small","zh":"小小的"},
      "looked": {"ipa":"/lʊkt/","en":"used your eyes (past of look)","zh":"看"},
      "lord": {"ipa":"/lɔːrd/","en":"a man who rules a land","zh":"主公、領主"},
      "lots": {"ipa":"/lɑːts/","en":"a big amount (lots of)","zh":"很多"},
      "make": {"ipa":"/meɪk/","en":"put together or create","zh":"製作"},
      "man": {"ipa":"/mæn/","en":"a grown-up boy","zh":"男人"},
      "melons": {"ipa":"/ˈmelənz/","en":"big, round, sweet fruits","zh":"西瓜、瓜"},
      "need": {"ipa":"/niːd/","en":"must have","zh":"需要"},
      "nobody": {"ipa":"/ˈnoʊbɑːdi/","en":"no person","zh":"沒有人"},
      "now": {"ipa":"/naʊ/","en":"at this moment","zh":"現在"},
      "of": {"ipa":"/ʌv/","en":"a word that joins two things","zh":"……的"},
      "old": {"ipa":"/oʊld/","en":"not young","zh":"年老的"},
      "on": {"ipa":"/ɑːn/","en":"touching the side or top of","zh":"在……上面"},
      "one": {"ipa":"/wʌn/","en":"the number 1","zh":"一"},
      "out": {"ipa":"/aʊt/","en":"not in","zh":"出來"},
      "please": {"ipa":"/pliːz/","en":"a polite word when you ask","zh":"請"},
      "plop": {"ipa":"/plɑːp/","en":"the sound of something falling into a boat or water","zh":"撲通"},
      "problem": {"ipa":"/ˈprɑːbləm/","en":"trouble or worry","zh":"問題"},
      "pulled": {"ipa":"/pʊld/","en":"moved toward you","zh":"拉"},
      "pushed": {"ipa":"/pʊʃt/","en":"moved away from you","zh":"推"},
      "put": {"ipa":"/pʊt/","en":"placed (past of put)","zh":"放"},
      "red": {"ipa":"/red/","en":"the color of an apple","zh":"紅色的"},
      "right": {"ipa":"/raɪt/","en":"exactly","zh":"正好、就"},
      "river": {"ipa":"/ˈrɪvər/","en":"a long line of water that moves to the sea","zh":"河","k":1},
      "said": {"ipa":"/sed/","en":"past of say","zh":"說"},
      "sat": {"ipa":"/sæt/","en":"past of sit","zh":"坐下了"},
      "scale": {"ipa":"/skeɪl/","en":"a tool that tells how heavy things are","zh":"秤","k":1},
      "shouted": {"ipa":"/ˈʃaʊtɪd/","en":"said very loudly","zh":"大喊"},
      "shower": {"ipa":"/ˈʃaʊər/","en":"a lot of falling water","zh":"淋浴、灑水"},
      "small": {"ipa":"/smɔːl/","en":"not big","zh":"小的"},
      "so": {"ipa":"/soʊ/","en":"very; for this reason","zh":"好、非常；所以"},
      "something": {"ipa":"/ˈsʌmθɪŋ/","en":"a thing not named yet","zh":"某個東西"},
      "splash": {"ipa":"/splæʃ/","en":"the sound of water flying around","zh":"嘩啦（水花聲）","k":1},
      "step": {"ipa":"/step/","en":"one move of your foot","zh":"一步"},
      "stones": {"ipa":"/stoʊnz/","en":"small rocks","zh":"石頭","k":1},
      "street": {"ipa":"/striːt/","en":"a road in a town","zh":"街道"},
      "the": {"ipa":"/ðə/","en":"this one or that one","zh":"這個、那個"},
      "their": {"ipa":"/ðer/","en":"belonging to them","zh":"他們的"},
      "them": {"ipa":"/ðem/","en":"those people","zh":"他們"},
      "then": {"ipa":"/ðen/","en":"after that","zh":"然後"},
      "they": {"ipa":"/ðeɪ/","en":"those people","zh":"他們"},
      "this": {"ipa":"/ðɪs/","en":"the one here","zh":"這個"},
      "thought": {"ipa":"/θɔːt/","en":"had an idea in your mind (past of think)","zh":"心想、以為"},
      "three": {"ipa":"/θriː/","en":"the number 3","zh":"三"},
      "thump": {"ipa":"/θʌmp/","en":"a heavy, low sound, like big feet","zh":"咚（沉重的腳步聲）"},
      "to": {"ipa":"/tuː/","en":"toward","zh":"到、向"},
      "too": {"ipa":"/tuː/","en":"more than is okay; also","zh":"太；也"},
      "took": {"ipa":"/tʊk/","en":"got with a hand (past of take)","zh":"拿起"},
      "touched": {"ipa":"/tʌtʃt/","en":"came right up to (past of touch)","zh":"碰到"},
      "town": {"ipa":"/taʊn/","en":"a place with many houses and shops","zh":"城鎮"},
      "turned": {"ipa":"/tɜːrnd/","en":"changed","zh":"變成"},
      "two": {"ipa":"/tuː/","en":"the number 2","zh":"二"},
      "until": {"ipa":"/ənˈtɪl/","en":"up to the time when","zh":"直到"},
      "up": {"ipa":"/ʌp/","en":"to a higher place","zh":"向上"},
      "us": {"ipa":"/ʌs/","en":"you and me together","zh":"我們"},
      "very": {"ipa":"/ˈveri/","en":"really","zh":"非常"},
      "walked": {"ipa":"/wɔːkt/","en":"moved on feet (past of walk)","zh":"走了"},
      "was": {"ipa":"/wʌz/","en":"past of is","zh":"是（過去式）"},
      "water": {"ipa":"/ˈwɔːtər/","en":"what rivers are made of","zh":"水"},
      "way": {"ipa":"/weɪ/","en":"space to walk (make way = move aside)","zh":"路；（make way）讓路"},
      "we": {"ipa":"/wiː/","en":"you and I","zh":"我們"},
      "weighed": {"ipa":"/weɪd/","en":"found out how heavy something is (past of weigh)","zh":"秤重","k":1},
      "went": {"ipa":"/went/","en":"past of go","zh":"去了"},
      "what": {"ipa":"/wʌt/","en":"how very (What a good idea!)","zh":"多麼（感嘆）"},
      "wise": {"ipa":"/waɪz/","en":"knowing a lot","zh":"有智慧的"},
      "worked": {"ipa":"/wɜːrkt/","en":"did a job","zh":"工作"},
      "wow": {"ipa":"/waʊ/","en":"a word for a big surprise","zh":"哇"}
    },
    quiz: [["What was the gift?","禮物是什麼？",[["a boat","一艘船"],["an elephant","一頭大象"],["a melon","一顆西瓜"]],1],
      ["What did Father ask?","爸爸問了什麼？",[["How heavy is the elephant?","大象有多重？"],
      ["How old is the elephant?","大象幾歲？"],
      ["Where is the elephant?","大象在哪裡？"]],0],
      ["What did Chong draw on the boat?","曹沖在船上畫了什麼？",[["a big fish","一條大魚"],["an elephant","一頭大象"],["a red line","一條紅線"]],2],
      ["What did they put in the boat next?","接著他們把什麼放上船？",[["melons","西瓜"],["stones","石頭"],["guards","衛兵"]],1],
      ["Why did they weigh the stones?","他們為什麼要秤石頭？",[["The stones were as heavy as the elephant.","石頭和大象一樣重"],
      ["The stones were pretty.","石頭很漂亮"],
      ["The boat was lost.","船不見了"]],0]],
    plan: [["Day 1","大人唸、孩子聽。唸到第 5 頁先停下來猜一猜：不能抬、秤也斷了，你會怎麼辦？"],
      ["Day 2","按「Read the whole book」，孩子跟著唸重複句：It was too heavy! / Down, down, down! / Up, up, up!，邊唸邊蹲下、站起來。"],
      ["Day 3","孩子自己唸 Easy 版，不會的字點一下看字卡。拿家裡的東西玩 How heavy is ___?，用手掂一掂，說 It is heavy! 或 It is not heavy!"],
      ["Day 4","角色扮演：孩子當曹沖、大人當爸爸和衛兵。再做小實驗：碗浮在水盆裡當船，放玩具後在水面貼膠帶，拿出玩具、改放硬幣到膠帶的高度。（大人全程陪同）"],
      ["Day 5","做小測驗，再聊一聊：曹沖看到什麼，才想出好主意？最後切到 Challenge 版，由大人唸。"]]
  });
})();
