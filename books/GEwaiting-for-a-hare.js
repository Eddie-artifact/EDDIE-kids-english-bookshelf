/* 書本資料：Waiting for a Hare（守株待兔，韓非子寓言，公有領域；文字與插圖為原創改寫，採溫和結局） */
window.BOOKS = window.BOOKS || [];
(function () {
  const K = '#1d1d1d', SK = '#ffe0bd', OVR = '#4a7c9b', SH = '#fff6e8', HAT = '#e9c46a', HATD = '#c99700';
  window.BOOKS.push({
    id: 'waiting-for-a-hare',
    title: 'Waiting for a Hare',
    titleZh: '守株待兔',
    art: {
      /* 農夫阿班：m=0 開心、1 坐著發呆等、2 驚訝／難過 */
      farmer: (x, y, s = 1, f = 1, m = 0) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
        ${m === 1
          ? `<rect x="-20" y="14" width="26" height="10" rx="5" fill="${OVR}"/><rect x="0" y="18" width="24" height="10" rx="5" fill="${OVR}"/>
             <ellipse cx="26" cy="23" rx="6" ry="4" fill="#6f4518"/>`
          : `<rect x="-10" y="12" width="8" height="20" rx="4" fill="${OVR}"/><rect x="3" y="12" width="8" height="20" rx="4" fill="${OVR}"/>
             <ellipse cx="-6" cy="33" rx="6" ry="3.5" fill="#6f4518"/><ellipse cx="7" cy="33" rx="6" ry="3.5" fill="#6f4518"/>`}
        <rect x="-15" y="-12" width="30" height="28" rx="8" fill="${SH}"/>
        <rect x="-14" y="-2" width="28" height="18" rx="5" fill="${OVR}"/>
        <rect x="-10" y="-12" width="5" height="14" fill="${OVR}"/><rect x="5" y="-12" width="5" height="14" fill="${OVR}"/>
        <circle cx="-7.5" cy="1" r="2" fill="#ffd166"/><circle cx="7.5" cy="1" r="2" fill="#ffd166"/>
        <circle cx="0" cy="-26" r="14" fill="${SK}"/>
        <circle cx="-6" cy="-23" r="2.5" fill="#f497b6" opacity=".65"/><circle cx="8" cy="-23" r="2.5" fill="#f497b6" opacity=".65"/>
        <ellipse cx="0" cy="-36" rx="24" ry="6" fill="${HAT}" stroke="${HATD}" stroke-width="1.5"/>
        <path d="M-14 -36 Q0 -54 14 -36 Z" fill="${HAT}" stroke="${HATD}" stroke-width="1.5"/>
        <path d="M-13 -37 H13" stroke="#d9531e" stroke-width="3"/>
        ${m === 2
          ? `<circle cx="-4" cy="-27" r="3" fill="#fff"/><circle cx="6" cy="-27" r="3" fill="#fff"/><circle cx="-4" cy="-27" r="1.5" fill="${K}"/><circle cx="6" cy="-27" r="1.5" fill="${K}"/><path d="M-3 -17 q4 -4 8 0" stroke="#8c3b56" stroke-width="2" fill="none" stroke-linecap="round"/>`
          : m === 1
          ? `<path d="M-7 -27 h6 M3 -27 h6" stroke="${K}" stroke-width="2" stroke-linecap="round"/><path d="M-2 -18 h6" stroke="#8c3b56" stroke-width="2" stroke-linecap="round"/>`
          : `<circle cx="-4" cy="-27" r="2.2" fill="${K}"/><circle cx="6" cy="-27" r="2.2" fill="${K}"/><path d="M-3 -19 q4 4 8 0" stroke="#8c3b56" stroke-width="2" fill="none" stroke-linecap="round"/>`}
      </g>`,
      /* 鄰居農夫 */
      friend: (x, y, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
        <rect x="-10" y="12" width="8" height="20" rx="4" fill="#6f4518"/><rect x="3" y="12" width="8" height="20" rx="4" fill="#6f4518"/>
        <rect x="-15" y="-12" width="30" height="28" rx="8" fill="#52b788"/>
        <circle cx="0" cy="-26" r="14" fill="${SK}"/>
        <ellipse cx="0" cy="-36" rx="22" ry="5.5" fill="#d4a373"/>
        <path d="M-13 -36 Q0 -50 13 -36 Z" fill="#d4a373"/>
        <circle cx="-4" cy="-27" r="2.2" fill="${K}"/><circle cx="6" cy="-27" r="2.2" fill="${K}"/>
        <path d="M-3 -19 q4 3 8 0" stroke="#8c3b56" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </g>`,
      /* 野兔：m=0 奔跑、1 撞樹暈頭轉向 */
      hare: (x, y, s = 1, f = 1, m = 0) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
        <circle cx="-24" cy="2" r="7" fill="#fff"/>
        <rect x="-14" y="8" width="8" height="18" rx="4" fill="#c69c6d"/><rect x="10" y="8" width="8" height="18" rx="4" fill="#c69c6d"/>
        <ellipse cx="0" cy="2" rx="24" ry="15" fill="#c69c6d"/><ellipse cx="8" cy="7" rx="13" ry="8" fill="#f3e3d3"/>
        <ellipse cx="14" cy="-36" rx="5" ry="16" fill="#c69c6d" transform="rotate(-12 14 -36)"/><ellipse cx="14" cy="-36" rx="2.5" ry="11" fill="#f4a6b8" transform="rotate(-12 14 -36)"/>
        <ellipse cx="24" cy="-36" rx="5" ry="16" fill="#c69c6d" transform="rotate(10 24 -36)"/><ellipse cx="24" cy="-36" rx="2.5" ry="11" fill="#f4a6b8" transform="rotate(10 24 -36)"/>
        <circle cx="20" cy="-14" r="13" fill="#c69c6d"/><circle cx="32" cy="-12" r="2.6" fill="#f4a6b8"/>
        ${m === 1
          ? `<path d="M21 -19 l5 5 M26 -19 l-5 5" stroke="${K}" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="-36" r="3" fill="#ffd166"/><circle cx="30" cy="-32" r="2.5" fill="#ffd166"/>`
          : `<circle cx="24" cy="-17" r="2.5" fill="${K}"/><path d="M22 -9 q4 3 7 0" stroke="${K}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`}
      </g>`,
      /* 紅蘿蔔籃 */
      basket: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
        <path d="M-12 -14 L-6 -26 L0 -14 Z" fill="#ff7b00"/><path d="M-8 -26 q-4 -6 -8 -4 M-6 -26 q0 -7 2 -6 M-4 -26 q4 -6 7 -4" stroke="#2d6a4f" stroke-width="2" fill="none"/>
        <path d="M2 -14 L8 -28 L14 -14 Z" fill="#ff7b00"/><path d="M6 -28 q-3 -6 -6 -4 M8 -28 q2 -7 5 -5" stroke="#2d6a4f" stroke-width="2" fill="none"/>
        <path d="M-18 -14 A18 14 0 0 1 18 -14" fill="none" stroke="#a47148" stroke-width="3"/>
        <path d="M-20 -14 L-14 6 H14 L20 -14 Z" fill="#d4a373"/>
        <path d="M-18 -7 H18 M-16 -1 H16" stroke="#a47148" stroke-width="2"/>
      </g>`,
      /* 灌木叢 */
      bush: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
        <circle cx="-22" cy="-14" r="18" fill="#3a8a55"/><circle cx="20" cy="-14" r="18" fill="#3a8a55"/>
        <circle cx="0" cy="-22" r="24" fill="#52b788"/>
      </g>`,
      /* 麥田／雜草田：weeds=0 金黃麥穗、1 雜草 */
      crop: (x, y, weeds = 0) => `<g transform="translate(${x} ${y})">
        ${weeds
          ? [-24, -10, 4, 18].map(d => `<path d="M${d} 0 q-4 -14 -10 -22 M${d} 0 q2 -18 4 -28 M${d} 0 q6 -12 12 -18" stroke="#4f772d" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')
          : [-24, -12, 0, 12, 24].map(d => `<path d="M${d} 0 V-28" stroke="#d4a373" stroke-width="2.5"/><ellipse cx="${d}" cy="-30" rx="4" ry="8" fill="#f4a261"/>`).join('')}
      </g>`,
      /* 晚餐桌與紅蘿蔔湯 */
      night: (...g) => `<svg viewBox="0 0 400 260" role="img" aria-hidden="true">
        <rect width="400" height="260" fill="#2b3a67"/>
        <circle cx="340" cy="46" r="22" fill="#fff3b0"/>
        <circle cx="70" cy="40" r="2.5" fill="#fff"/><circle cx="140" cy="28" r="2" fill="#fff"/><circle cx="240" cy="52" r="2.5" fill="#fff"/>
        <rect y="195" width="400" height="65" fill="#4a5759"/>
        ${g.join('')}
      </svg>`
    },
    pics: {
      farmer: '👨‍🌾', farmers: '👨‍🌾', field: '🌾', bush: '🌿', hare: '🐇',
      carrot: '🥕', carrots: '🥕', basket: '🧺', lucky: '🍀', luck: '🍀',
      soup: '🍲', wait: '⏳', waited: '⏳', waiting: '⏳', harvest: '🌾',
      wheat: '🌾', weeds: '🌿', sun: '☀️', afternoon: '🌇', rest: '😌',
      rustle: '🍃', bonk: '💥', bumped: '💥', trunk: '🪵', dropped: '⬇️',
      dizzy: '😵', free: '🎁', cooked: '🍳', dinner: '🍽️', night: '🌙',
      friend: '🤝', sitting: '🪑', pointed: '👉', nothing: '⭕', good: '👍',
      working: '🛠️', worked: '🛠️', ate: '🍽️', sweet: '🍬', brown: '🟤'
    },
    tags: ['10 pages', 'Easy / Challenge'],
    cover: A => A.scene(A.tree(95, 1.05), A.crop(300, 206, 0), A.farmer(115, 180, .95, 1, 1), A.hare(260, 186, .85, 1, 0), A.basket(325, 196, .8)),
    cast: {
      b: { en: 'Ben', zh: '農夫阿班', color: 'light-dark(#2b6cb0,#90cdf4)' },
      f: { en: 'Friend', zh: '鄰居農夫', color: 'light-dark(#2d6a4f,#74c69d)' }
    },
    pages: [
      { art: A => A.scene(A.tree(55, .9), A.crop(250, 208, 0), A.crop(330, 208, 0), A.farmer(145, 174, 1, 1, 0)),
        e: [['n', 'Once upon a time, a farmer worked in his sunny field.']],
        c: [['n', 'Once upon a time, a young farmer named Ben worked hard in his big sunny field.']],
        z: '很久很久以前，有個叫阿班的年輕農夫，在大太陽底下的田裡努力工作。' },
      { art: A => A.scene(A.tree(140, 1.15), A.crop(320, 208, 0), A.farmer(165, 180, 1, 1, 1), A.bubble(200, 22, 'So hot!')),
        e: [['n', 'It was very hot.'], ['n', 'He sat under a big tree to rest.']],
        c: [['n', 'One hot afternoon, the sun was bright.'], ['n', 'Ben left his field and sat under a tall tree to rest.']],
        z: '有一天下午太陽好大，阿班離開田裡，坐到一棵大樹下休息。' },
      { art: A => A.scene(A.tree(90, 1.1), A.bush(330, 204, 1.1), A.farmer(115, 180, .95, 1, 2), A.hare(260, 182, .95, -1, 0), A.basket(218, 192, .75), A.bubble(165, 22, 'Rustle, rustle!')),
        e: [['n', 'Suddenly, rustle, rustle!'], ['n', 'A brown hare ran out of the bush!']],
        c: [['n', 'Suddenly, he heard a noise in the bush. Rustle, rustle!'], ['n', 'A brown hare hopped out with a basket of carrots!']],
        z: '突然，草叢傳來沙沙聲！一隻棕色野兔抱著一籃紅蘿蔔跳了出來！' },
      { art: A => A.scene(A.tree(125, 1.15), A.hare(165, 184, .95, -1, 1), A.basket(220, 198, .9), A.farmer(315, 176, .95, -1, 2), A.bubble(145, 22, 'Bonk!')),
        e: [['n', 'Bonk! The fast hare bumped into the tree and dropped its basket!']],
        c: [['n', 'Bonk! The silly hare ran so fast that it bumped into the tree trunk and dropped its basket!']],
        z: '咚！這隻迷糊的野兔跑太快，一頭撞上樹幹，籃子掉了下來！' },
      { art: A => A.scene(A.tree(80, 1.05), A.farmer(155, 174, 1, 1, 0), A.basket(205, 196, .9), A.hare(335, 182, .75, 1, 1), A.speed(285, 168, -1), A.bubble(125, 22, 'What luck!')),
        e: [['n', 'The dizzy hare hopped away.'], ['b', 'What luck!'], ['n', 'said the farmer.']],
        c: [['n', 'The dizzy hare shook its head and hopped back to the forest.'], ['b', 'How lucky! Free carrots!'], ['n', 'laughed Ben.']],
        z: '野兔暈頭轉向地跳回森林裡。「真幸運！免費的紅蘿蔔！」阿班笑著說。' },
      { art: A => A.night(A.pot(215, 198), A.farmer(120, 172, 1, 1, 0), A.basket(295, 198, .9), A.bubble(165, 22, 'Yum, yum, yum!')),
        e: [['n', 'That night, he ate sweet carrot soup.'], ['n', 'Yum, yum, yum!']],
        c: [['n', 'That night, Ben cooked a big pot of sweet carrot soup for dinner.'], ['n', 'Yum, yum, yum!']],
        z: '那天晚上，阿班煮了一大鍋甜甜的紅蘿蔔湯。哇，好好吃！' },
      { art: A => A.scene(A.tree(135, 1.15), A.crop(320, 208, 1), A.farmer(160, 180, 1, 1, 1), A.bubble(190, 22, 'No work today!')),
        e: [['n', 'The next day, he did not work.'], ['n', 'He sat under the tree.']],
        c: [['n', 'The next morning, Ben thought,'], ['b', 'Waiting is much easier than working!'], ['n', 'So he sat under the tree and did nothing.']],
        z: '隔天早上，阿班心想：「用等的可比工作輕鬆多了！」於是他坐在樹下什麼也不做。' },
      { art: A => A.scene(A.tree(100, 1.1), A.farmer(125, 180, .95, 1, 0), A.friend(275, 174, 1, -1), A.bubble(155, 22, 'Why are you sitting?')),
        e: [['f', 'Why are you sitting?'], ['n', 'asked a friend. He just smiled.']],
        c: [['n', 'Another farmer walked by and asked,'], ['f', 'Why are you not working?'], ['n', 'Ben just smiled and pointed at the tree.']],
        z: '另一位農夫走過來問：「你怎麼沒在工作？」阿班只是笑笑，指了指大樹。' },
      { art: A => A.scene(A.tree(135, 1.15), A.crop(290, 208, 1), A.crop(355, 208, 1), A.farmer(160, 180, 1, 1, 1), A.bubble(175, 22, 'Wait, wait, wait.')),
        e: [['n', 'Day after day, he waited. Wait, wait, wait.'], ['n', 'No hare came.']],
        c: [['n', 'Day after day, Ben waited under the same tree. Wait, wait, wait.'], ['n', 'But no other hare ever came.']],
        z: '一天又一天，阿班坐在同一棵樹下等啊等，卻再也沒有野兔跑來。' },
      { art: A => A.scene(A.crop(70, 208, 0), A.crop(140, 208, 0), A.crop(280, 208, 1), A.crop(345, 208, 1), A.friend(105, 174, .95, 1), A.farmer(295, 174, 1, -1, 2), A.bubble(200, 22, 'Only weeds!')),
        e: [['n', 'Soon it was harvest time. His field had only weeds!'], ['n', 'Work hard! The end.']],
        c: [['n', 'Soon it was harvest time. Other farmers had golden wheat, but Ben had only tall weeds.'], ['n', 'Good things come from hard work. The end.']],
        z: '轉眼到了收成季節。別的農夫都有金黃色的麥子，阿班的田裡卻只剩高高的雜草。努力耕耘才會有收穫。故事說完了。' }
    ],
    dict: {
      'a': { ipa: '/ə/', en: 'one', zh: '一個' },
      'after': { ipa: '/ˈæftər/', en: 'following in time (day after day)', zh: '在…之後（一天又一天）' },
      'afternoon': { ipa: '/ˌæftərˈnuːn/', en: 'the time of day after lunch', zh: '下午' },
      'and': { ipa: '/ænd/', en: 'also; with', zh: '和、然後' },
      'another': { ipa: '/əˈnʌðər/', en: 'one more; a different one', zh: '另一位' },
      'are': { ipa: '/ɑːr/', en: 'is (with you, we, they)', zh: '是、正在' },
      'asked': { ipa: '/æskt/', en: 'said a question (past of ask)', zh: '問' },
      'at': { ipa: '/æt/', en: 'toward a thing', zh: '朝著、指著' },
      'ate': { ipa: '/eɪt/', en: 'put food in your mouth (past of eat)', zh: '吃了' },
      'away': { ipa: '/əˈweɪ/', en: 'to another place', zh: '離開、走開' },
      'back': { ipa: '/bæk/', en: 'returning to a place', zh: '回去' },
      'basket': { ipa: '/ˈbæskɪt/', en: 'a woven bag with a handle', zh: '籃子', k: 1 },
      'ben': { ipa: '/ben/', en: 'the young farmer\'s name', zh: '阿班（人名）' },
      'big': { ipa: '/bɪɡ/', en: 'large', zh: '大的' },
      'bonk': { ipa: '/bɑːŋk/', en: 'the funny sound of bumping your head', zh: '咚（撞到的聲音）' },
      'bright': { ipa: '/braɪt/', en: 'full of strong light', zh: '明亮的、耀眼的' },
      'brown': { ipa: '/braʊn/', en: 'the color of tree bark', zh: '棕色的' },
      'bumped': { ipa: '/bʌmpt/', en: 'hit against something by accident (past of bump)', zh: '撞到了' },
      'bush': { ipa: '/bʊʃ/', en: 'a low plant with many leaves', zh: '灌木叢、草叢', k: 1 },
      'but': { ipa: '/bʌt/', en: 'however', zh: '但是' },
      'by': { ipa: '/baɪ/', en: 'past someone (walked by)', zh: '經過' },
      'came': { ipa: '/keɪm/', en: 'arrived (past of come)', zh: '來了' },
      'carrot': { ipa: '/ˈkærət/', en: 'a crunchy orange vegetable', zh: '紅蘿蔔', k: 1 },
      'carrots': { ipa: '/ˈkærəts/', en: 'more than one carrot', zh: '紅蘿蔔（複數）' },
      'come': { ipa: '/kʌm/', en: 'arrive or result from', zh: '來自、到來' },
      'cooked': { ipa: '/kʊkt/', en: 'made food using heat (past of cook)', zh: '煮了' },
      'day': { ipa: '/deɪ/', en: 'one full day', zh: '一天' },
      'did': { ipa: '/dɪd/', en: 'past of do', zh: '做（過去式）' },
      'dinner': { ipa: '/ˈdɪnər/', en: 'the evening meal', zh: '晚餐' },
      'dizzy': { ipa: '/ˈdɪzi/', en: 'feeling like everything is spinning', zh: '頭暈的' },
      'dropped': { ipa: '/drɑːpt/', en: 'let something fall (past of drop)', zh: '掉了' },
      'easier': { ipa: '/ˈiːziər/', en: 'less hard to do', zh: '更輕鬆的、更簡單的' },
      'end': { ipa: '/end/', en: 'the last part', zh: '結束' },
      'ever': { ipa: '/ˈevər/', en: 'at any time', zh: '曾經、再也' },
      'farmer': { ipa: '/ˈfɑːrmər/', en: 'a person who grows food on a farm', zh: '農夫', k: 1 },
      'farmers': { ipa: '/ˈfɑːrmərz/', en: 'more than one farmer', zh: '農夫們' },
      'fast': { ipa: '/fæst/', en: 'quick', zh: '快的' },
      'field': { ipa: '/fiːld/', en: 'open land for growing plants', zh: '田地', k: 1 },
      'for': { ipa: '/fɔːr/', en: 'as; meant to be', zh: '當作、為了' },
      'forest': { ipa: '/ˈfɔːrɪst/', en: 'a place with many trees', zh: '森林' },
      'free': { ipa: '/friː/', en: 'costing no money or work', zh: '免費的' },
      'friend': { ipa: '/frend/', en: 'someone you know and like', zh: '朋友' },
      'from': { ipa: '/frʌm/', en: 'coming out of', zh: '來自、從' },
      'golden': { ipa: '/ˈɡoʊldən/', en: 'bright yellow like gold', zh: '金黃色的' },
      'good': { ipa: '/ɡʊd/', en: 'nice and helpful', zh: '好的' },
      'had': { ipa: '/hæd/', en: 'owned or held (past of have)', zh: '有（過去式）' },
      'hard': { ipa: '/hɑːrd/', en: 'with lots of effort', zh: '努力地、辛苦的' },
      'hare': { ipa: '/her/', en: 'a fast wild animal like a big rabbit', zh: '野兔', k: 1 },
      'harvest': { ipa: '/ˈhɑːrvɪst/', en: 'the time to pick ripe crops', zh: '收成', k: 1 },
      'he': { ipa: '/hiː/', en: 'that boy or man', zh: '他' },
      'head': { ipa: '/hed/', en: 'the top part of the body', zh: '頭' },
      'heard': { ipa: '/hɜːrd/', en: 'listened to a sound (past of hear)', zh: '聽見了' },
      'his': { ipa: '/hɪz/', en: 'belonging to him', zh: '他的' },
      'hopped': { ipa: '/hɑːpt/', en: 'moved with small jumps (past of hop)', zh: '跳了' },
      'hot': { ipa: '/hɑːt/', en: 'very warm', zh: '熱的' },
      'how': { ipa: '/haʊ/', en: 'so very (how lucky!)', zh: '多麼' },
      'in': { ipa: '/ɪn/', en: 'inside', zh: '在…裡面' },
      'into': { ipa: '/ˈɪntuː/', en: 'hitting against', zh: '撞進、撞上' },
      'is': { ipa: '/ɪz/', en: 'to be', zh: '是' },
      'it': { ipa: '/ɪt/', en: 'that animal or thing', zh: '它、牠' },
      'its': { ipa: '/ɪts/', en: 'belonging to it', zh: '牠的' },
      'just': { ipa: '/dʒʌst/', en: 'only', zh: '只是' },
      'laughed': { ipa: '/læft/', en: 'made a happy ha-ha sound (past of laugh)', zh: '笑著說' },
      'left': { ipa: '/left/', en: 'went away from (past of leave)', zh: '離開了' },
      'luck': { ipa: '/lʌk/', en: 'good things happening by chance', zh: '好運氣' },
      'lucky': { ipa: '/ˈlʌki/', en: 'having good luck', zh: '幸運的', k: 1 },
      'morning': { ipa: '/ˈmɔːrnɪŋ/', en: 'the early part of the day', zh: '早上' },
      'much': { ipa: '/mʌtʃ/', en: 'a lot', zh: '…得多' },
      'named': { ipa: '/neɪmd/', en: 'called by a name', zh: '名叫' },
      'next': { ipa: '/nekst/', en: 'the one right after', zh: '下一個、隔天' },
      'night': { ipa: '/naɪt/', en: 'the dark time when the moon is out', zh: '晚上' },
      'no': { ipa: '/noʊ/', en: 'not any', zh: '沒有' },
      'noise': { ipa: '/nɔɪz/', en: 'a sound you hear', zh: '聲音、響聲' },
      'not': { ipa: '/nɑːt/', en: 'used to say no', zh: '沒有、不' },
      'nothing': { ipa: '/ˈnʌθɪŋ/', en: 'not a single thing', zh: '什麼也沒有' },
      'of': { ipa: '/ʌv/', en: 'full of; out of', zh: '…的' },
      'once': { ipa: '/wʌns/', en: 'one time; long ago', zh: '從前' },
      'one': { ipa: '/wʌn/', en: 'a single day or thing', zh: '有一天' },
      'only': { ipa: '/ˈoʊnli/', en: 'just and nothing else', zh: '只有、只剩' },
      'other': { ipa: '/ˈʌðər/', en: 'different ones', zh: '其他的、別的' },
      'out': { ipa: '/aʊt/', en: 'from inside to outside', zh: '出來' },
      'pointed': { ipa: '/ˈpɔɪntɪd/', en: 'showed with a finger (past of point)', zh: '指了指' },
      'pot': { ipa: '/pɑːt/', en: 'a deep round pan for cooking soup', zh: '鍋子' },
      'ran': { ipa: '/ræn/', en: 'moved fast on legs (past of run)', zh: '跑了' },
      'rest': { ipa: '/rest/', en: 'stop working and relax', zh: '休息' },
      'rustle': { ipa: '/ˈrʌsəl/', en: 'the soft sound of moving leaves', zh: '沙沙（樹葉聲）' },
      'said': { ipa: '/sed/', en: 'spoke (past of say)', zh: '說' },
      'same': { ipa: '/seɪm/', en: 'the exact one as before', zh: '同一棵' },
      'sat': { ipa: '/sæt/', en: 'rested on the ground (past of sit)', zh: '坐下' },
      'shook': { ipa: '/ʃʊk/', en: 'moved side to side (past of shake)', zh: '搖了搖' },
      'silly': { ipa: '/ˈsɪli/', en: 'funny and not careful', zh: '迷糊的、傻氣的' },
      'sitting': { ipa: '/ˈsɪtɪŋ/', en: 'resting on a seat or the ground', zh: '坐著' },
      'smiled': { ipa: '/smaɪld/', en: 'made a happy face (past of smile)', zh: '笑了' },
      'so': { ipa: '/soʊ/', en: 'very; therefore', zh: '這麼、於是' },
      'soon': { ipa: '/suːn/', en: 'after a short time', zh: '很快地' },
      'soup': { ipa: '/suːp/', en: 'warm liquid food in a bowl', zh: '湯', k: 1 },
      'suddenly': { ipa: '/ˈsʌdənli/', en: 'quickly and by surprise', zh: '突然' },
      'sun': { ipa: '/sʌn/', en: 'the bright star in the daytime sky', zh: '太陽' },
      'sunny': { ipa: '/ˈsʌni/', en: 'full of sunshine', zh: '晴朗的' },
      'sweet': { ipa: '/swiːt/', en: 'tasting like sugar', zh: '甜甜的' },
      'tall': { ipa: '/tɔːl/', en: 'high', zh: '高高的' },
      'than': { ipa: '/ðæn/', en: 'used to compare two things', zh: '比' },
      'that': { ipa: '/ðæt/', en: 'the one we mean', zh: '那天、以至於' },
      'the': { ipa: '/ðə/', en: 'that one', zh: '這個、那個' },
      'things': { ipa: '/θɪŋz/', en: 'objects or results', zh: '事情、收穫' },
      'thought': { ipa: '/θɔːt/', en: 'had an idea in his mind (past of think)', zh: '心想' },
      'time': { ipa: '/taɪm/', en: 'when something happens', zh: '時候、季節' },
      'to': { ipa: '/tuː/', en: 'toward; in order to', zh: '到、為了' },
      'tree': { ipa: '/triː/', en: 'a tall plant with a trunk and leaves', zh: '樹', k: 1 },
      'trunk': { ipa: '/trʌŋk/', en: 'the thick wooden stem of a tree', zh: '樹幹' },
      'under': { ipa: '/ˈʌndər/', en: 'below', zh: '在…下面' },
      'upon': { ipa: '/əˈpɑːn/', en: 'on (in "once upon a time")', zh: '在…之上' },
      'very': { ipa: '/ˈveri/', en: 'really', zh: '非常' },
      'wait': { ipa: '/weɪt/', en: 'stay in one place until something happens', zh: '等待', k: 1 },
      'waited': { ipa: '/ˈweɪtɪd/', en: 'stayed and hoped (past of wait)', zh: '等了' },
      'waiting': { ipa: '/ˈweɪtɪŋ/', en: 'staying until something comes', zh: '等待' },
      'walked': { ipa: '/wɔːkt/', en: 'moved on feet (past of walk)', zh: '走了' },
      'was': { ipa: '/wʌz/', en: 'past of is', zh: '是（過去式）' },
      'weeds': { ipa: '/wiːdz/', en: 'wild plants you do not want in a field', zh: '雜草' },
      'what': { ipa: '/wʌt/', en: 'how very (what luck!)', zh: '多麼' },
      'wheat': { ipa: '/wiːt/', en: 'a golden grain used to make bread', zh: '麥子', k: 1 },
      'why': { ipa: '/waɪ/', en: 'for what reason', zh: '為什麼' },
      'with': { ipa: '/wɪð/', en: 'carrying; together with', zh: '帶著、抱著' },
      'work': { ipa: '/wɜːrk/', en: 'a job you do with effort', zh: '工作' },
      'worked': { ipa: '/wɜːrkt/', en: 'did a job (past of work)', zh: '工作了' },
      'working': { ipa: '/ˈwɜːrkɪŋ/', en: 'doing a job', zh: '工作' },
      'you': { ipa: '/juː/', en: 'the person you talk to', zh: '你' },
      'young': { ipa: '/jʌŋ/', en: 'not old', zh: '年輕的' },
      'yum': { ipa: '/jʌm/', en: 'a sound meaning tasty', zh: '好好吃' }
    },
    quiz: [
      ['Why did the farmer sit under the tree?', '農夫為什麼坐在樹下？', [['It was very hot.', '天氣很熱'], ['It was raining.', '下雨了'], ['He was eating.', '他在吃飯']], 0],
      ['What did the brown hare drop?', '棕色野兔掉了什麼？', [['a basket of carrots', '一籃紅蘿蔔'], ['a red hat', '一頂紅帽子'], ['golden wheat', '金黃色的麥子']], 0],
      ['What did Ben cook for dinner?', '阿班晚餐煮了什麼？', [['apple pie', '蘋果派'], ['carrot soup', '紅蘿蔔湯'], ['hot milk', '熱牛奶']], 1],
      ['What did Ben do day after day?', '阿班一天又一天都在做什麼？', [['He worked hard.', '他努力工作'], ['He waited under the tree.', '他在樹下等待'], ['He went to the market.', '他去市場']], 1],
      ['What was in Ben\'s field at harvest time?', '收成季節時，阿班的田裡只剩下什麼？', [['golden wheat', '金黃色的麥子'], ['sweet carrots', '甜甜的紅蘿蔔'], ['only weeds', '只有雜草']], 2]
    ],
    plan: [
      ['Day 1', '大人唸、孩子聽。打開中文輔助，邊唸邊指字，先確定孩子懂故事。'],
      ['Day 2', '按「Read the whole book」，孩子跟著唸狀聲詞與重複句：Rustle, rustle! / Bonk! / Wait, wait, wait.'],
      ['Day 3', '孩子自己唸 Easy 版，不會的字點一下看字卡。複習單字卡前 6 個。'],
      ['Day 4', '角色扮演：大人當鄰居農夫（綠字）、孩子當阿班（藍字），一起演樹下對話再交換角色。複習單字卡後 6 個。'],
      ['Day 5', '做小測驗，再切到 Challenge 版，由大人唸、孩子找出認得的字。']
    ]
  });
})();
