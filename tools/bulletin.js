/*!
 * bulletin.js — استوديو النشرة داخل الاستوديو (v7.6 — 19 ديسمبر 2026: اتجاه الشريط، اختيار الصوت وعينته، بطاقات بمقاس كل ملف في الدفعة؛ v7.1 — 18 ديسمبر 2026؛ v7.1.1: زر الاستماع ■؛ v7.2: الإخراج — البطاقات والعدّاد وشريط التقدّم؛ v7.3: رفع مقاطع إلى المكتبة؛ v7.3.1: 38 مقطعاً جديداً)
 * ─────────────────────────────────────────────────────────────────────────────
 * برنامج داخل الاستوديو: يختار المحرر عدة أخبار من الموقع (حتى 10)، فيصنع منها نشرة فيديو واحدة.
 * الخطوات: ① الأخبار ② الشكل ③ المراجعة ④ الصوت والإنشاء. والنتيجة مشروع عادي في الاستوديو
 * يُعدَّل ويُصدَّر كأي مشروع.
 *
 * يُحمَّل بعد سكربتات الاستوديو، ويستعمل دوالها مباشرة: articleJsonp وarticleParse وarticlePath
 * (مقالة إلى فيديو v7.0)، وaddImageFiles وimageItems، وgenerateTTSWithAI وsetVoiceFromBlob،
 * وcallGeminiAPI وsetSubCues… فلا يُكرَّر منطق موجود.
 *
 * مصادر بلا أي حصة: خلاصة بلوجر (json-in-script)، وصور بلوجر (تسمح بالرسم على القماش).
 * ما يمر بالبوابة (طلب لكل ضغطة): صياغة Gemini، والتعليق الصوتي، والمكتبة الصوتية في Drive.
 *
 * الصوت: مسار واحد يُمزج مسبقاً (نغمة البداية + فواصل بين الأخبار + تعليق كل خبر + موسيقى خلفية
 * تنخفض تحت الصوت + نغمة الختام) ويُعيَّن تعليقاً صوتياً للمشروع، فتبقى المعاينة والتصدير
 * وتسوية العلو كما هي في الاستوديو بلا أي تغيير في محركه.
 */
(function () {
  'use strict';

  // الاستوديو يعرض ما يلزم هذا البرنامج في window.S24Studio (آخر سكربته الرئيسي)
  var A = window.S24Studio;
  if (!A) return;

  var MAX_STORIES = 10;
  var PREFS_KEY = 's24_bulletin_prefs';
  var AUDIO_KEY = 's24_bulletin_audio';
  var $ = function (id) { return document.getElementById(id); };

  // ============================================================
  // القوالب: كل قالب يحفظ مفاتيحه وحده في هذا المتصفح
  // ============================================================
  var TEMPLATES = {
    brief:    { name: '⚡ موجز سريع', hint: 'لقطة واحدة لكل خبر، وتعليق قصير: العنوان وجملة.', slides: 1, words: 22 },
    bulletin: { name: '📺 نشرة', hint: 'لقطتان لكل خبر، وتعليق من ثلاث جمل تقريباً.', slides: 2, words: 40 },
    deep:     { name: '🔎 خبر واحد موسّع', hint: 'خبر واحد فقط بأربع لقطات أو أكثر، وتعليق أطول.', slides: 4, words: 75, single: true,
                defaults: { progress: false, counter: false } }
  };
  var DEFAULT_OPTS = {
    size: 'fhd',          // fhd | reels | square | keep
    typeBadge: 'first',   // first | all | none — شارة القسم
    locBadge: true,       // شارة المكان
    ticker: true,         // عناوين الأخبار في الشريط
    tickerDir: 'ltr',     // v7.6: اتجاه حركة الشريط — ltr من اليسار لليمين | rtl
    narration: true,      // تعليق صوتي لكل خبر
    subtitles: false,     // ترجمة نصية من التعليق
    wordHi: true,         // v7.4: إبراز الكلمة المنطوقة في الترجمة
    hideMarks: true,      // إخفاء شعار الموقع والرابط المطبوعين على صور الموقع
    // v7.2 — الإخراج
    sectionColor: true,   // شارة القسم بلون قسمها في الموقع
    introCard: true,      // بطاقة الافتتاح
    progress: true,       // شريط التقدّم المقسّم أعلى الفيديو
    counter: true,        // «2 من 5» في أول كل خبر
    ratesCard: false,     // فقرة أسعار الصرف والطقس
    endCard: true         // بطاقة الختام: أبرز العناوين ورابط الموقع
  };
  function loadPrefs() {
    var p = {};
    try { p = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') || {}; } catch (e) {}
    if (!TEMPLATES[p.tpl]) p.tpl = 'bulletin';
    p.opts = p.opts || {};
    Object.keys(TEMPLATES).forEach(function (k) { p.opts[k] = Object.assign({}, DEFAULT_OPTS, TEMPLATES[k].defaults || {}, p.opts[k] || {}); });
    return p;
  }
  function savePrefs() { try { localStorage.setItem(PREFS_KEY, JSON.stringify(S.prefs)); } catch (e) {} }

  // ============================================================
  // الحالة
  // ============================================================
  var S = {
    step: 1,
    prefs: loadPrefs(),
    feed: [],            // نتائج القائمة الحالية
    feedStart: 1,
    feedTotal: 0,
    feedBusy: false,
    picked: [],          // [{path, title, thumb, section, date, art?, err?, slides?, narration?, voice?}]
    lib: null,           // ملفات المكتبة الصوتية من Drive
    libErr: '',
    audio: {},           // {intro, separator, outro, background: {id|local, name, buf}}
    bgVol: 22,
    busy: false
  };
  try { var sa = JSON.parse(localStorage.getItem(AUDIO_KEY) || '{}'); S.audioIds = sa.ids || {}; S.bgVol = sa.bgVol || 22; } catch (e) { S.audioIds = {}; }
  function opts() { return S.prefs.opts[S.prefs.tpl]; }
  function tpl() { return TEMPLATES[S.prefs.tpl]; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function log(icon, msg) { try { A.addLog(icon, msg); } catch (e) {} }

  // ============================================================
  // الواجهة: نافذة ملء الشاشة بأربع خطوات
  // ============================================================
  var css = document.createElement('style');
  css.textContent =
    '#bnOverlay{position:fixed;inset:0;z-index:5000;background:rgba(10,10,18,.72);display:none;align-items:stretch;justify-content:center;padding:18px;box-sizing:border-box}' +
    '#bnOverlay.open{display:flex}' +
    '#bnBox{background:var(--bg);border:1px solid var(--border);border-top:4px solid var(--green);border-radius:14px;width:100%;max-width:980px;display:flex;flex-direction:column;overflow:hidden}' +
    '#bnHead{display:flex;align-items:center;gap:10px;padding:12px 16px;background:var(--card);border-bottom:1px solid var(--border)}' +
    '#bnHead h2{font-size:17px;margin:0;flex:1}' +
    '.bn-steps{display:flex;gap:6px;flex-wrap:wrap;padding:10px 16px;background:var(--card2);border-bottom:1px solid var(--border)}' +
    '.bn-step{border:1px solid var(--border);background:var(--card);color:var(--text);border-radius:20px;padding:6px 14px;font:inherit;font-size:13px;cursor:pointer}' +
    '.bn-step.on{background:var(--green);border-color:var(--green);color:#fff;font-weight:700}' +
    '.bn-step:disabled{opacity:.45;cursor:default}' +
    '#bnBody{flex:1;overflow:auto;padding:16px}' +
    '#bnFoot{display:flex;align-items:center;gap:10px;padding:10px 16px;background:var(--card);border-top:1px solid var(--border);flex-wrap:wrap}' +
    '#bnFoot .bn-msg{flex:1;font-size:12px;line-height:1.7;min-width:200px}' +
    '.bn-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px}' +
    '.bn-cols{display:grid;grid-template-columns:1.25fr 1fr;gap:14px}' +
    '@media(max-width:760px){.bn-cols{grid-template-columns:1fr}#bnOverlay{padding:0}#bnBox{border-radius:0}}' +
    '.bn-panel{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:10px}' +
    '.bn-panel h3{font-size:13px;margin:0 0 8px}' +
    '.bn-list{display:flex;flex-direction:column;gap:6px;max-height:52vh;overflow:auto}' +
    '.bn-item{display:flex;gap:8px;align-items:center;border:1px solid var(--border);border-radius:8px;padding:6px;background:var(--card2);cursor:pointer}' +
    '.bn-item.sel{border-color:var(--green);background:rgba(119,189,29,.10)}' +
    '.bn-item img{width:64px;height:36px;object-fit:cover;border-radius:5px;flex-shrink:0;background:#0003}' +
    '.bn-item .t{font-size:12.5px;line-height:1.5;flex:1}' +
    '.bn-item .m{font-size:11px;color:#999}' +
    '.bn-chip{display:inline-block;font-size:10.5px;padding:1px 7px;border-radius:10px;background:var(--border);margin-inline-end:4px}' +
    '.bn-chip.red{background:var(--accent);color:#fff}' +
    '.bn-mini{border:1px solid var(--border);background:var(--card);color:var(--text);border-radius:6px;padding:2px 8px;font:inherit;font-size:12px;cursor:pointer}' +
    '.bn-mini:disabled{opacity:.4;cursor:default}' +
    '.bn-tpls{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-bottom:14px}' +
    '.bn-tpl{border:2px solid var(--border);background:var(--card);color:var(--text);border-radius:10px;padding:10px;text-align:right;font:inherit;cursor:pointer}' +
    '.bn-tpl.on{border-color:var(--green)}' +
    '.bn-tpl b{display:block;font-size:14px;margin-bottom:4px}.bn-tpl span{font-size:11.5px;color:#999;line-height:1.6}' +
    '.bn-opt{display:flex;align-items:center;gap:8px;font-size:13px;padding:7px 0;border-bottom:1px dashed var(--border)}' +
    '.bn-opt:last-child{border-bottom:0}.bn-opt label{flex:1;cursor:pointer}.bn-opt small{display:block;color:#999;font-size:11px}' +
    '.bn-card{border:1px solid var(--border);border-radius:10px;background:var(--card);margin-bottom:12px;overflow:hidden}' +
    '.bn-card.bad{border-color:var(--accent)}' +
    '.bn-card-h{display:flex;gap:8px;align-items:center;padding:8px 10px;background:var(--card2);border-bottom:1px solid var(--border)}' +
    '.bn-card-h .n{background:var(--green);color:#fff;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0}' +
    '.bn-card-h .t{flex:1;font-size:13px;font-weight:700;line-height:1.5}' +
    '.bn-card-b{padding:10px}' +
    '.bn-slide{display:flex;gap:8px;align-items:flex-start;margin-bottom:8px}' +
    '.bn-slide img{width:112px;height:63px;object-fit:cover;border-radius:6px;cursor:pointer;border:2px solid transparent;flex-shrink:0}' +
    '.bn-slide textarea,.bn-card textarea{flex:1;width:100%;min-height:44px;font:inherit;font-size:13px;line-height:1.6;resize:vertical}' +
    '.bn-warn{font-size:11.5px;color:#e0a020;line-height:1.7;margin-top:4px}' +
    '.bn-err{font-size:12px;color:var(--accent);line-height:1.7}' +
    '.bn-ok{color:var(--green)}' +
    '.bn-audio{display:grid;grid-template-columns:110px 1fr auto auto;gap:8px;align-items:center;margin-bottom:8px}' +
    '.bn-audio select{width:100%}' +
    'body.light-mode #bnOverlay{background:rgba(30,30,40,.45)}';
  document.head.appendChild(css);

  var ov = document.createElement('div');
  ov.id = 'bnOverlay';
  ov.innerHTML =
    '<div id="bnBox" role="dialog" aria-modal="true" aria-labelledby="bnTitle">' +
      '<div id="bnHead"><h2 id="bnTitle">📺 استوديو النشرة</h2>' +
        '<button type="button" class="bn-mini" id="bnClose" title="إغلاق (اختياراتك تبقى حتى تغلق الصفحة)">✕ إغلاق</button></div>' +
      '<div class="bn-steps" id="bnSteps"></div>' +
      '<div id="bnBody"></div>' +
      '<div id="bnFoot"><div class="bn-msg" id="bnMsg"></div>' +
        '<button type="button" class="btn btn-secondary btn-sm" id="bnPrev">→ السابق</button>' +
        '<button type="button" class="btn btn-primary btn-sm" id="bnNext">التالي ←</button></div>' +
    '</div>';
  document.body.appendChild(ov);

  var STEPS = ['① الأخبار', '② الشكل', '③ المراجعة', '④ الصوت والإنشاء', '⑤ النشر'];
  function say(msg, kind) {
    var el = $('bnMsg');
    el.textContent = msg || '';
    el.style.color = kind === 'err' ? 'var(--accent)' : kind === 'ok' ? 'var(--green)' : kind === 'warn' ? '#e0a020' : '';
  }
  function canGo(n) {
    if (n <= 1) return true;
    if (n === 5) return !!S.pack;
    if (!S.picked.length) return false;
    return true;
  }
  function renderSteps() {
    $('bnSteps').innerHTML = STEPS.map(function (t, i) {
      return '<button type="button" class="bn-step' + (S.step === i + 1 ? ' on' : '') + '" data-step="' + (i + 1) + '"' +
        (canGo(i + 1) && !S.busy ? '' : ' disabled') + '>' + t + '</button>';
    }).join('');
    $('bnPrev').style.visibility = S.step > 1 ? 'visible' : 'hidden';
    $('bnNext').style.display = S.step < 4 ? '' : 'none';
    $('bnNext').disabled = S.busy || !canGo(S.step + 1);
    $('bnPrev').disabled = S.busy;
  }
  function go(n) {
    if (S.busy || !canGo(n)) return;
    S.step = n;
    say('');
    render();
    if (n === 3) prepareReview();
    if (n === 4) loadLibrary(false);
  }
  $('bnSteps').addEventListener('click', function (e) {
    var b = e.target.closest('[data-step]');
    if (b) go(+b.getAttribute('data-step'));
  });
  $('bnPrev').addEventListener('click', function () { go(S.step - 1); });
  $('bnNext').addEventListener('click', function () { go(S.step + 1); });
  $('bnClose').addEventListener('click', close);
  ov.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !S.busy) close(); });

  function open() {
    if (typeof A.isExporting !== 'undefined' && A.isExporting) { alert('انتظر حتى ينتهي التصدير الجاري.'); return; }
    ov.classList.add('open');
    document.body.style.overflow = 'hidden';
    render();
    if (!S.feed.length) loadFeed(true);
  }
  function close() {
    if (S.busy) return;
    ov.classList.remove('open');
    document.body.style.overflow = '';
    stopAudition();
  }

  function render() {
    renderSteps();
    var b = $('bnBody');
    if (S.step === 1) b.innerHTML = viewPick();
    else if (S.step === 2) b.innerHTML = viewShape();
    else if (S.step === 3) b.innerHTML = viewReview();
    else if (S.step === 5) b.innerHTML = viewPack();
    else b.innerHTML = viewAudio();
    fillVoicePickers();
  }

  // ============================================================
  // ① الأخبار: أحدث الأخبار، بحث، قسم، عرض أقدم، لصق رابط، أخبار اليوم
  // ============================================================
  function sectionOptions(sel) {
    var o = '<option value="">كل الأقسام</option>';
    Object.keys(A.ARTICLE_SECTIONS).forEach(function (k) {
      o += '<option value="' + esc(k) + '"' + (sel === k ? ' selected' : '') + '>' + esc(A.ARTICLE_SECTIONS[k]) + '</option>';
    });
    return o;
  }
  function viewPick() {
    var picked = S.picked.map(function (p, i) {
      return '<div class="bn-item sel" data-i="' + i + '" style="cursor:default">' +
        '<b style="width:18px;text-align:center">' + (i + 1) + '</b>' +
        (p.thumb ? '<img src="' + esc(p.thumb) + '" alt="">' : '') +
        '<div class="t">' + esc(p.title) + '</div>' +
        '<button type="button" class="bn-mini" data-up="' + i + '" title="أعلى"' + (i ? '' : ' disabled') + '>▲</button>' +
        '<button type="button" class="bn-mini" data-down="' + i + '" title="أسفل"' + (i < S.picked.length - 1 ? '' : ' disabled') + '>▼</button>' +
        '<button type="button" class="bn-mini" data-del="' + i + '" title="إزالة من النشرة">✕</button></div>';
    }).join('') || '<div style="font-size:12px;color:#999;line-height:1.8">لم تختر أي خبر بعد. اضغط على الأخبار في القائمة لتضيفها هنا بالترتيب.</div>';
    var list = S.feed.map(function (f, i) {
      var on = S.picked.some(function (p) { return p.path === f.path; });
      return '<div class="bn-item' + (on ? ' sel' : '') + '" data-f="' + i + '">' +
        (f.thumb ? '<img src="' + esc(f.thumb) + '" alt="" loading="lazy">' : '<img alt="">') +
        '<div class="t">' + esc(f.title) + '<div class="m">' + (f.section ? '<span class="bn-chip' + (f.section === 'عاجل' ? ' red' : '') + '">' + esc(f.section) + '</span>' : '') +
        esc(f.dateText) + '</div></div>' + (on ? '<span class="bn-ok">✓</span>' : '') + '</div>';
    }).join('');
    return '' +
      '<div class="bn-cols">' +
        '<div class="bn-panel"><h3>أخبار الموقع</h3>' +
          '<div class="bn-row"><input type="search" id="bnQ" placeholder="ابحث في الموقع…" value="' + esc(S.q || '') + '" style="flex:1;min-width:140px">' +
            '<select id="bnSec" style="width:auto">' + sectionOptions(S.sec || '') + '</select>' +
            '<button type="button" class="bn-mini" id="bnSearch">🔍 بحث</button></div>' +
          '<div class="bn-list" id="bnFeed">' + (list || '<div style="font-size:12px;color:#999">' + (S.feedBusy ? '⏳ جاري جلب الأخبار…' : 'لا نتائج.') + '</div>') + '</div>' +
          '<div class="bn-row" style="margin-top:8px;margin-bottom:0">' +
            '<button type="button" class="bn-mini" id="bnMore"' + (S.feedStart + S.feed.length > S.feedTotal ? ' disabled' : '') + '>⬇️ عرض أقدم</button>' +
            '<button type="button" class="bn-mini" id="bnToday" title="يختار أخبار اليوم المعروضة في القائمة (حتى 10)">📅 أخبار اليوم</button>' +
            '<span style="font-size:11px;color:#999">' + (S.feedTotal ? S.feed.length + ' من ' + S.feedTotal : '') + '</span></div>' +
        '</div>' +
        '<div class="bn-panel"><h3>النشرة (' + S.picked.length + ' من ' + MAX_STORIES + ') — بالترتيب</h3>' +
          '<div class="bn-list" id="bnPicked">' + picked + '</div>' +
          '<div class="bn-row" style="margin-top:10px;margin-bottom:0"><input type="text" id="bnLink" dir="ltr" placeholder="أو الصق رابط خبر من الموقع" style="flex:1;min-width:150px" autocomplete="off" spellcheck="false">' +
            '<button type="button" class="bn-mini" id="bnAddLink">➕ إضافة</button></div>' +
          (S.picked.length ? '<div class="bn-row" style="margin-top:8px;margin-bottom:0"><button type="button" class="bn-mini" id="bnClear">🗑️ إفراغ القائمة</button></div>' : '') +
        '</div>' +
      '</div>';
  }

  function entryInfo(e) {
    var link = ((e.link || []).find(function (l) { return l.rel === 'alternate'; }) || {}).href || '';
    var labels = (e.category || []).map(function (c) { return c.term; });
    var code = Object.keys(A.ARTICLE_SECTIONS).find(function (k) { return labels.indexOf(k) > -1; });
    var pub = new Date((e.published && e.published.$t) || 0);
    var thumb = e.media$thumbnail && e.media$thumbnail.url ? e.media$thumbnail.url.replace(/\/s72-c\//, '/w320-h180-c/') : '';
    return {
      path: A.articlePath(link), link: link, title: A.articleCleanText(e.title && e.title.$t), thumb: thumb,
      section: code ? A.ARTICLE_SECTIONS[code] : '', date: pub,
      dateText: isNaN(pub) ? '' : pub.toLocaleString('ar-SY-u-nu-latn', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    };
  }

  function loadFeed(reset) {
    if (S.feedBusy) return;
    S.feedBusy = true;
    if (reset) { S.feed = []; S.feedStart = 1; S.feedTotal = 0; }
    if (S.step === 1) render();
    var start = reset ? 1 : S.feedStart + S.feed.length;
    var url = A.ARTICLE_HOST + '/feeds/posts/summary' + (S.sec ? '/-/' + encodeURIComponent(S.sec) : '') +
      '?alt=json-in-script&max-results=20&orderby=published&start-index=' + start + (S.q ? '&q=' + encodeURIComponent(S.q) : '');
    A.articleJsonp(url, 20000).then(function (d) {
      var f = d && d.feed;
      S.feedTotal = f && f.openSearch$totalResults ? +f.openSearch$totalResults.$t : 0;
      ((f && f.entry) || []).forEach(function (e) {
        var x = entryInfo(e);
        if (x.path && !S.feed.some(function (y) { return y.path === x.path; })) S.feed.push(x);
      });
      if (reset) S.feedStart = 1;
    }).catch(function (e) {
      say('❌ ' + (e && e.message || e), 'err');
    }).then(function () {
      S.feedBusy = false;
      if (S.step === 1) render();
    });
  }

  function pickToggle(f) {
    var i = S.picked.findIndex(function (p) { return p.path === f.path; });
    if (i > -1) { S.picked.splice(i, 1); return; }
    var max = tpl().single ? 1 : MAX_STORIES;
    if (S.picked.length >= max) { say(tpl().single ? 'قالب «خبر واحد موسّع» لخبر واحد. غيّر القالب من الخطوة ② لنشرة من عدة أخبار.' : 'الحد ' + MAX_STORIES + ' أخبار في النشرة الواحدة.', 'warn'); return; }
    S.picked.push({ path: f.path, link: f.link, title: f.title, thumb: f.thumb, section: f.section });
  }

  $('bnBody').addEventListener('click', function (e) {
    var smp = e.target.closest && e.target.closest('[data-sample]');
    if (smp) {
      var sel = $(smp.getAttribute('data-sample'));
      if (sel && typeof A.playTtsSample === 'function') {
        smp.disabled = true;
        A.playTtsSample(sel.value, function (m, c) { say(m, c === 'var(--green)' ? 'ok' : c === 'var(--accent)' ? 'err' : ''); })
          .then(function () { smp.disabled = false; });
      }
      return;
    }
    var t = e.target, el;
    if (S.step === 1) {
      if ((el = t.closest('[data-f]'))) { pickToggle(S.feed[+el.getAttribute('data-f')]); render(); return; }
      if ((el = t.closest('[data-up]'))) { var i = +el.getAttribute('data-up'); S.picked.splice(i - 1, 0, S.picked.splice(i, 1)[0]); render(); return; }
      if ((el = t.closest('[data-down]'))) { var j = +el.getAttribute('data-down'); S.picked.splice(j + 1, 0, S.picked.splice(j, 1)[0]); render(); return; }
      if ((el = t.closest('[data-del]'))) { S.picked.splice(+el.getAttribute('data-del'), 1); render(); return; }
      if (t.id === 'bnSearch') { S.q = $('bnQ').value.trim(); S.sec = $('bnSec').value; loadFeed(true); return; }
      if (t.id === 'bnMore') { loadFeed(false); return; }
      if (t.id === 'bnClear') { S.picked = []; render(); return; }
      if (t.id === 'bnAddLink') { addByLink(); return; }
      if (t.id === 'bnToday') {
        var today = new Date().toDateString(), n = 0;
        S.feed.forEach(function (f) {
          if (f.date.toDateString() === today && S.picked.length < MAX_STORIES && !S.picked.some(function (p) { return p.path === f.path; })) { pickToggle(f); n++; }
        });
        say(n ? 'أُضيف ' + n + ' من أخبار اليوم. رتّبها بالأسهم ▲▼.' : 'لا أخبار جديدة من اليوم في القائمة المعروضة.', n ? 'ok' : 'warn');
        render(); return;
      }
    }
    if (S.step === 2) {
      if ((el = t.closest('[data-tpl]'))) {
        if (el.getAttribute('data-tpl') === S.prefs.tpl) return;
        var work = S.picked.filter(function (p) { return p.voice || p.edited; }).length;
        if (work && !confirm('تغيير القالب يعيد نصوص المراجعة إلى نص الخبر الأصلي ويمسح الأصوات المولّدة (' + work + ' أخبار فيها عمل). متابعة؟')) return;
        S.prefs.tpl = el.getAttribute('data-tpl'); savePrefs();
        if (tpl().single && S.picked.length > 1) say('قالب «خبر واحد موسّع» يستعمل الخبر الأول فقط من قائمتك (' + S.picked.length + ' أخبار).', 'warn');
        resetDrafts(); render(); return;
      }
    }
    if (S.step === 3) onReviewClick(e);
    if (S.step === 4) onAudioClick(e);
    if (S.step === 5) onPackClick(e);
  });
  $('bnBody').addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    if (e.target.id === 'bnQ') { e.preventDefault(); $('bnSearch').click(); }
    if (e.target.id === 'bnLink') { e.preventDefault(); addByLink(); }
  });
  $('bnBody').addEventListener('change', function (e) {
    var t = e.target;
    if (S.step === 1 && t.id === 'bnSec') { S.q = $('bnQ').value.trim(); S.sec = t.value; loadFeed(true); }
    if (t.hasAttribute('data-voice')) { onVoicePick(t); return; }
    if (S.step === 2 && t.hasAttribute('data-opt')) {
      var k = t.getAttribute('data-opt');
      opts()[k] = t.type === 'checkbox' ? t.checked : t.value;
      savePrefs();
      if (k === 'narration') resetVoices();
      render();
    }
    if (S.step === 3) onReviewChange(e);
    if (S.step === 4) onAudioChange(e);
  });
  $('bnBody').addEventListener('input', function (e) { if (S.step === 3) onReviewInput(e); });

  function addByLink() {
    var raw = $('bnLink').value, path = A.articlePath(raw);
    if (!path) { say('⚠️ الصق رابط خبر من syria24.news بالشكل https://www.syria24.news/2026/12/....html', 'warn'); return; }
    if (S.picked.some(function (p) { return p.path === path; })) { say('هذا الخبر في النشرة أصلاً.', 'warn'); return; }
    say('⏳ جاري جلب الخبر…');
    A.articleJsonp(A.ARTICLE_HOST + '/feeds/posts/default?alt=json-in-script&max-results=1&path=' + encodeURIComponent(path)).then(function (d) {
      var e = d && d.feed && d.feed.entry && d.feed.entry[0];
      var x = e && entryInfo(e);
      if (!x || x.path !== path) throw new Error('لم أجد خبراً منشوراً بهذا الرابط.');
      var before = S.picked.length;
      pickToggle(x);
      if (S.picked.length > before) { S.picked[S.picked.length - 1].entry = e; say('✅ أضيف: ' + x.title, 'ok'); }
      render();
    }).catch(function (e) { say('❌ ' + (e && e.message || e), 'err'); });
  }

  // ============================================================
  // ② الشكل: القالب والمقاس والمفاتيح
  // ============================================================
  function optRow(key, title, sub) {
    return '<div class="bn-opt"><input type="checkbox" id="bnO_' + key + '" data-opt="' + key + '"' + (opts()[key] ? ' checked' : '') + '>' +
      '<label for="bnO_' + key + '">' + title + (sub ? '<small>' + sub + '</small>' : '') + '</label></div>';
  }
  function viewShape() {
    var o = opts();
    var tpls = Object.keys(TEMPLATES).map(function (k) {
      return '<button type="button" class="bn-tpl' + (S.prefs.tpl === k ? ' on' : '') + '" data-tpl="' + k + '"><b>' + TEMPLATES[k].name + '</b><span>' + TEMPLATES[k].hint + '</span></button>';
    }).join('');
    var n = tpl().single ? Math.min(1, S.picked.length) : S.picked.length;
    var est = estimateSeconds(n);
    return '<div class="bn-tpls">' + tpls + '</div>' +
      '<div class="bn-cols"><div class="bn-panel"><h3>ما يظهر في الفيديو (يُحفظ لهذا القالب)</h3>' +
        '<div class="bn-opt"><label for="bnO_typeBadge">🏷️ شارة القسم (سياسي، اقتصاد، عاجل…)<small>في الزاوية — من قسم الخبر في الموقع</small></label>' +
          '<select id="bnO_typeBadge" data-opt="typeBadge" style="width:auto">' +
            '<option value="first"' + (o.typeBadge === 'first' ? ' selected' : '') + '>أول لقطة من كل خبر</option>' +
            '<option value="all"' + (o.typeBadge === 'all' ? ' selected' : '') + '>كل اللقطات</option>' +
            '<option value="none"' + (o.typeBadge === 'none' ? ' selected' : '') + '>لا تظهر</option></select></div>' +
        optRow('locBadge', '📍 شارة المكان', 'من أول سطر في الخبر («دمشق – …») إن وُجد') +
        optRow('ticker', '📰 عناوين الأخبار في الشريط', 'شريط أسفل الفيديو بعناوين أخبار النشرة') +
        (o.ticker ? '<div class="bn-opt"><label for="bnO_tickerDir">↔️ اتجاه حركة الشريط<small>يتغير بعد الإنشاء من تبويب الطبقات ← شريط الأخبار</small></label>' +
          '<select id="bnO_tickerDir" data-opt="tickerDir" style="width:auto">' +
            '<option value="ltr"' + (o.tickerDir !== 'rtl' ? ' selected' : '') + '>➡ من اليسار لليمين</option>' +
            '<option value="rtl"' + (o.tickerDir === 'rtl' ? ' selected' : '') + '>⬅ من اليمين لليسار</option></select></div>' : '') +
        optRow('narration', '🎙️ تعليق صوتي لكل خبر', 'بصوت Gemini، ومدة كل خبر تتبع طول تعليقه') +
        (o.narration ? voicePicker('bnO_voice') : '') +
        optRow('subtitles', '💬 ترجمة نصية من التعليق', 'يُكتب التعليق على الشاشة بتوقيته، ويمكن تنزيله SRT') +
        (o.subtitles ? optRow('wordHi', '🟩 إبراز الكلمة المنطوقة', 'تتلوّن الكلمة التي تُقال الآن، كترجمات الريلز وتيك توك') : '') +
        optRow('hideMarks', '🧽 إخفاء شعار الموقع والرابط المطبوعين على الصور', 'صور الموقع عليها شعار «سوريا 24» ورابط الموقع؛ تُمسح من نسخة الفيديو فقط، والفيديو يضع شعاره هو') +
        optRow('sectionColor', '🎨 شارة القسم بلون قسمها في الموقع', 'الاقتصاد بلونه، والرياضة بلونها، والعاجل أحمر') +
        '<h3 style="margin-top:14px">🎬 الإخراج</h3>' +
        optRow('introCard', '🎺 بطاقة الافتتاح', '«' + brandName() + '» والتاريخ وعدد الأخبار، 3.5 ثوانٍ') +
        optRow('progress', '▬ شريط التقدّم المقسّم', 'أعلى الفيديو: قطعة لكل خبر تمتلئ بلون قسمه') +
        optRow('counter', '🔢 العدّاد «2 من 5»', 'يظهر ثانيتين في أول كل خبر') +
        optRow('ratesCard', '💱 فقرة أسعار الصرف والطقس', 'الدولار واليورو والليرة التركية في السوق، وطقس دمشق غداً — من ملفات الموقع نفسها') +
        optRow('endCard', '🏁 بطاقة الختام', 'أبرز العناوين و«التفاصيل على syria24.news»') +
      '</div><div class="bn-panel"><h3>المقاس</h3>' +
        '<select data-opt="size" style="width:100%;margin-bottom:12px">' +
          '<option value="fhd"' + (o.size === 'fhd' ? ' selected' : '') + '>أفقي 16:9 — يوتيوب وفيسبوك (1920×1080)</option>' +
          '<option value="reels"' + (o.size === 'reels' ? ' selected' : '') + '>عمودي 9:16 — ريلز وتيك توك وشورتس</option>' +
          '<option value="square"' + (o.size === 'square' ? ' selected' : '') + '>مربع 1:1 — إنستغرام</option>' +
          '<option value="keep"' + (o.size === 'keep' ? ' selected' : '') + '>كما هو الآن في الاستوديو</option></select>' +
        '<h3>المدة المتوقعة</h3><div style="font-size:13px;line-height:1.8">' + n + ' أخبار × ' + tpl().slides + ' لقطة ≈ <b>' + fmtDur(est) + '</b>' +
        '<div style="font-size:11.5px;color:#999">مع التعليق الصوتي تتبع المدة طول التعليق فعلاً. يوتيوب شورتس حتى 3 دقائق، والريلز يُفضّل أقل من 90 ثانية.</div></div>' +
        '<div style="font-size:11.5px;color:#999;line-height:1.8;margin-top:10px">الألوان والخطوط والشعار والشريط تأتي من إعدادات الاستوديو نفسها (والقالب المحفوظ فيه إن اخترته). تُعدَّل بعد الإنشاء كأي مشروع.</div>' +
      '</div></div>';
  }
  // v7.6: من يقرأ التعليق — نفس اختيار «نبرة الصوت» في تبويب الصوت، مع عينة
  function curVoice() { return ($('ttsVoice') || {}).value || 'Kore'; }
  function voicePicker(id) {
    return '<div class="bn-opt"><label for="' + id + '">🗣️ من يقرأ التعليق<small>⭐ الأنسب للأخبار. العينة طلب قصير واحد لكل صوت</small></label>' +
      '<span style="display:flex;gap:6px;align-items:center"><select id="' + id + '" data-voice="1" style="width:auto"></select>' +
      '<button type="button" class="bn-mini" data-sample="' + id + '" title="سماع عينة">▶</button></span></div>';
  }
  function fillVoicePickers() {
    document.querySelectorAll('#bnBody select[data-voice]').forEach(function (sel) {
      if (typeof A.fillVoiceSelect === 'function') A.fillVoiceSelect(sel, curVoice());
    });
  }
  function onVoicePick(sel) {
    if (typeof A.setTtsVoice === 'function') A.setTtsVoice(sel.value);
    var had = stories().some(function (p) { return p.voice && p.voiceName && p.voiceName !== sel.value; });
    if (had) { resetVoices(); say('🗣️ تغيّر الصوت إلى ' + sel.value + '. ولّد التعليق من جديد في الخطوة ④.', 'warn'); }
    render();
  }
  function fmtDur(s) { s = Math.round(s); return s >= 60 ? Math.floor(s / 60) + ' د ' + (s % 60) + ' ث' : s + ' ثانية'; }
  function estimateSeconds(n) {
    var per = { brief: 7, bulletin: 13, deep: 30 }[S.prefs.tpl] || 12, o = opts();
    return n * per + (o.introCard ? 3.5 : 0) + (o.ratesCard ? 6 : 0) + (o.endCard ? 5 : 0);
  }
  function brandName() { return S.prefs.tpl === 'brief' ? 'موجز سوريا 24' : S.prefs.tpl === 'deep' ? 'سوريا 24' : 'نشرة سوريا 24'; }

  // ============================================================
  // ③ المراجعة: بطاقة لكل خبر — نصوص اللقطات، صورها، نص التعليق، التحذيرات
  // ============================================================
  function stories() {
    return tpl().single ? S.picked.slice(0, 1) : S.picked;
  }
  function resetDrafts() { S.picked.forEach(function (p) { p.slides = null; p.narration = null; p.voice = null; p.edited = false; }); }
  function resetVoices() { S.picked.forEach(function (p) { p.voice = null; }); }

  function slideCount(a) {
    var want = tpl().slides;
    if (S.prefs.tpl === 'deep') want = Math.max(4, Math.min(6, a.images.length || 4));
    return Math.max(1, Math.min(want, a.sentences.length + 1));
  }
  function cutWords(text, max) {
    var w = String(text || '').split(/\s+/).filter(Boolean);
    if (w.length <= max) return w.join(' ');
    var out = w.slice(0, max).join(' ');
    var dot = Math.max(out.lastIndexOf('.'), out.lastIndexOf('،'));
    return (dot > out.length * 0.5 ? out.slice(0, dot) : out).replace(/[،,]$/, '') + '.';
  }
  function defaultDraft(p) {
    var a = p.art, n = slideCount(a);
    // لقطة: العنوان ثم أهم الجمل؛ الصور بالترتيب وتتكرر إن قلّت
    p.slides = [a.title].concat(a.sentences.slice(0, n - 1)).map(function (t, i) {
      return { text: t, img: a.images.length ? i % a.images.length : -1 };
    });
    var body = a.title.replace(/[.!؟?]*$/, '') + '. ' + a.sentences.join(' ');
    p.narration = cutWords(body, tpl().words);
    p.voice = null;
  }

  var reviewLoading = false;
  function prepareReview() {
    stories().forEach(function (p) { if (p.art && !p.err && !p.slides) defaultDraft(p); });
    var list = stories().filter(function (p) { return !p.art && !p.err; });
    if (!list.length || reviewLoading) { render(); return; }
    reviewLoading = true; S.busy = true; render();
    var i = 0;
    (function next() {
      if (i >= list.length) { reviewLoading = false; S.busy = false; render(); return; }
      var p = list[i++];
      say('⏳ جلب الخبر ' + i + ' من ' + list.length + ': ' + p.title);
      var got = p.entry ? Promise.resolve({ feed: { entry: [p.entry] } })
        : A.articleJsonp(A.ARTICLE_HOST + '/feeds/posts/default?alt=json-in-script&max-results=1&path=' + encodeURIComponent(p.path));
      got.then(function (d) {
        var e = d && d.feed && d.feed.entry && d.feed.entry[0];
        var link = e && ((e.link || []).find(function (l) { return l.rel === 'alternate'; }) || {}).href;
        if (!e || A.articlePath(link) !== p.path) throw new Error('لم أجد الخبر في الموقع (حُذف أو صار مسودة؟).');
        p.art = A.articleParse(e);
        if (!p.art.images.length) p.err = 'الخبر بلا صور صالحة، فلن يدخل النشرة. أضف له صورة في الموقع أو احذفه من القائمة.';
        else defaultDraft(p);
      }).catch(function (e) {
        p.err = (e && e.message) || String(e);
      }).then(next);
    })();
  }

  function viewReview() {
    if (reviewLoading) return '<div style="padding:30px;text-align:center;font-size:13px">⏳ جاري جلب الأخبار من الموقع…</div>';
    var list = stories();
    var cards = list.map(function (p, si) {
      var head = '<div class="bn-card-h"><span class="n">' + (si + 1) + '</span><div class="t">' + esc(p.title) +
        (p.art && p.art.section ? ' <span class="bn-chip' + (p.art.section === 'عاجل' ? ' red' : '') + '">' + esc(p.art.section) + '</span>' : '') +
        (p.art && p.art.location ? ' <span class="bn-chip">📍 ' + esc(p.art.location) + '</span>' : '') + '</div>' +
        '<a class="bn-mini" href="' + esc(p.link || A.ARTICLE_HOST + p.path) + '" target="_blank" rel="noopener">فتح الخبر ↗</a></div>';
      if (p.err) return '<div class="bn-card bad">' + head + '<div class="bn-card-b bn-err">❌ ' + esc(p.err) + '</div></div>';
      if (!p.slides) return '<div class="bn-card">' + head + '<div class="bn-card-b">⏳</div></div>';
      var a = p.art;
      var slides = p.slides.map(function (s, k) {
        var src = s.img > -1 ? a.images[s.img].replace('/s1600/', '/w320-h180-c/') : '';
        return '<div class="bn-slide"><img src="' + esc(src) + '" alt="" data-cyc="' + si + ':' + k + '" title="اضغط لتبديل الصورة (' + a.images.length + ' في الخبر)">' +
          '<textarea data-st="' + si + ':' + k + '" rows="2" maxlength="180">' + esc(s.text) + '</textarea>' +
          (p.slides.length > 1 ? '<button type="button" class="bn-mini" data-rmslide="' + si + ':' + k + '" title="حذف اللقطة">✕</button>' : '') + '</div>';
      }).join('');
      var warns = [];
      if (a.images.length === 1 && p.slides.length > 1) warns.push('صورة واحدة في الخبر: تتكرر في لقطاته بحركة كاميرا مختلفة.');
      a.notes.forEach(function (n) { warns.push(n); });
      p.slides.forEach(function (s, k) { if (s.text.length > 150) warns.push('نص اللقطة ' + (k + 1) + ' طويل (' + s.text.length + ' حرفاً): الأفضل أقل من 120.'); });
      var o = opts(), vline = '';
      if (o.narration) {
        var wc = p.narration.split(/\s+/).filter(Boolean).length;
        vline = '<div style="margin-top:6px"><div style="font-size:12px;margin-bottom:4px">🎙️ نص التعليق الصوتي (' + wc + ' كلمة ≈ ' + Math.round(wc / 2.3) + ' ثانية)' +
          (p.voice ? ' <span class="bn-ok">— ✓ الصوت جاهز (' + p.voice.duration.toFixed(1) + ' ث)</span>' : '') + '</div>' +
          '<textarea data-nar="' + si + '" rows="3">' + esc(p.narration) + '</textarea></div>';
      }
      return '<div class="bn-card">' + head + '<div class="bn-card-b">' + slides +
        (p.slides.length < 6 && a.sentences.length >= p.slides.length ? '<button type="button" class="bn-mini" data-addslide="' + si + '">➕ لقطة</button>' : '') +
        vline + (warns.length ? '<div class="bn-warn">⚠️ ' + warns.map(esc).join('<br>⚠️ ') + '</div>' : '') + '</div></div>';
    }).join('');
    var okN = list.filter(function (p) { return p.slides && !p.err; }).length;
    return '<div class="bn-row"><button type="button" class="btn btn-secondary btn-sm" id="bnAI">✨ صياغة النصوص بـGemini (كل الأخبار)</button>' +
      '<button type="button" class="bn-mini" id="bnResetTexts" title="يرجع نصوص جمل الخبر الأصلية">↺ نصوص الخبر الأصلية</button>' +
      '<span style="font-size:11.5px;color:#999">' + okN + ' من ' + list.length + ' أخبار جاهزة. الصياغة بـGemini اختيارية: نص قصير لكل لقطة وتعليق مناسب للمدة، من نص الخبر فقط.</span></div>' + cards;
  }

  function parseRef(v) { var x = String(v).split(':'); return [+x[0], +x[1]]; }
  function onReviewClick(e) {
    var t = e.target, el, r, p;
    if ((el = t.closest('[data-cyc]'))) {
      r = parseRef(el.getAttribute('data-cyc')); p = stories()[r[0]];
      var s = p.slides[r[1]];
      s.img = (s.img + 1) % p.art.images.length;
      el.src = p.art.images[s.img].replace('/s1600/', '/w320-h180-c/');
      return;
    }
    if ((el = t.closest('[data-rmslide]'))) { r = parseRef(el.getAttribute('data-rmslide')); stories()[r[0]].slides.splice(r[1], 1); render(); return; }
    if ((el = t.closest('[data-addslide]'))) {
      p = stories()[+el.getAttribute('data-addslide')];
      var k = p.slides.length;
      p.slides.push({ text: p.art.sentences[k - 1] || p.art.title, img: k % p.art.images.length });
      render(); return;
    }
    if (t.id === 'bnResetTexts') { stories().forEach(function (q) { if (q.art && !q.err) defaultDraft(q); }); render(); return; }
    if (t.id === 'bnAI') aiAll();
  }
  function onReviewInput(e) {
    var t = e.target, r;
    if (t.hasAttribute('data-st')) { r = parseRef(t.getAttribute('data-st')); stories()[r[0]].slides[r[1]].text = t.value; stories()[r[0]].edited = true; }
    if (t.hasAttribute('data-nar')) { var p = stories()[+t.getAttribute('data-nar')]; p.narration = t.value; p.voice = null; p.edited = true; }
  }
  function onReviewChange() {}

  // طلب واحد لكل الأخبار: نصوص اللقطات + تعليق لكل خبر (JSON) — أي خلل ⇒ تبقى نصوص الخبر الأصلية
  function aiAll() {
    var list = stories().filter(function (p) { return p.slides && !p.err; });
    if (!list.length) return;
    var words = tpl().words;
    var prompt = 'أنت محرر نشرة فيديو في موقع «سوريا 24» الإخباري. لكل خبر أدناه، ومن نصه فقط بلا أي معلومة من خارجه، اكتب:\n' +
      '- slides: نصوص قصيرة للقطات بالعدد المطلوب، كل نص جملة واحدة لا تزيد على 90 حرفاً، الأول عنوان واضح للخبر والبقية أهم وقائعه بالترتيب.\n' +
      '- narration: تعليق صوتي بالعربية الفصحى الإخبارية من نحو ' + words + ' كلمة، يبدأ بالخبر مباشرة بلا تحية ولا «إليكم».\n' +
      'بلا رموز تعبيرية ولا ترقيم ولا علامات تنصيص زائدة. أرجع JSON فقط: مصفوفة بالترتيب نفسه، كل عنصر {"slides":[...],"narration":"..."}.\n\n' +
      list.map(function (p, i) {
        return '### الخبر ' + (i + 1) + ' — عدد اللقطات المطلوب: ' + p.slides.length + '\nالعنوان: ' + p.art.title +
          (p.art.location ? '\nالمكان: ' + p.art.location : '') + '\nالنص: ' + p.art.paras.join('\n').slice(0, 3000);
      }).join('\n\n');
    S.busy = true; renderSteps();
    say('✨ Gemini يصوغ نصوص ' + list.length + ' أخبار…');
    A.callGeminiAPI(A.getModel('geminiTextModel', 's24_gemini_text_model', A.GEMINI_TEXT_MODEL_DEFAULT),
      { contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } })
      .then(function (data) {
        var raw = A.geminiText(data).replace(/^\s*```(?:json)?/i, '').replace(/```\s*$/, '').trim();
        var j = JSON.parse(raw);
        if (!Array.isArray(j)) j = j.stories || j.items || [];
        var done = 0;
        list.forEach(function (p, i) {
          var x = j[i];
          if (!x) return;
          var sl = (Array.isArray(x.slides) ? x.slides : []).map(A.articleCleanText).filter(Boolean);
          if (sl.length) {
            p.slides = p.slides.map(function (s, k) { return { text: sl[k] || s.text, img: s.img }; });
            done++;
          }
          var nar = A.articleCleanText(x.narration || '');
          if (nar) { p.narration = nar; p.voice = null; }
          p.edited = true;
        });
        say(done ? '✅ صاغ Gemini نصوص ' + done + ' أخبار. راجعها وعدّل ما تريد.' : '⚠️ ردّ Gemini ناقص — بقيت نصوص الخبر الأصلية.', done ? 'ok' : 'warn');
      })
      .catch(function (e) { say('❌ تعذّرت الصياغة: ' + (e && e.message || e) + ' — بقيت نصوص الخبر الأصلية.', 'err'); })
      .then(function () { S.busy = false; render(); });
  }

  // ============================================================
  // ④ الصوت: المكتبة الصوتية (Drive عبر البوابة) أو ملفات من الجهاز، والتعليق لكل خبر
  // ============================================================
  var SLOTS = [
    { k: 'intro',      name: '🎺 البداية',  hint: 'تحت أول خبر، وتنخفض حين يبدأ التعليق' },
    { k: 'separator',  name: '🔔 الفاصل',   hint: 'بين خبر وآخر' },
    { k: 'outro',      name: '🏁 الختام',   hint: 'في آخر النشرة' },
    { k: 'background', name: '🎵 الخلفية',  hint: 'موسيقى هادئة تحت كل النشرة' }
  ];
  function gateway(fn, args, ms) {
    var c = typeof A.toolsLink === 'function' ? A.toolsLink() : null;
    if (!c) return Promise.reject(new Error('الاستوديو غير مربوط بخادم اللوحة. افتحه مرة من مربعه في اللوحة المركزية.'));
    var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, ms || 60000);
    return fetch(c.url, { method: 'POST', signal: ctl.signal, body: JSON.stringify({ key: c.key, fn: fn, args: args || [] }) })
      .then(function (r) { return r.json(); })
      .catch(function (e) { throw new Error(e && e.name === 'AbortError' ? 'لا ردّ من خادم اللوحة.' : 'تعذّر الاتصال بخادم اللوحة.'); })
      .then(function (d) {
        clearTimeout(timer);
        if (!d || !d.ok) throw new Error((d && d.err) || 'ردّ غير مفهوم من خادم اللوحة.');
        return d.val;
      });
  }
  function loadLibrary(force) {
    if ((S.lib && !force) || S.libBusy) return;
    S.libBusy = true; S.libErr = '';
    gateway('st_audioList', [], 30000).then(function (v) {
      S.lib = Array.isArray(v) ? v : [];
    }).catch(function (e) {
      S.lib = [];
      S.libErr = /غير مسموحة/.test(e.message) ? 'المكتبة الصوتية لم تُفعَّل في اللوحة بعد (ملف Bulletin.gs). اختر ملفات من جهازك مؤقتاً.' : e.message;
    }).then(function () { S.libBusy = false; if (S.step === 4) render(); });
  }
  function slotOptions(k) {
    var cur = S.audioIds[k] || '';
    var o = '<option value="">— بلا —</option>';
    (S.lib || []).filter(function (f) { return f.kind === k; }).forEach(function (f) {
      o += '<option value="' + esc(f.id) + '"' + (cur === f.id ? ' selected' : '') + '>' + esc(f.title || f.name) + (f.dur ? ' (' + Math.round(f.dur) + ' ث)' : '') + '</option>';
    });
    var a = S.audio[k];
    if (a && a.local) o += '<option value="local" selected>📁 ' + esc(a.name) + '</option>';
    o += '<option value="pick">📁 من جهازي…</option>';
    return o;
  }
  function viewAudio() {
    var list = stories().filter(function (p) { return p.slides && !p.err; });
    var o = opts();
    var voiced = list.filter(function (p) { return p.voice; }).length;
    var lib = SLOTS.map(function (s) {
      return '<div class="bn-audio"><div style="font-size:13px">' + s.name + '<div style="font-size:10.5px;color:#999">' + s.hint + '</div></div>' +
        '<select data-slot="' + s.k + '">' + slotOptions(s.k) + '</select>' +
        '<button type="button" class="bn-mini" data-play="' + s.k + '" title="' + (auditionKey === s.k ? 'إيقاف' : 'استماع') + '">' + (auditionKey === s.k ? '■' : '▶') + '</button>' +
        (S.audioIds[s.k] && !(S.audio[s.k] && S.audio[s.k].local) ? '<button type="button" class="bn-mini" data-rmlib="' + s.k + '" title="حذف هذا المقطع من المكتبة (إلى سلة Drive)">🗑️</button>' : '<span></span>') + '</div>';
    }).join('');
    var libNote = S.libBusy ? '⏳ جاري جلب المكتبة الصوتية من Drive…'
      : S.libErr ? '⚠️ ' + esc(S.libErr)
      : (S.lib && !S.lib.length) ? 'المكتبة الصوتية في Drive فارغة. اضغط «📥 استيراد المكتبة إلى Drive» مرة واحدة (' + LIBRARY.length + ' مقطعاً مجانياً مفحوصاً).' : '';
    return '<div class="bn-cols"><div class="bn-panel"><h3>🎙️ التعليق الصوتي</h3>' +
        (o.narration
          ? '<div style="font-size:12.5px;line-height:1.8;margin-bottom:8px">' + voiced + ' من ' + list.length + ' أخبار لها صوت جاهز.</div>' + voicePicker('bnA_voice') +
            '<button type="button" class="btn btn-secondary btn-sm" id="bnTTS"' + (voiced === list.length ? ' disabled' : '') + '>🎙️ توليد التعليق لكل الأخبار</button>' +
            '<div id="bnTTSList" style="font-size:12px;line-height:1.9;margin-top:8px">' + list.map(function (p, i) {
              return (i + 1) + '. ' + esc(p.title.slice(0, 60)) + ' — ' + (p.voice ? '<span class="bn-ok">✓ ' + p.voice.duration.toFixed(1) + ' ث</span>' : p.voiceErr ? '<span class="bn-err">' + esc(p.voiceErr) + '</span>' : '<span style="color:#999">لم يُولَّد</span>');
            }).join('<br>') + '</div>' +
            '<div style="font-size:11px;color:#999;margin-top:6px;line-height:1.7">طلب Gemini واحد لكل خبر. يمكنك الإنشاء بلا تعليق، فتُحسب المدة من طول النصوص.</div>'
          : '<div style="font-size:12.5px;color:#999">التعليق الصوتي مطفأ في هذا القالب (الخطوة ②).</div>') +
      '</div><div class="bn-panel"><h3>🎵 المكتبة الصوتية</h3>' + lib +
        '<div class="bn-audio"><div style="font-size:13px">🔉 مستوى صوت الموسيقى<div style="font-size:10.5px;color:#999">تنخفض تلقائياً عند الكلام</div></div><input type="range" id="bnBgVol" min="5" max="60" value="' + S.bgVol + '"><span style="font-size:12px">' + S.bgVol + '%</span></div>' +
        (libNote ? '<div class="bn-warn">' + libNote + '</div>' : '') +
        '<div class="bn-row" style="margin-top:8px;margin-bottom:0">' +
          '<button type="button" class="bn-mini" id="bnLibReload">↻ تحديث المكتبة</button>' +
          ((S.lib && !S.libErr) ? '<button type="button" class="bn-mini" id="bnLibImport" title="ينسخ المقاطع المجانية المفحوصة من Pixabay إلى Drive اللوحة. الموجود يُتخطّى، فاضغطه بعد كل تحديث للقائمة">📥 استيراد المكتبة إلى Drive (' + LIBRARY.length + ' مقطعاً)</button>' : '') +
        '</div>' +
        // v7.3: مقاطع من مكتبة يوتيوب الصوتية — تنزّلها أنت من YouTube Studio ثم ترفعها إلى Drive اللوحة
        '<div class="bn-row" style="margin-top:8px;margin-bottom:0">' +
          '<a class="bn-mini" href="https://studio.youtube.com/channel/UC/music" target="_blank" rel="noopener" title="تفتح مكتبة يوتيوب الصوتية في قناتك (YouTube Studio)">🎵 فتح مكتبة يوتيوب</a>' +
          ((S.lib && !S.libErr) ? '<button type="button" class="bn-mini" id="bnUpPick">📁 رفع إلى المكتبة</button>' : '') +
        '</div>' + viewUpload() +
        '<div style="font-size:11px;color:#999;line-height:1.7;margin-top:6px">مقاطع Pixabay اختيرت فقط غير المسجلة في Content ID. ومن مكتبة يوتيوب اختر فلتر «Attribution not required» (لا يحتاج ذكر المصدر)، ويوتيوب يضمن ألا تُطالَب بحقوق. الملفات تبقى في Drive اللوحة ولا تُنشر.</div>' +
      '</div></div>' +
      '<div class="bn-panel" style="margin-top:14px;text-align:center">' +
        '<button type="button" class="btn btn-primary" id="bnCreate" style="min-width:260px">🎬 إنشاء النشرة في الاستوديو</button>' +
        '<div style="font-size:11.5px;color:#999;margin-top:6px;line-height:1.7">تُستبدل عناصر المشروع الحالي (يمكنك التراجع بزر ↶). بعدها راجع المعاينة وصدّر كالمعتاد.</div></div>';
  }

  // نموذج الرفع: يظهر بعد اختيار الملف — النوع والاسم والمصدر
  function viewUpload() {
    var u = S.up;
    if (!u) return '';
    var kinds = SLOTS.map(function (x) { return '<option value="' + x.k + '"' + (u.kind === x.k ? ' selected' : '') + '>' + x.name + '</option>'; }).join('');
    return '<div class="bn-panel" style="margin-top:8px;background:var(--card2)">' +
      '<div style="font-size:12px;margin-bottom:6px">📁 ' + esc(u.file.name) + ' (' + (u.file.size / 1048576).toFixed(1) + ' ميغابايت)</div>' +
      '<div class="bn-row"><select id="bnUpKind" style="width:auto">' + kinds + '</select>' +
        '<input type="text" id="bnUpTitle" maxlength="80" placeholder="اسم يظهر في القائمة" value="' + esc(u.title) + '" style="flex:1;min-width:140px"></div>' +
      '<div class="bn-row"><select id="bnUpSrc" style="flex:1">' +
        '<option value="youtube"' + (u.source === 'youtube' ? ' selected' : '') + '>من مكتبة يوتيوب (لا يحتاج ذكر المصدر)</option>' +
        '<option value="other"' + (u.source === 'other' ? ' selected' : '') + '>مصدر آخر مجاني تأكدت من رخصته</option></select></div>' +
      '<div class="bn-row" style="margin-bottom:0"><button type="button" class="bn-mini" id="bnUpGo">⬆️ رفع</button>' +
        '<button type="button" class="bn-mini" id="bnUpCancel">إلغاء</button></div></div>';
  }
  function uploadToLibrary() {
    var u = S.up;
    u.kind = $('bnUpKind').value; u.title = $('bnUpTitle').value.trim(); u.source = $('bnUpSrc').value;
    if (!u.title) { say('اكتب اسماً للمقطع يظهر في القائمة.', 'warn'); return; }
    S.busy = true; renderSteps(); say('⏳ رفع المقطع إلى Drive اللوحة…');
    var fr = new FileReader();
    fr.onload = function () {
      gateway('st_audioUpload', [u.kind, u.file.name, fr.result, { title: u.title, source: u.source === 'youtube' ? 'YouTube Audio Library' : 'other' }], 180000)
        .then(function (r) {
          S.up = null; S.audioIds[r.kind] = r.id; saveAudioPrefs();
          say((r.dup ? '✅ المقطع موجود في المكتبة من قبل («' + r.title + '»)، فلم يُكرَّر، واختير في قائمة ' : '✅ رُفع «' + r.title + '» واختير في قائمة ') + (SLOTS.find(function (x) { return x.k === r.kind; }) || {}).name + '.', 'ok');
          S.lib = null; loadLibrary(true);
        })
        .catch(function (e) { say('❌ ' + e.message, 'err'); })
        .then(function () { S.busy = false; render(); });
    };
    fr.onerror = function () { S.busy = false; say('❌ تعذّر قراءة الملف.', 'err'); render(); };
    fr.readAsDataURL(u.file);
  }

  var auditionEl = null, auditionKey = '';
  function stopAudition() {
    if (auditionEl) { try { auditionEl.pause(); } catch (e) {} auditionEl = null; }
    auditionKey = '';
    document.querySelectorAll('#bnOverlay [data-play]').forEach(function (b) { b.textContent = '▶'; b.title = 'استماع'; });
  }
  function onAudioClick(e) {
    var t = e.target, el;
    if ((el = t.closest('[data-play]'))) {
      var k = el.getAttribute('data-play');
      if (auditionKey === k) { stopAudition(); say(''); return; }
      stopAudition();
      auditionKey = k;
      say('⏳ تحميل المقطع…');
      slotBuffer(k).then(function (a) {
        if (auditionKey !== k) return;   // ضُغط زر آخر أو الإيقاف أثناء التحميل
        if (!a) { auditionKey = ''; say('اختر مقطعاً أولاً.', 'warn'); return; }
        auditionEl = new Audio(URL.createObjectURL(a.blob));
        auditionEl.onended = function () { stopAudition(); say(''); };
        auditionEl.play();
        var pb = document.querySelector('#bnOverlay [data-play="' + k + '"]');
        if (pb) { pb.textContent = '■'; pb.title = 'إيقاف'; }
        say('▶ ' + a.name + ' — اضغط ■ للإيقاف.', 'ok');
      }).catch(function (x) { if (auditionKey === k) auditionKey = ''; say('❌ ' + x.message, 'err'); });
      return;
    }
    if ((el = t.closest('[data-rmlib]'))) {   // v7.5: حذف مقطع من المكتبة (يذهب إلى سلة Drive، يُستعاد خلال 30 يوماً)
      var rk = el.getAttribute('data-rmlib'), rid = S.audioIds[rk];
      var rf = (S.lib || []).find(function (f) { return f.id === rid; });
      if (!rid || !rf) return;
      if (!confirm('حذف «' + (rf.title || rf.name) + '» من المكتبة الصوتية؟\nيذهب إلى سلة Drive اللوحة، ويمكن استعادته من هناك خلال 30 يوماً.')) return;
      if (auditionKey === rk) stopAudition();
      S.busy = true; renderSteps(); say('⏳ حذف المقطع…');
      gateway('st_audioDelete', [rid], 30000).then(function () {
        delete S.audioIds[rk]; delete libCache[rid]; saveAudioPrefs();
        say('🗑️ حُذف «' + (rf.title || rf.name) + '» من المكتبة (في سلة Drive).', 'ok');
        S.lib = null; loadLibrary(true);
      }).catch(function (x) {
        say(/غير مسموحة/.test(x.message) ? '⚠️ الحذف يحتاج تحديث ملف Bulletin.gs في اللوحة (v7.5).' : '❌ ' + x.message, 'err');
      }).then(function () { S.busy = false; render(); });
      return;
    }
    if (t.id === 'bnLibReload') { S.lib = null; loadLibrary(true); render(); return; }
    if (t.id === 'bnLibImport') { importLibrary(); return; }
    if (t.id === 'bnUpPick') {
      var inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'audio/mpeg,audio/mp3,audio/wav,audio/x-wav,audio/mp4,audio/x-m4a,audio/ogg,.mp3,.wav,.m4a,.ogg';
      inp.onchange = function () {
        var f = inp.files[0];
        if (!f) return;
        if (f.size > 20 * 1048576) { say('الملف أكبر من 20 ميغابايت.', 'warn'); return; }
        S.up = { file: f, kind: 'background', source: 'youtube', title: f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 80) };
        render();
      };
      inp.click();
      return;
    }
    if (t.id === 'bnUpCancel') { S.up = null; render(); return; }
    if (t.id === 'bnUpGo') { uploadToLibrary(); return; }
    if (t.id === 'bnTTS') { ttsAll(); return; }
    if (t.id === 'bnCreate') { create(); }
  }
  function onAudioChange(e) {
    var t = e.target;
    if (t.id === 'bnBgVol') { S.bgVol = +t.value; saveAudioPrefs(); render(); return; }
    if (!t.hasAttribute('data-slot')) return;
    var k = t.getAttribute('data-slot');
    if (auditionKey === k) stopAudition();   // تغيّر المقطع أثناء الاستماع
    if (t.value === 'pick') {
      var inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'audio/*';
      inp.onchange = function () {
        var f = inp.files[0];
        if (f) { S.audio[k] = { local: true, name: f.name, blob: f }; delete S.audioIds[k]; saveAudioPrefs(); }
        render();
      };
      inp.click();
      t.value = S.audioIds[k] || (S.audio[k] && S.audio[k].local ? 'local' : '');
      return;
    }
    if (t.value === 'local') return;
    delete S.audio[k];
    if (t.value) S.audioIds[k] = t.value; else delete S.audioIds[k];
    saveAudioPrefs();
    render();   // يظهر زر الحذف 🗑️ للمقطع المختار
  }
  function saveAudioPrefs() { try { localStorage.setItem(AUDIO_KEY, JSON.stringify({ ids: S.audioIds, bgVol: S.bgVol })); } catch (e) {} }

  var libCache = {};
  function slotBuffer(k) {
    var a = S.audio[k];
    if (a && a.local) return Promise.resolve(a);
    var id = S.audioIds[k];
    if (!id) return Promise.resolve(null);
    if (libCache[id]) return Promise.resolve(libCache[id]);
    return gateway('st_audioGet', [id], 90000).then(function (v) {
      var bin = atob(v.b64), u = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      libCache[id] = { name: v.name, blob: new Blob([u], { type: v.mime || 'audio/mpeg' }) };
      return libCache[id];
    });
  }

  // قائمة المكتبة المفحوصة (18 ديسمبر 2026): روابط ملفات Pixabay الأصلية — الملفات نفسها لا تُرفع إلى GitHub
  var PX = 'https://cdn.pixabay.com/download/audio/';
  var LIBRARY = [
    ['intro', '2026/07/28/audio_007748f5a8.mp3', 'alex-morgan-news-intro-headline-broadcast-open-575875', 'افتتاحية نشرة — Alex Morgan', 'https://pixabay.com/music/-575875/'],
    ['intro', '2026/01/31/audio_0254752d2d.mp3', 'audiodollar-news-intro-news-background-477317', 'مقدمة أخبار — AudioDollar', 'https://pixabay.com/music/-477317/'],
    ['intro', '2025/03/16/audio_a5208c7213.mp3', 'breakzstudios-breaking-news-intro-logo-3-314322', 'عاجل (3) — BreakzStudios', 'https://pixabay.com/music/-314322/'],
    ['intro', '2026/07/24/audio_e2673efae9.mp3', 'jonasblakewood-news-intro-news-intro-music-573472', 'مقدمة أخبار — Jonas Blakewood', 'https://pixabay.com/music/-573472/'],
    ['intro', '2022/01/06/audio_33235d723e.mp3', 'muzaproduction-news-time-intro-13620', 'وقت الأخبار — MuzaProduction', 'https://pixabay.com/music/-13620/'],
    ['separator', '2025/03/16/audio_00eeeae6a6.mp3', 'breakzstudios-breaking-news-intro-logo-314320', 'فاصل عاجل — BreakzStudios', 'https://pixabay.com/music/-314320/'],
    ['separator', '2024/01/13/audio_eebb083797.mp3', 'breakzstudios-news-logo-intro-185794', 'فاصل شعار — BreakzStudios', 'https://pixabay.com/music/-185794/'],
    ['separator', '2025/08/11/audio_b1b09044c1.mp3', 'raspberrymusic-plexus-logonews-ident-388085', 'فاصل Plexus — RaspberryMusic', 'https://pixabay.com/music/-388085/'],
    ['outro', '2025/03/16/audio_343e1b94c7.mp3', 'breakzstudios-breaking-news-intro-logo-2-314321', 'ختام — BreakzStudios', 'https://pixabay.com/music/-314321/'],
    ['background', '2026/11/19/audio_b2fdfbc43e.mp3', 'atlasaudio-breaking-news-639615', 'خلفية أخبار — AtlasAudio', 'https://pixabay.com/music/-639615/'],
    ['background', '2026/10/04/audio_731a75b21c.mp3', 'kulakovka-financial-news-614884', 'خلفية اقتصاد — Kulakovka', 'https://pixabay.com/music/-614884/'],
    ['background', '2026/11/08/audio_5c97b42d5d.mp3', 'apalonbeats-tv-show-introduction-intro-music-633792', 'خلفية برنامج — ApalonBeats', 'https://pixabay.com/music/-633792/'],
    ['background', '2026/11/20/audio_1769183de8.mp3', 'solarflex-tv-show-introduction-intro-music-639945', 'خلفية برنامج — Solarflex', 'https://pixabay.com/music/-639945/'],
    ['background', '2026/09/15/audio_a95a9c869c.mp3', 'monume-tv-show-introduction-intro-603973', 'خلفية هادئة — Monume', 'https://pixabay.com/music/-603973/'],
    ['background', '2026/09/15/audio_9345babe94.mp3', 'monume-news-603976', 'خلفية أخبار — Monume', 'https://pixabay.com/music/-603976/'],
    // الدفعة الثانية (18 ديسمبر 2026، 23:40): 293 مقطعاً إخبارياً فُحصت صفحةً صفحة، 255 مسجّلة في Content ID استُبعدت، وبقي 38
    ['intro', '2021/08/27/audio_006399d690.mp3', '23117649-midnight-tv-show-opening-7739', 'Midnight Tv Show Opening — 23117649', 'https://pixabay.com/music/-7739/'],
    ['intro', '2025/02/02/audio_3edab9e198.mp3', '48442864-podcast-intro-news-politics-296010', 'Podcast Intro News Politics — 48442864', 'https://pixabay.com/music/-296010/'],
    ['intro', '2023/05/29/audio_c7ba1ec61e.mp3', 'amaksi-intro-news-151657', 'Intro News — amaksi', 'https://pixabay.com/music/-151657/'],
    ['intro', '2025/10/14/audio_ac315ba145.mp3', 'lmnt_studio-tv-show-opener-419898', 'Tv Show Opener — lmnt_studio', 'https://pixabay.com/music/-419898/'],
    ['intro', '2025/03/17/audio_351fcb8002.mp3', 'luis_humanoide-breaking-news-intro-2-314475', 'Breaking News Intro 2 — luis_humanoide', 'https://pixabay.com/music/-314475/'],
    ['intro', '2024/10/21/audio_a6af221884.mp3', 'luis_humanoide-breaking-news-intro-253137', 'Breaking News Intro — luis_humanoide', 'https://pixabay.com/music/-253137/'],
    ['intro', '2025/03/19/audio_b7a1cb1f76.mp3', 'luis_humanoide-breaking-news-intro-3-315624', 'Breaking News Intro 3 — luis_humanoide', 'https://pixabay.com/music/-315624/'],
    ['intro', '2024/02/13/audio_09c79970d8.mp3', 'puropixel-sound-of-news-191121', 'Sound Of News — puropixel', 'https://pixabay.com/music/-191121/'],
    ['intro', '2025/08/11/audio_4c7a8a8352.mp3', 'raspberrymusic-devotion-trailer-ident-388145', 'Devotion Trailer Ident — raspberrymusic', 'https://pixabay.com/music/-388145/'],
    ['intro', '2025/08/11/audio_a41ad014b0.mp3', 'raspberrymusic-orion-documentary-ident-388122', 'Orion Documentary Ident — raspberrymusic', 'https://pixabay.com/music/-388122/'],
    ['intro', '2025/08/30/audio_8e6ad96785.mp3', 'raspberrymusic-time-to-move-ident-394366', 'Time To Move Ident — raspberrymusic', 'https://pixabay.com/music/-394366/'],
    ['separator', '2023/11/20/audio_e2f9be96ce.mp3', '20199743-breaking-news-177297', 'Breaking News — 20199743', 'https://pixabay.com/music/-177297/'],
    ['separator', '2023/06/07/audio_3f97473d33.mp3', '35433346-news-modern-logo-152892', 'News Modern Logo — 35433346', 'https://pixabay.com/music/-152892/'],
    ['separator', '2025/03/21/audio_c955b53690.mp3', 'breakzstudios-breaking-news-intro-logo-4-317060', 'Breaking News Intro Logo 4 — breakzstudios', 'https://pixabay.com/music/-317060/'],
    ['separator', '2025/04/01/audio_1ddddeff64.mp3', 'breakzstudios-breaking-news-intro-logo-6-321547', 'Breaking News Intro Logo 6 — breakzstudios', 'https://pixabay.com/music/-321547/'],
    ['separator', '2025/10/09/audio_cd99582c32.mp3', 'raspberrymusic-logo-is-ident-414293', 'Logo Is Ident — raspberrymusic', 'https://pixabay.com/music/-414293/'],
    ['separator', '2025/10/02/audio_4019312159.mp3', 'raspberrymusic-tech-logo-reveal-414307', 'Tech Logo Reveal — raspberrymusic', 'https://pixabay.com/music/-414307/'],
    ['separator', '2020/08/31/audio_05d28dff7a.mp3', 'taureon-clip_06_headlines-796', 'Clip 06 headlines — taureon', 'https://pixabay.com/music/-796/'],
    ['outro', '2025/03/21/audio_e8e6873def.mp3', 'breakzstudios-breaking-news-intro-logo-5-317061', 'Breaking News Intro Logo 5 — breakzstudios', 'https://pixabay.com/music/-317061/'],
    ['outro', '2025/08/30/audio_e39eecd8ae.mp3', 'raspberrymusic-eternity-epic-logo-394365', 'Eternity Epic Logo — raspberrymusic', 'https://pixabay.com/music/-394365/'],
    ['background', '2025/09/27/audio_53f421b33b.mp3', 'alanajordan-breaking-news-411162', 'Breaking News — alanajordan', 'https://pixabay.com/music/-411162/'],
    ['background', '2025/07/30/audio_9681522df2.mp3', 'backgroundmusicmaster-breaking-news-382655', 'Breaking News — backgroundmusicmaster', 'https://pixabay.com/music/-382655/'],
    ['background', '2025/11/04/audio_08f6e449d6.mp3', 'backgroundmusicmaster-news-flash-431356', 'News Flash — backgroundmusicmaster', 'https://pixabay.com/music/-431356/'],
    ['background', '2025/08/16/audio_4d14d819d4.mp3', 'desifreemusic-dynamic-news-opening-theme-390520', 'Dynamic News Opening Theme — desifreemusic', 'https://pixabay.com/music/-390520/'],
    ['background', '2025/08/16/audio_edb79cd101.mp3', 'desifreemusic-energetic-news-intro-390513', 'Energetic News Intro — desifreemusic', 'https://pixabay.com/music/-390513/'],
    ['background', '2025/08/16/audio_9321d789cc.mp3', 'desifreemusic-futuristic-news-intro-theme-390518', 'Futuristic News Intro Theme — desifreemusic', 'https://pixabay.com/music/-390518/'],
    ['background', '2025/08/16/audio_bc9e4be73e.mp3', 'desifreemusic-modern-news-intro-theme-390514', 'Modern News Intro Theme — desifreemusic', 'https://pixabay.com/music/-390514/'],
    ['background', '2025/08/16/audio_d4624a0439.mp3', 'desifreemusic-upbeat-corporate-news-theme-390517', 'Upbeat Corporate News Theme — desifreemusic', 'https://pixabay.com/music/-390517/'],
    ['background', '2025/04/14/audio_9e36d124ff.mp3', 'lazarosv-broadcast-to-the-void-327266', 'Broadcast To The Void — lazarosv', 'https://pixabay.com/music/-327266/'],
    ['background', '2025/05/02/audio_03a6b65bae.mp3', 'marouane_nachid-news-music-2025-335894', 'News Music 2025 — marouane_nachid', 'https://pixabay.com/music/-335894/'],
    ['background', '2021/09/29/audio_c415737cf2.mp3', 'miyagisama-times-ticking-cinematic-urgent-8819', 'Times Ticking Cinematic Urgent — miyagisama', 'https://pixabay.com/music/-8819/'],
    ['background', '2024/10/12/audio_cac822c9b0.mp3', 'oqu-breaking-news-symphony-249980', 'Breaking News Symphony — oqu', 'https://pixabay.com/music/-249980/'],
    ['background', '2025/04/21/audio_521c19e9f4.mp3', 'postadordemusicas-daily-news-theme-330321', 'Daily News Theme — postadordemusicas', 'https://pixabay.com/music/-330321/'],
    ['background', '2025/04/21/audio_2b00d1a49d.mp3', 'postadordemusicas-news-news-news-theme-330337', 'News News News Theme — postadordemusicas', 'https://pixabay.com/music/-330337/'],
    ['background', '2025/04/21/audio_bdaa935456.mp3', 'postadordemusicas-nightly-news-theme-330330', 'Nightly News Theme — postadordemusicas', 'https://pixabay.com/music/-330330/'],
    ['background', '2021/09/13/audio_4a8350381b.mp3', 'skilsel-news-corporate-8307', 'News Corporate — skilsel', 'https://pixabay.com/music/-8307/'],
    ['background', '2025/10/19/audio_c02c71ce9d.mp3', 'soundsbyamelia-modern-news-broadcast-theme-422953', 'Modern News Broadcast Theme — soundsbyamelia', 'https://pixabay.com/music/-422953/'],
    ['background', '2023/11/22/audio_1392ba65c0.mp3', 'uniquecreativeaudio-against-the-clock-177815', 'Against The Clock — uniquecreativeaudio', 'https://pixabay.com/music/-177815/']
  ];
  function importLibrary() {
    if (!confirm('ينسخ خادم اللوحة ' + LIBRARY.length + ' مقطعاً من Pixabay إلى مجلد S24News_Audio في Drive اللوحة (الموجود منها يُتخطّى). قد يأخذ بضع دقائق، فلا تغلق الصفحة. متابعة؟')) return;
    S.busy = true; renderSteps(); say('⏳ الخادم ينسخ المقاطع إلى Drive…');
    var items = LIBRARY.map(function (x) {
      return { kind: x[0], url: PX + x[1] + '?filename=' + x[2] + '.mp3', name: x[2] + '.mp3', title: x[3], page: x[4], checked: '2026-12-18' };
    });
    // دفعات من 12 مقطعاً: حد الخادم 40 في الطلب، وحد تنفيذ Apps Script ست دقائق
    var tot = { added: 0, skipped: 0, failed: [] }, chunks = [];
    for (var c = 0; c < items.length; c += 12) chunks.push(items.slice(c, c + 12));
    chunks.reduce(function (ch, part, k) {
      return ch.then(function () {
        say('⏳ الخادم ينسخ المقاطع إلى Drive… (الدفعة ' + (k + 1) + ' من ' + chunks.length + ')');
        return gateway('st_audioImport', [part], 330000).then(function (r) {
          tot.added += r.added; tot.skipped += r.skipped; tot.failed = tot.failed.concat(r.failed || []);
        });
      });
    }, Promise.resolve()).then(function () {
      say('✅ أضيف ' + tot.added + '، وكان موجوداً ' + tot.skipped + (tot.failed.length ? '، وتعذّر ' + tot.failed.length + ': ' + tot.failed.join('، ') : '') + '.', tot.failed.length ? 'warn' : 'ok');
    }).catch(function (e) { say('❌ ' + e.message + (tot.added ? ' (أضيف ' + tot.added + ' قبل الخطأ؛ اضغط الزر مرة أخرى ليكمل الباقي)' : ''), 'err'); })
      .then(function () { S.lib = null; loadLibrary(true); S.busy = false; render(); });
  }

  function decode(blob) {
    var Ctx = window.AudioContext || window.webkitAudioContext, c = new Ctx();
    return blob.arrayBuffer().then(function (ab) { return c.decodeAudioData(ab); })
      .then(function (b) { c.close(); return b; }, function (e) { c.close(); throw e; });
  }

  function ttsAll() {
    var list = stories().filter(function (p) { return p.slides && !p.err && !p.voice && p.narration.trim(); });
    if (!list.length) return;
    var voice = curVoice();
    S.busy = true; renderSteps();
    var i = 0;
    (function next() {
      if (i >= list.length) { S.busy = false; say('✅ انتهى توليد التعليق.', 'ok'); render(); return; }
      var p = list[i++];
      p.voiceErr = '';
      say('🎙️ توليد تعليق الخبر ' + i + ' من ' + list.length + '…');
      ttsTry(p, voice, i, list.length, 0).then(decode).then(function (b) { p.voice = b; p.voiceName = voice; })
        .catch(function (e) { p.voiceErr = (e && e.message) || String(e); })
        .then(function () { render(); next(); });
    })();
  }

  // v7.5: حين يرفض Gemini لكثرة الطلبات ينتظر ويعيد وحده (20 ثم 40 ثم 60 ثانية)
  function isRateLimit(e) { return /429|RESOURCE_EXHAUSTED|rate.?limit|quota|too many|كثرة الطلبات/i.test(String(e && e.message || e)); }
  function ttsTry(p, voice, i, n, tries) {
    return A.generateTTSWithAI(p.narration.trim(), voice).catch(function (e) {
      if (!isRateLimit(e) || tries >= 3) throw e;
      var wait = 20 * (tries + 1);
      return new Promise(function (res) {
        var left = wait;
        (function tick() {
          say('⏳ Gemini طلب التمهّل (كثرة الطلبات). إعادة محاولة الخبر ' + i + ' من ' + n + ' بعد ' + left + ' ثانية…', 'warn');
          if (left-- <= 0) return res();
          setTimeout(tick, 1000);
        })();
      }).then(function () { return ttsTry(p, voice, i, n, tries + 1); });
    });
  }

  // ============================================================
  // 🧽 إخفاء شعار الموقع ورابطه المطبوعين على صور الموقع (نسخة الفيديو فقط)
  // صور المقالات 1200×675 بالاسم …_S24.webp، والشعار دائماً أعلى اليمين والرابط أسفل الوسط.
  // التعبئة «دفع وسحب» (push-pull): تُملأ المنطقة من ألوان ما حولها بتدرّج ناعم، بلا أي خدمة خارجية.
  // ============================================================
  var MARKS = [
    { x0: 0.638, x1: 0.862, y0: 0.150, y1: 0.350 },   // الشعار
    { x0: 0.435, x1: 0.565, y0: 0.880, y1: 0.950 }    // syria24.news
  ];
  function hasSiteMarks(url, w, h) {
    return /_S24\.(webp|jpe?g|png)$/i.test(String(url).split('?')[0]) && Math.abs(w / h - 16 / 9) < 0.03;
  }
  function inpaintRect(ctx2, W, H, m) {
    var x0 = Math.floor(m.x0 * W), x1 = Math.ceil(m.x1 * W), y0 = Math.floor(m.y0 * H), y1 = Math.ceil(m.y1 * H);
    var pad = Math.round(Math.max(x1 - x0, y1 - y0) * 0.25);
    var X0 = Math.max(0, x0 - pad), Y0 = Math.max(0, y0 - pad), X1 = Math.min(W, x1 + pad), Y1 = Math.min(H, y1 + pad);
    var w = X1 - X0, h = Y1 - Y0;
    var id = ctx2.getImageData(X0, Y0, w, h), d = id.data;
    // المستوى 0: لون + وزن (0 داخل العلامة)
    var levels = [];
    var r0 = new Float32Array(w * h), g0 = new Float32Array(w * h), b0 = new Float32Array(w * h), w0 = new Float32Array(w * h);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var i = y * w + x, inside = (x + X0 >= x0 && x + X0 < x1 && y + Y0 >= y0 && y + Y0 < y1);
      var wt = inside ? 0 : 1;
      w0[i] = wt; r0[i] = d[i * 4] * wt; g0[i] = d[i * 4 + 1] * wt; b0[i] = d[i * 4 + 2] * wt;
    }
    levels.push({ w: w, h: h, r: r0, g: g0, b: b0, wt: w0 });
    // دفع: تصغير بالنصف مع جمع الأوزان
    while (levels[levels.length - 1].w > 1 || levels[levels.length - 1].h > 1) {
      var L = levels[levels.length - 1], nw = Math.max(1, Math.ceil(L.w / 2)), nh = Math.max(1, Math.ceil(L.h / 2));
      var R = new Float32Array(nw * nh), G = new Float32Array(nw * nh), B = new Float32Array(nw * nh), Wt = new Float32Array(nw * nh);
      for (var yy = 0; yy < L.h; yy++) for (var xx = 0; xx < L.w; xx++) {
        var s = yy * L.w + xx, t = (yy >> 1) * nw + (xx >> 1);
        R[t] += L.r[s]; G[t] += L.g[s]; B[t] += L.b[s]; Wt[t] += L.wt[s];
      }
      for (var k = 0; k < nw * nh; k++) if (Wt[k] > 1) { R[k] /= Wt[k]; G[k] /= Wt[k]; B[k] /= Wt[k]; Wt[k] = 1; }
      levels.push({ w: nw, h: nh, r: R, g: G, b: B, wt: Wt });
    }
    // سحب: كل مستوى يكمل نقصه من الأخشن (بتداخل خطي)
    for (var li = levels.length - 2; li >= 0; li--) {
      var F = levels[li], C = levels[li + 1];
      for (var y2 = 0; y2 < F.h; y2++) for (var x2 = 0; x2 < F.w; x2++) {
        var fi = y2 * F.w + x2, wv = Math.min(1, F.wt[fi]);
        if (wv >= 1) continue;
        var cx = Math.min(C.w - 1, Math.max(0, (x2 - 0.5) / 2)), cy = Math.min(C.h - 1, Math.max(0, (y2 - 0.5) / 2));
        var ax = Math.floor(cx), ay = Math.floor(cy), bx = Math.min(C.w - 1, ax + 1), by = Math.min(C.h - 1, ay + 1), fx = cx - ax, fy = cy - ay;
        var p00 = ay * C.w + ax, p10 = ay * C.w + bx, p01 = by * C.w + ax, p11 = by * C.w + bx;
        var cr = (C.r[p00] * (1 - fx) + C.r[p10] * fx) * (1 - fy) + (C.r[p01] * (1 - fx) + C.r[p11] * fx) * fy;
        var cg = (C.g[p00] * (1 - fx) + C.g[p10] * fx) * (1 - fy) + (C.g[p01] * (1 - fx) + C.g[p11] * fx) * fy;
        var cb = (C.b[p00] * (1 - fx) + C.b[p10] * fx) * (1 - fy) + (C.b[p01] * (1 - fx) + C.b[p11] * fx) * fy;
        var own = wv > 0 ? 1 / wv : 0;
        F.r[fi] = F.r[fi] * own * wv + cr * (1 - wv);
        F.g[fi] = F.g[fi] * own * wv + cg * (1 - wv);
        F.b[fi] = F.b[fi] * own * wv + cb * (1 - wv);
        F.wt[fi] = 1;
      }
    }
    // كتابة المنطقة مع حبيبات خفيفة كي لا تبدو مسطّحة، وحافة متدرجة (لا خط ظاهر بين الملء والصورة)
    var Z = levels[0], fe = Math.max(4, Math.round(Math.min(x1 - x0, y1 - y0) * 0.12));
    for (var y3 = y0 - Y0; y3 < y1 - Y0; y3++) for (var x3 = x0 - X0; x3 < x1 - X0; x3++) {
      var q = y3 * w + x3, n = (Math.random() - 0.5) * 6;
      var edge = Math.min(x3 - (x0 - X0), (x1 - X0) - 1 - x3, y3 - (y0 - Y0), (y1 - Y0) - 1 - y3);
      var al = Math.min(1, (edge + 1) / fe);
      d[q * 4]     = d[q * 4]     * (1 - al) + (Z.r[q] + n) * al;
      d[q * 4 + 1] = d[q * 4 + 1] * (1 - al) + (Z.g[q] + n) * al;
      d[q * 4 + 2] = d[q * 4 + 2] * (1 - al) + (Z.b[q] + n) * al;
    }
    ctx2.putImageData(id, X0, Y0);
  }
  function cleanSiteImage(blob, url) {
    return createImageBitmap(blob).then(function (bmp) {
      if (!hasSiteMarks(url, bmp.width, bmp.height)) { bmp.close && bmp.close(); return null; }
      var c = document.createElement('canvas');
      c.width = bmp.width; c.height = bmp.height;
      var g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(bmp, 0, 0);
      bmp.close && bmp.close();
      MARKS.forEach(function (m) { inpaintRect(g, c.width, c.height, m); });
      return new Promise(function (res) { c.toBlob(function (b) { res(b); }, 'image/jpeg', 0.93); });
    });
  }

  // ============================================================
  // 🎬 الإنشاء: الصور ← عناصر الاستوديو بنصوصها وشاراتها ومددها، والصوت ← مسار واحد ممزوج
  // ============================================================
  // v7.5: الحل من الأصل — معالج الصور (v3.35) يحفظ مع كل صورة للموقع نسخة _Video بلا شعار ولا رابط في Drive اللوحة.
  // اسم صورة المقال: DDMMYYYY_S24News[_كلمات]_NNNN_S24.webp ← نبحث عن DDMMYYYY_S24News[_كلمات]_NNNN_Video.*
  // لا توجد (صورة أقدم من الميزة، أو رُفعت بغير المعالج) ← مسح الشعار كما كان.
  var videoCopyCache = {}, videoCopyOff = false;
  function videoCopyBase(url) {
    var name = String(url).split('?')[0].split('/').pop();
    try { name = decodeURIComponent(name); } catch (e) {}
    var m = /^(\d{8}_S24News(?:_[\p{L}\p{N}-]{1,50})?_\d{4})_S24\.(?:webp|jpe?g|png)$/iu.exec(name);
    return m ? m[1] : '';
  }
  function fetchVideoCopy(url) {
    var base = videoCopyBase(url);
    if (!base || videoCopyOff) return Promise.resolve(null);
    if (base in videoCopyCache) return Promise.resolve(videoCopyCache[base]);
    return gateway('st_videoCopy', [base], 60000).then(function (v) {
      if (!v || !v.b64) return (videoCopyCache[base] = null);
      var bin = atob(v.b64), u = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return (videoCopyCache[base] = new Blob([u], { type: v.mime || 'image/webp' }));
    }).catch(function (e) {
      if (/غير مسموحة|غير مربوط/.test(e.message)) videoCopyOff = true;   // اللوحة لم تُحدَّث بعد: لا نعيد السؤال لكل صورة
      return null;
    });
  }
  function fetchImage(url, hide) {
    if (hide) return fetchVideoCopy(url).then(function (b) {
      if (b) { S.videoCopies = (S.videoCopies || 0) + 1; return b; }
      return fetchSiteImage(url, true);
    });
    return fetchSiteImage(url, false);
  }
  function fetchSiteImage(url, hide) {
    return fetch(url, { mode: 'cors' }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.blob();
    }).then(function (b) {
      if (!/^image\//.test(b.type)) throw new Error(b.type);
      if (!hide) return b;
      return cleanSiteImage(b, url).then(function (c) { return c || b; }, function () { return b; });
    });
  }

  function setSize(size) {
    var key = { fhd: 'fhd', reels: 'reels', square: 'square' }[size];
    var btn = key && document.querySelector('#resolutionGrid .res-btn[data-key="' + key + '"]');
    if (btn && !btn.classList.contains('active')) btn.click();
  }

  // تقسيم مدة الخبر على لقطاته حسب طول نصوصها، ولا تقل لقطة عن 3 ثوانٍ
  function splitDur(total, slides) {
    var wts = slides.map(function (s) { return Math.max(30, s.text.length); });
    var sum = wts.reduce(function (a, b) { return a + b; }, 0);
    var out = wts.map(function (x) { return Math.max(3, total * x / sum); });
    var over = out.reduce(function (a, b) { return a + b; }, 0) - total;
    if (over > 0.01) { var big = out.indexOf(Math.max.apply(null, out)); out[big] = Math.max(3, out[big] - over); }
    return out.map(function (x) { return Math.round(x * 10) / 10; });
  }

  // ============================================================
  // 📦 v7.6 — تصدير دفعة بعدة مقاسات: البطاقات صور مرسومة بمقاس الإنشاء، فتُرسم من جديد بمقاس كل ملف
  // ثم تعود الأصلية بعد الدفعة. يستدعيها الاستوديو قبل كل ملف (p) وبعد الدفعة (null).
  // ============================================================
  var cardRecipe = null, batchOrig = null, batchWarned = false;
  function imgFromBlob(bl) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () {
        var im = new Image();
        im.onload = function () { createImageBitmap(im).then(function (b) { res({ img: im, bmp: b }); }, function () { res({ img: im, bmp: null }); }); };
        im.onerror = rej;
        im.src = fr.result;
      };
      fr.onerror = rej;
      fr.readAsDataURL(bl);
    });
  }
  function drawCardNow(kind, R) {
    var x = R[kind];
    if (!x) return Promise.resolve(null);
    var keep = S.prefs.tpl; S.prefs.tpl = R.tpl;
    var bm = createImageBitmap(x.file).catch(function () { return null; });
    return bm.then(function (b) {
      return kind === 'intro' ? makeIntroCard(b, x.n) : kind === 'rates' ? makeRatesCard(b, x.d) : makeEndCard(b, x.titles);
    }).then(function (bl) { S.prefs.tpl = keep; return bl; }, function (e) { S.prefs.tpl = keep; throw e; });
  }
  window.S24StudioBatchSize = function (p) {
    var items = A.imageItems.filter(function (it) { return it.bulletin && it.bulletin.card; });
    function restore() {
      if (batchOrig) batchOrig.forEach(function (o, it) { it.img = o.img; it.bmp = o.bmp; });
    }
    if (!p) { restore(); batchOrig = null; batchWarned = false; return Promise.resolve(); }
    if (!items.length) return Promise.resolve();
    if (!batchOrig) { batchOrig = new Map(); items.forEach(function (it) { batchOrig.set(it, { img: it.img, bmp: it.bmp }); }); }
    var base = items[0].bulletin.size;
    if (base && base[0] === A.OUT_W && base[1] === A.OUT_H) { restore(); return Promise.resolve(); }
    var R = cardRecipe;
    if (!R || items.some(function (it) { return it.bulletin.rid !== R.id; })) {
      if (!batchWarned) log('⚠️', 'بطاقات هذه النشرة لا يمكن رسمها بمقاس آخر (المشروع مفتوح من ملف أو الصفحة أُعيد تحميلها). تظهر مقصوصة في المقاسات الأخرى؛ أعد «إنشاء النشرة» بالمقاس المطلوب لنتيجة أدق.');
      batchWarned = true;
      return Promise.resolve();
    }
    var chain = Promise.resolve();
    items.forEach(function (it) {
      chain = chain.then(function () { return drawCardNow(it.bulletin.card, R); })
        .then(function (bl) { return bl ? imgFromBlob(bl) : null; })
        .then(function (r) { if (r) { it.img = r.img; it.bmp = r.bmp || null; } });
    });
    return chain;
  };

  function create() {
    var list = stories().filter(function (p) { return p.slides && p.slides.length && !p.err; });
    if (!list.length) { say('لا أخبار جاهزة في النشرة.', 'warn'); return; }
    if (typeof A.isExporting !== 'undefined' && A.isExporting) return;
    if (A.imageItems.length && !confirm('ستُستبدل عناصر المشروع الحالي (' + A.imageItems.length + ') بالنشرة. يمكنك التراجع بزر ↶. متابعة؟')) return;
    var o = opts();
    var missing = o.narration ? list.filter(function (p) { return !p.voice && p.narration.trim(); }).length : 0;
    if (missing && !confirm(missing + ' أخبار بلا تعليق صوتي مولَّد (ستكون صامتة إلا من الموسيقى). متابعة؟')) return;
    S.busy = true; renderSteps();
    var cache = {}, files = [], plan = [];
    var tasks = [];
    list.forEach(function (p, si) {
      p.slides.forEach(function (s, k) {
        var url = p.art.images[s.img];
        if (!(url in cache)) { cache[url] = null; tasks.push(url); }
        plan.push({ si: si, k: k, url: url });
      });
    });
    var done = 0;
    var chain = Promise.resolve();
    tasks.forEach(function (url) {
      chain = chain.then(function () {
        say('⏳ تجهيز الصور ' + (++done) + ' من ' + tasks.length + (o.hideMarks ? ' (مع إخفاء الشعار والرابط)' : '') + '…');
        return fetchImage(url, o.hideMarks).then(function (b) {
          cache[url] = new File([b], 'S24News_bulletin_' + done + '.' + ((b.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg')), { type: b.type });
        }, function (e) { log('⚠️', 'تعذّر تحميل صورة في النشرة: ' + (e && e.message || e)); });
      });
    });
    chain.then(function () {
      // لقطة صورتها تعذّرت تأخذ أول صورة سليمة من خبرها
      plan = plan.filter(function (x) {
        if (cache[x.url]) return true;
        var alt = list[x.si].art.images.map(function (u) { return cache[u]; }).find(Boolean);
        if (alt) { x.file = alt; return true; }
        return false;
      });
      plan.forEach(function (x) { x.file = x.file || cache[x.url]; });
      if (!plan.length) throw new Error('تعذّر تحميل صور الأخبار. تحقق من الاتصال وأعد المحاولة.');
      return loadSlots();
    }).then(function (aud) {
      // ----- البطاقات (v7.2): تُرسم بمقاس الفيديو، فيُضبط المقاس أولاً -----
      setSize(o.size);
      var cards = {}, firstFile = plan[0].file, lastFile = plan[plan.length - 1].file;
      // v7.6: وصفة البطاقات — لإعادة رسمها بمقاس كل ملف في «تصدير دفعة بعدة مقاسات»
      var recipe = { id: Date.now().toString(36), tpl: S.prefs.tpl };
      function bmpOf(file) { return createImageBitmap(file).catch(function () { return null; }); }
      var titles = list.map(function (p) { return { title: p.title, color: sectionColor(p.art.section) }; });
      var ch = (document.fonts && document.fonts.load ? document.fonts.load('bold 40px "IBM Plex Sans Arabic"').catch(function () {}) : Promise.resolve());
      if (o.introCard) ch = ch.then(function () { say('🎨 بطاقة الافتتاح…'); return bmpOf(firstFile); })
        .then(function (b) { return makeIntroCard(b, list.length); }).then(function (bl) { cards.intro = bl; recipe.intro = { file: firstFile, n: list.length }; });
      if (o.ratesCard) ch = ch.then(function () { say('💱 جلب الأسعار والطقس…'); return loadRatesWeather(); })
        .then(function (d) {
          if (!d.rates && !d.weather) { log('⚠️', 'تعذّر جلب الأسعار والطقس من الموقع — حُذفت فقرتهما من النشرة.'); return; }
          return bmpOf(lastFile).then(function (b) { return makeRatesCard(b, d); }).then(function (bl) { cards.rates = bl; recipe.rates = { file: lastFile, d: d }; });
        });
      if (o.endCard) ch = ch.then(function () { say('🎨 بطاقة الختام…'); return bmpOf(lastFile); })
        .then(function (b) { return makeEndCard(b, titles); }).then(function (bl) { cards.end = bl; recipe.end = { file: lastFile, titles: titles }; });
      return ch.then(function () { cardRecipe = recipe; return { aud: aud, cards: cards }; });
    }).then(function (r) {
      var aud = r.aud, cards = r.cards;
      // ----- التوقيت -----
      var introDur = cards.intro ? 3.5 : 0, ratesDur = cards.rates ? 6 : 0, endDur = cards.end ? 5 : 0;
      var lead0 = cards.intro ? 0.4 : aud.intro ? Math.min(2.6, aud.intro.duration) : 0.5;
      var leadN = aud.separator ? Math.min(1.4, aud.separator.duration) : 0.5;
      var timing = list.map(function (p, si) {
        var slides = p.slides.filter(function (_, k) { return plan.some(function (x) { return x.si === si && x.k === k; }); });
        var textDur = slides.reduce(function (a, s) { return a + Math.max(4, Math.min(10, Math.round(s.text.length / 14) + 2)); }, 0);
        var lead = si === 0 ? lead0 : leadN;
        var v = o.narration && p.voice ? p.voice.duration : 0;
        var dur = Math.max(textDur * (v ? 0.6 : 1), v ? lead + v + 0.9 : 0, slides.length * 3);
        return { p: p, slides: slides, lead: lead, voice: v, dur: dur };
      });
      var outroLen = aud.outro ? Math.min(6, aud.outro.duration) : 0;
      if (outroLen && !endDur) timing[timing.length - 1].dur += Math.max(0, outroLen - 1.5);
      var t = introDur;
      timing.forEach(function (x) { x.start = t; x.durs = splitDur(x.dur, x.slides); x.dur = x.durs.reduce(function (a, b) { return a + b; }, 0); t += x.dur; });
      var ratesStart = t; t += ratesDur;
      var endStart = t; t += endDur;
      var total = t + 0.5;
      var marks = { introDur: introDur, ratesStart: ratesDur ? ratesStart : null, endStart: endDur ? endStart : null };
      function cardFile(bl, name) { return new File([bl], 'S24News_bulletin_' + name + '.jpg', { type: 'image/jpeg' }); }
      var files = [].concat(cards.intro ? [cardFile(cards.intro, 'intro')] : [], plan.map(function (x) { return x.file; }),
        cards.rates ? [cardFile(cards.rates, 'rates')] : [], cards.end ? [cardFile(cards.end, 'end')] : []);

      // ----- العناصر -----
      if (typeof A.lpRunning !== 'undefined' && A.lpRunning) A.lpStop();
      if (typeof A.closeDetail === 'function') A.closeDetail();
      A.imageItems = [];
      return A.addImageFiles(files).then(function () {
        var idx = 0, N = timing.length, prog = { of: N, progress: !!o.progress, counter: !!o.counter };
        function cardItem(kind, dur) {
          var it = A.imageItems[idx++];
          if (!it) return;
          it.textSettings.text = '';
          it.duration = dur;
          it.kenBurns = 'zoom-in'; it.kenBurnsIntensity = 4;
          it.showNewsType = false; it.showNewsLocation = false; it.newsType = ''; it.newsLocation = '';
          it.lowerThird = null;
          it.bulletin = Object.assign({ card: kind, rid: cardRecipe && cardRecipe.id }, prog);
        }
        if (cards.intro) cardItem('intro', introDur);
        timing.forEach(function (x, si) {
          var a = x.p.art;
          x.slides.forEach(function (s, k) {
            var it = A.imageItems[idx++];
            if (!it) return;
            it.textSettings.text = s.text;
            it.duration = x.durs[k];
            if (it.kenBurns === 'none' || a.images.length < x.slides.length) it.kenBurns = A.ARTICLE_KB[(si + k) % A.ARTICLE_KB.length];
            it.newsType = a.section || '';
            it.showNewsType = !!a.section && (o.typeBadge === 'all' || (o.typeBadge === 'first' && k === 0));
            it.newsLocation = a.location || '';
            it.showNewsLocation = !!a.location && !!o.locBadge;
            var col = sectionColor(a.section);
            if (o.sectionColor && a.section) { it.newsTypeBg = col; it.newsTypeFg = inkOn(col); }
            it.bulletin = Object.assign({ story: si + 1, color: col }, prog);
          });
        });
        if (cards.rates) cardItem('rates', ratesDur);
        if (cards.end) cardItem('end', endDur);
        // v7.5: بصمة التوقيت — الصوت ممزوج على هذه المدد وهذا المقاس، فأي تغيير بعدها يُنبَّه إليه
        var sig = bnSig(), struct = bnStruct();
        A.imageItems.forEach(function (it) {
          if (!it.bulletin) return;
          it.bulletin.dur = it.duration; it.bulletin.sig = sig; it.bulletin.struct = struct;
          it.bulletin.size = [A.OUT_W, A.OUT_H]; it.bulletin.sizeKey = o.size;
        });
        // الشريط: عناوين الأخبار
        if (o.ticker && typeof A.tickerScheduleEnabled !== 'undefined' && !A.tickerScheduleEnabled && typeof A.tickerTextInput !== 'undefined') {
          A.tickerTextInput.value = timing.map(function (x) { return x.p.title; }).join(' ★ ');
          var td = $('tickerDirection'); if (td) td.value = o.tickerDir === 'rtl' ? 'rtl' : 'ltr';   // v7.6
          A.updateTickerPreview();
        }
        // نص التعليق كاملاً في تبويب الصوت (للمراجعة)، والترجمة النصية بتوقيت كل خبر
        var tts = $('ttsText');
        if (tts && o.narration) tts.value = timing.map(function (x) { return x.p.narration.trim(); }).join('\n\n');
        if (o.subtitles && o.narration && typeof A.setSubCues === 'function') {
          var cues = [];
          timing.forEach(function (x) {
            if (!x.voice) return;
            var parts = chunkText(x.p.narration);
            var chars = parts.reduce(function (a, s) { return a + s.length; }, 0) || 1;
            var at = x.start + x.lead;
            parts.forEach(function (s) {
              var d = x.voice * s.length / chars;
              cues.push({ start: +at.toFixed(2), end: +(at + d).toFixed(2), text: s });
              at += d;
            });
          });
          A.setSubCues(cues, true);
          var sb = $('subBurn'); if (sb && !sb.checked) { sb.checked = true; sb.dispatchEvent(new Event('change', { bubbles: true })); }
          var wh = $('subWordHi'); if (wh) wh.checked = !!o.wordHi;
        }
        if (typeof A.articleSetThumbnail === 'function') A.articleSetThumbnail(cards.intro ? files[0] : plan[0].file);
        A.renderMediaGrid(); A.updateTotalDuration(); A.updateSidebarInfo();
        say('🎚️ مزج الصوت…');
        return mixSoundtrack(timing, total, aud, marks);
      }).then(function (wav) {
        // الموسيقى الخلفية القديمة تُزال: الخلفية صارت داخل المسار الممزوج
        if (typeof A.audioBuffer !== 'undefined' && A.audioBuffer) $('btnRemoveAudio') && $('btnRemoveAudio').click();
        if (wav) return A.setVoiceFromBlob(wav);
      }).then(function () {
        // v7.4: حزمة النشر — الغلاف (يصير صورة الغلاف في الاستوديو) ثم النصوص
        say('🖼️ صورة الغلاف…');
        var firsts = timing.map(function (x, si) { var f = plan.find(function (y) { return y.si === si; }); return f && f.file; }).filter(Boolean);
        return makeCover(firsts.slice(0, 4), timing.map(function (x) { return x.p; })).then(function (bl) {
          var cover = new File([bl], 'S24News_cover_' + stamp() + '.jpg', { type: 'image/jpeg' });
          if (typeof A.articleSetThumbnail === 'function') A.articleSetThumbnail(cover);
          return cover;
        }, function (e) { log('⚠️', 'تعذّر رسم صورة الغلاف: ' + (e && e.message || e)); return null; });
      }).then(function (cover) {
        if (S.pack && S.pack.coverUrl) URL.revokeObjectURL(S.pack.coverUrl);
        S.pack = buildPack(timing, marks, total, o);
        S.pack.cover = cover;
        S.pack.coverUrl = cover ? URL.createObjectURL(cover) : '';
        A.markDirty();
        if (typeof A.scheduleHistory === 'function') A.scheduleHistory(0);
        var secs = total.toFixed(0);
        if (S.videoCopies) log('🎬', S.videoCopies + ' صورة جاءت من «نسخة الفيديو» النظيفة في Drive (بلا مسح).');
        S.videoCopies = 0;
        log('📺', 'استوديو النشرة: ' + timing.length + ' أخبار، ' + plan.length + ' لقطة' + (cards.intro || cards.rates || cards.end ? ' وبطاقات الإخراج' : '') + '، ' + secs + ' ثانية.');
        S.busy = false;
        var st = $('articleStatus');
        if (st) { st.textContent = '✅ جهزت النشرة: ' + timing.length + ' أخبار في ' + plan.length + ' لقطة (' + fmtDur(total) + '). راجع المعاينة ثم صدّر. نصوص النشر في «📺 نشرة من عدة أخبار» ← «⑤ النشر».'; st.style.color = 'var(--green)'; }
        S.step = 5; render();
        say('✅ جهزت النشرة في الاستوديو. هنا ما تنشره معها؛ أغلق النافذة لتراجع المعاينة وتصدّر.', 'ok');
      });
    }).catch(function (e) {
      S.busy = false; renderSteps();
      say('❌ ' + (e && e.message || e), 'err');
    });
  }

  function chunkText(text) {
    var out = [];
    String(text).split(/(?<=[.!؟?،])\s+/).forEach(function (s) {
      var w = s.trim().split(/\s+/).filter(Boolean);
      while (w.length) {
        var n = w.length > 11 ? Math.min(9, Math.ceil(w.length / Math.ceil(w.length / 9))) : w.length;
        out.push(w.splice(0, n).join(' '));
      }
    });
    return out;
  }

  function loadSlots() {
    var out = {};
    return SLOTS.reduce(function (ch, s) {
      return ch.then(function () {
        if (!S.audioIds[s.k] && !(S.audio[s.k] && S.audio[s.k].local)) return;
        say('⏳ تحميل الصوت: ' + s.name + '…');
        return slotBuffer(s.k).then(function (a) { return a && decode(a.blob); })
          .then(function (b) { if (b) out[s.k] = b; })
          .catch(function (e) { log('⚠️', 'تعذّر تحميل ' + s.name + ': ' + (e && e.message || e)); });
      });
    }, Promise.resolve()).then(function () { return out; });
  }

  // علو كل مقطع (RMS بالديسيبل، بلا أجزاء الصمت) — المقاطع مختلفة العلو جداً، فيُسوّى كل منها إلى هدف قبل المزج
  function rmsDb(buf) {
    var c = buf.getChannelData(0), blk = Math.floor(buf.sampleRate * 0.4), lim = Math.min(c.length, buf.sampleRate * 40);
    var sum = 0, cnt = 0;
    for (var o = 0; o + blk <= lim; o += blk) {
      var e = 0;
      for (var i = o; i < o + blk; i += 4) e += c[i] * c[i];
      e /= blk / 4;
      if (e > 1e-5) { sum += e; cnt++; }   // أعلى من -50 ديسيبل تقريباً
    }
    return cnt ? 10 * Math.log10(sum / cnt) : -60;
  }
  function levelTo(buf, target) { return Math.max(0.05, Math.min(6, Math.pow(10, (target - rmsDb(buf)) / 20))); }

  // مسار واحد: البداية والفواصل والختام والتعليق والخلفية — يُعيَّن تعليقاً صوتياً للمشروع
  // الأهداف: التعليق -20 ديسيبل، النغمات -24، والخلفية -20 مضروبة في نسبة علوها (22% ≈ -33، وتحت التعليق ≈ -41)
  function mixSoundtrack(timing, total, aud, marks) {
    marks = marks || {};
    var anyVoice = timing.some(function (x) { return x.voice; });
    if (!anyVoice && !aud.intro && !aud.separator && !aud.outro && !aud.background) return Promise.resolve(null);
    var SR = 48000, len = Math.ceil(total * SR);
    var oc = new OfflineAudioContext(2, len, SR);
    function play(buf, at, opt) {
      opt = opt || {};
      var src = oc.createBufferSource(), g = oc.createGain();
      src.buffer = buf;
      var vol = opt.vol == null ? 1 : opt.vol;
      var dur = Math.min(buf.duration, opt.max || buf.duration, total - at);
      if (dur <= 0.05) return;
      var end = at + dur, foStart = end - Math.min(opt.fade || 0.8, dur / 2), level = vol;
      g.gain.setValueAtTime(vol, at);
      // الانخفاض تحت التعليق: من قبل بدايته بقليل حتى 0.7 ثانية بعدها
      if (opt.duckAt != null) {
        var d0 = Math.max(at, opt.duckAt - 0.3), d1 = Math.min(foStart, Math.max(at, opt.duckAt) + 0.7);
        if (d0 < d1) { g.gain.setValueAtTime(vol, d0); g.gain.linearRampToValueAtTime(vol * (opt.duckTo || 0), d1); level = vol * (opt.duckTo || 0); }
      }
      g.gain.setValueAtTime(level, foStart);
      g.gain.linearRampToValueAtTime(0, end);
      src.connect(g); g.connect(oc.destination);
      src.start(at, 0, dur);
    }
    // الخلفية: تدور طوال النشرة، وتنخفض تحت التعليق
    if (aud.background) {
      var bg = oc.createBufferSource(), bgG = oc.createGain();
      bg.buffer = aud.background; bg.loop = true;
      var hi = S.bgVol / 100 * levelTo(aud.background, -20), lo = hi * 0.4;
      bgG.gain.setValueAtTime(0, 0);
      bgG.gain.linearRampToValueAtTime(hi, 1.2);
      var lastEv = 1.2, endLevel = hi;
      timing.forEach(function (x) {
        if (!x.voice) return;
        var a = Math.max(lastEv + 0.05, x.start + x.lead), b = a + x.voice;
        bgG.gain.setValueAtTime(hi, Math.max(lastEv, a - 0.4));
        bgG.gain.linearRampToValueAtTime(lo, a);
        if (b + 0.5 < total - 0.1) { bgG.gain.setValueAtTime(lo, b); bgG.gain.linearRampToValueAtTime(hi, b + 0.5); lastEv = b + 0.5; endLevel = hi; }
        else { lastEv = a; endLevel = lo; }
      });
      var fadeAt = Math.min(total - 0.05, Math.max(lastEv + 0.01, total - 1.8));
      bgG.gain.setValueAtTime(endLevel, fadeAt);
      bgG.gain.linearRampToValueAtTime(0, total);
      bg.connect(bgG); bgG.connect(oc.destination);
      bg.start(0);
    }
    if (aud.intro) {
      var lead0 = timing[0].start + timing[0].lead;
      var gi = levelTo(aud.intro, -24);
      play(aud.intro, 0, timing[0].voice ? { vol: gi, max: 7, duckAt: lead0, duckTo: 0.18, fade: 1.2 } : { vol: gi, max: 6, fade: 1.5 });
    }
    var gs = aud.separator ? levelTo(aud.separator, -24) : 1;
    timing.forEach(function (x, i) {
      if (i > 0 && aud.separator) play(aud.separator, x.start, { vol: gs, max: 3.5, duckAt: x.voice ? x.start + x.lead : null, duckTo: 0.2, fade: 0.8 });
      if (x.voice) play(x.p.voice, x.start + x.lead, { vol: levelTo(x.p.voice, -20), fade: 0.05 });
    });
    if (marks.ratesStart != null && aud.separator) play(aud.separator, marks.ratesStart, { vol: gs, max: 3.5, fade: 0.8 });
    if (aud.outro) {
      var last = timing[timing.length - 1];
      var vEnd = last.voice ? last.start + last.lead + last.voice + 0.2 : last.start + 1;
      var ol = Math.min(6, aud.outro.duration);
      var oAt = marks.endStart != null ? Math.max(vEnd, marks.endStart) : Math.max(vEnd, total - ol);
      play(aud.outro, oAt, { vol: levelTo(aud.outro, -24), max: Math.max(ol, total - oAt), fade: 1.2 });
    }
    return oc.startRendering().then(wavBlob);
  }

  function wavBlob(buf) {
    var ch = buf.numberOfChannels, n = buf.length, sr = buf.sampleRate;
    var out = new DataView(new ArrayBuffer(44 + n * ch * 2));
    function str(o, s) { for (var i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); }
    str(0, 'RIFF'); out.setUint32(4, 36 + n * ch * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, ch, true); out.setUint32(24, sr, true);
    out.setUint32(28, sr * ch * 2, true); out.setUint16(32, ch * 2, true); out.setUint16(34, 16, true);
    str(36, 'data'); out.setUint32(40, n * ch * 2, true);
    var chans = []; for (var c = 0; c < ch; c++) chans.push(buf.getChannelData(c));
    var off = 44;
    for (var i = 0; i < n; i++) for (var c2 = 0; c2 < ch; c2++) {
      var v = Math.max(-1, Math.min(1, chans[c2][i]));
      out.setInt16(off, v < 0 ? v * 0x8000 : v * 0x7FFF, true); off += 2;
    }
    return new Blob([out], { type: 'audio/wav' });
  }

  // ============================================================
  // 🎬 v7.2 — الإخراج: ألوان الأقسام، والبطاقات (افتتاح، أسعار وطقس، ختام)، وطبقة التقدّم والعدّاد
  // ============================================================
  // ألوان الأقسام كما في قالب الموقع (config.js ← S24_TAGS، والدرجات من admin/js/sections.js THEME_COLORS)
  var SECTION_COLORS = {
    'عاجل': '#e71414', 'سوريا': '#C0392B', 'محلي': '#0bfa02', 'سياسي': '#1b6950', 'سوريا والعالم': '#8E1B2E',
    'عربي': '#ebdf09', 'أخبار العالم': '#0000ff', 'اقتصاد': '#e01010', 'رياضة': '#FF5A36', 'منوعات': '#d53ef7',
    'تقارير': '#800080', 'ثقافة': '#8d6e63', 'تعليم': '#7986cb', 'صحة': '#2ecc71', 'وثائق': '#2c3e50', 'وثائقي': '#5E35B1'
  };
  var BRAND = '#77bd1d';
  function sectionColor(name) { return SECTION_COLORS[name] || BRAND; }
  function inkOn(hex) {   // نص أسود على الألوان الفاتحة (الأصفر والأخضر الفاقع)، وأبيض على غيرها
    var n = parseInt(String(hex).slice(1), 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? '#111111' : '#ffffff';
  }
  var FONT = '"IBM Plex Sans Arabic", "Readex Pro", sans-serif';

  function cardCanvas() {
    var c = document.createElement('canvas');
    c.width = A.OUT_W; c.height = A.OUT_H;
    var g = c.getContext('2d');
    g.direction = 'rtl'; g.textBaseline = 'middle';
    return { c: c, g: g, W: c.width, H: c.height, u: Math.min(c.width, c.height) / 1080 };
  }
  // خلفية البطاقة: صورة من النشرة مموّهة ومعتمة، أو تدرّج داكن
  function cardBackground(k, bmp) {
    var g = k.g, W = k.W, H = k.H;
    g.fillStyle = '#10131c'; g.fillRect(0, 0, W, H);
    if (bmp) {
      var s = Math.max(W / bmp.width, H / bmp.height) * 1.08, w = bmp.width * s, h = bmp.height * s;
      g.save(); g.filter = 'blur(' + Math.round(18 * k.u) + 'px) brightness(0.55) saturate(1.1)';
      g.drawImage(bmp, (W - w) / 2, (H - h) / 2, w, h); g.restore();
    }
    var gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, 'rgba(10,12,20,0.35)'); gr.addColorStop(1, 'rgba(10,12,20,0.85)');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
  function fitText(g, text, maxW) {
    text = String(text || '');
    if (g.measureText(text).width <= maxW) return text;
    var w = text.split(' ');
    while (w.length > 1 && g.measureText(w.join(' ') + '…').width > maxW) w.pop();
    return w.join(' ') + '…';
  }
  function wrapText(g, text, maxW, maxLines) {
    var words = String(text || '').split(/\s+/), lines = [], cur = '';
    words.forEach(function (w) {
      var t = cur ? cur + ' ' + w : w;
      if (cur && g.measureText(t).width > maxW) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    if (lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] = fitText(g, lines[maxLines - 1] + ' …', maxW); }
    return lines;
  }
  function pill(g, cx, cy, text, size, bg, fg) {
    g.font = 'bold ' + size + 'px ' + FONT;
    var w = g.measureText(text).width + size * 1.3, h = size * 1.7;
    g.fillStyle = bg;
    g.beginPath();
    if (g.roundRect) g.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); else g.rect(cx - w / 2, cy - h / 2, w, h);
    g.fill();
    g.fillStyle = fg; g.textAlign = 'center';
    g.fillText(text, cx, cy + size * 0.05);
  }
  function toBlob(k) { return new Promise(function (res) { k.c.toBlob(function (b) { res(b); }, 'image/jpeg', 0.92); }); }
  function arDate(d) {
    try { return d.toLocaleDateString('ar-SY-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
    catch (e) { return d.toDateString(); }
  }

  function makeIntroCard(bmp, n) {
    var k = cardCanvas(), g = k.g, W = k.W, H = k.H, u = k.u;
    cardBackground(k, bmp);
    var cy = H / 2;
    g.fillStyle = BRAND; g.fillRect(W / 2 - 70 * u, cy - 170 * u, 140 * u, 10 * u);
    g.textAlign = 'center'; g.fillStyle = '#ffffff';
    g.font = 'bold ' + Math.round(118 * u) + 'px ' + FONT;
    g.fillText(fitText(g, brandName(), W * 0.86), W / 2, cy - 60 * u);
    g.font = Math.round(46 * u) + 'px ' + FONT; g.fillStyle = '#dfe3ea';
    g.fillText(arDate(new Date()), W / 2, cy + 40 * u);
    if (n > 1) pill(g, W / 2, cy + 140 * u, n + ' أخبار في هذه النشرة', Math.round(38 * u), BRAND, '#ffffff');
    return toBlob(k);
  }

  function makeEndCard(bmp, stories) {
    var k = cardCanvas(), g = k.g, W = k.W, H = k.H, u = k.u;
    cardBackground(k, bmp);
    // في العمودي: العنوان على سطرين، والقائمة في وسط الشاشة
    var tall = H > W, side = W * 0.08, top = H * (tall ? 0.24 : 0.16), bottom = H * (tall ? 0.74 : 0.80);
    g.textAlign = 'right'; g.fillStyle = BRAND;
    g.font = 'bold ' + Math.round(66 * u) + 'px ' + FONT;
    g.fillText(stories.length > 1 ? 'أبرز العناوين' : 'الخبر', W - side, top);
    var list = stories.slice(0, 10), maxL = tall ? 2 : 1, avail = bottom - (top + 70 * u);
    var size = Math.max(22 * u, Math.min(46 * u, avail / (list.length * (maxL * 1.3 + 0.5))));
    g.font = 'bold ' + Math.round(size) + 'px ' + FONT;
    var textW = W - side * 2 - size, y = top + 70 * u + size;
    list.forEach(function (x) {
      var lines = wrapText(g, x.title, textW, maxL);
      g.fillStyle = x.color; g.fillRect(W - side - size * 0.5, y - size * 0.25, size * 0.5, size * 0.5);
      g.fillStyle = '#ffffff';
      lines.forEach(function (ln, j) { g.fillText(ln, W - side - size * 0.95, y + j * size * 1.3); });
      y += size * (lines.length * 1.3 + 0.5);
    });
    g.textAlign = 'center';
    g.font = Math.round(44 * u) + 'px ' + FONT; g.fillStyle = '#dfe3ea';
    g.fillText('التفاصيل على', W / 2, H * 0.88 - 34 * u);
    g.direction = 'ltr'; g.font = 'bold ' + Math.round(56 * u) + 'px ' + FONT; g.fillStyle = BRAND;
    g.fillText('syria24.news', W / 2, H * 0.88 + 30 * u);
    return toBlob(k);
  }

  // أسعار السوق وطقس دمشق غداً من ملفات الموقع (rates.json وweather.json — بلا أي حصة)
  function loadRatesWeather() {
    function j(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
    return Promise.all([j('../rates.json').catch(function () { return null; }), j('../weather.json').catch(function () { return null; })])
      .then(function (r) {
        var rates = r[0], wx = r[1], out = { rates: null, weather: null };
        if (rates && rates.market && rates.market.USD) out.rates = { m: rates.market, updated: new Date(rates.updated) };
        var city = wx && (wx.cities || []).find(function (c) { return c.id === 'damascus'; });
        if (city) {
          var off = (wx.tzOffset || 3) * 3600e3, now = new Date(Date.now() + off), tm = new Date(now); tm.setUTCDate(tm.getUTCDate() + 1);
          var day = tm.toISOString().slice(0, 10), temps = [], syms = {};
          city.hours.forEach(function (h) {
            var lt = new Date(new Date(h.t).getTime() + off), iso = lt.toISOString();
            if (iso.slice(0, 10) !== day) return;
            temps.push(h.c);
            var hr = lt.getUTCHours();
            if (hr >= 8 && hr <= 18) { var s = String(h.s || '').replace(/_(day|night|polartwilight)$/, ''); syms[s] = (syms[s] || 0) + 1; }
          });
          if (temps.length >= 6) {
            var sym = Object.keys(syms).sort(function (a, b) { return syms[b] - syms[a]; })[0] || '';
            out.weather = { min: Math.round(Math.min.apply(null, temps)), max: Math.round(Math.max.apply(null, temps)), desc: wxText(sym) };
          }
        }
        return out;
      });
  }
  function wxText(s) {
    if (/thunder/.test(s)) return 'عواصف رعدية';
    if (/sleet/.test(s)) return 'مطر مع ثلج';
    if (/snow/.test(s)) return 'ثلوج';
    if (/heavyrain/.test(s)) return 'أمطار غزيرة';
    if (/lightrain/.test(s)) return 'أمطار خفيفة';
    if (/rain/.test(s)) return 'ماطر';
    if (/fog/.test(s)) return 'ضباب';
    if (s === 'cloudy') return 'غائم';
    if (s === 'partlycloudy') return 'غائم جزئياً';
    if (s === 'fair') return 'صافٍ غالباً';
    if (s === 'clearsky') return 'صحو';
    return '';
  }
  function makeRatesCard(bmp, d) {
    var k = cardCanvas(), g = k.g, W = k.W, H = k.H, u = k.u, tall = H > W;
    cardBackground(k, bmp);
    var side = W * 0.09, y = H * (tall ? 0.3 : 0.14);
    g.textAlign = 'right'; g.fillStyle = BRAND; g.font = 'bold ' + Math.round(60 * u) + 'px ' + FONT;
    g.fillText('أسعار الصرف في السوق', W - side, y);
    if (d.rates) {
      var cols = [W - side, W - side - W * (tall ? 0.42 : 0.38), W - side - W * (tall ? 0.64 : 0.56)];
      y += 95 * u;
      g.font = Math.round(32 * u) + 'px ' + FONT; g.fillStyle = '#aab2c0';
      g.textAlign = 'right'; g.fillText('العملة', cols[0], y);
      g.textAlign = 'center'; g.fillText('شراء', cols[1], y); g.fillText('مبيع', cols[2], y);
      [['USD', 'الدولار الأمريكي'], ['EUR', 'اليورو'], ['TRY', 'الليرة التركية']].forEach(function (c) {
        var r = d.rates.m[c[0]]; if (!r) return;
        y += 78 * u;
        g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(side, y - 34 * u, W - side * 2, 68 * u);
        g.fillStyle = '#ffffff'; g.font = 'bold ' + Math.round(42 * u) + 'px ' + FONT;
        g.textAlign = 'right'; g.fillText(c[1], cols[0] - 16 * u, y);
        g.textAlign = 'center'; g.direction = 'ltr';
        g.fillText(String(r.buy), cols[1], y); g.fillText(String(r.sell), cols[2], y);
        g.direction = 'rtl';
      });
      y += 64 * u;
      g.textAlign = 'right'; g.font = Math.round(28 * u) + 'px ' + FONT; g.fillStyle = '#aab2c0';
      var t = d.rates.updated;
      g.fillText('بالليرة السورية الجديدة' + (isNaN(t) ? '' : ' — آخر تحديث ' + t.toLocaleString('ar-SY-u-nu-latn', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })), W - side, y);
    }
    if (d.weather) {
      y += (tall ? 150 : 105) * u;
      g.fillStyle = BRAND; g.font = 'bold ' + Math.round(50 * u) + 'px ' + FONT; g.textAlign = 'right';
      g.fillText('طقس دمشق غداً', W - side, y);
      y += 75 * u;
      g.fillStyle = '#ffffff'; g.font = 'bold ' + Math.round(46 * u) + 'px ' + FONT;
      g.fillText((d.weather.desc ? d.weather.desc + '، ' : '') + 'الحرارة بين ' + d.weather.min + ' و' + d.weather.max + ' درجة', W - side, y);
    }
    return toBlob(k);
  }

  // طبقة النشرة فوق كل إطار (يستدعيها الاستوديو في renderFrame للمعاينة والتصدير معاً)
  function rr(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
  window.S24StudioOverlay = function (o) {
    var g = o.ctx, f = o.frame, fps = o.fps || 30, stories = {}, cfg = null, first = Infinity, last = -1;
    o.items.forEach(function (it) {
      var b = it.bulletin;
      if (!b || !b.story || it.startFrame == null) return;
      cfg = cfg || b;
      var s = stories[b.story] || (stories[b.story] = { start: it.startFrame, end: it.startFrame + it.fi, color: b.color || BRAND });
      s.start = Math.min(s.start, it.startFrame); s.end = Math.max(s.end, it.startFrame + it.fi);
      first = Math.min(first, s.start); last = Math.max(last, s.end);
    });
    if (!cfg) return;
    var N = cfg.of || Object.keys(stories).length, cur = 0;
    Object.keys(stories).forEach(function (k) { if (f >= stories[k].start && f < stories[k].end) cur = +k; });
    var W = o.W, lu = o.lu, top = o.insets.top + o.tickerTop + lu(26), side = o.insets.side + lu(48);
    var fade = Math.max(0, Math.min(1, (f - first) / (0.4 * fps), (last - f) / (0.4 * fps)));
    g.save();
    if (cfg.progress && N > 1 && fade > 0) {
      var gap = lu(8), h = lu(7), segW = (W - side * 2 - gap * (N - 1)) / N;
      g.globalAlpha = fade;
      for (var i = 1; i <= N; i++) {
        var s = stories[i], x = W - side - i * segW - (i - 1) * gap;   // من اليمين: الخبر الأول أولاً
        var p = !s ? 0 : f >= s.end ? 1 : f < s.start ? 0 : (f - s.start) / Math.max(1, s.end - s.start);
        g.fillStyle = 'rgba(255,255,255,0.32)'; rr(g, x, top, segW, h, h / 2); g.fill();
        if (p > 0) { g.fillStyle = p >= 1 ? 'rgba(255,255,255,0.92)' : (s.color || BRAND); rr(g, x + segW * (1 - p), top, segW * p, h, h / 2); g.fill(); }
      }
    }
    if (cfg.counter && N > 1 && cur) {
      var t = (f - stories[cur].start) / fps, a = Math.max(0, Math.min(1, t / 0.25, (2.1 - t) / 0.35));
      if (a > 0) {
        g.globalAlpha = a; g.direction = 'rtl'; g.textBaseline = 'middle';
        var col = stories[cur].color || BRAND;
        pill(g, W / 2, top + lu(cfg.progress ? 58 : 30), cur + ' من ' + N, Math.round(lu(36)), col, inkOn(col));
      }
    }
    g.restore();
  };

  // ============================================================
  // أزرار الاستوديو: «📺 نشرة من عدة أخبار» في بطاقة المقالة، و«🏷️ الشارات» لكل اللقطات
  // ============================================================
  // ============================================================
  // 📦 v7.4 — حزمة النشر: عنوان يوتيوب، الوصف بالفصول والروابط، نص المنشور، الوسوم، صورة الغلاف
  // ============================================================
  function stamp() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    return p(d.getDate()) + p(d.getMonth() + 1) + d.getFullYear() + '_' + p(d.getHours()) + p(d.getMinutes());
  }
  function ytTime(sec) {   // 0:00 أو 1:05 أو 1:02:03 — الصيغة التي يفهمها يوتيوب
    sec = Math.max(0, Math.floor(sec));
    var h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = sec % 60, p = function (n) { return String(n).padStart(2, '0'); };
    return h ? h + ':' + p(m) + ':' + p(s) : m + ':' + p(s);
  }
  function shortText(t, max) {
    t = String(t || '').replace(/\s+/g, ' ').trim();
    if (t.length <= max) return t;
    var cut = t.slice(0, max - 1), sp = cut.lastIndexOf(' ');
    return (sp > max * 0.6 ? cut.slice(0, sp) : cut) + '…';
  }
  function hashTag(t) {
    t = String(t || '').replace(/[^\p{L}\p{N}_ ]/gu, ' ').trim().replace(/\s+/g, '_');
    return t ? '#' + t : '';
  }
  var TAG_PLACES = ['دمشق', 'ريف دمشق', 'حلب', 'حمص', 'حماة', 'اللاذقية', 'طرطوس', 'إدلب', 'دير الزور', 'الرقة', 'الحسكة', 'القامشلي',
    'درعا', 'السويداء', 'القنيطرة', 'تدمر', 'منبج', 'عفرين', 'جبلة', 'بانياس', 'البوكمال', 'الميادين', 'دوما', 'جرمانا', 'الزبداني',
    'السلمية', 'القصير', 'الباب', 'أعزاز', 'جرابلس', 'تل أبيض', 'رأس العين', 'سراقب', 'معرة النعمان', 'الجولان',
    'بيروت', 'عمّان', 'عمان', 'بغداد', 'أنقرة', 'إسطنبول', 'القاهرة', 'الرياض', 'الدوحة', 'أبوظبي', 'دبي', 'طهران', 'القدس', 'غزة',
    'واشنطن', 'نيويورك', 'موسكو', 'باريس', 'لندن', 'برلين', 'بروكسل', 'جنيف', 'بكين', 'كييف'];
  function storyLink(p) { return p.link || (p.path ? A.ARTICLE_HOST + p.path : ''); }

  // الفصول: الأول عند 0:00 (يضم الافتتاح)، وفصل لكل خبر؛ الأسعار والختام تُضم إلى آخر خبر.
  // شروط يوتيوب: 3 فصول على الأقل، وكل فصل 10 ثوانٍ أو أكثر — وإلا لا تُكتب الفصول أصلاً.
  function buildChapters(timing, total) {
    var ch = timing.map(function (x, i) { return { at: i === 0 ? 0 : x.start, title: shortText(x.p.title, 70) }; });
    for (var i = ch.length - 1; i > 0; i--) {
      var end = i === ch.length - 1 ? total : ch[i + 1].at;
      if (end - ch[i].at < 10) ch.splice(i, 1);   // فصل قصير يُضم إلى الذي قبله
    }
    if (ch.length > 1 && ch[1].at < 10) ch.splice(1, 1);   // والأول كذلك
    return ch.length >= 3 ? ch : null;
  }

  function buildPack(timing, marks, total, o) {
    var ps = timing.map(function (x) { return x.p; }), n = ps.length, date = arDate(new Date());
    var shortDate = (function () { try { return new Date().toLocaleDateString('ar-SY-u-nu-latn', { day: 'numeric', month: 'long' }); } catch (e) { return ''; } })();
    var head = n > 1 ? brandName() : ps[0].title;
    var title = n > 1
      ? brandName() + ' | ' + shortText(ps[0].title, 100 - brandName().length - shortDate.length - 22) + ' وأخبار أخرى — ' + shortDate
      : shortText(ps[0].title, 100);
    var tags = ['سوريا24', 'أخبار_سوريا'];
    ps.forEach(function (p) {
      if (p.art.section && p.art.section !== 'سوريا') tags.push(p.art.section);
      if (TAG_PLACES.indexOf(p.art.location) > -1) tags.push(p.art.location);   // الأماكن المعروفة فقط، لا البلدات الصغيرة البعيدة
    });
    tags = tags.map(hashTag).filter(function (t, i, a) { return t && a.indexOf(t) === i; }).slice(0, 8);
    var chapters = buildChapters(timing, total);
    var why = !chapters ? (n < 3 ? 'الفصول تحتاج 3 أخبار على الأقل.' : 'بعض الأخبار أقصر من 10 ثوانٍ، ويوتيوب يرفض الفصول حينها.') : '';
    var d = [];
    d.push(head + ' — ' + date, '');
    if (n > 1) { d.push('في هذه النشرة:'); ps.forEach(function (p) { d.push('• ' + p.title); }); d.push(''); }
    else { d.push(shortText((ps[0].narration || '').trim(), 400)); d.push(''); }
    if (chapters) { d.push('الفصول:'); chapters.forEach(function (c) { d.push(ytTime(c.at) + ' ' + c.title); }); d.push(''); }
    d.push(n > 1 ? 'التفاصيل الكاملة لكل خبر:' : 'التفاصيل الكاملة:');
    ps.forEach(function (p) { var l = storyLink(p); if (l) d.push((n > 1 ? '▪ ' + shortText(p.title, 60) + '\n' : '') + l); });
    d.push('', 'تابعوا آخر الأخبار على ' + A.ARTICLE_HOST.replace(/^https?:\/\//, ''), '', tags.join(' '));
    var cap = [];
    cap.push('📺 ' + head + ' | ' + date, '');
    ps.forEach(function (p) { cap.push((n > 1 ? '🔴 ' : '') + p.title); });
    cap.push('', 'التفاصيل على syria24.news', '', tags.join(' '));
    return {
      title: title, desc: d.join('\n'), caption: cap.join('\n'), tags: tags.join(' '), chapters: chapters, why: why,
      count: n, total: total, size: o.size, subs: !!(o.subtitles && o.narration), made: new Date()
    };
  }

  function viewPack() {
    var k = S.pack;
    if (!k) return '<div class="bn-err">أنشئ النشرة أولاً من الخطوة ④.</div>';
    function field(id, label, val, rows, hint) {
      return '<div style="margin-bottom:12px"><div class="bn-row" style="margin-bottom:4px"><b style="font-size:13px;flex:1">' + label + '</b>' +
        '<button type="button" class="bn-mini" data-copy="' + id + '">📋 نسخ</button></div>' +
        (rows === 1 ? '<input type="text" id="' + id + '" value="' + esc(val) + '" style="width:100%">'
                    : '<textarea id="' + id + '" rows="' + rows + '" style="width:100%;font:inherit;font-size:13px;line-height:1.7">' + esc(val) + '</textarea>') +
        (hint ? '<div style="font-size:11px;color:#999;line-height:1.7;margin-top:3px">' + hint + '</div>' : '') + '</div>';
    }
    var made = k.made.toLocaleTimeString('ar-SY-u-nu-latn', { hour: '2-digit', minute: '2-digit' });
    return '<div class="bn-cols"><div class="bn-panel"><h3>📝 نصوص النشر (عدّلها كما تشاء قبل النسخ)</h3>' +
        field('bnPkTitle', '▶️ عنوان يوتيوب', k.title, 1, 'حتى 100 حرف (الآن ' + k.title.length + ').') +
        field('bnPkDesc', '📄 وصف يوتيوب', k.desc, 12,
          k.chapters ? '✅ فيه ' + k.chapters.length + ' فصول: يوتيوب يقسم شريط الفيديو بها تلقائياً (بشرط أن تبقى في الوصف كما هي).' : 'ℹ️ بلا فصول: ' + k.why) +
        field('bnPkCap', '📱 نص المنشور (فيسبوك، إنستغرام، تيك توك)', k.caption, 7) +
        field('bnPkTags', '#️⃣ الوسوم', k.tags, 1, 'أول 3 وسوم تظهر فوق عنوان الفيديو في يوتيوب.') +
      '</div><div class="bn-panel"><h3>🖼️ صورة الغلاف</h3>' +
        (k.coverUrl ? '<img src="' + k.coverUrl + '" alt="" style="width:100%;border-radius:8px;border:1px solid var(--border)">' +
          '<div style="font-size:11.5px;color:#999;line-height:1.7;margin:6px 0 8px">صور أول ' + Math.min(4, k.count) + ' أخبار وعنوان الخبر الأول. صارت صورة الغلاف في الاستوديو أيضاً.</div>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="bnPkCover">⬇️ تنزيل صورة الغلاف</button>'
          : '<div class="bn-warn">تعذّر رسم صورة الغلاف.</div>') +
        '<h3 style="margin-top:14px">⬇️ ملفات</h3><div class="bn-row">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="bnPkTxt">📄 كل النصوص في ملف</button>' +
          (k.subs ? '<button type="button" class="btn btn-secondary btn-sm" id="bnPkSrt">💬 ملف الترجمة SRT</button>' : '') +
        '</div>' +
        '<div style="font-size:11.5px;color:#999;line-height:1.8;margin-top:8px">هذه الحزمة من إنشاء الساعة ' + made + ' (' + k.count + ' أخبار، ' + fmtDur(k.total) + '). إن غيّرت الأخبار فأعد الإنشاء من «④» لتتجدد.</div>' +
      '</div></div>';
  }

  function download(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function copyText(id, btn) {
    var el = $(id), v = el.value;
    var done = function () { btn.textContent = '✅ نُسخ'; setTimeout(function () { btn.textContent = '📋 نسخ'; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, function () { el.select(); document.execCommand('copy'); done(); });
    else { el.select(); document.execCommand('copy'); done(); }
  }
  function onPackClick(e) {
    var t = e.target.closest('button');
    if (!t || !S.pack) return;
    if (t.hasAttribute('data-copy')) { copyText(t.getAttribute('data-copy'), t); return; }
    if (t.id === 'bnPkCover' && S.pack.cover) download(S.pack.cover, S.pack.cover.name);
    if (t.id === 'bnPkSrt') { var b = $('btnSubSrt'); if (b) b.click(); }
    if (t.id === 'bnPkTxt') {
      var txt = '▶️ العنوان:\n' + $('bnPkTitle').value + '\n\n📄 الوصف:\n' + $('bnPkDesc').value + '\n\n📱 المنشور:\n' + $('bnPkCap').value + '\n\n#️⃣ الوسوم:\n' + $('bnPkTags').value + '\n';
      download(new Blob(['\ufeff' + txt], { type: 'text/plain;charset=utf-8' }), 'S24News_publish_' + stamp() + '.txt');
    }
  }

  // صورة الغلاف بمقاس الفيديو: شبكة من صور أول الأخبار، وعنوان الخبر الأول كبيراً (يُقرأ في المصغّرات)
  function makeCover(files, ps) {
    return Promise.all(files.map(function (f) { return createImageBitmap(f).catch(function () { return null; }); })).then(function (bmps) {
      bmps = bmps.filter(Boolean);
      var k = cardCanvas(), g = k.g, W = k.W, H = k.H, u = k.u, tall = H > W, gap = Math.round(6 * u);
      g.fillStyle = '#10131c'; g.fillRect(0, 0, W, H);
      var n = bmps.length, cells;
      // الخلايا من اليمين (الخبر الأول في أكبر خلية)
      if (n <= 1) cells = [[0, 0, W, H]];
      else if (n === 2) cells = tall ? [[0, 0, W, H / 2], [0, H / 2, W, H / 2]] : [[W / 2, 0, W / 2, H], [0, 0, W / 2, H]];
      else if (n === 3) cells = tall ? [[0, 0, W, H * 0.55], [W / 2, H * 0.55, W / 2, H * 0.45], [0, H * 0.55, W / 2, H * 0.45]]
                                     : [[W * 0.4, 0, W * 0.6, H], [0, 0, W * 0.4, H / 2], [0, H / 2, W * 0.4, H / 2]];
      else cells = [[W / 2, 0, W / 2, H / 2], [0, 0, W / 2, H / 2], [W / 2, H / 2, W / 2, H / 2], [0, H / 2, W / 2, H / 2]];
      bmps.forEach(function (b, i) {
        var c = cells[i]; if (!c) return;
        var x = c[0] + (c[0] > 0 ? gap / 2 : 0), y = c[1] + (c[1] > 0 ? gap / 2 : 0);
        var w = c[2] - (c[0] > 0 ? gap / 2 : 0) - (c[0] + c[2] < W ? gap / 2 : 0), h = c[3] - (c[1] > 0 ? gap / 2 : 0) - (c[1] + c[3] < H ? gap / 2 : 0);
        var s = Math.max(w / b.width, h / b.height), dw = b.width * s, dh = b.height * s;
        g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
        g.drawImage(b, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
        g.restore();
        b.close && b.close();
      });
      // تعتيم سفلي للعنوان
      var gr = g.createLinearGradient(0, H * 0.35, 0, H);
      gr.addColorStop(0, 'rgba(8,10,16,0)'); gr.addColorStop(0.45, 'rgba(8,10,16,0.78)'); gr.addColorStop(1, 'rgba(8,10,16,0.95)');
      g.fillStyle = gr; g.fillRect(0, H * 0.35, W, H * 0.65);
      var side = W * 0.05, top = H * (tall ? 0.09 : 0.06);   // العمودي: تحت شريط أعلى التطبيقات
      // شارة البرنامج يميناً والتاريخ يساراً
      var label = ps.length > 1 ? brandName() : 'سوريا 24', ls = Math.round(44 * u);
      g.font = 'bold ' + ls + 'px ' + FONT;
      var lw = g.measureText(label).width + ls * 1.3, lh = ls * 1.7;
      g.fillStyle = BRAND; g.beginPath();
      if (g.roundRect) g.roundRect(W - side - lw, top, lw, lh, lh / 2); else g.rect(W - side - lw, top, lw, lh);
      g.fill();
      g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.fillText(label, W - side - lw / 2, top + lh / 2 + ls * 0.05);
      if (!tall) {
        var dt = (function () { try { return new Date().toLocaleDateString('ar-SY-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } })();
        g.font = 'bold ' + Math.round(34 * u) + 'px ' + FONT;
        var dw2 = g.measureText(dt).width + 40 * u;
        g.fillStyle = 'rgba(8,10,16,0.72)'; g.beginPath();
        if (g.roundRect) g.roundRect(side, top, dw2, lh, lh / 2); else g.rect(side, top, dw2, lh);
        g.fill();
        g.fillStyle = '#ffffff'; g.fillText(dt, side + dw2 / 2, top + lh / 2);
      }
      // عنوان الخبر الأول + «و4 أخبار أخرى»
      var ts = Math.round((tall ? 74 : 80) * u);
      g.font = 'bold ' + ts + 'px ' + FONT; g.textAlign = 'right';
      // في العمودي: أسفل الشاشة (نحو 25%) وجانبها الأيمن تغطيهما أزرار تيك توك وإنستغرام ويوتيوب شورتس،
      // فيُكتب العنوان في الوسط بهامش 12% من الجانبين، وينتهي عند 70% من الارتفاع
      var tside = tall ? W * 0.12 : side, tx = W - tside, bottomY = tall ? H * 0.70 : H - H * 0.07;
      var lines = wrapText(g, ps[0].title, W - tside * 2, tall ? 4 : 2);
      var m = ps.length - 1, more = m === 1 ? 'وخبر آخر' : m === 2 ? 'وخبران آخران' : m > 2 ? 'و' + m + ' أخبار أخرى' : '';
      var ms = Math.round(44 * u), y = bottomY - (more ? ms * 2.2 : 0) - (lines.length - 1) * ts * 1.3;
      if (tall) {   // تعتيم إضافي خلف العنوان في الوسط
        var g2 = g.createLinearGradient(0, y - ts * 2.2, 0, bottomY + ms);
        g2.addColorStop(0, 'rgba(8,10,16,0)'); g2.addColorStop(0.3, 'rgba(8,10,16,0.7)'); g2.addColorStop(1, 'rgba(8,10,16,0.85)');
        g.fillStyle = g2; g.fillRect(0, y - ts * 2.2, W, bottomY + ms * 1.2 - (y - ts * 2.2));
        g.font = 'bold ' + ts + 'px ' + FONT;
      }
      var col = sectionColor(ps[0].art && ps[0].art.section);
      g.fillStyle = col; g.fillRect(tx + 10 * u, y - ts * 0.55, 10 * u, ts * 1.3 * lines.length - ts * 0.2);
      g.fillStyle = '#ffffff';
      g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 12 * u;
      lines.forEach(function (ln, j) { g.fillText(ln, tx, y + j * ts * 1.3); });
      g.shadowBlur = 0;
      if (more) { g.font = 'bold ' + ms + 'px ' + FONT; g.fillStyle = BRAND; g.fillText(more, tx, bottomY); }
      return toBlob(k);
    });
  }

  var card = $('articleCard');
  if (card) {
    var row = document.createElement('div');
    row.style.cssText = 'margin-top:10px;padding-top:10px;border-top:1px dashed var(--border);display:flex;gap:8px;align-items:center;flex-wrap:wrap';
    row.innerHTML = '<button type="button" class="btn btn-primary btn-sm" id="btnBulletin">📺 نشرة من عدة أخبار</button>' +
      '<span style="font-size:11.5px;color:#888;line-height:1.6;flex:1;min-width:180px">اختر حتى 10 أخبار من الموقع، فتصير نشرة فيديو واحدة بتعليق صوتي وموسيقى.</span>';
    card.appendChild(row);
    $('btnBulletin').addEventListener('click', open);
  }
  var split = $('btnAddLongSplit');
  if (split) {
    var tb = document.createElement('button');
    tb.type = 'button'; tb.className = 'media-type-btn'; tb.id = 'btnTagsAll';
    tb.style.cssText = 'width:auto;padding:7px 14px;font-size:12px;';
    tb.title = 'إظهار أو إخفاء شارتي القسم والمكان في كل اللقطات مرة واحدة';
    tb.textContent = '🏷️ الشارات';
    split.parentNode.insertBefore(tb, split.nextSibling);
    tb.addEventListener('click', function () {
      var imgs = A.imageItems.filter(function (it) { return it.type !== 'video' || it.showTextOverlay !== false; });
      if (!imgs.length) return;
      var anyOn = imgs.some(function (it) { return it.showNewsType || it.showNewsLocation; });
      var n = 0;
      imgs.forEach(function (it) {
        if (anyOn) { it.showNewsType = false; it.showNewsLocation = false; n++; }
        else {
          if (it.newsType) { it.showNewsType = true; n++; }
          if (it.newsLocation) { it.showNewsLocation = true; }
        }
      });
      if (!anyOn && !n) { alert('لا توجد شارة مكتوبة في اللقطات. اكتب القسم والمكان من «🏷️ تصنيف الخبر» في لقطة، أو الافتراضي في تبويب الإعدادات.'); return; }
      if (typeof A.closeDetail === 'function') A.closeDetail();
      A.renderMediaGrid(); A.markDirty();
      if (typeof A.scheduleHistory === 'function') A.scheduleHistory(0);
      log('🏷️', anyOn ? 'أُخفيت الشارات من كل اللقطات.' : 'أُظهرت الشارات في كل اللقطات.');
      if (typeof A.statusDiv !== 'undefined') { A.statusDiv.textContent = anyOn ? '🏷️ أُخفيت الشارات من كل اللقطات' : '🏷️ ظهرت الشارات في كل اللقطات'; setTimeout(function () { A.statusDiv.textContent = ''; }, 2500); }
    });
  }

  // ============================================================
  // ⚠️ v7.5 — حارس التوقيت: صوت النشرة ممزوج على مدد اللقطات ومقاس الفيديو لحظة الإنشاء.
  // أي تغيير بعدها (مدة لقطة، حذف أو إضافة أو نقل، المقاس) يُخرج الصوت والترجمة والفصول عن الصور، فيُنبَّه إليه.
  // ============================================================
  function bnTag(it) { return it.bulletin ? String(it.bulletin.card || it.bulletin.story) : 'x'; }
  function bnStruct() { return A.imageItems.map(bnTag).join('|'); }
  function bnSig() { return A.imageItems.map(function (it) { return bnTag(it) + ':' + (+it.duration).toFixed(2); }).join('|') + '@' + A.OUT_W + 'x' + A.OUT_H; }
  function bnFirst() { return A.imageItems.find(function (it) { return it.bulletin && it.bulletin.sig; }); }

  var grid = $('mediaGridPanel');
  var warn = document.createElement('div');
  warn.id = 'bnWarn';
  warn.style.cssText = 'display:none;margin-bottom:10px;padding:10px 12px;border:1px solid #e0a020;border-radius:10px;background:rgba(224,160,32,.10);font-size:12.5px;line-height:1.8';
  if (grid) grid.parentNode.insertBefore(warn, grid);
  var dismissed = '';
  function checkTiming() {
    var b = bnFirst(), tb = $('btnBnOverlay');
    if (tb) tb.style.display = b ? '' : 'none';
    if (!b || A.isExporting || A.batchRunning || !A.voiceBuffer) { warn.style.display = 'none'; return; }
    var sig = bnSig();
    if (sig === b.bulletin.sig || sig === dismissed) { warn.style.display = 'none'; return; }
    var why = [], btns = '';
    var durs = A.imageItems.some(function (it) { return it.bulletin && it.bulletin.dur && Math.abs(it.duration - it.bulletin.dur) > 0.01; });
    var size = b.bulletin.size && (b.bulletin.size[0] !== A.OUT_W || b.bulletin.size[1] !== A.OUT_H);
    var struct = bnStruct() !== b.bulletin.struct;
    if (durs) { why.push('مدة لقطة أو أكثر'); btns += '<button type="button" class="bn-mini" id="bnFixDur">↺ إرجاع المدد الأصلية</button> '; }
    if (size) { why.push('مقاس الفيديو (البطاقات مرسومة بالمقاس الأول)'); btns += '<button type="button" class="bn-mini" id="bnFixSize">↺ إرجاع المقاس</button> '; }
    if (struct) why.push('عدد اللقطات أو ترتيبها — استعمل ↶ تراجع، أو أعد «إنشاء النشرة»');
    if (!why.length) { warn.style.display = 'none'; return; }
    var key = why.join('|') + sig;
    if (warn.getAttribute('data-k') !== key) {
      warn.setAttribute('data-k', key);
      warn.innerHTML = '⚠️ <b>صوت النشرة لم يعد مطابقاً للصور.</b> التعليق والموسيقى والترجمة مركّبة على التوقيت الأصلي، وتغيّر: ' + why.join('، ') + '.' +
        '<div style="margin-top:6px">' + btns + '<button type="button" class="bn-mini" id="bnFixIgnore" title="إن كان التغيير مقصوداً">إخفاء التنبيه</button></div>';
    }
    warn.style.display = '';
  }
  warn.addEventListener('click', function (e) {
    var t = e.target;
    if (t.id === 'bnFixDur') {
      A.imageItems.forEach(function (it) { if (it.bulletin && it.bulletin.dur) it.duration = it.bulletin.dur; });
      if (typeof A.closeDetail === 'function') A.closeDetail();
      A.renderMediaGrid(); A.updateTotalDuration(); A.updateSidebarInfo(); A.markDirty();
      if (typeof A.scheduleHistory === 'function') A.scheduleHistory(0);
      log('↺', 'أُرجعت مدد لقطات النشرة إلى توقيت صوتها.');
    }
    if (t.id === 'bnFixSize') { var b = bnFirst(); if (b) setSize(b.bulletin.sizeKey); }
    if (t.id === 'bnFixIgnore') dismissed = bnSig();
    checkTiming();
  });
  setInterval(checkTiming, 1000);

  // ▬ v7.5 — العدّاد وشريط التقدّم بعد الإنشاء: تشغيل وإطفاء لكل النشرة بلا إعادة إنشاء
  var tagsBtn = $('btnTagsAll');
  if (tagsBtn) {
    var ob = document.createElement('button');
    ob.type = 'button'; ob.className = 'media-type-btn'; ob.id = 'btnBnOverlay';
    ob.style.cssText = 'width:auto;padding:7px 14px;font-size:12px;display:none';
    ob.title = 'إظهار أو إخفاء شريط التقدّم والعدّاد «2 من 5» في النشرة';
    ob.textContent = '▬ العدّاد والشريط';
    tagsBtn.parentNode.insertBefore(ob, tagsBtn.nextSibling);
    ob.addEventListener('click', function () {
      var its = A.imageItems.filter(function (it) { return it.bulletin; });
      if (!its.length) return;
      var p = its.some(function (it) { return it.bulletin.progress; }), c = its.some(function (it) { return it.bulletin.counter; });
      // دورة: الاثنان ← الشريط فقط ← العدّاد فقط ← لا شيء ← الاثنان
      var next = p && c ? [true, false] : p ? [false, true] : c ? [false, false] : [true, true];
      its.forEach(function (it) { it.bulletin.progress = next[0]; it.bulletin.counter = next[1]; });
      A.markDirty();
      if (typeof A.scheduleHistory === 'function') A.scheduleHistory(0);
      var msg = next[0] && next[1] ? 'شريط التقدّم والعدّاد ظاهران' : next[0] ? 'شريط التقدّم فقط' : next[1] ? 'العدّاد فقط' : 'أُخفي شريط التقدّم والعدّاد';
      log('▬', msg + '.');
      if (typeof A.statusDiv !== 'undefined') { A.statusDiv.textContent = '▬ ' + msg; setTimeout(function () { A.statusDiv.textContent = ''; }, 2500); }
    });
  }

  window.S24Bulletin = { open: open };
})();
