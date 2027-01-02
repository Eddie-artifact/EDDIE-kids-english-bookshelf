/* 書本資料：Am I a Butterfly?（取材自《莊子》「莊周夢蝶」，公有領域；文字、情節與插圖為原創：愛睡覺的小熊泰迪、藍色點點睡帽、粉紅殼小蝸牛）
   插圖：可愛小熊、粉彩畫風。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'am-i-a-butterfly',
    title: 'Am I a Butterfly?',
    titleZh: '莊周夢蝶（小熊與蝴蝶）',
    tags: ['12 pages', 'Easy / Challenge'],
    meta: { age: ['lv2'], genre: ['fable'] },
    art: (function () {
      /* 可愛小熊畫風：圓滾滾、粉彩色、柔和咖啡色線條；夢裡換成淡紫粉紅色 */
      const K = '#6f4d43', FUR = '#f4d6a6', FUR2 = '#e9c08a', CRM = '#fff4de', BL = '#7fb6ea', BL2 = '#5c97d6', YE = '#ffdc6b', PK = '#f59aa5';
      const f1 = (v) => (+v).toFixed(1);
      const L = (g, w = 2.2) => `<g stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${g}</g>`;
      const G = (x, y, s, dir, r, g) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * dir * 100) / 100} ${f1(s * 100) / 100}) rotate(${f1(r || 0)})">${g}</g>`;
      const E = (x, y, a, b, c, m = '') => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(b)}" fill="${c}" ${m}/>`;
      const C = (x, y, r, c, m = '') => E(x, y, r, r, c, m);
      let uid = 0;
      const scn = (...g) => { const id = 'pip' + (++uid); return `<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><defs><clipPath id="${id}"><rect width="400" height="260"/></clipPath></defs><g clip-path="url(#${id})">${g.join('')}</g></svg>`; };
      const shadow = (x, y, w) => E(x, y, w, w * .17, '#4b3b52', 'opacity=".16"');
      /* 臉：小熊和蝴蝶共用。e 眼距、r 眼睛大小 */
      const eyes = (o, e, y, r) => { const fc = o.face || 'calm', lx = (o.look || 0) * r * .45, ly = -(o.up || 0) * r * .45;
        if (o.shut || fc === 'sleep' || fc === 'yawn') return L(`<path d="M${-e - r * 1.2} ${y} q${r * 1.2} ${r * 1.1} ${r * 2.4} 0 M${e - r * 1.2} ${y} q${r * 1.2} ${r * 1.1} ${r * 2.4} 0" fill="none"/>`, r * .5);
        if (fc === 'happy') return L(`<path d="M${-e - r * 1.2} ${y + r * .4} q${r * 1.2} ${-r * 1.7} ${r * 2.4} 0 M${e - r * 1.2} ${y + r * .4} q${r * 1.2} ${-r * 1.7} ${r * 2.4} 0" fill="none"/>`, r * .5);
        const q = fc === 'wow' ? 1.3 : 1, one = (x) => E(x + lx, y + ly, r * .88 * q, r * 1.12 * q, '#46302c') + C(x + lx + r * .3, y + ly - r * .42 * q, r * .38 * q, '#fff') + C(x + lx - r * .3, y + ly + r * .45 * q, r * .18 * q, '#fff');
        return one(-e) + one(e); };
      const mouth = (o, y, k) => { const op = (h, w = 6) => L(`<path d="M${-w * k} ${y} h${2 * w * k} q0 ${f1(h * k)} ${-w * k} ${f1(h * k)} q${-w * k} 0 ${-w * k} ${f1(-h * k)}z" fill="#c4605c"/>`, 1.8 * k), fc = o.face;
        return fc === 'yawn' ? L(E(0, y + 5 * k, 8 * k, 10 * k, '#c4605c'), 1.8 * k) + E(0, y + 11 * k, 5 * k, 3.4 * k, '#f3969a') : o.talk > .05 ? op(4 + o.talk * 8) : fc === 'happy' ? op(8) : fc === 'wow' ? L(E(0, y + 3 * k, 4 * k, 5 * k, '#c4605c'), 1.8 * k) : L(fc === 'think' ? `<path d="M${-4 * k} ${y + 2 * k} q${4 * k} ${-3 * k} ${8 * k} 0" fill="none"/>` : `<path d="M${-6 * k} ${y} q${3 * k} ${4 * k} ${6 * k} 0 q${3 * k} ${4 * k} ${6 * k} 0" fill="none"/>`, 1.8 * k); };
      /* 小熊的藍色睡帽：黃點點，和藍蝴蝶的翅膀同一組花色 */
      const cap = (sw = 0) => L(`<path d="M-28 -23 Q-24 -56 6 -61 Q${38 + sw} -65 ${52 + sw} ${-34 + Math.abs(sw) * .3} Q${36 + sw * .5} -46 27 -23z" fill="${BL}"/>`) + C(-10, -40, 4, YE) + C(8, -50, 4, YE) + C(14, -34, 4, YE) + C(29 + sw * .6, -51, 3.4, YE) + L(C(53 + sw, -29 + Math.abs(sw) * .3, 8, '#fffaf0') + `<rect x="-33" y="-30" width="65" height="12" rx="6" fill="#fffaf0"/>`);
      const head = (o = {}) => L(C(-31, -25, 12, FUR) + C(31, -25, 12, FUR)) + C(-32, -25, 6.5, PK) + C(32, -25, 6.5, PK) + L(E(0, 0, 42, 35, FUR)) + E(0, 14, 18, 13, CRM) + (o.nocap ? '' : cap(o.sw)) + E(-29, 10, 8, 5.5, PK, 'opacity=".6"') + E(29, 10, 8, 5.5, PK, 'opacity=".6"') + eyes(o, 18, -1, 5) + mouth(o, 15, 1) + E(0, 7, 6, 4.4, '#5b3d38') + E(-1.8, 5.6, 1.8, 1.1, '#fff', 'opacity=".8"');
      const limb = (x, y, a, len, w = 17) => { const r = a * Math.PI / 180, X = f1(x + Math.cos(r) * len), Y = f1(y - Math.sin(r) * len); return `<path d="M${x} ${y}L${X} ${Y}" stroke="${K}" stroke-width="${w + 4.4}" stroke-linecap="round"/><path d="M${x} ${y}L${X} ${Y}" stroke="${FUR}" stroke-width="${w}" stroke-linecap="round"/>`; };
      /* 站著的小熊：腳底在 (x,y)；a、b 手的角度；ph 走路 */
      const bear = (x, y, s = 1, dir = 1, o = {}) => { const p = o.ph == null ? 0 : Math.sin(o.ph) * 6, ft = (X, d) => L(E(X, -7 - Math.max(0, d), 13, 9, FUR2));
        return G(x, y, s, dir, o.lean, ft(-15, p) + ft(15, -p) + L(C(-32, -26, 8, FUR2)) + limb(-24, -54, o.b ?? -120, o.lb || 22) + L(`<path d="M-26 -58 Q-38 -30 -30 -14 Q-20 -4 0 -4 Q20 -4 30 -14 Q38 -30 26 -58z" fill="${FUR}"/>`) + E(0, -28, 20, 20, CRM) + (o.over ? '' : limb(24, -54, o.a ?? -60, o.la || 22)) + `<g transform="translate(0 -88) rotate(${f1(o.tilt || 0)})">${head(o)}</g>` + (o.over ? limb(24, -54, o.a ?? 70, o.la || 26) : '')); };
      /* 坐著的小熊：腳掌朝前 */
      const sit = (x, y, s = 1, dir = 1, o = {}) => { const pad = (X) => L(C(X, -12, 14, FUR)) + E(X, -9, 6, 5, PK) + C(X - 6, -18, 2.3, PK) + C(X, -20, 2.3, PK) + C(X + 6, -18, 2.3, PK);
        return G(x, y, s, dir, o.lean, limb(-24, -46, o.b ?? -120, o.lb || 22) + L(`<path d="M-24 -52 Q-42 -20 -30 -6 Q0 4 30 -6 Q42 -20 24 -52z" fill="${FUR}"/>`) + E(0, -24, 20, 18, CRM) + pad(-26) + pad(26) + (o.over ? '' : limb(24, -46, o.a ?? -60, o.la || 22)) + `<g transform="translate(0 -80) rotate(${f1(o.tilt || 0)})">${head(o)}</g>` + (o.over ? limb(24, -46, o.a ?? 70, o.la || 26) : '')); };
      /* 趴著睡的小熊：br 呼吸 0~1 */
      const lie = (x, y, s = 1, dir = 1, o = {}) => { const b = (o.br || 0) * 4; return G(x, y, s, dir, 0, L(C(76, -30 - b, 8, FUR2) + `<path d="M-20 -2 Q-24 ${f1(-52 - b)} 26 ${f1(-56 - b)} Q74 ${f1(-54 - b)} 78 -16 Q78 -2 60 -2z" fill="${FUR}"/>` + E(62, -8, 17, 9, FUR2) + E(-52, -8, 17, 9, FUR) + E(16, -8, 17, 9, FUR)) + `<g transform="translate(-18 ${f1(-36 - b * .5)}) rotate(${f1(o.tilt ?? -5)})">${head({ face: 'sleep', ...o })}</g>`); };
      /* 藍蝴蝶：中心在 (x,y)；f 翅膀張開 0~1；cap 戴睡帽（夢裡的小熊） */
      const fly = (x, y, s = 1, o = {}) => { const w = .28 + .72 * (o.f ?? 1);
        const side = (d) => `<g transform="scale(${f1(d * w * 100) / 100} 1)">` + L(`<path d="M2 6 Q30 2 42 18 Q46 40 28 44 Q12 42 2 14z" fill="${BL2}"/><path d="M2 2 Q8 -44 44 -46 Q66 -42 60 -14 Q50 10 2 9z" fill="${BL}"/>`) + C(44, -28, 7, YE) + C(26, -18, 5, YE) + C(46, -11, 4, YE) + C(28, 28, 6, YE) + '</g>';
        if (o.only) return G(x, y, s, 1, o.r, side(-1) + side(1)); return G(x, y, s, o.dir || 1, o.r, side(-1) + side(1) + L(E(0, 12, 8, 20, CRM)) + L('<path d="M-7 12 h14 M-7 20 h14" fill="none"/>', 1.4) + `<g transform="translate(0 -15)">` + L(`<path d="M-7 -15 Q-10 -30 -20 -31 M7 -15 Q10 -30 20 -31" fill="none"/>` + C(-21, -31, 3.4, YE) + C(21, -31, 3.4, YE) + C(0, 0, 18, CRM)) + E(-11, 5, 4, 2.8, PK, 'opacity=".65"') + E(11, 5, 4, 2.8, PK, 'opacity=".65"') + eyes(o, 7, 0, 3) + mouth(o, 6, .55) + (o.cap ? `<g transform="translate(0 1) scale(.52)">${cap(o.sw)}</g>` : '') + '</g>'); };
      /* 粉紅殼小蝸牛：腳底在 (x,y)，朝右 */
      const snail = (x, y, s = 1, dir = 1, o = {}) => G(x, y, s, dir, 0, L(`<path d="M-30 0 Q-26 -9 -8 -8 L8 -10 Q10 -30 22 -31 Q35 -30 33 -16 Q32 0 18 0z" fill="#ffe9b8"/><path d="M18 -30 L${15 + (o.st || 0)} -42 M27 -30 L${30 + (o.st || 0)} -42" fill="none"/>` + C(15 + (o.st || 0), -43, 2.6, '#ffe9b8') + C(30 + (o.st || 0), -43, 2.6, '#ffe9b8') + C(-7, -21, 18, '#f7a8b8') + `<path d="M-7 -21 q5 -4 6 2 q-1 8 -9 6 q-9 -4 -6 -13 q6 -9 16 -4 q5 4 5 10" fill="none"/>`, 2) + E(29, -13, 3.4, 2.4, PK, 'opacity=".7"') + `<g transform="translate(23 -20)">${eyes(o, 4.4, 0, 2.2)}${mouth(o, 4, .42)}</g>`);
      const flower = (x, y, s = 1, c = '#ff9b9b', o = {}) => { const n = o.n || 6, h = o.h ?? 46, R = o.r || 0; let p = ''; for (let i = 0; i < n; i++) p += `<ellipse cx="0" cy="-15" rx="${f1(56 / n)}" ry="13" fill="${c}" transform="rotate(${f1(i * 360 / n)})"/>`;
        return G(x, y, s, 1, R, (h ? L(`<path d="M0 0 Q-4 ${-h / 2} 0 ${-h}" fill="none" stroke="#6ba368" stroke-width="5"/>`, 5) + `<path d="M0 ${-h * .3} Q16 ${-h * .3 - 16} 24 ${-h * .3 - 6} Q16 ${-h * .3 + 6} 0 ${-h * .3}z M0 ${-h * .45} Q-16 ${-h * .45 - 14} -23 ${-h * .45 - 4} Q-14 ${-h * .45 + 6} 0 ${-h * .45}z" fill="#8cc47d"/>` : '') + `<g transform="translate(0 ${-h})">${L(p, 1.8)}${L(C(0, 0, 9.5, '#ffe28a'), 1.8)}${o.face ? eyes({}, 4, -1, 1.8) + mouth({}, 3, .4) : ''}</g>`); };
      const grass = (x, y, s = 1, c = '#83bd72') => G(x, y, s, 1, 0, `<path d="M-14 0 Q-16 -11 -21 -15 Q-10 -13 -7 -3 Q-6 -16 0 -23 Q4 -14 5 -3 Q10 -12 19 -14 Q14 -7 14 0z" fill="${c}"/>`);
      const cloud = (x, y, s = 1, c = '#fff', op = .9) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" fill="${c}" opacity="${op}"><ellipse rx="34" ry="12"/><circle cx="-12" cy="-9" r="14"/><circle cx="10" cy="-12" r="17"/></g>`;
      const tree = (x, y, s = 1) => G(x, y, s, 1, 0, L(`<path d="M-13 0 Q-7 -40 -12 -90 H12 Q7 -40 15 0z" fill="#c08e6b"/>`) + L(`<path d="M-52 -84 Q-82 -98 -66 -126 Q-70 -160 -34 -160 Q-14 -186 16 -168 Q52 -172 58 -138 Q82 -116 58 -92 Q36 -70 6 -82 Q-24 -68 -52 -84z" fill="#a8d492"/>`) + `<path d="M-40 -130 q8 -10 18 -4 M4 -146 q10 -8 18 0 M-8 -108 q9 -8 18 -1 M34 -116 q7 -6 13 0" fill="none" stroke="#7fb56f" stroke-width="4" stroke-linecap="round"/>`);
      const zzz = (x, y, t = 0, c = '#7f7fc4') => [0, 1, 2].map((i) => { const q = (t * .35 + i / 3) % 1; return `<text x="${f1(x + q * 30 + Math.sin(q * 7) * 4)}" y="${f1(y - q * 46)}" font-family="Andika,Verdana,'DejaVu Sans',sans-serif" font-weight="700" font-size="${f1(12 + q * 14)}" fill="${c}" opacity="${f1(Math.sin(q * Math.PI) * 100) / 100}">z</text>`; }).join('');
      /* 想像泡泡：中心 (x,y)，小圓點往 (tx,ty) */
      const idea = (x, y, s, tx, ty, inner = '') => { const b = `<ellipse rx="54" ry="36"/><circle cx="-40" cy="-13" r="20"/><circle cx="-12" cy="-28" r="21"/><circle cx="20" cy="-28" r="21"/><circle cx="44" cy="-8" r="19"/><circle cx="34" cy="19" r="17"/><circle cx="-6" cy="24" r="18"/><circle cx="-34" cy="18" r="17"/>`, p = (k, r) => C(x + (tx - x) * k, y + (ty - y) * k, r, '#fffdf8');
        return L(p(.78, 5.5) + p(1, 3.5), 1.8) + `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" fill="#fffdf8">${L(b, 5)}${b}</g>` + inner; };
      const drop = (x, y, s = 1) => G(x, y, s, 1, 0, L('<path d="M0 -15 Q12 1 9 8 Q5 15 0 15 Q-5 15 -9 8 Q-12 1 0 -15z" fill="#8fd0f0"/>', 2) + E(-3, 5, 2, 4, '#fff', 'opacity=".8"'));
      const splash = (x, y, k = .5) => [-2.7, -2.1, -1.57, -1, -.45].map((a) => `<circle cx="${f1(x + Math.cos(a) * (9 + k * 20))}" cy="${f1(y + Math.sin(a) * (7 + k * 18) + k * k * 9)}" r="${f1(3.6 - k * 2)}" fill="#8fd0f0" stroke="${K}" stroke-width="1.2" opacity="${f1((1 - k * k) * 100) / 100}"/>`).join('');
      const wind = (x, y, s = 1, op = .9) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="${op}"><path d="M0 0 H52 q16 0 14 -13 q-4 -10 -14 -5"/><path d="M12 12 H80 q14 1 12 12 q-4 8 -12 4"/><path d="M-8 24 H34"/></g>`;
      const star = (x, y, s = 1, op = 1) => `<path transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 100) / 100})" opacity="${op}" d="M0 -9 Q1.5 -1.5 9 0 Q1.5 1.5 0 9 Q-1.5 1.5 -9 0 Q-1.5 -1.5 0 -9z" fill="#fff6c9"/>`;
      const leaf = (x, y, s = 1, r = 0) => G(x, y, s, 1, r, L('<path d="M-13 4 Q-8 -11 13 -8 Q10 8 -13 4z M-13 4 L7 -5" fill="#a8d492"/>', 1.6));
      /* 背景：day 草地、gold 黃昏、dream 夢、rain 夢裡下雨 */
      const M = { day: ['#bfe5f2', '#fdf6df', '#cfe9b8', '#b4dc9c', '#9fd088'], gold: ['#ffd1a8', '#fff0cd', '#e9e3a4', '#d2dc92', '#bbd083'], dream: ['#cdbdf2', '#ffdbe8', '#d9c9f4', '#c4dcf0', '#b0e0d2'], rain: ['#a9a8d6', '#d9cfe6', '#b9b3dc', '#a9bfdc', '#98c8c4'] };
      const land = (m, o = {}) => { const c = M[m], id = 'pgr' + (++uid), dr = m === 'dream' || m === 'rain', air = o.air;
        return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect x="-60" y="-8" width="520" height="310" fill="url(#${id})"/>`
          + (dr ? [[50, 40, 26], [340, 70, 34], [200, 30, 18], [120, 110, 20], [270, 130, 16], [385, 150, 22], [20, 150, 18]].map((p) => C(p[0], p[1], p[2], '#fff', 'opacity=".22"')).join('') : m === 'day' ? C(352, 88, 34, '#fff', 'opacity=".5"') + C(352, 88, 22, '#ffd873') : C(330, 132, 44, '#fff', 'opacity=".35"') + C(330, 132, 30, '#ffb877'))
          + (m === 'rain' ? '' : cloud(80, 92, .9, '#fff', .8) + cloud(262, 74, .7, '#fff', .7))
          + (m === 'dream' ? [[36, 84], [150, 70], [228, 106], [318, 84], [376, 112], [100, 134]].map((p, i) => star(p[0], p[1], .6 + (i % 3) * .25)).join('') : '')
          + (air ? [[-10, 262, 2], [90, 276, 2.3], [220, 272, 2.2], [340, 262, 2.4], [430, 276, 2]].map((p) => cloud(p[0], p[1], p[2], '#fff', 1)).join('') + `<rect x="-60" y="247" width="520" height="60" fill="#fff"/>`
            : `<path d="M-60 170 Q60 126 170 160 Q290 122 460 160 V302 H-60z" fill="${c[2]}"/><path d="M-60 198 Q100 166 220 190 Q330 174 460 196 V302 H-60z" fill="${c[3]}"/><path d="M-60 236 Q120 216 250 232 Q350 240 460 226 V302 H-60z" fill="${c[4]}"/>` + [[40, 214], [122, 206], [310, 212], [372, 220], [232, 216]].map((p, i) => C(p[0], p[1], 2.6, ['#fff', '#ffe28a', '#ffc4cf'][i % 3])).join('')); };
      return { ink: (s) => s, PAPER: '', INK: L, scn, G, shadow, head, bear, sit, lie, fly, snail, flower, grass, cloud, tree, zzz, idea, drop, splash, wind, star, leaf, land };
    })(),
    pics: {"butterfly":"🦋","butterflies":"🦋","bear":"🐻","wings":"🪽","wing":"🪽","nose":"👃","dream":"💭","dreaming":"💭","dance":"💃","danced":"💃","flower":"🌸","flowers":"🌸","raindrop":"💧","snail":"🐌","soft":"🧸","light":"🪶","asleep":"😴","sleepy":"🥱","yawn":"🥱","sun":"☀️","wind":"🌬️","leaf":"🍃","grass":"🌿","sky":"🌤️","cloud":"☁️","ears":"👂","eyes":"👀","paws":"🐾","tummy":"🧸","red":"🔴","yellow":"🟡","pink":"🌸","blue":"🔵","happy":"😄","smile":"😊","song":"🎵","home":"🏠","warm":"☀️","flew":"🦋"},
    cover: A => A.scn(A.land('day'), A.flower(34, 246, 1.1, '#ffb0a8'), A.flower(372, 236, 1, '#ffd873'), A.shadow(150, 236, 84), A.lie(130, 236, 1.05, 1), A.idea(262, 78, 1.42, 172, 150, A.G(262, 78, 1, 1, 0, A.fly(0, 2, .86, { cap: 1, face: 'happy', r: 8 }))), A.snail(320, 248, 1, -1, { up: 1 })),
    cast: {
      m: { en: 'Teddy', zh: '泰迪', color: 'light-dark(#2f6db0,#a9cff5)' },
      s: { en: 'Snail', zh: '小蝸牛', color: 'light-dark(#b0436a,#f7a8c4)' }
    },
    pages: [
      { art: A => A.scn(A.land('day'), A.tree(52, 226, 1.05), A.flower(300, 240, .9, '#ffb0a8'), A.flower(376, 246, 1, '#ffd873'), A.shadow(196, 246, 46), A.sit(196, 246, 1.25, 1, { face: 'yawn', a: 64, la: 24, b: 118, lb: 24 }), A.snail(326, 250, 1, -1, { up: 1 }), A.leaf(120, 122, .9, 20), A.leaf(290, 118, .8, -30)),
        e: [["n","The sun was warm. The grass was soft."], ["n","Teddy gave a big, big yawn."]],
        c: [["n","It was a warm, sleepy day. The grass was soft, and the wind sang a little song. Teddy the bear gave a big, big yawn."]],
        z: "這是暖洋洋、讓人想睡覺的一天。草地軟軟的，風兒輕輕哼著歌。小熊泰迪打了一個好大、好大的呵欠。", ze: "太陽暖暖的，草地軟軟的。泰迪打了一個好大、好大的呵欠。" },
      { art: A => A.scn(A.land('day'), A.flower(44, 246, 1, '#ffd873'), A.flower(356, 240, 1, '#ffb0a8'), A.shadow(196, 252, 58), A.sit(196, 252, 1.55, 1, { face: 'wow', up: .6, a: -50, b: -130 }), A.fly(196, 125, .46, { face: 'happy', f: .6 }), A.snail(330, 252, 1, -1, { up: 1, face: 'wow' }), A.bubble(286, 34, 'Hello!')),
        e: [["n","A blue butterfly sat on his nose."], ["m","Hello! You are so light!"]],
        c: [["n","Flip, flap! A blue butterfly came down from the sky. It sat right on his nose!"], ["m","Hello! You are as light as a leaf!"], ["n","said Teddy."]],
        z: "啪答、啪答！一隻藍蝴蝶從天上飛下來，剛好停在他的鼻子上！「你好！你跟葉子一樣輕耶！」泰迪說。", ze: "一隻藍蝴蝶停在他的鼻子上。「你好！你好輕喔！」" },
      { art: A => A.scn(A.land('day'), A.tree(350, 222, 1), A.flower(40, 244, 1, '#ffb0a8'), A.shadow(170, 238, 92), A.lie(146, 238, 1.2, 1), A.zzz(170, 118, 1), A.snail(300, 250, 1, -1, { shut: 1 }), A.fly(262, 118, .6, { f: .6, r: 14 })),
        e: [["n","Teddy lay down on the grass."], ["n","He closed his eyes. Zzz..."]],
        c: [["n","Teddy lay down on the soft grass, and the snail lay down, too. His eyes closed slowly, slowly, slowly. Zzz..."]],
        z: "泰迪在軟軟的草地上趴下來，小蝸牛也趴了下來。他的眼睛慢慢、慢慢、慢慢閉上了。呼嚕……", ze: "泰迪在草地上趴下來，閉上眼睛。呼嚕……" },
      { art: A => A.scn(A.land('dream'), A.flower(40, 250, 1.1, '#ffb7cf'), A.flower(104, 256, .8, '#ffe08a'), A.flower(352, 252, 1.15, '#d5b4f2'), A.fly(200, 142, 1.75, { cap: 1, face: 'wow' }), A.bubble(150, 10, 'I am a butterfly!')),
        e: [["n","Flip, flap! Teddy had wings!"], ["m","I am a butterfly!"]],
        c: [["n","Flip, flap! What was that sound? Teddy looked. He had two big, blue wings!"], ["m","Wow! I am a butterfly!"]],
        z: "啪答、啪答！那是什麼聲音？泰迪轉頭一看，他有一對大大的藍翅膀！「哇！我是一隻蝴蝶！」", ze: "啪答、啪答！泰迪有翅膀了！「我是一隻蝴蝶！」" },
      { art: A => A.scn(A.land('dream', { air: 1 }), A.wind(26, 84, 1.1), A.wind(280, 188, 1), A.leaf(92, 170, 1.1, -20), A.leaf(330, 92, 1, 30), A.leaf(276, 60, .8, 80), A.fly(200, 140, 1.4, { cap: 1, face: 'happy', r: 18, sw: -8 }), A.star(130, 60, 1.3), A.star(300, 142, 1.1)),
        e: [["n","Up, up, up he flew."], ["m","I can dance in the wind!"]],
        c: [["n","Up, up, up he flew. He danced to the left. He danced to the right."], ["m","Look at me! I can dance in the wind!"]],
        z: "飛呀、飛呀、飛上去！他往左邊跳一跳，往右邊跳一跳。「看我！我會在風裡跳舞！」", ze: "飛呀、飛呀、飛上去！「我會在風裡跳舞！」" },
      { art: A => A.scn(A.land('dream'), A.flower(76, 258, 2.2, '#ff9a9a', { face: 1 }), A.fly(328, 118, 1.05, { cap: 1, face: 'happy', r: 12 }), A.flower(200, 258, 2.3, '#ffe08a', { face: 1, n: 8 }), A.flower(324, 258, 2.2, '#ffb7dc', { face: 1 }), A.snail(262, 252, .9, -1, { look: .6 }), A.bubble(92, 24, 'Can you find me?')),
        e: [["n","He hid in the flowers. Red, yellow, pink!"], ["m","Can you find me?"]],
        c: [["n","Then he hid in the flowers. Is he in the red one? No! Is he in the yellow one? No! Is he in the pink one?"], ["m","Yes! Here I am!"]],
        z: "接著，他躲進花叢裡。他在紅色的花裡嗎？不在！在黃色的花裡嗎？不在！在粉紅色的花裡嗎？「答對了！我在這裡！」", ze: "他躲進花叢裡。紅色、黃色、粉紅色！「你找得到我嗎？」" },
      { art: A => A.scn(A.land('dream'), A.flower(36, 250, 1.1, '#ffb7cf'), A.flower(374, 254, 1, '#ffe08a'), A.shadow(120, 244, 50), A.snail(112, 244, 1.9, 1, { up: 1, talk: .4 }), A.fly(300, 136, 1.35, { cap: 1, r: -8, look: -1, face: 'wow' }), A.bubble(12, 88, 'Are you a bear?')),
        e: [["s","Are you a bear?"], ["n","asked the snail."], ["m","A bear? No, no! I am a butterfly!"]],
        c: [["n","A little snail looked up at him."], ["s","Hello! Are you a bear?"], ["m","A bear? What is a bear? I am a butterfly!"], ["n","Teddy did not remember the bear at all."]],
        z: "一隻小蝸牛抬頭看他。「你好！你是小熊嗎？」「小熊？小熊是什麼？我是蝴蝶呀！」泰迪完全忘了小熊的事。", ze: "「你是小熊嗎？」小蝸牛問。「小熊？不是、不是！我是蝴蝶！」" },
      { art: A => A.scn(A.land('rain'), A.cloud(120, 48, 1.7, '#8f92c0', 1), A.cloud(290, 40, 1.9, '#9da0ca', 1), A.flower(50, 252, 1.1, '#e8a9c6'), A.flower(354, 252, 1.1, '#e6cf90'), A.drop(92, 124, 1), A.drop(330, 104, 1.1), A.drop(132, 186, .8), A.drop(306, 192, .9), A.fly(206, 156, 1.5, { cap: 1, face: 'wow', up: 1, f: .8 }), A.drop(207, 92, 1.1)),
        e: [["n","Plop! A raindrop fell on his wing."], ["n","Plop! A raindrop fell on his nose."]],
        c: [["n","Then a big, gray cloud came. Plop! A raindrop fell on his wing. Plop! A raindrop fell on his nose."], ["m","My nose? Do butterflies have a nose?"]],
        z: "這時，飄來一朵大大的灰雲。滴答！一顆雨滴落在他的翅膀上。滴答！一顆雨滴落在他的鼻子上。「我的鼻子？蝴蝶有鼻子嗎？」", ze: "滴答！一顆雨滴落在他的翅膀上。滴答！一顆雨滴落在他的鼻子上。" },
      { art: A => A.scn(A.land('gold'), A.tree(360, 222, .95), A.flower(36, 246, 1, '#ffb0a8'), A.shadow(182, 250, 44), A.bear(182, 250, 1.28, 1, { face: 'wow', a: 38, b: 142, la: 26, lb: 26 }), A.snail(306, 252, 1, -1, { up: 1 }), A.bubble(214, 14, 'I am a bear!')),
        e: [["n","Teddy woke up. No wings! Two paws! One round tummy!"], ["m","I am a bear!"]],
        c: [["n","Teddy opened his eyes. He looked for his wings. No wings! He had two paws, two ears, and one round tummy."], ["m","Oh! I am a bear! It was a dream!"]],
        z: "泰迪睜開眼睛，找一找他的翅膀。沒有翅膀！只有兩隻熊掌、兩隻耳朵，還有一個圓圓的肚子。「啊！我是小熊！原來是一場夢！」", ze: "泰迪醒來了。沒有翅膀！兩隻熊掌！一個圓圓的肚子！「我是小熊！」" },
      { art: A => A.scn(A.land('gold'), A.flower(284, 254, 2.1, '#ffb0a8', { n: 7 }), A.fly(284, 140, .95, { shut: 1, f: .75 }), A.zzz(312, 112, 1.4), A.shadow(120, 250, 46), A.bear(120, 250, 1.2, 1, { face: 'calm', look: 1, a: 20, b: -120, lean: 5 }), A.snail(208, 252, .95, 1, { up: 1 })),
        e: [["n","The blue butterfly was asleep on a flower."], ["m","Look! Is it dreaming, too?"]],
        c: [["n","Then Teddy saw the blue butterfly. It was asleep on a flower, and it had a little smile."], ["m","Look! Is it dreaming, too? Is it dreaming about me?"]],
        z: "接著，泰迪看到那隻藍蝴蝶，牠在一朵花上睡著了，嘴邊還掛著小小的微笑。「你看！牠也在作夢嗎？牠是不是夢見我了？」", ze: "藍蝴蝶在一朵花上睡著了。「你看！牠也在作夢嗎？」" },
      { art: A => A.scn(A.land('gold'), A.flower(322, 254, 1.5, '#ffb0a8', { n: 7 }), A.fly(322, 172, .72, { shut: 1, f: .75 }), A.idea(312, 62, .98, 322, 132, A.sit(312, 94, .52, 1, { face: 'happy', a: 40, b: 140 })), A.shadow(96, 250, 44), A.sit(96, 250, 1.12, 1, { face: 'think', up: 1, look: .5, over: 1, a: 82, la: 24, tilt: 5 }), A.idea(184, 62, .98, 146, 118, A.fly(184, 62, .62, { cap: 1, face: 'happy' })), A.snail(222, 254, .95, -1, { up: 1 })),
        e: [["m","Am I a bear with a butterfly dream?"], ["m","Or a butterfly with a bear dream?"]],
        c: [["n","Teddy sat down. He thought, and thought, and thought."], ["m","Am I a bear with a butterfly dream? Or am I a butterfly with a bear dream?"]],
        z: "泰迪坐下來，想呀想，想呀想。「我是一隻夢見蝴蝶的小熊？還是一隻夢見小熊的蝴蝶呢？」", ze: "「我是一隻夢見蝴蝶的小熊？」「還是一隻夢見小熊的蝴蝶？」" },
      { art: A => A.scn(A.land('gold'), A.flower(34, 248, 1.1, '#ffd873'), A.flower(372, 250, 1.1, '#ffb0a8'), A.shadow(164, 250, 40), A.bear(164, 246, 1.22, 1, { face: 'happy', a: 28, b: 152, la: 28, lb: 28, lean: -6, ph: 1.4 }), A.fly(292, 120, .95, { face: 'happy', r: 12 }), A.snail(280, 252, 1.05, -1, { face: 'happy' }), A.star(238, 88, 1.2), A.star(60, 110, 1.3), A.star(346, 172, 1)),
        e: [["m","Bear or butterfly, I am happy!"], ["n","Flip, flap! They danced and danced."], ["n","The end."]],
        c: [["s","So, who are you?"], ["n","asked the snail."], ["m","Bear or butterfly, I am happy!"], ["n","Flip, flap! Teddy danced home, and the blue butterfly danced, too."], ["n","The end."]],
        z: "「那麼，你到底是誰呢？」小蝸牛問。「小熊也好，蝴蝶也好，我都很開心！」啪答、啪答！泰迪一路跳著舞回家，藍蝴蝶也跟著一起跳舞。故事說完了。", ze: "「小熊也好，蝴蝶也好，我都很開心！」啪答、啪答！他們跳舞跳個不停。故事說完了。" }
    ],
    dict: {
      "a": {"ipa":"/ə/","en":"one","zh":"一個"},
      "about": {"ipa":"/əˈbaʊt/","en":"of; to do with","zh":"關於"},
      "all": {"ipa":"/ɔːl/","en":"every one; every part","zh":"全部、整個"},
      "am": {"ipa":"/æm/","en":"is (with I)","zh":"是"},
      "and": {"ipa":"/ænd/","en":"also; plus","zh":"和"},
      "are": {"ipa":"/ɑːr/","en":"a form of be","zh":"是"},
      "as": {"ipa":"/æz/","en":"the same as (as light as a leaf)","zh":"像……一樣"},
      "asked": {"ipa":"/æskt/","en":"said a question","zh":"問"},
      "asleep": {"ipa":"/əˈsliːp/","en":"sleeping; not awake","zh":"睡著的","k":1},
      "at": {"ipa":"/æt/","en":"in a place or time","zh":"在"},
      "bear": {"ipa":"/ber/","en":"a big, furry animal","zh":"熊","k":1},
      "big": {"ipa":"/bɪɡ/","en":"not small","zh":"大的"},
      "blue": {"ipa":"/bluː/","en":"the color of a clear sky","zh":"藍色的"},
      "butterflies": {"ipa":"/ˈbʌtərflaɪz/","en":"more than one butterfly","zh":"蝴蝶（複數）"},
      "butterfly": {"ipa":"/ˈbʌtərflaɪ/","en":"an insect with big, pretty wings","zh":"蝴蝶","k":1},
      "came": {"ipa":"/keɪm/","en":"past of come","zh":"來了"},
      "can": {"ipa":"/kæn/","en":"is able to","zh":"可以、能夠"},
      "closed": {"ipa":"/kloʊzd/","en":"shut (past of close)","zh":"閉上"},
      "cloud": {"ipa":"/klaʊd/","en":"a soft white shape floating in the sky","zh":"雲朵"},
      "dance": {"ipa":"/dæns/","en":"move your body to music","zh":"跳舞","k":1},
      "danced": {"ipa":"/dænst/","en":"past of dance","zh":"跳舞（過去式）"},
      "day": {"ipa":"/deɪ/","en":"24 hours; not night","zh":"一天、白天"},
      "did": {"ipa":"/dɪd/","en":"a helper word (did not remember)","zh":"助動詞（過去式）"},
      "do": {"ipa":"/duː/","en":"a helper word for asking","zh":"助動詞（問句用）"},
      "down": {"ipa":"/daʊn/","en":"to a lower place","zh":"向下"},
      "dream": {"ipa":"/driːm/","en":"a story in your mind when you sleep","zh":"夢、美夢","k":1},
      "dreaming": {"ipa":"/ˈdriːmɪŋ/","en":"having a dream","zh":"正在作夢"},
      "ears": {"ipa":"/ɪrz/","en":"the parts on your head for hearing","zh":"耳朵"},
      "end": {"ipa":"/end/","en":"the last part","zh":"結束"},
      "eyes": {"ipa":"/aɪz/","en":"you see with them","zh":"眼睛"},
      "fell": {"ipa":"/fel/","en":"went down (past of fall)","zh":"掉落了"},
      "find": {"ipa":"/faɪnd/","en":"look for and see","zh":"找到"},
      "flap": {"ipa":"/flæp/","en":"the sound and move of wings","zh":"啪答（拍翅膀）"},
      "flew": {"ipa":"/fluː/","en":"went through the air (past of fly)","zh":"飛"},
      "flip": {"ipa":"/flɪp/","en":"a quick, light move","zh":"啪（輕快的動作）"},
      "flower": {"ipa":"/ˈflaʊər/","en":"a pretty colorful plant blossom","zh":"花朵"},
      "flowers": {"ipa":"/ˈflaʊərz/","en":"pretty colorful plants","zh":"花朵","k":1},
      "for": {"ipa":"/fɔːr/","en":"looked for = tried to find","zh":"looked for：尋找"},
      "from": {"ipa":"/frʌm/","en":"starting at","zh":"從"},
      "gave": {"ipa":"/ɡeɪv/","en":"handed or offered (past of give)","zh":"給了"},
      "grass": {"ipa":"/ɡræs/","en":"the thin green plants on the ground","zh":"草地"},
      "gray": {"ipa":"/ɡreɪ/","en":"a color between black and white","zh":"灰色的"},
      "had": {"ipa":"/hæd/","en":"past of have","zh":"有（過去式）"},
      "happy": {"ipa":"/ˈhæpi/","en":"feeling good","zh":"開心的"},
      "have": {"ipa":"/hæv/","en":"own; there is on your body","zh":"有"},
      "he": {"ipa":"/hiː/","en":"that boy or man","zh":"他"},
      "hello": {"ipa":"/həˈloʊ/","en":"a friendly word to greet someone","zh":"你好"},
      "here": {"ipa":"/hɪr/","en":"in this place","zh":"這裡"},
      "hid": {"ipa":"/hɪd/","en":"went where no one could see (past of hide)","zh":"躲起來了"},
      "him": {"ipa":"/hɪm/","en":"that boy (looked up at him)","zh":"他（受詞）"},
      "his": {"ipa":"/hɪz/","en":"belonging to him","zh":"他的"},
      "home": {"ipa":"/hoʊm/","en":"the place where you live","zh":"家"},
      "i": {"ipa":"/aɪ/","en":"me","zh":"我"},
      "in": {"ipa":"/ɪn/","en":"inside","zh":"在……裡面"},
      "is": {"ipa":"/ɪz/","en":"a form of be","zh":"是"},
      "it": {"ipa":"/ɪt/","en":"that thing","zh":"它"},
      "lay": {"ipa":"/leɪ/","en":"put the body down flat (past of lie)","zh":"躺下、趴下"},
      "leaf": {"ipa":"/liːf/","en":"a flat green part of a plant","zh":"葉子"},
      "left": {"ipa":"/left/","en":"the side that is not right","zh":"左邊"},
      "light": {"ipa":"/laɪt/","en":"not heavy","zh":"輕的","k":1},
      "little": {"ipa":"/ˈlɪtl/","en":"small","zh":"小小的"},
      "look": {"ipa":"/lʊk/","en":"see or seem a certain way","zh":"看、看起來"},
      "looked": {"ipa":"/lʊkt/","en":"used the eyes (past of look)","zh":"看"},
      "me": {"ipa":"/miː/","en":"the person who is talking","zh":"我"},
      "my": {"ipa":"/maɪ/","en":"of me","zh":"我的"},
      "no": {"ipa":"/noʊ/","en":"not any","zh":"沒有"},
      "nose": {"ipa":"/noʊz/","en":"the part on a face used to smell","zh":"鼻子","k":1},
      "not": {"ipa":"/nɑːt/","en":"word that means no","zh":"不要、不"},
      "oh": {"ipa":"/oʊ/","en":"a sound of surprise","zh":"喔"},
      "on": {"ipa":"/ɑːn/","en":"touching the top of","zh":"在……上面"},
      "one": {"ipa":"/wʌn/","en":"the number 1","zh":"一"},
      "opened": {"ipa":"/ˈoʊpənd/","en":"made not closed (past of open)","zh":"張開"},
      "or": {"ipa":"/ɔːr/","en":"this one, not that one","zh":"或是、還是"},
      "paws": {"ipa":"/pɔːz/","en":"the feet of an animal","zh":"動物的腳掌"},
      "pink": {"ipa":"/pɪŋk/","en":"light red color","zh":"粉紅色的"},
      "plop": {"ipa":"/plɑːp/","en":"the sound of a drop of water","zh":"滴答（水滴聲）"},
      "raindrop": {"ipa":"/ˈreɪndrɑːp/","en":"one small drop of rain","zh":"雨滴","k":1},
      "red": {"ipa":"/red/","en":"the color of an apple or a strawberry","zh":"紅色的"},
      "remember": {"ipa":"/rɪˈmembər/","en":"keep in your mind","zh":"記得"},
      "right": {"ipa":"/raɪt/","en":"the side that is not left; right on = just on","zh":"右邊；正好"},
      "round": {"ipa":"/raʊnd/","en":"like a ball","zh":"圓的"},
      "said": {"ipa":"/sed/","en":"past of say","zh":"說"},
      "sang": {"ipa":"/sæŋ/","en":"past of sing","zh":"唱歌（過去式）"},
      "sat": {"ipa":"/sæt/","en":"past of sit","zh":"坐下了"},
      "saw": {"ipa":"/sɔː/","en":"used the eyes and found (past of see)","zh":"看見"},
      "sky": {"ipa":"/skaɪ/","en":"the big blue space high above us","zh":"天空"},
      "sleepy": {"ipa":"/ˈsliːpi/","en":"feeling ready to close your eyes and nap","zh":"愛睡覺的、想睡的"},
      "slowly": {"ipa":"/ˈsloʊli/","en":"moving gently without rushing","zh":"慢慢地"},
      "smile": {"ipa":"/smaɪl/","en":"a warm happy curve on your face","zh":"微笑"},
      "snail": {"ipa":"/sneɪl/","en":"a small, slow animal with a shell","zh":"蝸牛","k":1},
      "so": {"ipa":"/soʊ/","en":"very; also: then","zh":"好、非常；那麼"},
      "soft": {"ipa":"/sɔːft/","en":"gentle to touch","zh":"軟軟的、輕柔的","k":1},
      "song": {"ipa":"/sɔːŋ/","en":"music with words that you sing","zh":"歌"},
      "sound": {"ipa":"/saʊnd/","en":"something you hear","zh":"聲音"},
      "sun": {"ipa":"/sʌn/","en":"the bright star that gives us light","zh":"太陽"},
      "teddy": {"ipa":"/ˈtedi/","en":"the bear's name","zh":"泰迪（小熊的名字）"},
      "that": {"ipa":"/ðæt/","en":"the one there","zh":"那個"},
      "the": {"ipa":"/ðə/","en":"this one or that one","zh":"這個、那個"},
      "then": {"ipa":"/ðen/","en":"after that","zh":"然後"},
      "they": {"ipa":"/ðeɪ/","en":"those people or animals","zh":"他們"},
      "thought": {"ipa":"/θɔːt/","en":"used the mind (past of think)","zh":"想"},
      "to": {"ipa":"/tuː/","en":"toward","zh":"到、向"},
      "too": {"ipa":"/tuː/","en":"also; more than you want","zh":"也；太"},
      "tummy": {"ipa":"/ˈtʌmi/","en":"a cute word for belly","zh":"肚子"},
      "two": {"ipa":"/tuː/","en":"the number 2","zh":"二"},
      "up": {"ipa":"/ʌp/","en":"to a higher place","zh":"向上"},
      "warm": {"ipa":"/wɔːrm/","en":"a little hot, in a nice way","zh":"溫暖的"},
      "was": {"ipa":"/wʌz/","en":"past of is and am","zh":"是（過去式）"},
      "what": {"ipa":"/wʌt/","en":"a word for asking about a thing","zh":"什麼"},
      "who": {"ipa":"/huː/","en":"a word for asking about a person","zh":"誰"},
      "wind": {"ipa":"/wɪnd/","en":"moving air","zh":"風"},
      "wing": {"ipa":"/wɪŋ/","en":"the part that helps an animal fly","zh":"翅膀（單數）"},
      "wings": {"ipa":"/wɪŋz/","en":"the parts that help an animal fly","zh":"翅膀","k":1},
      "with": {"ipa":"/wɪð/","en":"having","zh":"有……的"},
      "woke": {"ipa":"/woʊk/","en":"stopped sleeping","zh":"醒來（wake 的過去式）"},
      "wow": {"ipa":"/waʊ/","en":"a word for a happy surprise","zh":"哇"},
      "yawn": {"ipa":"/jɔːn/","en":"open your mouth wide when you feel sleepy","zh":"打哈欠"},
      "yellow": {"ipa":"/ˈjɛloʊ/","en":"the color of the sun and lemons","zh":"黃色的"},
      "yes": {"ipa":"/jes/","en":"not no","zh":"是的、好"},
      "you": {"ipa":"/juː/","en":"the person I talk to","zh":"你"},
      "zzz": {"ipa":"/z/","en":"the sound of sleeping","zh":"呼嚕（睡覺聲）"}
    },
    quiz: [["What sat on Teddy's nose?","什麼東西停在泰迪的鼻子上？",[["a snail","一隻蝸牛"],["a blue butterfly","一隻藍蝴蝶"],["a leaf","一片葉子"]],1],
      ["What did Teddy do on the grass?","泰迪在草地上做什麼？",[["He went to sleep.","他睡著了"],
      ["He ate lunch.","他吃午餐"],
      ["He read a book.","他看書"]],0],
      ["What was Teddy in his dream?","在夢裡，泰迪變成什麼？",[["a snail","一隻蝸牛"],["a flower","一朵花"],["a butterfly","一隻蝴蝶"]],2],
      ["What fell on his nose?","什麼東西落在他的鼻子上？",[["a leaf","一片葉子"],["a raindrop","一顆雨滴"],["a flower","一朵花"]],1],
      ["How did Teddy feel at the end?","最後泰迪覺得怎麼樣？",[["happy","很開心"],["angry","很生氣"],["afraid","很害怕"]],0]],
    plan: [["Day 1","大人唸、孩子聽。唸到第 7 頁先停下來猜一猜：蝴蝶說他不是小熊，他說得對嗎？找一找，他頭上戴著什麼？"],
      ["Day 2","按「Read the whole book」，孩子跟著唸重複句：Flip, flap! / I am a butterfly! / I am a bear!，每次唸到 Flip, flap! 就張開手臂拍一拍翅膀。"],
      ["Day 3","孩子自己唸 Easy 版，不會的字點一下看字卡。玩猜猜遊戲：孩子學一種動物的動作，大人問 Are you a ___?，孩子回答 No, no! 或 Yes, I am a ___!"],
      ["Day 4","角色扮演：孩子當泰迪，大人當小蝸牛，演 Are you a bear? / No, no! I am a butterfly!，再演醒來的 I am a bear!，演完交換角色。"],
      ["Day 5","做小測驗，再聊一聊：你作過什麼夢？夢裡的你是誰？怎麼知道自己現在是醒著的？把夢畫下來，最後切到 Challenge 版由大人唸。"]]
  });
})();
