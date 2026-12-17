/* ============================================================
   S24News — وحدة الأقسام في لوحة التحكم (admin/js/sections.js)
   الإصدار 2.7 — 17 ديسمبر 2026: تنسيق نافذة التعديل (المسافات وإطار مجموعة الأزرار كانت مكتوبة لـ #scView والنافذة خارجه)،
               وأرقام «الترتيب» لاتينية (lang="en")
   الإصدار 2.6 — 17 ديسمبر 2026: «استعادة الافتراضي» لا تمسّ أزرار رأس القسم: تعيد الاسم والوصف واللون والشارة والتشغيل فقط،
               ولا تظهر إلا إن اختلف أحدها عن config.js (نسخ الأزرار وحده لا يجعل القسم «معدّلاً»)؛ وشارة «أزرار من اللوحة»
   الإصدار 2.5 — 17 ديسمبر 2026: أزرار رأس القسم: لون للزر آخر السطر (#RRGGBB أو --sy-…)، وخانة «تظهر فقط في صفحات أزرارها»
               مع «وأيضاً في» (only/also)، لمجموعات القالب الفرعية مثل «الدوريات» التي لا تظهر إلا في صفحاتها
   الإصدار 2.4 — 17 ديسمبر 2026: «أزرار رأس القسم» في نافذة القسم الرئيسي: مجموعات (عنوان + شكل + أسماء التسميات)
               تُحفظ في tags.<رمز>.buttons، وlabel-header.js يرسمها في رأس صفحة القسم بدل أزرار القالب
   الإصدار 2.3 — 15 ديسمبر 2026: نص دليل «طريقة العمل في الأقسام» انتقل إلى admin/js/help.js (المفتاح sections)،
               وزر «؟» هنا يفتح النافذة المشتركة نفسها التي يفتحها زر «؟» في رأس اللوحة
   الإصدار 2.2 — 15 ديسمبر 2026: «الاسم الظاهر» للفرع (label): يغيّر ما يراه الزائر على الشارة ورأس صفحة التسمية وعنوان التبويب
               دون تغيير التسمية في بلوغر؛ فارغ = اسم التسمية (أو ترجمة الكود في category-colors.js)
   الإصدار 2.1 — 15 ديسمبر 2026: الفروع في شجرة واحدة مجمّعة تحت أقسامها (فروع اللوحة والكود معاً) مع بحث بالاسم؛
               القسم الأم يقبل فرعاً (فرع تحت فرع) مع منع الحلقات؛ إعادة التسمية تنقل الفروع الأبناء إلى الاسم الجديد
   الإصدار 2.0 — 15 ديسمبر 2026: «الوسوم المخفية» — قائمة الإخفاء بالاسم (customHiddenTags في misc.js) تُدار من هنا
               وتُحفظ في hidden؛ خانة «يُخفى من وسوم المقال» في نافذة الفرع؛ إعادة التسمية تنقل الاسم في السلّم والإخفاء
   الإصدار 1.9 — 15 ديسمبر 2026: «سلّم الأولويات» — ترتيب كل التسميات (أيّها يغلب حين تحمل المقالة أكثر من تسمية)
               يُحفظ في priority ويحلّ محل priorityList في category-colors.js؛ حقل «الترتيب» أُخفي من نافذة الفرع
   الإصدار 1.8 — 15 ديسمبر 2026: فروع الكود (خريطة S24_CATEGORY_COLORS في category-colors.js) تظهر في قائمة مستقلة
               وتُعدَّل ألوانها وتُوقف وتُستعاد، وزر «إعادة تسمية» لكل فرع (ثم تُغيَّر التسمية في بلوغر)
   الإصدار 1.7 — 15 ديسمبر 2026: تأكيد قبل إيقاف قسم رئيسي، وتنبيه في نافذة القسم الافتراضي المعدَّل،
               ومنع حفظ الأقسام الرئيسية إن تعذّرت قراءة القاموس الافتراضي من config.js
   الإصدار 1.6 — 15 ديسمبر 2026: زر «؟» يفتح دليل «طريقة العمل في الأقسام» (نافذة scHelp، نص ثابت بلا أي قراءة)
   الإصدار 1.5 — 15 ديسمبر 2026: نص حقل «الترتيب» للقسم الرئيسي (لا أثر له على الموقع)، وحذف ذكر مسار التنقّل (حُذف من الموقع)
   الإصدار 1.4 — 15 ديسمبر 2026: الحفظ بالحقل (دمج) بدل كتابة المستند كاملاً، فلا يمحو حفظٌ تعديلَ مدير آخر
   الإصدار 1.3 — 15 نوفمبر 2026: الاسم المخصّص، واستثناء شارة القسم، وجدول «أماكن الظهور» (places)
   الإصدار 1.2 — 10 نوفمبر 2026: تذكير ظاهر (وفي نافذة القسم) بإضافة الاسم القصير إلى سكربت تحويل
               الرابط العربي أول <head> في القالب
   الإصدار 1.1 — 26 أكتوبر 2026 (اختيار أي متغيّر قالب للأقسام والفروع)

   إضافة قسم رئيسي (وسم نجمة *X) أو فرع (تسمية عادية) وتعديلهما وإيقافهما
   دون GitHub ودون القالب.

   مستند واحد يقرؤه الموقع: site_settings/sections
     tags.<رمز>     = { short, full, custom, badge, color, desc, order, active }   ← أقسام رئيسية (*X)
                      + buttons = [ { title, style: 'tiles'|'list', only, also: [اسم], items: [ { n, t, c } ] } ] (2.4–2.5): أزرار رأس القسم
                      custom: اسم مخصّص اختياري · badge: استثناء الشارة ('' يتبع الجدول | short | full | custom)
     places         = { badge, header, tab, catlist, home } ← أيّ اسم يظهر في كل مكان (short | full | custom)
     branches.<اسم> = { color, parent, order, active, label }        ← فروع (تسميات عادية)؛ parent: رمز قسم أو اسم فرع (2.1)؛ label: الاسم الظاهر (2.2)
     hidden         = [ اسم, ... ]   ← الوسوم المخفية بالاسم (2.0)؛ غيابه = القائمة في misc.js. قاعدة النجمة ثابتة في misc.js
     priority       = [ اسم, ... ]   ← سلّم الأولويات (1.9): الأعلى يغلب؛ غيابه = ترتيب priorityList في category-colors.js
     updatedAt
   color: لون مخصص بصيغة #RRGGBB، أو اسم متغيّر القالب ('--sy-sport') للإبقاء على لون «تخصيص» بلوغر.

   فروع الكود تُقرأ نصاً من ../category-colors.js؛ تعديل أحدها يُحفظ في branches بالاسم نفسه فيغلب الكود،
   وإيقافه يُحفظ active: false فيحذفه الموقع من الألوان والأولوية (S24_BRANCHES_OFF في config.js).
   الأقسام الافتراضية تُقرأ من القاموس في ../config.js (window.S24_TAGS)، واللوحة لا تحفظ
   إلا ما عدّلته أو أضفته؛ «استعادة الافتراضي» تحذف التعديل فيعود القسم كما في config.js.
   الموقع (config.js) يطبّق المستند فوق القاموس من كاش الزائر، ويحدّثه كل 6 ساعات.
   ============================================================ */
import { db, $, esc, clean, fmtDate, toast, errText, smartLoad, commit,
  collection, doc, setDoc, serverTimestamp, deleteField } from './core.js';
import { openHelp } from './help.js';
import { HEADER_SEED } from './header-buttons-seed.js';

const sectionsRef = () => doc(db, 'site_settings', 'sections');
const CODE_RE = /^\*[A-Za-z]{1,4}$/;
const HEX_RE = /^#[0-9a-fA-F]{6}$/;
const NAME_MAX = 40, DESC_MAX = 140;
const BTN_GROUPS_MAX = 8, BTN_ITEMS_MAX = 60;   // أزرار رأس القسم (2.4)

// القاموس الافتراضي من config.js على الموقع نفسه (GitHub Pages) — قراءة النص لا تشغيله
let defaultsPromise = null;
function loadDefaults() {
  if (defaultsPromise) return defaultsPromise;
  defaultsPromise = fetch('../config.js', { cache: 'no-cache' }).then((r) => r.text()).then((t) => {
    const m = t.match(/window\.S24_TAGS\s*=\s*window\.S24_TAGS\s*\|\|\s*(\{[\s\S]*?\n\});/);
    if (!m) throw new Error('لم أجد القاموس في config.js');
    // مصفوفات نصية فقط: [قصير، كامل، لون، وصف، مخصّص، اسم الشارة]
    const obj = Function('"use strict"; return (' + m[1] + ');')();
    const out = {};
    Object.keys(obj).forEach((k, i) => {
      const a = obj[k] || [];
      out[k] = { short: a[0] || '', full: a[1] || '', color: a[2] || '', desc: a[3] || '',
        custom: a[4] || '', badge: a[5] || '', order: (i + 1) * 10 };
    });
    return out;
  }).catch((e) => { defaultsPromise = null; throw e; });
  return defaultsPromise;
}

// فروع الكود (1.8): خريطة S24_CATEGORY_COLORS في ../category-colors.js — قراءة النص لا تشغيله.
// القسم الأم يُستنتج من اسم المتغيّر (--sy-sport-* ← *S، --sy-econ-* ← *E، --sy-books ← *C)، والباقي بلا قسم أم.
let codePromise = null;
let codePrio = [];   // سلّم الكود: priorityList في category-colors.js (1.9)
let codeLabel = {};  // ترجمات الكود الثابتة: Object.assign(labelTranslations, {...}) في category-colors.js (2.2)

// قائمة الإخفاء بالاسم في ../misc.js (2.0) — قراءة النص لا تشغيله
let hidPromise = null;
function loadCodeHidden() {
  if (hidPromise) return hidPromise;
  hidPromise = fetch('../misc.js', { cache: 'no-cache' }).then((r) => r.text()).then((t) => {
    const m = t.match(/var codeHiddenTags = \[([\s\S]*?)\];/);
    if (!m) throw new Error('لم أجد قائمة الإخفاء في misc.js');
    const out = [];
    m[1].replace(/"([^"\n]+)"/g, (all, name) => { if (out.indexOf(name) === -1) out.push(name); return all; });
    return out;
  }).catch((e) => { hidPromise = null; throw e; });
  return hidPromise;
}
function loadCodeBranches() {
  if (codePromise) return codePromise;
  codePromise = fetch('../category-colors.js', { cache: 'no-cache' }).then((r) => r.text()).then((t) => {
    const m = t.match(/window\.S24_CATEGORY_COLORS\s*=\s*window\.S24_CATEGORY_COLORS\s*\|\|\s*Object\.assign\(\{([\s\S]*?)\n\s*\},\s*tagColors\)/);
    if (!m) throw new Error('لم أجد خريطة الألوان في category-colors.js');
    const pm = t.match(/const priorityList = \[([\s\S]*?)\];/);
    codePrio = [];
    codeLabel = {};
    const lm = t.match(/Object\.assign\(labelTranslations, \{([\s\S]*?)\}\);/);
    if (lm) lm[1].replace(/"([^"\n]+)"\s*:\s*"([^"\n]+)"/g, (all, k, v) => { codeLabel[k] = v; return all; });
    if (pm) pm[1].replace(/^\s*"([^"\n]+)",?\s*$/gm, (all, name) => { if (codePrio.indexOf(name) === -1) codePrio.push(name); return all; });
    const out = {};
    let i = 0;
    m[1].replace(/"([^"\n]+)"\s*:\s*"var\(([^)"]+)\)"/g, (all, name, color) => {
      if (out[name]) return all;
      const v = color.trim();
      out[name] = { color: v, order: ++i,
        parent: /^--sy-sport-/.test(v) ? '*S' : /^--sy-econ-/.test(v) ? '*E' : /^--sy-books\b/.test(v) ? '*C' : '' };
      return all;
    });
    return out;
  }).catch((e) => { codePromise = null; throw e; });
  return codePromise;
}

// درجات ألوان القالب للعرض في اللوحة (اللوحة لا ترى «تخصيص» بلوغر مباشرة):
// 1) liveColors: المزامنة التلقائية — اللوحة المركزية تقرأ ألوان الصفحة الرئيسية مرة يومياً (إن تغيّرت)
//    وتحفظها في site_settings/theme (themeColorsSync_ في Syria24News-Control-Panel.gs)
// 2) THEME_COLORS: نسخة احتياطية ثابتة (18 أكتوبر 2026) إن لم تتم المزامنة بعد
let liveColors = {}, liveAt = 0;
const THEME_COLORS = {
  '--sy-green': '#77bd1d', '--color-red': '#e71414', '--sy-red': '#e71414',
  '--sy-Econ': '#e01010', '--sy-sport': '#FF5A36', '--sy-ArabNews': '#ebdf09', '--sy-INT': '#0000ff',
  '--sy-purple': '#d53ef7', '--sy-light-green': '#0bfa02', '--sy-dark-green': '#1b6950',
  '--sy-health-light': '#34eb7d', '--sy-tech': '#c2fff6', '--sy-docs': '#2c3e50', '--sy-gold': '#f1c40f',
  '--sy-docfilms': '#5E35B1', '--sy-syworld': '#8E1B2E',
  '--sy-Arena': '#556B2F', '--sy-syria': '#C0392B', '--sy-Reports': '#800080',
  '--sy-Miscellaneous': '#ff9800', '--sy-weather': '#3498db', '--sy-education': '#7986cb',
  '--sy-health': '#2ecc71', '--sy-social': '#caa6c6', '--sy-culture': '#8d6e63', '--sy-history': '#8e5431',
  '--sy-orange': '#e67e22',
  // فروع الرياضة (8 نوفمبر 2026) — متغيرات cat.sportXxx في «تخصيص» بلوغر
  '--sy-sport-bikes': '#0F766E', '--sy-sport-chess': '#7C3AED',
  '--sy-sport-syria': '#AD1457', '--sy-sport-football': '#004D40', '--sy-sport-team': '#0277BD', '--sy-sport-tennis': '#9E9D24',
  '--sy-sport-motor': '#212121', '--sy-sport-combat': '#4E342E', '--sy-sport-solo': '#00ACC1', '--sy-sport-esports': '#6200EA',
  '--sy-sport-ucl': '#283593', '--sy-sport-uel': '#FF6F00', '--sy-sport-esp': '#FF1744', '--sy-sport-eng': '#311B92',
  '--sy-sport-ita': '#26C6DA', '--sy-sport-ger': '#000000', '--sy-sport-fra': '#1565C0', '--sy-sport-ksa': '#33691E',
  '--sy-sport-basket': '#f59e0b', '--sy-sport-volley': '#06b6d4', '--sy-sport-handball': '#8b5cf6', '--sy-sport-baseball': '#ef4444',
  '--sy-sport-f1': '#dc2626', '--sy-sport-motogp': '#ea580c', '--sy-sport-cars': '#3b82f6', '--sy-sport-martial': '#7c2d12',
  '--sy-sport-boxing': '#dc2626', '--sy-sport-wrestling': '#92400e', '--sy-sport-ufc': '#1e1b4b', '--sy-sport-judo': '#0369a1',
  '--sy-sport-tabletennis': '#dc2626', '--sy-sport-badminton': '#f59e0b', '--sy-sport-squash': '#0284c7', '--sy-sport-athletics': '#f59e0b',
  '--sy-sport-swim': '#0ea5e9', '--sy-sport-gym': '#8b5cf6', '--sy-sport-bodybuilding': '#ef4444', '--sy-sport-videogames': '#dc2626',
  '--sy-sport-chessmasters': '#3b82f6',
  // فروع الاقتصاد (26 أكتوبر 2026) — متغيرات cat.econXxx في «تخصيص» بلوغر
  '--sy-econ-syria': '#00838F', '--sy-econ-markets': '#1E8449', '--sy-econ-fx': '#16A085',
  '--sy-econ-metals': '#D4AF37', '--sy-econ-crypto': '#5B2C6F', '--sy-econ-world': '#1A5276',
  '--sy-econ-energy': '#D35400', '--sy-econ-analysis': '#800020', '--sy-econ-opinion': '#5D6D7E',
  // فرع «كتب» تحت الثقافة (4 نوفمبر 2026) — متغيّر cat.books في «تخصيص» بلوغر
  '--sy-books': '#9C4A6B'
};
// أماكن الظهور: المكان ← [اسمه في اللوحة، الافتراضي (كما في S24_PLACES في config.js)]
const PLACES = {
  badge: ['شارة المقال', 'short'],
  header: ['رأس صفحة القسم', 'full'],
  tab: ['عنوان تبويب المتصفح', 'full'],
  catlist: ['قائمة الأقسام الثمانية في الرئيسية', 'full'],
  home: ['الكتل الأربع في الرئيسية', 'short']
};
const NAME_KINDS = { short: 'القصير', full: 'الكامل', custom: 'المخصّص' };
const KIND_RE = /^(short|full|custom)$/;
const varName = (color) => (String(color || '').match(/--[\w-]+/) || [''])[0];
// لون قابل للعرض في اللوحة: hex كما هو، أو درجة متغيّر القالب، أو اللون الاحتياطي داخل '--x, #hex'
function swatchOf(color) {
  const c = String(color || '');
  if (HEX_RE.test(c)) return c;
  const v = varName(c);
  if (v && liveColors[v]) return liveColors[v];
  if (v && THEME_COLORS[v]) return THEME_COLORS[v];
  const m = c.match(/#[0-9a-fA-F]{6}/);
  return m ? m[0] : '';
}

const MARKUP = `
  <section id="scView">
    <style>
      #scView .sc-list{display:flex;flex-direction:column;gap:8px;margin-bottom:18px}
      #scView .sc-item{display:flex;align-items:center;gap:12px;padding:12px 14px}
      #scView .sc-sw{width:28px;height:28px;border-radius:7px;flex:none;border:1px solid rgba(127,127,127,.3);
        background:repeating-linear-gradient(45deg,rgba(127,127,127,.25) 0 4px,transparent 4px 8px)}
      #scView .sc-main{flex:1;min-width:0}
      #scView .sc-name{font-weight:700;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      #scView .sc-sub{color:var(--muted);font-size:13px;margin-top:2px;overflow-wrap:anywhere}
      #scView .sc-code{direction:ltr;unicode-bidi:isolate;font-family:monospace;font-size:13px;color:var(--muted)}
      #scView .sc-acts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
      #scView .sc-off{opacity:.55}
      #scView .sc-group{font-weight:700;margin:10px 2px 2px;display:flex;gap:8px;align-items:center}
      #scView .sc-kid{border-inline-start:3px solid var(--border)}
      #scView .b-new{background:rgba(119,189,29,.15);color:#4a7c12}
      #scView .b-edit{background:rgba(52,152,219,.15);color:#2471a3}
      #scView .b-def{background:rgba(127,127,127,.15);color:var(--muted)}
      #scView .b-off{background:rgba(231,20,20,.12);color:#c0392b}
      #scView h3{margin:6px 0 10px;font-size:17px}
      :is(#scView,#scDlg) .sc-color{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
      :is(#scView,#scDlg) .sc-color input[type=color]{width:56px;height:40px;padding:2px;border-radius:8px;border:1px solid var(--border);background:none}
      :is(#scView,#scDlg) .sc-two{display:flex;gap:10px;flex-wrap:wrap}
      :is(#scView,#scDlg) .sc-bgrp{border:1px solid var(--border);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:12px}
      :is(#scView,#scDlg) .sc-bgrp textarea{min-height:110px;resize:vertical}
      :is(#scView,#scDlg) .sc-two .field{flex:1 1 200px;min-width:0}
      #scView .sc-ladder{display:flex;flex-direction:column;gap:6px}
      #scView .sc-lrow{display:flex;align-items:center;gap:10px;padding:8px 12px}
      #scView .sc-lnum{width:30px;flex:none;text-align:center;font-weight:700;color:var(--muted)}
      #scView .sc-lrow .sc-sw{width:20px;height:20px;border-radius:5px}
      #scView details.sc-lad > summary{cursor:pointer;font-weight:700;padding:12px 14px;list-style:none}
      #scView details.sc-lad > summary::-webkit-details-marker{display:none}
      #scView .sc-places{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
      @media (max-width:640px){#scView .sc-item{flex-wrap:wrap}#scView .sc-acts{width:100%;justify-content:flex-start}}
    </style>

    <div class="kpis" id="scKpis"></div>

    <div class="card toolbar">
      <button class="btn btn-primary" id="scAddTag" type="button">+ قسم رئيسي</button>
      <button class="btn btn-primary" id="scAddBr" type="button">+ فرع</button>
      <button class="btn" id="scSeedBtns" type="button" hidden>نسخ أزرار القالب</button>
      <span class="spacer"></span>
      <button class="btn" id="scReload" type="button">تحديث</button>
      <button class="btn" id="scHelpBtn" type="button" title="طريقة العمل في الأقسام" aria-label="طريقة العمل في الأقسام"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg></button>
    </div>

    <div class="card" style="padding:12px 14px;margin-bottom:14px">
      <div class="hint">
        <b>قسم رئيسي:</b> وسم يبدأ بنجمة مثل <code>*S</code> — له اسم قصير (الشارة) واسم كامل (رأس صفحة القسم) ووصف.<br>
        <b>فرع:</b> تسمية عادية مثل «طاقة وموارد» — تأخذ لوناً، وتغلب شارتها شارة قسمها الأم.<br>
        التغيير يصل إلى الزوار خلال 6 ساعات كحد أقصى (وفوراً عندك بعد مسح بيانات الموقع).
        رابط القسم في القائمة العلوية يُضاف من «التنسيق» في بلوغر.
      </div>
      <div class="hint warn" style="margin-top:8px">
        <b>⚠ تذكير عند إضافة قسم رئيسي أو تغيير اسمه القصير:</b> أضف الاسم القصير ورمزه إلى قائمة <code>map</code>
        في سكربت التحويل أول <code>&lt;head&gt;</code> في القالب (مثل <code>'بيئة': '*N'</code>، والمسافات تُكتب شرطة <code>-</code>).
        بدونه يرى الزائر الجديد صفحة «لم نعثر على نتائج» حين يفتح رابط القسم بالعربية (/search/label/بيئة) أو يعيد تحميله.
      </div>
    </div>

    <h3>أماكن الظهور</h3>
    <div class="card" style="padding:12px 14px;margin-bottom:14px">
      <div class="hint" style="margin-bottom:10px">أيّ اسم يظهر في كل مكان، لكل الأقسام. «المخصّص» يُستعمل إن كتبته للقسم، وإلا فالقصير.
        ويمكن لأي قسم أن يخالف الجدول في شارته من نافذة تعديله.
        القائمة الجانبية اليمنى خارج الجدول (تُعدَّل من «التنسيق» في بلوغر)، ورابط القسم بالعربية في المتصفح يبقى على الاسم القصير.</div>
      <div class="sc-places" id="scPlaces"></div>
      <div style="display:flex;gap:10px;align-items:center;margin-top:10px">
        <button class="btn btn-primary btn-sm" id="scPlacesSave" type="button">حفظ أماكن الظهور</button>
        <span class="msg" id="scPlacesMsg"></span>
      </div>
    </div>

    <h3>الوسوم المخفية</h3>
    <details class="card sc-lad" style="margin-bottom:14px">
      <summary id="scHidSum">عرض القائمة وتعديلها</summary>
      <div style="padding:0 14px 14px">
        <div class="hint" style="margin-bottom:10px">الوسوم التي لا تظهر في قائمة وسوم المقال. نوعان:<br>
          <b>1) قاعدة النجمة (ثابتة):</b> كل وسم فيه <code>*</code> يُخفى دائماً، مثل <code>*S</code> و<code>*Fa</code>.<br>
          <b>2) الإخفاء بالاسم (القائمة أدناه):</b> الاسم حرفياً كما في بلوغر. الشارة الملوّنة المختارة لا تُخفى ولو كان اسمها هنا.</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px">
          <input class="input" id="scHidNew" maxlength="${NAME_MAX}" placeholder="اسم الوسم" style="flex:1 1 180px;width:auto">
          <button class="btn btn-sm" id="scHidAdd" type="button">إضافة</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px">
          <button class="btn btn-primary btn-sm" id="scHidSave" type="button">حفظ القائمة</button>
          <button class="btn btn-sm" id="scHidUndo" type="button">تراجع عن التغييرات</button>
          <button class="btn btn-sm btn-danger" id="scHidReset" type="button">استعادة قائمة الكود</button>
          <span class="msg" id="scHidMsg"></span>
        </div>
        <div id="scHidList" style="display:flex;flex-wrap:wrap;gap:6px"></div>
      </div>
    </details>

    <h3>سلّم الأولويات</h3>
    <details class="card sc-lad" style="margin-bottom:14px">
      <summary id="scLadSum">عرض السلّم وتعديله</summary>
      <div style="padding:0 14px 14px">
        <div class="hint" style="margin-bottom:10px">حين تحمل المقالة أكثر من تسمية، تظهر شارة <b>الأعلى</b> في السلّم ولونه.
          حرّك بـ ▲ ▼ أو «نقل» إلى رقم، ثم «حفظ السلّم». الفرع أو القسم الجديد غير الموجود في السلّم يأخذ موضعاً افتراضياً (الفرع في الأعلى، والقسم قبل «عالم») حتى تنقله.</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px">
          <button class="btn btn-primary btn-sm" id="scLadSave" type="button">حفظ السلّم</button>
          <button class="btn btn-sm" id="scLadUndo" type="button">تراجع عن التغييرات</button>
          <button class="btn btn-sm btn-danger" id="scLadReset" type="button">استعادة ترتيب الكود</button>
          <span class="msg" id="scLadMsg"></span>
        </div>
        <div class="sc-ladder" id="scLadder"></div>
        <div id="scLadOut" style="margin-top:12px"></div>
      </div>
    </details>

    <h3>الأقسام الرئيسية</h3>
    <div class="sc-list" id="scTags"></div>

    <h3>الفروع</h3>
    <div class="hint" style="margin-bottom:8px">كل الفروع في شجرة تحت أقسامها: ما أُضيف من اللوحة، وما هو مكتوب في <code>category-colors.js</code> (شارة «من الكود»).
      تعديل فرع من الكود أو إيقافه يغلب الكود، و«استعادة الكود» يعيده. أيّها يغلب على المقالة يُحدَّد من «سلّم الأولويات».</div>
    <input class="input" id="scBrFilter" placeholder="ابحث عن فرع بالاسم…" style="margin-bottom:8px">
    <div class="sc-list" id="scBranches"></div>
    <div class="hint" id="scInfo"></div>
  </section>

  <dialog id="scDlg">
    <form method="dialog" novalidate>
      <div class="dlg-head">
        <h2 id="scDlgTitle">قسم</h2>
        <button class="btn btn-sm" value="cancel" type="submit" formnovalidate>إغلاق</button>
      </div>
      <div class="dlg-body">
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="hint warn" id="scDefNote" hidden>هذا قسم افتراضي من <code>config.js</code>. حفظه هنا يحفظ نسخة كاملة منه،
            فأي تعديل لاحق عليه في <code>config.js</code> لن يظهر على الموقع حتى تضغط «استعادة الافتراضي».</div>
          <div id="scTagFields" style="display:flex;flex-direction:column;gap:14px">
            <label class="field"><span>الرمز (يبدأ بنجمة ثم 1–4 أحرف لاتينية، مثل <code>*N</code>)</span>
              <input class="input" id="scCode" dir="ltr" maxlength="5" placeholder="*N">
            </label>
            <div class="sc-two">
              <label class="field"><span>الاسم القصير (الشارة)</span>
                <input class="input" id="scShort" maxlength="${NAME_MAX}" placeholder="بيئة">
                <span class="hint warn">⚠ أضفه مع الرمز إلى قائمة <code>map</code> في سكربت التحويل أول <code>&lt;head&gt;</code> في القالب</span>
              </label>
              <label class="field"><span>الاسم الكامل (رأس صفحة القسم)</span>
                <input class="input" id="scFull" maxlength="${NAME_MAX}" placeholder="البيئة والمناخ">
              </label>
            </div>
            <div class="sc-two">
              <label class="field"><span>الاسم المخصّص (اختياري)</span>
                <input class="input" id="scCustom" maxlength="${NAME_MAX}" placeholder="أخبار البيئة">
              </label>
              <label class="field"><span>اسم الشارة لهذا القسم</span>
                <select class="input" id="scBadge">
                  <option value="">يتبع «أماكن الظهور»</option>
                  <option value="short">القصير</option>
                  <option value="full">الكامل</option>
                  <option value="custom">المخصّص</option>
                </select>
              </label>
            </div>
            <label class="field"><span>الوصف (تحت رأس صفحة القسم)</span>
              <input class="input" id="scDesc" maxlength="${DESC_MAX}" placeholder="أخبار البيئة والمناخ والطاقة النظيفة">
            </label>
            <div class="field">
              <span>أزرار رأس القسم (اختياري)</span>
              <span class="hint">كل سطر زر واحد: اسم التسمية كما في بلوغر (مثل <code>*L</code> أو <code>دمشق</code>)،
                أو <code>الاسم = النص الظاهر</code>. بلا مجموعات = تبقى أزرار القالب كما هي.</span>
              <div id="scBtnGroups" style="display:flex;flex-direction:column;gap:10px"></div>
              <div><button class="btn btn-sm" id="scBtnAdd" type="button">+ مجموعة أزرار</button></div>
            </div>
          </div>
          <div id="scBrFields" style="display:flex;flex-direction:column;gap:14px">
            <label class="field"><span>اسم التسمية كما تكتبها في بلوغر</span>
              <input class="input" id="scBrName" maxlength="${NAME_MAX}" placeholder="سيارات">
            </label>
            <label class="field"><span>الاسم الظاهر للزوار (اختياري — لا يغيّر التسمية في بلوغر)</span>
              <input class="input" id="scBrLabel" maxlength="${NAME_MAX}">
            </label>
            <label class="field"><span>الأم (قسم رئيسي أو فرع)</span>
              <select class="input" id="scParent"></select>
            </label>
            <label style="display:flex;gap:8px;align-items:center">
              <input type="checkbox" id="scBrHidden"> <span>يُخفى من وسوم المقال (تبقى شارته الملوّنة)</span>
            </label>
          </div>
          <div class="field">
            <span>اللون</span>
            <div class="sc-color">
              <input type="color" id="scColor" value="#77bd1d">
              <label id="scThemeWrap" style="display:flex;gap:6px;align-items:center">
                <input type="checkbox" id="scUseTheme"> <span>متغيّر القالب</span>
                <select class="input" id="scVar" style="width:auto"></select>
                <span>(يُغيَّر من «تخصيص» بلوغر)</span>
              </label>
              <button class="btn btn-sm" id="scInherit" type="button">لون القسم الأم</button>
            </div>
          </div>
          <label class="field" id="scOrderWrap"><span id="scOrderLbl">الترتيب</span>
            <input class="input" id="scOrder" type="number" lang="en" dir="ltr" min="0" max="999" step="1">
          </label>
          <label style="display:flex;gap:8px;align-items:center">
            <input type="checkbox" id="scActive" checked> <span>مفعّل</span>
          </label>
        </div>
      </div>
      <div class="dlg-foot">
        <button class="btn btn-primary" id="scSave" type="button">حفظ</button>
        <button class="btn" value="cancel" type="submit" formnovalidate>إلغاء</button>
        <span class="msg" id="scMsg"></span>
      </div>
    </form>
  </dialog>
`;

let mounted = false, reload = () => {};

export default {
  id: 'sections',
  title: 'الأقسام',
  // أيقونة الشريط السفلي (وسم)
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',

  mount(root) {
    if (mounted) return reload();
    mounted = true;
    root.innerHTML = MARKUP;

    let data = { tags: {}, branches: {}, places: {} };   // ما في الخادم (التعديلات والإضافات فقط)
    let defs = {};                            // القاموس الافتراضي من config.js
    let defsErr = '';
    let codeHidden = [], hidErr = '';         // قائمة الإخفاء في misc.js (2.0)
    let codeBr = {}, codeErr = '';            // فروع الكود من category-colors.js (1.8)
    let edit = null;                          // { kind: 'tag'|'branch', key, isNew }

    /* ============ القراءة ============ */
    async function load(force) {
      try { defs = await loadDefaults(); defsErr = ''; }
      catch (e) { defsErr = errText(e); }
      try { codeHidden = await loadCodeHidden(); hidErr = ''; }
      catch (e) { hidErr = errText(e); }
      try { codeBr = await loadCodeBranches(); codeErr = ''; }
      catch (e) { codeErr = errText(e); }
      try {
        await smartLoad(collection(db, 'site_settings'), 'sections', (snap) => {
          const d = snap.docs.find((x) => x.id === 'sections');
          const th = snap.docs.find((x) => x.id === 'theme');
          if (th) { const tv = th.data(); liveColors = tv.colors || {}; liveAt = tv.at && tv.at.toMillis ? tv.at.toMillis() : 0; }
          const v = d ? d.data() : {};
          data = { tags: v.tags || {}, branches: v.branches || {}, places: v.places || {},
            priority: Array.isArray(v.priority) ? v.priority : [], hidden: Array.isArray(v.hidden) ? v.hidden : null, updatedAt: v.updatedAt };
          render();
        }, { force: force === true });
      } catch (e) {
        render();
        toast('تعذّر تحميل الأقسام: ' + errText(e), true);
      }
    }

    // القسم كما يراه الموقع: الافتراضي + تعديل اللوحة
    function mergedTags() {
      const out = {};
      Object.keys(defs).forEach((k) => { out[k] = Object.assign({ active: true }, defs[k], { _def: true }); });
      Object.keys(data.tags).forEach((k) => {
        out[k] = Object.assign({ active: true }, out[k] || {}, data.tags[k], { _def: !!defs[k], _ovr: true });
      });
      return out;
    }
    // هل يختلف القسم الأصلي عن config.js في غير الأزرار والترتيب؟ (2.6) — القسم الجديد دائماً «معدّل»
    const TAG_FIELDS = { short: '', full: '', custom: '', badge: '', desc: '', color: '', active: true };
    function tagChanged(k) {
      const v = data.tags[k];
      if (!v) return false;
      if (!defs[k]) return true;
      // اللون يُقارن باسم المتغيّر: '--sy-syria' = '--sy-syria, #C0392B'
      const norm = (f, x) => { x = String(x == null ? TAG_FIELDS[f] : x); return f === 'color' ? (varName(x) || x) : x; };
      return Object.keys(TAG_FIELDS).some((f) => f in v && norm(f, v[f]) !== norm(f, defs[k][f]));
    }
    const hasBtns = (t) => Array.isArray(t && t.buttons) && t.buttons.length > 0;
    // الفروع كما يراها الموقع: الكود + تعديل اللوحة (1.8)
    function mergedBranches() {
      const out = {};
      Object.keys(codeBr).forEach((k) => { out[k] = Object.assign({ active: true }, codeBr[k], { _code: true }); });
      Object.keys(data.branches).forEach((k) => {
        out[k] = Object.assign({ active: true }, out[k] || {}, data.branches[k], { _code: !!codeBr[k], _ovr: true });
      });
      return out;
    }
    const sortBy = (obj) => Object.keys(obj).sort((a, b) => (Number(obj[a].order) || 0) - (Number(obj[b].order) || 0));

    /* ============ العرض ============ */
    function kpi(label, value) {
      return '<div class="card kpi"><div class="label">' + label + '</div><div class="value">' + esc(String(value)) + '</div></div>';
    }
    function swHTML(color) {
      const s = swatchOf(color);
      return '<span class="sc-sw"' + (s ? ' style="background:' + s + '"' : ' title="لون القالب ' + esc(varName(color)) + '"') + '></span>';
    }
    // الأقسام التي في HEADER_SEED ولا أزرار لها في اللوحة بعد (2.5)
    function seedTodo() {
      const tags = mergedTags();
      return Object.keys(HEADER_SEED).filter((k) => tags[k] && !(Array.isArray(tags[k].buttons) && tags[k].buttons.length));
    }
    async function seedButtons() {
      if (!defsReady()) { toast(DEFS_MSG, true); return; }
      const todo = seedTodo();
      if (!todo.length) return;
      const tags = mergedTags();
      if (!confirm('نسخ أزرار رؤوس الأقسام من القالب إلى اللوحة لهذه الأقسام:\n' +
        todo.map((k) => (tags[k].short || k) + ' (' + k + ')').join('، ') +
        '\n\nالأقسام التي لها أزرار في اللوحة لا تُمسّ. بعدها تظهر أزرار اللوحة بدل أزرار القالب، بالشكل نفسه.')) return;
      const next = copy(), patch = { tags: {} };
      todo.forEach((k) => {
        const t = tags[k];
        const base = next.tags[k] || { short: t.short, full: t.full, custom: t.custom || '', badge: t.badge || '',
          desc: t.desc, color: t.color, order: t.order, active: t.active !== false };
        next.tags[k] = Object.assign({}, base, { buttons: HEADER_SEED[k] });
        patch.tags[k] = next.tags[k];
      });
      try { await persist(patch, next, 'نُسخت الأزرار. تصل إلى الزوار خلال 6 ساعات كحد أقصى.'); }
      catch (e) { toast('تعذّر الحفظ: ' + errText(e), true); }
    }

    function render() {
      $('scSeedBtns').hidden = !seedTodo().length;
      const tags = mergedTags();
      const br = data.branches;
      const nTags = Object.keys(tags).length, nNew = Object.keys(data.tags).filter((k) => !defs[k]).length;
      $('scKpis').innerHTML =
        kpi('أقسام رئيسية', nTags) + kpi('أُضيفت من اللوحة', nNew) +
        kpi('فروع اللوحة', Object.keys(br).filter((k) => !codeBr[k]).length) +
        kpi('فروع الكود', Object.keys(codeBr).length) +
        kpi('آخر تعديل', data.updatedAt ? fmtDate(data.updatedAt) : '—');

      $('scTags').innerHTML = defsErr && !nTags
        ? '<div class="card empty">تعذّر قراءة الأقسام الافتراضية: ' + esc(defsErr) + '</div>'
        : sortBy(tags).map((k) => {
          const t = tags[k];
          const badge = t.active === false ? '<span class="badge b-off">موقوف</span>'
            : !t._def ? '<span class="badge b-new">جديد</span>'
            : tagChanged(k) ? '<span class="badge b-edit">معدّل</span>' : '<span class="badge b-def">افتراضي</span>';
          const btnBadge = hasBtns(t) ? ' <span class="badge b-def">أزرار من اللوحة</span>' : '';
          return '<div class="card sc-item' + (t.active === false ? ' sc-off' : '') + '">' + swHTML(t.color) +
            '<div class="sc-main"><div class="sc-name">' + esc(t.short || k) + ' <span class="sc-code">' + esc(k) + '</span> ' + badge + btnBadge + '</div>' +
            '<div class="sc-sub">' + esc(t.full || '') + (t.custom ? ' · مخصّص: ' + esc(t.custom) : '') +
              (t.badge ? ' · الشارة: ' + esc(NAME_KINDS[t.badge] || t.badge) : '') + (t.desc ? ' — ' + esc(t.desc) : '') + '</div></div>' +
            '<div class="sc-acts">' +
              '<button class="btn btn-sm" type="button" data-act="edit" data-kind="tag" data-key="' + esc(k) + '">تعديل</button>' +
              '<button class="btn btn-sm" type="button" data-act="toggle" data-kind="tag" data-key="' + esc(k) + '">' + (t.active === false ? 'تشغيل' : 'إيقاف') + '</button>' +
              (tagChanged(k) ? '<button class="btn btn-sm btn-danger" type="button" data-act="reset" data-kind="tag" data-key="' + esc(k) + '">' + (t._def ? 'استعادة الافتراضي' : 'حذف') + '</button>' : '') +
            '</div></div>';
        }).join('');

      const all = mergedBranches();
      const brItem = (k, depth) => {
        const b = all[k], parent = tags[b.parent];
        const badge = b.active === false ? ' <span class="badge b-off">موقوف</span>'
          : !b._code ? '' : b._ovr ? ' <span class="badge b-edit">معدّل</span>' : ' <span class="badge b-def">من الكود</span>';
        const ind = depth ? ' sc-kid" style="margin-inline-start:' + Math.min(depth, 4) * 22 + 'px' : '';
        return '<div class="card sc-item' + (b.active === false ? ' sc-off' : '') + ind + '">' + swHTML(b.color) +
          '<div class="sc-main"><div class="sc-name">' + esc(k) + badge +
            (hiddenNow().indexOf(k) > -1 ? ' <span class="badge b-def">مخفي</span>' : '') + '</div>' +
          '<div class="sc-sub">' + (b.parent ? 'فرع من: ' + esc(parent ? parent.short : b.parent) : 'بلا قسم أم') +
            ((b.label || codeLabel[k]) ? ' · يظهر للزوار: «' + esc(b.label || codeLabel[k]) + '»' : '') + '</div></div>' +
          '<div class="sc-acts">' +
            '<button class="btn btn-sm" type="button" data-act="edit" data-kind="branch" data-key="' + esc(k) + '">تعديل</button>' +
            '<button class="btn btn-sm" type="button" data-act="toggle" data-kind="branch" data-key="' + esc(k) + '">' + (b.active === false ? 'تشغيل' : 'إيقاف') + '</button>' +
            '<button class="btn btn-sm" type="button" data-act="rename" data-kind="branch" data-key="' + esc(k) + '">إعادة تسمية</button>' +
            (!b._code ? '<button class="btn btn-sm btn-danger" type="button" data-act="reset" data-kind="branch" data-key="' + esc(k) + '">حذف</button>'
              : b._ovr ? '<button class="btn btn-sm btn-danger" type="button" data-act="reset" data-kind="branch" data-key="' + esc(k) + '">استعادة الكود</button>' : '') +
          '</div></div>';
      };
      // شجرة الفروع (2.1): مجمّعة تحت الأقسام، والأبناء تحت آبائهم؛ الترتيب بحسب سلّم الأولويات
      const lad = ladderBase();
      const rank = (k) => { const i = lad.indexOf(k); return i > -1 ? i : 9999; };
      const cmp = (a, b) => rank(a) - rank(b) || a.localeCompare(b, 'ar');
      const kids = {};
      Object.keys(all).forEach((k) => {
        const p = all[k].parent || '';
        const at = (p && p !== k && (all[p] || tags[p])) ? p : '';
        (kids[at] = kids[at] || []).push(k);
      });
      const seen = new Set();
      const walk = (k, d) => {
        if (seen.has(k)) return '';
        seen.add(k);
        return brItem(k, d) + (kids[k] || []).sort(cmp).map((c) => walk(c, d + 1)).join('');
      };
      const q = clean($('scBrFilter').value, NAME_MAX);
      let html = '';
      if (q) {
        html = Object.keys(all).filter((k) => k.indexOf(q) > -1 || (all[k].label || '').indexOf(q) > -1).sort(cmp).map((k) => brItem(k, 0)).join('') ||
          '<div class="card empty">لا فرع بهذا الاسم.</div>';
      } else {
        sortBy(tags).forEach((t) => {
          if (!kids[t]) return;
          html += '<div class="sc-group">' + swHTML(tags[t].color) + esc(tags[t].short || t) + ' <span class="sc-code">' + esc(t) + '</span></div>' +
            kids[t].sort(cmp).map((c) => walk(c, 0)).join('');
        });
        if (kids['']) html += '<div class="sc-group">بلا قسم أم</div>' + kids[''].sort(cmp).map((c) => walk(c, 0)).join('');
        // ما بقي (حلقة قديمة بين فرعين) يظهر في الأسفل كي لا يختفي
        const rest = Object.keys(all).filter((k) => !seen.has(k)).sort(cmp);
        if (rest.length) html += '<div class="sc-group">فروع في حلقة (صحّح الأم)</div>' + rest.map((k) => walk(k, 0)).join('');
      }
      $('scBranches').innerHTML = codeErr
        ? '<div class="card empty">تعذّرت قراءة فروع الكود: ' + esc(codeErr) + '</div>' + html
        : html || '<div class="card empty">جارٍ التحميل…</div>';

      $('scPlaces').innerHTML = Object.keys(PLACES).map((k) => {
        const cur = KIND_RE.test(data.places[k]) ? data.places[k] : PLACES[k][1];
        return '<label class="field"><span>' + esc(PLACES[k][0]) + '</span><select class="input" data-place="' + k + '">' +
          Object.keys(NAME_KINDS).map((n) => '<option value="' + n + '"' + (n === cur ? ' selected' : '') + '>' +
            NAME_KINDS[n] + (n === PLACES[k][1] ? ' (الافتراضي)' : '') + '</option>').join('') + '</select></label>';
      }).join('');

      renderLadder();
      renderHidden();
      $('scInfo').textContent = (defsErr ? 'تنبيه: تعذّر قراءة القاموس الافتراضي (' + defsErr + '). ' : '') +
        (liveAt ? 'ألوان القالب مزامَنة من بلوغر تلقائياً — آخر تغيير رُصد: ' + fmtDate(liveAt) + '.'
          : 'ألوان القالب: لم تتم المزامنة التلقائية بعد، فتُعرض الدرجات المحفوظة في اللوحة.');
    }

    /* ============ الحفظ (بالحقل — 1.4) ============
       patch: ما تغيّر فقط، مثل { tags: { '*N': {...} } } أو { branches: { 'كتب': deleteField() } } أو { places }.
       setDoc مع merge يدمجه في المستند (وينشئه إن لم يوجد)، فلا يمسّ بقية الأقسام والفروع:
       مديران يعدّلان قسمين مختلفين في الوقت نفسه لا يمحو أحدهما تعديل الآخر.
       next: النسخة المحلية بعد التغيير، للعرض فوراً. */
    async function persist(patch, next, okMsg) {
      const r = await commit(setDoc(sectionsRef(), Object.assign({}, patch, { updatedAt: serverTimestamp() }), { merge: true }));
      data = { tags: next.tags, branches: next.branches, places: next.places, priority: next.priority, hidden: next.hidden, updatedAt: new Date() };
      render();
      toast(r.queued ? 'حُفظ على الجهاز، ويُرسل عند عودة الاتصال' : okMsg);
    }
    const copy = () => ({ tags: Object.assign({}, data.tags), branches: Object.assign({}, data.branches),
      places: Object.assign({}, data.places), priority: (data.priority || []).slice(),
      hidden: Array.isArray(data.hidden) ? data.hidden.slice() : null });

    /* ============ النموذج ============ */
    // الأم: قسم رئيسي أو فرع (2.1)، عدا الفرع نفسه ومن تحته (منعاً للحلقات)
    function fillParents(sel, self) {
      const tags = mergedTags(), all = mergedBranches();
      const brs = Object.keys(all).filter((k) => k !== self && !(self && isUnder(k, self, all))).sort((a, b) => a.localeCompare(b, 'ar'));
      $('scParent').innerHTML = '<option value="">— بلا قسم أم —</option>' +
        '<optgroup label="الأقسام الرئيسية">' + sortBy(tags).map((k) =>
          '<option value="' + esc(k) + '"' + (k === sel ? ' selected' : '') + '>' + esc((tags[k].short || k) + ' (' + k + ')') + '</option>').join('') + '</optgroup>' +
        '<optgroup label="الفروع">' + brs.map((k) =>
          '<option value="' + esc(k) + '"' + (k === sel ? ' selected' : '') + '>' + esc(k) + '</option>').join('') + '</optgroup>';
    }
    // هل k تحت anc (في سلسلة آبائه)؟
    function isUnder(k, anc, all) {
      let p = all[k] && all[k].parent, n = 0;
      while (p && all[p] && n++ < 50) { if (p === anc) return true; p = all[p].parent; }
      return p === anc;
    }
    // fallback: متغيّر القالب الافتراضي للقسم، كي يبقى خيار «لون القالب» متاحاً بعد اختيار لون مخصص
    function setColor(color, fallback) {
      const v = varName(color) || varName(fallback), sw = swatchOf(color) || swatchOf(fallback);
      // كل متغيرات القالب المعروفة متاحة لأي قسم أو فرع (1.1 — 26 أكتوبر 2026)
      const vars = Object.keys(Object.assign({}, THEME_COLORS, liveColors)).filter((k) => /^--sy-|^--color-/.test(k)).sort();
      if (v && vars.indexOf(v) === -1) vars.unshift(v);
      $('scVar').innerHTML = '<option value="">— اختر —</option>' + vars.map((k) =>
        '<option value="' + esc(k) + '"' + (k === v ? ' selected' : '') + '>' + esc(k) + '</option>').join('');
      $('scThemeWrap').hidden = false;
      $('scUseTheme').checked = !!v && !HEX_RE.test(String(color));
      $('scColor').value = sw || '#77bd1d';
      $('scColor').disabled = $('scUseTheme').checked;
    }
    function openForm(kind, key) {
      const tags = mergedTags();
      const isNew = !key;
      edit = { kind, key, isNew };
      $('scTagFields').hidden = kind !== 'tag';
      $('scBrFields').hidden = kind !== 'branch';
      $('scInherit').hidden = kind !== 'branch';
      $('scMsg').textContent = '';
      // الترتيب يؤثّر على الموقع في الفروع فقط؛ أولوية الأقسام الرئيسية ثابتة في category-colors.js
      $('scOrderLbl').textContent = kind === 'tag'
        ? 'الترتيب في قائمة اللوحة فقط (لا يغيّر شيئاً على الموقع)'
        : 'الترتيب (الأصغر يظهر أولاً، ويغلب عند تعدد الوسوم على مقالة واحدة)';
      $('scOrder').disabled = false;
      // 1.9: أولوية الفروع من «سلّم الأولويات»، فحقل الترتيب للأقسام الرئيسية وحدها (ترتيب قائمة اللوحة)
      $('scOrderWrap').hidden = kind !== 'tag';
      // تنبيه القسم الافتراضي: يظهر عند تعديل قسم موجود في config.js
      $('scDefNote').hidden = !(kind === 'tag' && !isNew && defs[key]);
      if (kind === 'tag') {
        const t = isNew ? { order: maxOrder(tags) + 10, active: true } : tags[key];
        $('scDlgTitle').textContent = isNew ? 'قسم رئيسي جديد' : 'تعديل ' + (t.short || key);
        $('scCode').value = isNew ? '*' : key;
        $('scCode').disabled = !isNew;
        $('scShort').value = t.short || '';
        $('scFull').value = t.full || '';
        $('scCustom').value = t.custom || '';
        $('scBadge').value = KIND_RE.test(t.badge) ? t.badge : '';
        $('scDesc').value = t.desc || '';
        renderBtnGroups(isNew ? [] : t.buttons);
        setColor(isNew ? '' : t.color, defs[key] && defs[key].color);
        $('scOrder').value = t.order != null ? t.order : '';
        $('scActive').checked = t.active !== false;
      } else {
        const b = isNew ? { order: maxOrder(data.branches) + 10, active: true } : mergedBranches()[key];
        $('scDlgTitle').textContent = isNew ? 'فرع جديد' : 'تعديل ' + key;
        $('scBrName').value = isNew ? '' : key;
        $('scBrName').disabled = !isNew;
        $('scBrLabel').value = (!isNew && b.label) || '';
        $('scBrLabel').placeholder = (!isNew && codeLabel[key]) || 'فارغ = اسم التسمية نفسه';
        fillParents(b.parent || '', isNew ? '' : key);
        $('scBrHidden').checked = !isNew && hiddenNow().indexOf(key) > -1;
        setColor(isNew ? '' : b.color);
        $('scOrder').value = b.order != null ? b.order : '';
        $('scActive').checked = b.active !== false;
      }
      $('scDlg').showModal();
    }
    /* ---- أزرار رأس القسم (2.4) ---- */
    function btnGroupHTML(g) {
      const lines = (g.items || []).map((it) => it.n + (it.t ? ' = ' + it.t : '') + (it.c ? ' ' + it.c : '')).join('\n');
      return '<div class="sc-bgrp">' +
        '<div class="sc-two">' +
          '<input class="input sc-bt" style="flex:1;min-width:160px" maxlength="' + NAME_MAX + '" placeholder="عنوان المجموعة (اختياري)" value="' + esc(g.title || '') + '">' +
          '<select class="input sc-bs" style="width:auto">' +
            '<option value="tiles"' + (g.style !== 'list' ? ' selected' : '') + '>مربعات ملوّنة</option>' +
            '<option value="list"' + (g.style === 'list' ? ' selected' : '') + '>أزرار عادية</option>' +
          '</select>' +
          '<button class="btn btn-sm sc-bdel" type="button">حذف المجموعة</button>' +
        '</div>' +
        '<textarea class="input sc-bi" rows="5" placeholder="زر في كل سطر">' + esc(lines) + '</textarea>' +
        '<label style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
          '<input type="checkbox" class="sc-bo"' + (g.only ? ' checked' : '') + '> <span>تظهر فقط في صفحات أزرارها، وأيضاً في:</span>' +
          '<input class="input sc-ba" style="flex:1;min-width:160px" placeholder="أسماء تفصلها فاصلة (اختياري)" value="' + esc((g.also || []).join('، ')) + '">' +
        '</label>' +
      '</div>';
    }
    function renderBtnGroups(groups) {
      $('scBtnGroups').innerHTML = (Array.isArray(groups) ? groups : []).map(btnGroupHTML).join('');
    }
    // يُرجع { groups } أو { error }
    function readBtnGroups() {
      const groups = [];
      for (const box of $('scBtnGroups').querySelectorAll('.sc-bgrp')) {
        const seen = {}, items = [];
        box.querySelector('.sc-bi').value.split('\n').forEach((line) => {
          // لون اختياري آخر السطر: #RRGGBB أو متغيّر القالب --sy-…
          let c = '';
          line = line.replace(/\s+(#[0-9a-fA-F]{6}|--[\w-]+)\s*$/, (all, v) => { c = v; return ''; });
          const i = line.indexOf('=');
          const n = clean(i > -1 ? line.slice(0, i) : line, NAME_MAX);
          const t = i > -1 ? clean(line.slice(i + 1), NAME_MAX) : '';
          if (!n || seen[n]) return;
          seen[n] = 1;
          const it = { n };
          if (t && t !== n) it.t = t;
          if (c) it.c = c;
          items.push(it);
        });
        if (!items.length) continue;
        if (items.length > BTN_ITEMS_MAX) return { error: 'المجموعة الواحدة تتسع لـ ' + BTN_ITEMS_MAX + ' زراً على الأكثر.' };
        const also = box.querySelector('.sc-ba').value.split(/[,،\n]/).map((x) => clean(x, NAME_MAX)).filter(Boolean).slice(0, BTN_ITEMS_MAX);
        groups.push({ title: clean(box.querySelector('.sc-bt').value, NAME_MAX),
          style: box.querySelector('.sc-bs').value === 'list' ? 'list' : 'tiles',
          only: box.querySelector('.sc-bo').checked, also, items });
      }
      if (groups.length > BTN_GROUPS_MAX) return { error: 'الحد ' + BTN_GROUPS_MAX + ' مجموعات لكل قسم.' };
      return { groups };
    }
    function maxOrder(obj) {
      return Object.keys(obj).reduce((m, k) => Math.max(m, Number(obj[k].order) || 0), 0);
    }
    function chosenColor() {
      if ($('scUseTheme').checked && $('scVar').value) return $('scVar').value;
      const c = $('scColor').value;
      return HEX_RE.test(c) ? c.toUpperCase() : '';
    }

    async function save() {
      const msg = $('scMsg');
      const order = Math.max(0, Math.min(999, parseInt($('scOrder').value, 10) || 0));
      const active = $('scActive').checked;
      const color = chosenColor();
      if (!color) { msg.textContent = 'اختر لوناً.'; return; }
      const next = copy();
      let patch;

      if (edit.kind === 'tag') {
        if (!defsReady()) { msg.textContent = DEFS_MSG; return; }
        const code = edit.isNew ? $('scCode').value.trim() : edit.key;
        const short = clean($('scShort').value, NAME_MAX);
        const full = clean($('scFull').value, NAME_MAX) || short;
        const desc = clean($('scDesc').value, DESC_MAX);
        const custom = clean($('scCustom').value, NAME_MAX);
        const badge = KIND_RE.test($('scBadge').value) ? $('scBadge').value : '';
        if (!CODE_RE.test(code)) { msg.textContent = 'الرمز يبدأ بنجمة ثم 1–4 أحرف لاتينية (مثل *N).'; return; }
        if (edit.isNew && mergedTags()[code]) { msg.textContent = 'هذا الرمز موجود. اختر «تعديل» من القائمة.'; return; }
        if (!short) { msg.textContent = 'اكتب الاسم القصير.'; return; }
        if (badge === 'custom' && !custom) { msg.textContent = 'اكتب الاسم المخصّص، أو اختر اسماً آخر للشارة.'; return; }
        const bt = readBtnGroups();
        if (bt.error) { msg.textContent = bt.error; return; }
        const wasOn = !edit.isNew && mergedTags()[code] && mergedTags()[code].active !== false;
        if (wasOn && !active && !confirm(STOP_MSG(short || code))) return;
        next.tags[code] = { short, full, custom, badge, desc, color, order, active, buttons: bt.groups };
        patch = { tags: { [code]: next.tags[code] } };
      } else {
        const name = edit.isNew ? clean($('scBrName').value, NAME_MAX) : edit.key;
        if (!name) { msg.textContent = 'اكتب اسم التسمية.'; return; }
        if (name.charAt(0) === '*') { msg.textContent = 'الوسم الذي يبدأ بنجمة قسم رئيسي: أضفه من «+ قسم رئيسي».'; return; }
        if (edit.isNew && codeBr[name]) { msg.textContent = 'هذا الفرع موجود في الكود: ابحث عنه في «الفروع» واختر «تعديل».'; return; }
        if (edit.isNew && next.branches[name]) { msg.textContent = 'هذا الفرع موجود.'; return; }
        const par = $('scParent').value || '';
        if (par === name || (par && isUnder(par, name, mergedBranches()))) { msg.textContent = 'لا يكون الفرع أماً لنفسه أو لأحد فوقه.'; return; }
        const wasOnBr = !edit.isNew && mergedBranches()[name] && mergedBranches()[name].active !== false;
        if (wasOnBr && !active && !confirm(BR_STOP_MSG(name))) return;
        let label = clean($('scBrLabel').value, NAME_MAX);
        if (label === name) label = '';
        next.branches[name] = { color, parent: $('scParent').value || '', order, active, label };
        patch = { branches: { [name]: next.branches[name] } };
        // خانة الإخفاء (2.0): تُحفظ القائمة كاملة إن تغيّرت
        const hid = hiddenNow().slice(), hi = hid.indexOf(name), want = $('scBrHidden').checked;
        if (want !== (hi > -1)) {
          if (want) hid.push(name); else hid.splice(hi, 1);
          next.hidden = hid; patch.hidden = hid; hidDirty = false;
        }
      }

      const btn = $('scSave');
      btn.disabled = true; msg.textContent = 'جارٍ الحفظ…';
      try {
        await persist(patch, next, 'حُفظ. يصل إلى الزوار خلال 6 ساعات كحد أقصى.');
        $('scDlg').close();
      } catch (e) {
        msg.textContent = '';
        toast('تعذّر الحفظ: ' + errText(e), true);
      } finally { btn.disabled = false; }
    }

    // حماية (1.7): بدون القاموس الافتراضي لا تعرف اللوحة الرموز الموجودة، فقد يُضاف قسم برمز موجود فيطغى عليه
    const defsReady = () => !defsErr && Object.keys(defs).length > 0;
    const DEFS_MSG = 'تعذّرت قراءة الأقسام الافتراضية من config.js، فحفظ الأقسام الرئيسية متوقف. اضغط «تحديث» ثم أعد المحاولة.';
    const STOP_MSG = (name) => 'إيقاف قسم «' + name + '»؟\n\nعلى الموقع: تختفي شارته ولونه من المقالات، ورأس صفحته يعرض الرمز بدل الاسم. ' +
      'المقالات نفسها لا تُمسّ، و«تشغيل» يعيده.';
    const BR_STOP_MSG = (name) => 'إيقاف فرع «' + name + '»؟\n\nعلى الموقع: يختفي لونه، فتأخذ مقالاته لون وسمها التالي. المقالات نفسها لا تُمسّ، و«تشغيل» يعيده.';

    async function toggle(kind, key) {
      const next = copy();
      if (kind === 'tag') {
        if (!defsReady()) { toast(DEFS_MSG, true); return; }
        const cur = mergedTags()[key];
        if (cur.active !== false && !confirm(STOP_MSG(cur.short || key))) return;
        const base = next.tags[key] || { short: cur.short, full: cur.full, custom: cur.custom || '', badge: cur.badge || '',
          desc: cur.desc, color: cur.color, order: cur.order, buttons: Array.isArray(cur.buttons) ? cur.buttons : [] };
        next.tags[key] = Object.assign({}, base, { active: cur.active === false });
      } else {
        const cur = mergedBranches()[key];
        if (cur.active !== false && !confirm(BR_STOP_MSG(key))) return;
        const base = next.branches[key] || { color: cur.color, parent: cur.parent || '', order: cur.order };
        next.branches[key] = Object.assign({}, base, { active: cur.active === false });
      }
      const patch = kind === 'tag' ? { tags: { [key]: next.tags[key] } } : { branches: { [key]: next.branches[key] } };
      try { await persist(patch, next, 'تم.'); } catch (e) { toast('تعذّر الحفظ: ' + errText(e), true); }
    }

    async function reset(kind, key) {
      const isDef = kind === 'tag' && defs[key];
      const isCode = kind === 'branch' && codeBr[key];
      // 2.6: القسم الأصلي الذي له أزرار رأس قسم: تُحذف حقوله الأخرى وحدها وتبقى buttons
      const keepBtns = isDef && hasBtns(data.tags[key]);
      if (!confirm(isDef ? 'استعادة «' + key + '» كما في الإعداد الافتراضي؟\n\nيعود الاسم والوصف واللون والشارة كما في config.js، ويُشغَّل إن كان موقوفاً.' +
            (keepBtns ? '\nأزرار رأس القسم لا تُمسّ.' : '')
        : isCode ? 'استعادة فرع «' + key + '» كما في الكود؟'
        : 'حذف «' + key + '» من اللوحة؟' + (kind === 'tag' && hasBtns(data.tags[key]) ? '\n\nتُحذف معه أزرار رأس القسم.' : ''))) return;
      const next = copy();
      let patch;
      if (keepBtns) {
        const del = {};
        Object.keys(data.tags[key]).forEach((f) => { if (f !== 'buttons') del[f] = deleteField(); });
        next.tags[key] = { buttons: data.tags[key].buttons };
        patch = { tags: { [key]: del } };
      } else {
        if (kind === 'tag') delete next.tags[key]; else delete next.branches[key];
        patch = kind === 'tag' ? { tags: { [key]: deleteField() } } : { branches: { [key]: deleteField() } };
      }
      try { await persist(patch, next, isDef || isCode ? 'استُعيد الافتراضي.' : 'حُذف.'); } catch (e) { toast('تعذّر الحفظ: ' + errText(e), true); }
    }

    /* ============ الوسوم المخفية (2.0) ============
       hiddenNow: القائمة الفعّالة (المحفوظة في اللوحة، وإلا قائمة misc.js). hidWork: نسخة العمل في البطاقة. */
    const hiddenNow = () => (Array.isArray(data.hidden) ? data.hidden : codeHidden);
    let hidWork = [], hidDirty = false;
    function renderHidden() {
      if (!hidDirty) hidWork = hiddenNow().slice();
      $('scHidSum').textContent = 'عرض القائمة وتعديلها (' + hidWork.length +
        (hidDirty ? ' — تغييرات غير محفوظة' : '') + (Array.isArray(data.hidden) ? ' — قائمة اللوحة' : ' — قائمة الكود') + ')';
      $('scHidList').innerHTML = hidErr && !Array.isArray(data.hidden)
        ? '<div class="empty">تعذّرت قراءة القائمة من misc.js: ' + esc(hidErr) + '</div>'
        : hidWork.map((k, i) => '<span class="badge b-def" style="display:inline-flex;gap:6px;align-items:center;padding:4px 8px">' + esc(k) +
          '<button class="btn btn-sm" type="button" data-hid="' + i + '" aria-label="إزالة ' + esc(k) + '" style="min-height:0;padding:0 6px">✕</button></span>').join('');
    }
    $('scHidList').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-hid]');
      if (!b) return;
      hidWork.splice(Number(b.dataset.hid), 1); hidDirty = true; renderHidden();
    });
    $('scHidAdd').addEventListener('click', () => {
      const name = clean($('scHidNew').value, NAME_MAX);
      if (!name) return;
      if (name.indexOf('*') > -1) { $('scHidMsg').textContent = 'الوسم الذي فيه نجمة مخفي دائماً.'; return; }
      if (hidWork.indexOf(name) > -1) { $('scHidMsg').textContent = 'موجود في القائمة.'; return; }
      hidWork.push(name); hidDirty = true; $('scHidNew').value = ''; $('scHidMsg').textContent = ''; renderHidden();
    });
    $('scHidUndo').addEventListener('click', () => { hidDirty = false; $('scHidMsg').textContent = ''; renderHidden(); });
    $('scHidSave').addEventListener('click', async () => {
      if (hidErr && !Array.isArray(data.hidden)) { $('scHidMsg').textContent = 'اضغط «تحديث» أولاً: قائمة الكود لم تُقرأ.'; return; }
      const btn = $('scHidSave'), msg = $('scHidMsg');
      const next = copy();
      next.hidden = hidWork.slice();
      btn.disabled = true; msg.textContent = 'جارٍ الحفظ…';
      try {
        await persist({ hidden: next.hidden }, next, 'حُفظت القائمة. تصل إلى الزوار خلال 6 ساعات كحد أقصى.');
        hidDirty = false; msg.textContent = '';
      } catch (e) { msg.textContent = ''; toast('تعذّر الحفظ: ' + errText(e), true); }
      finally { btn.disabled = false; }
    });
    $('scHidReset').addEventListener('click', async () => {
      if (!confirm('استعادة قائمة الكود؟\n\nتُحذف قائمة الإخفاء المحفوظة في اللوحة، ويعود الموقع إلى القائمة في misc.js.')) return;
      const next = copy();
      next.hidden = null;
      try { await persist({ hidden: deleteField() }, next, 'استُعيدت قائمة الكود.'); hidDirty = false; }
      catch (e) { toast('تعذّر الحفظ: ' + errText(e), true); }
    });

    /* ============ سلّم الأولويات (1.9) ============
       ladder: نسخة العمل (تُعرض وتُحرَّك)؛ تُبنى من data.priority إن حُفظ، وإلا من priorityList في الكود،
       ثم تُضاف إليها الفروع والأقسام غير الموجودة في مواضعها الافتراضية (كما يفعل category-colors.js). */
    let ladder = [], ladDirty = false;
    function ladderBase() {
      const tags = mergedTags(), brs = mergedBranches();
      const known = (k) => typeof k === 'string' && (tags[k] || brs[k] || codePrio.indexOf(k) > -1);
      const src = (data.priority && data.priority.length) ? data.priority : codePrio;
      const base = src.filter((k, i, a) => known(k) && a.indexOf(k) === i);
      const newBr = Object.keys(data.branches).filter((k) => base.indexOf(k) === -1)
        .sort((a, b) => (Number(data.branches[a].order) || 0) - (Number(data.branches[b].order) || 0));
      base.unshift.apply(base, newBr);
      Object.keys(tags).forEach((k) => {
        if (base.indexOf(k) === -1) { const w = base.indexOf('عالم'); base.splice(w > -1 ? w : base.length, 0, k); }
      });
      return base;
    }
    function renderLadder() {
      if (!ladDirty) ladder = ladderBase();
      const tags = mergedTags(), brs = mergedBranches();
      $('scLadSum').textContent = 'عرض السلّم وتعديله (' + ladder.length + (ladDirty ? ' — تغييرات غير محفوظة' : '') +
        (data.priority && data.priority.length ? ' — ترتيب اللوحة' : ' — ترتيب الكود') + ')';
      $('scLadder').innerHTML = !ladder.length ? '<div class="empty">جارٍ التحميل…</div>' : ladder.map((k, i) => {
        const t = tags[k], b = brs[k];
        const off = (t && t.active === false) || (b && b.active === false);
        const label = t ? esc(t.short || k) + ' <span class="sc-code">' + esc(k) + '</span>' : esc(k);
        return '<div class="card sc-lrow' + (off ? ' sc-off' : '') + '"><span class="sc-lnum">' + (i + 1) + '</span>' +
          swHTML((t || b || {}).color) + '<span class="sc-main">' + label + (off ? ' <span class="badge b-off">موقوف</span>' : '') + '</span>' +
          '<span class="sc-acts">' +
            '<button class="btn btn-sm" type="button" data-lad="up" data-i="' + i + '"' + (i ? '' : ' disabled') + ' aria-label="أعلى">▲</button>' +
            '<button class="btn btn-sm" type="button" data-lad="down" data-i="' + i + '"' + (i < ladder.length - 1 ? '' : ' disabled') + ' aria-label="أسفل">▼</button>' +
            '<button class="btn btn-sm" type="button" data-lad="to" data-i="' + i + '">نقل</button>' +
          '</span></div>';
      }).join('');
      // تسميات ملوّنة في الكود لا تدخل في المفاضلة (ليست في السلّم)
      const out = Object.keys(codeBr).filter((k) => ladder.indexOf(k) === -1);
      $('scLadOut').innerHTML = out.length ? '<div class="hint" style="margin-bottom:6px"><b>خارج السلّم</b> (لونها فقط، لا تدخل في المفاضلة):</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px">' + out.map((k) =>
          '<button class="btn btn-sm" type="button" data-lad="add" data-k="' + esc(k) + '">' + esc(k) + ' ← إلى السلّم</button>').join('') + '</div>' : '';
    }
    function ladMove(from, to) {
      to = Math.max(0, Math.min(ladder.length - 1, to));
      if (from === to) return;
      const k = ladder.splice(from, 1)[0];
      ladder.splice(to, 0, k);
      ladDirty = true; $('scLadMsg').textContent = '';
      renderLadder();
    }
    $('scLadder').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-lad]');
      if (!b) return;
      const i = Number(b.dataset.i);
      if (b.dataset.lad === 'up') ladMove(i, i - 1);
      else if (b.dataset.lad === 'down') ladMove(i, i + 1);
      else if (b.dataset.lad === 'to') {
        const n = parseInt(prompt('انقل «' + ladder[i] + '» إلى الموضع (1–' + ladder.length + '):', String(i + 1)), 10);
        if (n) ladMove(i, n - 1);
      }
    });
    $('scLadOut').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-lad="add"]');
      if (!b) return;
      ladder.push(b.dataset.k); ladDirty = true; renderLadder();
    });
    $('scLadUndo').addEventListener('click', () => { ladDirty = false; $('scLadMsg').textContent = ''; renderLadder(); });
    $('scLadSave').addEventListener('click', async () => {
      if (!ladder.length) return;
      const btn = $('scLadSave'), msg = $('scLadMsg');
      const next = copy();
      next.priority = ladder.slice();
      btn.disabled = true; msg.textContent = 'جارٍ الحفظ…';
      try {
        await persist({ priority: next.priority }, next, 'حُفظ السلّم. يصل إلى الزوار خلال 6 ساعات كحد أقصى.');
        ladDirty = false; msg.textContent = ''; renderLadder();
      } catch (e) { msg.textContent = ''; toast('تعذّر الحفظ: ' + errText(e), true); }
      finally { btn.disabled = false; }
    });
    $('scLadReset').addEventListener('click', async () => {
      if (!confirm('استعادة ترتيب الكود؟\n\nيُحذف السلّم المحفوظ في اللوحة، ويعود الموقع إلى ترتيب priorityList في category-colors.js.')) return;
      const next = copy();
      next.priority = [];
      try {
        await persist({ priority: deleteField() }, next, 'استُعيد ترتيب الكود.');
        ladDirty = false; renderLadder();
      } catch (e) { toast('تعذّر الحفظ: ' + errText(e), true); }
    });

    /* ============ إعادة تسمية فرع (1.8) ============
       الاسم الجديد يأخذ اللون والقسم الأم؛ القديم يُحذف (فرع لوحة) أو يُوقف (فرع كود).
       ثم يغيّر المستخدم التسمية في بلوغر ← التسميات (بلوغر يغيّرها على كل المقالات دفعة واحدة). */
    async function rename(key) {
      const all = mergedBranches(), cur = all[key];
      if (!cur) return;
      const name = clean(prompt('الاسم الجديد لفرع «' + key + '» (حرفياً كما سيُكتب في بلوغر):', key) || '', NAME_MAX);
      if (!name || name === key) return;
      if (name.charAt(0) === '*') { toast('الاسم الذي يبدأ بنجمة قسم رئيسي، لا فرع.', true); return; }
      if (all[name]) { toast('يوجد فرع بهذا الاسم: «' + name + '».', true); return; }
      if (!confirm('إعادة تسمية «' + key + '» إلى «' + name + '»؟\n\nبعد الحفظ غيّر التسمية في بلوغر أيضاً (المنشورات ← التسميات). ' +
        'حتى تفعل، تفقد مقالات هذا الفرع لونها.')) return;
      const next = copy();
      const isCode = !!codeBr[key];
      next.branches[name] = { color: cur.color, parent: cur.parent || '',
        order: isCode ? Math.min(999, maxOrder(data.branches) + 10) : (Number(cur.order) || 0), active: cur.active !== false,
        label: cur.label && cur.label !== name ? cur.label : '' };
      const patch = { branches: { [name]: next.branches[name] } };
      // 2.0: الاسم الجديد يأخذ مكان القديم في الإخفاء وفي السلّم المحفوظ
      const hid = hiddenNow().slice(), hi = hid.indexOf(key);
      if (hi > -1) { hid[hi] = name; next.hidden = hid; patch.hidden = hid; hidDirty = false; }
      if (data.priority && data.priority.length && data.priority.indexOf(key) > -1) {
        next.priority = data.priority.map((k) => (k === key ? name : k));
        patch.priority = next.priority; ladDirty = false;
      }
      // 2.1: الفروع التي أمّها الاسم القديم تنتقل إلى الاسم الجديد
      Object.keys(all).forEach((k) => {
        if (k === key || all[k].parent !== key) return;
        const c = all[k];
        next.branches[k] = { color: c.color, parent: name, order: c.order, active: c.active !== false, label: c.label || '' };
        patch.branches[k] = next.branches[k];
      });
      if (isCode) {
        next.branches[key] = { color: cur.color, parent: cur.parent || '', order: cur.order, active: false };
        patch.branches[key] = next.branches[key];
      } else {
        delete next.branches[key];
        patch.branches[key] = deleteField();
      }
      try {
        await persist(patch, next, 'أُعيدت التسمية في اللوحة.');
        alert('الخطوة الثانية الآن:\n\nفي بلوغر ← المنشورات ← التسميات، غيّر «' + key + '» إلى «' + name + '» بالحرف نفسه.');
      } catch (e) { toast('تعذّر الحفظ: ' + errText(e), true); }
    }

    /* ============ الأحداث ============ */
    $('scAddTag').addEventListener('click', () => openForm('tag'));
    $('scSeedBtns').addEventListener('click', seedButtons);
    $('scAddBr').addEventListener('click', () => openForm('branch'));
    $('scReload').addEventListener('click', () => load(true));
    $('scHelpBtn').addEventListener('click', () => openHelp('sections'));
    $('scSave').addEventListener('click', save);
    $('scBtnAdd').addEventListener('click', () => {
      if ($('scBtnGroups').querySelectorAll('.sc-bgrp').length >= BTN_GROUPS_MAX) { $('scMsg').textContent = 'الحد ' + BTN_GROUPS_MAX + ' مجموعات لكل قسم.'; return; }
      $('scBtnGroups').insertAdjacentHTML('beforeend', btnGroupHTML({ style: 'tiles', items: [] }));
    });
    // الحذف من النافذة فقط؛ لا يُحفظ شيء حتى «حفظ»
    $('scBtnGroups').addEventListener('click', (e) => {
      const del = e.target.closest('.sc-bdel');
      if (!del) return;
      const box = del.closest('.sc-bgrp');
      if (box.querySelector('.sc-bi').value.trim() && !confirm('حذف هذه المجموعة من النافذة؟ لا يُحفظ الحذف حتى تضغط «حفظ».')) return;
      box.remove();
    });
    $('scPlacesSave').addEventListener('click', async () => {
      const next = copy(), msg = $('scPlacesMsg'), btn = $('scPlacesSave');
      next.places = {};
      root.querySelectorAll('select[data-place]').forEach((sel) => {
        if (PLACES[sel.dataset.place] && KIND_RE.test(sel.value)) next.places[sel.dataset.place] = sel.value;
      });
      btn.disabled = true; msg.textContent = 'جارٍ الحفظ…';
      try { await persist({ places: next.places }, next, 'حُفظت أماكن الظهور. تصل إلى الزوار خلال 6 ساعات كحد أقصى.'); msg.textContent = ''; }
      catch (e) { msg.textContent = ''; toast('تعذّر الحفظ: ' + errText(e), true); }
      finally { btn.disabled = false; }
    });
    $('scUseTheme').addEventListener('change', () => { $('scColor').disabled = $('scUseTheme').checked; });
    $('scVar').addEventListener('change', () => {
      const v = $('scVar').value;
      $('scUseTheme').checked = !!v;
      $('scColor').disabled = !!v;
      if (v && swatchOf(v)) $('scColor').value = swatchOf(v);
    });
    $('scBrFilter').addEventListener('input', () => render());
    $('scInherit').addEventListener('click', () => {
      const pv = $('scParent').value;
      const p = mergedTags()[pv] || mergedBranches()[pv];
      if (!p) { $('scMsg').textContent = 'اختر الأم أولاً.'; return; }
      setColor(p.color);
      $('scMsg').textContent = '';
    });
    root.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-act]');
      if (!b) return;
      const { act, kind, key } = b.dataset;
      if (act === 'edit') openForm(kind, key);
      else if (act === 'toggle') toggle(kind, key);
      else if (act === 'reset') reset(kind, key);
      else if (act === 'rename') rename(key);
    });

    reload = () => load(false);
    load(false);
  }
};
