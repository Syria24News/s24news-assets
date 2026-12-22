if(location.hostname!=="syria24news.github.io")throw new Error("S24: this panel only runs on syria24news.github.io");
import{db as y,$ as s,esc as E,clean as V,fmtDate as I,fmtAgo as Y,toast as p,errText as k,smartLoad as bt,commit as st,callDeferred as Mt,requireOnline as $,isOnline as B,collection as it,doc as q,updateDoc as G,deleteDoc as Pt,writeBatch as ht,query as mt,where as J,orderBy as gt,limit as Bt,serverTimestamp as lt,getDocsFromServer as Ot}from"./core.js";import{deleteField as Ht,getDocFromServer as jt}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";import{addBreakingToBatch as Rt,quickBreakingId as Vt,syncQuickToBreaking as zt,removeQuickFromBreaking as wt,endQuickInBreaking as Ft,setPostHiddenInBreaking as Kt}from"./breaking.js";const T="https://script.google.com/macros/s/AKfycbzzQPbraQZh-gIaPYgKKYTOFJ7xHyzut1nP-U9W8jJ2tsc4S7Hah-nIh4lNT8Rf7V3UTA/exec",yt="https://www.syria24.news",Wt=1440*60*1e3,kt=50,ot=300,Yt=/^https?:\/\/(www\.)?syria24\.news(\/[^\s]*)?$/i,ct={active:"نشطة",pinned:"مثبّتة",inactive:"مخفية",closed:"منتهية"},xt={active:"تظهر في الرئيسية إذا وصلها خبر خلال 24 ساعة",pinned:"تظهر في الرئيسية دائماً",inactive:"لا تظهر في الرئيسية (الصفحة تبقى تعمل)",closed:"منتهية: لا تظهر في الرئيسية، والصفحة تعرض عبارة انتهاء التغطية"},$t=`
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
      <p class="hint">آخر ${kt} خبراً. «إخفاء» يزيل الخبر من صفحة التغطية فوراً ولا يمسّ المقالة في بلوغر.</p>
      <div id="lvNewsBody"></div>
    </div>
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
            <textarea class="input" id="lvQText" maxlength="${ot}" rows="3"
              placeholder="مثال: انفجار في حي الميدان بدمشق، والتفاصيل تتبع"></textarea>
          </label>
          <div class="hint"><span id="lvQCount">0</span> / ${ot} — يظهر النص كما هو في الخط الزمني.</div>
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
  </dialog>`,X=()=>q(y,"coverage_groups","current"),u=b=>Number(b)||0,Qt=b=>"<!-- COVERAGE: "+b+" -->",Gt=60*1e3;function Z(b){return new Date(b-new Date(b).getTimezoneOffset()*6e4).toISOString().slice(0,16)}function Jt(b){return b.sort((d,f)=>(parseInt(d.replace(/\D/g,""),10)||0)-(parseInt(f.replace(/\D/g,""),10)||0))}function tt(b,d,f){const g=(d.statuses||{})[b]||"active";if(g==="pinned")return{show:!0};if(g==="closed")return{show:!1,why:"منتهية"};if(g==="inactive")return{show:!1,why:"مخفية يدوياً"};const h=u((d.lastAt||{})[b]),Q=u((d.since||{})[b]);return!h||h<Q?{show:!1,why:"لا أخبار في التغطية الحالية"}:h<f-Wt?{show:!1,why:"لا أخبار خلال 24 ساعة"}:{show:!0}}function Xt(b,d){const f=b.groups||{},g=String(b.side||"auto");if(g==="off")return null;if(g!=="auto"&&f[g]&&tt(g,b,d).show)return g;let h=null,Q=!1,_=-1;return Object.keys(f).forEach(M=>{if(!tt(M,b,d).show)return;const C=(b.statuses||{})[M]==="pinned",O=u((b.lastAt||{})[M]);(h===null||C&&!Q||C===Q&&O>_)&&(h=M,Q=C,_=O)}),h}async function Zt(b){try{await navigator.clipboard.writeText(b),p("نُسخ: "+b)}catch{prompt("انسخ النص:",b)}}let St=!1,Tt=()=>{};export default{id:"live",title:"تغطية مباشرة",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="2"/><path d="M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>',mount(b){if(St)return Tt();St=!0,b.innerHTML=$t;let d={},f=null,g=null,h=[];async function Q(t){try{await bt(it(y,"coverage_groups"),"live_groups",e=>{const a=e.docs.find(n=>n.id==="current");d=a?a.data():{},z()},{force:t===!0})}catch(e){p("تعذّر تحميل التغطيات: "+k(e),!0)}}async function _(){if(!T||!B())return C();try{f=await(await fetch(T+"?action=status")).json()}catch{}C()}function M(){return T?!f||!f.at?"—":(f.error?"⚠️ ":"")+Y(f.at):"غير مربوطة"}function C(){const t=s("lvSyncInfo");T?f&&f.error?t.textContent="⚠️ آخر مزامنة فشلت: "+f.error:f&&f.at?t.textContent="آخر مزامنة "+Y(f.at)+" — كُتب "+u(f.processed)+" خبر"+O():t.textContent=O().replace(/^ · /,""):t.textContent="زر المزامنة غير مربوط بعد (SYNC_URL).",rt()}function O(){return!f||f.activeUntil==null?"":f.alwaysOn?" · التلقائية تعمل دائماً (السرعة الكاملة ALWAYS_ON)":f.activeUntil===-1?" · التلقائية تعمل (تغطية مثبّتة)":f.autoSync?" · التلقائية تعمل حتى "+I(f.activeUntil):" · التلقائية متوقفة: لا تغطية نشطة (بعد نشر خبر في تغطية هادئة اضغط «زامن الآن»)"}function Lt(){!T||!B()||fetch(T+"?action=wake").then(t=>t.json()).then(t=>{!t||t.activeUntil==null||(f=Object.assign({},f||{},{autoSync:t.autoSync,activeUntil:t.activeUntil,alwaysOn:t.alwaysOn===!0}),C())}).catch(()=>{})}function rt(){const t=Date.now(),e=Object.keys(d.groups||{}),a=e.filter(i=>tt(i,d,t).show).length,n=Math.max(0,...e.map(i=>u((d.lastAt||{})[i])));s("lvKpis").innerHTML=[["المجموعات",e.length],["ظاهرة في الرئيسية",a],["آخر خبر",n?Y(n):"—"],["آخر مزامنة",M()]].map(([i,v])=>'<div class="card kpi"><div class="label">'+E(i)+'</div><div class="value">'+E(String(v))+"</div></div>").join("")}function z(){rt();const t=Date.now(),e=Jt(Object.keys(d.groups||{})),a=s("lvBody");a.innerHTML="",s("lvEmpty").hidden=e.length>0,e.forEach(n=>a.appendChild(qt(n,t))),Et(e,t),It()}function Et(t,e){const a=s("lvSide"),n=String(d.side||"auto"),i=d.groups||{},v=[["auto","تلقائي (المثبّتة أو الأحدث خبراً)"]].concat(t.map(o=>[o,o+" — "+(i[o]||"")])).concat([["off","إيقاف (لا صندوق)"]]);a.innerHTML=v.map(([o,c])=>'<option value="'+E(o)+'"'+(o===n?" selected":"")+">"+E(c)+"</option>").join("");const r=Xt(d,e);let l;n==="off"?l="الصندوق متوقف.":r?n!=="auto"&&r!==n?l="«"+(i[n]||n)+"» غير ظاهرة الآن، فيُعرض بدلها: «"+(i[r]||r)+"».":l="يظهر الآن: «"+(i[r]||r)+"».":l="لا يظهر الآن: لا توجد تغطية ظاهرة.",s("lvSideInfo").textContent=l}let dt=null;function F(){T&&(clearTimeout(dt),dt=setTimeout(()=>{B()&&fetch(T+"?action=side").then(t=>t.json()).then(t=>{t&&t.error&&p("تعذّر تحديث صندوق العمود الأيسر: "+t.error,!0)}).catch(()=>{})},6e3))}s("lvSide").addEventListener("change",t=>{const e=t.target.value,a=e==="auto"?"تلقائي":e==="off"?"إيقاف":(d.groups||{})[e]||e;A({side:e},"العمود الأيسر: "+a+" — يظهر عند القراء خلال 5 دقائق تقريباً")});function It(){const t=d.archive||{},e=Object.keys(t).filter(n=>t[n]&&t[n].gid).sort((n,i)=>u(t[i].to)-u(t[n].to)),a=s("lvArcBody");a.innerHTML="",s("lvArcEmpty").hidden=e.length>0,e.forEach(n=>{const i=t[n],v=i.hidden===!0,r=document.createElement("tr");r.innerHTML='<td class="q-cell"><div class="lv-id"></div><input class="input lv-name" maxlength="80" aria-label="اسم التغطية السابقة"></td><td data-label="الفترة" style="white-space:nowrap"></td><td data-label="في الصفحة">'+(v?'<span class="badge b-draft">مخفية</span>':'<span class="badge b-open">ظاهرة</span>')+'</td><td><div class="actions"><button class="btn btn-sm" data-act="view" type="button">عرض</button><button class="btn btn-sm'+(v?"":" btn-danger")+'" data-act="hide" type="button">'+(v?"إظهار":"إخفاء")+'</button><button class="btn btn-sm btn-danger" data-act="del" type="button">حذف</button></div></td>',r.querySelector(".lv-id").textContent=i.gid,r.children[1].textContent=(u(i.from)?I(u(i.from))+" ← ":"")+I(u(i.last)||u(i.to));const l=r.querySelector(".lv-name");l.value=i.name||"",l.addEventListener("change",()=>{const o=V(l.value,80);if(!o)return l.value=i.name||"",p("الاسم لا يُترك فارغاً",!0);o!==i.name&&A({["archive."+n+".name"]:o},"حُفظ اسم التغطية السابقة")}),r.querySelector(".actions").addEventListener("click",o=>{const c=o.target&&o.target.getAttribute("data-act");c==="view"&&window.open(yt+"/p/lbs24n.html?arc="+encodeURIComponent(n),"_blank","noopener"),c==="hide"&&A({["archive."+n+".hidden"]:!v},v?"ظهرت في صفحة التغطيات":"أُخفيت من صفحة التغطيات"),c==="del"&&Ct(n,i,o.target)}),a.appendChild(r)})}async function Ct(t,e,a){if(!$("حذف التغطية"))return;const n=u(e.from),i=u(e.to)||Date.now();a.disabled=!0;try{const r=(await Ot(mt(it(y,"live_coverage"),J("groupId","==",e.gid),J("timestamp",">=",n),J("timestamp","<",i),gt("timestamp","desc")))).docs;if(!confirm("حذف التغطية «"+(e.name||e.gid)+`» نهائياً؟

سيُحذف معها `+r.length+` خبر من التغطية، ولا يمكن التراجع.
مقالاتك في بلوغر لا تتأثر، لكن إن عدّلت لاحقاً مقالة منها وفيها رمز التغطية فستُكتب من جديد خبراً لا يظهر في أي مكان.
لذلك احذف مقالات التجربة من بلوغر أيضاً، أو أزل منها رمز التغطية.

للتغطيات الحقيقية استخدم «إخفاء» بدل الحذف.`))return;for(let l=0;l<r.length;l+=450){const o=ht(y);r.slice(l,l+450).forEach(c=>o.delete(c.ref)),await o.commit()}await G(X(),{["archive."+t]:Ht(),updatedAt:lt()}),delete(d.archive||{})[t],z(),p("حُذفت التغطية «"+(e.name||e.gid)+"» و"+r.length+" خبر"),r.filter(l=>l.data().quick===!0&&l.data().isUrgent===!0).forEach(l=>wt(l.id).catch(o=>p("تعذّر حذف خبر من شريط العاجل: "+k(o),!0)))}catch(v){const r=/permission|insufficient/i.test(String(v&&(v.code||v.message)));p(r?"لم يُحذف شيء: قواعد Firestore لا تسمح بعد بحذف أخبار التغطية من اللوحة":"تعذّر الحذف: "+k(v),!0)}finally{a.disabled=!1}}function qt(t,e){const a=(d.groups||{})[t]||"",n=(d.statuses||{})[t]||"active",i=u((d.lastAt||{})[t]),v=u((d.since||{})[t]),r=tt(t,d,e),l=Object.keys(ct).map(w=>'<option value="'+w+'"'+(w===n?" selected":"")+' title="'+E(xt[w])+'">'+ct[w]+"</option>").join(""),o=r.show?'<span class="badge b-open">ظاهرة</span>':'<span class="badge '+(n==="closed"?"b-closed":"b-draft")+'">غير ظاهرة</span><div class="lv-why">'+E(r.why||"")+"</div>",c=document.createElement("tr");c.innerHTML='<td class="q-cell"><div class="lv-id"></div><input class="input lv-name" maxlength="80" aria-label="اسم التغطية"></td><td data-label="الحالة"><select class="input btn-sm lv-st status-sel" aria-label="الحالة" title="'+E(xt[n])+'">'+l+'</select></td><td data-label="في الرئيسية">'+o+'</td><td data-label="آخر خبر" class="lv-date">'+(i?E(Y(i)):"—")+'</td><td data-label="البداية" class="lv-date">'+(v?E(I(v)):"منذ البداية")+'</td><td><div class="actions"><button class="btn btn-sm btn-primary" data-act="quick" type="button">+ خبر سريع</button><button class="btn btn-sm" data-act="tag" type="button">نسخ الوسم</button><button class="btn btn-sm" data-act="news" type="button">الأخبار</button><button class="btn btn-sm" data-act="new" type="button">تغطية جديدة</button><button class="btn btn-sm" data-act="open" type="button">الصفحة</button></div></td>',c.querySelector(".lv-id").textContent=t;const x=c.querySelector(".lv-name");return x.value=a,x.addEventListener("change",()=>{const w=V(x.value,80);if(!w)return x.value=a,p("الاسم لا يُترك فارغاً",!0);w!==a&&A({["groups."+t]:w},"حُفظ الاسم — يظهر على الموقع فوراً")}),c.querySelector(".lv-st").addEventListener("change",w=>A({["statuses."+t]:w.target.value},"الحالة: "+ct[w.target.value])),c.querySelector(".actions").addEventListener("click",w=>{const m=w.target&&w.target.getAttribute("data-act");m==="quick"&&ft(t,null),m==="tag"&&Zt(Qt(t)),m==="news"&&Nt(t),m==="new"&&At(t),m==="open"&&window.open(yt+"/p/lbs24n.html?tab="+encodeURIComponent(t),"_blank","noopener")}),c}function et(t){Object.keys(t).forEach(e=>{const a=e.split(".");let n=d;a.slice(0,-1).forEach(i=>{n[i]=Object.assign({},n[i]||{}),n=n[i]}),n[a[a.length-1]]=t[e]})}async function A(t,e){try{const a=st(G(X(),{...t,updatedAt:lt()}));et(t),z();const n=await a;p(n.queued?"حُفظ على الجهاز — يُرسل تلقائياً عند عودة الاتصال":e||"حُفظ"),!n.queued&&Object.keys(t).some(i=>/^(statuses|since)\./.test(i))&&Lt(),!n.queued&&Object.keys(t).some(i=>i==="side"||/^(statuses|since|groups)\./.test(i))&&F()}catch(a){p("تعذّر الحفظ: "+k(a),!0),Q(!0)}}function At(t){const e=(d.groups||{})[t]||"",a=prompt("تغطية جديدة في الخانة "+t+`
التغطية الحالية تنتقل إلى الأرشيف (صفحة التغطيات) وتبقى أخبارها محفوظة.

عنوان التغطية الجديدة:`,e);if(a==null)return;const n=V(a,80);if(!n)return p("العنوان مطلوب",!0);const i=Date.now(),v={["groups."+t]:n,["statuses."+t]:"active",["since."+t]:i},r=u((d.since||{})[t]),l=u((d.lastAt||{})[t]);l&&l>=r&&(v["archive."+t+"_"+i]={gid:t,name:e,from:r,to:i,last:l,hidden:!1}),A(v,"بدأت تغطية جديدة: "+n+(v["archive."+t+"_"+i]?"، وأُرشفت السابقة":""))}s("lvAdd").addEventListener("click",()=>{const t=Object.keys(d.groups||{});let e=1;for(;t.includes("gr"+e);)e++;const a="gr"+e,n=prompt("مجموعة جديدة: "+a+`
اسم التغطية:`);if(n==null)return;const i=V(n,80);if(!i)return p("الاسم مطلوب",!0);A({["groups."+a]:i,["statuses."+a]:"active",["since."+a]:Date.now()},"أُضيفت "+a+" — وسمها: "+Qt(a))}),s("lvReload").addEventListener("click",async()=>{if(!$("التحديث من الخادم"))return;const t=s("lvReload");t.disabled=!0,await Promise.all([Q(!0),_()]),t.disabled=!1,p("حُدّثت البيانات من الخادم")}),s("lvSync").addEventListener("click",async()=>{if(!T)return p("ألصق رابط تطبيق الويب في SYNC_URL داخل live.js أولاً",!0);const t=s("lvSync");t.disabled=!0,t.textContent="جارٍ المزامنة…";try{const e=await Mt(T+"?action=sync");if(e.deferred)p("لا اتصال — تُرسل المزامنة تلقائياً عند عودة الشبكة");else{const a=e.data||{};f=a.last||a,a.throttled?p("زُومنت قبل لحظات — انتظر نصف دقيقة"):a.busy?p("مزامنة أخرى تعمل الآن — حاول بعد قليل"):p("تمت المزامنة: كُتب "+u(a.processed)+" خبر"+(a.removed?"، وحُذف "+a.removed:"")),C(),await Q(!0),g&&s("lvDlgNews").open&&H(g,!0)}}catch(e){p("تعذّرت المزامنة: "+k(e),!0)}finally{t.disabled=!1,t.textContent="زامن الآن"}});function Nt(t){g=t,h=[],s("lvNewsTitle").textContent="أخبار: "+((d.groups||{})[t]||t),s("lvNewsBody").innerHTML='<p class="hint">جارٍ التحميل…</p>',s("lvDlgNews").showModal(),H(t,!1)}async function H(t,e){const a=mt(it(y,"live_coverage"),J("groupId","==",t),gt("timestamp","desc"),Bt(kt));try{await bt(a,"live_news_"+t,n=>{g===t&&(h=n.docs.map(i=>({id:i.id,...i.data()})),j())},{force:e===!0})}catch(n){s("lvNewsBody").innerHTML="";const i=document.createElement("p");i.className="hint warn",i.textContent="تعذّر التحميل: "+k(n),s("lvNewsBody").appendChild(i)}}function j(){const t=s("lvNewsBody");if(t.innerHTML="",!h.length){t.innerHTML='<p class="hint">لا توجد أخبار في هذه المجموعة.</p>';return}const e=u((d.since||{})[g]),a=ut();h.forEach(n=>{const i=n.hidden===!0,v=e&&u(n.timestamp)<e,r=n.quick===!0,l=document.createElement("div");l.className="lv-item"+(i?" is-hidden":"")+(v?" is-old":""),l.innerHTML='<div class="lv-meta"><span class="lv-time"></span>'+(r?'<span class="badge b-open">خبر سريع'+(n.url?" · مرتبط":"")+"</span>":"")+(n.isUrgent?'<span class="badge b-closed">عاجل</span>':"")+(i?'<span class="badge b-draft">مخفي</span>':"")+(a[n.id]?'<span class="badge b-archived">مدمجة في خبر سريع</span>':"")+(v?'<span class="badge b-archived">تغطية سابقة</span>':"")+'</div><div class="lv-title"></div><div class="actions">'+(r?'<button class="btn btn-sm" type="button" data-act="edit">تعديل / ربط</button>':"")+'<button class="btn btn-sm'+(i?"":" btn-danger")+'" type="button" data-act="hide">'+(i?"إظهار":"إخفاء")+"</button>"+(r?'<button class="btn btn-sm btn-danger" type="button" data-act="del">حذف</button>':"")+(n.url?'<a class="btn btn-sm" target="_blank" rel="noopener">المقالة</a>':"")+"</div>",l.querySelector(".lv-time").textContent=I(u(n.timestamp)),l.querySelector(".lv-title").textContent=n.title||n.content||"";const o=l.querySelector("a");o&&(o.href=n.url),l.querySelector('[data-act="hide"]').addEventListener("click",()=>Dt(n)),r&&(l.querySelector('[data-act="edit"]').addEventListener("click",()=>ft(n.groupId||g,n)),l.querySelector('[data-act="del"]').addEventListener("click",()=>Ut(n))),t.appendChild(l)})}function ut(){const t={};return h.forEach(e=>{e.quick===!0&&e.linkedPostId&&(t[e.linkedPostId]=!0)}),t}function vt(t){const e=String(t||"").trim();return e?Yt.test(e)?e.replace(/^https?:\/\/(www\.)?syria24\.news/i,"https://www.syria24.news"):null:""}let pt=null,nt=null;async function ft(t,e){if(pt=t,nt=e,g!==t||!h.length){g=t;try{await H(t,!1)}catch{}}s("lvQTitle").textContent=e?"تعديل خبر سريع":"خبر سريع جديد",s("lvQGroup").textContent="نص الخبر في: "+((d.groups||{})[t]||t),s("lvQText").value=e&&e.title||"",s("lvQCount").textContent=s("lvQText").value.length,s("lvQUrgent").checked=!!(e&&e.isUrgent),s("lvQBar").checked=!0,s("lvQBarWrap").hidden=!!e||!s("lvQUrgent").checked,s("lvQSave").textContent=e?"حفظ":"نشر",s("lvQMsg").textContent="";const a=u((d.since||{})[t]),n=!!(e&&a&&u(e.timestamp)<a);s("lvQTime").value=e?Z(u(e.timestamp)):"",s("lvQTime").disabled=n,s("lvQTimeNow").disabled=n,s("lvQTime").max=Z(Date.now()+300*1e3),s("lvQTime").min=a?Z(a):"",s("lvQTimeHint").textContent=n?"هذا الخبر من تغطية سابقة، ووقته ثابت حتى لا يخرج من فترتها في الأرشيف.":"يُرتَّب الخبر في الخط الزمني بهذا الوقت ويظهر به. يُقبل وقت سابق حتى بداية التغطية الحالية"+(a?" ("+I(a)+")":"")+"، ولا يُقبل وقت لاحق.";const i=u((d.since||{})[t]),v=ut(),r=s("lvQPick");r.innerHTML='<option value="">— بلا ربط —</option>',h.filter(o=>o.quick!==!0&&o.url&&(u(o.timestamp)>=i||e&&e.linkedPostId===o.id)&&(!v[o.id]||e&&e.linkedPostId===o.id)).forEach(o=>{const c=document.createElement("option");c.value=o.id;const x=String(o.title||o.content||"");c.textContent=I(u(o.timestamp))+" — "+(x.length>70?x.slice(0,70)+"…":x),r.appendChild(c)});const l=e&&e.linkedPostId&&[...r.options].some(o=>o.value===e.linkedPostId);r.value=l?e.linkedPostId:"",s("lvQUrl").value=e&&e.url&&!l?e.url:"",s("lvDlgQuick").showModal(),setTimeout(()=>s("lvQText").focus(),50)}s("lvQText").addEventListener("input",()=>{s("lvQCount").textContent=s("lvQText").value.length}),s("lvQTimeNow").addEventListener("click",()=>{s("lvQTime").value=Z(Date.now())}),s("lvQUrgent").addEventListener("change",()=>{s("lvQBarWrap").hidden=!!nt||!s("lvQUrgent").checked}),s("lvQPick").addEventListener("change",()=>{s("lvQPick").value&&(s("lvQUrl").value="")}),s("lvQUrl").addEventListener("input",()=>{s("lvQUrl").value.trim()&&(s("lvQPick").value="")}),s("lvQSave").addEventListener("click",async()=>{const t=s("lvQMsg"),e=V(s("lvQText").value,ot);if(!e){t.textContent="اكتب نص الخبر";return}const a=s("lvQPick").value,n=a?h.find(S=>S.id===a):null;let i=vt(n?n.url:s("lvQUrl").value);if(i===null){t.textContent="الرابط يجب أن يكون من موقع syria24.news";return}const v=n?n.id:"",r=s("lvQUrgent").checked,l=pt,o=Date.now(),c=nt,x=u((d.since||{})[l]),w=s("lvQTime").value;let m;if(s("lvQTime").disabled)m=u(c&&c.timestamp);else if(!w)m=c?u(c.timestamp):o;else{if(m=Date.parse(w),isNaN(m)){t.textContent="وقت الخبر غير صالح";return}c&&Math.floor(u(c.timestamp)/6e4)===Math.floor(m/6e4)&&(m=u(c.timestamp))}if(m>o+Gt){t.textContent="لا يُقبل وقت لاحق — التغطية لا تدعم النشر المجدول";return}if(x&&m<x&&!(c&&m===u(c.timestamp))){t.textContent="الوقت قبل بداية التغطية الحالية ("+I(x)+")، فلن يظهر الخبر";return}const K=!!c&&m!==u(c.timestamp);let R=null;if((!c||K)&&m>u((d.lastAt||{})[l])){let S=u((d.lastAt||{})[l]);if(B()){s("lvQSave").disabled=!0;try{const P=await jt(X());S=u(((P.exists()?P.data():{}).lastAt||{})[l]),et({["lastAt."+l]:S})}catch{}s("lvQSave").disabled=!1}m>S&&(R=m)}const N=ht(y);let L,U;c?(L=c.id,U={title:e,isUrgent:r,url:i||"",linkedPostId:v,updatedAt:o},K&&(U.timestamp=m),N.update(q(y,"live_coverage",L),U),c.linkedPostId&&c.linkedPostId!==v&&h.some(S=>S.id===c.linkedPostId)&&N.update(q(y,"live_coverage",c.linkedPostId),{hidden:!1})):(L="q_"+o,U={postId:L,title:e,content:"",timestamp:m,url:i||"",groupId:l,groupName:(d.groups||{})[l]||l,isUrgent:r,hidden:!1,quick:!0,linkedPostId:v,createdAt:o},N.set(q(y,"live_coverage",L),U),r&&s("lvQBar").checked&&Rt(N,{id:Vt(L),title:e,url:i||"",minutes:60,src:"live",ref:L})),n&&n.hidden!==!0&&N.update(q(y,"live_coverage",n.id),{hidden:!0}),R!==null&&N.update(X(),{["lastAt."+l]:R,updatedAt:lt()}),s("lvQSave").disabled=!0;try{const S=st(N.commit());if(c||h.unshift({id:L,...U}),R!==null&&(et({["lastAt."+l]:R}),z()),!c)h.sort((D,W)=>u(W.timestamp)-u(D.timestamp));else{const D=c.linkedPostId;Object.assign(c,U);const W=D&&D!==v&&h.find(at=>at.id===D);W&&(W.hidden=!1),K&&h.sort((at,_t)=>u(_t.timestamp)-u(at.timestamp))}n&&(n.hidden=!0),s("lvDlgQuick").close(),s("lvDlgNews").open&&j();const P=await S;p(P.queued?"حُفظ على الجهاز — يُنشر عند عودة الاتصال":(c?"حُفظ الخبر السريع":"نُشر الخبر السريع")+(i?" (مرتبط بمقالة)":"")+(K||!c&&w?" — بوقت "+I(m):"")),P.queued||F(),c&&B()&&zt(L,{title:e,url:i||"",isUrgent:r}).catch(D=>p("حُفظ الخبر، وتعذّر تحديثه في شريط العاجل: "+k(D),!0))}catch(S){p("تعذّر الحفظ: "+k(S),!0),H(l,!0)}finally{s("lvQSave").disabled=!1}});async function Ut(t){if(confirm("حذف هذا الخبر السريع نهائياً من التغطية؟"+(t.linkedPostId?`
المقالة المرتبطة به تعود للظهور في التغطية.`:""))&&$("الحذف"))try{await Pt(q(y,"live_coverage",t.id)),h=h.filter(a=>a.id!==t.id),wt(t.id).catch(a=>p("تعذّر حذفه من شريط العاجل: "+k(a),!0));const e=t.linkedPostId&&h.find(a=>a.id===t.linkedPostId);if(e&&e.hidden===!0)try{await G(q(y,"live_coverage",e.id),{hidden:!1}),e.hidden=!1}catch(a){p("حُذف الخبر، وتعذّر إظهار المقالة: "+k(a),!0)}j(),p("حُذف الخبر السريع"),F()}catch(e){p("تعذّر الحذف: "+k(e),!0)}}async function Dt(t){const e=t.hidden!==!0;try{const a=st(G(q(y,"live_coverage",t.id),{hidden:e}));t.hidden=e,j();const n=await a;if(p(n.queued?"حُفظ على الجهاز — يُرسل عند عودة الاتصال":e?"أُخفي الخبر من صفحة التغطية":"أُعيد إظهار الخبر"),n.queued||F(),t.isUrgent&&B()){const i=t.quick===!0?e?Ft(t.id):null:Kt(t.id,e);i&&i.catch(v=>p("تعذّر تحديث شريط العاجل: "+k(v),!0))}}catch(a){t.hidden=!e,j(),p("تعذّر الحفظ: "+k(a),!0)}}s("lvNewsReload").addEventListener("click",()=>{$("التحديث من الخادم")&&g&&H(g,!0)}),b.querySelectorAll("[data-close]").forEach(t=>t.addEventListener("click",()=>t.closest("dialog").close())),Tt=()=>{Q(),_()},Q(),_()}};
