/* 書本資料：Who Painted My Tree?（誰把我的樹塗顏色了？原創故事；文字與插圖為原創）
   插圖：剪紙拼貼。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'who-painted-my-tree',
    title: 'Who Painted My Tree?',
    titleZh: '誰把我的樹塗顏色了？',
    tags: ['12 pages', 'Easy / Challenge'],
    meta: { age: ['lv2'], genre: ['original'] },
    art: (function () {
const svg=(...g)=>`<svg viewBox="0 0 400 260" role="img" aria-hidden="true">${g.join('')}</svg>`;
// 一片紙
const P=(d,f,o=1)=>`<path d="${d}" fill="#3b2f2f" opacity=".2" transform="translate(${1.6*o} ${2.6*o})"/><path d="${d}" fill="${f}" stroke="#fffaf0" stroke-width="${1.8*o}" stroke-linejoin="round"/>`;
const E=(x,y,rx,ry=rx,f,o=1)=>P(`M${x-rx} ${y}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`,f,o);
const eye=(x,y,m)=>m==='joy'?`<path d="M${x-4} ${y+1}q4 -6 8 0" stroke="#33292e" stroke-width="2.4" fill="none" stroke-linecap="round"/>`:`<ellipse cx="${x}" cy="${y}" rx="3.6" ry="${m==='wow'?5:4.2}" fill="#33292e"/><circle cx="${x+1.2}" cy="${y-1.6}" r="1.3" fill="#fff"/>`;
const blush=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#ee8a86" opacity=".6"/>`;
const mouth=(x,y,m)=>m==='happy'?`<path d="M${x-5} ${y}q5 5 10 0" stroke="#8c3b3b" stroke-width="2.2" fill="none" stroke-linecap="round"/>`:m==='wow'?`<ellipse cx="${x}" cy="${y+2}" rx="4" ry="5" fill="#8c3b3b"/>`:`<path d="M${x-6} ${y-1}h12q-1 9 -6 9t-6 -9z" fill="#8c3b3b"/>`;
const wrap=(x,y,s,d,g)=>`<g transform="translate(${x} ${y}) scale(${s*d} ${s})">${g}</g>`;
// 刺蝟：葉形尖刺＋藍綠圍巾；手臂角度 a（度）
const arm=(x,y,a,L,c,h)=>`<g transform="translate(${x} ${y}) rotate(${-a})">${P(`M-3 -5H${L-4}a5 5 0 0 1 0 10H-3a5 5 0 0 1 0 -10Z`,c,.8)}${h?E(L,0,6,6,h,.8):''}</g>`;
const dot=(x,y,s=1,d=1,m='happy',a=20,hold='',a2)=>{let sp='';const n=11;for(let i=0;i<=n;i++){const t=(66+i*(178/n))*Math.PI/180,r1=33,r2=49,q=.16,p=(r,u)=>`${(-6+Math.cos(u)*r).toFixed(1)} ${(-42-Math.sin(u)*r*1.02).toFixed(1)}`;sp+=(i?'L':'M')+p(r1,t-q)+'L'+p(r2,t)}
 sp+='L-12 -4L10 -8Z';return wrap(x,y,s,d,`${E(-8,-3,9,5,'#c98f68',.8)}${E(14,-3,9,5,'#c98f68',.8)}${P(sp,'#8a5f4d')}<path d="M-30 -62l-5 -5M-36 -44l-7 -1M-33 -26l-6 4M-18 -74l-3 -7" stroke="#c49a7c" stroke-width="2.4" stroke-linecap="round"/>${E(6,-24,20,20,'#f6dcb8')}${E(-10,-72,7,7,'#c98f68',.8)}${P('M-16 -52Q-14 -76 10 -76Q28 -75 32 -59Q46 -55 45 -50Q40 -38 12 -36Q-14 -36 -16 -52Z','#f6dcb8')}<ellipse cx="45" cy="-53" rx="5" ry="4.4" fill="#33292e"/>${eye(12,-59,m)}${eye(27,-59,m)}${blush(6,-49)}${mouth(24,-47,m)}${P('M-12 -38Q8 -30 28 -38L29 -30Q8 -22 -13 -30Z','#2f8f8b',.8)}${P('M-6 -30l-6 17l9 2l5 -16Z','#2f8f8b',.8)}${a2===undefined?'':arm(-4,-22,a2,20,'#f6dcb8')}${hold}${arm(16,-22,a,22,'#f6dcb8')}`)};
// 鴨子：白鴨＋條紋帽
const duck=(x,y,s=1,d=1,m='happy',a=10,hold='')=>wrap(x,y,s,d,`${P('M-10 0h16l-6 -7ZM8 0h16l-6 -7Z','#e98a3c',.8)}${P('M-34 -44Q-30 -30 -20 -34Q4 -44 24 -36Q32 -10 6 -6Q-28 -4 -34 -44Z','#fdfbf4')}${P('M-4 -52H24L22 -30H0Z','#fdfbf4')}${E(12,-62,20,19,'#fdfbf4')}<path d="M2 -48H20V-32H4Z" fill="#fdfbf4"/>${P('M28 -65Q45 -63 46 -57Q43 -50 27 -52Z','#f0a03c',.8)}${eye(7,-65,m)}${eye(20,-65,m)}${blush(3,-55)}${P('M-7 -73Q-3 -90 14 -88Q31 -87 31 -73Q12 -79 -7 -73Z','#d9584c',.8)}${E(13,-90,5,5,'#fff3dc',.8)}${hold}${arm(2,-30,a,26,'#f1ecdc')}`);
// 樹：樹冠用一片片的紙葉疊出來
const TREE={summer:['#6fae5f','#8cc474','#4f9150'],apple:['#6fae5f','#8cc474','#4f9150'],fall:['#f0b93a','#f7d25e','#e39a2e'],winter:['#eef4f8','#ffffff','#d3e2ec'],spring:['#f6b6c8','#fbd3dd','#ec8fab'],mix:['#8cc474','#d9584c','#f7d25e','#ffffff','#f29bb5']};
const flower=(x,y,s=1,c='#fbd3dd')=>wrap(x,y,s,1,[0,72,144,216,288].map(a=>`<g transform="rotate(${a})">${P('M0 0Q-8 -7 0 -14Q8 -7 0 0Z',c,.7)}</g>`).join('')+'<circle r="3.6" fill="#f2b632"/>');
const apple=(x,y,s=1,c='#d9483c',bite=0)=>wrap(x,y,s,1,`<path d="M0 -8q0 -6 4 -8" stroke="#6b4a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>${P('M0 -8Q-13 -13 -12 1Q-10 12 0 10Q10 12 12 1Q13 -13 0 -8Z',c,.8)}<path d="M-7 -4q-2 4 0 7" stroke="#fff" stroke-width="2" opacity=".7" fill="none" stroke-linecap="round"/>${bite?'<path d="M-12 -7q9 0 9 6q0 6 -8 8q-4 -7 -1 -14z" fill="#fdf1cf"/>':''}`);
const tree=(x,y,s,k)=>{const C=TREE[k],n=s<.6?16:34;let lv='';for(let i=0;i<n;i++){const t=i*2.4,q=Math.sqrt((i+.5)/n)*.9,px=(Math.cos(t)*q*92).toFixed(0),py=(-150+Math.sin(t)*q*58).toFixed(0),c=k==='mix'?C[i%5]:C[(i+1)%3];lv+=k==='spring'&&i%2?flower(px,py,1.15,i%4===1?'#fff0f3':'#ec8fab'):k==='winter'?(i%2?E(+px,+py,8,6,c,.7):''):`<g transform="translate(${px} ${py}) rotate(${(i*67)%360})">${P('M-13 0Q0 -13 13 0Q0 13 -13 0Z',c,.7)}<path d="M-9 0H9" stroke="#fff" stroke-width="1" opacity=".5"/></g>`}
 if(k==='apple')lv+=[[-68,-142],[-38,-176],[-30,-126],[2,-196],[6,-150],[34,-176],[44,-128],[74,-158]].map(p=>apple(p[0],p[1],s<.6?1.5:1.1)).join('');
 return wrap(x,y,s,1,`${P('M-15 0Q-9 -40 -12 -78L-40 -112L-32 -118L-6 -94L-2 -122H8L10 -92L38 -118L45 -111L16 -76Q14 -36 22 0Z','#8a5f4d')}${P('M-70 -112Q-112 -122 -102 -156Q-98 -186 -62 -190Q-36 -222 4 -212Q48 -222 66 -190Q104 -184 102 -150Q108 -118 66 -110Q36 -92 0 -100Q-40 -92 -70 -112Z',k==='mix'?'#6fae5f':C[0])}${lv}`)};
const leaf=(x,y,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M-10 0Q0 -10 10 0Q0 10 -10 0Z',c,.7)}</g>`;
const pear=(x,y,s=1)=>wrap(x,y,s,1,`<path d="M0 -17q1 -6 5 -8" stroke="#6b4a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>${P('M-4 -16Q0 -20 4 -16Q5 -8 9 -3Q12 8 0 9Q-12 8 -9 -3Q-5 -8 -4 -16Z','#f2c53d',.8)}`);
const cart=(x,y)=>wrap(x,y,1,1,`${pear(-22,-34)}${pear(-2,-37)}${pear(18,-34)}${pear(-12,-31)}${pear(8,-31)}${P('M-40 -34H36L28 -10H-32Z','#c0764f')}<path d="M-37 -26H33M-34 -18H30" stroke="#fff" stroke-width="1.5" opacity=".4"/>${P('M34 -32L58 -44L60 -39L35 -26Z','#a2674a',.8)}${E(-16,-7,9,9,'#5b4a52',.8)}${E(14,-7,9,9,'#5b4a52',.8)}<circle cx="-16" cy="-7" r="3" fill="#f2dcc0"/><circle cx="14" cy="-7" r="3" fill="#f2dcc0"/>`);
const SEA={summer:['#bfe3ea','#a5cf8c','#7db86c','#f7c65b'],fall:['#cfe3e2','#e2b46a','#cf9a55','#f7c65b'],winter:['#b9d0de','#dfeaf1','#f7fafc','#fff0c9'],spring:['#cdeaf0','#c4e0a4','#9ccb7f','#f9cf63']};
const scene=(k,...g)=>{const c=SEA[k];return svg(`<rect width="400" height="260" fill="${c[0]}"/>`,E(40,40,18,18,c[3]),P('M-10 176Q70 112 160 160T320 140T412 160V270H-10Z',c[1]),P('M-10 204Q90 178 200 198T412 192V270H-10Z',c[2]),...g)};
const cloud=(x,y,s=1)=>wrap(x,y,s,1,P('M-34 12Q-46 0 -30 -8Q-24 -24 -6 -18Q10 -30 22 -12Q42 -12 36 6Q34 14 20 12Z','#fffdf6'));
const flakes=(...p)=>p.map(q=>E(q[0],q[1],q[2]||4,q[2]||4,'#fff',.6)).join('');
const frog=(x,y,s=1,d=1,m='happy',a=20,hold='',h='#7cbf5e')=>wrap(x,y,s,d,`${E(-14,-4,14,6,'#5fa349',.8)}${E(16,-4,14,6,'#5fa349',.8)}${E(0,-24,22,20,'#7cbf5e')}${E(3,-20,14,14,'#e4f0bd',.7)}${E(-10,-72,10,10,'#7cbf5e')}${E(16,-72,10,10,'#7cbf5e')}${E(3,-55,29,19,'#7cbf5e')}<circle cx="-9" cy="-72" r="7" fill="#fff"/><circle cx="17" cy="-72" r="7" fill="#fff"/>${eye(-8,-72,m)}${eye(18,-72,m)}${blush(-14,-52)}${blush(22,-52)}${mouth(5,-51,m)}${P('M-18 -40Q2 -32 22 -40L20 -31Q2 -24 -16 -31Z','#f0a03c',.8)}${arm(-16,-28,a>90?a-60:200,16,'#7cbf5e',h)}${hold}${arm(16,-28,a,20,'#7cbf5e',h)}`);
const berry=(x,y)=>E(x,y,5,5,'#d9483c',.6);
const basket=(x,y)=>wrap(x,y,1,1,`${[[-14,-22],[-4,-25],[7,-24],[15,-21],[1,-20],[-9,-19]].map(b=>berry(...b)).join('')}${P('M-22 -20H22L17 0H-17Z','#d9a45c',.8)}<path d="M-20 -13H20M-18 -7H18" stroke="#a97838" stroke-width="1.6"/>`);
const bag=(x,y,s=1,f=1)=>wrap(x,y,s,1,`${E(0,-34,12,6,'#ffffff',.7)}${P('M-15 -32Q-12 -28 -17 -18Q-21 0 -14 2H14Q21 0 17 -18Q12 -28 15 -32Q0 -26 -15 -32Z','#f3e2c4',.8)}<text x="0" y="-8" transform="scale(${f} 1)" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="10" fill="#8a5f4d">Flour</text>`);
const mole=(x,y,s=1,d=1,m='happy',a=20,hold='')=>wrap(x,y,s,d,`${E(-10,-3,11,5,'#e8a9a0',.8)}${E(13,-3,11,5,'#e8a9a0',.8)}${P('M-28 -6Q-34 -50 -18 -74Q0 -92 20 -76Q34 -54 28 -6Q0 2 -28 -6Z','#6d6580')}${P('M-14 -34H20L23 -8Q4 -2 -16 -8Z','#f7c65b',.8)}${P('M2 -60Q8 -70 24 -64Q38 -60 38 -54Q32 -44 14 -46Q0 -48 2 -60Z','#a49bb5',.8)}${E(38,-56,6,5.4,'#ef8d92',.7)}${eye(2,-66,m)}${eye(19,-69,m)}<circle cx="2" cy="-66" r="8" fill="none" stroke="#2f2a3a" stroke-width="2"/><circle cx="19" cy="-69" r="8" fill="none" stroke="#2f2a3a" stroke-width="2"/>${blush(-7,-54)}${mouth(20,-51,m)}${hold}${arm(12,-32,a,20,'#6d6580','#e8a9a0')}`);
const bee=(x,y,s=1)=>wrap(x,y,s,1,`${E(-4,-11,6,9,'#eaf6fb',.7)}${E(6,-11,6,9,'#eaf6fb',.7)}${E(0,0,14,9,'#f7c65b',.8)}<path d="M-4 -8V8M3 -8.500V8.500" stroke="#33292e" stroke-width="3.6"/><circle cx="9" cy="-2" r="1.8" fill="#33292e"/><path d="M-20 6q-10 8 -18 0t-16 2" stroke="#33292e" stroke-width="1.6" stroke-dasharray="3 4" fill="none"/>`);
const bucket=(x,y,s=1)=>wrap(x,y,s,1,`<path d="M-15 -24Q0 -44 15 -24" stroke="#5b4a52" stroke-width="2.4" fill="none"/>${P('M-16 -24H16L12 0H-12Z','#8fb7c4',.8)}${E(0,-24,16,5,'#ec7f9f',.8)}`);
const brush=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${P('M-3 0H3V-26H-3Z','#c0764f',.7)}${P('M-6 -26H6V-33H-6Z','#8fb7c4',.7)}${P('M-6 -33H6Q7 -44 0 -48Q-7 -44 -6 -33Z','#ec7f9f',.7)}</g>`;
const pie=(x,y,s=1)=>wrap(x,y,s,1,`${P('M-44 -12Q-30 -34 0 -34Q30 -34 44 -12Z','#e9b25c')}<path d="M-20 -27L-26 -14M0 -31V-14M20 -27L26 -14" stroke="#b9772f" stroke-width="3" stroke-linecap="round"/>${P('M-50 -13H50L38 2H-38Z','#d9584c',.9)}<path d="M-18 -44q-6 -7 0 -14t0 -13M2 -46q-6 -7 0 -14t0 -13M22 -44q-6 -7 0 -14t0 -13" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".85"/>`);
/* 屋裡：窗外下雪 */
const room=(...g)=>svg('<rect width="400" height="260" fill="#f3d9b1"/>',P('M150 22H250V96H150Z','#9fc0d3'),flakes([168,40],[192,62],[214,36],[232,70],[176,82],[208,84]),'<path d="M200 22V96M150 59H250" stroke="#a2674a" stroke-width="5"/><path d="M150 22H250V96H150Z" fill="none" stroke="#a2674a" stroke-width="7"/>',P('M-10 190H410V270H-10Z','#c98f68'),...g);
const table=()=>P('M70 204H330L346 222H54Z','#e8bd84')+P('M84 222H100V262H84ZM300 222H316V262H300Z','#b97f55',.8);
const word=(x,y,t,r=0,z=26)=>`<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${z}" fill="#ffe08a" stroke="#4a3a3f" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const door=(x,y)=>P(`M${x-24} ${y}V${y-64}Q${x} ${y-88} ${x+24} ${y-64}V${y}Z`,'#a2674a')+P(`M${x-18} ${y}V${y-60}Q${x} ${y-80} ${x+18} ${y-60}V${y}Z`,'#f29bb5',.8)+`<circle cx="${x+11}" cy="${y-32}" r="3" fill="#f7c65b"/>`;
const wind=(x,y)=>`<path d="M${x} ${y}h70q16 0 14 -12t-16 -6M${x-14} ${y+16}h104q14 1 12 13t-14 6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>`;
/* 近看：一枝粉紅花 */
const branch=(x,y,s=1,d=1)=>wrap(x,y,s,d,P('M-10 -8Q80 14 190 2L192 8Q90 28 -10 8Z','#8a5f4d')+P('M90 10Q112 34 146 40L143 45Q104 42 80 14Z','#8a5f4d',.8)+[[24,-6],[62,16],[98,2],[148,42],[140,2],[186,6]].map((p,i)=>flower(p[0],p[1],1.5,i%2?'#ec8fab':'#fbd3dd')).join(''));
const bubble=(x,y,t,r=0)=>{const w=t.length*9.6+28;const T=r?`H${x+w-32}l0 13l-12 -13`:`H${x+44}l-12 13l0 -13`;return P(`M${x+12} ${y}H${x+w-12}q12 0 12 12v10q0 12 -12 12${T}H${x+12}q-12 0 -12 -12v-10q0 -12 12 -12Z`,'#fffdf6',.8)+`<text x="${x+w/2}" y="${y+23}" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="16" fill="#33292e">${t}</text>`};
return {scene,room,table,dot,frog,duck,mole,tree,leaf,pear,cart,bubble,flower,apple,basket,bag,bee,bucket,brush,pie,word,door,wind,branch,cloud,flakes};

    })(),
    pics: {
      painted: '🎨', paint: '🎨', painting: '🎨', brush: '🖌️', tree: '🌳', red: '🔴', yellow: '🟡', white: '⚪', pink: '🌷', green: '🟢',
      apple: '🍎', apples: '🍎', pears: '🍐', berries: '🍓', leaf: '🍂', fall: '🍁', snow: '❄️', flower: '🌸', flowers: '🌸', spring: '🌱', summer: '☀️',
      look: '👀', looked: '👀', ask: '🙋', stop: '✋', hedgehog: '🦔', frog: '🐸', duck: '🦆', bee: '🐝', buzz: '🐝', pie: '🥧', cold: '🥶', brrr: '🥶',
      wind: '💨', swish: '💨', nose: '👃', hands: '👐', door: '🚪', cart: '🛒', friends: '🤝', sorry: '🙇', love: '❤️', wet: '💧', melted: '💧', branch: '🌿', bag: '👜', morning: '🌅', yum: '😋'
    },
    cover: A => A.scene('summer', A.cloud(330, 46), A.tree(250, 236, 1.05, 'mix'), A.bucket(168, 250, 1.1), A.dot(92, 248, 1.45, 1, 'wow', 40)),
    cast: {
      d: { en: 'Dot', zh: '刺蝟 Dot', color: 'light-dark(#1d6f6b,#7fd3ce)' },
      f: { en: 'Finn', zh: '青蛙 Finn', color: 'light-dark(#3a7526,#a3d98c)' },
      k: { en: 'Kiki', zh: '鴨子 Kiki', color: 'light-dark(#a8501a,#f3b27a)' },
      m: { en: 'Momo', zh: '鼴鼠 Momo', color: 'light-dark(#5b4a86,#c4b5ea)' },
      a: { en: 'Friends', zh: '朋友們', color: 'light-dark(#a33a5c,#f2a3ba)' }
    },
    pages: [
      { art: A => A.scene('summer', A.cloud(330, 40), A.tree(262, 236, 1.05, 'summer'), A.dot(100, 246, 1.35, 1, 'joy', 24), A.bubble(14, 88, 'My green tree!')),
        e: [['n', 'Once upon a time, Dot the hedgehog had an apple tree. It was big and green.'], ['d', 'I love my green tree!']],
        c: [['n', 'Once upon a time, a little hedgehog named Dot had an apple tree. All summer long, it was big and green.'], ['d', 'I love my green tree!'], ['n', 'she said.']],
        z: "很久很久以前，有隻小刺蝟叫 Dot，她有一棵蘋果樹。整個夏天，樹都又高大又翠綠。「我最愛我的綠樹了！」她說。", ze: "很久很久以前，小刺蝟 Dot 有一棵蘋果樹，又高大又翠綠。「我最愛我的綠樹了！」" },
      { art: A => A.scene('summer', A.tree(292, 236, .95, 'apple'), A.dot(104, 246, 1.35, 1, 'wow', 40), A.bubble(10, 66, 'Who painted it?')),
        e: [['n', 'One morning, Dot saw red. Dot, dot, dot!'], ['d', 'Oh no! Who painted my tree?']],
        c: [['n', 'One morning, Dot looked up and saw red spots all over her tree. Dot, dot, dot!'], ['d', 'Oh no! Who painted my tree?']],
        z: "有一天早上，Dot 抬頭一看，樹上到處都是紅色的點點。一點、一點、又一點！「糟糕！誰把我的樹塗顏色了？」", ze: "有一天早上，Dot 看到紅紅的東西。一點、一點、又一點！「糟糕！誰把我的樹塗顏色了？」" },
      { art: A => A.scene('summer', A.tree(208, 214, .86, 'apple'), A.dot(84, 246, 1.3, 1, 'wow', 10), A.basket(244, 248), A.frog(320, 246, 1.25, -1, 'wow', 60, '', '#d9483c'), A.bubble(14, 88, 'You did it!')),
        e: [['n', 'Finn the frog had red hands.'], ['d', 'You painted my tree!'], ['f', 'Not me! I picked red berries.']],
        c: [['n', 'Finn the frog hopped by, and his hands were red.'], ['d', 'You painted my tree!'], ['n', 'cried Dot.'], ['f', 'Not me! I picked red berries for lunch.']],
        z: "青蛙 Finn 跳了過來，他的手紅紅的。「是你塗了我的樹！」Dot 大喊。「不是我！我剛剛採了紅莓果當午餐。」", ze: "青蛙 Finn 的手紅紅的。「是你塗了我的樹！」「不是我！我採了紅莓果。」" },
      { art: A => A.scene('summer', A.dot(130, 252, 1.9, 1, 'joy', 32, A.apple(45, -31, 1.05, '#d9483c', 1)), A.word(286, 146, 'Crunch!', -6, 32), A.frog(336, 248, .95, -1, 'joy', 40, '', '#d9483c'), A.basket(270, 250), A.bubble(212, 24, 'Stop! Look! Ask!', 1)),
        e: [['f', 'Stop! Look! Ask!'], ['n', 'So Dot took a bite. Crunch!'], ['d', 'It is not paint. It is a red apple!']],
        c: [['f', 'Stop! Look! Ask!'], ['n', 'said Finn. So Dot looked closely and took a big bite. Crunch!'], ['d', 'This is not paint. My apples are ripe!']],
        z: "「停一停！看一看！問一問！」Finn 說。Dot 靠近仔細看，咬了一大口。喀滋！「這不是顏料。我的蘋果成熟了！」", ze: "「停一停！看一看！問一問！」Dot 咬了一口。喀滋！「這不是顏料，是紅蘋果！」" },
      { art: A => A.scene('fall', A.tree(226, 226, .92, 'fall'), A.leaf(108, 60, 30, '#f0b93a'), A.leaf(352, 110, -40, '#f7d25e'), A.leaf(150, 246, 10, '#f0b93a'), A.dot(84, 244, 1.25, 1, 'wow', 30), A.duck(354, 240, 1.12, -1, 'wow', 0), A.cart(276, 246), A.bubble(8, 92, 'You did it!')),
        e: [['n', 'Then the tree turned yellow.'], ['d', 'Who painted my tree?'], ['n', 'Kiki the duck had yellow pears.'], ['d', 'You did it!']],
        c: [['n', 'Soon the days grew cool, and the whole tree turned yellow.'], ['d', 'Who painted my tree?'], ['n', 'Kiki the duck came by with a cart of yellow pears.'], ['d', 'It was you!']],
        z: "不久，天氣變涼了，整棵樹都變成黃色。「誰把我的樹塗顏色了？」鴨子 Kiki 推著一車黃黃的梨子走過來。「就是你！」", ze: "後來，樹變成黃色了。「誰把我的樹塗顏色了？」鴨子 Kiki 有黃黃的梨子。「是你！」" },
      { art: A => A.scene('fall', A.wind(150, 110), A.leaf(262, 82, 30, '#f0b93a'), A.leaf(134, 84, -30, '#e39a2e'), A.leaf(290, 150, 60, '#f7d25e'), A.leaf(236, 246, 10, '#f0b93a'), A.dot(110, 252, 1.8, 1, 'wow', 18, A.leaf(44, -61, -14, '#f0b93a')), A.duck(338, 246, 1.05, -1, 'happy', 5), A.word(120, 62, 'Swish!', -6, 32), A.bubble(212, 24, 'Stop! Look! Ask!', 1)),
        e: [['k', 'Not me! Stop! Look! Ask!'], ['n', 'Swish! A yellow leaf fell on her nose.'], ['d', 'It is not paint. It is fall!']],
        c: [['k', 'Not me! Stop! Look! Ask!'], ['n', 'said Kiki. Swish went the wind, and a yellow leaf fell on Dot\'s nose.'], ['d', 'This is not paint. Fall is here!']],
        z: "「不是我！停一停！看一看！問一問！」Kiki 說。風咻地吹過來，一片黃葉子落在 Dot 的鼻子上。「這不是顏料。秋天來了！」", ze: "「不是我！停一停！看一看！問一問！」咻！一片黃葉子落在她的鼻子上。「這不是顏料，是秋天！」" },
      { art: A => A.scene('winter', A.tree(212, 222, .9, 'winter'), A.flakes([100, 40, 5], [130, 80], [352, 60, 5], [330, 116], [72, 70], [386, 150]), A.dot(84, 246, 1.28, 1, 'wow', 12), A.mole(326, 246, 1.2, -1, 'wow', 20, A.bag(30, -8, 1, -1)), A.bubble(8, 90, 'You did it!')),
        e: [['n', 'One cold morning, the tree was white!'], ['d', 'Who painted my tree?'], ['n', 'Momo the mole had white flour.'], ['d', 'You did it!']],
        c: [['n', 'One cold morning, Dot opened her door. The whole tree was white!'], ['d', 'Who painted my tree?'], ['n', 'Momo the mole was carrying a bag of white flour.'], ['d', 'It must be you!']],
        z: "一個好冷的早上，Dot 打開門，整棵樹都變白了！「誰把我的樹塗顏色了？」鼴鼠 Momo 正抱著一袋白麵粉。「一定是你！」", ze: "一個好冷的早上，樹變成白色了！「誰把我的樹塗顏色了？」鼴鼠 Momo 有白麵粉。「是你！」" },
      { art: A => A.scene('winter', A.tree(238, 244, 1.2, 'winter'), A.flakes([30, 90, 5], [70, 70], [386, 60, 5], [360, 110], [20, 150]), A.dot(148, 250, 1.6, 1, 'wow', 18), A.mole(346, 248, 1, -1, 'happy', 20, A.bag(30, -8, 1, -1)), A.word(82, 84, 'Brrr!', -6, 32), A.bubble(206, 104, 'Stop! Look! Ask!', 1)),
        e: [['m', 'Not me! Stop! Look! Ask!'], ['n', 'Dot touched the tree. Brrr!'], ['d', 'It is cold. It is wet. It is snow!']],
        c: [['m', 'Not me! I am making a pie. Stop! Look! Ask!'], ['n', 'said Momo. Dot touched a white branch. Brrr!'], ['d', 'It is cold and wet. This is not paint. It is snow!']],
        z: "「不是我！我正要做派呢。停一停！看一看！問一問！」Momo 說。Dot 摸了摸白白的樹枝。好冰喔！「冰冰的、濕濕的。這不是顏料，是雪！」", ze: "「不是我！停一停！看一看！問一問！」Dot 摸了摸樹。好冰喔！「冰冰的、濕濕的，是雪！」" },
      { art: A => A.room(A.dot(78, 214, 1.2, 1, 'happy', 18), A.duck(186, 206, 1.1, -1, 'joy', 5), A.frog(268, 212, 1.05, -1, 'joy', 20), A.mole(352, 212, 1.1, -1, 'joy', 0), A.table(), A.pie(214, 213, .95), A.bubble(10, 52, 'I am sorry.')),
        e: [['d', 'I am sorry. I did not ask first.'], ['a', 'That is okay!'], ['n', 'They ate warm apple pie. Yum!']],
        c: [['d', 'I am sorry. I blamed you, and I did not ask first,'], ['n', 'said Dot.'], ['a', 'That is okay!'], ['n', 'said her friends. Then they all shared a warm apple pie. Yum!']],
        z: "「對不起，我怪你們，卻沒有先問清楚。」Dot 說。「沒關係！」朋友們說。然後，大家一起分享熱熱的蘋果派。好好吃！", ze: "「對不起，我沒有先問清楚。」「沒關係！」大家一起吃熱熱的蘋果派。好好吃！" },
      { art: A => A.scene('spring', A.tree(226, 222, .92, 'spring'), A.door(374, 216), A.bucket(250, 250, 1.1), A.dot(312, 250, 1.1, -1, 'wow', 14, A.brush(37, -26, 38, .95)), A.duck(36, 236, .95, 1, 'wow', 5), A.mole(98, 246, .95, 1, 'wow', 5), A.frog(166, 250, .95, 1, 'wow', 20), A.bubble(8, 96, 'Did you do it?')),
        e: [['n', 'Then came spring. The tree was pink!'], ['a', 'Dot! Did you paint the tree?'], ['n', 'Dot had pink paint!']],
        c: [['n', 'The snow melted, and spring came. Now the tree was pink! Dot was painting her door, and her brush was pink too.'], ['a', 'Dot! Did you paint the tree?'], ['n', 'cried her friends.']],
        z: "雪融化了，春天來了，樹變成粉紅色了！Dot 正在漆她的門，她的刷子也是粉紅色的。「Dot！是你塗了樹嗎？」朋友們大喊。", ze: "春天來了，樹變成粉紅色了！「Dot！是你塗了樹嗎？」Dot 有粉紅色的顏料！" },
      { art: A => A.scene('spring', A.branch(410, 66, 1.05, -1), A.bee(296, 34, 1.3), A.duck(36, 246, .95, 1, 'joy', 5), A.dot(148, 250, 1.3, 1, 'joy', 20), A.frog(254, 250, 1.1, 1, 'wow', 30), A.mole(340, 250, 1.1, -1, 'joy', 5), A.word(112, 96, 'Buzz, buzz!', -6, 30)),
        e: [['d', 'Not me! Stop! Look! Ask!'], ['n', 'They looked up. Buzz, buzz!'], ['a', 'It is not paint. They are flowers!']],
        c: [['d', 'Not me! Stop! Look! Ask!'], ['n', 'laughed Dot. So they all looked up. Buzz, buzz! A bee was sitting on a pink flower.'], ['a', 'It is not paint. The tree is full of flowers!']],
        z: "「不是我！停一停！看一看！問一問！」Dot 笑著說。大家一起抬頭看。嗡嗡嗡！一隻蜜蜂停在粉紅色的花上。「這不是顏料，樹上開滿了花！」", ze: "「不是我！停一停！看一看！問一問！」大家抬頭看。嗡嗡嗡！「不是顏料，是花！」" },
      { art: A => A.scene('spring', A.branch(408, 18, .72, -1), A.apple(301, 60, .8, '#8cc474'), A.tree(44, 162, .37, 'summer'), A.tree(122, 158, .37, 'apple'), A.tree(200, 162, .37, 'fall'), A.tree(278, 158, .37, 'winter'), A.tree(356, 162, .37, 'spring'), A.duck(54, 246, .82, 1, 'joy', 5), A.dot(156, 250, .95, 1, 'joy', 20), A.frog(248, 248, .85, -1, 'joy', 30), A.mole(330, 248, .85, -1, 'joy', 5)),
        e: [['n', 'Green, red, yellow, white, and pink! No one painted the tree. The tree did it! The end.']],
        c: [['n', 'Green, red, yellow, white, and pink! No one painted the tree. It changed with every season, all by itself. And under a pink flower, a tiny green apple began to grow. The end.']],
        z: "綠色、紅色、黃色、白色、粉紅色！沒有人塗這棵樹，它自己隨著每個季節變顏色。而且，在一朵粉紅色的花下面，一顆小小的綠蘋果開始長大了。故事說完了。", ze: "綠色、紅色、黃色、白色、粉紅色！沒有人塗這棵樹，是樹自己變的！故事說完了。" }
    ],
    dict: {
      'a': { ipa: '/ə/', en: 'one', zh: '一個' },
      'all': { ipa: '/ɔːl/', en: 'every part; everyone', zh: '全部' },
      'am': { ipa: '/æm/', en: 'a "be" word for I', zh: '是' },
      'an': { ipa: '/æn/', en: 'one (before a, e, i, o, u sounds)', zh: '一個' },
      'and': { ipa: '/ænd/', en: 'plus', zh: '和' },
      'apple': { ipa: '/ˈæpl/', en: 'a round fruit; it can be red or green', zh: '蘋果', k: 1 },
      'apples': { ipa: '/ˈæplz/', en: 'more than one apple', zh: '蘋果（複數）' },
      'are': { ipa: '/ɑːr/', en: 'a "be" word for you, we, they', zh: '是' },
      'ask': { ipa: '/æsk/', en: 'say a question to find out', zh: '問', k: 1 },
      'ate': { ipa: '/eɪt/', en: 'past of eat', zh: '吃了' },
      'bag': { ipa: '/bæɡ/', en: 'you put things in it', zh: '袋子' },
      'be': { ipa: '/biː/', en: 'am, is, or are', zh: '是' },
      'bee': { ipa: '/biː/', en: 'a small flying bug that makes honey', zh: '蜜蜂' },
      'began': { ipa: '/bɪˈɡæn/', en: 'past of begin; started', zh: '開始了' },
      'berries': { ipa: '/ˈberiz/', en: 'small, round, juicy fruits', zh: '莓果' },
      'big': { ipa: '/bɪɡ/', en: 'not small', zh: '大的' },
      'bite': { ipa: '/baɪt/', en: 'a piece you cut with your teeth', zh: '一口' },
      'blamed': { ipa: '/bleɪmd/', en: 'said that someone did a bad thing', zh: '責怪了' },
      'branch': { ipa: '/bræntʃ/', en: 'an arm of a tree', zh: '樹枝' },
      'brrr': { ipa: '/brː/', en: 'a sound you make when you are cold', zh: '好冷喔（發抖聲）' },
      'brush': { ipa: '/brʌʃ/', en: 'you paint with it', zh: '刷子' },
      'buzz': { ipa: '/bʌz/', en: 'the sound a bee makes', zh: '嗡嗡（蜜蜂聲）' },
      'by': { ipa: '/baɪ/', en: 'near; past', zh: '經過；在旁邊' },
      'came': { ipa: '/keɪm/', en: 'past of come', zh: '來了' },
      'carrying': { ipa: '/ˈkæriɪŋ/', en: 'holding and taking somewhere', zh: '抱著；提著' },
      'cart': { ipa: '/kɑːrt/', en: 'a box with wheels that you push', zh: '推車' },
      'changed': { ipa: '/tʃeɪndʒd/', en: 'became different', zh: '改變了' },
      'closely': { ipa: '/ˈkloʊsli/', en: 'with care, from very near', zh: '仔細地' },
      'cold': { ipa: '/koʊld/', en: 'not hot', zh: '冷的' },
      'cool': { ipa: '/kuːl/', en: 'a little cold', zh: '涼涼的' },
      'cried': { ipa: '/kraɪd/', en: 'said in a loud voice', zh: '大叫' },
      'crunch': { ipa: '/krʌntʃ/', en: 'the sound of biting something hard', zh: '喀滋（咬東西的聲音）' },
      'days': { ipa: '/deɪz/', en: 'more than one day', zh: '日子' },
      'did': { ipa: '/dɪd/', en: 'past of do', zh: '做了' },
      'door': { ipa: '/dɔːr/', en: 'you open it to go in or out', zh: '門' },
      'dot': { ipa: '/dɑːt/', en: 'a small round spot; the hedgehog\'s name', zh: '小圓點；刺蝟的名字' },
      'dot\'s': { ipa: '/dɑːts/', en: 'belonging to Dot', zh: 'Dot 的' },
      'duck': { ipa: '/dʌk/', en: 'a bird that swims', zh: '鴨子' },
      'end': { ipa: '/end/', en: 'the last part', zh: '結束' },
      'every': { ipa: '/ˈevri/', en: 'each one', zh: '每一個' },
      'fall': { ipa: '/fɔːl/', en: 'the cool season after summer', zh: '秋天' },
      'fell': { ipa: '/fel/', en: 'past of fall; went down', zh: '落下了' },
      'finn': { ipa: '/fɪn/', en: 'the frog\'s name', zh: 'Finn（青蛙的名字）' },
      'first': { ipa: '/fɜːrst/', en: 'before anything else', zh: '先；第一' },
      'flour': { ipa: '/ˈflaʊər/', en: 'white powder to make bread and pie', zh: '麵粉' },
      'flower': { ipa: '/ˈflaʊər/', en: 'the pretty part of a plant', zh: '花', k: 1 },
      'flowers': { ipa: '/ˈflaʊərz/', en: 'more than one flower', zh: '花（複數）' },
      'for': { ipa: '/fɔːr/', en: 'to be used as', zh: '為了；當作' },
      'friends': { ipa: '/frendz/', en: 'people you like and play with', zh: '朋友們' },
      'frog': { ipa: '/frɔːɡ/', en: 'a green animal that hops', zh: '青蛙' },
      'full': { ipa: '/fʊl/', en: 'with no more room', zh: '滿滿的' },
      'green': { ipa: '/ɡriːn/', en: 'the color of grass', zh: '綠色的' },
      'grew': { ipa: '/ɡruː/', en: 'past of grow; became', zh: '變得' },
      'grow': { ipa: '/ɡroʊ/', en: 'get bigger', zh: '長大' },
      'had': { ipa: '/hæd/', en: 'past of have', zh: '有' },
      'hands': { ipa: '/hændz/', en: 'the parts at the ends of your arms', zh: '手' },
      'hedgehog': { ipa: '/ˈhedʒhɔːɡ/', en: 'a small animal with sharp spines', zh: '刺蝟' },
      'her': { ipa: '/hɜːr/', en: 'belonging to a girl', zh: '她的' },
      'here': { ipa: '/hɪr/', en: 'in this place', zh: '這裡' },
      'his': { ipa: '/hɪz/', en: 'belonging to a boy', zh: '他的' },
      'hopped': { ipa: '/hɑːpt/', en: 'jumped on one or two feet', zh: '跳著走' },
      'i': { ipa: '/aɪ/', en: 'the person who is talking', zh: '我' },
      'is': { ipa: '/ɪz/', en: 'a "be" word for he, she, it', zh: '是' },
      'it': { ipa: '/ɪt/', en: 'the thing we talk about', zh: '它' },
      'itself': { ipa: '/ɪtˈself/', en: 'it, and no one else', zh: '它自己' },
      'kiki': { ipa: '/ˈkiːki/', en: 'the duck\'s name', zh: 'Kiki（鴨子的名字）' },
      'laughed': { ipa: '/læft/', en: 'made a happy sound', zh: '笑了' },
      'leaf': { ipa: '/liːf/', en: 'a flat, green part of a tree', zh: '葉子', k: 1 },
      'little': { ipa: '/ˈlɪtl/', en: 'small', zh: '小小的' },
      'long': { ipa: '/lɔːŋ/', en: 'for a lot of time', zh: '長的；久的' },
      'look': { ipa: '/lʊk/', en: 'use your eyes', zh: '看', k: 1 },
      'looked': { ipa: '/lʊkt/', en: 'past of look', zh: '看了' },
      'love': { ipa: '/lʌv/', en: 'like very, very much', zh: '愛' },
      'lunch': { ipa: '/lʌntʃ/', en: 'the meal in the middle of the day', zh: '午餐' },
      'making': { ipa: '/ˈmeɪkɪŋ/', en: 'putting things together to get something', zh: '正在做' },
      'me': { ipa: '/miː/', en: 'the person who is talking', zh: '我' },
      'melted': { ipa: '/ˈmeltɪd/', en: 'changed from snow or ice to water', zh: '融化了' },
      'mole': { ipa: '/moʊl/', en: 'a small animal that digs under the ground', zh: '鼴鼠' },
      'momo': { ipa: '/ˈmoʊmoʊ/', en: 'the mole\'s name', zh: 'Momo（鼴鼠的名字）' },
      'morning': { ipa: '/ˈmɔːrnɪŋ/', en: 'the first part of the day', zh: '早上' },
      'must': { ipa: '/mʌst/', en: 'I am sure it is so', zh: '一定' },
      'my': { ipa: '/maɪ/', en: 'belonging to me', zh: '我的' },
      'named': { ipa: '/neɪmd/', en: 'with the name', zh: '名叫' },
      'no': { ipa: '/noʊ/', en: 'not any; not yes', zh: '沒有；不' },
      'nose': { ipa: '/noʊz/', en: 'you smell with it', zh: '鼻子' },
      'not': { ipa: '/nɑːt/', en: 'it is not so', zh: '不是' },
      'now': { ipa: '/naʊ/', en: 'at this time', zh: '現在' },
      'of': { ipa: '/ʌv/', en: 'with; belonging to', zh: '……的' },
      'oh': { ipa: '/oʊ/', en: 'a word you say when you are surprised', zh: '喔' },
      'okay': { ipa: '/ˌoʊˈkeɪ/', en: 'all right', zh: '沒關係；好的' },
      'on': { ipa: '/ɑːn/', en: 'touching the top of', zh: '在……上面' },
      'once': { ipa: '/wʌns/', en: 'one time, long ago', zh: '從前；一次' },
      'one': { ipa: '/wʌn/', en: 'the number 1', zh: '一' },
      'opened': { ipa: '/ˈoʊpənd/', en: 'past of open', zh: '打開了' },
      'over': { ipa: '/ˈoʊvər/', en: 'on every part of', zh: '遍布；在……上方' },
      'paint': { ipa: '/peɪnt/', en: 'wet color you put on things', zh: '顏料；塗顏色' },
      'painted': { ipa: '/ˈpeɪntɪd/', en: 'put color on something', zh: '塗了顏色', k: 1 },
      'painting': { ipa: '/ˈpeɪntɪŋ/', en: 'putting color on something', zh: '正在塗顏色' },
      'pears': { ipa: '/perz/', en: 'sweet fruits, small on top and big below', zh: '梨子（複數）' },
      'picked': { ipa: '/pɪkt/', en: 'took fruit from a plant', zh: '採了' },
      'pie': { ipa: '/paɪ/', en: 'a baked food with fruit inside', zh: '派' },
      'pink': { ipa: '/pɪŋk/', en: 'a light red color', zh: '粉紅色的', k: 1 },
      'red': { ipa: '/red/', en: 'the color of a strawberry', zh: '紅色的', k: 1 },
      'ripe': { ipa: '/raɪp/', en: 'ready to eat', zh: '成熟的' },
      'said': { ipa: '/sed/', en: 'past of say', zh: '說了' },
      'saw': { ipa: '/sɔː/', en: 'past of see', zh: '看見了' },
      'season': { ipa: '/ˈsiːzn/', en: 'spring, summer, fall, or winter', zh: '季節' },
      'shared': { ipa: '/ʃerd/', en: 'had some together with others', zh: '分享了' },
      'she': { ipa: '/ʃiː/', en: 'a girl', zh: '她' },
      'sitting': { ipa: '/ˈsɪtɪŋ/', en: 'resting on something', zh: '坐著；停在' },
      'snow': { ipa: '/snoʊ/', en: 'soft, white, cold bits from the sky', zh: '雪', k: 1 },
      'so': { ipa: '/soʊ/', en: 'for this reason', zh: '所以' },
      'soon': { ipa: '/suːn/', en: 'after a short time', zh: '不久' },
      'sorry': { ipa: '/ˈsɑːri/', en: 'what you say when you did something wrong', zh: '對不起' },
      'spots': { ipa: '/spɑːts/', en: 'small round marks', zh: '斑點' },
      'spring': { ipa: '/sprɪŋ/', en: 'the season after winter; flowers open', zh: '春天' },
      'stop': { ipa: '/stɑːp/', en: 'do not go on', zh: '停下來' },
      'summer': { ipa: '/ˈsʌmər/', en: 'the hot season', zh: '夏天' },
      'swish': { ipa: '/swɪʃ/', en: 'the sound of the wind', zh: '咻（風聲）' },
      'that': { ipa: '/ðæt/', en: 'the thing over there', zh: '那個' },
      'the': { ipa: '/ðə/', en: 'this one we know', zh: '這個；那個' },
      'then': { ipa: '/ðen/', en: 'after that', zh: '然後' },
      'they': { ipa: '/ðeɪ/', en: 'those people or things', zh: '他們；它們' },
      'this': { ipa: '/ðɪs/', en: 'the thing here', zh: '這個' },
      'time': { ipa: '/taɪm/', en: 'when something happens', zh: '時間；時候' },
      'tiny': { ipa: '/ˈtaɪni/', en: 'very, very small', zh: '很小很小的' },
      'to': { ipa: '/tuː/', en: 'in the direction of', zh: '到；向' },
      'too': { ipa: '/tuː/', en: 'also', zh: '也' },
      'took': { ipa: '/tʊk/', en: 'past of take', zh: '拿了' },
      'touched': { ipa: '/tʌtʃt/', en: 'put a hand on something', zh: '摸了' },
      'tree': { ipa: '/triː/', en: 'a tall plant with branches', zh: '樹', k: 1 },
      'turned': { ipa: '/tɜːrnd/', en: 'became', zh: '變成了' },
      'under': { ipa: '/ˈʌndər/', en: 'below', zh: '在……下面' },
      'up': { ipa: '/ʌp/', en: 'to a higher place', zh: '向上' },
      'upon': { ipa: '/əˈpɑːn/', en: 'on (in "once upon a time")', zh: '在……之上（從前從前）' },
      'warm': { ipa: '/wɔːrm/', en: 'a little hot', zh: '溫暖的' },
      'was': { ipa: '/wʌz/', en: 'past of is', zh: '是（過去式）' },
      'went': { ipa: '/went/', en: 'past of go', zh: '去了' },
      'were': { ipa: '/wɜːr/', en: 'past of are', zh: '是（過去式）' },
      'wet': { ipa: '/wet/', en: 'with water on it', zh: '濕的' },
      'white': { ipa: '/waɪt/', en: 'the color of milk', zh: '白色的', k: 1 },
      'who': { ipa: '/huː/', en: 'which person', zh: '誰' },
      'whole': { ipa: '/hoʊl/', en: 'all of it', zh: '整個' },
      'wind': { ipa: '/wɪnd/', en: 'moving air', zh: '風' },
      'with': { ipa: '/wɪð/', en: 'having', zh: '帶著；和' },
      'yellow': { ipa: '/ˈjeloʊ/', en: 'the color of a banana', zh: '黃色的', k: 1 },
      'you': { ipa: '/juː/', en: 'the person I talk to', zh: '你' },
      'yum': { ipa: '/jʌm/', en: 'a word for good food', zh: '好好吃' }
    },
    quiz: [
      ['What were the red spots on the tree?', '樹上紅紅的點是什麼？', [['paint', '顏料'], ['apples', '蘋果'], ['berries', '莓果']], 1],
      ['What did Kiki the duck have?', '鴨子 Kiki 帶著什麼？', [['yellow pears', '黃色的梨子'], ['a pink brush', '粉紅色的刷子'], ['white flour', '白麵粉']], 0],
      ['Why was the tree white?', '樹為什麼變白了？', [['Momo painted it.', 'Momo 塗的'], ['It had white flour on it.', '上面有白麵粉'], ['It had snow on it.', '上面有雪']], 2],
      ['Why did Dot say sorry?', 'Dot 為什麼說對不起？', [['She did not ask first.', '她沒有先問清楚'], ['She ate all the pie.', '她把派吃光了'], ['She painted the tree.', '她塗了那棵樹']], 0],
      ['Who painted the tree?', '是誰塗了這棵樹？', [['Dot', 'Dot'], ['Finn', 'Finn'], ['no one', '沒有人']], 2]
    ],
    plan: [
      ['Day 1', '大人唸、孩子聽。打開中文輔助，邊唸邊指圖，找出每一頁樹的顏色：green、red、yellow、white、pink。'],
      ['Day 2', '按「Read the whole book」，孩子跟著唸重複句：Who painted my tree? / Stop! Look! Ask! 唸到 Stop 就停住不動，Look 用手圈眼睛，Ask 舉手。'],
      ['Day 3', '孩子自己唸 Easy 版，不會的字點一下看字卡。玩「顏色尋寶」：在家裡或公園找五種顏色的東西，用英文說 It is red! It is yellow!'],
      ['Day 4', '角色扮演：孩子當 Dot，大人輪流當 Finn、Kiki、Momo（看彩色字）。玩「誰做的」：大人藏一個東西，孩子先說 Stop! Look! Ask!，問三個問題再猜。複習單字卡。'],
      ['Day 5', '做小測驗，再聊一聊：Dot 為什麼一直猜錯？你有沒有被誤會過？最後切到 Challenge 版，由大人唸、孩子找出認得的字，再畫一棵自己的四季樹。']
    ]
  });
})();
