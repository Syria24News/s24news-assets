if(location.hostname!=="syria24news.github.io")throw new Error("S24: this panel only runs on syria24news.github.io");
import{db as Q,$ as i,esc as b,clean as F,fmtDate as w,fmtAgo as yt,toast as K,errText as Y,smartLoad as Et,commit as Mt,requireOnline as Z,collection as kt,doc as Ct,setDoc as Tt,serverTimestamp as Nt}from"./core.js";import{deleteField as tt}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";const B="https://www.syria24.news",Dt=/^https?:\/\/(www\.)?syria24\.news(\/[^\s]*)?$/i,P=300,et=60,Lt=10080*60*1e3,A=10080*60*1e3,$=1440,O=5,Pt="*I",it=10,St=20,nt=[[180,"3 س"],[360,"6 س"],[720,"12 س"],[1440,"يوم"],[2880,"يومان"],[4320,"3 أيام"],[10080,"أسبوع"],[0,"مخصّص"]];function R(u){const o=Number(u)||0;if(o<60)return o+" دقيقة";if(o%1440===0){const m=o/1440;return m===1?"يوم":m===2?"يومان":m===7?"أسبوع":m+" أيام"}return o%60===0?o/60===1?"ساعة":o/60+" ساعات":Math.floor(o/60)+" س "+o%60+" د"}export const importantRef=()=>Ct(Q,"important_news","current");function st(u){const o=String(u||"").trim();return o?Dt.test(o)?o.replace(/^https?:\/\/(www\.)?syria24\.news/i,B).split("#")[0].replace(/\?m=1$/,""):null:""}function V(u){return String(u||"").trim().toLowerCase().replace(/^https?:\/\//,"").replace(/^www\./,"").split("#")[0].split("?")[0].replace(/\/$/,"")}let Xt=0;function at(u,o){return new Promise((m,g)=>{const C="__s24ImFeed"+ ++Xt,E=document.createElement("script"),y=setTimeout(()=>{x(),g(new Error("انتهت المهلة"))},12e3);function x(){clearTimeout(y),delete window[C],E.remove()}window[C]=v=>{x(),m((v.feed&&v.feed.entry||[]).map(h=>{const M=(h.link||[]).find(S=>S.rel==="alternate"),N=/post-(\d+)/.exec(h.id&&h.id.$t||"");return{id:N?N[1]:"",title:String(h.title&&h.title.$t||"").trim(),url:M?M.href:"",time:Date.parse(h.published.$t)}}))},E.onerror=()=>{x(),g(new Error("تعذّر جلب الخلاصة"))},E.src=B+"/feeds/posts/summary"+(u?"/-/"+encodeURIComponent(u):"")+"?alt=json-in-script&max-results="+o+"&callback="+C+"&cb="+Date.now(),document.head.appendChild(E)})}function lt(u,o){return'<div class="im-durs" role="radiogroup">'+nt.map(([m,g])=>'<label class="im-dur"><input type="radio" name="'+u+'" value="'+m+'"'+(m===o?" checked":"")+"><span>"+g+"</span></label>").join("")+"</div>"}function q(u){return new Date(u-new Date(u).getTimezoneOffset()*6e4).toISOString().slice(0,16)}const It=`
  <section id="imView">
    <style>
      #imView .im-h{font-size:17px;margin:22px 0 4px}
      #imView .im-form{padding:16px;margin-bottom:14px;display:flex;flex-direction:column;gap:12px}
      #imView .im-row{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}
      #imView .im-row .field{flex:1 1 240px;min-width:0}
      .im-durs{display:flex;flex-wrap:wrap;gap:6px}
      .im-dur{position:relative;cursor:pointer}
      .im-dur input{position:absolute;opacity:0;pointer-events:none}
      .im-dur span{display:inline-block;padding:6px 12px;border-radius:999px;border:1px solid var(--border,rgba(127,127,127,.35));
        font-size:13px;min-width:44px;text-align:center;user-select:none}
      .im-dur input:checked + span{background:var(--brand,#77bd1d);border-color:var(--brand,#77bd1d);color:var(--brand-ink,#fff);font-weight:600}
      .im-dur input:focus-visible + span{outline:2px solid var(--brand,#77bd1d);outline-offset:2px}
      #imView .im-title{font-weight:600;line-height:1.7;overflow-wrap:anywhere}
      #imView tr.is-off .im-title{opacity:.55}
      #imView tr.is-over .im-title{opacity:.75}
      #imView .im-sub{font-size:12px;opacity:.75;margin-top:2px}
      #imView .im-act{display:flex;flex-wrap:wrap;gap:6px}
      /* معاينة ترويسة الصندوق كما تظهر في الموقع */
      #imView .im-prev{display:inline-flex;align-items:center;gap:10px;font-weight:700}
      #imView .im-prev b{background:var(--brand,#77bd1d);color:#fff;padding:3px 12px;border-radius:4px}
      #imView .im-prev span{font-weight:500;opacity:.8}
      #imView code{direction:ltr;unicode-bidi:isolate;font-family:ui-monospace,Consolas,monospace;
        background:rgba(119,189,29,.14);padding:1px 6px;border-radius:4px;font-size:.92em}
    </style>

    <div class="kpis" id="imKpis"></div>

    <p class="hint">طريقة العمل كاملة في هذا التبويب: زر «؟» أعلى اللوحة.</p>

    <div class="card im-form">
      <label class="field"><span>نص الخبر الهام</span>
        <textarea class="input" id="imText" maxlength="${P}" rows="2"
          placeholder="مثال: الحكومة تعلن رفع الرواتب 50% اعتباراً من الشهر المقبل"></textarea>
      </label>
      <div class="hint"><span id="imCount">0</span> / ${P}</div>
      <div class="im-row">
        <label class="field"><span>ربط بمقالة من الموقع (اختياري)</span>
          <select class="input" id="imPick"></select>
        </label>
        <label class="field"><span>أو الصق رابطاً من الموقع (اختياري)</span>
          <input class="input" id="imUrl" type="url" dir="ltr" placeholder="https://www.syria24.news/...">
        </label>
      </div>
      <div class="im-row">
        <label class="field"><span>وقت الخبر (اختياري — فارغ = الآن)</span>
          <input class="input" id="imTime" type="datetime-local">
        </label>
        <button class="btn" id="imTimeNow" type="button">الآن</button>
      </div>
      <div class="hint">وقت سابق: يظهر الخبر فوراً بهذا الوقت ومرتَّباً به. وقت لاحق: يُجدوَل ولا يظهر إلا عند حلوله. المدة تُحسب من لحظة ظهوره.</div>
      <div class="field"><span>مدة الظهور</span>${lt("imDur",$)}</div>
      <label class="field" id="imCustomWrap" hidden><span>ينتهي في (بتوقيت جهازك)</span>
        <input class="input" id="imCustom" type="datetime-local">
      </label>
      <div class="im-row" style="align-items:center">
        <button class="btn btn-primary" id="imPublish" type="button">نشر في «هام»</button>
        <span class="hint" id="imMsg"></span>
      </div>
    </div>

    <div class="card toolbar">
      <span class="hint" id="imInfo"></span>
      <span class="spacer"></span>
      <button class="btn" id="imReload" type="button">تحديث</button>
      <a class="btn" href="${B}/" target="_blank" rel="noopener">الموقع</a>
    </div>

    <h3 class="im-h">أخبار اللوحة</h3>
    <div class="card table-wrap">
      <table class="cards-sm">
        <thead><tr><th>الخبر</th><th>الحالة</th><th>المدة</th><th>الرابط</th><th>إجراءات</th></tr></thead>
        <tbody id="imBody"></tbody>
      </table>
      <div class="empty" id="imEmpty" hidden>لا أخبار هامة خلال الأيام السبعة الماضية.</div>
    </div>

    <h3 class="im-h">مقالات <code>*I</code> من بلوغر</h3>
    <div class="card toolbar">
      <label class="field" style="flex-direction:row;align-items:center;gap:8px">
        <span>مدة ظهورها في الصندوق:</span>
        <select class="input" id="imAutoMin"></select>
      </label>
      <span class="spacer"></span>
      <span class="hint">آخر ${it} مقالات بالتصنيف <code>*I</code></span>
    </div>
    <div class="card table-wrap">
      <table class="cards-sm">
        <thead><tr><th>المقالة</th><th>نُشرت</th><th>في الصندوق</th><th>إجراءات</th></tr></thead>
        <tbody id="imFeedBody"></tbody>
      </table>
      <div class="empty" id="imFeedEmpty" hidden>لا مقالات بالتصنيف *I.</div>
    </div>

    <h3 class="im-h">ترويسة الصندوق</h3>
    <div class="card im-form">
      <div class="im-prev" id="imPrev"></div>
      <div class="im-row">
        <label class="field"><span>عبارة بجانب «هام» (اختيارية — اتركها فارغة لتظهر «هام» وحدها)</span>
          <input class="input" id="imSub" maxlength="${et}" placeholder="مثال: لا يفوتك">
        </label>
        <button class="btn" id="imSubSave" type="button">حفظ العبارة</button>
      </div>
    </div>
  </section>

  <dialog id="imDlgEdit">
    <form method="dialog" novalidate>
      <div class="dlg-head">
        <h2>تعديل / ربط</h2>
        <button class="btn btn-sm" value="cancel" type="submit" formnovalidate>إغلاق</button>
      </div>
      <div class="dlg-body">
        <div style="display:flex;flex-direction:column;gap:14px">
          <label class="field"><span>نص الخبر</span>
            <textarea class="input" id="imEText" maxlength="${P}" rows="3"></textarea>
          </label>
          <div class="hint"><span id="imECount">0</span> / ${P}</div>
          <label class="field"><span>ربط بمقالة من الموقع</span>
            <select class="input" id="imEPick"></select>
          </label>
          <label class="field"><span>أو الصق رابطاً من الموقع</span>
            <input class="input" id="imEUrl" type="url" dir="ltr" placeholder="https://www.syria24.news/...">
          </label>
          <div class="hint">امسح الحقلين لفك الربط. المدة لا تتغير هنا: استخدم «تمديد» أو «إنهاء».</div>
          <label class="field"><span>وقت الخبر (بتوقيت جهازك)</span>
            <input class="input" id="imETime" type="datetime-local">
          </label>
          <div class="hint" id="imETimeHint"></div>
        </div>
      </div>
      <div class="dlg-foot">
        <button class="btn btn-primary" id="imESave" type="button">حفظ</button>
        <button class="btn" value="cancel" type="submit" formnovalidate>إلغاء</button>
        <span class="msg" id="imEMsg"></span>
      </div>
    </form>
  </dialog>

  <dialog id="imDlgExt">
    <form method="dialog" novalidate>
      <div class="dlg-head">
        <h2>تمديد الظهور</h2>
        <button class="btn btn-sm" value="cancel" type="submit" formnovalidate>إغلاق</button>
      </div>
      <div class="dlg-body">
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="hint" id="imXNow"></div>
          <div class="field"><span>أضف</span>${lt("imXDur",$)}</div>
          <label class="field" id="imXCustomWrap" hidden><span>ينتهي في (بتوقيت جهازك)</span>
            <input class="input" id="imXCustom" type="datetime-local">
          </label>
        </div>
      </div>
      <div class="dlg-foot">
        <button class="btn btn-primary" id="imXSave" type="button">تمديد</button>
        <button class="btn" value="cancel" type="submit" formnovalidate>إلغاء</button>
        <span class="msg" id="imXMsg"></span>
      </div>
    </form>
  </dialog>`;let ot=!1,rt=()=>{};export default{id:"important",title:"هام",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 7v6"/><path d="M12 17h.01"/></svg>',mount(u){if(ot)return rt();ot=!0,u.innerHTML=It;let o={},m=[],g="",C=[],E=0,y=null,x=null;const v=()=>o.items||{},h=t=>Number(t.time)||Number(t.start)||0,M=()=>Number(o.autoMinutes)||$,N=()=>o.hiddenPosts||[];async function S(t){try{await Et(kt(Q,"important_news"),"important",e=>{const n=e.docs.find(s=>s.id==="current");o=n?n.data():{},E=Date.now(),I(),i("imSub").value=o.subtitle||""},{force:t===!0,maxAge:60*1e3})}catch(e){K("تعذّر تحميل الأخبار الهامة: "+Y(e),!0)}}async function j(){const[t,e]=await Promise.allSettled([at(Pt,it),at("",St)]);t.status==="fulfilled"?(m=t.value,g=""):g=t.reason&&t.reason.message||"تعذّر الجلب",e.status==="fulfilled"&&(C=e.value),I()}function X(t,e){return t.hidden===!0?{on:!1,label:"مخفي",cls:"b-draft"}:e>=Number(t.end)?{on:!1,label:"منتهٍ",cls:"b-archived"}:e<Number(t.start)?{on:!1,label:"مجدول",cls:"b-scheduled"}:{on:!0,label:"في الصندوق",cls:"b-open"}}function dt(){const t={};return Object.values(v()).forEach(e=>{const n=V(e.url);n&&(t[n]=!0)}),t}function H(t,e){if(N().includes(t.id))return{on:!1,label:"مخفية",cls:"b-draft"};if(dt()[V(t.url)])return{on:!1,label:"عبر خبر اللوحة",cls:"b-scheduled"};const n=t.time+M()*6e4;return e>=n?{on:!1,label:"انتهت",cls:"b-archived"}:{on:!0,label:"حتى "+w(n),cls:"b-open",end:n}}function ct(t){const e=[];return Object.entries(v()).forEach(([s,a])=>{X(a,t).on&&e.push({k:"i:"+s,t:h(a)})}),m.forEach(s=>{H(s,t).on&&e.push({k:"p:"+s.id,t:s.time})}),e.sort((s,a)=>a.t-s.t),{shown:new Set(e.slice(0,O).map(s=>s.k)),total:e.length}}function ut(t){const e=Math.max(0,Math.round(t/6e4));if(e<60)return e+" د";const n=Math.floor(e/60);return n<48?n+" س"+(e%60?" "+e%60+" د":""):Math.floor(n/24)+" يوم "+(n%24?n%24+" س":"")}function I(){const t=Date.now(),e=Object.entries(v()).map(([l,d])=>({id:l,...d})).sort((l,d)=>h(d)-h(l)),n=e.filter(l=>X(l,t).on).length,s=m.filter(l=>H(l,t).on).length,a=ct(t);i("imKpis").innerHTML=_("في الصندوق الآن",Math.min(a.total,O)+(a.total>O?" من "+a.total:""))+_("من اللوحة",n)+_("مقالات *I",s)+_("مدة *I",R(M())),i("imInfo").textContent=E?"آخر تحديث: "+yt(E):"",i("imPrev").innerHTML="<b>هام</b>"+(o.subtitle?"<span>"+b(o.subtitle)+"</span>":"");const r=i("imBody");r.innerHTML="",i("imEmpty").hidden=e.length>0,e.forEach(l=>{const d=X(l,t),T=d.on&&!a.shown.has("i:"+l.id),f=document.createElement("tr");d.on?T&&(f.className="is-over"):f.className="is-off";const L=!d.on&&l.hidden!==!0&&t<Number(l.start),xt=L?"يبدأ "+b(w(Number(l.start)))+'<div class="im-sub">إلى '+b(w(Number(l.end)))+"</div>":d.on?"متبقٍ "+ut(Number(l.end)-t)+'<div class="im-sub">حتى '+b(w(Number(l.end)))+"</div>":b(w(Number(l.start)))+'<div class="im-sub">إلى '+b(w(Number(l.end)))+"</div>";f.innerHTML='<td data-label="الخبر"><div class="im-title">'+b(l.title)+'</div><div class="im-sub">وقت الخبر: '+b(w(h(l)))+"</div>"+(l.src==="breaking"?'<div class="im-sub">منقول من العاجل</div>':"")+(T?'<div class="im-sub">لا يظهر الآن: الصندوق يعرض أحدث '+O+" فقط</div>":"")+'</td><td data-label="الحالة"><span class="badge '+d.cls+'">'+d.label+'</span></td><td data-label="المدة">'+xt+'</td><td data-label="الرابط">'+(l.url?'<a href="'+b(l.url)+'" target="_blank" rel="noopener">مربوط</a>':'<span class="hint">بلا رابط</span>')+'</td><td data-label="إجراءات"><div class="im-act"><button class="btn btn-sm" data-act="edit" type="button">تعديل / ربط</button><button class="btn btn-sm" data-act="ext" type="button">'+(d.on||L?"تمديد":"إعادة نشر")+"</button>"+(d.on||L?'<button class="btn btn-sm btn-danger" data-act="end" type="button">إنهاء</button>':"")+'<button class="btn btn-sm btn-danger" data-act="del" type="button">حذف</button></div></td>',f.addEventListener("click",J=>{const U=J.target&&J.target.getAttribute("data-act");U==="edit"?ft(l.id):U==="ext"?vt(l.id):U==="end"?ht(l.id):U==="del"&&wt(l.id)}),r.appendChild(f)});const c=i("imAutoMin"),p=nt.filter(([l])=>l>0).map(([l])=>l);p.includes(M())||p.push(M()),c.innerHTML=p.sort((l,d)=>l-d).map(l=>'<option value="'+l+'"'+(l===M()?" selected":"")+">"+R(l)+"</option>").join("");const D=i("imFeedBody");D.innerHTML="",i("imFeedEmpty").hidden=m.length>0&&!g,i("imFeedEmpty").textContent=g?"تعذّر جلب المقالات: "+g:"لا مقالات بالتصنيف *I.",m.forEach(l=>{const d=H(l,t),T=N().includes(l.id),f=document.createElement("tr");d.on||(f.className="is-off"),f.innerHTML='<td data-label="المقالة"><a class="im-title" href="'+b(l.url)+'" target="_blank" rel="noopener">'+b(l.title)+'</a></td><td data-label="نُشرت">'+b(w(l.time))+'</td><td data-label="في الصندوق"><span class="badge '+d.cls+'">'+b(d.label)+'</span></td><td data-label="إجراءات"><div class="im-act">'+(l.id?'<button class="btn btn-sm'+(T?"":" btn-danger")+'" data-act="hide" type="button">'+(T?"إظهار في الصندوق":"إخفاء من الصندوق")+"</button>":"")+"</div></td>";const L=f.querySelector('[data-act="hide"]');L&&L.addEventListener("click",()=>gt(l.id)),D.appendChild(f)}),z(i("imPick"),"")}function _(t,e){return'<div class="card kpi"><div class="label">'+t+'</div><div class="value">'+b(String(e))+"</div></div>"}function z(t,e){const n=t.value;t.innerHTML='<option value="">— بلا ربط —</option>'+(C.length?C:m).map(r=>'<option value="'+b(r.url)+'">'+b(w(r.time)+" — "+(r.title.length>70?r.title.slice(0,70)+"…":r.title))+"</option>").join("");const s=e!==void 0&&e!==""?e:n,a=[...t.options].find(r=>r.value&&V(r.value)===V(s));return t.value=a?a.value:"",!!a}function W(t,e,n){const s=Number((u.querySelector('input[name="'+t+'"]:checked')||{}).value);if(s>0)return n+s*6e4;const a=Date.parse(i(e).value);return isNaN(a)?null:a}function G(t,e,n){u.querySelectorAll('input[name="'+t+'"]').forEach(s=>s.addEventListener("change",()=>{const a=s.value==="0"&&s.checked;i(e).hidden=!a,a&&!i(n).value&&(i(n).value=q(Date.now()+24*36e5))}))}G("imDur","imCustomWrap","imCustom"),G("imXDur","imXCustomWrap","imXCustom");function mt(t){const e={};return Object.entries(v()).forEach(([n,s])=>{Number(s.end)<t-Lt&&(e["items."+n]=tt())}),e}function pt(t){Object.keys(t).forEach(e=>{o.items&&delete o.items[e.slice(6)]})}async function k(t,e,n){const s=Date.now(),a=mt(s);try{const r=Tt(importantRef(),{...bt({...t,...a}),updatedAt:Nt()},{merge:!0});pt(a),I();const c=await Mt(r);return K(c.queued?"حُفظ على الجهاز — يُنشر عند عودة الاتصال":e),!0}catch(r){return n&&n(),I(),K("تعذّر الحفظ: "+Y(r),!0),!1}}function bt(t){const e={};return Object.entries(t).forEach(([n,s])=>{const a=n.split(".");let r=e;a.forEach((c,p)=>{p===a.length-1?r[c]=s:r=r[c]=r[c]||{}})}),e}i("imText").addEventListener("input",()=>{i("imCount").textContent=i("imText").value.length}),i("imPick").addEventListener("change",()=>{i("imPick").value&&(i("imUrl").value="")}),i("imUrl").addEventListener("input",()=>{i("imUrl").value.trim()&&(i("imPick").value="")}),i("imPublish").addEventListener("click",async()=>{const t=i("imMsg");t.textContent="";const e=F(i("imText").value,P);if(!e){t.textContent="اكتب نص الخبر";return}const n=st(i("imPick").value||i("imUrl").value);if(n===null){t.textContent="الرابط يجب أن يكون من موقع syria24.news";return}const s=Date.now(),a=i("imTime").value?Date.parse(i("imTime").value):s;if(isNaN(a)){t.textContent="وقت الخبر غير صحيح";return}const r=a>s+6e4;if(r&&a>s+A){t.textContent="أقصى جدولة 7 أيام من الآن";return}const c=r?a:s,p=W("imDur","imCustom",c);if(!p||p<=c+6e4){t.textContent="اختر وقت انتهاء بعد بداية الظهور بدقيقة على الأقل";return}if(p-c>A){t.textContent="أقصى مدة ظهور 7 أيام";return}const D="i_"+s,l={title:e,url:n||"",time:a,start:c,end:p,hidden:!1,src:"panel"},d=Object.values(v()).some(f=>f&&!f.hidden&&f.title&&Number(f.start)<=s&&Number(f.end)>s);o.items={...v(),[D]:l},i("imPublish").disabled=!0;const T=await k({["items."+D]:l},r?"جُدول — يظهر "+w(c):d?"نُشر في «هام» — يظهر للقراء خلال دقيقتين إلى 5 دقائق":"نُشر في «هام» — يظهر فوراً لمن يفتح الرئيسية الآن، وخلال 5 إلى 10 دقائق لمن يتصفح",()=>{delete o.items[D]});i("imPublish").disabled=!1,T&&(i("imText").value="",i("imUrl").value="",i("imPick").value="",i("imTime").value="",i("imCount").textContent="0")}),i("imTimeNow").addEventListener("click",()=>{i("imTime").value=q(Date.now())}),i("imEText").addEventListener("input",()=>{i("imECount").textContent=i("imEText").value.length}),i("imEPick").addEventListener("change",()=>{i("imEPick").value&&(i("imEUrl").value="")}),i("imEUrl").addEventListener("input",()=>{i("imEUrl").value.trim()&&(i("imEPick").value="")});function ft(t){const e=v()[t];if(!e)return;y=t,i("imEText").value=e.title||"",i("imECount").textContent=i("imEText").value.length;const n=z(i("imEPick"),e.url||"");i("imEUrl").value=e.url&&!n?e.url:"",i("imETime").value=q(h(e)),i("imETimeHint").textContent=Date.now()<Number(e.start)?"هذا الخبر مجدول: تغيير وقته إلى وقت لاحق ينقل موعد ظهوره معه (بنفس المدة).":"يغيّر الوقت الظاهر وترتيب الخبر فقط، لا مدة ظهوره.",i("imEMsg").textContent="",i("imDlgEdit").showModal()}i("imESave").addEventListener("click",async()=>{const t=v()[y];if(!t)return i("imDlgEdit").close();const e=F(i("imEText").value,P);if(!e){i("imEMsg").textContent="اكتب نص الخبر";return}const n=st(i("imEPick").value||i("imEUrl").value);if(n===null){i("imEMsg").textContent="الرابط يجب أن يكون من موقع syria24.news";return}const s=Date.now(),a=Date.parse(i("imETime").value);if(isNaN(a)){i("imEMsg").textContent="وقت الخبر غير صحيح";return}const r={title:t.title,url:t.url,time:t.time,start:t.start,end:t.end},c={["items."+y+".title"]:e,["items."+y+".url"]:n||"",["items."+y+".time"]:a};if(s>=Number(t.start)&&a>s+6e4){i("imEMsg").textContent="هذا الخبر ظهر فعلاً، فوقته لا يكون لاحقاً. لجدولته: «إنهاء» ثم انشره من جديد بوقت لاحق.";return}if(s<Number(t.start)&&a>s+6e4){if(a>s+A){i("imEMsg").textContent="أقصى جدولة 7 أيام من الآن";return}const p=Number(t.end)-Number(t.start);c["items."+y+".start"]=a,c["items."+y+".end"]=a+p,t.start=a,t.end=a+p}t.title=e,t.url=n||"",t.time=a,i("imDlgEdit").close(),await k(c,n?"حُفظ الخبر (مرتبط بمقالة)":"حُفظ الخبر",()=>Object.assign(t,r))});function vt(t){const e=v()[t];if(!e)return;x=t;const n=Date.now(),s=X(e,n).on,a=!s&&e.hidden!==!0&&n<Number(e.start);i("imXNow").textContent=s||a?"ينتهي حالياً "+w(Number(e.end))+" — المدة المختارة تُضاف إلى ذلك.":"منتهٍ — سيعود إلى الصندوق من الآن للمدة المختارة، بوقت الآن.",i("imXMsg").textContent="",i("imDlgExt").showModal()}i("imXSave").addEventListener("click",async()=>{const t=v()[x];if(!t)return i("imDlgExt").close();const e=Date.now(),n=X(t,e).on,s=!n&&t.hidden!==!0&&e<Number(t.start),a=n||s?Number(t.end):e,r=W("imXDur","imXCustom",a);if(!r||r<=e+6e4){i("imXMsg").textContent="اختر وقت انتهاء بعد دقيقة على الأقل من الآن";return}if(r-Math.max(e,Number(t.start))>A&&!(!n&&!s)){i("imXMsg").textContent="أقصى مدة ظهور 7 أيام";return}if(!n&&!s&&r>e+A){i("imXMsg").textContent="أقصى مدة 7 أيام من الآن";return}const c={start:t.start,end:t.end,hidden:t.hidden,time:t.time},p={["items."+x+".end"]:r,["items."+x+".hidden"]:!1};t.end=r,t.hidden=!1,!n&&!s&&(t.start=e,t.time=e,p["items."+x+".start"]=e,p["items."+x+".time"]=e),i("imDlgExt").close(),await k(p,"يظهر حتى "+w(r),()=>Object.assign(t,c))});async function ht(t){const e=v()[t];if(!e)return;const n=e.end,s=Date.now();e.end=s,await k({["items."+t+".end"]:s},"أُزيل من الصندوق (يختفي عند القراء خلال دقيقتين إلى 5 دقائق)",()=>{e.end=n})}async function wt(t){const e=v()[t];if(!e||!confirm("حذف هذا الخبر نهائياً من القائمة؟")||!Z("الحذف"))return;const n={...e};delete o.items[t],await k({["items."+t]:tt()},"حُذف الخبر",()=>{o.items[t]=n})}i("imAutoMin").addEventListener("change",async()=>{const t=o.autoMinutes,e=Number(i("imAutoMin").value)||$;o.autoMinutes=e,await k({autoMinutes:e},"مدة مقالات *I: "+R(e),()=>{o.autoMinutes=t})});async function gt(t){const e=N().slice(),n=!e.includes(t),s=new Set(m.map(r=>r.id));let a=e.filter(r=>r!==t&&s.has(r));n&&a.push(t),o.hiddenPosts=a,await k({hiddenPosts:a},n?"أُخفيت المقالة من الصندوق":"أُعيد إظهار المقالة في الصندوق",()=>{o.hiddenPosts=e})}i("imSub").addEventListener("input",()=>{const t=i("imSub").value.trim();i("imPrev").innerHTML="<b>هام</b>"+(t?"<span>"+b(t)+"</span>":"")}),i("imSubSave").addEventListener("click",async()=>{const t=o.subtitle,e=F(i("imSub").value,et);o.subtitle=e,await k({subtitle:e},e?"العبارة: "+e:"الترويسة: «هام» وحدها",()=>{o.subtitle=t})}),i("imReload").addEventListener("click",()=>{Z("التحديث من الخادم")&&(S(!0),j())}),setInterval(()=>{!document.hidden&&u.isConnected&&I()},60*1e3),rt=()=>{S(),j()},S(),j()}};
