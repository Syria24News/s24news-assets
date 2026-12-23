if(location.hostname!=="syria24news.github.io")throw new Error("S24: this panel only runs on syria24news.github.io");
import{db as jt,$ as a,esc as u,clean as S,fmtDate as St,toast as O,errText as E,smartLoad as qt,commit as zt,collection as Kt,doc as Wt,setDoc as Xt,serverTimestamp as Yt,deleteField as I}from"./core.js";import{openHelp as Zt}from"./help.js";import{HEADER_SEED as Bt}from"./header-buttons-seed.js";const Jt=()=>Wt(jt,"site_settings","sections"),Qt=/^\*[A-Za-z]{1,4}$/,ft=/^#[0-9a-fA-F]{6}$/,v=40,Mt=140,at=8,gt=60;let z=null;function kt(){return z||(z=fetch("../config.js",{cache:"no-cache"}).then(g=>g.text()).then(g=>{const r=g.match(/window\.S24_TAGS\s*=\s*window\.S24_TAGS\s*\|\|\s*(\{[\s\S]*?\n\});/);if(!r)throw new Error("لم أجد القاموس في config.js");const f=Function('"use strict"; return ('+r[1]+");")(),x={};return Object.keys(f).forEach((B,_)=>{const y=f[B]||[];x[B]={short:y[0]||"",full:y[1]||"",color:y[2]||"",desc:y[3]||"",custom:y[4]||"",badge:y[5]||"",order:(_+1)*10}}),x}).catch(g=>{throw z=null,g}),z)}let K=null,W=[],X={},Y=null;function te(){return Y||(Y=fetch("../misc.js",{cache:"no-cache"}).then(g=>g.text()).then(g=>{const r=g.match(/var codeHiddenTags = \[([\s\S]*?)\];/);if(!r)throw new Error("لم أجد قائمة الإخفاء في misc.js");const f=[];return r[1].replace(/"([^"\n]+)"/g,(x,B)=>(f.indexOf(B)===-1&&f.push(B),x)),f}).catch(g=>{throw Y=null,g}),Y)}function ee(){return K||(K=fetch("../category-colors.js",{cache:"no-cache"}).then(g=>g.text()).then(g=>{const r=g.match(/window\.S24_CATEGORY_COLORS\s*=\s*window\.S24_CATEGORY_COLORS\s*\|\|\s*Object\.assign\(\{([\s\S]*?)\n\s*\},\s*tagColors\)/);if(!r)throw new Error("لم أجد خريطة الألوان في category-colors.js");const f=g.match(/const priorityList = \[([\s\S]*?)\];/);W=[],X={};const x=g.match(/Object\.assign\(labelTranslations, \{([\s\S]*?)\}\);/);x&&x[1].replace(/"([^"\n]+)"\s*:\s*"([^"\n]+)"/g,(y,M,C)=>(X[M]=C,y)),f&&f[1].replace(/^\s*"([^"\n]+)",?\s*$/gm,(y,M)=>(W.indexOf(M)===-1&&W.push(M),y));const B={};let _=0;return r[1].replace(/"([^"\n]+)"\s*:\s*"var\(([^)"]+)\)"/g,(y,M,C)=>{if(B[M])return y;const P=C.trim();return B[M]={color:P,order:++_,parent:/^--sy-sport-/.test(P)?"*S":/^--sy-econ-/.test(P)?"*E":/^--sy-books\b/.test(P)?"*C":""},y}),B}).catch(g=>{throw K=null,g}),K)}let nt={},ht=0;const mt={"--sy-green":"#77bd1d","--color-red":"#e71414","--sy-red":"#e71414","--sy-Econ":"#e01010","--sy-sport":"#FF5A36","--sy-ArabNews":"#ebdf09","--sy-INT":"#0000ff","--sy-purple":"#d53ef7","--sy-light-green":"#0bfa02","--sy-dark-green":"#1b6950","--sy-health-light":"#34eb7d","--sy-tech":"#c2fff6","--sy-docs":"#2c3e50","--sy-gold":"#f1c40f","--sy-docfilms":"#5E35B1","--sy-syworld":"#8E1B2E","--sy-Arena":"#556B2F","--sy-syria":"#C0392B","--sy-Reports":"#800080","--sy-Miscellaneous":"#ff9800","--sy-weather":"#3498db","--sy-education":"#7986cb","--sy-health":"#2ecc71","--sy-social":"#caa6c6","--sy-culture":"#8d6e63","--sy-history":"#8e5431","--sy-orange":"#e67e22","--sy-sport-bikes":"#0F766E","--sy-sport-chess":"#7C3AED","--sy-sport-syria":"#AD1457","--sy-sport-football":"#004D40","--sy-sport-team":"#0277BD","--sy-sport-tennis":"#9E9D24","--sy-sport-motor":"#212121","--sy-sport-combat":"#4E342E","--sy-sport-solo":"#00ACC1","--sy-sport-esports":"#6200EA","--sy-sport-ucl":"#283593","--sy-sport-uel":"#FF6F00","--sy-sport-esp":"#FF1744","--sy-sport-eng":"#311B92","--sy-sport-ita":"#26C6DA","--sy-sport-ger":"#000000","--sy-sport-fra":"#1565C0","--sy-sport-ksa":"#33691E","--sy-sport-basket":"#f59e0b","--sy-sport-volley":"#06b6d4","--sy-sport-handball":"#8b5cf6","--sy-sport-baseball":"#ef4444","--sy-sport-f1":"#dc2626","--sy-sport-motogp":"#ea580c","--sy-sport-cars":"#3b82f6","--sy-sport-martial":"#7c2d12","--sy-sport-boxing":"#dc2626","--sy-sport-wrestling":"#92400e","--sy-sport-ufc":"#1e1b4b","--sy-sport-judo":"#0369a1","--sy-sport-tabletennis":"#dc2626","--sy-sport-badminton":"#f59e0b","--sy-sport-squash":"#0284c7","--sy-sport-athletics":"#f59e0b","--sy-sport-swim":"#0ea5e9","--sy-sport-gym":"#8b5cf6","--sy-sport-bodybuilding":"#ef4444","--sy-sport-videogames":"#dc2626","--sy-sport-chessmasters":"#3b82f6","--sy-econ-syria":"#00838F","--sy-econ-markets":"#1E8449","--sy-econ-fx":"#16A085","--sy-econ-metals":"#D4AF37","--sy-econ-crypto":"#5B2C6F","--sy-econ-world":"#1A5276","--sy-econ-energy":"#D35400","--sy-econ-analysis":"#800020","--sy-econ-opinion":"#5D6D7E","--sy-books":"#9C4A6B"},Z={badge:["شارة المقال","short"],header:["رأس صفحة القسم","full"],tab:["عنوان تبويب المتصفح","full"],catlist:["قائمة الأقسام الثمانية في الرئيسية","full"],home:["الكتل الأربع في الرئيسية","short"]},yt={short:"القصير",full:"الكامل",custom:"المخصّص"},ct=/^(short|full|custom)$/,J=g=>(String(g||"").match(/--[\w-]+/)||[""])[0];function Q(g){const r=String(g||"");if(ft.test(r))return r;const f=J(r);if(f&&nt[f])return nt[f];if(f&&mt[f])return mt[f];const x=r.match(/#[0-9a-fA-F]{6}/);return x?x[0]:""}const se=`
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
          <input class="input" id="scHidNew" maxlength="${v}" placeholder="اسم الوسم" style="flex:1 1 180px;width:auto">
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
                <input class="input" id="scShort" maxlength="${v}" placeholder="بيئة">
                <span class="hint warn">⚠ أضفه مع الرمز إلى قائمة <code>map</code> في سكربت التحويل أول <code>&lt;head&gt;</code> في القالب</span>
              </label>
              <label class="field"><span>الاسم الكامل (رأس صفحة القسم)</span>
                <input class="input" id="scFull" maxlength="${v}" placeholder="البيئة والمناخ">
              </label>
            </div>
            <div class="sc-two">
              <label class="field"><span>الاسم المخصّص (اختياري)</span>
                <input class="input" id="scCustom" maxlength="${v}" placeholder="أخبار البيئة">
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
              <input class="input" id="scDesc" maxlength="${Mt}" placeholder="أخبار البيئة والمناخ والطاقة النظيفة">
            </label>
            <div class="field">
              <span>أزرار رأس القسم (اختياري)</span>
              <span class="hint">كل سطر زر واحد: اسم التسمية كما في بلوغر (مثل <code>*L</code> أو <code>دمشق</code>)،
                أو <code>الاسم = النص الظاهر</code>.
                ولفتح صفحة من الموقع: <code>/p/emergency.html = أرقام الطوارئ</code>. بلا مجموعات = تبقى أزرار القالب كما هي.</span>
              <div id="scBtnGroups" style="display:flex;flex-direction:column;gap:10px"></div>
              <div><button class="btn btn-sm" id="scBtnAdd" type="button">+ مجموعة أزرار</button></div>
            </div>
          </div>
          <div id="scBrFields" style="display:flex;flex-direction:column;gap:14px">
            <label class="field"><span>اسم التسمية كما تكتبها في بلوغر</span>
              <input class="input" id="scBrName" maxlength="${v}" placeholder="سيارات">
            </label>
            <label class="field"><span>الاسم الظاهر للزوار (اختياري — لا يغيّر التسمية في بلوغر)</span>
              <input class="input" id="scBrLabel" maxlength="${v}">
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
`;let Ht=!1,Tt=()=>{};export default{id:"sections",title:"الأقسام",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',mount(g){if(Ht)return Tt();Ht=!0,g.innerHTML=se;let r={tags:{},branches:{},places:{}},f={},x="",B=[],_="",y={},M="",C=null;async function P(t){try{f=await kt(),x=""}catch(e){x=E(e)}try{B=await te(),_=""}catch(e){_=E(e)}try{y=await ee(),M=""}catch(e){M=E(e)}try{await qt(Kt(jt,"site_settings"),"sections",e=>{const n=e.docs.find(i=>i.id==="sections"),c=e.docs.find(i=>i.id==="theme");if(c){const i=c.data();nt=i.colors||{},ht=i.at&&i.at.toMillis?i.at.toMillis():0}const s=n?n.data():{};r={tags:s.tags||{},branches:s.branches||{},places:s.places||{},priority:Array.isArray(s.priority)?s.priority:[],hidden:Array.isArray(s.hidden)?s.hidden:null,updatedAt:s.updatedAt},tt()},{force:t===!0})}catch(e){tt(),O("تعذّر تحميل الأقسام: "+E(e),!0)}}function H(){const t={};return Object.keys(f).forEach(e=>{t[e]=Object.assign({active:!0},f[e],{_def:!0})}),Object.keys(r.tags).forEach(e=>{t[e]=Object.assign({active:!0},t[e]||{},r.tags[e],{_def:!!f[e],_ovr:!0})}),t}const vt={short:"",full:"",custom:"",badge:"",desc:"",color:"",active:!0};function xt(t){const e=r.tags[t];if(!e)return!1;if(!f[t])return!0;const n=(c,s)=>(s=String(s??vt[c]),c==="color"&&J(s)||s);return Object.keys(vt).some(c=>c in e&&n(c,e[c])!==n(c,f[t][c]))}const it=t=>Array.isArray(t&&t.buttons)&&t.buttons.length>0;function T(){const t={};return Object.keys(y).forEach(e=>{t[e]=Object.assign({active:!0},y[e],{_code:!0})}),Object.keys(r.branches).forEach(e=>{t[e]=Object.assign({active:!0},t[e]||{},r.branches[e],{_code:!!y[e],_ovr:!0})}),t}const rt=t=>Object.keys(t).sort((e,n)=>(Number(t[e].order)||0)-(Number(t[n].order)||0));function $(t,e){return'<div class="card kpi"><div class="label">'+t+'</div><div class="value">'+u(String(e))+"</div></div>"}function k(t){const e=Q(t);return'<span class="sc-sw"'+(e?' style="background:'+e+'"':' title="لون القالب '+u(J(t))+'"')+"></span>"}function wt(){const t=H();return Object.keys(Bt).filter(e=>t[e]&&!(Array.isArray(t[e].buttons)&&t[e].buttons.length))}async function Dt(){if(!pt()){O(ut,!0);return}const t=wt();if(!t.length)return;const e=H();if(!confirm(`نسخ أزرار رؤوس الأقسام من القالب إلى اللوحة لهذه الأقسام:
`+t.map(s=>(e[s].short||s)+" ("+s+")").join("، ")+`

الأقسام التي لها أزرار في اللوحة لا تُمسّ. بعدها تظهر أزرار اللوحة بدل أزرار القالب، بالشكل نفسه.`))return;const n=V(),c={tags:{}};t.forEach(s=>{const i=e[s],p=n.tags[s]||{short:i.short,full:i.full,custom:i.custom||"",badge:i.badge||"",desc:i.desc,color:i.color,order:i.order,active:i.active!==!1};n.tags[s]=Object.assign({},p,{buttons:Bt[s]}),c.tags[s]=n.tags[s]});try{await N(c,n,"نُسخت الأزرار. تصل إلى الزوار خلال 6 ساعات كحد أقصى.")}catch(s){O("تعذّر الحفظ: "+E(s),!0)}}function tt(){a("scSeedBtns").hidden=!wt().length;const t=H(),e=r.branches,n=Object.keys(t).length,c=Object.keys(r.tags).filter(l=>!f[l]).length;a("scKpis").innerHTML=$("أقسام رئيسية",n)+$("أُضيفت من اللوحة",c)+$("فروع اللوحة",Object.keys(e).filter(l=>!y[l]).length)+$("فروع الكود",Object.keys(y).length)+$("آخر تعديل",r.updatedAt?St(r.updatedAt):"—"),a("scTags").innerHTML=x&&!n?'<div class="card empty">تعذّر قراءة الأقسام الافتراضية: '+u(x)+"</div>":rt(t).map(l=>{const d=t[l],h=d.active===!1?'<span class="badge b-off">موقوف</span>':d._def?xt(l)?'<span class="badge b-edit">معدّل</span>':'<span class="badge b-def">افتراضي</span>':'<span class="badge b-new">جديد</span>',st=it(d)?' <span class="badge b-def">أزرار من اللوحة</span>':"";return'<div class="card sc-item'+(d.active===!1?" sc-off":"")+'">'+k(d.color)+'<div class="sc-main"><div class="sc-name">'+u(d.short||l)+' <span class="sc-code">'+u(l)+"</span> "+h+st+'</div><div class="sc-sub">'+u(d.full||"")+(d.custom?" · مخصّص: "+u(d.custom):"")+(d.badge?" · الشارة: "+u(yt[d.badge]||d.badge):"")+(d.desc?" — "+u(d.desc):"")+'</div></div><div class="sc-acts"><button class="btn btn-sm" type="button" data-act="edit" data-kind="tag" data-key="'+u(l)+'">تعديل</button><button class="btn btn-sm" type="button" data-act="toggle" data-kind="tag" data-key="'+u(l)+'">'+(d.active===!1?"تشغيل":"إيقاف")+"</button>"+(xt(l)?'<button class="btn btn-sm btn-danger" type="button" data-act="reset" data-kind="tag" data-key="'+u(l)+'">'+(d._def?"استعادة الافتراضي":"حذف")+"</button>":"")+"</div></div>"}).join("");const s=T(),i=(l,d)=>{const h=s[l],st=t[h.parent],It=h.active===!1?' <span class="badge b-off">موقوف</span>':h._code?h._ovr?' <span class="badge b-edit">معدّل</span>':' <span class="badge b-def">من الكود</span>':"",$t=d?' sc-kid" style="margin-inline-start:'+Math.min(d,4)*22+"px":"";return'<div class="card sc-item'+(h.active===!1?" sc-off":"")+$t+'">'+k(h.color)+'<div class="sc-main"><div class="sc-name">'+u(l)+It+(q().indexOf(l)>-1?' <span class="badge b-def">مخفي</span>':"")+'</div><div class="sc-sub">'+(h.parent?"فرع من: "+u(st?st.short:h.parent):"بلا قسم أم")+(h.label||X[l]?" · يظهر للزوار: «"+u(h.label||X[l])+"»":"")+'</div></div><div class="sc-acts"><button class="btn btn-sm" type="button" data-act="edit" data-kind="branch" data-key="'+u(l)+'">تعديل</button><button class="btn btn-sm" type="button" data-act="toggle" data-kind="branch" data-key="'+u(l)+'">'+(h.active===!1?"تشغيل":"إيقاف")+'</button><button class="btn btn-sm" type="button" data-act="rename" data-kind="branch" data-key="'+u(l)+'">إعادة تسمية</button>'+(h._code?h._ovr?'<button class="btn btn-sm btn-danger" type="button" data-act="reset" data-kind="branch" data-key="'+u(l)+'">استعادة الكود</button>':"":'<button class="btn btn-sm btn-danger" type="button" data-act="reset" data-kind="branch" data-key="'+u(l)+'">حذف</button>')+"</div></div>"},p=Et(),o=l=>{const d=p.indexOf(l);return d>-1?d:9999},b=(l,d)=>o(l)-o(d)||l.localeCompare(d,"ar"),m={};Object.keys(s).forEach(l=>{const d=s[l].parent||"",h=d&&d!==l&&(s[d]||t[d])?d:"";(m[h]=m[h]||[]).push(l)});const w=new Set,A=(l,d)=>w.has(l)?"":(w.add(l),i(l,d)+(m[l]||[]).sort(b).map(h=>A(h,d+1)).join("")),D=S(a("scBrFilter").value,v);let j="";if(D)j=Object.keys(s).filter(l=>l.indexOf(D)>-1||(s[l].label||"").indexOf(D)>-1).sort(b).map(l=>i(l,0)).join("")||'<div class="card empty">لا فرع بهذا الاسم.</div>';else{rt(t).forEach(d=>{m[d]&&(j+='<div class="sc-group">'+k(t[d].color)+u(t[d].short||d)+' <span class="sc-code">'+u(d)+"</span></div>"+m[d].sort(b).map(h=>A(h,0)).join(""))}),m[""]&&(j+='<div class="sc-group">بلا قسم أم</div>'+m[""].sort(b).map(d=>A(d,0)).join(""));const l=Object.keys(s).filter(d=>!w.has(d)).sort(b);l.length&&(j+='<div class="sc-group">فروع في حلقة (صحّح الأم)</div>'+l.map(d=>A(d,0)).join(""))}a("scBranches").innerHTML=M?'<div class="card empty">تعذّرت قراءة فروع الكود: '+u(M)+"</div>"+j:j||'<div class="card empty">جارٍ التحميل…</div>',a("scPlaces").innerHTML=Object.keys(Z).map(l=>{const d=ct.test(r.places[l])?r.places[l]:Z[l][1];return'<label class="field"><span>'+u(Z[l][0])+'</span><select class="input" data-place="'+l+'">'+Object.keys(yt).map(h=>'<option value="'+h+'"'+(h===d?" selected":"")+">"+yt[h]+(h===Z[l][1]?" (الافتراضي)":"")+"</option>").join("")+"</select></label>"}).join(""),U(),et(),a("scInfo").textContent=(x?"تنبيه: تعذّر قراءة القاموس الافتراضي ("+x+"). ":"")+(ht?"ألوان القالب مزامَنة من بلوغر تلقائياً — آخر تغيير رُصد: "+St(ht)+".":"ألوان القالب: لم تتم المزامنة التلقائية بعد، فتُعرض الدرجات المحفوظة في اللوحة.")}async function N(t,e,n){const c=await zt(Xt(Jt(),Object.assign({},t,{updatedAt:Yt()}),{merge:!0}));r={tags:e.tags,branches:e.branches,places:e.places,priority:e.priority,hidden:e.hidden,updatedAt:new Date},tt(),O(c.queued?"حُفظ على الجهاز، ويُرسل عند عودة الاتصال":n)}const V=()=>({tags:Object.assign({},r.tags),branches:Object.assign({},r.branches),places:Object.assign({},r.places),priority:(r.priority||[]).slice(),hidden:Array.isArray(r.hidden)?r.hidden.slice():null});function Nt(t,e){const n=H(),c=T(),s=Object.keys(c).filter(i=>i!==e&&!(e&&Ot(i,e,c))).sort((i,p)=>i.localeCompare(p,"ar"));a("scParent").innerHTML='<option value="">— بلا قسم أم —</option><optgroup label="الأقسام الرئيسية">'+rt(n).map(i=>'<option value="'+u(i)+'"'+(i===t?" selected":"")+">"+u((n[i].short||i)+" ("+i+")")+"</option>").join("")+'</optgroup><optgroup label="الفروع">'+s.map(i=>'<option value="'+u(i)+'"'+(i===t?" selected":"")+">"+u(i)+"</option>").join("")+"</optgroup>"}function Ot(t,e,n){let c=n[t]&&n[t].parent,s=0;for(;c&&n[c]&&s++<50;){if(c===e)return!0;c=n[c].parent}return c===e}function ot(t,e){const n=J(t)||J(e),c=Q(t)||Q(e),s=Object.keys(Object.assign({},mt,nt)).filter(i=>/^--sy-|^--color-/.test(i)).sort();n&&s.indexOf(n)===-1&&s.unshift(n),a("scVar").innerHTML='<option value="">— اختر —</option>'+s.map(i=>'<option value="'+u(i)+'"'+(i===n?" selected":"")+">"+u(i)+"</option>").join(""),a("scThemeWrap").hidden=!1,a("scUseTheme").checked=!!n&&!ft.test(String(t)),a("scColor").value=c||"#77bd1d",a("scColor").disabled=a("scUseTheme").checked}function lt(t,e){const n=H(),c=!e;if(C={kind:t,key:e,isNew:c},a("scTagFields").hidden=t!=="tag",a("scBrFields").hidden=t!=="branch",a("scInherit").hidden=t!=="branch",a("scMsg").textContent="",a("scOrderLbl").textContent=t==="tag"?"الترتيب في قائمة اللوحة فقط (لا يغيّر شيئاً على الموقع)":"الترتيب (الأصغر يظهر أولاً، ويغلب عند تعدد الوسوم على مقالة واحدة)",a("scOrder").disabled=!1,a("scOrderWrap").hidden=t!=="tag",a("scDefNote").hidden=!(t==="tag"&&!c&&f[e]),t==="tag"){const s=c?{order:dt(n)+10,active:!0}:n[e];a("scDlgTitle").textContent=c?"قسم رئيسي جديد":"تعديل "+(s.short||e),a("scCode").value=c?"*":e,a("scCode").disabled=!c,a("scShort").value=s.short||"",a("scFull").value=s.full||"",a("scCustom").value=s.custom||"",a("scBadge").value=ct.test(s.badge)?s.badge:"",a("scDesc").value=s.desc||"",Vt(c?[]:s.buttons),ot(c?"":s.color,f[e]&&f[e].color),a("scOrder").value=s.order!=null?s.order:"",a("scActive").checked=s.active!==!1}else{const s=c?{order:dt(r.branches)+10,active:!0}:T()[e];a("scDlgTitle").textContent=c?"فرع جديد":"تعديل "+e,a("scBrName").value=c?"":e,a("scBrName").disabled=!c,a("scBrLabel").value=!c&&s.label||"",a("scBrLabel").placeholder=!c&&X[e]||"فارغ = اسم التسمية نفسه",Nt(s.parent||"",c?"":e),a("scBrHidden").checked=!c&&q().indexOf(e)>-1,ot(c?"":s.color),a("scOrder").value=s.order!=null?s.order:"",a("scActive").checked=s.active!==!1}a("scDlg").showModal()}function Ct(t){const e=(t.items||[]).map(n=>n.n+(n.t?" = "+n.t:"")+(n.c?" "+n.c:"")).join(`
`);return'<div class="sc-bgrp"><div class="sc-two"><input class="input sc-bt" style="flex:1;min-width:160px" maxlength="'+v+'" placeholder="عنوان المجموعة (اختياري)" value="'+u(t.title||"")+'"><select class="input sc-bs" style="width:auto"><option value="tiles"'+(t.style!=="list"?" selected":"")+'>مربعات ملوّنة</option><option value="list"'+(t.style==="list"?" selected":"")+'>أزرار عادية</option></select><button class="btn btn-sm sc-bdel" type="button">حذف المجموعة</button></div><textarea class="input sc-bi" rows="5" placeholder="زر في كل سطر">'+u(e)+'</textarea><label style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><input type="checkbox" class="sc-bo"'+(t.only?" checked":"")+'> <span>تظهر فقط في صفحات أزرارها، وأيضاً في:</span><input class="input sc-ba" style="flex:1;min-width:160px" placeholder="أسماء تفصلها فاصلة (اختياري)" value="'+u((t.also||[]).join("، "))+'"></label></div>'}function Vt(t){a("scBtnGroups").innerHTML=(Array.isArray(t)?t:[]).map(Ct).join("")}function _t(){const t=[];for(const e of a("scBtnGroups").querySelectorAll(".sc-bgrp")){const n={},c=[];if(e.querySelector(".sc-bi").value.split(`
`).forEach(i=>{let p="";i=i.replace(/\s+(#[0-9a-fA-F]{6}|--[\w-]+)\s*$/,(A,D)=>(p=D,""));const o=i.indexOf("="),b=S(o>-1?i.slice(0,o):i,v),m=o>-1?S(i.slice(o+1),v):"";if(!b||n[b])return;n[b]=1;const w={n:b};m&&m!==b&&(w.t=m),p&&(w.c=p),c.push(w)}),!c.length)continue;if(c.length>gt)return{error:"المجموعة الواحدة تتسع لـ "+gt+" زراً على الأكثر."};const s=e.querySelector(".sc-ba").value.split(/[,،\n]/).map(i=>S(i,v)).filter(Boolean).slice(0,gt);t.push({title:S(e.querySelector(".sc-bt").value,v),style:e.querySelector(".sc-bs").value==="list"?"list":"tiles",only:e.querySelector(".sc-bo").checked,also:s,items:c})}return t.length>at?{error:"الحد "+at+" مجموعات لكل قسم."}:{groups:t}}function dt(t){return Object.keys(t).reduce((e,n)=>Math.max(e,Number(t[n].order)||0),0)}function Ft(){if(a("scUseTheme").checked&&a("scVar").value)return a("scVar").value;const t=a("scColor").value;return ft.test(t)?t.toUpperCase():""}async function Pt(){const t=a("scMsg"),e=Math.max(0,Math.min(999,parseInt(a("scOrder").value,10)||0)),n=a("scActive").checked,c=Ft();if(!c){t.textContent="اختر لوناً.";return}const s=V();let i;if(C.kind==="tag"){if(!pt()){t.textContent=ut;return}const o=C.isNew?a("scCode").value.trim():C.key,b=S(a("scShort").value,v),m=S(a("scFull").value,v)||b,w=S(a("scDesc").value,Mt),A=S(a("scCustom").value,v),D=ct.test(a("scBadge").value)?a("scBadge").value:"";if(!Qt.test(o)){t.textContent="الرمز يبدأ بنجمة ثم 1–4 أحرف لاتينية (مثل *N).";return}if(C.isNew&&H()[o]){t.textContent="هذا الرمز موجود. اختر «تعديل» من القائمة.";return}if(!b){t.textContent="اكتب الاسم القصير.";return}if(D==="custom"&&!A){t.textContent="اكتب الاسم المخصّص، أو اختر اسماً آخر للشارة.";return}const j=_t();if(j.error){t.textContent=j.error;return}if(!C.isNew&&H()[o]&&H()[o].active!==!1&&!n&&!confirm(Lt(b||o)))return;s.tags[o]={short:b,full:m,custom:A,badge:D,desc:w,color:c,order:e,active:n,buttons:j.groups},i={tags:{[o]:s.tags[o]}}}else{const o=C.isNew?S(a("scBrName").value,v):C.key;if(!o){t.textContent="اكتب اسم التسمية.";return}if(o.charAt(0)==="*"){t.textContent="الوسم الذي يبدأ بنجمة قسم رئيسي: أضفه من «+ قسم رئيسي».";return}if(C.isNew&&y[o]){t.textContent="هذا الفرع موجود في الكود: ابحث عنه في «الفروع» واختر «تعديل».";return}if(C.isNew&&s.branches[o]){t.textContent="هذا الفرع موجود.";return}const b=a("scParent").value||"";if(b===o||b&&Ot(b,o,T())){t.textContent="لا يكون الفرع أماً لنفسه أو لأحد فوقه.";return}if(!C.isNew&&T()[o]&&T()[o].active!==!1&&!n&&!confirm(At(o)))return;let w=S(a("scBrLabel").value,v);w===o&&(w=""),s.branches[o]={color:c,parent:a("scParent").value||"",order:e,active:n,label:w},i={branches:{[o]:s.branches[o]}};const A=q().slice(),D=A.indexOf(o),j=a("scBrHidden").checked;j!==D>-1&&(j?A.push(o):A.splice(D,1),s.hidden=A,i.hidden=A,F=!1)}const p=a("scSave");p.disabled=!0,t.textContent="جارٍ الحفظ…";try{await N(i,s,"حُفظ. يصل إلى الزوار خلال 6 ساعات كحد أقصى."),a("scDlg").close()}catch(o){t.textContent="",O("تعذّر الحفظ: "+E(o),!0)}finally{p.disabled=!1}}const pt=()=>!x&&Object.keys(f).length>0,ut="تعذّرت قراءة الأقسام الافتراضية من config.js، فحفظ الأقسام الرئيسية متوقف. اضغط «تحديث» ثم أعد المحاولة.",Lt=t=>"إيقاف قسم «"+t+`»؟

على الموقع: تختفي شارته ولونه من المقالات، ورأس صفحته يعرض الرمز بدل الاسم. المقالات نفسها لا تُمسّ، و«تشغيل» يعيده.`,At=t=>"إيقاف فرع «"+t+`»؟

على الموقع: يختفي لونه، فتأخذ مقالاته لون وسمها التالي. المقالات نفسها لا تُمسّ، و«تشغيل» يعيده.`;async function Rt(t,e){const n=V();if(t==="tag"){if(!pt()){O(ut,!0);return}const s=H()[e];if(s.active!==!1&&!confirm(Lt(s.short||e)))return;const i=n.tags[e]||{short:s.short,full:s.full,custom:s.custom||"",badge:s.badge||"",desc:s.desc,color:s.color,order:s.order,buttons:Array.isArray(s.buttons)?s.buttons:[]};n.tags[e]=Object.assign({},i,{active:s.active===!1})}else{const s=T()[e];if(s.active!==!1&&!confirm(At(e)))return;const i=n.branches[e]||{color:s.color,parent:s.parent||"",order:s.order};n.branches[e]=Object.assign({},i,{active:s.active===!1})}const c=t==="tag"?{tags:{[e]:n.tags[e]}}:{branches:{[e]:n.branches[e]}};try{await N(c,n,"تم.")}catch(s){O("تعذّر الحفظ: "+E(s),!0)}}async function Gt(t,e){const n=t==="tag"&&f[e],c=t==="branch"&&y[e],s=n&&it(r.tags[e]);if(!confirm(n?"استعادة «"+e+`» كما في الإعداد الافتراضي؟

يعود الاسم والوصف واللون والشارة كما في config.js، ويُشغَّل إن كان موقوفاً.`+(s?`
أزرار رأس القسم لا تُمسّ.`:""):c?"استعادة فرع «"+e+"» كما في الكود؟":"حذف «"+e+"» من اللوحة؟"+(t==="tag"&&it(r.tags[e])?`

تُحذف معه أزرار رأس القسم.`:"")))return;const i=V();let p;if(s){const o={};Object.keys(r.tags[e]).forEach(b=>{b!=="buttons"&&(o[b]=I())}),i.tags[e]={buttons:r.tags[e].buttons},p={tags:{[e]:o}}}else t==="tag"?delete i.tags[e]:delete i.branches[e],p=t==="tag"?{tags:{[e]:I()}}:{branches:{[e]:I()}};try{await N(p,i,n||c?"استُعيد الافتراضي.":"حُذف.")}catch(o){O("تعذّر الحفظ: "+E(o),!0)}}const q=()=>Array.isArray(r.hidden)?r.hidden:B;let G=[],F=!1;function et(){F||(G=q().slice()),a("scHidSum").textContent="عرض القائمة وتعديلها ("+G.length+(F?" — تغييرات غير محفوظة":"")+(Array.isArray(r.hidden)?" — قائمة اللوحة":" — قائمة الكود")+")",a("scHidList").innerHTML=_&&!Array.isArray(r.hidden)?'<div class="empty">تعذّرت قراءة القائمة من misc.js: '+u(_)+"</div>":G.map((t,e)=>'<span class="badge b-def" style="display:inline-flex;gap:6px;align-items:center;padding:4px 8px">'+u(t)+'<button class="btn btn-sm" type="button" data-hid="'+e+'" aria-label="إزالة '+u(t)+'" style="min-height:0;padding:0 6px">✕</button></span>').join("")}a("scHidList").addEventListener("click",t=>{const e=t.target.closest("button[data-hid]");e&&(G.splice(Number(e.dataset.hid),1),F=!0,et())}),a("scHidAdd").addEventListener("click",()=>{const t=S(a("scHidNew").value,v);if(t){if(t.indexOf("*")>-1){a("scHidMsg").textContent="الوسم الذي فيه نجمة مخفي دائماً.";return}if(G.indexOf(t)>-1){a("scHidMsg").textContent="موجود في القائمة.";return}G.push(t),F=!0,a("scHidNew").value="",a("scHidMsg").textContent="",et()}}),a("scHidUndo").addEventListener("click",()=>{F=!1,a("scHidMsg").textContent="",et()}),a("scHidSave").addEventListener("click",async()=>{if(_&&!Array.isArray(r.hidden)){a("scHidMsg").textContent="اضغط «تحديث» أولاً: قائمة الكود لم تُقرأ.";return}const t=a("scHidSave"),e=a("scHidMsg"),n=V();n.hidden=G.slice(),t.disabled=!0,e.textContent="جارٍ الحفظ…";try{await N({hidden:n.hidden},n,"حُفظت القائمة. تصل إلى الزوار خلال 6 ساعات كحد أقصى."),F=!1,e.textContent=""}catch(c){e.textContent="",O("تعذّر الحفظ: "+E(c),!0)}finally{t.disabled=!1}}),a("scHidReset").addEventListener("click",async()=>{if(!confirm(`استعادة قائمة الكود؟

تُحذف قائمة الإخفاء المحفوظة في اللوحة، ويعود الموقع إلى القائمة في misc.js.`))return;const t=V();t.hidden=null;try{await N({hidden:I()},t,"استُعيدت قائمة الكود."),F=!1}catch(e){O("تعذّر الحفظ: "+E(e),!0)}});let L=[],R=!1;function Et(){const t=H(),e=T(),n=p=>typeof p=="string"&&(t[p]||e[p]||W.indexOf(p)>-1),s=(r.priority&&r.priority.length?r.priority:W).filter((p,o,b)=>n(p)&&b.indexOf(p)===o),i=Object.keys(r.branches).filter(p=>s.indexOf(p)===-1).sort((p,o)=>(Number(r.branches[p].order)||0)-(Number(r.branches[o].order)||0));return s.unshift.apply(s,i),Object.keys(t).forEach(p=>{if(s.indexOf(p)===-1){const o=s.indexOf("عالم");s.splice(o>-1?o:s.length,0,p)}}),s}function U(){R||(L=Et());const t=H(),e=T();a("scLadSum").textContent="عرض السلّم وتعديله ("+L.length+(R?" — تغييرات غير محفوظة":"")+(r.priority&&r.priority.length?" — ترتيب اللوحة":" — ترتيب الكود")+")",a("scLadder").innerHTML=L.length?L.map((c,s)=>{const i=t[c],p=e[c],o=i&&i.active===!1||p&&p.active===!1,b=i?u(i.short||c)+' <span class="sc-code">'+u(c)+"</span>":u(c);return'<div class="card sc-lrow'+(o?" sc-off":"")+'"><span class="sc-lnum">'+(s+1)+"</span>"+k((i||p||{}).color)+'<span class="sc-main">'+b+(o?' <span class="badge b-off">موقوف</span>':"")+'</span><span class="sc-acts"><button class="btn btn-sm" type="button" data-lad="up" data-i="'+s+'"'+(s?"":" disabled")+' aria-label="أعلى">▲</button><button class="btn btn-sm" type="button" data-lad="down" data-i="'+s+'"'+(s<L.length-1?"":" disabled")+' aria-label="أسفل">▼</button><button class="btn btn-sm" type="button" data-lad="to" data-i="'+s+'">نقل</button></span></div>'}).join(""):'<div class="empty">جارٍ التحميل…</div>';const n=Object.keys(y).filter(c=>L.indexOf(c)===-1);a("scLadOut").innerHTML=n.length?'<div class="hint" style="margin-bottom:6px"><b>خارج السلّم</b> (لونها فقط، لا تدخل في المفاضلة):</div><div style="display:flex;flex-wrap:wrap;gap:6px">'+n.map(c=>'<button class="btn btn-sm" type="button" data-lad="add" data-k="'+u(c)+'">'+u(c)+" ← إلى السلّم</button>").join("")+"</div>":""}function bt(t,e){if(e=Math.max(0,Math.min(L.length-1,e)),t===e)return;const n=L.splice(t,1)[0];L.splice(e,0,n),R=!0,a("scLadMsg").textContent="",U()}a("scLadder").addEventListener("click",t=>{const e=t.target.closest("button[data-lad]");if(!e)return;const n=Number(e.dataset.i);if(e.dataset.lad==="up")bt(n,n-1);else if(e.dataset.lad==="down")bt(n,n+1);else if(e.dataset.lad==="to"){const c=parseInt(prompt("انقل «"+L[n]+"» إلى الموضع (1–"+L.length+"):",String(n+1)),10);c&&bt(n,c-1)}}),a("scLadOut").addEventListener("click",t=>{const e=t.target.closest('button[data-lad="add"]');e&&(L.push(e.dataset.k),R=!0,U())}),a("scLadUndo").addEventListener("click",()=>{R=!1,a("scLadMsg").textContent="",U()}),a("scLadSave").addEventListener("click",async()=>{if(!L.length)return;const t=a("scLadSave"),e=a("scLadMsg"),n=V();n.priority=L.slice(),t.disabled=!0,e.textContent="جارٍ الحفظ…";try{await N({priority:n.priority},n,"حُفظ السلّم. يصل إلى الزوار خلال 6 ساعات كحد أقصى."),R=!1,e.textContent="",U()}catch(c){e.textContent="",O("تعذّر الحفظ: "+E(c),!0)}finally{t.disabled=!1}}),a("scLadReset").addEventListener("click",async()=>{if(!confirm(`استعادة ترتيب الكود؟

يُحذف السلّم المحفوظ في اللوحة، ويعود الموقع إلى ترتيب priorityList في category-colors.js.`))return;const t=V();t.priority=[];try{await N({priority:I()},t,"استُعيد ترتيب الكود."),R=!1,U()}catch(e){O("تعذّر الحفظ: "+E(e),!0)}});async function Ut(t){const e=T(),n=e[t];if(!n)return;const c=S(prompt("الاسم الجديد لفرع «"+t+"» (حرفياً كما سيُكتب في بلوغر):",t)||"",v);if(!c||c===t)return;if(c.charAt(0)==="*"){O("الاسم الذي يبدأ بنجمة قسم رئيسي، لا فرع.",!0);return}if(e[c]){O("يوجد فرع بهذا الاسم: «"+c+"».",!0);return}if(!confirm("إعادة تسمية «"+t+"» إلى «"+c+`»؟

بعد الحفظ غيّر التسمية في بلوغر أيضاً (المنشورات ← التسميات). حتى تفعل، تفقد مقالات هذا الفرع لونها.`))return;const s=V(),i=!!y[t];s.branches[c]={color:n.color,parent:n.parent||"",order:i?Math.min(999,dt(r.branches)+10):Number(n.order)||0,active:n.active!==!1,label:n.label&&n.label!==c?n.label:""};const p={branches:{[c]:s.branches[c]}},o=q().slice(),b=o.indexOf(t);b>-1&&(o[b]=c,s.hidden=o,p.hidden=o,F=!1),r.priority&&r.priority.length&&r.priority.indexOf(t)>-1&&(s.priority=r.priority.map(m=>m===t?c:m),p.priority=s.priority,R=!1),Object.keys(e).forEach(m=>{if(m===t||e[m].parent!==t)return;const w=e[m];s.branches[m]={color:w.color,parent:c,order:w.order,active:w.active!==!1,label:w.label||""},p.branches[m]=s.branches[m]}),i?(s.branches[t]={color:n.color,parent:n.parent||"",order:n.order,active:!1},p.branches[t]=s.branches[t]):(delete s.branches[t],p.branches[t]=I());try{await N(p,s,"أُعيدت التسمية في اللوحة."),alert(`الخطوة الثانية الآن:

في بلوغر ← المنشورات ← التسميات، غيّر «`+t+"» إلى «"+c+"» بالحرف نفسه.")}catch(m){O("تعذّر الحفظ: "+E(m),!0)}}a("scAddTag").addEventListener("click",()=>lt("tag")),a("scSeedBtns").addEventListener("click",Dt),a("scAddBr").addEventListener("click",()=>lt("branch")),a("scReload").addEventListener("click",()=>P(!0)),a("scHelpBtn").addEventListener("click",()=>Zt("sections")),a("scSave").addEventListener("click",Pt),a("scBtnAdd").addEventListener("click",()=>{if(a("scBtnGroups").querySelectorAll(".sc-bgrp").length>=at){a("scMsg").textContent="الحد "+at+" مجموعات لكل قسم.";return}a("scBtnGroups").insertAdjacentHTML("beforeend",Ct({style:"tiles",items:[]}))}),a("scBtnGroups").addEventListener("click",t=>{const e=t.target.closest(".sc-bdel");if(!e)return;const n=e.closest(".sc-bgrp");n.querySelector(".sc-bi").value.trim()&&!confirm("حذف هذه المجموعة من النافذة؟ لا يُحفظ الحذف حتى تضغط «حفظ».")||n.remove()}),a("scPlacesSave").addEventListener("click",async()=>{const t=V(),e=a("scPlacesMsg"),n=a("scPlacesSave");t.places={},g.querySelectorAll("select[data-place]").forEach(c=>{Z[c.dataset.place]&&ct.test(c.value)&&(t.places[c.dataset.place]=c.value)}),n.disabled=!0,e.textContent="جارٍ الحفظ…";try{await N({places:t.places},t,"حُفظت أماكن الظهور. تصل إلى الزوار خلال 6 ساعات كحد أقصى."),e.textContent=""}catch(c){e.textContent="",O("تعذّر الحفظ: "+E(c),!0)}finally{n.disabled=!1}}),a("scUseTheme").addEventListener("change",()=>{a("scColor").disabled=a("scUseTheme").checked}),a("scVar").addEventListener("change",()=>{const t=a("scVar").value;a("scUseTheme").checked=!!t,a("scColor").disabled=!!t,t&&Q(t)&&(a("scColor").value=Q(t))}),a("scBrFilter").addEventListener("input",()=>tt()),a("scInherit").addEventListener("click",()=>{const t=a("scParent").value,e=H()[t]||T()[t];if(!e){a("scMsg").textContent="اختر الأم أولاً.";return}ot(e.color),a("scMsg").textContent=""}),g.addEventListener("click",t=>{const e=t.target.closest("button[data-act]");if(!e)return;const{act:n,kind:c,key:s}=e.dataset;n==="edit"?lt(c,s):n==="toggle"?Rt(c,s):n==="reset"?Gt(c,s):n==="rename"&&Ut(s)}),Tt=()=>P(!1),P(!1)}};
