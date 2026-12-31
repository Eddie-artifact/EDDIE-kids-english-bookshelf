/* 書本資料：Vinnie's Loose Fang（掉了尖牙的小吸血鬼）。原創故事（吸血鬼為民間傳說元素，不改編任何作品）；
   彩色漫畫風（使用者 2026-12-23 選 C），每頁 1～2 格分鏡；有一點懸疑但不咬人、沒有血。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'vampire-loose-fang',
    title: "Vinnie's Loose Fang",
    titleZh: '掉了尖牙的小吸血鬼',
    tags: ['14 pages', 'Comic', 'Easy / Challenge'],
    /* 這本書自己的插圖：彩色漫畫風（粗墨線、網點陰影、對話框、狀聲字），每頁 1～2 格分鏡。共用 art.js 不動。 */
    art: (function () {
      const INK = '#15121f';
      const VIN = { fur: '#6a58a6', fur2: '#4b3d80', ear: '#f08fb0', cape: '#1d1a2b', capeIn: '#d8303f' };
      const MOM = { fur: '#9a86c9', fur2: '#7a67ad', ear: '#f7b3c8', cape: '#4a2f6b', capeIn: '#e9c46a' };
      let uid = 0;
      const ids = () => { const n = ++uid; return { dot: 'vd' + n, clip: 'vc' + n, sky: 'vs' + n }; };
      /* 整頁：panels 是 [x, y, w, h, 背景, 內容]，自動加墨線框與裁切 */
      const page = (...panels) => {
        const I = ids();
        const defs = `<defs><pattern id="${I.dot}" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.25" fill="${INK}" opacity=".32"/></pattern>${panels.map((p, i) => `<clipPath id="${I.clip}${i}"><rect x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]}"/></clipPath>`).join('')}</defs>`;
        const body = panels.map((p, i) => { const [x, y, w, h, bg, inner] = p; return `<g clip-path="url(#${I.clip}${i})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>${inner.split('DOT').join(I.dot)}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="3"/>`; }).join('');
        return `<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><rect width="400" height="260" fill="#fff"/>${defs}${body}</svg>`;
      };
      const ONE = (bg, inner) => [6, 6, 388, 248, bg, inner];
      const L = (bg, inner) => [6, 6, 166, 248, bg, inner];
      const R = (bg, inner) => [180, 6, 214, 248, bg, inner];
      /* 背景色 */
      const NIGHT = 'url(#vnight)', CELLAR = '#2a2238';
      const grad = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
      const sky = (x, y, w, h, a = '#2a2150', b = '#6b3f86') => { const g = 'vg' + (++uid); return `${grad(g, a, b)}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>`; };
      const dots = (x, y, w, h, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#DOT)" opacity="${o}"/>`;
      const stars = (pts) => pts.map(([x, y]) => `<path d="M${x} ${y - 3} L${x + 1} ${y - 1} L${x + 3} ${y} L${x + 1} ${y + 1} L${x} ${y + 3} L${x - 1} ${y + 1} L${x - 3} ${y} L${x - 1} ${y - 1}Z" fill="#fff6c8"/>`).join('');
      const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 1.6}" fill="#fff1b8" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff1b8" stroke="${INK}" stroke-width="2"/><circle cx="${x - r * .3}" cy="${y - r * .2}" r="${r * .18}" fill="#f1dd96"/><circle cx="${x + r * .3}" cy="${y + r * .3}" r="${r * .12}" fill="#f1dd96"/>`;
      const bats = (pts, c = INK) => pts.map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 q-6 -7 -14 -4 q4 4 2 8 q-4 -2 -8 1 q8 2 12 -2 q2 4 8 4 q6 0 8 -4 q4 4 12 2 q-4 -3 -8 -1 q-2 -4 2 -8 q-8 -3 -14 4z" fill="${c}"/>`).join('');
      const castle = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">
        <path d="M-90 0 Q0 -40 90 0 Z" fill="#3b4a5e"/>
        <rect x="-50" y="-90" width="100" height="70" fill="#4a4470"/><rect x="-70" y="-120" width="30" height="100" fill="#3f3a63"/><rect x="40" y="-130" width="30" height="110" fill="#3f3a63"/><rect x="-14" y="-150" width="28" height="70" fill="#4a4470"/>
        <path d="M-74 -120 L-55 -150 L-36 -120Z M36 -130 L55 -164 L74 -130Z M-18 -150 L0 -178 L18 -150Z" fill="#d8303f"/>
        <rect x="-12" y="-48" width="24" height="30" rx="12" fill="#2a2238"/>
        <g fill="#ffd27a"><rect x="-60" y="-104" width="10" height="14" rx="5"/><rect x="50" y="-110" width="10" height="14" rx="5"/><rect x="-5" y="-136" width="10" height="14" rx="5"/><rect x="-34" y="-74" width="10" height="12" rx="5"/><rect x="24" y="-74" width="10" height="12" rx="5"/></g></g>`;
      const wallStones = (x, y, w, h, c = '#5c5478') => { let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`; for (let r = 0; r * 22 < h; r++) for (let k = -1; k * 44 < w; k++) s += `<rect x="${x + k * 44 + (r % 2 ? 22 : 0) + 2}" y="${y + r * 22 + 2}" width="40" height="18" rx="4" fill="${c}" stroke="#463f62" stroke-width="2"/>`; return s; };
      const floor = (x, y, w, h, c = '#3b2c5e') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${INK}" stroke-width="2"/>${dots(x, y, w, h)}`;
      const windowArch = (x, y, w, h, inner = '') => `<g stroke="${INK}" stroke-width="2.5"><path d="M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h}Z" fill="#2d5f7a"/></g>${inner}<path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h * .55} H${x + w}" stroke="${INK}" stroke-width="3"/><path d="M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h}Z" fill="none" stroke="${INK}" stroke-width="3"/>`;
      /* 文字 */
      const balloon = (x, y, w, txt, tx, ty, fs = 14) => `<g><path d="M${x + w * .38} ${y + 12} L${tx} ${ty} L${x + w * .56} ${y + 12}Z" fill="#fff" stroke="${INK}" stroke-width="2"/><ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${fs + 3}" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M${x + w * .39} ${y + 10} L${x + w * .55} ${y + 10}" stroke="#fff" stroke-width="5"/><text x="${x + w / 2}" y="${y + fs * .36}" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${fs}" fill="${INK}">${txt}</text></g>`;
      const shout = (x, y, w, txt, tx, ty, fs = 14) => { const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = i % 2 ? 1 : 1.22; pts.push([x + w / 2 + Math.cos(a) * w / 2 * r, y + Math.sin(a) * (fs + 6) * r]); } return `<path d="M${x + w * .4} ${y + 10} L${tx} ${ty} L${x + w * .55} ${y + 10}Z" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M${pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L')}Z" fill="#fff" stroke="${INK}" stroke-width="2"/><text x="${x + w / 2}" y="${y + fs * .36}" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${fs}" fill="${INK}">${txt}</text>`; };
      const caption = (x, y, txt, bg = '#ffe27a', w = 0) => { w = w || txt.length * 7.4 + 16; return `<rect x="${x}" y="${y}" width="${w}" height="24" fill="${bg}" stroke="${INK}" stroke-width="2"/><text x="${x + 8}" y="${y + 17}" font-family="Andika,sans-serif" font-weight="700" font-size="13" fill="${INK}">${txt}</text>`; };
      const sfx = (x, y, txt, fill, rot = -10, fs = 32) => `<text x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="${fs}" fill="${fill}" stroke="${INK}" stroke-width="2.5" paint-order="stroke" letter-spacing="1">${txt}</text>`;
      const speed = (x, y, n, len, dx = 1) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * 9} h${dx * (len - (i % 2) * 14)}" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>`).join('');
      const shake = (x, y) => `<path d="M${x} ${y} q-6 4 0 8 q6 4 0 8 M${x + 10} ${y} q-6 4 0 8 q6 4 0 8" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
      /* 道具 */
      const fang = (x, y, r = 0, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-5 0 L5 0 L0 13 Z" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
      const glint = (x, y) => `<path d="M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2}Z" fill="#fff6c8" stroke="${INK}" stroke-width="1.2"/>`;
      const cup = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2"><path d="M-10 -26 L10 -26 L8 0 L-8 0Z" fill="#e9eef7"/><path d="M-9 -16 L9 -16 L8 0 L-8 0Z" fill="#b0284f"/><circle cx="6" cy="-28" r="4.5" fill="#5c8a3a"/></g>`;
      const table = (x, y, w) => `<g stroke="${INK}" stroke-width="2.5"><rect x="${x}" y="${y}" width="${w}" height="10" rx="3" fill="#8b5a3c"/><rect x="${x + 8}" y="${y + 10}" width="8" height="40" fill="#6e452c"/><rect x="${x + w - 16}" y="${y + 10}" width="8" height="40" fill="#6e452c"/></g>`;
      const mirror = (x, y, w, h, inner = '') => `<g stroke="${INK}" stroke-width="3"><ellipse cx="${x}" cy="${y}" rx="${w / 2 + 8}" ry="${h / 2 + 8}" fill="#c9a43c"/><ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${h / 2}" fill="#b9d6e6"/></g>${inner}<path d="M${x - w * .3} ${y - h * .25} l${w * .16} -${h * .12} M${x - w * .32} ${y - h * .1} l${w * .1} -${h * .08}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
      const candle = (x, y, lit = true, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2">${lit ? `<circle cx="0" cy="-30" r="22" fill="#ffd27a" opacity=".25" stroke="none"/><path d="M0 -36 q6 8 0 13 q-6 -5 0 -13z" fill="#ffb02e"/>` : `<path d="M0 -26 q4 -6 0 -12 q-4 -6 2 -12" fill="none" stroke="#c9c6d2" stroke-width="2"/>`}<rect x="-5" y="-24" width="10" height="24" fill="#f4ecd8"/><ellipse cx="0" cy="0" rx="12" ry="4" fill="#c9a43c"/></g>`;
      const stairs = (x, y, n, step = 16, dir = 1) => Array.from({ length: n }, (_, i) => `<rect x="${x + dir * i * step - (dir < 0 ? step * 3 : 0)}" y="${y + i * step * .7}" width="${step * 3}" height="${step * .7}" fill="${i % 2 ? '#4a4068' : '#544a76'}" stroke="${INK}" stroke-width="2"/>`).join('');
      const door = (x, y, open = 0) => `<g stroke="${INK}" stroke-width="2.5"><rect x="${x}" y="${y}" width="70" height="120" rx="6" fill="#120e1c"/><path d="M${x} ${y} L${x + 70 - open * 46} ${y + open * 10} L${x + 70 - open * 46} ${y + 120 - open * 10} L${x} ${y + 120}Z" fill="#7a4b2f"/>${[1, 2, 3].map((i) => `<path d="M${x + 4} ${y + i * 30} L${x + 66 - open * 46} ${y + i * 30 + open * 4}" stroke="#5a341f"/>`).join('')}<circle cx="${x + 56 - open * 40}" cy="${y + 64}" r="4" fill="#c9a43c"/></g>`;
      const bed = (x, y, w) => `<g stroke="${INK}" stroke-width="2.5"><rect x="${x}" y="${y - 40}" width="12" height="60" fill="#6e452c"/><rect x="${x}" y="${y}" width="${w}" height="22" fill="#4a2f6b"/><rect x="${x + 12}" y="${y - 14}" width="${w - 12}" height="16" rx="6" fill="#d8303f"/><ellipse cx="${x + 34}" cy="${y - 16}" rx="22" ry="10" fill="#f4ecd8"/><rect x="${x + w - 10}" y="${y - 20}" width="10" height="42" fill="#6e452c"/></g>`;
      const coin = (x, y) => `<g stroke="${INK}" stroke-width="2"><circle cx="${x}" cy="${y}" r="9" fill="#e9c46a"/><circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#b8922f"/></g>${glint(x + 12, y - 10)}`;
      const sparkle = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#fff6c8" opacity=".35"/>${glint(x, y)}${glint(x - 14, y + 10)}<circle cx="${x + 12}" cy="${y + 12}" r="2" fill="#fff6c8"/><path d="M${x + 6} ${y + 6} q24 14 40 6" stroke="#fff6c8" stroke-width="2" stroke-dasharray="3 5" fill="none"/>`;
      /* 角色：小吸血鬼（擬人小蝙蝠，披風紅內裡）、蝙蝠朋友 Bat、媽媽 */
      const face = (mood, fangs) => {
        const eyeY = mood === 'gasp' || mood === 'scared' ? -68 : -65, pr = mood === 'scared' ? 2.2 : mood === 'gasp' ? 3 : 4.6;
        const eyes = mood === 'sleep' ? `<path d="M-16 -66 q6 5 12 0 M4 -66 q6 5 12 0" fill="none" stroke-width="2.4"/>`
          : mood === 'happy' ? `<path d="M-16 -64 q6 -8 12 0 M4 -64 q6 -8 12 0" fill="none" stroke-width="2.6"/>`
          : `<ellipse cx="-10" cy="-67" rx="8" ry="9.5" fill="#fff"/><ellipse cx="10" cy="-67" rx="8" ry="9.5" fill="#fff"/><circle cx="-9" cy="${eyeY}" r="${pr}" fill="${INK}" stroke="none"/><circle cx="11" cy="${eyeY}" r="${pr}" fill="${INK}" stroke="none"/>${pr > 3 ? `<circle cx="-7.5" cy="${eyeY - 2}" r="1.4" fill="#fff" stroke="none"/><circle cx="12.5" cy="${eyeY - 2}" r="1.4" fill="#fff" stroke="none"/>` : ''}`;
        const brows = mood === 'sad' || mood === 'scared' ? `<path d="M-18 -78 q6 -6 12 -2 M18 -78 q-6 -6 -12 -2" fill="none" stroke-width="2.4" transform="rotate(0)"/>` : mood === 'sleep' ? '' : `<path d="M-18 -80 q6 -5 12 -1 M18 -80 q-6 -5 -12 -1" fill="none" stroke-width="2.4"/>`;
        const f1 = fangs !== 0, f2 = fangs === 2, fNew = fangs === 'new';
        const teeth = (y) => `${f1 ? `<path d="M-7 ${y} l2.5 7 l2.5 -7z" fill="#fff" stroke-width="1.2"/>` : ''}${f2 ? `<path d="M2 ${y} l2.5 7 l2.5 -7z" fill="#fff" stroke-width="1.2"/>` : fNew ? `<path d="M2.5 ${y} l2 3.5 l2 -3.5z" fill="#fff" stroke-width="1.2"/>` : ''}`;
        let mouth;
        if (mood === 'gasp' || mood === 'scared') mouth = mood === 'scared' ? `<path d="M-9 -47 q3 -4 6 0 q3 4 6 0 q3 -4 6 0" fill="none" stroke-width="2.4"/>` : `<ellipse cx="0" cy="-47" rx="8" ry="9" fill="#5a1f33"/>${teeth(-56)}`;
        else if (mood === 'sad') mouth = `<path d="M-8 -45 q8 -7 16 0" fill="none" stroke-width="2.4"/>${teeth(-50).replace(/l2.5 7 l2.5 -7/g, 'l2.5 5 l2.5 -5')}`;
        else if (mood === 'bleh') mouth = `<path d="M-11 -52 q11 12 22 0 z" fill="#5a1f33"/><path d="M-5 -47 q5 12 10 0z" fill="#f08fb0"/>${teeth(-52)}`;
        else if (mood === 'sleep') mouth = `<ellipse cx="0" cy="-49" rx="4" ry="3" fill="#5a1f33"/>`;
        else mouth = `<path d="M-11 -52 q11 11 22 0 q-11 5 -22 0z" fill="#5a1f33"/>${teeth(-52)}`;
        const tear = mood === 'sad' ? `<path d="M-15 -58 q-4 7 0 10 q4 -3 0 -10z" fill="#8fd3ff" stroke-width="1.4"/>` : '';
        return eyes + brows + `<ellipse cx="-18" cy="-56" rx="5" ry="3" fill="#f08fb0" opacity=".8" stroke="none"/><ellipse cx="18" cy="-56" rx="5" ry="3" fill="#f08fb0" opacity=".8" stroke="none"/>` + mouth + tear;
      };
      const headParts = (C) => `<path d="M-22 -60 L-32 -100 L-6 -76 Z" fill="${C.fur}"/><path d="M22 -60 L32 -100 L6 -76 Z" fill="${C.fur}"/><path d="M-21 -67 L-27 -90 L-12 -76 Z" fill="${C.ear}" stroke="none"/><path d="M21 -67 L27 -90 L12 -76 Z" fill="${C.ear}" stroke="none"/><circle cx="0" cy="-62" r="27" fill="${C.fur}"/><path d="M-27 -62 A27 27 0 0 0 10 -36 A30 30 0 0 1 -27 -62Z" fill="${C.fur2}" stroke="none" opacity=".7"/>`;
      /* pose: stand / up / hold / fly / hug / reach / sleep；mood 見 face；fangs: 2, 1, 'new' */
      const creature = (C, x, y, s, f, mood, fangs, pose, extra = '') => {
        const arm = (side, kind) => { const sx = side * 20, sy = -30;
          const end = { stand: [side * 26, -6], up: [side * 34, -70], hold: side > 0 ? [36, -36] : [side * 26, -6], reach: side > 0 ? [44, -50] : [side * 26, -6], hug: [side * -6, -38], fly: [side * 60, -48] }[kind] || [side * 26, -6];
          return `<path d="M${sx} ${sy} Q${(sx + end[0]) / 2 + side * 8} ${(sy + end[1]) / 2 + 6} ${end[0]} ${end[1]}" fill="none" stroke="${C.fur}" stroke-width="8" stroke-linecap="round"/><path d="M${sx} ${sy} Q${(sx + end[0]) / 2 + side * 8} ${(sy + end[1]) / 2 + 6} ${end[0]} ${end[1]}" fill="none" stroke="${INK}" stroke-width="10.5" stroke-linecap="round" opacity="0"/><circle cx="${end[0]}" cy="${end[1]}" r="5" fill="${C.fur2}"/>`; };
        const cape = pose === 'fly'
          ? `<path d="M-30 -48 L-96 -70 L-84 -50 L-98 -36 L-78 -30 L-84 -12 L-40 -14 Z M30 -48 L96 -70 L84 -50 L98 -36 L78 -30 L84 -12 L40 -14 Z" fill="${C.cape}"/><path d="M-30 -46 L-80 -60 L-70 -44 L-40 -20 Z M30 -46 L80 -60 L70 -44 L40 -20Z" fill="${C.capeIn}" stroke="none"/>`
          : pose === 'sleep' ? ''
          : `<path d="M-36 -50 Q-62 -20 -50 0 L-32 -6 L-22 0 L-12 -6 L0 0 L12 -6 L22 0 L32 -6 L50 0 Q62 -20 36 -50 Z" fill="${C.cape}"/><path d="M-26 -48 Q-40 -20 -34 -4 L34 -4 Q40 -20 26 -48Z" fill="${C.capeIn}" stroke="none"/>`;
        const legs = pose === 'fly' ? `<path d="M-8 -8 l-4 10 M8 -8 l4 10" stroke="${C.fur2}" stroke-width="6" stroke-linecap="round"/>` : pose === 'sleep' ? '' : `<rect x="-12" y="-8" width="8" height="10" rx="3" fill="${C.fur2}"/><rect x="4" y="-8" width="8" height="10" rx="3" fill="${C.fur2}"/>`;
        const kind = pose === 'stand' || pose === 'sleep' ? 'stand' : pose;
        return `<g transform="translate(${x} ${y}) scale(${s * f} ${s})" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round">${pose === 'sleep' ? '' : `<ellipse cx="0" cy="2" rx="30" ry="5" fill="${INK}" opacity=".2" stroke="none"/>`}${cape}${pose === 'sleep' ? '' : `<ellipse cx="0" cy="-28" rx="21" ry="23" fill="${C.fur}"/>`}${legs}${headParts(C)}<g transform="scale(${f} 1)">${face(mood, fangs)}</g>
          ${pose === 'sleep' ? '' : `<path d="M-28 -50 L-14 -38 L0 -46 L14 -38 L28 -50 L28 -40 L0 -29 L-28 -40Z" fill="${C.capeIn}"/>`}${pose === 'sleep' ? '' : arm(-1, kind === 'hold' || kind === 'reach' ? 'stand' : kind) + arm(1, kind)}${extra}</g>`;
      };
      const vin = (x, y, s = 1, f = 1, mood = 'smile', fangs = 2, pose = 'stand', extra = '') => creature(VIN, x, y, s, f, mood, fangs, pose, extra);
      const mom = (x, y, s = 1, f = 1, mood = 'smile', pose = 'stand', extra = '') => creature(MOM, x, y, s, f, mood, 2, pose, `<path d="M-14 -36 q14 10 28 0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/><path d="M-20 -88 l4 -8 l4 6 l4 -10 l4 10 l4 -6 l4 8z" fill="#e9c46a" stroke-width="1.6"/>${extra}`);
      /* 蝙蝠朋友：圓圓的小蝙蝠，大翅膀 */
      const bat = (x, y, s = 1, f = 1, mood = 'smile', open = 1, extra = '') => {
        const wy = -6 - open * 10;
        const eye = mood === 'happy' ? `<path d="M-10 -4 q4 -5 8 0 M2 -4 q4 -5 8 0" fill="none" stroke-width="2.2"/>` : `<circle cx="-6" cy="-4" r="5" fill="#fff"/><circle cx="6" cy="-4" r="5" fill="#fff"/><circle cx="-5" cy="-3" r="2.6" fill="${INK}" stroke="none"/><circle cx="7" cy="-3" r="2.6" fill="${INK}" stroke="none"/>`;
        return `<g transform="translate(${x} ${y}) scale(${s * f} ${s})" stroke="${INK}" stroke-width="2" stroke-linejoin="round">
          <path d="M-12 0 Q-30 ${wy - 10} -50 ${wy} Q-44 ${wy + 8} -46 ${wy + 16} Q-38 ${wy + 12} -34 ${wy + 20} Q-26 ${wy + 12} -14 8Z" fill="#3c3f66"/>
          <path d="M12 0 Q30 ${wy - 10} 50 ${wy} Q44 ${wy + 8} 46 ${wy + 16} Q38 ${wy + 12} 34 ${wy + 20} Q26 ${wy + 12} 14 8Z" fill="#3c3f66"/>
          <path d="M-10 -12 L-14 -28 L-3 -16Z M10 -12 L14 -28 L3 -16Z" fill="#3c3f66"/>
          <circle cx="0" cy="0" r="15" fill="#4d5180"/>${eye}<path d="M-4 6 q4 4 8 0" fill="none" stroke-width="1.8"/><path d="M-3 6 l1.5 3.5 l1.5 -3.5z M1.5 6 l1.5 3.5 l1.5 -3.5z" fill="#fff" stroke-width="1"/>
          <ellipse cx="-10" cy="4" rx="3" ry="2" fill="#f08fb0" stroke="none"/><ellipse cx="10" cy="4" rx="3" ry="2" fill="#f08fb0" stroke="none"/>${extra}</g>`;
      };
      const heart = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 4 C-8 -4 -10 -10 -5 -12 C-2 -13 0 -10 0 -8 C0 -10 2 -13 5 -12 C10 -10 8 -4 0 4Z" fill="#ff7a9c" stroke="${INK}" stroke-width="1.5"/>`;
      return { page, ONE, L, R, sky, dots, stars, moon, bats, castle, wallStones, floor, windowArch, balloon, shout, caption, sfx, speed, shake, fang, glint, cup, table, mirror, candle, stairs, door, bed, coin, sparkle, vin, mom, bat, heart, INK };
    })(),
    pics: {
      vampire: '🧛', fang: '🦷', fangs: '🦷', castle: '🏰', night: '🌙', moon: '🌕', moonlight: '🌙', cape: '🦸', bat: '🦇', wings: '🦇',
      loose: '🫨', wiggle: '〰️', pillow: '🛏️', bed: '🛏️', mirror: '🪞', grow: '🌱', growing: '🌱', brave: '💪', scared: '😨', scary: '😱',
      candle: '🕯️', cellar: '🏚️', stairs: '🪜', door: '🚪', shadow: '👤', eyes: '👀', coin: '🪙', juice: '🧃', berry: '🫐', glass: '🥤',
      dinner: '🍽️', sad: '😢', tear: '😢', cried: '😭', laughed: '😆', smile: '😊', smiled: '😊', hugged: '🤗', friend: '🤝', mom: '👩',
      sun: '☀️', sunrise: '🌅', star: '⭐', sparkly: '✨', shiny: '✨', tiny: '🤏', huge: '🐘', cold: '🥶', wind: '🌬️', whoosh: '💨',
      flew: '🦇', fly: '🦇', flap: '🦇', tongue: '👅', knees: '🦵', shaking: '🫨', window: '🪟', towers: '🏰', hill: '⛰️', zzz: '😴', asleep: '😴',
      red: '🔴', yellow: '🟡', black: '⚫', 'uh-oh': '😬', plink: '🦷', creak: '🚪', bleh: '😛'
    },
    cover: A => A.page(A.ONE('#2a2150', A.sky(6,6,388,248,'#24305e','#7a4a92') + A.stars([[40,30],[120,50],[210,24],[300,70],[370,26],[180,90]]) + A.moon(320,70,34) + A.bats([[60,60,1],[100,40,.7],[250,40,.8]]) + A.castle(110,236,.95) + '<path d="M6 236 Q200 214 394 236 V254 H6Z" fill="#3b2c5e" stroke="#15121f" stroke-width="2"/>' + A.vin(262,236,1.55,1,'bleh',2,'up') + A.bat(352,128,.9,-1,'happy',1) + A.sfx(262,48,'BLEH!','#ffd23f',-8,34))),
    cast: {
      v: { en: 'Vinnie', zh: '小吸血鬼', color: 'light-dark(#5b3fa0,#c7b0ff)' },
      b: { en: 'Bat', zh: '蝙蝠朋友', color: 'light-dark(#2f6f9a,#8cc4ec)' },
      m: { en: 'Mom', zh: '媽媽', color: 'light-dark(#b0472f,#f29c86)' }
    },
    pages: [
      { art: A => A.page(A.ONE('#2a2150', A.sky(6,6,388,248,'#1f2a55','#6b3f86') + A.stars([[30,26],[90,60],[160,22],[250,40],[360,90],[370,30]]) + A.moon(320,64,30) + A.bats([[80,50,.8],[118,36,.6]]) + A.castle(200,246,1.15) + '<path d="M6 240 Q200 220 394 240 V254 H6Z" fill="#3b2c5e" stroke="#15121f" stroke-width="2"/>' + A.vin(200,92,.42,1,'happy',2,'up') + A.sfx(96,54,'CREAK!','#ffd23f',-10,30))),
        e: [['n', 'Creak! The castle door opened.'], ['n', 'The moon was up, and a little vampire named Vinnie woke up.']],
        c: [['n', 'Creak! The big door of a dark castle on a hill opened slowly. The moon was up, and the stars were out.'], ['n', 'Inside, a little vampire named Vinnie was waking up. While other children went to bed, Vinnie got up. The moon was his morning sun.']],
        z: '嘎吱──！山丘上一座黑漆漆的城堡，大門慢慢打開了。月亮升起來了，星星也都出來了。城堡裡，一個叫 Vinnie 的小吸血鬼正在醒來。別的小孩上床睡覺的時候，Vinnie 才起床。月亮就是他的早晨太陽。', ze: "嘎吱——！城堡的門打開了。月亮升起來了，一個叫 Vinnie 的小吸血鬼醒了。" },
      { art: A => A.page(A.L('#5c5478', A.wallStones(6,6,166,248) + A.mirror(112,110,74,120, A.vin(112,152,.62,-1,'bleh',2,'stand')) + A.floor(6,214,166,40) + A.vin(46,236,.95,1,'bleh',2,'stand')), A.R('#2d5f7a', A.dots(180,6,214,248,.6) + A.vin(288,330,3.1,1,'bleh',2,'stand') + A.glint(262,118) + A.glint(316,118) + A.shout(196,36,110,'Bleh!',240,80,18))),
        e: [['n', 'Vinnie loved his two sharp fangs.'], ['v', 'Look at my fangs! Bleh!'], ['n', 'he said to the mirror.']],
        c: [['n', 'Vinnie was very proud of his two little fangs. Every night he made a scary face in the mirror.'], ['v', 'Look at my sharp fangs! Bleh!'], ['n', 'he said. Then he laughed, because it was not scary at all.']],
        z: 'Vinnie 最得意他那兩顆小尖牙了。每天晚上，他都對著鏡子做鬼臉。「看我的尖牙！Bleh！」說完他自己笑了，因為一點都不可怕。', ze: "Vinnie 好愛他的兩顆尖牙。「看我的尖牙！Bleh！」他對著鏡子說。" },
      { art: A => A.page(A.ONE('#2a2150', A.sky(6,6,388,248,'#2a2150','#8a4f8f') + A.moon(300,80,46) + A.stars([[40,30],[120,24],[200,60],[380,140]]) + A.castle(90,254,.75) + A.speed(20,110,6,90) + A.vin(196,150,1.1,1,'happy',2,'fly') + A.bat(300,120,.9,-1,'happy',1) + A.sfx(130,58,'FLAP! FLAP!','#ffd23f',-6,28))),
        e: [['n', 'Vinnie and his friend Bat flew over the castle.'], ['n', 'Flap, flap, flap!']],
        c: [['n', 'After that, Vinnie put on his cape and flew into the night with his best friend, a small bat named Bat.'], ['n', 'Flap, flap, flap! They flew over the towers and around the round, yellow moon.']],
        z: '接著，Vinnie 披上披風，和最好的朋友──一隻叫 Bat 的小蝙蝠──一起飛進夜空。啪搭、啪搭、啪搭！他們飛過高塔，繞著又圓又黃的月亮飛。', ze: "Vinnie 和朋友 Bat 飛過城堡。啪搭、啪搭、啪搭！" },
      { art: A => A.page(A.L('#5c5478', A.wallStones(6,6,166,248) + A.windowArch(110,30,50,80, A.moon(135,60,12)) + A.floor(6,214,166,40) + A.table(80,180,90) + A.cup(150,180) + A.vin(62,236,1,1,'smile',2,'reach')), A.R('#2d5f7a', A.dots(180,150,214,104) + A.vin(290,330,3.1,1,'gasp',2,'stand') + '<g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M314 120 l10 -6 M318 132 l12 -2 M262 120 l-10 -6"/></g>' + A.caption(188,14,'Wiggle, wiggle...') + A.balloon(304,40,78,'Uh-oh!',306,76,15))),
        e: [['n', 'At dinner, Vinnie drank his berry juice.'], ['n', 'Wiggle, wiggle. One fang was loose!'], ['v', 'Uh-oh!']],
        c: [['n', 'At dinner, Vinnie drank a big glass of red berry juice. Suddenly, something felt funny.'], ['n', 'Wiggle, wiggle. He touched one fang with his tongue. It was loose!'], ['v', 'Uh-oh!'], ['n', 'said Vinnie.']],
        z: '晚餐時，Vinnie 喝了一大杯紅色莓果汁。忽然，嘴巴裡怪怪的。搖呀、晃呀。他用舌頭碰碰一顆尖牙──它鬆了！「糟糕！」Vinnie 說。', ze: "晚餐時，Vinnie 喝了莓果汁。搖呀、晃呀。一顆尖牙鬆了！「糟糕！」" },
      { art: A => A.page(A.L('#2d5f7a', A.dots(6,150,166,104) + A.vin(92,250,2.2,1,'gasp',1,'stand') + A.fang(140,40,30,1.6) + A.sfx(92,40,'PLINK!','#ffd23f',-12,32)), A.R('#2a2150', A.sky(180,6,214,248,'#2a2150','#4a3070') + A.stairs(210,120,7,18) + A.fang(330,196,70) + A.fang(300,170,-20) + '<path d="M232 110 q30 -30 60 20 q14 26 40 40" stroke="#fff" stroke-width="2" stroke-dasharray="4 6" fill="none"/>' + A.vin(226,118,.8,1,'gasp',1,'up') + A.balloon(276,40,84,'Oh no!',248,72,15))),
        e: [['n', 'Plink! The fang fell out.'], ['v', 'Oh no!'], ['n', 'It rolled away down the stairs.']],
        c: [['n', 'Plink! The little fang fell out and hit the floor.'], ['v', 'Oh no!'], ['n', 'cried Vinnie. The fang bounced once, twice, and then it rolled away, down the long, dark stairs.']],
        z: '叮！小尖牙掉了下來，打在地板上。「噢，不！」Vinnie 大叫。尖牙彈了一下、兩下，然後滾走了，一路滾下又長又暗的樓梯。', ze: "叮！尖牙掉出來了。「噢，不！」它滾下樓梯去了。" },
      { art: A => A.page(A.ONE('#5c5478', A.wallStones(6,6,388,248) + A.mirror(270,120,140,190, A.vin(270,224,1.45,-1,'sad',1,'stand')) + A.floor(6,226,388,28) + A.vin(92,240,1.45,1,'sad',1,'stand') + A.balloon(26,38,170,'Am I still a vampire?',96,84,14))),
        e: [['v', 'Am I still a vampire?'], ['n', 'Vinnie asked. He felt very sad.']],
        c: [['n', 'Vinnie looked in the mirror. There was a big gap where his fang used to be.'], ['v', 'A vampire needs two fangs. Am I still a vampire?'], ['n', 'he asked. A tear rolled down his cheek.']],
        z: 'Vinnie 照照鏡子，原本尖牙的地方空了一個大洞。「吸血鬼要有兩顆尖牙才對。我還是吸血鬼嗎？」他問。一滴眼淚滑下他的臉頰。', ze: "「我還是吸血鬼嗎？」Vinnie 問。他好難過。" },
      { art: A => A.page(A.L('#1f1830', A.stairs(30,140,6,20) + '<circle cx="70" cy="110" r="60" fill="#ffd27a" opacity=".12"/>' + A.vin(70,140,.9,1,'scared',1,'hold', A.candle(36,-36,true,.9)) + A.caption(12,14,'The cellar...','#fff')), A.R('#1f1830', A.stairs(380,40,10,20,-1) + '<circle cx="270" cy="170" r="70" fill="#ffd27a" opacity=".12"/>' + A.vin(270,238,1.25,1,'scared',1,'hold', A.candle(36,-36,true,.9)) + A.shake(238,214) + A.sfx(330,60,'STEP... STEP...','#e9e3d6',-6,20))),
        e: [['n', 'Vinnie went down to the dark cellar to find his fang.'], ['n', 'Step, step, step.']],
        c: [['n', 'Vinnie took a little candle and went down to the cellar to find his fang. It was very dark and very cold down there.'], ['n', 'Step, step, step. His knees were shaking.']],
        z: 'Vinnie 拿著一根小蠟燭，走到地下室去找他的尖牙。下面又黑又冷。一步、一步、又一步。他的膝蓋一直發抖。', ze: "Vinnie 走到黑漆漆的地下室，去找他的尖牙。一步、一步、又一步。" },
      { art: A => A.page(A.L('#2a2238', A.wallStones(6,6,166,248,'#3a3352') + A.door(52,96,.75) + A.floor(6,216,166,38,'#241c33') + A.sfx(88,70,'CREAK!','#ffd23f',-10,30)), A.R('#0e0b16', A.dots(180,6,214,248,.5) + '<g><ellipse cx="270" cy="128" rx="10" ry="12" fill="#fff"/><ellipse cx="300" cy="128" rx="10" ry="12" fill="#fff"/><circle cx="270" cy="130" r="3" fill="#15121f"/><circle cx="300" cy="130" r="3" fill="#15121f"/></g>' + A.candle(330,214,false,1.1) + A.speed(186,40,5,100) + A.sfx(286,74,'WHOOSH!','#8fd3ff',-8,30))),
        e: [['n', 'Creak! The old door opened by itself.'], ['n', 'The candle went out. Whoosh!']],
        c: [['n', 'Creak! An old wooden door opened all by itself. Then a cold wind blew past him.'], ['n', 'Whoosh! The candle went out, and everything was black.']],
        z: '嘎吱──！一扇老木門自己打開了。接著一陣冷風從他身邊吹過。呼──！蠟燭熄了，四周一片漆黑。', ze: "嘎吱——！老舊的門自己打開了。蠟燭熄了。呼——！" },
      { art: A => A.page(A.ONE('#1b1628', A.dots(6,6,388,248,.4) + A.windowArch(300,24,70,110, A.moon(335,66,16)) + '<path d="M150 40 L60 20 L80 60 L40 70 L90 96 L70 130 L130 120 L170 190 L210 120 L270 130 L250 96 L300 70 L260 60 L280 20 L190 40 Q170 20 150 40Z" fill="#000" opacity=".7"/><circle cx="160" cy="70" r="6" fill="#ff3b3b"/><circle cx="182" cy="70" r="6" fill="#ff3b3b"/><circle cx="160" cy="70" r="12" fill="#ff3b3b" opacity=".25"/><circle cx="182" cy="70" r="12" fill="#ff3b3b" opacity=".25"/>' + A.floor(6,226,388,28,'#241c33') + A.vin(96,246,1.35,1,'scared',1,'up') + A.shake(52,190) + A.shout(196,190,150,'Who is there?!',140,170,16))),
        e: [['n', 'Vinnie saw two red eyes and a big shadow.'], ['v', 'Who is there?!'], ['n', 'he cried.']],
        c: [['n', 'In the dark, Vinnie saw two red eyes and a huge shadow on the wall. The shadow had big, pointy wings.'], ['v', 'Who is there?!'], ['n', 'he cried. His fur stood up.']],
        z: '黑暗中，Vinnie 看見兩隻紅眼睛，還有牆上一個好大的影子。那個影子有一對又大又尖的翅膀。「是誰在那裡？！」他大叫，全身的毛都豎起來了。', ze: "Vinnie 看見兩隻紅眼睛和一個大影子。「是誰在那裡？！」他大叫。" },
      { art: A => A.page(A.L('#1b1628', A.windowArch(40,20,96,150, A.moon(88,80,26)) + A.bat(88,120,1.2,1,'happy',1) + A.floor(6,216,166,38,'#241c33') + A.balloon(14,200,150,"It's me, Bat!",80,170,14)), A.R('#2d2a4a', A.dots(180,170,214,84) + A.vin(250,240,1.3,1,'gasp',1,'stand') + A.bat(340,140,1.2,-1,'happy',.4, A.fang(-22,6,10,1.4)) + A.glint(310,128) + A.sfx(300,56,'MY FANG!','#ffd23f',-6,26))),
        e: [['b', 'It is me, Bat!'], ['n', 'The shadow was only his friend. Bat found the fang!']],
        c: [['b', 'It\'s only me, Bat! I came to help you,'], ['n', 'said a small voice. The big shadow was just his little friend in front of the moonlight. And look, Bat was holding the lost fang!']],
        z: '「是我啦，Bat！我是來幫你的。」一個小小的聲音說。原來大影子只是小朋友 Bat 擋在月光前面。你看，Bat 手上拿著那顆不見的尖牙！', ze: "「是我，Bat！」影子原來只是他的朋友。Bat 找到尖牙了！" },
      { art: A => A.page(A.ONE('#4b3d80', A.sky(6,6,388,248,'#3f3a6e','#8a5a9e') + A.dots(6,180,388,74,.6) + A.heart(140,60,1.6) + A.heart(260,50,1.2) + A.heart(210,30,.9) + A.vin(150,240,1.55,1,'happy',1,'hug') + A.bat(256,168,1.1,-1,'happy',.6) + A.balloon(236,92,148,'You are still you!',258,140,14))),
        e: [['b', 'You can still fly. You are still you!'], ['n', 'said Bat.']],
        c: [['n', 'Vinnie hugged his friend.'], ['v', 'But I only have one fang now,'], ['n', 'he said.'], ['b', 'So what? You can still fly, and you were very brave tonight. You are still you!'], ['n', 'said Bat.']],
        z: 'Vinnie 抱住他的朋友。「可是我現在只剩一顆尖牙了。」他說。「那又怎樣？你還是會飛，而且你今天晚上很勇敢。你還是你啊！」Bat 說。', ze: "「你還是會飛。你還是你啊！」Bat 說。" },
      { art: A => A.page(A.ONE('#5c5478', A.wallStones(6,6,388,248) + A.windowArch(170,30,60,90, A.moon(200,64,14)) + A.floor(6,226,388,28) + A.mom(270,242,1.75,-1,'smile','hold', A.fang(36,-40,0,1.3)) + A.vin(100,242,1.3,1,'gasp',1,'stand') + A.balloon(150,34,186,'I lost my fangs too!',250,104,14))),
        e: [['m', 'I lost my fangs too, when I was little,'], ['n', 'said Mom with a smile.']],
        c: [['n', 'Upstairs, Mom saw the fang and smiled.'], ['m', 'I lost my fangs too, when I was little. Put it under your pillow, and a new one will grow,'], ['n', 'she said.']],
        z: '回到樓上，媽媽看到那顆尖牙，笑了。「我小時候也掉過尖牙喔。把它放在枕頭底下，新的就會長出來。」她說。', ze: "「我小時候也掉過尖牙喔。」媽媽笑著說。" },
      { art: A => A.page(A.L('#4a2f6b', A.dots(6,6,166,248,.5) + A.bed(14,200,150) + A.vin(110,190,1.05,-1,'smile',1,'reach') + A.fang(52,178,10,1.2) + A.glint(64,170)), A.R('#ffcf8a', A.sky(180,6,214,248,'#f6a35a','#ffe2a8') + '<circle cx="230" cy="70" r="26" fill="#fff1b8" stroke="#15121f" stroke-width="2"/>' + A.windowArch(196,20,70,110,'') + A.bed(218,206,168) + A.vin(254,238,1,1,'sleep',1,'sleep') + '<path d="M262 190 q60 -8 124 0 v18 h-124z" fill="#d8303f" stroke="#15121f" stroke-width="2.5"/><path d="M262 196 q60 -6 124 0" stroke="#f4ecd8" stroke-width="3" fill="none"/>' + A.sparkle(320,80) + A.sfx(350,150,'Zzz...','#fff',-6,24))),
        e: [['n', 'Vinnie put the fang under his pillow.'], ['n', 'At sunrise, he fell asleep. Zzz.']],
        c: [['n', 'Vinnie put the little fang under his pillow. When the sun came up, he climbed into his bed and closed his eyes.'], ['n', 'Zzz. Something tiny and sparkly flew in through the window.']],
        z: 'Vinnie 把小尖牙放在枕頭底下。太陽出來的時候，他爬上床，閉上眼睛。呼嚕嚕。有個小小的、亮晶晶的東西從窗戶飛了進來。', ze: "Vinnie 把尖牙放在枕頭底下。太陽出來時，他睡著了。呼嚕嚕。" },
      { art: A => A.page(A.L('#4a2f6b', A.dots(6,6,166,248,.5) + A.bed(14,206,150) + A.coin(60,180) + A.vin(116,236,1.1,-1,'gasp',1,'reach') + A.caption(12,14,'The next night...')), A.R('#2d5f7a', A.dots(180,6,214,248,.6) + A.vin(288,330,3.1,1,'bleh','new','stand') + A.glint(318,128) + A.sfx(250,58,'BLEH!','#ffd23f',-10,30) + A.balloon(250,230,140,'I was brave!',270,200,14))),
        e: [['n', 'The next night, a new fang was growing!'], ['v', 'I was scared, but I was brave! Bleh!'], ['n', 'The end.']],
        c: [['n', 'The next night, Vinnie found a shiny coin under his pillow. He looked in the mirror. A tiny new fang was growing!'], ['v', 'I was scared, but I was brave. I am still me! Bleh!'], ['n', 'The end.']],
        z: '第二天晚上，Vinnie 在枕頭下找到一枚亮晶晶的硬幣。他照照鏡子──一顆小小的新尖牙正在長出來！「我很害怕，可是我很勇敢。我還是我！Bleh！」故事說完了。', ze: "第二天晚上，一顆新的尖牙正在長出來！「我很害怕，可是我很勇敢！Bleh！」故事說完了。" }
    ],
    dict: {
      'a': { ipa: '/ə/', en: 'one', zh: '一個' },
      'after': { ipa: '/ˈæftər/', en: 'later than', zh: '在…之後' },
      'all': { ipa: '/ɔːl/', en: 'every bit; completely', zh: '全部、完全' },
      'am': { ipa: '/æm/', en: 'be (with I)', zh: '是' },
      'an': { ipa: '/æn/', en: 'one (before a vowel sound)', zh: '一個' },
      'and': { ipa: '/ænd/', en: 'also; with', zh: '和、而且' },
      'are': { ipa: '/ɑːr/', en: 'be (with you, we, they)', zh: '是' },
      'around': { ipa: '/əˈraʊnd/', en: 'in a circle', zh: '圍繞' },
      'asked': { ipa: '/æskt/', en: 'said a question (past of ask)', zh: '問了' },
      'asleep': { ipa: '/əˈsliːp/', en: 'sleeping', zh: '睡著' },
      'at': { ipa: '/æt/', en: 'in or near a place or time', zh: '在' },
      'away': { ipa: '/əˈweɪ/', en: 'to another place', zh: '離開、走掉' },
      'bat': { ipa: '/bæt/', en: 'a small animal that flies at night', zh: '蝙蝠', k: 1 },
      'be': { ipa: '/biː/', en: 'is, am, are', zh: '是' },
      'because': { ipa: '/bɪˈkɔːz/', en: 'for the reason that', zh: '因為' },
      'bed': { ipa: '/bed/', en: 'where you sleep', zh: '床' },
      'berry': { ipa: '/ˈberi/', en: 'a small round fruit', zh: '莓果' },
      'best': { ipa: '/best/', en: 'better than all others', zh: '最好的' },
      'big': { ipa: '/bɪɡ/', en: 'large', zh: '大的' },
      'black': { ipa: '/blæk/', en: 'the color of the night sky', zh: '黑色的' },
      'bleh': { ipa: '/bleɪ/', en: 'a silly sound you make with your tongue out', zh: '（吐舌頭的鬼臉聲）' },
      'blew': { ipa: '/bluː/', en: 'moved air (past of blow)', zh: '吹（過去式）' },
      'bounced': { ipa: '/baʊnst/', en: 'jumped up off the floor (past of bounce)', zh: '彈起來' },
      'brave': { ipa: '/breɪv/', en: 'doing something even when you are scared', zh: '勇敢的', k: 1 },
      'but': { ipa: '/bʌt/', en: 'used to say something different', zh: '但是' },
      'by': { ipa: '/baɪ/', en: 'by itself = with no help', zh: '（自己）' },
      'came': { ipa: '/keɪm/', en: 'moved to here (past of come)', zh: '來了' },
      'can': { ipa: '/kæn/', en: 'is able to', zh: '能、會' },
      'candle': { ipa: '/ˈkændl/', en: 'a stick of wax that burns to give light', zh: '蠟燭' },
      'cape': { ipa: '/keɪp/', en: 'a long coat with no sleeves', zh: '披風', k: 1 },
      'castle': { ipa: '/ˈkæsl/', en: 'a big old house with towers', zh: '城堡', k: 1 },
      'cellar': { ipa: '/ˈselər/', en: 'a room under a house', zh: '地下室' },
      'cheek': { ipa: '/tʃiːk/', en: 'the side of your face', zh: '臉頰' },
      'children': { ipa: '/ˈtʃɪldrən/', en: 'more than one child', zh: '小孩們' },
      'climbed': { ipa: '/klaɪmd/', en: 'went up (past of climb)', zh: '爬上去' },
      'closed': { ipa: '/kloʊzd/', en: 'shut (past of close)', zh: '閉上、關上' },
      'coin': { ipa: '/kɔɪn/', en: 'a small round piece of money', zh: '硬幣' },
      'cold': { ipa: '/koʊld/', en: 'not warm', zh: '冷的' },
      'creak': { ipa: '/kriːk/', en: 'the sound of an old door', zh: '嘎吱（聲）' },
      'cried': { ipa: '/kraɪd/', en: 'said loudly; or had tears (past of cry)', zh: '大叫；哭' },
      'dark': { ipa: '/dɑːrk/', en: 'with little or no light', zh: '暗的' },
      'dinner': { ipa: '/ˈdɪnər/', en: 'the big meal of the day', zh: '晚餐' },
      'door': { ipa: '/dɔːr/', en: 'you open it to go into a room', zh: '門' },
      'down': { ipa: '/daʊn/', en: 'to a lower place', zh: '向下' },
      'drank': { ipa: '/dræŋk/', en: 'past of drink', zh: '喝了' },
      'end': { ipa: '/end/', en: 'the last part', zh: '結束' },
      'every': { ipa: '/ˈevri/', en: 'each one', zh: '每一個' },
      'everything': { ipa: '/ˈevriθɪŋ/', en: 'all things', zh: '所有東西' },
      'eyes': { ipa: '/aɪz/', en: 'what you see with', zh: '眼睛' },
      'face': { ipa: '/feɪs/', en: 'the front of your head', zh: '臉' },
      'fang': { ipa: '/fæŋ/', en: 'a long, sharp tooth', zh: '尖牙', k: 1 },
      'fangs': { ipa: '/fæŋz/', en: 'more than one fang', zh: '尖牙（複數）' },
      'fell': { ipa: '/fel/', en: 'past of fall', zh: '掉下來' },
      'felt': { ipa: '/felt/', en: 'past of feel', zh: '覺得' },
      'find': { ipa: '/faɪnd/', en: 'look for and get', zh: '找到' },
      'flap': { ipa: '/flæp/', en: 'the sound of wings', zh: '啪搭（拍翅膀）' },
      'flew': { ipa: '/fluː/', en: 'past of fly', zh: '飛了' },
      'floor': { ipa: '/flɔːr/', en: 'what you walk on in a room', zh: '地板' },
      'fly': { ipa: '/flaɪ/', en: 'move in the air with wings', zh: '飛' },
      'found': { ipa: '/faʊnd/', en: 'past of find', zh: '找到了' },
      'friend': { ipa: '/frend/', en: 'someone you like and play with', zh: '朋友' },
      'front': { ipa: '/frʌnt/', en: 'in front of = before', zh: '前面' },
      'funny': { ipa: '/ˈfʌni/', en: 'strange; or makes you laugh', zh: '怪怪的；好笑的' },
      'fur': { ipa: '/fɜːr/', en: 'the soft hair of an animal', zh: '毛' },
      'gap': { ipa: '/ɡæp/', en: 'an empty space', zh: '空隙、缺口' },
      'glass': { ipa: '/ɡlæs/', en: 'a cup for drinking', zh: '玻璃杯' },
      'got': { ipa: '/ɡɑːt/', en: 'got up = got out of bed (past of get)', zh: '起來' },
      'grow': { ipa: '/ɡroʊ/', en: 'get bigger', zh: '長大、生長', k: 1 },
      'growing': { ipa: '/ˈɡroʊɪŋ/', en: 'getting bigger', zh: '正在長' },
      'had': { ipa: '/hæd/', en: 'past of have', zh: '有（過去式）' },
      'have': { ipa: '/hæv/', en: 'own; hold', zh: '有' },
      'he': { ipa: '/hiː/', en: 'that boy or man', zh: '他' },
      'help': { ipa: '/help/', en: 'make things easier for someone', zh: '幫忙' },
      'hill': { ipa: '/hɪl/', en: 'a small mountain', zh: '小山丘' },
      'him': { ipa: '/hɪm/', en: 'that boy or man', zh: '他' },
      'his': { ipa: '/hɪz/', en: 'of him', zh: '他的' },
      'hit': { ipa: '/hɪt/', en: 'touched hard', zh: '撞到、打到' },
      'holding': { ipa: '/ˈhoʊldɪŋ/', en: 'having in the hand', zh: '拿著' },
      'huge': { ipa: '/hjuːdʒ/', en: 'very, very big', zh: '巨大的' },
      'hugged': { ipa: '/hʌɡd/', en: 'held in your arms (past of hug)', zh: '抱住' },
      'i': { ipa: '/aɪ/', en: 'me, the speaker', zh: '我' },
      'in': { ipa: '/ɪn/', en: 'inside', zh: '在…裡面' },
      'inside': { ipa: '/ˌɪnˈsaɪd/', en: 'in a room or building', zh: '在裡面' },
      'into': { ipa: '/ˈɪntuː/', en: 'to the inside of', zh: '進入' },
      'is': { ipa: '/ɪz/', en: 'be (with he, she, it)', zh: '是' },
      'it': { ipa: '/ɪt/', en: 'that thing', zh: '它' },
      'it\'s': { ipa: '/ɪts/', en: 'it is', zh: '它是、是' },
      'itself': { ipa: '/ɪtˈself/', en: 'it and no one else', zh: '它自己' },
      'juice': { ipa: '/dʒuːs/', en: 'a drink made from fruit', zh: '果汁' },
      'just': { ipa: '/dʒʌst/', en: 'only', zh: '只是' },
      'knees': { ipa: '/niːz/', en: 'the middle part of your legs', zh: '膝蓋' },
      'laughed': { ipa: '/læft/', en: 'made a happy sound (past of laugh)', zh: '笑了' },
      'little': { ipa: '/ˈlɪtl/', en: 'small', zh: '小的' },
      'long': { ipa: '/lɔːŋ/', en: 'not short', zh: '長的' },
      'look': { ipa: '/lʊk/', en: 'use your eyes', zh: '看' },
      'looked': { ipa: '/lʊkt/', en: 'past of look', zh: '看了' },
      'loose': { ipa: '/luːs/', en: 'not tight; moves easily', zh: '鬆動的', k: 1 },
      'lost': { ipa: '/lɔːst/', en: 'could not find; past of lose', zh: '弄丟的；掉了' },
      'loved': { ipa: '/lʌvd/', en: 'liked very much (past of love)', zh: '很愛' },
      'made': { ipa: '/meɪd/', en: 'past of make', zh: '做了' },
      'me': { ipa: '/miː/', en: 'the speaker', zh: '我' },
      'mirror': { ipa: '/ˈmɪrər/', en: 'glass where you see yourself', zh: '鏡子', k: 1 },
      'mom': { ipa: '/mɑːm/', en: 'mother', zh: '媽媽' },
      'moon': { ipa: '/muːn/', en: 'the big light in the night sky', zh: '月亮' },
      'moonlight': { ipa: '/ˈmuːnlaɪt/', en: 'light from the moon', zh: '月光' },
      'morning': { ipa: '/ˈmɔːrnɪŋ/', en: 'the start of the day', zh: '早晨' },
      'my': { ipa: '/maɪ/', en: 'of me', zh: '我的' },
      'named': { ipa: '/neɪmd/', en: 'called', zh: '名叫' },
      'needs': { ipa: '/niːdz/', en: 'must have', zh: '需要' },
      'new': { ipa: '/nuː/', en: 'not old', zh: '新的' },
      'next': { ipa: '/nekst/', en: 'the one after this', zh: '下一個' },
      'night': { ipa: '/naɪt/', en: 'the dark time when the moon is out', zh: '晚上', k: 1 },
      'no': { ipa: '/noʊ/', en: 'not yes', zh: '不' },
      'not': { ipa: '/nɑːt/', en: 'makes a word mean the opposite', zh: '不' },
      'now': { ipa: '/naʊ/', en: 'at this time', zh: '現在' },
      'of': { ipa: '/ʌv/', en: 'belonging to; part of', zh: '的' },
      'oh': { ipa: '/oʊ/', en: 'a sound of surprise', zh: '噢' },
      'old': { ipa: '/oʊld/', en: 'not new', zh: '老舊的' },
      'on': { ipa: '/ɑːn/', en: 'on top of; put on = wear', zh: '在…上；穿上' },
      'once': { ipa: '/wʌns/', en: 'one time (once upon a time = long ago)', zh: '從前、一次' },
      'one': { ipa: '/wʌn/', en: 'the number 1', zh: '一' },
      'only': { ipa: '/ˈoʊnli/', en: 'just; no more than', zh: '只' },
      'opened': { ipa: '/ˈoʊpənd/', en: 'past of open', zh: '打開了' },
      'other': { ipa: '/ˈʌðər/', en: 'different', zh: '其他的' },
      'out': { ipa: '/aʊt/', en: 'away from inside; not burning (went out)', zh: '出來；熄滅' },
      'over': { ipa: '/ˈoʊvər/', en: 'above', zh: '在…上方' },
      'past': { ipa: '/pæst/', en: 'by; beside', zh: '經過' },
      'pillow': { ipa: '/ˈpɪloʊ/', en: 'a soft thing for your head in bed', zh: '枕頭', k: 1 },
      'plink': { ipa: '/plɪŋk/', en: 'the sound of a small thing hitting the floor', zh: '叮（掉落聲）' },
      'pointy': { ipa: '/ˈpɔɪnti/', en: 'with a sharp end', zh: '尖尖的' },
      'proud': { ipa: '/praʊd/', en: 'happy about something you have or did', zh: '驕傲、得意' },
      'put': { ipa: '/pʊt/', en: 'place something', zh: '放' },
      'red': { ipa: '/red/', en: 'the color of a strawberry', zh: '紅色的' },
      'rolled': { ipa: '/roʊld/', en: 'moved by turning over and over (past of roll)', zh: '滾動' },
      'round': { ipa: '/raʊnd/', en: 'shaped like a circle', zh: '圓的' },
      'sad': { ipa: '/sæd/', en: 'not happy', zh: '難過的' },
      'said': { ipa: '/sed/', en: 'past of say', zh: '說' },
      'saw': { ipa: '/sɔː/', en: 'past of see', zh: '看見' },
      'scared': { ipa: '/skerd/', en: 'afraid', zh: '害怕的' },
      'scary': { ipa: '/ˈskeri/', en: 'makes you afraid', zh: '可怕的' },
      'shadow': { ipa: '/ˈʃædoʊ/', en: 'a dark shape made when something blocks the light', zh: '影子' },
      'shaking': { ipa: '/ˈʃeɪkɪŋ/', en: 'moving fast up and down', zh: '發抖' },
      'sharp': { ipa: '/ʃɑːrp/', en: 'with a point that can cut', zh: '尖的、鋒利的' },
      'she': { ipa: '/ʃiː/', en: 'that girl or woman', zh: '她' },
      'shiny': { ipa: '/ˈʃaɪni/', en: 'bright; it shines', zh: '亮晶晶的' },
      'slowly': { ipa: '/ˈsloʊli/', en: 'not fast', zh: '慢慢地' },
      'small': { ipa: '/smɔːl/', en: 'little', zh: '小的' },
      'smile': { ipa: '/smaɪl/', en: 'a happy face', zh: '微笑' },
      'smiled': { ipa: '/smaɪld/', en: 'made a happy face (past of smile)', zh: '笑了' },
      'so': { ipa: '/soʊ/', en: 'so what? = it does not matter', zh: '所以；那又怎樣' },
      'something': { ipa: '/ˈsʌmθɪŋ/', en: 'a thing', zh: '某個東西' },
      'sparkly': { ipa: '/ˈspɑːrkli/', en: 'full of tiny lights', zh: '閃閃發亮的' },
      'stairs': { ipa: '/sterz/', en: 'steps to go up or down', zh: '樓梯' },
      'stars': { ipa: '/stɑːrz/', en: 'the small lights in the night sky', zh: '星星' },
      'step': { ipa: '/step/', en: 'one move of your foot', zh: '一步' },
      'still': { ipa: '/stɪl/', en: 'even now', zh: '仍然、還是' },
      'stood': { ipa: '/stʊd/', en: 'past of stand (stood up = went up straight)', zh: '站（豎起來）' },
      'suddenly': { ipa: '/ˈsʌdənli/', en: 'very quickly, with no warning', zh: '突然' },
      'sun': { ipa: '/sʌn/', en: 'the big light in the day sky', zh: '太陽' },
      'sunrise': { ipa: '/ˈsʌnraɪz/', en: 'when the sun comes up', zh: '日出' },
      'tear': { ipa: '/tɪr/', en: 'a drop of water from your eye', zh: '眼淚' },
      'that': { ipa: '/ðæt/', en: 'that thing', zh: '那個' },
      'the': { ipa: '/ðə/', en: 'that one', zh: '這個、那個' },
      'then': { ipa: '/ðen/', en: 'after that', zh: '然後' },
      'there': { ipa: '/ðer/', en: 'in that place', zh: '那裡' },
      'they': { ipa: '/ðeɪ/', en: 'those people or animals', zh: '他們' },
      'through': { ipa: '/θruː/', en: 'in one side and out the other', zh: '穿過' },
      'tiny': { ipa: '/ˈtaɪni/', en: 'very small', zh: '很小的' },
      'to': { ipa: '/tuː/', en: 'toward', zh: '到、去' },
      'tongue': { ipa: '/tʌŋ/', en: 'the soft part in your mouth that tastes', zh: '舌頭' },
      'tonight': { ipa: '/təˈnaɪt/', en: 'this night', zh: '今晚' },
      'too': { ipa: '/tuː/', en: 'also', zh: '也' },
      'took': { ipa: '/tʊk/', en: 'past of take', zh: '拿了' },
      'touched': { ipa: '/tʌtʃt/', en: 'put a finger or hand on (past of touch)', zh: '碰了' },
      'towers': { ipa: '/ˈtaʊərz/', en: 'tall, thin parts of a castle', zh: '高塔' },
      'twice': { ipa: '/twaɪs/', en: 'two times', zh: '兩次' },
      'two': { ipa: '/tuː/', en: 'the number 2', zh: '二' },
      'uh-oh': { ipa: '/ˈʌ oʊ/', en: 'what you say when something goes wrong', zh: '糟糕' },
      'under': { ipa: '/ˈʌndər/', en: 'below', zh: '在…下面' },
      'up': { ipa: '/ʌp/', en: 'toward the top', zh: '向上' },
      'upstairs': { ipa: '/ˌʌpˈsterz/', en: 'on a higher floor', zh: '樓上' },
      'used': { ipa: '/juːst/', en: 'used to = was before', zh: '過去（曾經）' },
      'vampire': { ipa: '/ˈvæmpaɪər/', en: 'a make-believe creature with fangs who is awake at night', zh: '吸血鬼', k: 1 },
      'very': { ipa: '/ˈveri/', en: 'a lot', zh: '非常' },
      'vinnie': { ipa: '/ˈvɪni/', en: 'the little vampire\'s name', zh: '（人名）Vinnie' },
      'voice': { ipa: '/vɔɪs/', en: 'the sound you make when you talk', zh: '聲音' },
      'waking': { ipa: '/ˈweɪkɪŋ/', en: 'waking up = stopping sleeping', zh: '醒來' },
      'wall': { ipa: '/wɔːl/', en: 'the side of a room', zh: '牆' },
      'was': { ipa: '/wʌz/', en: 'past of is', zh: '是（過去式）' },
      'went': { ipa: '/went/', en: 'past of go', zh: '去了' },
      'were': { ipa: '/wɜːr/', en: 'past of are', zh: '是（過去式）' },
      'what': { ipa: '/wʌt/', en: 'which thing', zh: '什麼' },
      'when': { ipa: '/wen/', en: 'at the time that', zh: '當…的時候' },
      'where': { ipa: '/wer/', en: 'the place that', zh: '…的地方' },
      'while': { ipa: '/waɪl/', en: 'at the same time as', zh: '當…的時候' },
      'who': { ipa: '/huː/', en: 'which person', zh: '誰' },
      'whoosh': { ipa: '/wʊʃ/', en: 'the sound of fast wind', zh: '呼（風聲）' },
      'wiggle': { ipa: '/ˈwɪɡl/', en: 'move a little from side to side', zh: '搖晃', k: 1 },
      'will': { ipa: '/wɪl/', en: 'is going to', zh: '將會' },
      'wind': { ipa: '/wɪnd/', en: 'moving air', zh: '風' },
      'window': { ipa: '/ˈwɪndoʊ/', en: 'a glass opening in a wall', zh: '窗戶' },
      'wings': { ipa: '/wɪŋz/', en: 'what birds and bats fly with', zh: '翅膀' },
      'with': { ipa: '/wɪð/', en: 'together; using', zh: '和、用' },
      'woke': { ipa: '/woʊk/', en: 'past of wake (woke up = stopped sleeping)', zh: '醒來' },
      'wooden': { ipa: '/ˈwʊdn/', en: 'made of wood', zh: '木頭做的' },
      'yellow': { ipa: '/ˈjeloʊ/', en: 'the color of a banana', zh: '黃色的' },
      'you': { ipa: '/juː/', en: 'the person I talk to', zh: '你' },
      'your': { ipa: '/jʊr/', en: 'of you', zh: '你的' },
      'zzz': { ipa: '/z/', en: 'the sound of sleeping', zh: '呼嚕嚕（睡覺聲）' }
    },
    quiz: [
      ['What did Vinnie drink at dinner?', 'Vinnie 晚餐喝什麼？', [['berry juice', '莓果汁'], ['milk', '牛奶'], ['water', '水']], 0],
      ['Where did the fang roll?', '尖牙滾到哪裡去了？', [['under the bed', '床底下'], ['down the stairs', '下樓梯'], ['out the window', '窗戶外面']], 1],
      ['What was the big shadow?', '那個大影子是什麼？', [['a monster', '怪物'], ['Mom', '媽媽'], ['his friend Bat', '他的朋友 Bat']], 2],
      ['What did Mom tell Vinnie to do?', '媽媽叫 Vinnie 做什麼？', [['put the fang under his pillow', '把尖牙放在枕頭下'], ['throw it away', '把它丟掉'], ['eat it', '把它吃掉']], 0],
      ['How did Vinnie feel at the end?', '最後 Vinnie 覺得自己怎麼樣？', [['He was still scared.', '還是很害怕'], ['He was brave, and he was still himself.', '很勇敢，而且還是自己'], ['He did not want to be a vampire.', '不想當吸血鬼了']], 1]
    ],
    plan: [
      ['Day 1', '先一起看影片或看圖說故事，不急著讀字。看分鏡猜一猜：Vinnie 為什麼害怕？影子是誰？'],
      ['Day 2', '按「Read the whole book」聽整本，孩子跟著唸狀聲字和重複句：Wiggle, wiggle! / Plink! / Am I still a vampire?'],
      ['Day 3', '孩子自己唸 Easy 版，不會的字點一下看字卡。聊一聊：你掉牙的時候是什麼感覺？放在哪裡？'],
      ['Day 4', '角色扮演：孩子演 Vinnie，大人演 Bat 和媽媽；關燈拿手電筒演地下室那段（Creak! Whoosh! Who is there?!）。'],
      ['Day 5', '做小測驗，再切到 Challenge 版由大人唸、孩子找出認得的字。最後一起做「勇敢清單」：寫下一件你很怕、但做到了的事。']
    ]
  });
})();
