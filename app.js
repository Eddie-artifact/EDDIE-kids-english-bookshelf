/* 書櫃與閱讀器共用引擎。書本內容都在 books/*.js，這裡不用為新書修改。 */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- 中文輔助切換（整站共用，會記住） ---------- */
  function initCn() {
    const btn = $('cnBtn');
    const apply = (on) => { document.body.classList.toggle('cn', on); btn.setAttribute('aria-pressed', on); };
    apply(store.get('shelf-cn', '1') === '1');
    btn.onclick = () => { const on = !document.body.classList.contains('cn'); apply(on); store.set('shelf-cn', on ? '1' : '0'); };
  }

  /* ---------- 全螢幕（右上角按鈕；瀏覽器不支援就隱藏） ---------- */
  function initFull() {
    const btn = $('fullBtn'), d = document, el = d.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen, exit = d.exitFullscreen || d.webkitExitFullscreen;
    if (!btn) return;
    if (!req) { btn.hidden = true; return; }
    const isFull = () => !!(d.fullscreenElement || d.webkitFullscreenElement);
    const sync = () => { btn.setAttribute('aria-pressed', isFull()); btn.querySelector('b').textContent = isFull() ? 'Exit' : 'Full'; };
    btn.onclick = () => { try { isFull() ? exit.call(d) : req.call(el); } catch (e) {} };
    d.addEventListener('fullscreenchange', sync); d.addEventListener('webkitfullscreenchange', sync); sync();
  }

  /* ---------- 朗讀（瀏覽器內建語音，單一聲音） ---------- */
  const synth = window.speechSynthesis;
  let voice = null;
  function pickVoice() {
    try {
      const v = synth.getVoices();
      voice = v.find((x) => /en[-_]US/i.test(x.lang) && /Samantha|Google|Female|Aria|Jenny/i.test(x.name)) || v.find((x) => /^en/i.test(x.lang)) || null;
    } catch (e) {}
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }
  let slow = store.get('shelf-slow', '1') === '1';
  function clearHL() { document.querySelectorAll('.w.on').forEach((e) => e.classList.remove('on')); }
  function say(text, opt) {
    opt = opt || {};
    if (!synth) { const n = document.querySelector('.note'); if (n) n.textContent = '這個瀏覽器不支援朗讀，請改用 Chrome、Edge 或 Safari。'; return; }
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US'; u.rate = opt.rate || (slow ? 0.6 : 0.95); if (voice) u.voice = voice;
      if (opt.words) {
        u.onboundary = (e) => {
          if (e.name && e.name !== 'word') return;
          clearHL(); let hit = null;
          opt.words.forEach((w) => { if (+w.dataset.s <= e.charIndex) hit = w; });
          if (hit) hit.classList.add('on');
        };
      }
      u.onend = () => { clearHL(); if (opt.done) opt.done(); };
      synth.speak(u);
    } catch (e) {}
  }

  /* ---------- 載入書本資料：books/catalog.js 由 GitHub Actions 自動產生（依上架時間排序）---------- */
  const keyOf = (f) => f.split('/').pop().replace(/\.js$/, '');
  function loadOne(file, ok, miss) {
    const before = (window.BOOKS = window.BOOKS || []).length, s = document.createElement('script');
    s.src = file;
    s.onload = () => { const b = window.BOOKS[before]; if (b) { b.key = keyOf(file); ok(b); } else miss(); };
    s.onerror = miss;
    document.body.appendChild(s);
  }
  function loadBooks(only, done) {
    window.BOOKS = window.BOOKS || [];
    if (only) return loadOne('books/' + only + '.js', () => done(window.BOOKS), () => done(window.BOOKS));
    const files = window.BOOK_FILES || [];
    let i = 0;
    const next = () => { if (i >= files.length) return done(window.BOOKS); loadOne(files[i++], next, next); };
    next();
  }
  // 插圖：共用的 ART 加上這本書自己帶的角色（book.art）
  const artFor = (b) => Object.assign({}, window.ART, b.art || {});
  // 影片：book.video 有寫就用；沒寫就找 videos/<同檔名>.mp4，找得到才顯示按鈕
  function hasVideo(b, cb) {
    const url = b.video || 'videos/' + b.key + '.mp4';
    // 用 <video> 只讀檔頭來試：GitHub 網址和電腦上直接開檔（file://）都適用
    const v = document.createElement('video'); let done = false;
    const end = (ok) => { if (done) return; done = true; v.removeAttribute('src'); v.load(); if (ok) b.video = url; cb(ok); };
    v.preload = 'metadata'; v.muted = true;
    v.onloadedmetadata = () => end(true); v.onerror = () => end(false);
    setTimeout(() => end(false), 8000);
    v.src = url;
  }

  /* ---------- 影片對話框 ---------- */
  function initVideo() {
    const dlg = $('vidDlg'); if (!dlg) return () => {};
    const vid = $('vid'), miss = $('miss');
    const shut = () => { vid.pause(); vid.removeAttribute('src'); vid.load(); dlg.close(); };
    $('vidClose').onclick = shut;
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
    return (book) => {
      if (synth) synth.cancel();
      $('vidTitle').textContent = book.title;
      miss.hidden = true; vid.hidden = false;
      vid.src = book.video;
      vid.onerror = () => { vid.hidden = true; miss.hidden = false; };
      dlg.showModal();
      vid.play().catch(() => {});
    };
  }

  /* ---------- 書櫃頁 ---------- */
  function shelf(books) {
    const openVideo = initVideo();
    const total = new Set();
    books.forEach((b) => Object.keys(b.dict || {}).forEach((w) => total.add(w)));
    $('wordCount').textContent = total.size;
    $('shelf').innerHTML = books.map((b, i) => `
      <article class="bk">
        <div>${b.cover(artFor(b))}</div>
        <div class="info">
          <h2 class="btitle">${esc(b.title)}</h2>
          <p class="zh cn">${esc(b.titleZh)}</p>
          <div class="tags">${b.tags.concat([Object.keys(b.dict || {}).length + ' words']).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="acts">
            <a class="read" href="reader.html?book=${encodeURIComponent(b.key)}">Read <span class="cn">讀繪本</span></a>
            <button class="watch" data-i="${i}" hidden>Watch <span class="cn">看影片</span></button>
          </div>
        </div>
      </article>`).join('');
    books.forEach((b, i) => hasVideo(b, (ok) => { if (ok) document.querySelector('.watch[data-i="' + i + '"]').hidden = false; }));
    $('shelf').addEventListener('click', (e) => {
      const w = e.target.closest('.watch'); if (w) openVideo(books[+w.dataset.i]);
    });
  }

  /* ---------- 單字庫頁（words.html）：全書櫃去重複的單字、各書統計、篩選、點字就念 ---------- */
  function words(books) {
    const pics = Object.assign({}, window.PICS || {}), all = {}, seen = new Set();
    books.forEach((b) => Object.assign(pics, b.pics || {}));
    const picOf = (w) => { for (const t of [w, w.replace(/'s$/, ''), w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ed$/, ''), w.replace(/d$/, ''), w.replace(/ing$/, '')]) if (pics[t]) return pics[t]; return ''; };
    const rows = books.map((b, i) => {
      const ks = Object.keys(b.dict || {}).map((w) => w.toLowerCase()); let nw = 0;
      ks.forEach((k) => { const d = b.dict[Object.keys(b.dict).find((x) => x.toLowerCase() === k)];
        const e = all[k] || (all[k] = { w: k, d, books: [], first: i, key: false }); if (!e.books.includes(i)) e.books.push(i); if (d.k) e.key = true;
        if (!seen.has(k)) { seen.add(k); nw++; } });
      return { b, pages: (b.pages || []).length, uniq: ks.length, nw, rep: ks.length - nw };
    });
    const list = Object.values(all);
    $('stWords').textContent = list.length; $('stBooks').textContent = books.length; $('stShared').textContent = list.filter((e) => e.books.length > 1).length;
    $('wbBook').innerHTML = '<option value="-1">All books 全部書（' + list.length + ' 字）</option>' + rows.map((r, i) => `<option value="${i}">${esc(r.b.title)} ${esc(r.b.titleZh)}（${r.uniq} 字・新 ${r.nw}）</option>`).join('');
    let book = -1, mode = 'all', sort = 'az', q = '', slow = true;
    const draw = () => {
      let L = list.filter((e) => book < 0 || e.books.includes(book));
      if (mode === 'new') L = L.filter((e) => book < 0 ? e.books.length === 1 : e.first === book);
      if (mode === 'shared') L = L.filter((e) => e.books.length > 1);
      if (mode === 'icons') L = L.filter((e) => picOf(e.w));
      if (mode === 'key') L = L.filter((e) => e.key);
      if (q) L = L.filter((e) => e.w.includes(q) || (e.d.zh || '').includes(q));
      L.sort(sort === 'za' ? (a, b) => b.w.localeCompare(a.w) : sort === 'shared' ? (a, b) => b.books.length - a.books.length || a.w.localeCompare(b.w) : sort === 'book' ? (a, b) => a.first - b.first || a.w.localeCompare(b.w) : (a, b) => a.w.localeCompare(b.w));
      $('wbCount').textContent = L.length;
      $('wbGrid').innerHTML = L.map((e) => { const pic = picOf(e.w); return `<button class="card wb" data-w="${esc(e.w)}">${pic ? `<span class="pic" aria-hidden="true">${pic}</span>` : '<span class="pic none" aria-hidden="true"></span>'}<span class="word">${esc(e.w)}</span><span class="ipa">${esc(e.d.ipa || '')}</span><span class="m">${esc(e.d.en || '')}</span><span class="m cn">${esc(e.d.zh || '')}</span><span class="nb">${e.books.length} ${e.books.length > 1 ? 'books' : 'book'}</span>${e.key ? '<span class="star" title="Key word">★</span>' : ''}</button>`; }).join('');
    };
    $('wbBook').onchange = (e) => { book = +e.target.value; draw(); };
    $('wbSort').onchange = (e) => { sort = e.target.value; draw(); };
    $('wbModes').onclick = (e) => { const c = e.target.closest('.chip'); if (!c) return; mode = c.dataset.m; $('wbModes').querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x === c)); draw(); };
    $('wbSpeed').onclick = (e) => { const c = e.target.closest('.chip'); if (!c) return; slow = c.dataset.s === 'slow'; $('wbSpeed').querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x === c)); };
    $('wbQ').oninput = (e) => { q = e.target.value.trim().toLowerCase(); draw(); };
    $('wbGrid').onclick = (e) => { const c = e.target.closest('.card'); if (!c) return; say(c.dataset.w, { rate: slow ? 0.55 : 0.85 }); c.classList.add('said'); setTimeout(() => c.classList.remove('said'), 700); };
    draw();
  }

  /* ---------- 閱讀器 ---------- */
  function reader(books) {
    const id = new URLSearchParams(location.search).get('book');
    const B = books.find((b) => b.key === id || b.id === id) || books[0];
    if (!B) { $('title').textContent = 'Book not found'; return; }
    document.title = B.title;
    $('title').textContent = B.title;
    $('titleZh').textContent = B.titleZh;
    const openVideo = initVideo(), A = artFor(B);
    let lv = +store.get('shelf-lv', '0'), cur = 0, auto = false;

    // 角色圖例
    $('who').innerHTML = '<span>Plain text = narrator <span class="cn">一般字＝旁白</span></span>' +
      Object.values(B.cast || {}).map((c) => `<span><b style="color:${esc(c.color)}">${esc(c.en)}</b> <span class="cn">${esc(c.zh)}</span></span>`).join('');
    document.querySelector('style#cast').textContent = Object.entries(B.cast || {}).map(([k, c]) => `.sg.${k}{color:${c.color};font-weight:700}`).join('');

    // 頁面
    const pages = $('pages'), dots = $('dots');
    pages.innerHTML = B.pages.map((p, i) => `<article class="pg" id="pg${i}" aria-label="Page ${i + 1}">
      <div class="art">${p.art(A)}</div>
      <div class="txt"><span class="num">${i + 1} / ${B.pages.length}</span><p class="en" id="en${i}"></p>
      <p class="zh cn">${esc(p.z)}</p><button class="rd" data-i="${i}">▶ Read this page <span class="cn">唸這一頁</span></button></div></article>`).join('');
    dots.innerHTML = B.pages.map(() => '<span class="dot"></span>').join('');
    const segs = (i) => (lv ? B.pages[i].c : B.pages[i].e);
    const text = (i) => segs(i).map((s) => s[1]).join(' ');
    function renderText() {
      B.pages.forEach((_, i) => {
        let pos = 0;
        $('en' + i).innerHTML = segs(i).map(([sp, t]) => {
          const q = sp !== 'n';
          const ws = t.split(' ').map((w, k, arr) => {
            const shown = (q && k === 0 ? '\u201C' : '') + w + (q && k === arr.length - 1 ? '\u201D' : '');
            const h = `<span class="w" data-s="${pos}" data-w="${esc(w.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, ''))}">${esc(shown)}</span>`;
            pos += w.length + 1; return h;
          }).join(' ');
          return `<span class="sg ${esc(sp)}">${ws}</span>`;
        }).join(' ');
      });
      $('lv0').setAttribute('aria-pressed', !lv); $('lv1').setAttribute('aria-pressed', !!lv);
      $('slowBtn').setAttribute('aria-pressed', slow);
    }
    function go(i) { i = Math.max(0, Math.min(B.pages.length - 1, i)); $('pg' + i).scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' }); }
    function mark(i) {
      cur = i;
      dots.querySelectorAll('.dot').forEach((d, k) => d.classList.toggle('on', k === i));
      $('prev').disabled = i === 0; $('next').disabled = i === B.pages.length - 1;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) mark(+e.target.id.slice(2)); }), { root: pages, threshold: 0.6 });
    B.pages.forEach((_, i) => io.observe($('pg' + i)));
    function stopAuto() { auto = false; $('allBtn').setAttribute('aria-pressed', false); $('allBtn').innerHTML = '▶ Read the whole book <span class="cn">整本唸給我聽</span>'; }
    function readPage(i) {
      say(text(i), { words: [...$('en' + i).querySelectorAll('.w')], done: () => {
        if (auto && i < B.pages.length - 1) { go(i + 1); setTimeout(() => auto && readPage(i + 1), 900); } else stopAuto();
      } });
    }

    // 字卡
    const dlg = $('wordDlg');
    function lookup(w) {
      const k = w.toLowerCase(), d = B.dict || {};
      if (d[k]) return d[k];
      for (const t of [k.replace(/'s$/, ''), k.replace(/s$/, ''), k.replace(/ed$/, ''), k.replace(/ing$/, '')]) if (d[t]) return d[t];
      return null;
    }
    function picFor(w) {
      const P = Object.assign({}, window.PICS || {}, B.pics || {}), k = w.toLowerCase();
      for (const t of [k, k.replace(/'s$/, ''), k.replace(/s$/, ''), k.replace(/es$/, ''), k.replace(/ed$/, ''), k.replace(/d$/, ''), k.replace(/ing$/, '')]) if (P[t]) return P[t];
      return '';
    }
    function wordCard(w) {
      if (!w) return;
      const d = lookup(w) || { ipa: '', en: 'Tap the speaker to hear it.', zh: '' };
      $('wcWord').textContent = w; $('wcIpa').textContent = d.ipa || '';
      $('wcEn').textContent = d.en || ''; $('wcZh').textContent = d.zh || '';
      $('wcZh').hidden = !d.zh;
      const pic = picFor(w); $('wcPic').textContent = pic; $('wcPic').hidden = !pic;
      if (!dlg.open) dlg.showModal();
      say(w, { rate: slow ? 0.55 : 0.85 });
    }
    $('wcSay').onclick = () => say($('wcWord').textContent, { rate: slow ? 0.55 : 0.85 });
    $('wcClose').onclick = () => dlg.close();
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

    pages.addEventListener('click', (e) => {
      const w = e.target.closest('.w');
      if (w && w.dataset.w) { stopAuto(); clearHL(); w.classList.add('on'); wordCard(w.dataset.w); return; }
      const b = e.target.closest('.rd'); if (b) { stopAuto(); readPage(+b.dataset.i); }
    });
    pages.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    });
    $('prev').onclick = () => go(cur - 1); $('next').onclick = () => go(cur + 1);
    $('lv0').onclick = () => { lv = 0; store.set('shelf-lv', '0'); renderText(); };
    $('lv1').onclick = () => { lv = 1; store.set('shelf-lv', '1'); renderText(); };
    $('slowBtn').onclick = () => { slow = !slow; store.set('shelf-slow', slow ? '1' : '0'); renderText(); };
    $('allBtn').onclick = () => {
      if (auto) { stopAuto(); if (synth) synth.cancel(); return; }
      auto = true; $('allBtn').setAttribute('aria-pressed', true); $('allBtn').textContent = '■ Stop'; readPage(cur);
    };
    hasVideo(B, (ok) => { if (ok) { $('vidBtn').hidden = false; $('vidBtn').onclick = () => { stopAuto(); openVideo(B); }; } });

    // 單字卡（k:1 的重點字）
    const keys = Object.entries(B.dict || {}).filter(([, d]) => d.k);
    $('cards').innerHTML = keys.map(([w, d]) => `<button class="card" data-w="${esc(w)}">${picFor(w) ? `<span class="pic" aria-hidden="true">${picFor(w)}</span>` : ''}<span class="word">${esc(w)}</span><span class="ipa">${esc(d.ipa)}</span><span class="m">${esc(d.en)}</span><span class="m cn">${esc(d.zh)}</span></button>`).join('');
    $('cards').onclick = (e) => { const c = e.target.closest('.card'); if (c) wordCard(c.dataset.w); };

    // 測驗
    const right = new Set();
    $('qs').innerHTML = (B.quiz || []).map((q, i) => `<div class="q"><p>${i + 1}. ${esc(q[0])}<span class="cn">${esc(q[1])}</span></p><div class="opts">${q[2].map((o, k) => `<button data-q="${i}" data-k="${k}">${esc(o[0])}<span class="cn">${esc(o[1])}</span></button>`).join('')}</div></div>`).join('');
    $('qs').onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const q = +b.dataset.q, k = +b.dataset.k;
      if (k === B.quiz[q][3]) { b.classList.add('ok'); right.add(q); say('Great job!'); } else { b.classList.add('no'); say('Try again!'); }
      $('score').textContent = right.size === B.quiz.length ? 'All correct! 全部答對！' : `${right.size} / ${B.quiz.length}`;
    };

    // 家長計畫
    $('plan').innerHTML = (B.plan || []).map((d) => `<div class="step"><b>${esc(d[0])}</b><p>${esc(d[1])}</p></div>`).join('');

    renderText(); mark(0);
  }

  /* ---------- 啟動 ---------- */
  initCn(); initFull();
  const page = document.body.dataset.page, isReader = page === 'reader', want = new URLSearchParams(location.search).get('book');
  loadBooks(isReader && /^[\w-]+$/.test(want || '') ? want : null, (books) => {
    if (isReader) reader(books); else if (page === 'words') words(books); else shelf(books);
  });
})();
