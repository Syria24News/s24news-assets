/* ============================================================
   S24News — الإعدادات العامة (يُحمَّل أولاً قبل كل شيء)
   إعدادات Firebase · formatArabicDate · labelMap وتنظيف العناوين
   ⚠️ سطر استدعاء هذا الملف يجب أن يبقى الأول في القالب
   ============================================================ */

/* ============ 0) مفتاح سرعة الجلب — طريق العودة (19 أكتوبر 2026) ============
   'activity' = الجلب حسب النشاط: سريع وقت العاجل/التغطية النشطة، ونسخ محفوظة وقراءات قليلة وقت الهدوء (توفير الحصة)
   'full'     = السرعة الكاملة دائماً: كل الأنظمة تعمل بإيقاعها النشط في كل وقت (تزيد قراءات Firestore، وكلفتها على خطة Blaze)
   يقرؤه: breaking-news.js، important-news.js، live-home.js (صندوق التغطيات في الرئيسية)، صفحة lbs24n (وكل نظام يُبنى لاحقاً بالجلب حسب النشاط، كالاستطلاعات).
   لتقصير الفترات أكثر في وضع 'full': عدّل ثوابت ACTIVE في كل ملف (مذكورة في ROADMAP ← «طريق العودة»).
   مزامنة التغطية في Apps Script لها مفتاحها الخاص: CONFIG.ALWAYS_ON في Syria24_Coverage_Sync. */
window.S24_SPEED = 'activity';

/* ============ 1) إعدادات Firebase + تنسيق التاريخ ============ */
  window.S24_FIREBASE_CONFIG = {
    apiKey: "AIzaSyBD8sDOnDXtWnzLGbGZI-w45OqTKJ6M5KI",
    authDomain: "s24n-views.firebaseapp.com",
    databaseURL: "https://s24n-views-default-rtdb.firebaseio.com",
    projectId: "s24n-views",
    storageBucket: "s24n-views.firebasestorage.app",
    messagingSenderId: "535339260420",
    appId: "1:535339260420:web:11e4d95694df6cc4def351"
  };
 
  // ================================================================================
  // 📅 نظام تحويل التاريخ إلى عربي جميل
  // ================================================================================
    window.formatArabicDate = function(isoDate, includeTime) {
    if (!isoDate || isoDate.trim() === '') return 'غير متوفر';
    
    try {
        const date = new Date(isoDate);
        if (isNaN(date.getTime())) return 'تاريخ غير صحيح';

        const parts = new Intl.DateTimeFormat('en-GB', {
            day: 'numeric', month: 'numeric', year: 'numeric',
            hour: '2-digit', minute: '2-digit', hour12: false,
            timeZone: 'Asia/Damascus'
        }).formatToParts(date);

        const get = (type) => parts.find(p => p.type === type).value;
        const dateStr = `${get('day')}/${get('month')}/${get('year')}`;

        if (!includeTime) return dateStr;
        return `${dateStr} ${get('hour')}:${get('minute')} (دمشق)`;
    } catch(e) {
        return isoDate;
    }
};
 
  // ملء التواريخ عند تحميل الصفحة
  document.addEventListener('DOMContentLoaded', function() {
      const pubElement = document.getElementById('pub-iso');
      const updElement = document.getElementById('upd-iso');
      
      if (pubElement) {
          const pubDate = pubElement.textContent.trim();
                    const formattedPub = window.formatArabicDate(pubDate, false);
          const pubDisplay = document.getElementById('published-date');
          if (pubDisplay) {
              pubDisplay.textContent = formattedPub;
              pubDisplay.style.fontWeight = '600';
          }
      }
      
      if (updElement) {
          const updDate = updElement.textContent.trim();
                    const formattedUpd = window.formatArabicDate(updDate, true);
          const updDisplay = document.getElementById('updated-date');
          if (updDisplay) {
              updDisplay.textContent = formattedUpd;
              updDisplay.style.fontWeight = '600';
          }
      }
  });
  // ================================================================================

/* ============ 2) قاموس الوسوم — المصدر الوحيد لكل ما يخص الأقسام ============
   كل وسم: [الاسم القصير, الاسم الكامل, متغيّر اللون, الوصف, الاسم المخصّص, اسم الشارة]
     • القصير: شارة المقال
     • الكامل: رأس صفحة القسم وعنوان التبويب وقائمة الأقسام
     • اللون: متغيّر CSS من القالب (cat.xxx ← --sy-xxx)، ودرجته تُغيَّر من «تخصيص» بلوغر.
       المتغيّر مع لون احتياطي («--sy-docfilms, #5E35B1») يعمل حتى قبل إضافة المتغيّر إلى القالب.
     • الوصف: السطر تحت رأس صفحة القسم
     • الاسم المخصّص (اختياري): اسم ثالث يُستعمل حيث يُختار «مخصّص» (15 نوفمبر 2026)
     • اسم الشارة (اختياري): استثناء لشارة هذا القسم وحده — 'short' أو 'full' أو 'custom'،
       وفارغ = يتبع جدول «أماكن الظهور» (S24_PLACES أدناه)
   أي تعديل على اسم قسم أو لونه أو وصفه يكون هنا فقط —
   category-colors.js وlabel-header.js يقرآن من هذا القاموس.
   (18 أكتوبر 2026: توحيد بعد أن كانت الأسماء والألوان مكررة ومتضاربة في ثلاثة ملفات) */
window.S24_TAGS = window.S24_TAGS || {
  '*Sy': ['سوريا',         'أخبار سوريا',      '--sy-syria, #C0392B',      'جميع أخبار سوريا المحلية والدولية'],
  '*L':  ['محلي',          'الشأن المحلي',     '--sy-light-green',         'أخبار محلية ومستجدات الساحة السورية'],
  '*P':  ['سياسي',         'سياسة',            '--sy-dark-green',          'تحليل الأحداث السياسية والقرارات'],
  '*SW': ['سوريا والعالم', 'سوريا والعالم',    '--sy-syworld, #8E1B2E',    'تغطية شاملة لسوريا والعالم'],
  '*AN': ['عربي',          'العالم العربي',    '--sy-ArabNews',            'أخبار العالم العربي والقضايا العربية', 'أخبار العالم العربي', 'custom'],
  '*WN': ['أخبار العالم',  'أخبار العالم',     '--sy-INT',                 'تغطية شاملة لأبرز الأحداث في العالم'],
  '*E':  ['اقتصاد',        'اقتصاد',           '--sy-Econ',                'متابعة الأسواق والاقتصاد والاستثمارات'],
  '*S':  ['رياضة',         'الرياضة',          '--sy-sport',               'آخر أخبار الرياضة والدوريات والبطولات'],
  '*M':  ['منوعات',        'منوعات',           '--sy-purple',              'موضوعات متنوعة ومتفرقة مهمة'],
  '*Z':  ['تقارير',        'تقارير وتحقيقات',  '--sy-Reports',             'تقارير شاملة وتحقيقات استقصائية'],
  '*C':  ['ثقافة',         'الصحيفة الثقافية', '--sy-culture',             'أخبار الثقافة والفنون والآداب'],
  '*D':  ['تعليم',         'تربية وتعليم',     '--sy-education',           'أخبار التعليم والدراسة والمناهج'],
  '*H':  ['صحة',           'الصحة والعلوم',    '--sy-health',              'أخبار الصحة والطب والعافية'],
  '*U':  ['وثائق',         'وثائق ومذكرات',    '--sy-docs',                'وثائق تاريخية ومذكرات وشهادات سياسية'],
  '*DF': ['وثائقي',        'أفلام وثائقية',    '--sy-docfilms, #5E35B1',   'أفلام وثائقية مختارة عن سوريا والعالم'],
  '*A':  ['عاجل',          'الأخبار العاجلة',  '--color-red',              'آخر الأخبار العاجلة والمستجدات المهمة']
};
/* ============ 2-ب) أقسام لوحة 24 فوق القاموس (site_settings/sections) ============
   تبويب «الأقسام» في لوحة 24 يضيف أقساماً وفروعاً أو يعدّلها أو يوقفها.
   - يُطبَّق فوراً من كاش جهاز الزائر (بلا انتظار شبكة، فلا تظهر الشارة برمزها لحظة التحميل).
   - يُجلب من Firestore مرة كل 6 ساعات على الأكثر (قراءة واحدة)، ويُستعمل من الصفحة التالية.
   - إن تعذّر الجلب أو لم يوجد مستند: يبقى القاموس أعلاه كما هو.
   لون مخصص #RRGGBB يُحوَّل إلى '--sy-none, #RRGGBB' ليعمل داخل var() كبقية المتغيرات. */
window.S24_BRANCHES = window.S24_BRANCHES || {};
// فروع موقوفة من اللوحة (15 ديسمبر 2026): category-colors.js يحذفها من الألوان والأولوية، فيُوقَف بها فرع مكتوب في الكود أيضاً
window.S24_BRANCHES_OFF = window.S24_BRANCHES_OFF || {};
// أزرار رأس القسم من لوحة 24 (17 ديسمبر 2026): tags.<رمز>.buttons ← { '*Sy': [ { title, style, items: [ { n, t } ] } ] }
// label-header.js يرسمها بدل أزرار القالب في رأس القسم؛ القسم الذي لا أزرار له في اللوحة يبقى على أزرار القالب
window.S24_HEADER_BTNS = window.S24_HEADER_BTNS || {};
/* ============ 2-أ) أماكن الظهور — أيّ اسم يظهر في كل مكان (15 نوفمبر 2026) ============
   القيم: 'short' (القصير) أو 'full' (الكامل) أو 'custom' (المخصّص، وإن كان فارغاً فالقصير).
   تُغيَّر من تبويب «الأقسام» في لوحة 24 (حقل places)، وهذه القيم الافتراضية.
   رابط القسم بالعربية في شريط المتصفح خارج هذا الجدول: مربوط بالاسم القصير دائماً (انظر 2-ج).
   القائمة الجانبية اليمنى خارجه أيضاً: أسماؤها مكتوبة في أداة LinkList2 في «التنسيق». */
window.S24_PLACES = window.S24_PLACES || {
  badge: 'short',    // شارة المقال فوق العنوان
  header: 'full',    // رأس صفحة القسم
  tab: 'full',       // عنوان تبويب المتصفح في صفحة القسم
  catlist: 'full',   // قائمة الأقسام الثمانية في الرئيسية
  home: 'short'      // الكتل الأربع في الرئيسية (اقتصاد، منوعات، صحة، تعليم)
};
(function () {
  // v2 (15 ديسمبر 2026): الكاش صار يحفظ places أيضاً؛ تغيير المفتاح يجلب المستند من جديد مرة واحدة لكل زائر
  // v3 (15 ديسمبر 2026): ويحفظ priority (سلّم الأولويات) أيضاً
  // v4 (15 ديسمبر 2026): ويحفظ hidden (الوسوم المخفية بالاسم، تقرؤها misc.js) أيضاً
  // v5 (23 ديسمبر 2026): أزرار الرأس تقبل روابط صفحات (/p/…)؛ المفتاح الجديد يجلبها لكل زائر فوراً بدل انتظار 6 ساعات
  var KEY = 's24_sections_v5', TTL = 6 * 60 * 60 * 1000;
  var DOC = 'https://firestore.googleapis.com/v1/projects/s24n-views/databases/(default)/documents/site_settings/sections';
  function col(c) { c = String(c || ''); return /^#[0-9a-fA-F]{6}$/.test(c) ? '--sy-none, ' + c : c; }
  // فك قيم Firestore REST إلى قيم عادية (نسخة صغيرة مستقلة: utils.js قد لا يكون حُمِّل بعد)
  function fv(v) {
    if (!v) return null;
    if ('stringValue' in v) return v.stringValue;
    if ('integerValue' in v) return Number(v.integerValue);
    if ('doubleValue' in v) return Number(v.doubleValue);
    if ('booleanValue' in v) return v.booleanValue;
    if ('arrayValue' in v) return (v.arrayValue.values || []).map(fv);
    if ('mapValue' in v) { var o = {}, f = v.mapValue.fields || {}; for (var k in f) o[k] = fv(f[k]); return o; }
    return null;
  }
  function apply(d) {
    if (!d || typeof d !== 'object') return;
    var t = d.tags || {}, b = d.branches || {}, pl = d.places || {};
    // سلّم الأولويات من اللوحة: category-colors.js يستعمله بدل قائمته إن وُجد
    // الوسوم المخفية بالاسم من اللوحة: misc.js يستعملها بدل قائمته إن حُفظت (ولو فارغة)
    if (Array.isArray(d.hidden)) {
      window.S24_HIDDEN_TAGS = d.hidden.filter(function (k) { return typeof k === 'string' && k; });
    }
    if (Array.isArray(d.priority) && d.priority.length) {
      window.S24_PRIORITY = d.priority.filter(function (k) { return typeof k === 'string' && k; });
    }
    Object.keys(window.S24_PLACES).forEach(function (k) {
      if (/^(short|full|custom)$/.test(pl[k])) window.S24_PLACES[k] = pl[k];
    });
    Object.keys(t).forEach(function (k) {
      var x = t[k] || {};
      if (!/^\*[A-Za-z]{1,4}$/.test(k)) return;
      if (x.active === false) { delete window.S24_TAGS[k]; return; }
      if (Array.isArray(x.buttons) && x.buttons.length) window.S24_HEADER_BTNS[k] = x.buttons;
      var base = window.S24_TAGS[k] || [];
      window.S24_TAGS[k] = [x.short || base[0] || k, x.full || base[1] || x.short || k,
        col(x.color) || base[2] || '--sy-green', x.desc != null ? x.desc : (base[3] || ''),
        x.custom != null ? x.custom : (base[4] || ''), x.badge != null ? x.badge : (base[5] || '')];
    });
    Object.keys(b).forEach(function (k) {
      var x = b[k] || {};
      if (x.active === false) { window.S24_BRANCHES_OFF[k] = true; return; }
      window.S24_BRANCHES[k] = { color: col(x.color) || '--sy-green', parent: x.parent || '', order: Number(x.order) || 0,
        label: typeof x.label === 'string' ? x.label.trim() : '' };   // label: الاسم الظاهر للزوار (2.2)
    });
  }
  var rec = null;
  try { rec = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  apply(rec && rec.data);
  if (rec && rec.ts && Date.now() - rec.ts < TTL) return;
  try {
    fetch(DOC).then(function (r) {
      if (r.status === 404) return {};
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json().then(function (j) { return fv({ mapValue: { fields: j.fields || {} } }) || {}; });
    }).then(function (d) {
      try { localStorage.setItem(KEY, JSON.stringify({ ts: Date.now(), data: { tags: d.tags || {}, branches: d.branches || {}, places: d.places || {}, priority: Array.isArray(d.priority) ? d.priority : [], hidden: Array.isArray(d.hidden) ? d.hidden : null } })); } catch (e) {}
      // أزرار رأس القسم (17 ديسمبر 2026): تُطبَّق من الجلب الجديد في الصفحة نفسها، لا من الصفحة التالية،
      // فلا يرى الزائر الجديد (بلا كاش) أزرار القالب، ولا يبقى على أزرار قديمة. label-header.js يستمع للحدث ويعيد الرسم.
      var hb = {}, tg = d.tags || {};
      Object.keys(tg).forEach(function (k) {
        var x = tg[k] || {};
        if (/^\*[A-Za-z]{1,4}$/.test(k) && x.active !== false && Array.isArray(x.buttons) && x.buttons.length) hb[k] = x.buttons;
      });
      window.S24_HEADER_BTNS = hb;
      try { document.dispatchEvent(new Event('s24:header-btns')); } catch (e) {}
    }).catch(function (e) { console.warn('[S24 sections] تعذّر الجلب', e); });
  } catch (e) {}
})();

// خريطة حقل واحد لكل الوسوم: S24TagNames('short' | 'full' | 'color' | 'desc') ← { '*S': ..., ... }
// ('color' يُرجع اسم المتغيّر كما هو، مثل '--sy-sport'؛ يُلفّ بـ var() عند الاستخدام)
window.S24TagNames = function (kind) {
  var i = { short: 0, full: 1, color: 2, desc: 3 }[kind];
  if (i === undefined) i = 1;
  var out = {};
  Object.keys(window.S24_TAGS).forEach(function (k) { out[k] = window.S24_TAGS[k][i]; });
  return out;
};
// اسم القسم في مكان معيّن حسب «أماكن الظهور»: S24TagName('*AN', 'badge') ← 'أخبار العالم العربي'
// للشارة: استثناء القسم (العنصر السادس) يغلب الجدول العام. يُرجع '' إن لم يكن الرمز قسماً.
window.S24TagName = function (code, place) {
  var t = window.S24_TAGS[code];
  if (!t) return '';
  var how = (place === 'badge' && t[5]) || window.S24_PLACES[place] || 'full';
  if (how === 'custom') return t[4] || t[0];
  return how === 'short' ? t[0] : (t[1] || t[0]);
};
// الأسماء الكاملة متاحة فوراً لكل الأسكريبتات (قائمة الأقسام في category-colors.js تستخدمها)
window.labelMap = window.S24TagNames('full');

/* ============ 2-ب) «شورت فيديو وحده» (1 يناير 2027، بطلب حسان) ============
   الشورت نوعان، وكلاهما بالوسم *SH:
   1) شورت له مقالة (نص مكتوب): مقالة عادية في كل مكان + في «مقاطع قصيرة» وشريط Play، لا في «فيديوهات».
   2) شورت فيديو وحده (صورة + فيديو بلا نص): في «مقاطع قصيرة» وشريط Play فقط، ولا تُفتح مقالته أبداً
      (رابطه يحوَّل إلى مشغّل الشورتس /p/shorts.html?id=…).
   التفريق تلقائي من النص: أقل من 60 حرفاً (بعد حذف الصور والفيديو والمسافات وتذييل الخلاصة) = فيديو وحده.
   كل قائمة أخبار تتخطى النوع الثاني بـ S24IsVideoShort(entry). */
window.S24_SHORT_LABEL = '*SH';
// غلاف بديل لشورت بلا صورة: بطاقة خضراء داكنة عليها شعار سوريا 24 (بدل الرمادي)
window.S24_SHORT_NO_COVER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 640'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%231d4d23'/%3E%3Cstop offset='1' stop-color='%230c2410'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='360' height='640' fill='url(%23g)'/%3E%3Crect x='110' y='230' width='140' height='118' fill='%237cc42a'/%3E%3Ctext x='180' y='326' font-family='Arial,Helvetica,sans-serif' font-size='96' font-weight='900' fill='%23fff' text-anchor='middle'%3E24%3C/text%3E%3Crect x='110' y='348' width='140' height='42' fill='%23000'/%3E%3Ctext x='180' y='380' font-family='Arial,Helvetica,sans-serif' font-size='28' font-weight='700' fill='%23fff' text-anchor='middle' letter-spacing='2'%3ESYRIA%3C/text%3E%3C/svg%3E";
window.S24_SHORT_TEXT_MIN = 60;
window.S24IsBlankShortText = function (raw) {
  var t = String(raw || '')
    .replace(/<div[^>]*blogger-post-footer[\s\S]*?<\/div>/gi, ' ')
    .replace(/<(script|style|iframe|video|noscript)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;|\u00a0/gi, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .replace(/هذا الخبر نُ?شر أولاً? عبر منصة سوريا 24/g, ' ')
    .replace(/\s+/g, '');
  return t.length < window.S24_SHORT_TEXT_MIN;
};
window.S24HasShortLabel = function (entry) {
  return !!entry && (entry.category || []).some(function (c) { return c.term === window.S24_SHORT_LABEL; });
};
window.S24IsVideoShort = function (entry) {
  if (!window.S24HasShortLabel(entry)) return false;
  var raw = (entry.summary && entry.summary.$t) || (entry.content && entry.content.$t) || '';
  return window.S24IsBlankShortText(raw);
};
// رابط المشغّل لمنشور من الخلاصة ('' إن تعذّر)
window.S24ShortPlayerUrl = function (entry) {
  var m = ((entry && entry.id && entry.id.$t) || '').match(/post-(\d+)/);
  return m ? location.origin + '/p/shorts.html?id=' + m[1] : '';
};
// مسارات كل «شورت فيديو وحده» (للقوائم التي لا تقرأ الخلاصة: الأكثر قراءة، المحفوظات…)
// خلاصة *SH صغيرة، وتُحفظ في الجلسة 10 دقائق
window.S24VideoShortPaths = function () {
  if (window.__s24VSP) return window.__s24VSP;
  var KEY = 's24_video_short_paths_v1', TTL = 10 * 60 * 1000;
  try {
    var c = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (c && Date.now() - c.t < TTL) return (window.__s24VSP = Promise.resolve(new Set(c.p)));
  } catch (e) {}
  window.__s24VSP = fetch('/feeds/posts/summary/-/' + encodeURIComponent(window.S24_SHORT_LABEL) + '?alt=json&max-results=150')
    .then(function (r) { return r.ok ? r.json() : {}; })
    .then(function (d) {
      var p = [];
      ((d.feed && d.feed.entry) || []).forEach(function (e) {
        if (!window.S24IsVideoShort(e)) return;
        var alt = (e.link || []).filter(function (l) { return l.rel === 'alternate'; })[0];
        if (alt) { try { p.push(new URL(alt.href).pathname); } catch (x) {} }
      });
      try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), p: p })); } catch (e) {}
      return new Set(p);
    })
    .catch(function () { return new Set(); });
  return window.__s24VSP;
};

/* ============ 2-ج) رابط الأقسام بالعربية في شريط المتصفح (8 نوفمبر 2026) ============
   الرابط الحقيقي للقسم عند بلوغر هو /search/label/*S ولا يتغيّر. هذا الجزء:
   1) يبدّل اسم التبويب فوراً دون انتظار اكتمال بقية الملفات.
   2) بعد اكتمال تحميل الصفحة يعرض في الشريط /search/label/رياضة (عرض فقط، بلا إعادة تحميل)؛
      تأجيله حتى load مقصود لأن ملفات أخرى تقرأ الرابط أثناء التحميل (label-header.js وغيره).
   3) من يفتح الرابط العربي (تحديث الصفحة أو رابط منسوخ) يُحوَّل إلى الرابط الحقيقي، لأن بلوغر لا يعرف
      وسماً بهذا الاسم. (10 نوفمبر 2026) التحويل نُقل من هنا إلى سكربت صغير أول <head> في القالب، لأن
      هذا الملف defer فكانت صفحة «لم نعثر على نتائج» تظهر لحظة قبل التحويل. قائمة map هناك تنسخ الأسماء
      القصيرة أدناه: أي قسم جديد أو اسم قصير يتغيّر يُضاف إليها أيضاً (التذكير ظاهر في لوحة 24 ← الأقسام).
   الأسماء من القاموس نفسه (الاسم القصير). الرابط الرسمي (Canonical) يبقى كما هو.
   تنبيه: أي قسم جديد بنجمة يجب ألا يطابق اسمه القصير وسماً عادياً عليه مقالات، وإلا أضيفوه إلى SKIP. */
(function () {
  var PREFIX = '/search/label/', SKIP = {};
  if (location.pathname.indexOf(PREFIX) !== 0) return;
  var current;
  try { current = decodeURIComponent(location.pathname.slice(PREFIX.length)); } catch (e) { return; }

  function aliasOf(k) { return String(window.S24_TAGS[k][0]).trim().replace(/\s+/g, '-'); }
  // فرع له «اسم ظاهر» في لوحة 24: يظهر في عنوان التبويب بدل التسمية (15 ديسمبر 2026)
  var br = window.S24_BRANCHES[current];
  if (br && br.label) document.title = document.title.replace(current, br.label);
  if (!window.S24_TAGS[current] || SKIP[current]) return;

  document.title = document.title.replace(current, window.S24TagName(current, 'tab'));

  function showArabic() {
    try { history.replaceState(history.state, '', PREFIX + encodeURIComponent(aliasOf(current)) + location.search + location.hash); } catch (e) {}
  }
  if (document.readyState === 'complete') showArabic();
  else window.addEventListener('load', showArabic);
})();

/* ============ 3) تنظيف العناوين ============ */
document.addEventListener("DOMContentLoaded", function() {
  
  
  // ══════════════════════════════════════════════════════════════
  // 2️⃣ تنظيف عنوان الصفحة في المتصفح
  // ══════════════════════════════════════════════════════════════
  var pageTitle = document.title;
  
  Object.keys(window.labelMap).sort(function(a, b) { return b.length - a.length; }).forEach(function(symbol) {
    if (pageTitle.includes(symbol)) {
      pageTitle = pageTitle.replace(symbol, window.labelMap[symbol]);
    }
  });
  
  document.title = pageTitle;
  
});
