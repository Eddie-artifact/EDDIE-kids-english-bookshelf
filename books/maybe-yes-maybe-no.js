/* 書本資料：Maybe Yes, Maybe No（塞翁失馬，《淮南子》寓言，公有領域；文字與插圖為原創改寫，帽子上的小黃鳥、野馬 Moon、年輕人平安回家和小馬誕生為原創）
   插圖：古裝人物＋墨線淡彩。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'maybe-yes-maybe-no',
    title: 'Maybe Yes, Maybe No',
    titleZh: '塞翁失馬',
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
      const page = (bg, g) => { const id = 'mymn' + (++uid); return `<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><defs><clipPath id="${id}"><rect width="400" height="260"/></clipPath></defs><g clip-path="url(#${id})"><rect width="400" height="260" fill="${bg}"/>${ink(g.join(''))}${PAPER}</g></svg>`; };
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
      const WD = '#b07d55', WD2 = '#8f6243', FUR = '#fbf3e2';
      const bong = (x, y, t, r = 0, s = 1, c = '#d9603a') => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${s})"><text text-anchor="middle" x="0" y="0" font-family="Verdana,'DejaVu Sans',sans-serif" font-weight="700" font-size="26" fill="${c}" stroke="#fffdf5" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${t}</text></g>`;
      /* 小黃鳥：腳在 (x,y)，朝右。o.flap 0~1 張翅、o.open 張嘴 */
      const bird = (x, y, s = 1, dir = 1, o = {}) => G(x, y, s, dir, o.r, L(`<path d="M-10 -8 L-20 -13 L-18 -5z" fill="#e0a93a"/><path d="M-12 -8 Q-12 -20 1 -21 Q14 -20 13 -8 Q11 0 0 0 Q-10 0 -12 -8z" fill="#f8cf55"/><path d="${o.flap ? `M-6 -10 Q-16 ${f1(-14 - o.flap * 14)} -10 ${f1(-20 - o.flap * 12)} Q2 -18 4 -9z` : 'M-7 -11 Q-9 -2 2 -5 Q5 -8 3 -12z'}" fill="#e9b541"/><path d="${o.open ? 'M12 -15 L21 -18 L15 -12 L20 -8 L12 -9z' : 'M12 -15 L20 -12 L12 -9z'}" fill="#ec8a3c" stroke-width="1.2"/>`, 1.4) + `<circle cx="7" cy="-14" r="2" fill="${K}"/>`);
      /* 馬：朝右，蹄在 y。k：star 棗紅馬（額頭有星星）、moon 深藍野馬（淺色鬃毛）、foal 小馬。
         o.ph 跑步相位、o.rear 前腳抬起角度、o.neck／o.head 轉角、o.tail、o.shut、o.eye:'wow'、o.open、o.rope */
      const HC = { star: ['#c98556', '#ab6c43', '#f7e6c4', '#f3d2ae'], moon: ['#5c6b8c', '#495674', '#dfe5ee', '#8d9ab8'], foal: ['#a8815f', '#8d694b', '#f7e6c4', '#ecd2b0'] };
      const horse = (k, x, y, s = 1, dir = 1, o = {}) => { const [c, c2, mn, mz] = HC[k], re = o.rear || 0, fo = k === 'foal', ph = o.ph, sw = (d) => ph == null ? 0 : Math.sin(ph + d) * 27, up = ph == null ? 0 : Math.abs(Math.sin(ph)) * 5;
        const leg = (lx, a, col, bend = 0) => `<g transform="translate(${lx} -52) rotate(${f1(a)})">${bend ? `<path d="M-8 -6 L-7 24 H7 L9 -6z" fill="${col}"/><g transform="translate(0 22) rotate(${f1(bend)})"><path d="M-7 -4 L-5 24 H6 L7 -4z" fill="${col}"/><path d="M-6 22 h13 l2 9 h-16z" fill="#4a3f42"/></g>` : `<path d="M-9 -8 L-6 44 H7 L9 -8z" fill="${col}"/><path d="M-7 42 h15 l2 10 h-18z" fill="#4a3f42"/>`}</g>`;
        const fr = re ? 1 : 0, hn = `rotate(${f1((o.neck || 0) + re * .3)} 34 -76)`, hd = `rotate(${f1((o.head || 0) + re * .35)} 54 -132)`;
        const star = k === 'star' ? `<path d="M66 -149 L68.500 -144.500 L73 -143 L69 -140.500 L68.500 -136 L65 -139 L60.500 -138 L62.500 -142 L60.500 -146 L65 -145z" fill="#fffdf3"/>` : k === 'moon' ? `<path d="M68 -150 Q59 -147 62 -138 Q66 -135 70 -137 Q65 -142 68 -150z" fill="#fff3bd"/>` : `<path d="M66 -147 L69 -142 L66 -137 L63 -142z" fill="#fffdf3"/>`;
        const ey = o.shut ? L(`<path d="M69 -133 q5 -5 10 0" fill="none" stroke-width="2.4"/>`) : o.eye === 'wow' ? L(`<circle cx="74" cy="-134" r="6.6" fill="#fff"/>`, 1.4) + `<circle cx="75" cy="-134" r="3" fill="${K}"/>` : `<circle cx="74" cy="-134" r="3.8" fill="${K}"/><circle cx="75.300" cy="-135.400" r="1.200" fill="#fff"/>`;
        const headG = `<g transform="${hd}">` + L(`<path d="M50 -146 Q46 -162 54 -168 Q61 -160 60 -147z" fill="${c2}"/><path d="M60 -148 Q59 -164 67 -169 Q72 -160 70 -147z" fill="${c}"/><path d="M41 -134 Q44 -154 65 -153 Q81 -150 89 -134 Q105 -128 105 -113 Q102 -100 88 -101 Q70 -101 57 -110 Q42 -118 41 -134z" fill="${c}"/>`) + `<path d="M89 -133 Q104 -127 104 -113 Q101 -101 89 -102 Q81 -115 89 -133z" fill="${mz}"/>` + L(`<path d="M89 -133 Q105 -128 105 -113 Q102 -100 88 -101" fill="none"/>${o.open ? `<path d="M84 -108 Q94 -104 102 -110 Q100 -95 90 -96 Q84 -98 84 -108z" fill="#a24a3f"/>` : `<path d="M86 -107 q7 4 13 0" fill="none"/>`}`) + `<circle cx="98" cy="-119" r="1.800" fill="${K}"/><ellipse cx="76" cy="-119" rx="6" ry="3.800" fill="#ee8674" opacity=".5"/>` + star + ey + L(`<path d="M52 -153 Q62 -161 72 -152 Q67 -149 64 -143 Q58 -147 52 -144z" fill="${mn}"/>`, 1.5) + '</g>';
        const neck = `<g transform="${hn}">` + L(`<path d="M16 -84 Q32 -106 42 -136 Q58 -146 68 -122 Q62 -96 50 -62 Q30 -56 16 -84z" fill="${c}"/>`) + `<path d="M17 -78 Q30 -56 47 -62 L52 -72 L22 -86z" fill="${c}"/>` + headG + L(`<path d="M52 -153 Q34 -152 32 -134 Q20 -126 22 -110 Q10 -102 13 -82 Q24 -84 29 -94 Q38 -96 38 -110 Q47 -116 45 -130 Q52 -138 52 -153z" fill="${mn}"/><path d="M36 -132 q6 2 9 0 M26 -108 q6 2 11 -2" fill="none" stroke-width="1.200"/>`) + (o.rope ? L(`<path d="M52 -112 Q42 -116 38 -124" fill="none" stroke="#d2493f" stroke-width="4"/>`) : '') + '</g>';
        const tl = `<g transform="rotate(${f1(o.tail || 0)} -46 -82)">` + L(`<path d="M-44 -86 Q-66 -96 -72 -72 Q-80 -52 -70 -34 Q-64 -44 -60 -40 Q-58 -58 -52 -64 Q-46 -70 -44 -78z" fill="${mn}"/><path d="M-62 -78 q-8 14 -5 28" fill="none" stroke-width="1.200"/>`) + '</g>';
        const g = tl + L(leg(-24, re + sw(2.6), c2) + leg(24, fr ? -46 + (o.kick || 0) : sw(1.1), c2, fr ? 78 : 0)) + L(leg(-38, re + sw(0), c) + `<path d="M-50 -58 Q-58 -92 -24 -94 Q6 -86 30 -96 Q52 -92 48 -62 Q44 -42 14 -42 Q-10 -36 -34 -42 Q-48 -44 -50 -58z" fill="${c}"/>`) + (k === 'foal' ? '<g fill="#f3dcb8"><circle cx="-34" cy="-76" r="3.4"/><circle cx="-24" cy="-68" r="2.6"/><circle cx="-38" cy="-64" r="2.4"/></g>' : '') + (o.blanket ? L(`<path d="M-20 -95 Q2 -88 20 -93 Q24 -74 20 -60 Q0 -54 -20 -60 Q-24 -76 -20 -95z" fill="${o.blanket}"/><path d="M-21 -67 Q0 -61 21 -67" fill="none" stroke="#fff3df" stroke-width="3.500"/>`) : '') + L(leg(36, fr ? -62 - (o.kick || 0) : sw(3.7), c, fr ? 88 : 0)) + `<path d="M28 -66 L28 -58 Q36 -54 44 -60 L45 -68z" fill="${c}"/>` + (o.rider || '') + (fo ? `<g transform="translate(34 -76) scale(1.220) translate(-34 76)">${neck}</g>` : neck);
        return G(x, y - up * s, s, dir, 0, re ? `<g transform="rotate(${f1(-re)} -34 0)">${g}</g>` : g); };
      /* 人物：sai 塞爺爺（白長鬍子、毛氈帽上有小黃鳥、羊毛背心、磚紅袍）、ping 阿平（高馬尾、嫩綠袍毛領）、
         aunt 桃紅頭巾大嬸、unc 毛帽大叔（翹鬍子）、cap 隊長（紅纓盔甲）、sol 士兵、lad1／lad2 村裡的年輕人 */
      const PC = { sai: ['#cb6f52', '#b45c42', 28, 19, 9], ping: ['#86c08c', '#6ea877', 26, 18, 8], aunt: ['#9d7fb0', '#87699b', 32, 21, 9], unc: ['#d8ab4a', '#c0933a', 27, 19, 9], cap: ['#8e98a8', '#c9574a', 31, 21, 9], sol: ['#8e98a8', '#c9574a', 28, 19, 8], lad1: ['#7db3cf', '#659cba', 26, 18, 8], lad2: ['#e59a76', '#cc815e', 26, 18, 8] };
      const skull = `<path d="M-31 -112 Q-33 -146 0 -146 Q33 -146 31 -112 Q37 -92 24 -80 Q12 -73 0 -73 Q-12 -73 -24 -80 Q-37 -92 -31 -112z" fill="${SK}"/>`, earsL = `<circle cx="-32" cy="-106" r="6" fill="${SK}"/><circle cx="32" cy="-106" r="6" fill="${SK}"/>`, nose = `<path d="M-3 -103 q3 -5 6 0 q1 5 -3 5 q-4 0 -3 -5z" fill="#efb793" stroke-width="1.3"/>`;
      const headOf = (k, o = {}) => {
        if (k === 'sai') { const t = { worry: [-3, 3], sad: [-3, 3], wow: [2, 6] }[o.face] || [0, 0], by = -121, bw = f1(o.bw || 0);
          return L(earsL + skull + `<path d="M-33 -116 Q-42 -104 -33 -92 Q-28 -98 -28 -114z M33 -116 Q42 -104 33 -92 Q28 -98 28 -114z" fill="#f4f2ee"/>`) + cheek(21, -98, 6.5) + L(`<path d="M-27 -94 Q-34 -66 ${-12 + +bw * .5} -46 Q${-4 + +bw} -36 ${bw} -26 Q${8 + +bw} -38 ${14 + +bw * .5} -46 Q34 -66 27 -94 Q18 -82 0 -84 Q-18 -82 -27 -94z" fill="#f4f2ee"/><path d="M-9 -72 Q-10 -58 ${-3 + +bw * .5} -46 M9 -72 Q10 -58 ${4 + +bw * .5} -46" fill="none" stroke-width="1.100" opacity=".6"/>` + face(o, 12, -110, -89, 6.2)) + `<path d="M-19 ${by - t[0]} L-6 ${by - t[1]} M19 ${by - t[0]} L6 ${by - t[1]}" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/>` + L(`<path d="M0 -96 Q-10 -98 -19 -87 Q-8 -88 0 -92 Q8 -88 19 -87 Q10 -98 0 -96z" fill="#f4f2ee" stroke-width="1.400"/>` + nose + `<path d="M-30 -128 Q-30 -162 0 -162 Q30 -162 30 -128z" fill="#a9855f"/><path d="M-44 -124 Q0 -142 44 -124 Q46 -132 32 -136 Q0 -148 -32 -136 Q-46 -132 -44 -124z" fill="#c4a07a"/>`) + (o.bird === false ? '' : bird(0, -160 - (o.hopB || 0), .95, o.bdir || 1, { flap: o.flap, open: o.chirp })); }
        if (k === 'ping') return `<g transform="rotate(${f1(o.pony || 0)} 0 -152)">` + L(`<path d="M-4 -150 Q-10 -172 -26 -172 Q-46 -170 -46 -146 Q-46 -134 -54 -126 Q-32 -126 -30 -146 Q-24 -158 -4 -150z" fill="#4b3a3a"/>`) + `</g>` + L(earsL + skull) + cheek(21, -96, 6) + L(`<path d="M-32 -108 Q-38 -150 0 -150 Q38 -150 32 -108 L27 -124 Q14 -124 8 -134 Q-2 -120 -27 -120z" fill="#4b3a3a"/><path d="M-9 -152 Q0 -160 9 -152 L7 -145 Q0 -149 -7 -145z" fill="#4f8fc0"/>` + nose + face(o, 12, -109, -88, 3.2));
        if (k === 'aunt') return L(earsL + skull) + cheek(21, -95, 7.5) + L(`<path d="M-30 -112 Q-30 -132 0 -134 Q30 -132 30 -112 Q18 -128 0 -128 Q-18 -128 -30 -112z" fill="#5c4038"/><path d="M-36 -110 Q-42 -152 0 -154 Q42 -152 36 -110 Q24 -134 0 -134 Q-24 -134 -36 -110z" fill="#ec8fa4"/><path d="M32 -118 Q50 -126 54 -112 Q44 -108 34 -112 Q46 -100 42 -90 Q32 -96 32 -112z" fill="#ec8fa4"/>`) + `<g fill="#fff6e8"><circle cx="-24" cy="-134" r="2.600"/><circle cx="-8" cy="-146" r="2.600"/><circle cx="10" cy="-143" r="2.600"/><circle cx="26" cy="-134" r="2.600"/></g>` + L(nose + face(o, 12, -108, -87, 3)) + `<circle cx="-33" cy="-97" r="2.800" fill="#e2b13c" stroke="${K}" stroke-width="1"/>`;
        if (k === 'unc') return L(earsL + skull) + cheek(21, -96, 5.5) + L(`<path d="M-3 -94 Q-14 -96 -20 -88 Q-24 -88 -25 -94 Q-28 -84 -20 -83 Q-8 -82 0 -91 Q8 -82 20 -83 Q28 -84 25 -94 Q24 -88 20 -88 Q14 -96 3 -94z" fill="#3c3232" stroke-width="1.200"/>` + nose + face(o, 12, -110, -84, 4.6) + `<path d="M-28 -132 Q-26 -166 0 -166 Q26 -166 28 -132z" fill="#6f8fa8"/><path d="M-39 -88 Q-46 -118 -38 -138 Q0 -152 38 -138 Q46 -118 39 -88 Q30 -86 29 -98 L30 -124 Q0 -136 -30 -124 L-29 -98 Q-30 -86 -39 -88z" fill="${FUR}"/><path d="M-34 -132 q3 4 7 2 M-14 -139 q3 5 7 2 M8 -139 q3 5 7 2 M26 -133 q3 4 7 2 M-39 -110 q4 2 6 0 M35 -110 q4 2 6 0" fill="none" stroke-width="1.100" opacity=".6"/><circle cx="0" cy="-168" r="7" fill="${FUR}"/>`);
        if (k === 'cap' || k === 'sol') { const c = k === 'cap'; return (c ? L(`<path d="M-2 -166 Q-6 -186 -24 -182 Q-34 -174 -30 -160 Q-20 -168 -8 -162z M2 -166 Q6 -188 22 -184 Q30 -174 26 -162 Q16 -168 6 -162z" fill="#d2493f"/>`) : L(`<path d="M0 -166 Q-12 -174 -5 -184 Q0 -178 2 -186 Q12 -176 0 -166z" fill="#d2493f"/>`)) + L(earsL + skull) + cheek(21, -97, 5.5) + L((c ? `<path d="M-29 -96 Q-26 -74 -8 -66 Q0 -62 8 -66 Q26 -74 29 -96 Q20 -84 10 -82 Q0 -78 -10 -82 Q-20 -84 -29 -96z" fill="#3c3232"/>` : '') + nose + face(o, 12, -110, -89, c ? 5.4 : 4) + `<path d="M-33 -124 Q-34 -164 0 -166 Q34 -164 33 -124 Q0 -140 -33 -124z" fill="#a7b0be"/><path d="M-37 -92 Q-42 -114 -35 -128 Q0 -146 35 -128 Q42 -114 37 -92 L29 -98 L29 -120 Q0 -134 -29 -120 L-29 -98z" fill="#8e98a8"/><path d="M0 -164 V-138" fill="none"/><circle cx="0" cy="-137" r="4.500" fill="#e9bd4f"/>`); }
        const c = k === 'lad1' ? '#3d3436' : '#6a4a38'; return L(earsL + `<circle cx="0" cy="-155" r="${k === 'lad1' ? 10 : 8}" fill="${c}"/>` + skull) + cheek(21, -96, 6) + L(`<path d="M-32 -108 Q-37 -149 0 -149 Q37 -149 32 -108 ${k === 'lad1' ? 'L27 -126 Q0 -134 -27 -126z' : 'L26 -120 L14 -130 L4 -122 L-8 -131 L-18 -121 L-27 -126z'}" fill="${c}"/><path d="M-9 -149 Q0 -153 9 -149" fill="none" stroke="${k === 'lad1' ? '#f0c25e' : '#5aa08c'}" stroke-width="4"/>` + nose + face(o, 12, -109, -88, k === 'lad1' ? 4.4 : 3)); };
      const furTuft = (x, y) => `<path d="M${x} ${y} q3 4 7 1" fill="none" stroke-width="1.100" opacity=".55"/>`;
      const person = (k, x, y, s = 1, dir = 1, o = {}) => { const [c, c2, w, sx, aw] = PC[k], arm2 = k === 'cap' || k === 'sol' ? c2 : c;
        const deco = k === 'sai' ? `<path d="M-23 -68 Q-17 -76 -10 -74 L-6 -24 Q-16 -20 -27 -24z M23 -68 Q17 -76 10 -74 L6 -24 Q16 -20 27 -24z" fill="${FUR}"/>` + furTuft(-22, -48) + furTuft(-19, -34) + furTuft(14, -40) + furTuft(17, -54) + `<path d="M-${w} -12 Q0 -7 ${w} -12" stroke="#f0d79a" stroke-width="3.400" fill="none"/>` : k === 'ping' ? `<path d="M-19 -72 Q0 -60 19 -72 Q17 -82 0 -80 Q-17 -82 -19 -72z" fill="${FUR}"/><path d="M4 -66 L14 -44 V-6" fill="none" stroke-width="1.400"/><path d="M-${w - 1} -38 Q0 -32 ${w - 1} -38" stroke="#4f8fc0" stroke-width="5" fill="none"/>` : k === 'aunt' ? `<path d="M-10 -76 L1 -58 L12 -75" fill="#fff8e8"/><path d="M-20 -48 Q0 -42 20 -48 L23 -12 Q0 -6 -23 -12z" fill="#fdeccb"/><path d="M-8 -28 q4 -7 8 0 q4 -7 8 0 q-1 7 -8 10 q-7 -3 -8 -10z" fill="#ec8fa4" stroke-width="1.100"/>` : k === 'unc' ? `<path d="M-10 -76 L1 -56 L12 -75" fill="#fff8e8"/><path d="M-${w - 1} -36 Q0 -30 ${w - 1} -36" stroke="#6f8fa8" stroke-width="5.500" fill="none"/>` : k === 'cap' || k === 'sol' ? `<path d="M-23 -62 H23 M-25 -48 H25 M-26 -34 H26 M-12 -74 V-34 M0 -75 V-34 M12 -74 V-34" fill="none" stroke-width="1.200" opacity=".7"/><path d="M-${w - 1} -30 Q0 -25 ${w - 1} -30 L${w} -5 Q0 1 -${w} -5z" fill="#c9574a"/><path d="M-${w - 1} -30 Q0 -25 ${w - 1} -30" stroke="#e9bd4f" stroke-width="5" fill="none"/>` : `<path d="M-10 -76 L1 -57 L12 -75" fill="#fff8e8"/><path d="M-${w - 1} -37 Q0 -31 ${w - 1} -37" stroke="#fff3df" stroke-width="4.500" fill="none"/>` + (o.pack ? `<path d="M-20 -70 L12 -36" fill="none" stroke="#8f6243" stroke-width="4"/>` : '');
        const pk = o.pack ? L(`<path d="M-44 -72 Q-46 -84 -26 -80 L-14 -74 L-16 -34 Q-40 -30 -46 -40z" fill="#d9c08f"/><path d="M-46 -58 L-16 -54" fill="none" stroke="#8f6243" stroke-width="3.400"/>`) : '';
        const ab = arm(-sx, -62, o.b ?? -110, o.lb || 26, c2, aw, o.holdB);
        return G(x, y, s, dir, o.lean, pk + L((o.legs ?? feet(o.ph, 11)) + (o.over ? '' : ab) + `<path d="M-${w} -5 Q-${w - 1} -58 -16 -74 Q0 -79 16 -74 Q${w - 1} -58 ${w} -5 Q0 1 -${w} -5z" fill="${c}"/>` + deco) + (o.mid || '') + tilt(o.tilt, -74, headOf(k, o)) + L((o.over ? ab : '') + arm(sx, -62, o.a ?? -70, o.la || 26, arm2, aw, o.hold))); };
      const P = (k) => (...a) => person(k, ...a), sai = P('sai'), ping = P('ping'), aunt = P('aunt'), unc = P('unc'), cap = P('cap'), sol = P('sol'), lad1 = P('lad1'), lad2 = P('lad2');
      const stool = (x, y, w, h) => L(`<path d="M${x - w * .36} ${y - h} L${x - w * .42} ${y} M${x + w * .36} ${y - h} L${x + w * .42} ${y}" fill="none" stroke-width="7"/><path d="M${x - w * .36} ${y - h} L${x - w * .42} ${y} M${x + w * .36} ${y - h} L${x + w * .42} ${y}" fill="none" stroke="${WD}" stroke-width="4"/><rect x="${x - w / 2}" y="${y - h - 7}" width="${w}" height="8" rx="3" fill="${WD}"/>`);
      /* 坐在凳子上、一條腿包著布條抬高（wig：腳趾晃動） */
      const cast = (wig = 0) => L(`<path d="M-6 -20 Q14 -28 34 -23 L34 -5 Q12 -2 -6 -4z" fill="#86c08c"/><path d="M30 -25 Q52 -26 74 -23 Q80 -14 74 -6 Q52 -4 30 -5z" fill="#fffdf5"/><path d="M40 -25 L46 -5 M52 -25 L57 -5 M64 -24 L68 -6" fill="none" stroke-width="1.200" opacity=".6"/><g transform="rotate(${f1(wig)} 74 -10)"><path d="M72 -8 Q70 -30 80 -34 Q90 -32 86 -6 Q80 -2 72 -8z" fill="${SK}"/><path d="M78 -33 v5 M83 -32 v5" fill="none" stroke-width="1.100"/></g>`) + `<path d="M50 -14 q3 -6 6 -1 q3 -5 6 1 q-1 5 -6 8 q-5 -3 -6 -8z" fill="#ec7f86"/>`;
      const sit = (x, y, s = 1, dir = 1, o = {}) => G(x, y, s, dir, 0, stool(-2, 0, 52, 24) + stool(60, 0, 34, 20)) + ping(x, y - 28 * s, s, dir, { ...o, legs: `<path d="M4 -8 L8 22 H-6 L-10 -8z" fill="#6ea877"/>` + shoe(2, 29), mid: cast(o.wig) });
      /* 騎在馬上（放進 horse 的 o.rider） */
      const rider = (o = {}) => ping(-2, -84 - (o.up || 0), .82, 1, { ...o, up: 0, legs: '', mid: L(`<g transform="rotate(${f1(o.kickL || 0)} 4 -10)"><path d="M-10 -14 Q4 -20 16 -10 L20 18 H6z" fill="#6ea877"/><path d="M5 16 h15 q10 3 10 10 h-25z" fill="#3f3a40"/></g>`) });
      /* 大鼓：架子腳在 (x,y)；k 被打到時的震動 */
      const drum = (x, y, s = 1, k = 0) => G(x, y, s, 1, 0, L(`<path d="M-30 0 L-22 -40 M30 0 L22 -40 M-26 -14 H26" fill="none" stroke-width="9"/><path d="M-30 0 L-22 -40 M30 0 L22 -40 M-26 -14 H26" fill="none" stroke="${WD}" stroke-width="5.500"/><path d="M-34 -66 Q-42 -44 -30 -24 Q0 -12 30 -24 Q42 -44 34 -66z" fill="#d2493f"/><ellipse cx="0" cy="${f1(-66 + k * 2)}" rx="36" ry="${f1(11 - k * 2)}" fill="#fbeccb"/>`) + [-26, -13, 0, 13, 26].map((q) => `<circle cx="${q}" cy="${f1(-51 + Math.sqrt(900 - q * q) * .13)}" r="2.600" fill="#f3cd62" stroke="${K}" stroke-width="1"/>`).join('') + `<path d="M-14 -38 q14 8 28 0" fill="none" stroke="#f3cd62" stroke-width="3"/>`);
      const stick = (x, y, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})">${L(`<rect x="-2.500" y="-32" width="5" height="40" rx="2" fill="#e4c08c"/><circle cx="0" cy="-34" r="7.500" fill="#fdf3dc"/>`, 1.5)}</g>`;
      const flag = (x, y, t = 0) => { const a = Math.sin(t * 4) * 5, b = Math.sin(t * 4 + 1.4) * 5; return `<g transform="translate(${f1(x)} ${f1(y)})">${L(`<rect x="-2.500" y="-96" width="5" height="120" rx="2" fill="${WD}"/><path d="M3 -92 Q20 ${f1(-98 + a)} 34 ${f1(-90 + b)} Q46 ${f1(-84 + a)} 58 ${f1(-90 + b)} L48 ${f1(-74 + b)} L58 ${f1(-58 + b)} Q46 ${f1(-52 + a)} 34 ${f1(-58 + b)} Q20 ${f1(-64 + a)} 3 -58z" fill="#e2664f"/><circle cx="26" cy="${f1(-76 + a * .5)}" r="8" fill="#f8d879" stroke-width="1.300"/>`)}</g>`; };
      const bowl = (x, y, st = -1) => L(`<path d="M-14 -8 H14 Q12 6 0 6 Q-12 6 -14 -8z" transform="translate(${f1(x)} ${f1(y)})" fill="#7fb3c8"/><ellipse cx="${f1(x)}" cy="${f1(y - 8)}" rx="14" ry="4" fill="#f3c98a"/>`, 1.5) + (st < 0 ? '' : steam(x, y - 14, st, .6));
      const steam = (x, y, t = 0, s = 1) => [-1, 0, 1].map((i) => { const a = Math.sin(t * 2.4 + i * 2) * 5; return `<path d="M${f1(x + i * 11 * s)} ${f1(y)} q${f1((a - 6) * s)} ${f1(-9 * s)} 0 ${f1(-18 * s)} q${f1((6 - a) * s)} ${f1(-9 * s)} 0 ${f1(-16 * s)}" fill="none" stroke="#fff" stroke-width="${3 * s}" stroke-linecap="round" opacity=".75"/>`; }).join('');
      const leaf = (x, y, r, c = '#c9a24a') => G(x, y, 1, 1, r, L(`<path d="M-7 0 Q0 -7 8 0 Q0 6 -7 0z" fill="${c}"/>`, 1.2));
      const wind = (x, y, s = 1, c = '#dfeaf2') => G(x, y, s, 1, 0, `<path d="M-60 0 Q-10 -8 24 -2 Q44 2 44 -10 Q42 -20 32 -16 M-40 14 Q6 6 50 12 Q66 16 64 26 Q58 32 52 26" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".8"/>`);
      const snow = (t = 0, n = 46, y0 = -8, y1 = 270) => { let g = ''; for (let i = 0; i < n; i++) { const h = y1 - y0, y = y0 + ((i * 61.7 + t * (22 + i % 5 * 6)) % h), x = (i * 97.3 + Math.sin(t * .9 + i) * 9) % 408; g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.6 + i % 4 * .6)}" fill="#fff" opacity=".9"/>`; } return g; };
      const flower = (x, y, s = 1, c = '#f08f7e', r = 0) => G(x, y, s, 1, r, L(`<path d="M0 0 Q-2 -8 0 -16" fill="none"/>`, 1.5) + L([0, 1, 2, 3, 4].map((i) => `<circle cx="${f1(Math.cos(i * 1.257 - 1.57) * 5)}" cy="${f1(-20 + Math.sin(i * 1.257 - 1.57) * 5)}" r="4" fill="${c}"/>`).join('') + `<circle cx="0" cy="-20" r="3" fill="#fbe08a"/>`, 1.1));
      const clover = (x, y, s = 1, r = 0) => G(x, y, s, 1, r, L(`<path d="M0 4 Q4 22 14 30" fill="none" stroke="#5d9455" stroke-width="5"/>` + [45, 135, 225, 315].map((a) => `<path transform="rotate(${a})" d="M0 0 Q-16 -10 -12 -24 Q-4 -30 0 -22 Q4 -30 12 -24 Q16 -10 0 0z" fill="#82bb6b"/>`).join(''), 2));
      /* 背景：長城下的草原 */
      const SM = { day: ['#dcebec', '#cfd9c4', '#dfe0b0', '#d3d79a', '#c2c884', '#cdbf9f', '#b7a785'], night: ['#46587d', '#3d5273', '#4d6a78', '#5c7c78', '#4f6e6b', '#6d7488', '#5b6277'], dawn: ['#fbe0c6', '#e6c5b8', '#dccfa6', '#dbd394', '#cbc381', '#cfae95', '#b8957e'], winter: ['#cddbe8', '#dbe4ec', '#eaf0f4', '#f6f8f8', '#e3eaf0', '#aeb4bf', '#979dab'], wnight: ['#3f4c73', '#566489', '#8794b3', '#c3cde0', '#acb8d0', '#6d7591', '#5a6280'], spring: ['#e2f1ee', '#cfe3c4', '#c3dc9c', '#d2e59c', '#bdd584', '#d3c4a4', '#bcab89'] };
      const wy = (x) => 146 + Math.sin(x / 47 + .6) * 11 + Math.sin(x / 23) * 4;
      const wall = (c, c2, lit) => { let a = '', b = '', m = ''; for (let x = -10; x <= 412; x += 10) { a += `${a ? 'L' : 'M'}${x} ${f1(wy(x) - 15)}`; b = `L${x} ${f1(wy(x) + 12)}` + b; if (x % 20 === 0) m += `<rect x="${x - 4}" y="${f1(wy(x) - 21)}" width="8" height="8" fill="${c}"/>`; }
        const tw = (x) => { const y = wy(x); return `<rect x="${x - 15}" y="${f1(y - 36)}" width="30" height="46" fill="${c}"/><path d="M${x - 19} ${f1(y - 36)} v-9 h8 v4 h7 v-4 h8 v4 h7 v-4 h8 v9z" fill="${c2}"/><rect x="${x - 4}" y="${f1(y - 27)}" width="8" height="10" fill="${lit ? '#ffd97a' : '#6b6470'}"/>`; };
        return L(m + `<path d="${a}${b}z" fill="${c}"/>` + tw(60) + tw(214) + tw(352), 1.3); };
      const star = (x, y, r = 1.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fdf3c0"/>`;
      const land = (m, o = {}) => { const c = SM[m], n = m === 'night' || m === 'wnight';
        return `<rect x="-20" y="-20" width="440" height="320" fill="${c[0]}"/>` + (n ? `<circle cx="336" cy="84" r="17" fill="#fdf0b8"/>` + star(40, 78) + star(96, 40) + star(150, 86) + star(196, 30, 1.5) + star(262, 72) + star(384, 40) + star(300, 26, 1.5) : m === 'winter' ? '' : `<circle cx="354" cy="${m === 'dawn' ? 104 : 78}" r="18" fill="${m === 'dawn' ? '#f29a72' : '#f7c566'}"/>` + (m === 'dawn' ? '' : `<g fill="#fff" opacity=".85"><ellipse cx="70" cy="84" rx="26" ry="7"/><ellipse cx="82" cy="78" rx="13" ry="8"/><ellipse cx="248" cy="72" rx="24" ry="6"/></g>`))
          + `<path d="M-20 140 Q40 92 96 130 Q150 86 210 126 Q270 88 330 124 Q376 100 420 126 V220 H-20z" fill="${c[1]}"/>` + wall(c[5], c[6], n || o.lit) + `<path d="M-20 166 Q80 144 170 164 Q290 142 420 160 V230 H-20z" fill="${c[2]}"/><path d="M-20 200 Q200 180 420 198 V300 H-20z" fill="${c[3]}"/><path d="M-20 256 Q120 244 240 256 Q330 264 420 250 V300 H-20z" fill="${c[4]}"/><path d="M30 222 l4 -8 l4 8 M152 210 l4 -8 l4 8 M372 220 l4 -8 l4 8 M196 270 l4 -8 l4 8 M340 274 l4 -8 l4 8 M96 270 l4 -8 l4 8" stroke="${m[0] === 'w' ? '#8794b3' : K}" stroke-width="1.200" opacity=".4" fill="none"/>`; };
      /* 土牆木頂的家；門在右側 */
      const house = (x, y, s = 1, o = {}) => G(x, y, s, 1, 0, L(`<rect x="-56" y="-78" width="112" height="78" fill="#ecd7ac"/><path d="M-72 -74 Q-52 -84 -44 -110 H44 Q52 -84 72 -74z" fill="${o.snow ? '#f6f8f8' : '#8a7568'}"/><rect x="-50" y="-116" width="100" height="8" rx="4" fill="${o.snow ? '#fff' : '#75614f'}"/>${o.snow ? '' : '<path d="M-24 -108 L-34 -80 M0 -108 V-79 M24 -108 L34 -80" fill="none" stroke-width="1.100" opacity=".5"/>'}<rect x="8" y="-54" width="32" height="54" fill="${WD}"/><path d="M24 -54 V0" fill="none" stroke-width="1.200"/><circle cx="29" cy="-26" r="2" fill="${K}"/><rect x="-42" y="-56" width="34" height="28" fill="${o.lit ? '#ffd97a' : '#a9c4c8'}"/><path d="M-25 -56 V-28 M-42 -42 H-8" fill="none" stroke-width="1.600"/>`) + `<path d="M-50 -12 h14 M-30 -8 h10 M44 -66 h8 M-52 -66 h8" stroke="#b39a6c" stroke-width="2" fill="none"/>`);
      /* 木柵欄；open 0~1 柵門打開 */
      const fence = (x0, x1, y, o = {}) => { let g = ''; for (let x = x0; x <= x1; x += 26) g += `<rect x="${x - 3.5}" y="${y - 40}" width="7" height="42" rx="2" fill="${WD}"/>`; return L(`<rect x="${x0 - 6}" y="${y - 32}" width="${x1 - x0 + 12}" height="6" rx="2" fill="${o.c || '#c99a6c'}"/><rect x="${x0 - 6}" y="${y - 17}" width="${x1 - x0 + 12}" height="6" rx="2" fill="${o.c || '#c99a6c'}"/>` + g, 1.5); };
      const gate = (x, y, k = 0) => { const w = 54 * (1 - k * .55), d = k * 13; return L(`<rect x="${x - 5}" y="${y - 52}" width="10" height="55" rx="2" fill="${WD2}"/><path d="M${x + 4} ${y - 40} L${f1(x + w)} ${f1(y - 40 + d)} V${f1(y - 33 + d)} L${x + 4} ${y - 33}z M${x + 4} ${y - 18} L${f1(x + w)} ${f1(y - 18 + d)} V${f1(y - 11 + d)} L${x + 4} ${y - 11}z M${f1(x + w - 7)} ${f1(y - 46 + d)} h8 v42 h-8z M${x + 4} ${y - 12} L${f1(x + w - 6)} ${f1(y - 38 + d)} l0 6 L${x + 4} ${y - 6}z" fill="#c99a6c"/>`, 1.5); };
      /* 屋裡：view 是窗外景色；fire 爐火 */
      const room = (view = 'day', o = {}) => { const id = 'mymr' + (++uid), n = view === 'wnight', X = o.wx ?? 200;
        return `<rect x="-20" y="-20" width="440" height="320" fill="${n ? '#d9b184' : '#f3dfb8'}"/><path d="M20 60 h16 M70 130 h18 M330 70 h16 M368 140 h18 M296 170 h12 M26 172 h14" stroke="#b08d5c" stroke-width="2.200" opacity=".5" fill="none"/>` + L(`<rect x="-20" y="44" width="440" height="11" fill="${WD}"/><rect x="-20" y="204" width="440" height="100" fill="${n ? '#a97b58' : '#cfa679'}"/><path d="M-20 226 H420 M-20 252 H420 M80 204 V226 M250 204 V226 M160 226 V252 M330 226 V252" fill="none" stroke-width="1.100" opacity=".4"/>`)
          + `<defs><clipPath id="${id}"><rect x="${X - 62}" y="72" width="124" height="88"/></clipPath></defs><g clip-path="url(#${id})"><g transform="translate(${X - 100} 36) scale(.5)">${land(view)}</g>${o.view || ''}</g>` + L(`<rect x="${X - 62}" y="72" width="124" height="88" fill="none" stroke="${WD2}" stroke-width="6"/><path d="M${X - 72} 163 H${X + 72}" stroke="${WD2}" stroke-width="8" fill="none"/>`); };
      const stove = (x, y, t = 0) => { const a = Math.sin(t * 9) * 3, b = Math.sin(t * 11 + 2) * 3; return `<circle cx="${x}" cy="${y - 30}" r="${f1(60 + a)}" fill="#ffcf6b" opacity=".22"/>` + L(`<path d="M${x - 38} ${y} L${x - 32} ${y - 46} H${x + 32} L${x + 38} ${y}z" fill="#c47a5a"/><path d="M${x - 17} ${y} V${y - 22} Q${x} ${y - 38} ${x + 17} ${y - 22} V${y}z" fill="#4a3434"/>`) + `<path d="M${x - 12} ${y - 1} Q${f1(x - 13 + a)} ${y - 14} ${f1(x - 5 + b)} ${y - 24} Q${x} ${y - 14} ${f1(x + 5 - a)} ${f1(y - 26 + b)} Q${x + 14} ${y - 12} ${x + 12} ${y - 1}z" fill="#f59a3c"/><path d="M${x - 6} ${y - 1} Q${x - 4} ${y - 12} ${f1(x + b * .4)} ${y - 15} Q${x + 7} ${y - 8} ${x + 6} ${y - 1}z" fill="#ffe07a"/>` + L(`<path d="M${x - 30} ${y - 66} H${x + 30} Q${x + 30} ${y - 44} ${x + 18} ${y - 44} H${x - 18} Q${x - 30} ${y - 44} ${x - 30} ${y - 66}z" fill="#5d5a66"/><ellipse cx="${x}" cy="${y - 66}" rx="32" ry="7" fill="#f3c98a"/>`) + steam(x, y - 74, t, .9); };
      const note = (x, y, s = 1) => G(x, y, s, 1, 0, `<path d="M0 0 V-16 L10 -19 V-4" fill="none" stroke="#4c7f94" stroke-width="2.6"/><ellipse cx="-3" cy="0" rx="4" ry="3" fill="#4c7f94"/><ellipse cx="7" cy="-3" rx="4" ry="3" fill="#4c7f94"/>`);
      return { arm, ink, PAPER, INK: L, scn: (...g) => page('#f7f0df', g), G, shine, idea, q, drops, shadow, bong, bird, horse, headOf, sai, ping, aunt, unc, cap, sol, lad1, lad2, stool, sit, rider, drum, stick, flag, bowl, steam, leaf, wind, snow, flower, clover, land, house, fence, gate, room, stove, note, grass };
    })(),
    pics: {"horse":"🐎","horses":"🐎","wall":"🏯","luck":"🍀","maybe":"🤔","leg":"🦵","drum":"🥁","neighbors":"👋","windy":"🌬️","winter":"❄️","spring":"🌷","soldiers":"💂","friend":"🤝","friends":"🤝","grandpa":"👴","son":"👦","father":"👨","gate":"🚪","grass":"🌿","hill":"⛰️","hills":"⛰️","broken":"🩹","ouch":"💥","soup":"🍲","bowl":"🥣","snow":"🌨️","warm":"🔥","cold":"🥶","home":"🏠","village":"🏘️","baby":"🍼","star":"⭐","moon":"🌙","morning":"🌅","night":"🌃","walk":"🚶","jumped":"🤸","laughed":"😄","happy":"😄","packs":"🎒","clip":"🐴","clop":"🐴","boom":"🥁","waved":"👋","goodbye":"👋","ride":"🏇","two":"2️⃣","three":"3️⃣","hand":"✋","head":"🙂","thin":"🧍","captain":"🫡"},
    cover: A => A.scn(A.land('day'), A.shadow(262, 248, 60), A.horse('star', 254, 248, .92, 1, { rope: 1, blanket: '#5f9fb0' }), A.shadow(120, 252, 34), A.sai(120, 252, 1, 1, { face: 'happy', a: 42, b: 138, chirp: 1 }), A.flower(30, 250, 1.2), A.flower(376, 256, 1.2, '#f3c45f'), A.clover(196, 52, .8, -10), A.q(66, 70, 1)),
    cast: {
      s: { en: 'Grandpa Sai', zh: '塞爺爺', color: 'light-dark(#a8492f,#f2a98f)' },
      p: { en: 'Ping', zh: '阿平', color: 'light-dark(#2f7d45,#9fdcab)' },
      v: { en: 'Neighbors', zh: '鄰居們', color: 'light-dark(#7a4f96,#d3b3e8)' },
      g: { en: 'Captain', zh: '隊長', color: 'light-dark(#3f5f86,#a9c8ee)' },
      a: { en: 'Everybody', zh: '大家', color: 'light-dark(#95660a,#f2ce78)' }
    },
    pages: [
      { art: A => A.scn(A.land('day'), A.house(60, 208, .92), A.shadow(300, 246, 58), A.horse('star', 292, 246, .84, 1, { rope: 1 }), A.shadow(196, 254, 30), A.ping(196, 254, .92, 1, { face: 'happy', look: .8, a: 30, la: 32, b: -120 }), A.shadow(118, 256, 32), A.sai(118, 256, .96, 1, { face: 'calm', a: -60, b: -120 }), A.grass(384, 254, .9), A.flower(24, 250, 1.1)),
        e: [["n","Far away, by a long, long wall, lived Grandpa Sai."], ["n","He had a son, Ping, and a horse, Star."]],
        c: [["n","Far, far away, by a long, long wall, lived an old man. Everybody called him Grandpa Sai. He had a son named Ping, and one good horse named Star."]],
        z: "在很遠、很遠的地方，有一道好長、好長的城牆。城牆邊住著一位老爺爺，大家都叫他塞爺爺。他有一個兒子叫阿平，還有一匹好馬叫星星。", ze: "在很遠的地方，一道好長、好長的城牆邊，住著塞爺爺。他有一個兒子叫阿平，還有一匹馬叫星星。" },
      { art: A => A.scn(A.land('night'), A.fence(8, 112, 236), A.gate(134, 240, 1), A.wind(120, 84, 1), A.wind(262, 60, .8), A.leaf(150, 120, 30), A.leaf(214, 150, -20), A.leaf(250, 108, 60, '#d98a5a'), A.shadow(312, 240, 48), A.horse('star', 306, 236, .8, 1, { ph: .9, eye: 'wow', tail: 24, neck: 6 }), A.shadow(70, 256, 30), A.ping(70, 256, .94, 1, { face: 'wow', look: 1, lean: 5, a: 34, la: 32, b: 128, pony: 12 }), A.bubble(64, 14, 'Star! Come back!')),
        e: [["n","One windy night, the gate blew open. Star ran away!"], ["p","Star! Come back!"]],
        c: [["n","Whoosh! One windy night, the gate blew open. Clip-clop, clip-clop! Star ran up the hill and far, far away."], ["p","Star! Come back!"], ["n","called Ping. But Star was gone."]],
        z: "呼——！一個颳大風的晚上，柵門被風吹開了。噠噠、噠噠！星星跑上山坡，越跑越遠。「星星！快回來！」阿平大喊。可是，星星不見了。", ze: "一個颳大風的晚上，柵門被吹開了。星星跑走了！「星星！快回來！」" },
      { art: A => A.scn(A.land('dawn'), A.fence(214, 396, 226), A.gate(196, 232, 1), A.shadow(62, 256, 34), A.aunt(62, 256, .94, 1, { face: 'worry', look: .8, a: 52, la: 26, b: -120 }), A.shadow(134, 258, 32), A.unc(134, 258, .94, 1, { face: 'sad', look: .8, a: 20, b: -120 }), A.shadow(286, 256, 34), A.sai(286, 256, 1, -1, { face: 'happy', a: 34, b: 146 }), A.shadow(362, 258, 28), A.ping(362, 258, .88, -1, { face: 'sad' }), A.bubble(44, 20, 'What bad luck!'), A.bubble(238, 6, 'Maybe...')),
        e: [["v","No horse! What bad luck!"], ["n","said the neighbors."], ["s","Maybe yes, maybe no."]],
        c: [["n","In the morning, the neighbors came."], ["v","Your only horse is gone! What bad luck!"], ["n","Grandpa Sai looked at the hills, and he smiled."], ["s","Is it bad luck? Maybe yes, maybe no."]],
        z: "天亮了，鄰居們都來了。「你們唯一的馬不見了！運氣真壞呀！」塞爺爺看著遠遠的山坡，微微一笑。「這是壞運氣嗎？也許是，也許不是。」", ze: "「馬不見了！運氣真壞呀！」鄰居們說。「也許是，也許不是。」" },
      { art: A => A.scn(A.land('dawn'), A.house(26, 204, .8), A.shadow(320, 240, 46), A.horse('moon', 336, 238, .8, -1, { ph: 2.2, tail: 12 }), A.shadow(218, 252, 50), A.horse('star', 230, 250, .84, -1, { ph: .8, tail: 14, shut: 1, open: 1 }), A.shadow(78, 256, 30), A.ping(78, 256, .98, 1, { face: 'happy', look: 1, a: 46, la: 30, b: 134 }), A.bong(296, 62, 'Clip-clop!', -5, .9)),
        e: [["n","Clip-clop! Clip-clop! Star came home."], ["n","She had a new friend!"]],
        c: [["n","Many days went by. Then, one morning... Clip-clop! Clip-clop! It was Star! And she was not alone. A big, wild horse came home with her."], ["p","Look, Father! Star has a new friend!"]],
        z: "過了好多天，有一天早上……噠噠！噠噠！是星星回來了！而且，牠不是自己回來的，還帶了一匹又高又大的野馬。「爸爸，快看！星星交了新朋友！」", ze: "噠噠！噠噠！星星回家了。牠交了一個新朋友！" },
      { art: A => A.scn(A.land('day'), A.shadow(190, 220, 40), A.horse('star', 180, 220, .62, 1, { shut: 1 }), A.shadow(280, 220, 40), A.horse('moon', 284, 220, .64, -1, {}), A.fence(150, 306, 236), A.shadow(46, 256, 34), A.aunt(48, 256, .94, 1, { face: 'happy', a: 52, b: 134 }), A.shadow(110, 260, 32), A.unc(112, 260, .92, 1, { face: 'happy', a: 58, b: -120 }), A.shadow(358, 256, 34), A.sai(354, 256, .98, -1, { face: 'happy', a: 36, b: 146 }), A.bubble(20, 16, 'What good luck!'), A.bubble(268, 14, 'Maybe...')),
        e: [["v","Two horses! What good luck!"], ["n","said the neighbors."], ["s","Maybe yes, maybe no."]],
        c: [["n","The neighbors came running."], ["v","Now you have two horses! What good luck!"], ["n","Grandpa Sai gave the horses some grass, and he smiled."], ["s","Is it good luck? Maybe yes, maybe no."]],
        z: "鄰居們全跑來了。「現在你們有兩匹馬了！運氣真好呀！」塞爺爺拿青草給馬兒吃，微微一笑。「這是好運氣嗎？也許是，也許不是。」", ze: "「兩匹馬！運氣真好呀！」鄰居們說。「也許是，也許不是。」" },
      { art: A => A.scn(A.land('day'), A.fence(8, 60, 220), A.shadow(134, 246, 46), A.horse('moon', 128, 246, .92, 1, { rear: 26, eye: 'wow', open: 1, tail: 20 }), A.G(292, 120, .82, 1, 62, A.ping(0, 60, 1, 1, { face: 'wow', a: 60, b: 128, pony: -40, ph: 1.2 })), A.wind(250, 206, .5, '#fff'), A.shadow(318, 252, 34), A.grass(318, 256, 1.3), A.grass(352, 256, 1), A.bubble(214, 14, 'Up, up, up!')),
        e: [["n","Ping jumped on the new horse. Up, up, up... and down!"], ["p","Ouch! My leg!"]],
        c: [["n","Ping named the new horse Moon. He wanted to ride him, but Moon did not like it! Moon kicked, and Moon jumped. Up, up, up went Ping... and down he came. Bump!"], ["p","Ouch! My leg!"]],
        z: "阿平給新來的馬取名叫月亮。他想騎騎看，可是月亮不喜歡！月亮又踢又跳。阿平飛起來，飛高、高、高……然後掉了下來。碰！「哎喲！我的腿！」", ze: "阿平跳上新來的馬。飛高、高、高……然後掉下來！「哎喲！我的腿！」" },
      { art: A => A.scn(A.room('day', { wx: 268, view: A.horse('moon', 240, 196, .58, 1, { eye: 'wow', neck: 6 }) }), A.shadow(206, 254, 44), A.sit(188, 254, .88, 1, { face: 'sad', a: -30, b: -120 }), A.shadow(46, 256, 32), A.aunt(40, 254, .84, 1, { face: 'worry', a: 56, b: -120 }), A.shadow(106, 260, 30), A.unc(104, 260, .84, 1, { face: 'worry', a: 24, b: -120 }), A.shadow(350, 256, 34), A.sai(350, 256, .96, -1, { face: 'calm', a: 30, b: 146 }), A.bubble(30, 8, 'What bad luck!'), A.bubble(256, 14, 'Maybe...')),
        e: [["v","A broken leg! What bad luck!"], ["n","said the neighbors."], ["s","Maybe yes, maybe no."]],
        c: [["n","The neighbors came with hot soup."], ["v","Poor Ping! A broken leg! What bad luck!"], ["n","Grandpa Sai put his hand on Ping's head, and he smiled."], ["s","Is it bad luck? Maybe yes, maybe no."]],
        z: "鄰居們端著熱湯來了。「可憐的阿平，腿摔斷了！運氣真壞呀！」塞爺爺摸摸阿平的頭，微微一笑。「這是壞運氣嗎？也許是，也許不是。」", ze: "「腿摔斷了！運氣真壞呀！」鄰居們說。「也許是，也許不是。」" },
      { art: A => A.scn(A.land('day'), A.G(228, 232, 1.65, 1, 0, A.flag(0, 0, 1)), A.shadow(56, 254, 34), A.cap(56, 254, 1, 1, { face: 'calm', talk: .9, a: 24, b: 128 }), A.shadow(166, 246, 30), A.sol(166, 236, .9, 1, { face: 'calm', a: 34, b: 146, hold: (x, y) => A.stick(x, y, 30), holdB: (x, y) => A.stick(x, y, -20) }), A.drum(166, 258, 1), A.shadow(292, 254, 30), A.lad1(280, 254, .92, -1, { face: 'wow', a: -50 }), A.shadow(352, 258, 30), A.lad2(350, 258, .92, -1, { face: 'wow', a: 60 }), A.bong(150, 48, 'BOOM!', -6, 1.15), A.bong(350, 60, 'BOOM!', 6, .8)),
        e: [["n","Boom! Boom! Boom! The soldiers came."], ["g","We need all the young men!"]],
        c: [["n","Then, one day... Boom! Boom! Boom! Soldiers came to the village with a big drum."], ["g","There is trouble at the wall! We need all the young men to come and help!"]],
        z: "後來有一天……咚！咚！咚！士兵敲著大鼓，來到村子裡。「城牆那邊有麻煩了！我們需要所有的年輕人都來幫忙！」", ze: "咚！咚！咚！士兵來了。「我們需要所有的年輕人！」" },
      { art: A => A.scn(A.land('day'), A.lad2(296, 200, .4, 1, { pack: 1, ph: 1, a: 60 }), A.lad1(262, 201, .4, 1, { pack: 1, ph: 2.4 }), A.shadow(88, 254, 36), A.cap(88, 254, 1.02, 1, { face: 'wow', look: 1, up: -1, a: -12, la: 34, b: -120 }), A.shadow(208, 256, 44), A.sit(190, 256, .9, 1, { face: 'worry', look: -1, a: -40, b: 130 }), A.shadow(348, 258, 34), A.sai(348, 258, .96, -1, { face: 'calm', a: -30 }), A.bubble(68, 12, 'You stay home!')),
        e: [["n","The captain looked at Ping's leg."], ["g","You can't walk! You stay home."]],
        c: [["n","The young men put on their packs. Ping wanted to go and help, too. But the captain looked at his leg."], ["g","You can't walk! You stay home."], ["n","So Ping waved goodbye to his friends."]],
        z: "年輕人都背起了行李。阿平也想去幫忙，可是隊長看了看他的腿。「你不能走路呀！你留在家裡吧。」阿平只好向朋友們揮手說再見。", ze: "隊長看了看阿平的腿。「你不能走路！你留在家裡。」" },
      { art: A => A.scn(A.room('wnight', { wx: 160, view: A.snow(3, 40, 60, 170) }), A.stove(350, 250, 1), A.shadow(78, 254, 44), A.sit(58, 254, .94, 1, { face: 'happy', a: 6, la: 24, b: -120, hold: (x, y) => A.bowl(x + 6, y - 2, 1) }), A.shadow(256, 256, 34), A.sai(256, 256, 1, -1, { face: 'happy', a: 6, la: 28, b: -120, hold: (x, y) => A.bowl(x + 6, y - 2, 2) })),
        e: [["n","Winter came. The long wall was cold, cold, cold."], ["n","But Ping was safe and warm at home."]],
        c: [["n","Winter came. The snow fell and fell. Far away, the young men stood on the long, cold wall. It was a hard, hard winter. But Ping was at home with his father, safe and warm, with a bowl of hot soup."]],
        z: "冬天來了，雪下個不停。在很遠的地方，年輕人站在又長又冷的城牆上。那是一個好辛苦、好辛苦的冬天。可是，阿平和爸爸待在家裡，平平安安、暖呼呼的，還有一碗熱湯可以喝。", ze: "冬天來了。長長的城牆上好冷、好冷、好冷。可是，阿平在家裡平平安安、暖呼呼的。" },
      { art: A => A.scn(A.land('spring'), A.flower(24, 246, 1.2), A.flower(176, 256, 1.1, '#f3c45f'), A.flower(212, 250, 1, '#f3a5bd'), A.shadow(120, 254, 32), A.ping(118, 250, 1, 1, { face: 'happy', look: 1, lean: 6, a: 40, la: 32, b: 134, ph: 1.4, pony: 10 }), A.shadow(46, 258, 30), A.sai(46, 258, .88, 1, { face: 'happy', a: 46 }), A.shadow(268, 254, 30), A.lad1(268, 254, .94, -1, { face: 'happy', pack: 1, a: 50, b: 130 }), A.shadow(344, 258, 30), A.lad2(342, 258, .94, -1, { face: 'happy', pack: 1, a: 60 }), A.bubble(120, 14, 'Welcome home!')),
        e: [["n","Then it was spring! The young men came home."], ["n","And Ping could walk again!"]],
        c: [["n","At last, it was spring! The trouble was over, and the young men came home. They were thin and tired, but so happy to be back. Ping ran to meet them. His leg was well again!"], ["p","Welcome home!"]],
        z: "春天終於來了！麻煩過去了，年輕人都回家了。他們又瘦又累，可是好開心能回來。阿平跑過去迎接他們，他的腿已經好了！「歡迎回家！」", ze: "然後，春天來了！年輕人都回家了。而且，阿平又可以走路了！" },
      { art: A => A.scn(A.land('spring'), A.shadow(170, 228, 50), A.horse('star', 158, 228, .8, 1, { shut: 1, neck: 16, head: 10 }), A.shadow(222, 250, 26), A.horse('foal', 214, 252, .5, 1, { tail: 10, open: 1 }), A.shadow(46, 256, 32), A.aunt(36, 252, .8, 1, { face: 'happy', a: 56, b: 130 }), A.shadow(98, 260, 30), A.unc(88, 262, .8, 1, { face: 'happy', a: 58 }), A.shadow(318, 256, 32), A.sai(312, 256, .88, -1, { face: 'happy', a: 36, b: 146, chirp: 1 }), A.shadow(370, 258, 28), A.ping(368, 260, .84, -1, { face: 'happy', a: 36, b: 146 }), A.bubble(150, 8, 'Maybe yes, maybe no!')),
        e: [["v","A baby horse! What good luck!"], ["n","Everybody laughed."], ["a","Maybe yes, maybe no!"], ["n","The end."]],
        c: [["n","And who was that, next to Star? It was a baby horse!"], ["v","Three horses now! What good luck!"], ["n","Ping looked at Grandpa Sai. Grandpa Sai looked at Ping. Then everybody laughed and said it together:"], ["a","Maybe yes, maybe no!"], ["n","The end."]],
        z: "咦，星星旁邊的是誰呀？是一匹剛出生的小馬！「現在有三匹馬了！運氣真好呀！」阿平看看塞爺爺，塞爺爺看看阿平。大家都笑了，一起說：「也許是，也許不是！」故事說完了。", ze: "「一匹小馬！運氣真好呀！」大家都笑了。「也許是，也許不是！」故事說完了。" }
    ],
    dict: {
      "a": {"ipa":"/ə/","en":"one","zh":"一個"},
      "again": {"ipa":"/əˈɡen/","en":"one more time","zh":"再一次"},
      "all": {"ipa":"/ɔːl/","en":"every one; every part","zh":"全部、整個"},
      "alone": {"ipa":"/əˈloʊn/","en":"with nobody else","zh":"單獨的、自己一個"},
      "an": {"ipa":"/æn/","en":"one (before a vowel sound)","zh":"一個"},
      "and": {"ipa":"/ænd/","en":"also; plus","zh":"和"},
      "at": {"ipa":"/æt/","en":"in a place or time (at last = finally)","zh":"在（at last：終於）"},
      "away": {"ipa":"/əˈweɪ/","en":"to another place","zh":"離開"},
      "baby": {"ipa":"/ˈbeɪbi/","en":"a very young child or animal","zh":"寶寶、剛出生的"},
      "back": {"ipa":"/bæk/","en":"to the place you were before","zh":"回來"},
      "bad": {"ipa":"/bæd/","en":"not good","zh":"壞的"},
      "be": {"ipa":"/biː/","en":"to live, stay, or feel","zh":"是、在"},
      "big": {"ipa":"/bɪɡ/","en":"not small","zh":"大的"},
      "blew": {"ipa":"/bluː/","en":"pushed air out hard (past of blow)","zh":"吹（過去式）"},
      "boom": {"ipa":"/buːm/","en":"the deep sound of a big drum","zh":"咚（大鼓的聲音）"},
      "bowl": {"ipa":"/boʊl/","en":"a deep, round dish for soup or rice","zh":"碗"},
      "broken": {"ipa":"/ˈbroʊkən/","en":"in pieces; not working","zh":"斷掉的、壞掉的"},
      "bump": {"ipa":"/bʌmp/","en":"the sound of hitting something","zh":"碰（撞到的聲音）"},
      "but": {"ipa":"/bʌt/","en":"a word that shows a change","zh":"但是"},
      "by": {"ipa":"/baɪ/","en":"next to; went by = passed","zh":"在……旁邊；went by：過去了"},
      "called": {"ipa":"/kɔːld/","en":"shouted; gave a name to (past of call)","zh":"大喊；稱呼"},
      "came": {"ipa":"/keɪm/","en":"past of come","zh":"來了"},
      "can't": {"ipa":"/kænt/","en":"can not","zh":"不能"},
      "captain": {"ipa":"/ˈkæptɪn/","en":"the leader of the soldiers","zh":"隊長"},
      "clip": {"ipa":"/klɪp/","en":"clip-clop: the sound of a horse walking","zh":"噠（馬蹄聲）"},
      "clop": {"ipa":"/klɑːp/","en":"clip-clop: the sound of a horse walking","zh":"噠（馬蹄聲）"},
      "cold": {"ipa":"/koʊld/","en":"cool and chilly","zh":"冰冷的"},
      "come": {"ipa":"/kʌm/","en":"move to here","zh":"來"},
      "could": {"ipa":"/kʊd/","en":"was able to","zh":"能夠"},
      "day": {"ipa":"/deɪ/","en":"24 hours; one day = at one time","zh":"日子；one day：有一天"},
      "days": {"ipa":"/deɪz/","en":"more than one day","zh":"日子、好幾天"},
      "did": {"ipa":"/dɪd/","en":"a helper word (did not like = didn't like)","zh":"助動詞（過去式）"},
      "down": {"ipa":"/daʊn/","en":"to a lower place","zh":"向下"},
      "drum": {"ipa":"/drʌm/","en":"a round thing you hit to make a sound","zh":"鼓","k":1},
      "end": {"ipa":"/end/","en":"the last part","zh":"結束"},
      "everybody": {"ipa":"/ˈevribɑːdi/","en":"all the people","zh":"每個人、大家"},
      "far": {"ipa":"/fɑːr/","en":"a long way","zh":"遠"},
      "father": {"ipa":"/ˈfɑːðər/","en":"dad","zh":"爸爸"},
      "fell": {"ipa":"/fel/","en":"came down (past of fall)","zh":"落下"},
      "friend": {"ipa":"/frend/","en":"someone you like and play with","zh":"朋友","k":1},
      "friends": {"ipa":"/frendz/","en":"more than one friend","zh":"朋友們"},
      "gate": {"ipa":"/ɡeɪt/","en":"a door in a fence","zh":"柵門"},
      "gave": {"ipa":"/ɡeɪv/","en":"handed or offered (past of give)","zh":"給了"},
      "go": {"ipa":"/ɡoʊ/","en":"move to a place","zh":"去、走"},
      "gone": {"ipa":"/ɡɔːn/","en":"not here any more","zh":"不見了"},
      "good": {"ipa":"/ɡʊd/","en":"nice; fine; not bad","zh":"好的"},
      "goodbye": {"ipa":"/ˌɡʊdˈbaɪ/","en":"what you say when leaving","zh":"再見"},
      "grandpa": {"ipa":"/ˈɡrænpɑː/","en":"a kind old man; your mom's or dad's father","zh":"爺爺"},
      "grass": {"ipa":"/ɡræs/","en":"the green plant that horses eat","zh":"草"},
      "had": {"ipa":"/hæd/","en":"past of have","zh":"有（過去式）"},
      "hand": {"ipa":"/hænd/","en":"the part at the end of your arm","zh":"手"},
      "happy": {"ipa":"/ˈhæpi/","en":"feeling good","zh":"開心的"},
      "hard": {"ipa":"/hɑːrd/","en":"not easy","zh":"辛苦的、困難的"},
      "has": {"ipa":"/hæz/","en":"a form of have","zh":"有"},
      "have": {"ipa":"/hæv/","en":"own or hold","zh":"有"},
      "he": {"ipa":"/hiː/","en":"that boy or man","zh":"他"},
      "head": {"ipa":"/hed/","en":"the top part of your body, above your neck","zh":"頭"},
      "help": {"ipa":"/help/","en":"do something good for somebody","zh":"幫忙"},
      "her": {"ipa":"/hɜːr/","en":"of that girl; that girl","zh":"她的、她"},
      "hill": {"ipa":"/hɪl/","en":"a small, low mountain","zh":"山坡"},
      "hills": {"ipa":"/hɪlz/","en":"more than one hill","zh":"山坡、小山"},
      "him": {"ipa":"/hɪm/","en":"that boy, man, or animal","zh":"他、牠"},
      "his": {"ipa":"/hɪz/","en":"belonging to him","zh":"他的"},
      "home": {"ipa":"/hoʊm/","en":"the place where you live","zh":"家"},
      "horse": {"ipa":"/hɔːrs/","en":"a big animal that people ride","zh":"馬","k":1},
      "horses": {"ipa":"/ˈhɔːrsɪz/","en":"more than one horse","zh":"馬（複數）"},
      "hot": {"ipa":"/hɑːt/","en":"very warm","zh":"熱的"},
      "in": {"ipa":"/ɪn/","en":"inside","zh":"在……裡面"},
      "is": {"ipa":"/ɪz/","en":"a form of be","zh":"是"},
      "it": {"ipa":"/ɪt/","en":"that thing","zh":"它"},
      "jumped": {"ipa":"/dʒʌmpt/","en":"leaped (past of jump)","zh":"跳"},
      "kicked": {"ipa":"/kɪkt/","en":"hit with a foot (past of kick)","zh":"踢"},
      "last": {"ipa":"/læst/","en":"at last = finally, after a long time","zh":"最後；at last：終於"},
      "laughed": {"ipa":"/læft/","en":"made a happy sound","zh":"笑了"},
      "leg": {"ipa":"/leɡ/","en":"the part of your body you walk with","zh":"腿","k":1},
      "like": {"ipa":"/laɪk/","en":"think something is nice","zh":"喜歡"},
      "lived": {"ipa":"/lɪvd/","en":"had a home; was alive","zh":"住、生活"},
      "long": {"ipa":"/lɔːŋ/","en":"not short","zh":"長的、整整的"},
      "look": {"ipa":"/lʊk/","en":"see or seem a certain way","zh":"看、看起來"},
      "looked": {"ipa":"/lʊkt/","en":"used your eyes (past of look)","zh":"看"},
      "luck": {"ipa":"/lʌk/","en":"good or bad things that just happen","zh":"運氣","k":1},
      "man": {"ipa":"/mæn/","en":"a grown-up boy","zh":"男人"},
      "many": {"ipa":"/ˈmeni/","en":"a lot of","zh":"很多"},
      "maybe": {"ipa":"/ˈmeɪbi/","en":"it can be yes, or it can be no","zh":"也許","k":1},
      "meet": {"ipa":"/miːt/","en":"go to somebody who is coming","zh":"迎接、見面"},
      "men": {"ipa":"/men/","en":"more than one man","zh":"男人們"},
      "moon": {"ipa":"/muːn/","en":"the light in the night sky; here, the wild horse's name","zh":"月亮（野馬的名字）"},
      "morning": {"ipa":"/ˈmɔːr.nɪŋ/","en":"the early part of the day","zh":"早晨"},
      "my": {"ipa":"/maɪ/","en":"of me","zh":"我的"},
      "named": {"ipa":"/neɪmd/","en":"gave a name to; with the name","zh":"取名叫、名叫"},
      "need": {"ipa":"/niːd/","en":"must have","zh":"需要"},
      "neighbors": {"ipa":"/ˈneɪbərz/","en":"people who live near you","zh":"鄰居們","k":1},
      "new": {"ipa":"/nuː/","en":"not old","zh":"新的"},
      "next": {"ipa":"/nekst/","en":"next to = beside","zh":"旁邊（next to：在……旁邊）"},
      "night": {"ipa":"/naɪt/","en":"the dark time when we sleep","zh":"晚上"},
      "no": {"ipa":"/noʊ/","en":"not any","zh":"沒有"},
      "not": {"ipa":"/nɑːt/","en":"a word that means no","zh":"不、沒有"},
      "now": {"ipa":"/naʊ/","en":"at this moment","zh":"現在"},
      "of": {"ipa":"/ʌv/","en":"a word that joins two things","zh":"……的"},
      "old": {"ipa":"/oʊld/","en":"not young","zh":"年老的"},
      "on": {"ipa":"/ɑːn/","en":"touching the top of; put on = wear","zh":"在……上面；put on：背上、穿上"},
      "one": {"ipa":"/wʌn/","en":"the number 1","zh":"一"},
      "only": {"ipa":"/ˈoʊnli/","en":"just one, no more","zh":"唯一的"},
      "open": {"ipa":"/ˈoʊpən/","en":"not closed","zh":"打開的"},
      "ouch": {"ipa":"/aʊtʃ/","en":"you say it when something hurts","zh":"哎喲"},
      "over": {"ipa":"/ˈoʊvər/","en":"finished","zh":"結束了"},
      "packs": {"ipa":"/pæks/","en":"bags you carry on your back","zh":"背包、行李"},
      "ping": {"ipa":"/pɪŋ/","en":"the son's name","zh":"阿平（人名）"},
      "ping's": {"ipa":"/pɪŋz/","en":"of Ping","zh":"阿平的"},
      "poor": {"ipa":"/pʊr/","en":"you say it when you feel sorry for somebody","zh":"可憐的"},
      "put": {"ipa":"/pʊt/","en":"placed (past of put)","zh":"放"},
      "ran": {"ipa":"/ræn/","en":"past of run","zh":"跑了"},
      "ride": {"ipa":"/raɪd/","en":"sit on a horse and go","zh":"騎"},
      "running": {"ipa":"/ˈrʌnɪŋ/","en":"moving fast on legs","zh":"正在跑"},
      "safe": {"ipa":"/seɪf/","en":"not in danger","zh":"安全的"},
      "sai": {"ipa":"/saɪ/","en":"the old man's name","zh":"塞（塞爺爺的名字）"},
      "said": {"ipa":"/sed/","en":"past of say","zh":"說"},
      "she": {"ipa":"/ʃiː/","en":"that girl or woman","zh":"她"},
      "smiled": {"ipa":"/smaɪld/","en":"made a happy face","zh":"微笑了"},
      "snow": {"ipa":"/snoʊ/","en":"soft white ice from the sky","zh":"雪"},
      "so": {"ipa":"/soʊ/","en":"very; also: for this reason","zh":"好、非常；所以"},
      "soldiers": {"ipa":"/ˈsoʊldʒərz/","en":"people who guard a country","zh":"士兵","k":1},
      "some": {"ipa":"/sʌm/","en":"a few; a little","zh":"一些"},
      "son": {"ipa":"/sʌn/","en":"somebody's boy","zh":"兒子"},
      "soup": {"ipa":"/suːp/","en":"hot food that you drink from a bowl","zh":"湯"},
      "spring": {"ipa":"/sprɪŋ/","en":"the warm time after winter","zh":"春天","k":1},
      "star": {"ipa":"/stɑːr/","en":"a small light in the night sky; here, the brown horse's name","zh":"星星（馬的名字）"},
      "stay": {"ipa":"/steɪ/","en":"keep being in one place","zh":"留在、待在"},
      "stood": {"ipa":"/stʊd/","en":"was on two feet (past of stand)","zh":"站"},
      "that": {"ipa":"/ðæt/","en":"the one there","zh":"那個"},
      "the": {"ipa":"/ðə/","en":"this one or that one","zh":"這個、那個"},
      "their": {"ipa":"/ðer/","en":"belonging to them","zh":"她們的"},
      "them": {"ipa":"/ðem/","en":"those people","zh":"他們"},
      "then": {"ipa":"/ðen/","en":"after that","zh":"然後"},
      "there": {"ipa":"/ðer/","en":"there is = something is here","zh":"有（there is）"},
      "they": {"ipa":"/ðeɪ/","en":"those people","zh":"他們"},
      "thin": {"ipa":"/θɪn/","en":"not fat","zh":"瘦的"},
      "three": {"ipa":"/θriː/","en":"the number 3","zh":"三"},
      "tired": {"ipa":"/ˈtaɪərd/","en":"needing to rest","zh":"疲倦的"},
      "to": {"ipa":"/tuː/","en":"toward","zh":"到、向"},
      "together": {"ipa":"/təˈɡeðər/","en":"with each other","zh":"一起"},
      "too": {"ipa":"/tuː/","en":"also; more than you want","zh":"也；太"},
      "trouble": {"ipa":"/ˈtrʌbəl/","en":"a big problem","zh":"麻煩"},
      "two": {"ipa":"/tuː/","en":"the number 2","zh":"二"},
      "up": {"ipa":"/ʌp/","en":"to a higher place","zh":"向上"},
      "village": {"ipa":"/ˈvɪlɪdʒ/","en":"a very small town","zh":"村子"},
      "walk": {"ipa":"/wɔːk/","en":"to move along step by step","zh":"走"},
      "wall": {"ipa":"/wɔːl/","en":"a long, high thing made of stone or earth","zh":"牆、城牆","k":1},
      "wanted": {"ipa":"/ˈwɑːntɪd/","en":"hoped to do (past of want)","zh":"想要"},
      "warm": {"ipa":"/wɔːrm/","en":"a little hot, in a nice way","zh":"溫暖的"},
      "was": {"ipa":"/wʌz/","en":"past of is","zh":"是（過去式）"},
      "waved": {"ipa":"/weɪvd/","en":"moved a hand to say hello or goodbye","zh":"揮手"},
      "we": {"ipa":"/wiː/","en":"you and I","zh":"我們"},
      "welcome": {"ipa":"/ˈwelkəm/","en":"you say it when somebody comes","zh":"歡迎"},
      "well": {"ipa":"/wel/","en":"not hurt or sick","zh":"康復的、健康的"},
      "went": {"ipa":"/went/","en":"past of go","zh":"去、過去"},
      "were": {"ipa":"/wɜːr/","en":"past of are","zh":"是（過去式）"},
      "what": {"ipa":"/wʌt/","en":"shows a strong feeling (What bad luck!)","zh":"多麼（感嘆）"},
      "who": {"ipa":"/huː/","en":"what person","zh":"誰"},
      "whoosh": {"ipa":"/wʊʃ/","en":"the sound of strong wind","zh":"呼（風聲）"},
      "wild": {"ipa":"/waɪld/","en":"living free; not owned by people","zh":"野生的"},
      "windy": {"ipa":"/ˈwɪndi/","en":"with a lot of wind","zh":"風很大的","k":1},
      "winter": {"ipa":"/ˈwɪntər/","en":"the cold time of the year","zh":"冬天","k":1},
      "with": {"ipa":"/wɪð/","en":"together","zh":"和……一起"},
      "yes": {"ipa":"/jes/","en":"not no","zh":"是的、好"},
      "you": {"ipa":"/juː/","en":"the person I talk to","zh":"你"},
      "young": {"ipa":"/jʌŋ/","en":"not old yet","zh":"年輕的"},
      "your": {"ipa":"/jʊr/","en":"of you","zh":"你的"}
    },
    quiz: [["Why did Star run away?","星星為什麼跑走了？",[["She was hungry.","牠肚子餓了"],
      ["The gate blew open.","柵門被風吹開了"],
      ["She did not like Ping.","牠不喜歡阿平"]],1],
      ["Who came home with Star?","誰跟著星星一起回家？",[["a wild horse","一匹野馬"],["a baby bird","一隻小小鳥"],["a big soldier","一個高大的士兵"]],0],
      ["What does Grandpa Sai say every time?","塞爺爺每次都怎麼說？",[["What bad luck!","運氣真壞！"],
      ["Come back!","快回來！"],
      ["Maybe yes, maybe no.","也許是，也許不是"]],2],
      ["Why did Ping stay home?","阿平為什麼留在家裡？",[["He could not walk.","他不能走路"],
      ["He was asleep.","他睡著了"],
      ["He was too old.","他太老了"]],0],
      ["Who was next to Star in the spring?","春天時，誰在星星旁邊？",[["a captain","一位隊長"],["a baby horse","一匹小馬"],["a rabbit","一隻兔子"]],1]],
    plan: [["Day 1","大人唸、孩子聽。唸到第 3 頁先停下來猜一猜：馬不見了，一定是壞運氣嗎？接下來會發生什麼事？"],
      ["Day 2","按「Read the whole book」，孩子跟著唸重複句：What bad luck! / What good luck! / Maybe yes, maybe no.，每一次的 Boom! Boom! Boom! 一起拍桌子。"],
      ["Day 3","孩子自己唸 Easy 版，不會的字點一下看字卡。玩運氣遊戲：大人說一件小事（例：It is raining!），孩子說 Good luck 或 Bad luck，另一個人回 Maybe yes, maybe no.，再想一個相反的理由。"],
      ["Day 4","角色扮演：孩子當塞爺爺，摸著長鬍子說 Maybe yes, maybe no.；大人當鄰居，演 No horse! / Two horses! / A broken leg!，演完交換角色。"],
      ["Day 5","做小測驗，再聊一聊：你有沒有遇過一開始很難過、後來卻變好的事？最後切到 Challenge 版由大人唸。"]]
  });
})();
