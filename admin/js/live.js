if(location.hostname!=="syria24news.github.io")throw new Error("S24: this panel only runs on syria24news.github.io");
import{db as w,$ as a,esc as L,clean as U,fmtDate as E,fmtAgo as nt,toast as f,errText as S,smartLoad as Qt,commit as st,callDeferred as Yt,requireOnline as V,isOnline as F,collection as at,doc as A,updateDoc as Tt,writeBatch as _,query as pt,where as K,orderBy as ft,limit as It,serverTimestamp as Z,getDocsFromServer as Ct}from"./core.js";import{deleteField as Lt,getDocFromServer as bt,setDoc as Et}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";import{addBreakingToBatch as Gt,quickBreakingId as Xt,syncQuickToBreaking as Jt,removeQuickFromBreaking as At,endQuickInBreaking as Zt,setPostHiddenInBreaking as te}from"./breaking.js";const C="https://script.google.com/macros/s/AKfycbzzQPbraQZh-gIaPYgKKYTOFJ7xHyzut1nP-U9W8jJ2tsc4S7Hah-nIh4lNT8Rf7V3UTA/exec",Dt="https://www.syria24.news",ee=1440*60*1e3,qt=50,mt=6,Mt=3,lt=300,ne=/^https?:\/\/(www\.)?syria24\.news(\/[^\s]*)?$/i,ht={active:"نشطة",pinned:"مثبّتة",inactive:"مخفية",closed:"منتهية"},Nt={active:"تظهر في الرئيسية إذا وصلها خبر خلال 24 ساعة",pinned:"تظهر في الرئيسية دائماً",inactive:"لا تظهر في الرئيسية (الصفحة تبقى تعمل)",closed:"منتهية: لا تظهر في الرئيسية، والصفحة تعرض عبارة انتهاء التغطية"},se=`
  <section id="liveView">
    <style>
      #liveView .lv-id{font-size:12px;opacity:.7;direction:ltr;text-align:right}
      #liveView .lv-name{width:100%;min-width:150px;margin-top:4px}
      #liveView .lv-why{font-size:12px;opacity:.75;margin-top:4px}
      /* أزرار المجموعة تلتف إلى سطرين بدل أن تمدّ الجدول خارج الصفحة فيُقصّ آخرها («الصفحة») */
      #liveView #lvBody .actions{flex-wrap:wrap;min-width:230px}
      /* التاريخ ينكسر عند الفاصلة إلى سطرين حين يضيق المكان فقط (كان nowrap فيمدّ الجدول) */
      #liveView .lv-date{min-width:96px}
      @media (min-width:1200px){#liveView .lv-date{white-space:nowrap}}
      #liveView .lv-arc-h{font-size:17px;margin:22px 0 4px}
      #liveView code,#lvDlgNews code{direction:ltr;unicode-bidi:isolate;font-family:ui-monospace,Consolas,monospace;
        background:rgba(119,189,29,.14);padding:1px 6px;border-radius:4px;font-size:.92em}
      #lvDlgNews .lv-item{padding:12px 0;border-bottom:1px solid rgba(127,127,127,.22)}
      #lvDlgNews .lv-item:last-child{border-bottom:0}
      #lvDlgNews .lv-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13px;opacity:.85;margin-bottom:4px}
      #lvDlgNews .lv-title{font-weight:600;line-height:1.7;margin-bottom:8px;overflow-wrap:anywhere}
      #lvDlgNews .lv-item.is-hidden .lv-title,#lvDlgNews .lv-item.is-old .lv-title{opacity:.5}
      #lvDlgNews .lv-item.is-hidden .lv-title{text-decoration:line-through}
    </style>

    <div class="kpis" id="lvKpis"></div>

    <p class="hint">دليل الكاتب وطريقة العمل كاملة في هذا التبويب: زر «؟» أعلى اللوحة.</p>

    <div class="card toolbar">
      <span class="hint" id="lvSyncInfo"></span>
      <span class="spacer"></span>
      <button class="btn" id="lvReload" type="button">تحديث</button>
      <button class="btn" id="lvAdd" type="button">+ مجموعة</button>
      <button class="btn btn-primary" id="lvSync" type="button">زامن الآن</button>
    </div>

    <div class="card toolbar">
      <label for="lvSide"><b>العمود الأيسر (كل الصفحات):</b></label>
      <select class="input btn-sm status-sel" id="lvSide" aria-label="التغطية في العمود الأيسر"></select>
      <span class="hint" id="lvSideInfo"></span>
    </div>

    <div class="card table-wrap">
      <table class="cards-sm">
        <thead>
          <tr>
            <th>المجموعة</th>
            <th>الحالة</th>
            <th>في الرئيسية</th>
            <th>آخر خبر</th>
            <th>بداية التغطية</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody id="lvBody"></tbody>
      </table>
      <div class="empty" id="lvEmpty" hidden>لا توجد مجموعات بعد.</div>
    </div>

    <h3 class="lv-arc-h">الأرشيف: التغطيات السابقة</h3>
    <p class="hint">تظهر في صفحة <a href="https://www.syria24.news/p/coverages.html" target="_blank" rel="noopener">التغطيات</a>. تُضاف تلقائياً عند الضغط على «تغطية جديدة»، والمجموعات المنتهية تظهر هناك أيضاً ما دام فيها أخبار.
      <b>«إخفاء»</b> للتغطيات الحقيقية (يمكن إظهارها لاحقاً)، و<b>«حذف»</b> للتجارب والأخطاء فقط: يحذف التغطية وأخبارها نهائياً، ومقالاتك في بلوغر لا تتأثر.
      <b>تنبيه:</b> احذف مقالات التجربة من بلوغر أيضاً أو أزل منها رمز التغطية، وإلا فتعديل إحداها لاحقاً يعيد كتابتها خبراً لا يظهر في أي مكان.</p>
    <div class="card table-wrap">
      <table class="cards-sm">
        <thead>
          <tr>
            <th>التغطية</th>
            <th>الفترة</th>
            <th>في صفحة التغطيات</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody id="lvArcBody"></tbody>
      </table>
      <div class="empty" id="lvArcEmpty" hidden>لا توجد تغطيات مؤرشفة بعد.</div>
    </div>
  </section>

  <dialog id="lvDlgNews">
    <div class="dlg-head">
      <h2 id="lvNewsTitle">الأخبار</h2>
      <div style="display:flex;gap:6px">
        <button class="btn btn-sm" type="button" id="lvNewsReload">تحديث</button>
        <button class="btn btn-sm" type="button" data-close>إغلاق</button>
      </div>
    </div>
    <div class="dlg-body">
      <p class="hint">آخر ${qt} خبراً. «إخفاء» يزيل الخبر من صفحة التغطية فوراً ولا يمسّ المقالة في بلوغر.</p>
      <div id="lvNewsBody"></div>
    </div>
  </dialog>

  <dialog id="lvDlgSum">
    <form method="dialog" novalidate>
      <div class="dlg-head">
        <h2 id="lvSTitle">الخلاصة</h2>
        <button class="btn btn-sm" value="cancel" type="submit" formnovalidate>إغلاق</button>
      </div>
      <div class="dlg-body">
        <div class="stack">
          <label class="field"><span>الخلاصة حتى الآن — كل نقطة في سطر، حتى ${mt} نقاط (فارغة = لا يظهر الصندوق)</span>
            <textarea class="input" id="lvSText" rows="6" maxlength="1800"></textarea>
          </label>
          <div class="field"><span>خلفية الحدث — حتى ${Mt} مواد من الموقع (اختياري)</span>
            <div class="stack" id="lvSBg"></div>
          </div>
          <label class="field"><span>صورة التغطية — رابط صورة يبدأ بـ https (اختياري)</span>
            <input class="input" id="lvSImg" type="url" dir="ltr" placeholder="https://">
          </label>
          <div class="hint">إن نقص خبر في صفحة التغطية:
            <button class="btn btn-sm" id="lvSBuild" type="button">أعد بناء الصفحة</button> <span id="lvSDone" role="status"></span></div>
        </div>
      </div>
      <div class="dlg-foot">
        <button class="btn btn-primary" id="lvSSave" type="button">حفظ</button>
        <button class="btn" value="cancel" type="submit" formnovalidate>إلغاء</button>
        <span class="msg" id="lvSMsg"></span>
      </div>
    </form>
  </dialog>

  <dialog id="lvDlgQuick">
    <form method="dialog" novalidate>
      <div class="dlg-head">
        <h2 id="lvQTitle">خبر سريع</h2>
        <button class="btn btn-sm" value="cancel" type="submit" formnovalidate>إغلاق</button>
      </div>
      <div class="dlg-body">
        <div class="stack" style="display:flex;flex-direction:column;gap:14px">
          <label class="field"><span id="lvQGroup">نص الخبر</span>
            <textarea class="input" id="lvQText" maxlength="${lt}" rows="3"
              placeholder="مثال: انفجار في حي الميدان بدمشق، والتفاصيل تتبع"></textarea>
          </label>
          <div class="hint"><span id="lvQCount">0</span> / ${lt} — يظهر النص كما هو في الخط الزمني.</div>
          <label style="display:flex;gap:8px;align-items:center;cursor:pointer">
            <input type="checkbox" id="lvQUrgent"> <b>عاجل</b> <span class="hint">(إطار ولون أحمر)</span>
          </label>
          <label id="lvQBarWrap" style="display:flex;gap:8px;align-items:center;cursor:pointer" hidden>
            <input type="checkbox" id="lvQBar" checked> يظهر أيضاً في شريط العاجل تحت الهيدر لمدة ساعة
          </label>
          <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap">
            <label class="field" style="flex:1;min-width:200px"><span>وقت الخبر — التاريخ والساعة (فارغ = الآن، بتوقيت جهازك)</span>
              <input class="input" id="lvQTime" type="datetime-local">
            </label>
            <button class="btn" id="lvQTimeNow" type="button">الآن</button>
          </div>
          <div class="hint" id="lvQTimeHint">يُرتَّب الخبر في الخط الزمني بهذا الوقت ويظهر به. يُقبل وقت سابق حتى بداية التغطية الحالية، ولا يُقبل وقت لاحق.</div>
          <label class="field"><span>ربط بمقالة من التغطية (اختياري)</span>
            <select class="input" id="lvQPick"></select>
          </label>
          <label class="field"><span>أو الصق رابط مقالة من الموقع (اختياري)</span>
            <input class="input" id="lvQUrl" type="url" dir="ltr" placeholder="https://www.syria24.news/...">
          </label>
          <div class="hint">بلا ربط: يظهر الخبر نصاً غير قابل للضغط. مع الربط: يصبح قابلاً للضغط ويبقى في «وقت الخبر» أعلاه (لا يأخذ وقت المقالة)،
            وإن كانت المقالة المختارة خبراً في التغطية تُخفى تلقائياً حتى لا يتكرر الخبر.</div>
        </div>
      </div>
      <div class="dlg-foot">
        <button class="btn btn-primary" id="lvQSave" type="button">نشر</button>
        <button class="btn" value="cancel" type="submit" formnovalidate>إلغاء</button>
        <span class="msg" id="lvQMsg"></span>
      </div>
    </form>
  </dialog>`,z=()=>A(w,"coverage_groups","current"),u=p=>Number(p)||0,M=p=>A(w,"coverage_live",p),Ut=p=>({t:u(p.timestamp),h:String(p.title||p.content||""),p:p.title?String(p.content||"").slice(0,200):"",u:p.url||"",x:p.isUrgent===!0}),ae=300,_t=p=>"<!-- COVERAGE: "+p+" -->",le=60*1e3;function it(p){return new Date(p-new Date(p).getTimezoneOffset()*6e4).toISOString().slice(0,16)}function ie(p){return p.sort((v,b)=>(parseInt(v.replace(/\D/g,""),10)||0)-(parseInt(b.replace(/\D/g,""),10)||0))}function ot(p,v,b){const h=(v.statuses||{})[p]||"active";if(h==="pinned")return{show:!0};if(h==="closed")return{show:!1,why:"منتهية"};if(h==="inactive")return{show:!1,why:"مخفية يدوياً"};const m=u((v.lastAt||{})[p]),Q=u((v.since||{})[p]);return!m||m<Q?{show:!1,why:"لا أخبار في التغطية الحالية"}:m<b-ee?{show:!1,why:"لا أخبار خلال 24 ساعة"}:{show:!0}}function oe(p,v){const b=p.groups||{},h=String(p.side||"auto");if(h==="off")return null;if(h!=="auto"&&b[h]&&ot(h,p,v).show)return h;let m=null,Q=!1,B=-1;return Object.keys(b).forEach(P=>{if(!ot(P,p,v).show)return;const D=(p.statuses||{})[P]==="pinned",$=u((p.lastAt||{})[P]);(m===null||D&&!Q||D===Q&&$>B)&&(m=P,Q=D,B=$)}),m}async function ce(p){try{await navigator.clipboard.writeText(p),f("نُسخ: "+p)}catch{prompt("انسخ النص:",p)}}let Bt=!1,Pt=()=>{};export default{id:"live",title:"تغطية مباشرة",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="2"/><path d="M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>',mount(p){if(Bt)return Pt();Bt=!0,p.innerHTML=se;let v={},b=null,h=null,m=[];async function Q(t){try{await Qt(at(w,"coverage_groups"),"live_groups",e=>{const s=e.docs.find(n=>n.id==="current");v=s?s.data():{},O()},{force:t===!0})}catch(e){f("تعذّر تحميل التغطيات: "+S(e),!0)}}async function B(){if(!C||!F())return D();try{b=await(await fetch(C+"?action=status")).json()}catch{}D()}function P(){return C?!b||!b.at?"—":(b.error?"⚠️ ":"")+nt(b.at):"غير مربوطة"}function D(){const t=a("lvSyncInfo");C?b&&b.error?t.textContent="⚠️ آخر مزامنة فشلت: "+b.error:b&&b.at?t.textContent="آخر مزامنة "+nt(b.at)+" — كُتب "+u(b.processed)+" خبر"+$():t.textContent=$().replace(/^ · /,""):t.textContent="زر المزامنة غير مربوط بعد (SYNC_URL).",wt()}function $(){return!b||b.activeUntil==null?"":b.alwaysOn?" · التلقائية تعمل دائماً (السرعة الكاملة ALWAYS_ON)":b.activeUntil===-1?" · التلقائية تعمل (تغطية مثبّتة)":b.autoSync?" · التلقائية تعمل حتى "+E(b.activeUntil):" · التلقائية متوقفة: لا تغطية نشطة (بعد نشر خبر في تغطية هادئة اضغط «زامن الآن»)"}function gt(){!C||!F()||fetch(C+"?action=wake").then(t=>t.json()).then(t=>{!t||t.activeUntil==null||(b=Object.assign({},b||{},{autoSync:t.autoSync,activeUntil:t.activeUntil,alwaysOn:t.alwaysOn===!0}),D())}).catch(()=>{})}function wt(){const t=Date.now(),e=Object.keys(v.groups||{}),s=e.filter(l=>ot(l,v,t).show).length,n=Math.max(0,...e.map(l=>u((v.lastAt||{})[l])));a("lvKpis").innerHTML=[["المجموعات",e.length],["ظاهرة في الرئيسية",s],["آخر خبر",n?nt(n):"—"],["آخر مزامنة",P()]].map(([l,d])=>'<div class="card kpi"><div class="label">'+L(l)+'</div><div class="value">'+L(String(d))+"</div></div>").join("")}function O(){wt();const t=Date.now(),e=ie(Object.keys(v.groups||{})),s=a("lvBody");s.innerHTML="",a("lvEmpty").hidden=e.length>0,e.forEach(n=>s.appendChild(Rt(n,t))),Ot(e,t),Ht()}function Ot(t,e){const s=a("lvSide"),n=String(v.side||"auto"),l=v.groups||{},d=[["auto","تلقائي (المثبّتة أو الأحدث خبراً)"]].concat(t.map(o=>[o,o+" — "+(l[o]||"")])).concat([["off","إيقاف (لا صندوق)"]]);s.innerHTML=d.map(([o,i])=>'<option value="'+L(o)+'"'+(o===n?" selected":"")+">"+L(i)+"</option>").join("");const c=oe(v,e);let r;n==="off"?r="الصندوق متوقف.":c?n!=="auto"&&c!==n?r="«"+(l[n]||n)+"» غير ظاهرة الآن، فيُعرض بدلها: «"+(l[c]||c)+"».":r="يظهر الآن: «"+(l[c]||c)+"».":r="لا يظهر الآن: لا توجد تغطية ظاهرة.",a("lvSideInfo").textContent=r}let yt=null;function W(){C&&(clearTimeout(yt),yt=setTimeout(()=>{F()&&fetch(C+"?action=side").then(t=>t.json()).then(t=>{t&&t.error&&f("تعذّر تحديث صندوق العمود الأيسر: "+t.error,!0)}).catch(()=>{})},6e3))}a("lvSide").addEventListener("change",t=>{const e=t.target.value,s=e==="auto"?"تلقائي":e==="off"?"إيقاف":(v.groups||{})[e]||e;H({side:e},"العمود الأيسر: "+s+" — يظهر عند القراء خلال 5 دقائق تقريباً")});function Ht(){const t=v.archive||{},e=Object.keys(t).filter(n=>t[n]&&t[n].gid).sort((n,l)=>u(t[l].to)-u(t[n].to)),s=a("lvArcBody");s.innerHTML="",a("lvArcEmpty").hidden=e.length>0,e.forEach(n=>{const l=t[n],d=l.hidden===!0,c=document.createElement("tr");c.innerHTML='<td class="q-cell"><div class="lv-id"></div><input class="input lv-name" maxlength="80" aria-label="اسم التغطية السابقة"></td><td data-label="الفترة" style="white-space:nowrap"></td><td data-label="في الصفحة">'+(d?'<span class="badge b-draft">مخفية</span>':'<span class="badge b-open">ظاهرة</span>')+'</td><td><div class="actions"><button class="btn btn-sm" data-act="view" type="button">عرض</button><button class="btn btn-sm'+(d?"":" btn-danger")+'" data-act="hide" type="button">'+(d?"إظهار":"إخفاء")+'</button><button class="btn btn-sm btn-danger" data-act="del" type="button">حذف</button></div></td>',c.querySelector(".lv-id").textContent=l.gid,c.children[1].textContent=(u(l.from)?E(u(l.from))+" ← ":"")+E(u(l.last)||u(l.to));const r=c.querySelector(".lv-name");r.value=l.name||"",r.addEventListener("change",()=>{const o=U(r.value,80);if(!o)return r.value=l.name||"",f("الاسم لا يُترك فارغاً",!0);o!==l.name&&H({["archive."+n+".name"]:o},"حُفظ اسم التغطية السابقة")}),c.querySelector(".actions").addEventListener("click",o=>{const i=o.target&&o.target.getAttribute("data-act");i==="view"&&window.open(Dt+"/p/lbs24n.html?arc="+encodeURIComponent(n),"_blank","noopener"),i==="hide"&&H({["archive."+n+".hidden"]:!d},d?"ظهرت في صفحة التغطيات":"أُخفيت من صفحة التغطيات"),i==="del"&&jt(n,l,o.target)}),s.appendChild(c)})}async function jt(t,e,s){if(!V("حذف التغطية"))return;const n=u(e.from),l=u(e.to)||Date.now();s.disabled=!0;try{const c=(await Ct(pt(at(w,"live_coverage"),K("groupId","==",e.gid),K("timestamp",">=",n),K("timestamp","<",l),ft("timestamp","desc")))).docs;if(!confirm("حذف التغطية «"+(e.name||e.gid)+`» نهائياً؟

سيُحذف معها `+c.length+` خبر من التغطية، ولا يمكن التراجع.
مقالاتك في بلوغر لا تتأثر، لكن إن عدّلت لاحقاً مقالة منها وفيها رمز التغطية فستُكتب من جديد خبراً لا يظهر في أي مكان.
لذلك احذف مقالات التجربة من بلوغر أيضاً، أو أزل منها رمز التغطية.

للتغطيات الحقيقية استخدم «إخفاء» بدل الحذف.`))return;for(let o=0;o<c.length;o+=450){const i=_(w);c.slice(o,o+450).forEach(x=>i.delete(x.ref)),await i.commit()}const r=_(w);r.update(z(),{["archive."+t]:Lt(),updatedAt:Z()}),r.delete(M(t)),await r.commit(),delete(v.archive||{})[t],O(),f("حُذفت التغطية «"+(e.name||e.gid)+"» و"+c.length+" خبر"),c.filter(o=>o.data().quick===!0&&o.data().isUrgent===!0).forEach(o=>At(o.id).catch(i=>f("تعذّر حذف خبر من شريط العاجل: "+S(i),!0)))}catch(d){const c=/permission|insufficient/i.test(String(d&&(d.code||d.message)));f(c?"لم يُحذف شيء: قواعد Firestore لا تسمح بعد بحذف أخبار التغطية من اللوحة":"تعذّر الحذف: "+S(d),!0)}finally{s.disabled=!1}}function Rt(t,e){const s=(v.groups||{})[t]||"",n=(v.statuses||{})[t]||"active",l=u((v.lastAt||{})[t]),d=u((v.since||{})[t]),c=ot(t,v,e),r=Object.keys(ht).map(y=>'<option value="'+y+'"'+(y===n?" selected":"")+' title="'+L(Nt[y])+'">'+ht[y]+"</option>").join(""),o=c.show?'<span class="badge b-open">ظاهرة</span>':'<span class="badge '+(n==="closed"?"b-closed":"b-draft")+'">غير ظاهرة</span><div class="lv-why">'+L(c.why||"")+"</div>",i=document.createElement("tr");i.innerHTML='<td class="q-cell"><div class="lv-id"></div><input class="input lv-name" maxlength="80" aria-label="اسم التغطية"></td><td data-label="الحالة"><select class="input btn-sm lv-st status-sel" aria-label="الحالة" title="'+L(Nt[n])+'">'+r+'</select></td><td data-label="في الرئيسية">'+o+'</td><td data-label="آخر خبر" class="lv-date">'+(l?L(nt(l)):"—")+'</td><td data-label="البداية" class="lv-date">'+(d?L(E(d)):"منذ البداية")+'</td><td><div class="actions"><button class="btn btn-sm btn-primary" data-act="quick" type="button">+ خبر سريع</button><button class="btn btn-sm" data-act="tag" type="button">نسخ الوسم</button><button class="btn btn-sm" data-act="news" type="button">الأخبار</button><button class="btn btn-sm" data-act="sum" type="button">الخلاصة</button><button class="btn btn-sm" data-act="new" type="button">تغطية جديدة</button><button class="btn btn-sm" data-act="open" type="button">الصفحة</button></div></td>',i.querySelector(".lv-id").textContent=t;const x=i.querySelector(".lv-name");return x.value=s,x.addEventListener("change",()=>{const y=U(x.value,80);if(!y)return x.value=s,f("الاسم لا يُترك فارغاً",!0);y!==s&&H({["groups."+t]:y},"حُفظ الاسم — يظهر على الموقع فوراً")}),i.querySelector(".lv-st").addEventListener("change",y=>H({["statuses."+t]:y.target.value},"الحالة: "+ht[y.target.value])),i.querySelector(".actions").addEventListener("click",y=>{const g=y.target&&y.target.getAttribute("data-act");g==="quick"&&kt(t,null),g==="tag"&&ce(_t(t)),g==="news"&&Ft(t),g==="sum"&&Kt(t),g==="new"&&Vt(t),g==="open"&&window.open(Dt+"/p/lbs24n.html?tab="+encodeURIComponent(t),"_blank","noopener")}),i}function Y(t){Object.keys(t).forEach(e=>{const s=e.split(".");let n=v;s.slice(0,-1).forEach(l=>{n[l]=Object.assign({},n[l]||{}),n=n[l]}),n[s[s.length-1]]=t[e]})}async function H(t,e){try{const s=st(Tt(z(),{...t,updatedAt:Z()}));Y(t),O();const n=await s;f(n.queued?"حُفظ على الجهاز — يُرسل تلقائياً عند عودة الاتصال":e||"حُفظ"),!n.queued&&Object.keys(t).some(l=>/^(statuses|since)\./.test(l))&&gt(),!n.queued&&Object.keys(t).some(l=>l==="side"||/^(statuses|since|groups)\./.test(l))&&W()}catch(s){f("تعذّر الحفظ: "+S(s),!0),Q(!0)}}async function Vt(t){if(!V("بدء تغطية جديدة"))return;const e=(v.groups||{})[t]||"",s=prompt("تغطية جديدة في الخانة "+t+`
التغطية الحالية تنتقل إلى الأرشيف (صفحة التغطيات) وتبقى أخبارها محفوظة.

عنوان التغطية الجديدة:`,e);if(s==null)return;const n=U(s,80);if(!n)return f("العنوان مطلوب",!0);const l=Date.now(),d={["groups."+t]:n,["statuses."+t]:"active",["since."+t]:l},c=u((v.since||{})[t]),r=u((v.lastAt||{})[t]);r&&r>=c&&(d["archive."+t+"_"+l]={gid:t,name:e,from:c,to:l,last:r,hidden:!1});const o=d["archive."+t+"_"+l]?t+"_"+l:"";try{const i=_(w);if(o){const x=await bt(M(t));x.exists()&&i.set(M(o),x.data())}i.set(M(t),{items:{},sum:[],bg:[],img:"",at:l}),i.update(z(),{...d,updatedAt:Z()}),await i.commit()}catch(i){return f("تعذّر بدء التغطية، ولم يتغيّر شيء: "+S(i),!0)}Y(d),O(),gt(),W(),f("بدأت تغطية جديدة: "+n+(o?"، وأُرشفت السابقة":""))}a("lvAdd").addEventListener("click",()=>{const t=Object.keys(v.groups||{});let e=1;for(;t.includes("gr"+e);)e++;const s="gr"+e,n=prompt("مجموعة جديدة: "+s+`
اسم التغطية:`);if(n==null)return;const l=U(n,80);if(!l)return f("الاسم مطلوب",!0);H({["groups."+s]:l,["statuses."+s]:"active",["since."+s]:Date.now()},"أُضيفت "+s+" — وسمها: "+_t(s))}),a("lvReload").addEventListener("click",async()=>{if(!V("التحديث من الخادم"))return;const t=a("lvReload");t.disabled=!0,await Promise.all([Q(!0),B()]),t.disabled=!1,f("حُدّثت البيانات من الخادم")}),a("lvSync").addEventListener("click",async()=>{if(!C)return f("ألصق رابط تطبيق الويب في SYNC_URL داخل live.js أولاً",!0);const t=a("lvSync");t.disabled=!0,t.textContent="جارٍ المزامنة…";try{const e=await Yt(C+"?action=sync");if(e.deferred)f("لا اتصال — تُرسل المزامنة تلقائياً عند عودة الشبكة");else{const s=e.data||{};b=s.last||s,s.throttled?f("زُومنت قبل لحظات — انتظر نصف دقيقة"):s.busy?f("مزامنة أخرى تعمل الآن — حاول بعد قليل"):f("تمت المزامنة: كُتب "+u(s.processed)+" خبر"+(s.removed?"، وحُذف "+s.removed:"")),D(),await Q(!0),h&&a("lvDlgNews").open&&G(h,!0)}}catch(e){f("تعذّرت المزامنة: "+S(e),!0)}finally{t.disabled=!1,t.textContent="زامن الآن"}});function Ft(t){h=t,m=[],a("lvNewsTitle").textContent="أخبار: "+((v.groups||{})[t]||t),a("lvNewsBody").innerHTML='<p class="hint">جارٍ التحميل…</p>',a("lvDlgNews").showModal(),G(t,!1)}async function G(t,e){const s=pt(at(w,"live_coverage"),K("groupId","==",t),ft("timestamp","desc"),It(qt));try{await Qt(s,"live_news_"+t,n=>{h===t&&(m=n.docs.map(l=>({id:l.id,...l.data()})),X())},{force:e===!0})}catch(n){a("lvNewsBody").innerHTML="";const l=document.createElement("p");l.className="hint warn",l.textContent="تعذّر التحميل: "+S(n),a("lvNewsBody").appendChild(l)}}function X(){const t=a("lvNewsBody");if(t.innerHTML="",!m.length){t.innerHTML='<p class="hint">لا توجد أخبار في هذه المجموعة.</p>';return}const e=u((v.since||{})[h]),s=xt();m.forEach(n=>{const l=n.hidden===!0,d=e&&u(n.timestamp)<e,c=n.quick===!0,r=document.createElement("div");r.className="lv-item"+(l?" is-hidden":"")+(d?" is-old":""),r.innerHTML='<div class="lv-meta"><span class="lv-time"></span>'+(c?'<span class="badge b-open">خبر سريع'+(n.url?" · مرتبط":"")+"</span>":"")+(n.isUrgent?'<span class="badge b-closed">عاجل</span>':"")+(l?'<span class="badge b-draft">مخفي</span>':"")+(s[n.id]?'<span class="badge b-archived">مدمجة في خبر سريع</span>':"")+(d?'<span class="badge b-archived">تغطية سابقة</span>':"")+'</div><div class="lv-title"></div><div class="actions">'+(c?'<button class="btn btn-sm" type="button" data-act="edit">تعديل / ربط</button>':"")+'<button class="btn btn-sm'+(l?"":" btn-danger")+'" type="button" data-act="hide">'+(l?"إظهار":"إخفاء")+"</button>"+(c?'<button class="btn btn-sm btn-danger" type="button" data-act="del">حذف</button>':"")+(n.url?'<a class="btn btn-sm" target="_blank" rel="noopener">المقالة</a>':"")+"</div>",r.querySelector(".lv-time").textContent=E(u(n.timestamp)),r.querySelector(".lv-title").textContent=n.title||n.content||"";const o=r.querySelector("a");o&&(o.href=n.url),r.querySelector('[data-act="hide"]').addEventListener("click",()=>$t(n)),c&&(r.querySelector('[data-act="edit"]').addEventListener("click",()=>kt(n.groupId||h,n)),r.querySelector('[data-act="del"]').addEventListener("click",()=>zt(n))),t.appendChild(r)})}function xt(){const t={};return m.forEach(e=>{e.quick===!0&&e.linkedPostId&&(t[e.linkedPostId]=!0)}),t}function ct(t){const e=String(t||"").trim();return e?ne.test(e)?e.replace(/^https?:\/\/(www\.)?syria24\.news/i,"https://www.syria24.news"):null:""}let St=null,rt=null;async function kt(t,e){if(St=t,rt=e,h!==t||!m.length){h=t;try{await G(t,!1)}catch{}}a("lvQTitle").textContent=e?"تعديل خبر سريع":"خبر سريع جديد",a("lvQGroup").textContent="نص الخبر في: "+((v.groups||{})[t]||t),a("lvQText").value=e&&e.title||"",a("lvQCount").textContent=a("lvQText").value.length,a("lvQUrgent").checked=!!(e&&e.isUrgent),a("lvQBar").checked=!0,a("lvQBarWrap").hidden=!!e||!a("lvQUrgent").checked,a("lvQSave").textContent=e?"حفظ":"نشر",a("lvQMsg").textContent="";const s=u((v.since||{})[t]),n=!!(e&&s&&u(e.timestamp)<s);a("lvQTime").value=e?it(u(e.timestamp)):"",a("lvQTime").disabled=n,a("lvQTimeNow").disabled=n,a("lvQTime").max=it(Date.now()+300*1e3),a("lvQTime").min=s?it(s):"",a("lvQTimeHint").textContent=n?"هذا الخبر من تغطية سابقة، ووقته ثابت حتى لا يخرج من فترتها في الأرشيف.":"يُرتَّب الخبر في الخط الزمني بهذا الوقت ويظهر به. يُقبل وقت سابق حتى بداية التغطية الحالية"+(s?" ("+E(s)+")":"")+"، ولا يُقبل وقت لاحق.";const l=u((v.since||{})[t]),d=xt(),c=a("lvQPick");c.innerHTML='<option value="">— بلا ربط —</option>',m.filter(o=>o.quick!==!0&&o.url&&(u(o.timestamp)>=l||e&&e.linkedPostId===o.id)&&(!d[o.id]||e&&e.linkedPostId===o.id)).forEach(o=>{const i=document.createElement("option");i.value=o.id;const x=String(o.title||o.content||"");i.textContent=E(u(o.timestamp))+" — "+(x.length>70?x.slice(0,70)+"…":x),c.appendChild(i)});const r=e&&e.linkedPostId&&[...c.options].some(o=>o.value===e.linkedPostId);c.value=r?e.linkedPostId:"",a("lvQUrl").value=e&&e.url&&!r?e.url:"",a("lvDlgQuick").showModal(),setTimeout(()=>a("lvQText").focus(),50)}a("lvQText").addEventListener("input",()=>{a("lvQCount").textContent=a("lvQText").value.length}),a("lvQTimeNow").addEventListener("click",()=>{a("lvQTime").value=it(Date.now())}),a("lvQUrgent").addEventListener("change",()=>{a("lvQBarWrap").hidden=!!rt||!a("lvQUrgent").checked}),a("lvQPick").addEventListener("change",()=>{a("lvQPick").value&&(a("lvQUrl").value="")}),a("lvQUrl").addEventListener("input",()=>{a("lvQUrl").value.trim()&&(a("lvQPick").value="")}),a("lvQSave").addEventListener("click",async()=>{const t=a("lvQMsg"),e=U(a("lvQText").value,lt);if(!e){t.textContent="اكتب نص الخبر";return}const s=a("lvQPick").value,n=s?m.find(k=>k.id===s):null;let l=ct(n?n.url:a("lvQUrl").value);if(l===null){t.textContent="الرابط يجب أن يكون من موقع syria24.news";return}const d=n?n.id:"",c=a("lvQUrgent").checked,r=St,o=Date.now(),i=rt,x=u((v.since||{})[r]),y=a("lvQTime").value;let g;if(a("lvQTime").disabled)g=u(i&&i.timestamp);else if(!y)g=i?u(i.timestamp):o;else{if(g=Date.parse(y),isNaN(g)){t.textContent="وقت الخبر غير صالح";return}i&&Math.floor(u(i.timestamp)/6e4)===Math.floor(g/6e4)&&(g=u(i.timestamp))}if(g>o+le){t.textContent="لا يُقبل وقت لاحق — التغطية لا تدعم النشر المجدول";return}if(x&&g<x&&!(i&&g===u(i.timestamp))){t.textContent="الوقت قبل بداية التغطية الحالية ("+E(x)+")، فلن يظهر الخبر";return}const tt=!!i&&g!==u(i.timestamp);let J=null;if((!i||tt)&&g>u((v.lastAt||{})[r])){let k=u((v.lastAt||{})[r]);if(F()){a("lvQSave").disabled=!0;try{const R=await bt(z());k=u(((R.exists()?R.data():{}).lastAt||{})[r]),Y({["lastAt."+r]:k})}catch{}a("lvQSave").disabled=!1}g>k&&(J=g)}const T=_(w);let I,q;i?(I=i.id,q={title:e,isUrgent:c,url:l||"",linkedPostId:d,updatedAt:o},tt&&(q.timestamp=g),T.update(A(w,"live_coverage",I),q),i.linkedPostId&&i.linkedPostId!==d&&m.some(k=>k.id===i.linkedPostId)&&T.update(A(w,"live_coverage",i.linkedPostId),{hidden:!1})):(I="q_"+o,q={postId:I,title:e,content:"",timestamp:g,url:l||"",groupId:r,groupName:(v.groups||{})[r]||r,isUrgent:c,hidden:!1,quick:!0,linkedPostId:d,createdAt:o},T.set(A(w,"live_coverage",I),q),c&&a("lvQBar").checked&&Gt(T,{id:Xt(I),title:e,url:l||"",minutes:60,src:"live",ref:I})),n&&n.hidden!==!0&&T.update(A(w,"live_coverage",n.id),{hidden:!0}),j(T,r,I,i&&i.hidden===!0?null:{...i||{},...q});const ut=i&&i.linkedPostId&&i.linkedPostId!==d&&m.find(k=>k.id===i.linkedPostId);ut&&j(T,r,ut.id,ut),n&&j(T,r,n.id,null),J!==null&&T.update(z(),{["lastAt."+r]:J,updatedAt:Z()}),a("lvQSave").disabled=!0;try{const k=st(T.commit());if(i||m.unshift({id:I,...q}),J!==null&&(Y({["lastAt."+r]:J}),O()),!i)m.sort((N,et)=>u(et.timestamp)-u(N.timestamp));else{const N=i.linkedPostId;Object.assign(i,q);const et=N&&N!==d&&m.find(vt=>vt.id===N);et&&(et.hidden=!1),tt&&m.sort((vt,Wt)=>u(Wt.timestamp)-u(vt.timestamp))}n&&(n.hidden=!0),a("lvDlgQuick").close(),a("lvDlgNews").open&&X();const R=await k;f(R.queued?"حُفظ على الجهاز — يُنشر عند عودة الاتصال":(i?"حُفظ الخبر السريع":"نُشر الخبر السريع")+(l?" (مرتبط بمقالة)":"")+(tt||!i&&y?" — بوقت "+E(g):"")),R.queued||W(),i&&F()&&Jt(I,{title:e,url:l||"",isUrgent:c}).catch(N=>f("حُفظ الخبر، وتعذّر تحديثه في شريط العاجل: "+S(N),!0))}catch(k){f("تعذّر الحفظ: "+S(k),!0),G(r,!0)}finally{a("lvQSave").disabled=!1}});function j(t,e,s,n){n&&u(n.timestamp)<u((v.since||{})[e])||t.set(M(e),{items:{[s]:n?Ut(n):Lt()},at:Date.now()},{merge:!0})}let dt=null;async function Kt(t){if(!V("فتح الخلاصة"))return;dt=t;let e={};try{const s=await bt(M(t));e=s.exists()?s.data():{}}catch(s){return f("تعذّر التحميل: "+S(s),!0)}a("lvSTitle").textContent="الخلاصة: "+((v.groups||{})[t]||t),a("lvSText").value=(e.sum||[]).join(`
`),a("lvSImg").value=e.img||"",a("lvSMsg").textContent=a("lvSDone").textContent="",a("lvSBg").innerHTML="";for(let s=0;s<Mt;s++){const n=(e.bg||[])[s]||{},l=document.createElement("div");l.style.cssText="display:flex;gap:8px;flex-wrap:wrap",l.innerHTML='<input class="input" style="flex:1;min-width:180px" maxlength="160" placeholder="العنوان" aria-label="عنوان المادة '+(s+1)+'"><input class="input" style="flex:1;min-width:180px" type="url" dir="ltr" placeholder="https://www.syria24.news/..." aria-label="رابط المادة '+(s+1)+'">',l.children[0].value=n.h||"",l.children[1].value=n.u||"",a("lvSBg").appendChild(l)}a("lvDlgSum").showModal()}a("lvSSave").addEventListener("click",async()=>{const t=a("lvSMsg");t.textContent="";const e=a("lvSText").value.split(`
`).map(l=>U(l.replace(/^\s*[-•–]\s*/,""),lt)).filter(Boolean);if(e.length>mt){t.textContent="الخلاصة حتى "+mt+" نقاط، وفيها الآن "+e.length;return}const s=[];for(const l of a("lvSBg").children){const d=U(l.children[0].value,160),c=ct(l.children[1].value);if(!(!d&&c==="")){if(!d||!c){t.textContent="كل مادة في الخلفية تحتاج عنواناً ورابطاً من موقع syria24.news";return}s.push({h:d,u:c})}}const n=a("lvSImg").value.trim();if(n&&!/^https:\/\/\S+$/i.test(n)){t.textContent="رابط الصورة يجب أن يبدأ بـ https";return}a("lvSSave").disabled=!0;try{const l=await st(Et(M(dt),{sum:e,bg:s,img:n,at:Date.now()},{merge:!0}));a("lvDlgSum").close(),f(l.queued?"حُفظ على الجهاز — يُنشر عند عودة الاتصال":"حُفظت الخلاصة وظهرت في صفحة التغطية")}catch(l){t.textContent="تعذّر الحفظ: "+S(l)}finally{a("lvSSave").disabled=!1}}),a("lvSBuild").addEventListener("click",async()=>{const t=dt,e=a("lvSBuild");e.disabled=!0;try{const s=await Ct(pt(at(w,"live_coverage"),K("groupId","==",t),K("timestamp",">=",u((v.since||{})[t])),ft("timestamp","desc"),It(ae))),n={};s.docs.forEach(d=>{const c=d.data();c.hidden!==!0&&(c.title||c.content)&&(n[d.id]=Ut(c))}),await Et(M(t),{items:n,at:Date.now()},{mergeFields:["items","at"]});const l=Math.max(0,...Object.values(n).map(d=>d.t));l>u((v.lastAt||{})[t])&&(await Tt(z(),{["lastAt."+t]:l,updatedAt:Z()}),Y({["lastAt."+t]:l}),O()),a("lvSDone").textContent="تم: في الصفحة الآن "+Object.keys(n).length+" خبر"}catch(s){a("lvSDone").textContent="تعذّر البناء: "+S(s)}finally{e.disabled=!1}});async function zt(t){if(confirm("حذف هذا الخبر السريع نهائياً من التغطية؟"+(t.linkedPostId?`
المقالة المرتبطة به تعود للظهور في التغطية.`:""))&&V("الحذف"))try{const e=_(w);e.delete(A(w,"live_coverage",t.id)),j(e,t.groupId||h,t.id,null),await e.commit(),m=m.filter(n=>n.id!==t.id),At(t.id).catch(n=>f("تعذّر حذفه من شريط العاجل: "+S(n),!0));const s=t.linkedPostId&&m.find(n=>n.id===t.linkedPostId);if(s&&s.hidden===!0)try{const n=_(w);n.update(A(w,"live_coverage",s.id),{hidden:!1}),j(n,s.groupId||h,s.id,s),await n.commit(),s.hidden=!1}catch(n){f("حُذف الخبر، وتعذّر إظهار المقالة: "+S(n),!0)}X(),f("حُذف الخبر السريع"),W()}catch(e){f("تعذّر الحذف: "+S(e),!0)}}async function $t(t){const e=t.hidden!==!0;try{const s=_(w);s.update(A(w,"live_coverage",t.id),{hidden:e}),j(s,t.groupId||h,t.id,e?null:t);const n=st(s.commit());t.hidden=e,X();const l=await n;if(f(l.queued?"حُفظ على الجهاز — يُرسل عند عودة الاتصال":e?"أُخفي الخبر من صفحة التغطية":"أُعيد إظهار الخبر"),l.queued||W(),t.isUrgent&&F()){const d=t.quick===!0?e?Zt(t.id):null:te(t.id,e);d&&d.catch(c=>f("تعذّر تحديث شريط العاجل: "+S(c),!0))}}catch(s){t.hidden=!e,X(),f("تعذّر الحفظ: "+S(s),!0)}}a("lvNewsReload").addEventListener("click",()=>{V("التحديث من الخادم")&&h&&G(h,!0)}),p.querySelectorAll("[data-close]").forEach(t=>t.addEventListener("click",()=>t.closest("dialog").close())),Pt=()=>{Q(),B()},Q(),B()}};
