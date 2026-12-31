/* 書本資料：Trust Your Feet!（鄭人買履，改編自《韓非子》寓言，公有領域；文字與插圖為原創）
   插圖：Q 版古裝人物。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'trust-your-feet',
    title: 'Trust Your Feet!',
    titleZh: '鄭人買履',
    tags: ['12 pages', 'Easy / Challenge'],
    meta: { age: ['lv2'], genre: ['fable'] },
    art: (function () {
const INK='#33292e';
const svg=(...g)=>`<svg viewBox="0 0 400 260" role="img" aria-hidden="true">${g.join('')}</svg>`;
const shoe=(x,y,c='#3f78b5',s=1,d=1)=>`<g transform="translate(${x} ${y}) scale(${s*d} ${s})"><path d="M-13 -12Q-6 -8 1 -9Q9 -7 15 -9Q18 -3 13 0H-13Q-16 -6 -13 -12Z" fill="${c}"/><path d="M-13 -12Q-6 -8 1 -9L0 -6Q-8 -5 -14 -9Z" fill="#fff" opacity=".55"/><path d="M-14 0H14" stroke="#f7efe0" stroke-width="3" stroke-linecap="round"/></g>`;
const pair=(x,y,c,s=1)=>shoe(x-6*s,y-3*s,c,s)+shoe(x+6*s,y,c,s);
const roof=(x,y,w,c)=>`<path d="M${x-w/2-16} ${y+4}Q${x-w/2+4} ${y-6} ${x-w/2+18} ${y-34}H${x+w/2-18}Q${x+w/2-4} ${y-6} ${x+w/2+16} ${y+4}Q${x} ${y-5} ${x-w/2-16} ${y+4}Z" fill="${c}"/><rect x="${x-w/2+12}" y="${y-39}" width="${w-24}" height="7" rx="3" fill="#4d5a6b"/>`;
const hut=(x,y,w,h,c,r)=>`<rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" fill="${c}"/><path d="M${x-w/2+3} ${y-h}V${y}M${x+w/2-3} ${y-h}V${y}" stroke="#a2674a" stroke-width="6"/><rect x="${x-12}" y="${y-h*.62}" width="24" height="${h*.62}" fill="#8a5a45"/>${roof(x,y-h,w,r)}`;
const lantern=(x,y)=>`<path d="M${x} ${y-16}V${y+18}" stroke="#d9a441" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="10" ry="9" fill="#d9584c"/><path d="M${x-4} ${y-8}Q${x-7} ${y} ${x-4} ${y+8}M${x+4} ${y-8}Q${x+7} ${y} ${x+4} ${y+8}" stroke="#f08a70" stroke-width="1.5" fill="none"/>`;
const mk=(shut)=>(...g)=>svg(shut?`<rect width="400" height="260" fill="#f3b48c"/><rect width="400" height="90" fill="#c88aa0" opacity=".55"/><circle cx="70" cy="142" r="24" fill="#ff9d5c"/><path d="M0 150Q60 116 130 146T270 128T400 142V200H0Z" fill="#a89a9c"/>`:`<rect width="400" height="260" fill="#fbe8c8"/><circle cx="58" cy="44" r="21" fill="#ffd27a"/><path d="M0 150Q60 96 130 140T270 128T400 142V200H0Z" fill="#cfdcc0"/>`,hut(66,192,92,58,'#f7ead2','#6f8797'),hut(176,190,76,50,'#f2dcc0','#7f978c'),`<rect y="188" width="400" height="72" fill="#e6c79a"/><path d="M0 214Q120 204 220 216T400 210" stroke="#d6b382" stroke-width="3" fill="none"/>`,
 /* 鞋攤 */`<path d="M258 206V92M392 206V92" stroke="#a2674a" stroke-width="7"/><rect x="258" y="96" width="134" height="104" fill="#c98f68"/><path d="M264 128H388M264 158H388" stroke="#a2674a" stroke-width="5"/>${pair(284,125,'#d9584c',.8)}${pair(326,125,'#5c9a68',.8)}${pair(368,125,'#e0a13c',.8)}${pair(284,155,'#8a63a8',.8)}${pair(368,155,'#d9708c',.8)}`,
 `<path d="M246 98L258 66H392L404 98Z" fill="#d9584c"/>${[0,1,2,3,4,5].map(i=>`<path d="M${246+i*26.4} 98a13.2 11 0 0 0 26.4 0Z" fill="${i%2?'#fff3dc':'#d9584c'}"/>`).join('')}`,shut?`<rect x="262" y="108" width="126" height="92" fill="#a2674a"/>${[283,304,325,346,367].map(x=>`<path d="M${x} 108V200" stroke="#8a5540" stroke-width="3"/>`).join('')}<rect x="296" y="138" width="58" height="24" rx="3" fill="#fff3dc"/><text x="325" y="155" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="14" fill="#8a5540">Closed</text>`+(shut>1?'<rect width="400" height="260" fill="#2f3568" opacity=".52"/>':''):'',...g);
const market=mk(0),dusk=mk(1),night=mk(2);
const limb=(sx,sy,a,L,c,sk,wd=9)=>{const r=a*Math.PI/180,ex=+(sx+Math.cos(r)*L).toFixed(1),ey=+(sy-Math.sin(r)*L).toFixed(1);return `<circle cx="${ex}" cy="${ey}" r="4.6" fill="${sk}"/><path d="M${sx} ${sy}L${+(sx+Math.cos(r)*(L-5)).toFixed(1)} ${+(sy-Math.sin(r)*(L-5)).toFixed(1)}" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"/>`};
const eyes=(m,y)=>{const d=x=>`<ellipse cx="${x}" cy="${y}" rx="3.4" ry="4.4" fill="${INK}"/><circle cx="${x+1.2}" cy="${y-1.6}" r="1.3" fill="#fff"/>`;const j=`<path d="M-10 ${y}q4 -5 8 0M6 ${y}q4 -5 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 const b=m==='wow'?`<path d="M-11 ${y-8}l7 -3M15 ${y-8}l-7 -3" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`:'';return (m==='joy'?j:d(-6)+d(10))+b};
const mouth=(m,y)=>({happy:`<path d="M-3 ${y}q5 5 10 0" stroke="#a8464a" stroke-width="2" fill="none" stroke-linecap="round"/>`,joy:`<path d="M-4 ${y-1}h12q-1 8 -6 8t-6 -8z" fill="#a8464a"/>`,wow:`<ellipse cx="2" cy="${y+2}" rx="3.6" ry="4.4" fill="#a8464a"/>`})[m];
const blush=(y)=>`<ellipse cx="-13" cy="${y}" rx="4" ry="2.5" fill="#f0919b" opacity=".6"/><ellipse cx="17" cy="${y}" rx="4" ry="2.5" fill="#f0919b" opacity=".6"/>`;
const HEAD={
 man:m=>`<ellipse cx="1" cy="-79" rx="22.5" ry="20.5" fill="#f3c9a3"/><path d="M-22 -77Q-26 -104 1 -104Q27 -103 24 -77Q20 -91 1 -92Q-17 -91 -22 -77Z" fill="#33292e"/><circle cx="1" cy="-109" r="8" fill="#33292e"/><path d="M-8 -103H10" stroke="#5c9a68" stroke-width="5" stroke-linecap="round"/>${eyes(m,-79)}${mouth(m,-69)}${blush(-72)}`,
 seller:m=>`<ellipse cx="1" cy="-79" rx="22.5" ry="20.5" fill="#e9b98f"/><path d="M-22 -79Q-24 -106 1 -106Q27 -106 24 -79Q1 -92 -22 -79Z" fill="#8a63a8"/><path d="M-20 -86l-13 -5l3 12z" fill="#8a63a8"/>${eyes(m,-78)}${mouth(m,-68)}${blush(-71)}`};
const BODY={man:['#5c9a68','#7cb685','#f7efe0','#d9a441','#f3c9a3'],seller:['#8a63a8','#a683c0','#fff3dc','#f3c74f','#e9b98f']};
/* 腳底中心 (x,y)；fa/ba 前後手角度 */
const who=(w,x,y,s=1,d=1,m='happy',fa=-45,ba=-125,hold='',run=0)=>{const [c,c2,co,sash,sk]=BODY[w];
 const old='#a5744f';
 const feet=run?`<path d="M-6 -14L-24 -10M8 -14L20 -5" stroke="${sk}" stroke-width="7" stroke-linecap="round"/><path d="M-22 -16L-31 -12L-30 1L-24 2L-19 -7Z" fill="${old}"/><path d="M-29 1q-2 5 2 5q4 0 4 -4z" fill="${sk}"/><path d="M14 -9Q20 -11 26 -8L28 0H13Z" fill="${old}"/><path d="M27 -8Q36 -9 36 -3L34 0H28Z" fill="${sk}"/>`:w==='man'?`<path d="M-17 -7Q-9 -10 -3 -7V0H-17ZM3 -7Q9 -10 16 -7Q25 -6 24 0H3Z" fill="${old}"/><path d="M17 -7Q26 -8 26 -2L24 0H18Z" fill="${sk}"/><path d="M21 -7v4M24 -6v3" stroke="#d99a77" stroke-width="1"/><path d="M4 -4h6M7 -7v6" stroke="#e8d3ac" stroke-width="1.5"/>`
 :`<path d="M-16 -7Q-8 -10 -2 -7V0H-16ZM3 -7Q9 -10 18 -6V0H3Z" fill="#4d3f52"/>`;
 return `<g transform="translate(${x} ${y}) scale(${s*d} ${s})${run?" rotate(7)":""}">${limb(-9,-51,ba,24,c,sk)}${feet}<path d="M-12 -59H14L21 -7Q1 -3 -19 -7Z" fill="${c}"/><path d="M-19 -7Q1 -3 21 -7L20 -13Q1 -9 -18 -13Z" fill="${c2}"/><path d="M-8 -59L5 -43M11 -59L-3 -43" stroke="${co}" stroke-width="5"/><path d="M-15 -38Q1 -34 17 -38" stroke="${sash}" stroke-width="6" fill="none"/><path d="M9 -36l3 15" stroke="${sash}" stroke-width="4" stroke-linecap="round"/>${HEAD[w](m)}${hold}${limb(10,-51,fa,24,c2,sk)}</g>`};
const string=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 4Q-14 -10 -4 0T10 -2T22 4" stroke="#c0523f" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="-11" cy="-4" r="3.6" fill="#c0523f"/><circle cx="13" cy="-2" r="3.6" fill="#c0523f"/></g>`;
const cloud=(x,y,...g)=>`<circle cx="${x-34}" cy="${y+42}" r="4" fill="#fff"/><circle cx="${x-26}" cy="${y+33}" r="6" fill="#fff"/><path d="M${x-36} ${y+24}q-20 -2 -16 -20q-2 -18 18 -18q8 -16 28 -10q20 -10 32 6q20 0 18 20q0 20 -20 20q-12 8 -28 4q-20 6 -32 -2Z" fill="#fff"/>${g.join('')}`;
const stoolS=(x,y)=>`<path d="M${x-22} ${y}H${x+22}M${x-15} ${y}v18M${x+15} ${y}v18" stroke="#a5744f" stroke-width="5" stroke-linecap="round"/>`;

const dangle=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 -5Q8 6 1 18T4 40" stroke="#c0523f" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="3" cy="9" r="3.6" fill="#c0523f"/><circle cx="1" cy="32" r="3.6" fill="#c0523f"/></g>`;
const rack=(x,y)=>`<rect x="${x}" y="${y}" width="70" height="8" rx="3" fill="#a2674a"/><path d="M${x+10} ${y}v-20q10 -8 20 0v20z" fill="#6f8797"/><rect x="${x+40}" y="${y-16}" width="20" height="16" rx="3" fill="#d9a441"/><path d="M${x+45} ${y-16}v-6h10v6" fill="#c08a30"/>`;
/* 家裡：圓窗、木架、草蓆 */
const home=(...g)=>svg(`<rect width="400" height="260" fill="#f8e6cb"/><path d="M0 0H400V14H0Z" fill="#a2674a"/><path d="M20 14V196M380 14V196" stroke="#a2674a" stroke-width="10"/><circle cx="92" cy="86" r="36" fill="#cfe6e2"/><path d="M60 104Q80 84 100 98T126 98A36 36 0 0 1 60 104Z" fill="#9cc3a0"/><circle cx="92" cy="86" r="36" fill="none" stroke="#a2674a" stroke-width="7"/><path d="M92 50V122M56 86H128" stroke="#a2674a" stroke-width="3"/>${rack(296,84)}<rect y="194" width="400" height="66" fill="#d8ab7d"/><path d="M0 216H400M0 240H400" stroke="#c4966a" stroke-width="2"/><ellipse cx="200" cy="236" rx="150" ry="18" fill="#e9cf9c"/><ellipse cx="200" cy="236" rx="136" ry="14" fill="none" stroke="#d3b27a" stroke-width="2"/>`,...g);
/* 山路與小橋 */
const road=(...g)=>svg(`<rect width="400" height="260" fill="#cfe9ee"/><circle cx="340" cy="42" r="20" fill="#ffd27a"/><path d="M40 50q10 -16 26 -8q14 -10 24 6q12 0 10 10H32q-4 -8 8 -8z" fill="#fff" opacity=".85"/><path d="M0 160Q70 70 150 140T320 116T400 130V260H0Z" fill="#a9cbb0"/><path d="M0 186Q120 150 240 180T400 170V260H0Z" fill="#8fbf8a"/>${hut(336,184,54,34,'#f7ead2','#6f8797')}<path d="M0 222Q200 196 400 218V250Q200 236 0 256Z" fill="#ecd3a4"/><path d="M0 256Q200 236 400 250V260H0Z" fill="#7bb07c"/>`,...g);
const bridge=(...g)=>svg(`<rect width="400" height="260" fill="#cfe9ee"/><circle cx="60" cy="44" r="20" fill="#ffd27a"/><path d="M0 150Q90 70 180 134T400 112V260H0Z" fill="#a9cbb0"/><path d="M0 184Q110 168 200 184T400 176V260H0Z" fill="#8fbf8a"/><path d="M120 184Q200 194 290 182Q320 220 350 260H70Q90 220 120 184Z" fill="#7dbdd2"/><path d="M130 216q14 -6 28 0M250 246q14 -6 28 0M150 250q14 -6 28 0" stroke="#d3eef4" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0 236H50Q200 176 350 236H400V252H350Q290 224 270 252Q200 206 130 252Q110 224 50 252H0Z" fill="#cbb7a2"/><path d="M0 236H50Q200 176 350 236H400" stroke="#a88f78" stroke-width="5" fill="none"/>`,...g);
const ring=(x,y,r,...g)=>{const id='zr'+x+'_'+y;return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r+5}" fill="#fff"/><g clip-path="url(#${id})"><rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" fill="#f6d9ae"/><rect x="${x-r}" y="${y+r*.35}" width="${2*r}" height="${r}" fill="#e3b98a"/>${g.join('')}</g>`};
/* 腳的特寫 */
const foot=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 -64H-14Q-14 -34 8 -26Q40 -20 48 -12Q52 0 42 0H-38Q-54 -4 -48 -24Z" fill="#f3c9a3"/><path d="M-50 -70H-10V-56H-49Z" fill="#7cb685"/><path d="M34 -14v8M41 -13v7M27 -15v8" stroke="#d99a77" stroke-width="2" stroke-linecap="round"/><path d="M-50 6H50" stroke="#c0523f" stroke-width="4" stroke-linecap="round"/><circle cx="-50" cy="6" r="6" fill="#c0523f"/><circle cx="50" cy="6" r="6" fill="#c0523f"/></g>`;
const toes=(x,y,s=1,f=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 -60H-12Q-12 -36 8 -32L30 -30V2H-44Q-54 -20 -46 -60Z" fill="#a5744f"/><path d="M-50 3H34" stroke="#7b5338" stroke-width="6" stroke-linecap="round"/><rect x="-32" y="-30" width="18" height="15" fill="#c79a6c"/><path d="M-35 -26h6M-35 -19h6M-17 -26h6M-17 -19h6" stroke="#f1dcb4" stroke-width="2"/><ellipse cx="32" cy="-24" rx="9" ry="8" fill="#eab88f"/><ellipse cx="38" cy="-18" rx="11" ry="9" fill="#eec09a"/><ellipse cx="42" cy="-8" rx="17" ry="12" fill="#f3c9a3"/>${f?'<path d="M36 -11q2 -3 4 0M46 -11q2 -3 4 0M39 -5q4 4 8 0" stroke="#33292e" stroke-width="1.8" fill="none" stroke-linecap="round"/>':''}<path d="M44 -40q6 -4 5 -10M56 -32q8 -2 10 -8M64 -18q7 1 11 -4" stroke="#d9584c" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const bag=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -10Q-16 10 0 11Q16 10 9 -10Z" fill="#d9a441"/><path d="M-9 -10Q0 -6 9 -10" stroke="#8a5a45" stroke-width="3" fill="none"/><path d="M-10 -14Q0 -8 10 -14L8 -9H-8Z" fill="#e8bd63"/></g>`;
const glow=(x,y,r)=>`<defs><radialGradient id="zg${x}"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#zg${x})"/>`;
const dash=(x,y)=>`<path d="M${x} ${y}h26M${x-10} ${y+18}h30M${x+4} ${y+36}h20" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>`;
const word=(x,y,t,r=0)=>`<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="24" fill="#ffe08a" stroke="#4a3a3f" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
return {market,dusk,night,home,road,bridge,who,pair,shoe,string,dangle,cloud,stoolS,lantern,hut,ring,foot,toes,bag,glow,dash,word};
    })(),
    pics: {
      shoes: '👞', shoe: '👞', string: '🧵', feet: '👣', foot: '🦶', toe: '🦶', toes: '🦶', heel: '🦶', measured: '📏', size: '📐', knot: '🪢', knots: '🪢',
      market: '🏪', shop: '🏬', stool: '🪑', bag: '👜', home: '🏡', ran: '🏃', running: '🏃', hurried: '🏃', closed: '🔒', trust: '🤝',
      bridge: '🌉', hill: '⛰️', lantern: '🏮', sun: '☀️', dark: '🌙', quiet: '🤫', door: '🚪', blue: '🔵', wait: '✋', hand: '🤚', looked: '👀', sang: '🎤', cheered: '🙌', man: '👨', pair: '👞', road: '🛤️'
    },
    cover: A => A.market(A.cloud(236, 44, A.pair(234, 62, '#3f78b5', 1.5)), A.who('seller', 330, 240, 1.05, -1, 'happy', 20, -120), A.who('man', 132, 250, 1.6, 1, 'joy', 12, 165), A.dangle(186, 161, 1.4)),
    cast: {
      m: { en: 'Man', zh: '買鞋的人', color: 'light-dark(#2b6b3f,#9ad6a8)' },
      s: { en: 'Seller', zh: '鞋店老闆', color: 'light-dark(#6d4a80,#cdaee0)' }
    },
    pages: [
      { art: A => A.home(A.who('man', 140, 246, 1.5, 1, 'happy', -40, -130), A.ring(296, 164, 62, A.toes(288, 194, .95, 0)), A.word(246, 56, 'Flip, flop!', -6)),
        e: [['n', 'Once upon a time, a man had old shoes. Flip, flop! His toes peeked out.']],
        c: [['n', 'Once upon a time, in the land of Zheng, there lived a very careful man. His old shoes went flip, flop, and his toes peeked out.']],
        z: "很久很久以前，鄭國住著一個非常小心的人。他的舊鞋啪搭、啪搭響，腳趾頭都跑出來了。", ze: "很久很久以前，有個人穿著一雙舊鞋。啪搭、啪搭！腳趾頭都跑出來了。" },
      { art: A => A.home(A.stoolS(300, 206), A.who('man', 170, 244, 1.4, 1, 'wow', 18, -120), A.dangle(216, 162, 1.3), A.bubble(152, 20, 'I need new shoes!')),
        e: [['m', 'I need new shoes!'], ['n', 'he said.'], ['m', 'But what is my size?'], ['n', 'He found a red string.']],
        c: [['m', 'I need new shoes, and they must fit just right,'], ['n', 'he said. He looked here and there, and he found a long red string.']],
        z: "「我要買新鞋，而且要剛剛好合腳。」他說。他東找找、西找找，找到一條長長的紅繩子。", ze: "「我要買新鞋！」他說，「可是我的腳多大呢？」他找來一條紅繩子。" },
      { art: A => A.home(A.who('man', 104, 246, 1.35, 1, 'joy', 25, -130), A.ring(282, 140, 78, A.foot(282, 176, 1.15)), A.bubble(96, 12, 'Heel to toe!')),
        e: [['m', 'Heel to toe, heel to toe!'], ['n', 'He measured his foot. He tied two knots.'], ['m', 'This is my size!']],
        c: [['m', 'Heel to toe, heel to toe!'], ['n', 'he sang. He measured his foot with the string and tied two tiny knots.'], ['m', 'Now I know my size!']],
        z: "「腳跟到腳尖，腳跟到腳尖！」他唱著歌，用繩子量好腳，打了兩個小小的結。「現在我知道我的尺寸了！」", ze: "「腳跟到腳尖，腳跟到腳尖！」他量好腳，打了兩個結。「這就是我的尺寸！」" },
      { art: A => A.home(A.stoolS(96, 206), A.string(96, 199, 1.1), A.dash(196, 160), A.who('man', 284, 244, 1.35, 1, 'joy', 30, -150, '', 1), A.bag(256, 192, 1.1), A.word(200, 60, 'Flip, flop!', -6)),
        e: [['n', 'He put the string on a stool. Then off he went! Flip, flop, flip, flop!']],
        c: [['n', 'He put the string on a stool and went to get his bag. He was so happy that he hurried out the door. But the string stayed on the stool!']],
        z: "他把繩子放在凳子上，去拿袋子。他太開心了，急急忙忙就出門。可是，繩子還留在凳子上！", ze: "他把繩子放在凳子上，然後就出門了！啪搭、啪搭、啪搭！" },
      { art: A => A.bridge(A.hut(350, 176, 56, 34, '#f7ead2', '#6f8797'), A.lantern(312, 150), A.who('man', 178, 212, 1.15, 1, 'happy', 20, -130), A.word(246, 54, 'Flip, flop, flip, flop!', -4)),
        e: [['n', 'The market was far away. Flip, flop, flip, flop! At last, he saw a shoe shop.']],
        c: [['n', 'Over the hill and across the bridge he walked. Flip, flop, flip, flop! At last, he came to a busy market with a little shoe shop.']],
        z: "他走過小山，走過小橋。啪搭、啪搭、啪搭！終於，他來到熱鬧的市場，那裡有一家小鞋店。", ze: "市場好遠好遠。啪搭、啪搭、啪搭！終於，他看到一家鞋店。" },
      { art: A => A.market(A.who('seller', 330, 240, 1.12, -1, 'joy', 8, -120, A.pair(38, -55, '#3f78b5', 1.05)), A.who('man', 150, 246, 1.4, 1, 'joy', 28, 150), A.bubble(132, 12, 'I like the blue shoes!')),
        e: [['s', 'Red shoes! Green shoes! Blue shoes!'], ['n', 'said the seller.'], ['m', 'I like the blue shoes!'], ['n', 'said the man.']],
        c: [['s', 'Red shoes! Green shoes! Blue shoes!'], ['n', 'called the seller. The man looked at every pair.'], ['m', 'The blue shoes are perfect!'], ['n', 'he said.']],
        z: "「紅鞋！綠鞋！藍鞋！」老闆喊著。他把每一雙都看了看。「這雙藍鞋最完美！」他說。", ze: "「紅鞋！綠鞋！藍鞋！」老闆說。「我喜歡這雙藍鞋！」他說。" },
      { art: A => A.market(A.who('seller', 318, 238, 1.12, -1, 'happy', 8, -120, A.pair(38, -55, '#3f78b5', 1.05)), A.bag(192, 214, 1.4), A.who('man', 150, 246, 1.42, 1, 'wow', -50, 38), A.cloud(214, 52, A.stoolS(212, 58), A.string(212, 50, .85))),
        e: [['n', 'He looked in his bag. No string! He looked in his sleeve. No string!'], ['m', 'Oh no!']],
        c: [['n', 'He looked in his bag. No string! He shook his long sleeves. No string!'], ['m', 'Oh no! I left my size at home!'], ['n', 'he cried.']],
        z: "他找找袋子，沒有繩子！他甩甩長長的袖子，沒有繩子！「糟糕！我把尺寸忘在家裡了！」他大喊。", ze: "他找找袋子，沒有繩子！他找找袖子，沒有繩子！「糟糕！」" },
      { art: A => A.market(A.who('seller', 306, 238, 1.12, -1, 'wow', 50, -120), A.dash(168, 160), A.who('man', 96, 246, 1.35, -1, 'wow', 30, -150, '', 1), A.bubble(222, 14, 'Wait! Wait!')),
        e: [['m', 'I must get my string!'], ['n', 'said the man.'], ['s', 'Wait! Wait!'], ['n', 'said the seller. But he ran and ran.']],
        c: [['m', 'Keep the blue shoes for me! I must get my string!'], ['n', 'he said.'], ['s', 'Wait! Wait!'], ['n', 'called the seller, but the man was already running down the road.']],
        z: "「幫我留著這雙藍鞋！我得回去拿繩子！」他說。「等等！等等！」老闆喊著，可是他已經沿著路跑走了。", ze: "「我得回去拿繩子！」他說。「等等！等等！」老闆說。可是他跑呀跑，跑遠了。" },
      { art: A => A.home(A.stoolS(300, 206), A.who('man', 200, 244, 1.4, 1, 'joy', 22, 160), A.dangle(245, 160, 1.3), A.bubble(190, 18, 'I have it!')),
        e: [['n', 'Flip, flop, flip, flop! He ran all the way home. There was the string!'], ['m', 'I have it!']],
        c: [['n', 'Flip, flop, flip, flop! He ran across the bridge and over the hill, all the way home. The string was still on the stool.'], ['m', 'I have it!'], ['n', 'he cheered.']],
        z: "啪搭、啪搭、啪搭！他跑過小橋，跑過小山，一路跑回家。繩子還在凳子上。「找到了！」他歡呼。", ze: "啪搭、啪搭、啪搭！他一路跑回家。繩子在這裡！「找到了！」" },
      { art: A => A.dusk(A.dash(46, 160), A.who('man', 156, 246, 1.4, 1, 'wow', 34, -150, '', 1), A.dangle(207, 160, 1.3), A.word(146, 48, 'Oh no!', -5)),
        e: [['n', 'He ran back again. Flip, flop, flip, flop! But the sun was down. The shop was closed!']],
        c: [['n', 'He ran all the way back again, but the sun went down behind the hill. The market was dark and quiet, and the shoe shop was closed.']],
        z: "他又一路跑回市場，可是太陽已經下山了。市場又黑又安靜，鞋店也關門了。", ze: "他又跑回市場。啪搭、啪搭、啪搭！可是太陽下山了，鞋店關門了！" },
      { art: A => A.night(A.glow(259, 197, 80), A.who('seller', 300, 242, 1.2, -1, 'happy', 8, -120), A.lantern(259, 196), A.who('man', 124, 246, 1.35, 1, 'joy', 20, 160), A.dangle(168, 166, 1.2), A.bubble(108, 14, 'I trust my string!')),
        e: [['s', 'Why not try the shoes on your feet?'], ['n', 'asked the seller.'], ['m', 'Oh no! I trust my string!']],
        c: [['n', 'The seller was going home with a lantern.'], ['s', 'Why did you not try the shoes on your own feet?'], ['n', 'she asked.'], ['m', 'Oh no! I trust my string, not my feet!']],
        z: "老闆提著燈籠，正要回家。「你怎麼不用自己的腳試穿呢？」她問。「不行不行！我相信我的繩子，不相信我的腳！」", ze: "「你怎麼不用自己的腳試穿呢？」老闆問。「不行不行！我只相信我的繩子！」" },
      { art: A => A.home(A.who('man', 94, 246, 1.4, 1, 'wow', 15, 160), A.dangle(140, 166, 1.2), A.ring(276, 156, 80, A.toes(262, 196, 1.2)), A.word(276, 52, 'Wiggle, wiggle!', -4)),
        e: [['n', 'He had a string, but no new shoes. Wiggle, wiggle went his toes. Trust your feet! The end.']],
        c: [['n', 'So the man went home with a string in his hand, but no new shoes. Wiggle, wiggle went his toes, as if to say, "We were here all day!" The end.']],
        z: "於是，他手裡拿著繩子回家了，卻沒有新鞋。腳趾頭扭呀扭，好像在說：「我們一整天都在這裡呀！」故事說完了。", ze: "他有繩子，卻沒有新鞋。腳趾頭扭呀扭。相信你的腳吧！故事說完了。" }
    ],
    dict: {
      'a': { ipa: '/ə/', en: 'one', zh: '一個' },
      'across': { ipa: '/əˈkrɔːs/', en: 'from one side to the other', zh: '越過' },
      'again': { ipa: '/əˈɡen/', en: 'one more time', zh: '再一次' },
      'all': { ipa: '/ɔːl/', en: 'every part', zh: '全部' },
      'already': { ipa: '/ɔːlˈredi/', en: 'before now', zh: '已經' },
      'and': { ipa: '/ænd/', en: 'plus', zh: '和' },
      'are': { ipa: '/ɑːr/', en: 'a "be" word for you, we, they', zh: '是' },
      'as': { ipa: '/æz/', en: 'in the same way', zh: '如同' },
      'asked': { ipa: '/æskt/', en: 'said a question', zh: '問' },
      'at': { ipa: '/æt/', en: 'in that place or time', zh: '在' },
      'away': { ipa: '/əˈweɪ/', en: 'not near', zh: '遠離' },
      'back': { ipa: '/bæk/', en: 'to the place before', zh: '回來' },
      'bag': { ipa: '/bæɡ/', en: 'you put things in it', zh: '袋子', k: 1 },
      'behind': { ipa: '/bɪˈhaɪnd/', en: 'at the back of', zh: '在……後面' },
      'blue': { ipa: '/bluː/', en: 'the color of the sky', zh: '藍色的' },
      'bridge': { ipa: '/brɪdʒ/', en: 'a road over water', zh: '橋' },
      'busy': { ipa: '/ˈbɪzi/', en: 'full of people and things to do', zh: '熱鬧的；忙碌的' },
      'but': { ipa: '/bʌt/', en: 'a word that joins two different ideas', zh: '但是' },
      'called': { ipa: '/kɔːld/', en: 'said in a loud voice', zh: '呼喊' },
      'came': { ipa: '/keɪm/', en: 'past of come', zh: '來了' },
      'careful': { ipa: '/ˈkerfl/', en: 'taking time to do things right', zh: '小心仔細的' },
      'cheered': { ipa: '/tʃɪrd/', en: 'shouted in a happy way', zh: '歡呼' },
      'closed': { ipa: '/kloʊzd/', en: 'not open', zh: '關門的', k: 1 },
      'cried': { ipa: '/kraɪd/', en: 'said in a loud, sad voice', zh: '大叫；哭喊' },
      'dark': { ipa: '/dɑːrk/', en: 'with no light', zh: '黑暗的' },
      'day': { ipa: '/deɪ/', en: 'the time when the sun is up', zh: '白天；一天' },
      'did': { ipa: '/dɪd/', en: 'past of do', zh: '做了（過去式）' },
      'door': { ipa: '/dɔːr/', en: 'you open it to go in or out', zh: '門' },
      'down': { ipa: '/daʊn/', en: 'to a lower place', zh: '向下' },
      'end': { ipa: '/end/', en: 'the last part', zh: '結束' },
      'every': { ipa: '/ˈevri/', en: 'each one', zh: '每一個' },
      'far': { ipa: '/fɑːr/', en: 'not near', zh: '遠的' },
      'feet': { ipa: '/fiːt/', en: 'more than one foot', zh: '腳（複數）', k: 1 },
      'fit': { ipa: '/fɪt/', en: 'be the right size', zh: '合腳；合身' },
      'flip': { ipa: '/flɪp/', en: 'flip, flop: the sound of loose shoes', zh: '啪（鬆鞋子的聲音）' },
      'flop': { ipa: '/flɑːp/', en: 'flip, flop: the sound of loose shoes', zh: '搭（鬆鞋子的聲音）' },
      'foot': { ipa: '/fʊt/', en: 'you stand on it', zh: '腳' },
      'for': { ipa: '/fɔːr/', en: 'to help or to give to', zh: '為了；給' },
      'found': { ipa: '/faʊnd/', en: 'past of find', zh: '找到了' },
      'get': { ipa: '/ɡet/', en: 'go and take', zh: '去拿；得到' },
      'going': { ipa: '/ˈɡoʊɪŋ/', en: 'moving to a place', zh: '正要去' },
      'green': { ipa: '/ɡriːn/', en: 'the color of leaves', zh: '綠色的' },
      'had': { ipa: '/hæd/', en: 'past of have', zh: '有（過去式）' },
      'hand': { ipa: '/hænd/', en: 'you hold things with it', zh: '手' },
      'happy': { ipa: '/ˈhæpi/', en: 'feeling good', zh: '開心的' },
      'have': { ipa: '/hæv/', en: 'own or hold', zh: '有' },
      'he': { ipa: '/hiː/', en: 'that man or boy', zh: '他' },
      'heel': { ipa: '/hiːl/', en: 'the back part of your foot', zh: '腳跟' },
      'here': { ipa: '/hɪr/', en: 'in this place', zh: '這裡' },
      'hill': { ipa: '/hɪl/', en: 'high land, but not a mountain', zh: '小山丘' },
      'his': { ipa: '/hɪz/', en: 'of him', zh: '他的' },
      'home': { ipa: '/hoʊm/', en: 'the place where you live', zh: '家', k: 1 },
      'hurried': { ipa: '/ˈhɜːrid/', en: 'went fast', zh: '趕快走' },
      'i': { ipa: '/aɪ/', en: 'me, the one talking', zh: '我' },
      'if': { ipa: '/ɪf/', en: 'as if: like it is true', zh: '如果；好像' },
      'in': { ipa: '/ɪn/', en: 'inside', zh: '在……裡面' },
      'is': { ipa: '/ɪz/', en: 'a "be" word for one thing', zh: '是' },
      'it': { ipa: '/ɪt/', en: 'that thing', zh: '它' },
      'just': { ipa: '/dʒʌst/', en: 'only; exactly', zh: '剛好；只是' },
      'keep': { ipa: '/kiːp/', en: 'hold and not give away', zh: '保留' },
      'knots': { ipa: '/nɑːts/', en: 'tied parts in a string', zh: '繩結（複數）', k: 1 },
      'know': { ipa: '/noʊ/', en: 'have it in your mind', zh: '知道' },
      'land': { ipa: '/lænd/', en: 'a country or place', zh: '國家；土地' },
      'lantern': { ipa: '/ˈlæntərn/', en: 'a light you can carry', zh: '燈籠' },
      'last': { ipa: '/læst/', en: 'at last: after a long time', zh: '最後；終於' },
      'left': { ipa: '/left/', en: 'did not take; went away', zh: '留下；離開' },
      'like': { ipa: '/laɪk/', en: 'think something is good', zh: '喜歡' },
      'little': { ipa: '/ˈlɪtl/', en: 'small', zh: '小的' },
      'lived': { ipa: '/lɪvd/', en: 'had a home there', zh: '住' },
      'long': { ipa: '/lɔːŋ/', en: 'not short', zh: '長的' },
      'looked': { ipa: '/lʊkt/', en: 'used the eyes to see', zh: '看；尋找' },
      'man': { ipa: '/mæn/', en: 'a grown-up boy', zh: '男人' },
      'market': { ipa: '/ˈmɑːrkɪt/', en: 'a place to buy and sell things', zh: '市場', k: 1 },
      'me': { ipa: '/miː/', en: 'the one talking', zh: '我' },
      'measured': { ipa: '/ˈmeʒərd/', en: 'found out how long it is', zh: '測量', k: 1 },
      'must': { ipa: '/mʌst/', en: 'have to', zh: '必須' },
      'my': { ipa: '/maɪ/', en: 'of me', zh: '我的' },
      'need': { ipa: '/niːd/', en: 'have to have', zh: '需要' },
      'new': { ipa: '/nuː/', en: 'not old', zh: '新的' },
      'no': { ipa: '/noʊ/', en: 'not yes; not any', zh: '不；沒有' },
      'not': { ipa: '/nɑːt/', en: 'a word that means no', zh: '不' },
      'now': { ipa: '/naʊ/', en: 'at this time', zh: '現在' },
      'of': { ipa: '/ʌv/', en: 'belonging to', zh: '……的' },
      'off': { ipa: '/ɔːf/', en: 'off he went: he left', zh: '離開' },
      'oh': { ipa: '/oʊ/', en: 'a word for surprise', zh: '噢' },
      'old': { ipa: '/oʊld/', en: 'not new', zh: '舊的' },
      'on': { ipa: '/ɑːn/', en: 'on top of', zh: '在……上面' },
      'once': { ipa: '/wʌns/', en: 'one time, long ago', zh: '從前；一次' },
      'out': { ipa: '/aʊt/', en: 'not inside', zh: '出去；在外' },
      'over': { ipa: '/ˈoʊvər/', en: 'up and across', zh: '越過' },
      'own': { ipa: '/oʊn/', en: 'belonging to that person', zh: '自己的' },
      'pair': { ipa: '/per/', en: 'two things that go together', zh: '一雙' },
      'peeked': { ipa: '/piːkt/', en: 'came out just a little', zh: '偷偷露出來' },
      'perfect': { ipa: '/ˈpɜːrfɪkt/', en: 'just right', zh: '完美的' },
      'put': { ipa: '/pʊt/', en: 'set in a place', zh: '放' },
      'quiet': { ipa: '/ˈkwaɪət/', en: 'with no noise', zh: '安靜的' },
      'ran': { ipa: '/ræn/', en: 'past of run', zh: '跑（過去式）', k: 1 },
      'red': { ipa: '/red/', en: 'the color of an apple', zh: '紅色的' },
      'right': { ipa: '/raɪt/', en: 'just right: not too big, not too small', zh: '剛好的；對的' },
      'road': { ipa: '/roʊd/', en: 'a way to walk or drive on', zh: '路' },
      'running': { ipa: '/ˈrʌnɪŋ/', en: 'moving fast on your feet', zh: '正在跑' },
      'said': { ipa: '/sed/', en: 'past of say', zh: '說' },
      'sang': { ipa: '/sæŋ/', en: 'past of sing', zh: '唱' },
      'saw': { ipa: '/sɔː/', en: 'past of see', zh: '看到' },
      'say': { ipa: '/seɪ/', en: 'speak words', zh: '說' },
      'seller': { ipa: '/ˈselər/', en: 'a person who sells things', zh: '賣東西的人；老闆' },
      'she': { ipa: '/ʃiː/', en: 'that woman or girl', zh: '她' },
      'shoe': { ipa: '/ʃuː/', en: 'you wear it on your foot', zh: '鞋子' },
      'shoes': { ipa: '/ʃuːz/', en: 'you wear them on your feet', zh: '鞋子（複數）', k: 1 },
      'shook': { ipa: '/ʃʊk/', en: 'moved up and down fast', zh: '搖一搖、抖一抖' },
      'shop': { ipa: '/ʃɑːp/', en: 'a place to buy things', zh: '商店' },
      'size': { ipa: '/saɪz/', en: 'how big something is', zh: '尺寸' },
      'sleeve': { ipa: '/sliːv/', en: 'the part of clothes on your arm', zh: '袖子' },
      'sleeves': { ipa: '/sliːvz/', en: 'the parts of clothes on your arms', zh: '袖子（複數）' },
      'so': { ipa: '/soʊ/', en: 'very; that is why', zh: '如此；所以' },
      'stayed': { ipa: '/steɪd/', en: 'did not go', zh: '留在原處' },
      'still': { ipa: '/stɪl/', en: 'now, the same as before', zh: '仍然' },
      'stool': { ipa: '/stuːl/', en: 'a small seat with no back', zh: '凳子', k: 1 },
      'string': { ipa: '/strɪŋ/', en: 'a long, thin thing to tie with', zh: '繩子', k: 1 },
      'sun': { ipa: '/sʌn/', en: 'the big light in the sky', zh: '太陽' },
      'that': { ipa: '/ðæt/', en: 'the one there', zh: '那個' },
      'the': { ipa: '/ðə/', en: 'this one or that one', zh: '這個、那個' },
      'then': { ipa: '/ðen/', en: 'after that', zh: '然後' },
      'there': { ipa: '/ðer/', en: 'in that place', zh: '那裡；有' },
      'they': { ipa: '/ðeɪ/', en: 'those people or things', zh: '他們；它們' },
      'this': { ipa: '/ðɪs/', en: 'the one here', zh: '這個' },
      'tied': { ipa: '/taɪd/', en: 'made a knot', zh: '打結、綁' },
      'time': { ipa: '/taɪm/', en: 'minutes, hours, and days', zh: '時間' },
      'tiny': { ipa: '/ˈtaɪni/', en: 'very small', zh: '很小的' },
      'to': { ipa: '/tuː/', en: 'toward', zh: '到、向' },
      'toe': { ipa: '/toʊ/', en: 'one of the five small parts of your foot', zh: '腳趾' },
      'toes': { ipa: '/toʊz/', en: 'the five small parts of your foot', zh: '腳趾（複數）' },
      'trust': { ipa: '/trʌst/', en: 'believe that something is right', zh: '相信', k: 1 },
      'try': { ipa: '/traɪ/', en: 'try on: put on to see if it fits', zh: '試試看；試穿' },
      'two': { ipa: '/tuː/', en: 'the number 2', zh: '二' },
      'upon': { ipa: '/əˈpɑːn/', en: 'on (an old story word)', zh: '在……之上（故事用語）' },
      'very': { ipa: '/ˈveri/', en: 'a lot; really', zh: '非常' },
      'wait': { ipa: '/weɪt/', en: 'stay and do not go', zh: '等一等' },
      'walked': { ipa: '/wɔːkt/', en: 'went on foot', zh: '走路' },
      'was': { ipa: '/wʌz/', en: 'past of is', zh: '是（過去式）' },
      'way': { ipa: '/weɪ/', en: 'the road to a place', zh: '路途' },
      'we': { ipa: '/wiː/', en: 'you and I', zh: '我們' },
      'went': { ipa: '/went/', en: 'past of go', zh: '去了' },
      'were': { ipa: '/wɜːr/', en: 'past of are', zh: '是（過去式）' },
      'what': { ipa: '/wʌt/', en: 'a question word for things', zh: '什麼' },
      'why': { ipa: '/waɪ/', en: 'for what reason', zh: '為什麼' },
      'wiggle': { ipa: '/ˈwɪɡl/', en: 'move a little from side to side', zh: '扭來扭去' },
      'with': { ipa: '/wɪð/', en: 'having; together', zh: '帶著；和' },
      'you': { ipa: '/juː/', en: 'the person I talk to', zh: '你' },
      'your': { ipa: '/jʊr/', en: 'of you', zh: '你的' },
      'zheng': { ipa: '/dʒʌŋ/', en: 'a very old land in China', zh: '鄭國（中國古代的國家）' }
    },
    quiz: [
      ['Why did the man need new shoes?', '他為什麼需要新鞋？', [['His shoes were red.', '他的鞋是紅色的'], ['His shoes were old.', '他的鞋很舊'], ['His shoes were too big.', '他的鞋太大']], 1],
      ['What did he use to measure his foot?', '他用什麼量腳？', [['a string', '一條繩子'], ['a stool', '一張凳子'], ['a bag', '一個袋子']], 0],
      ['Where was the string?', '繩子在哪裡？', [['in his bag', '在袋子裡'], ['in the shoe shop', '在鞋店裡'], ['on the stool at home', '在家裡的凳子上']], 2],
      ['Why did he not get new shoes?', '他為什麼沒買到新鞋？', [['The shop was closed.', '鞋店關門了'], ['The shoes were too small.', '鞋子太小'], ['He did not like the shoes.', '他不喜歡那些鞋']], 0],
      ['What could he do at the shop?', '他在鞋店其實可以怎麼做？', [['Look for a bridge.', '找一座橋'], ['Try the shoes on.', '試穿鞋子'], ['Tie a new knot.', '再打一個結']], 1]
    ],
    plan: [
      ['Day 1', '大人唸、孩子聽。打開中文輔助，邊唸邊指圖：shoes、string、feet、stool、market。'],
      ['Day 2', '按「Read the whole book」，孩子跟著唸重複句：Flip, flop, flip, flop! / Heel to toe, heel to toe! 可以穿大人的拖鞋走走看。'],
      ['Day 3', '孩子自己唸 Easy 版，不會的字點一下看字卡。玩「量腳遊戲」：用繩子量全家人的腳，打結做記號，再用英文說 This is my size!'],
      ['Day 4', '角色扮演：孩子當買鞋的人，大人當老闆（看彩色字）。把家裡的鞋排成鞋店，喊 Red shoes! Blue shoes! 再演忘記帶繩子的那一頁。複習單字卡。'],
      ['Day 5', '做小測驗，再聊一聊：他的腳一直都在，為什麼還要跑回家拿繩子？你會怎麼做？最後切到 Challenge 版，由大人唸、孩子找出認得的字。']
    ]
  });
})();
