if(location.hostname!=="syria24news.github.io")throw new Error("S24: this panel only runs on syria24news.github.io");
import{auth as P,db as C,$ as o,esc as St,clean as ot,toDate as S,fmtDate as M,fmtDay as lt,dayKey as K,partsTZ as it,toast as w,errText as T,smartLoad as Mt,commit as B,callDeferred as Tt,requireOnline as $,isOnline as rt,collection as W,getDocs as ct,getDocsFromCache as qt,getDoc as Dt,doc as U,setDoc as dt,updateDoc as Z,deleteDoc as Ot,writeBatch as Ht,query as kt,orderBy as Ut,limit as Nt,serverTimestamp as q,Timestamp as J}from"./core.js";const _t="https://script.google.com/macros/s/AKfycbx6S27AM5zuftOmha8Zf-QixGfCiUGUbaapLY7qklwXcxDXLInbXDTn4UqdzYs5tT4/exec",O=6,F=30;function N(l){return l&&l.mode==="special"?F:O}function Vt(l){if(!l)return"";try{const c=new URL(l);return/^(www\.)?syria24\.news$/i.test(c.hostname)?"https://www.syria24.news"+c.pathname:l}catch{return l}}function tt(l){const c={};for(let n=1;n<=l;n++)c["o"+n]=0;return c}const It=`
  <section id="pollsView">
    <div class="kpis" id="kpis"></div>

    <div class="card toolbar">
      <input class="input search" id="fSearch" type="search" placeholder="بحث في الأسئلة والخيارات والمعرّف…">
      <select class="input" id="fStatus" aria-label="تصفية بالحالة">
        <option value="all">كل الحالات</option>
        <option value="live">يظهر الآن على الموقع</option>
        <option value="open">منشور</option>
        <option value="scheduled">مجدول</option>
        <option value="ended">منتهي المدة</option>
        <option value="draft">مسودة</option>
        <option value="closed">مغلق</option>
        <option value="archived">مخفي</option>
      </select>
      <select class="input" id="fSort" aria-label="الترتيب">
        <option value="new">الأحدث أولاً</option>
        <option value="old">الأقدم أولاً</option>
        <option value="votes">الأكثر أصواتاً</option>
        <option value="site">ترتيب الموقع</option>
      </select>
      <span class="spacer"></span>
      <button class="btn" id="btnReload" type="button">تحديث</button>
      <button class="btn" id="btnLog" type="button">المرفوضات</button>
      <button class="btn" id="btnCsv" type="button">تصدير CSV</button>
      <button class="btn btn-primary" id="btnNew" type="button">+ استطلاع جديد</button>
    </div>

    <div class="card table-wrap">
      <table class="cards-sm">
        <thead>
          <tr>
            <th>السؤال</th>
            <th>الحالة</th>
            <th>الأصوات</th>
            <th title="رقم أعلى = يظهر أولاً">التثبيت</th>
            <th>تاريخ الإنشاء</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody id="tbody"></tbody>
      </table>
      <div class="empty" id="emptyMsg" hidden>لا توجد استطلاعات مطابقة.</div>
    </div>
  </section>

<dialog id="pDlgEdit">
  <form method="dialog" id="formEdit" novalidate>
    <div class="dlg-head">
      <h2 id="editTitle">استطلاع جديد</h2>
      <button class="btn btn-sm" value="cancel" type="submit" formnovalidate>إغلاق</button>
    </div>
    <div class="dlg-body">
      <div class="edit-grid">
        <div class="stack">
          <label class="field"><span>السؤال</span>
            <textarea class="input" id="eQ" maxlength="500" required></textarea>
          </label>
          <label class="field" style="flex-direction:row;align-items:center;gap:8px">
            <input type="checkbox" id="eSpecial">
            <span>استطلاع خاص: حتى 30 خياراً، للحالات الخاصة مثل «شخصية العام»</span>
          </label>
          <label class="field" style="flex-direction:row;align-items:center;gap:8px">
            <input type="checkbox" id="eHideRes">
            <span>إخفاء النتائج حتى انتهاء التصويت (لا يرى أحد الأعداد قبل الإغلاق)</span>
          </label>
          <div class="hint" id="specialHint"></div>
          <div class="field">
            <span id="optLabel">الخيارات (من 2 إلى 6)</span>
            <div id="eOpts" class="stack" style="gap:6px"></div>
            <div><button class="btn btn-sm" id="btnAddOpt" type="button">+ خيار</button></div>
            <div class="hint" id="optHint"></div>
          </div>
          <div class="row2">
            <label class="field"><span>الحالة</span>
              <select class="input" id="eStatus">
                <option value="draft">مسودة (لا يظهر)</option>
                <option value="open">منشور</option>
                <option value="closed">مغلق (يظهر بنتائجه في صفحة الاستطلاعات)</option>
                <option value="archived">مخفي (لا يظهر في أي مكان)</option>
              </select>
            </label>
            <label class="field"><span>التثبيت (رقم أعلى يظهر أولاً)</span>
              <input class="input" id="eOrder" type="number" lang="en" step="1" value="0">
            </label>
          </div>
          <div class="row2">
            <label class="field"><span>يبدأ الظهور (اختياري)</span>
              <input class="input" id="eStart" type="datetime-local">
            </label>
            <label class="field"><span>ينتهي (اختياري)</span>
              <input class="input" id="eEnd" type="datetime-local">
            </label>
          </div>
          <label class="field"><span>رابط المقالة المرتبطة (اختياري)</span>
            <input class="input" id="eUrl" type="url" dir="ltr" placeholder="https://www.syria24.news/...">
          </label>
          <div class="hint">التوقيت حسب ساعة جهازك. "منشور" مع تاريخ بدء لاحق = مجدول، ويظهر تلقائياً خلال ساعة من موعده (وحتى نصف ساعة إضافية لمن كان يتصفح الموقع وقتها). وكذلك الإغلاق عند تاريخ الانتهاء.<br>
            «مغلق» و«منتهي المدة» ينتقلان إلى «استطلاعات سابقة» في صفحة الاستطلاعات (/p/polls.html) بنتائجهما النهائية ظاهرة للجميع، ومعهما رابط المقالة إن وُجد — بشرط صوت واحد على الأقل. «مخفي» و«مسودة» لا يظهران في أي مكان.</div>
        </div>
        <div>
          <div class="hint" style="margin-bottom:6px">معاينة</div>
          <div class="preview" id="preview"></div>
        </div>
      </div>
    </div>
    <div class="dlg-foot">
      <button class="btn btn-primary" id="btnSave" type="button">حفظ</button>
      <button class="btn" value="cancel" type="submit" formnovalidate>إلغاء</button>
      <span class="msg" id="editMsg"></span>
    </div>
  </form>
</dialog>

<!-- نافذة النتائج -->
<dialog id="pDlgResults">
  <div class="dlg-head">
    <h2>النتائج والإحصاء</h2>
    <button class="btn btn-sm" type="button" data-close>إغلاق</button>
  </div>
  <div class="dlg-body" id="resBody"></div>
</dialog>

<!-- نافذة المرفوضات -->
<dialog id="pDlgLog">
  <div class="dlg-head">
    <h2>محاولات التصويت المرفوضة (آخر 100)</h2>
    <button class="btn btn-sm" type="button" data-close>إغلاق</button>
  </div>
  <div class="dlg-body" id="logBody"></div>
</dialog>`;function ut(){const l=it(new Date);return l.year+l.month+l.day+l.hour+l.minute+l.second+String(Math.floor(Math.random()*9e4)+1e4)}function pt(l){const c=S(l);if(!c)return"";const n=h=>String(h).padStart(2,"0");return c.getFullYear()+"-"+n(c.getMonth()+1)+"-"+n(c.getDate())+"T"+n(c.getHours())+":"+n(c.getMinutes())}function bt(l){if(!l)return null;const c=new Date(l);return isNaN(c)?null:c}function Q(l){const c=l.counts||{},n=[],h=N(l);for(let g=1;g<=h;g++)n.push(Math.max(0,Number(c["o"+g])||0));return n}function L(l){return Q(l).reduce((c,n)=>c+n,0)}function z(l){const c=[],n=N(l);for(let h=1;h<=n;h++)l["opt"+h]&&c.push({slot:h,text:l["opt"+h]});return c}function V(l,c=new Date){if(l.status==="open"){const n=S(l.startAt),h=S(l.endAt);return n&&n>c?"scheduled":h&&h<=c?"ended":"open"}return l.status||"draft"}const X={open:"منشور",scheduled:"مجدول",ended:"منتهي المدة",draft:"مسودة",closed:"مغلق",archived:"مخفي"};function Rt(l,c=new Date){let n=null;if(l.status==="closed")n=S(l.closedAt)||S(l.updatedAt)||S(l.createdAt);else if(l.status==="open"){const g=S(l.endAt);g&&g<=c&&(n=g)}if(!n)return"";const h=it(n);return h.year+"_"+h.month}function G(...l){return[...new Set(l.map(c=>c?Rt(c):"").filter(Boolean))]}function et(l,c){const n=l&&l.status||"";if(c==="closed"&&n!=="closed"){const h=l&&S(l.endAt);return n==="open"&&h&&h<=new Date?{closedAt:J.fromDate(h)}:{closedAt:q()}}return n==="closed"&&c!=="closed"?{closedAt:null}:{}}function ft(l,c){if(!("closedAt"in l))return c;const n=l.closedAt;return n?typeof n.toDate=="function"?n.toDate():new Date:null}const jt={duplicate:"تصويت مكرر",closed:"استطلاع مغلق",not_found:"استطلاع غير موجود",invalid_option:"خيار غير صالح",recaptcha_missing:"بلا رمز reCAPTCHA",recaptcha_fail:"فشل reCAPTCHA",recaptcha_low:"درجة reCAPTCHA منخفضة",recaptcha_action:"إجراء reCAPTCHA خاطئ",recaptcha_host:"نطاق غير مطابق"};let ht=!1,vt=()=>{};function mt(l,c){if(c!==null){if(c==="later")return w(l+" على الجهاز — يُحدَّث الموقع تلقائياً عند عودة الاتصال");w(l+(typeof c=="number"?" — يظهر الآن على الموقع: "+c+". الزائر الجديد يراه فوراً، ومن يتصفح الآن خلال دقيقتين إلى 30 دقيقة":""))}}export default{id:"polls",title:"الاستطلاعات",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>',mount(l){if(ht)return vt();ht=!0,l.innerHTML=It;let c=[],n=null;async function h(t){try{const e=(t||[]).filter(s=>/^\d{4}_\d{2}$/.test(s)),a=await Tt(_t+"?action=rebuild"+(e.length?"&months="+e.join(","):""));return a.deferred?"later":a.data.count}catch(e){return w("حُفظ التغيير، لكن تعذّر تحديث الموقع الآن (يتحدّث تلقائياً خلال 24 ساعة، أو أعد الحفظ لتحديثه فوراً): "+T(e),!0),null}}async function g(t){try{await Mt(W(C,"polls"),"polls",e=>{c=e.docs.map(a=>({id:a.id,...a.data()})),Y()},{force:t===!0})}catch(e){w("تعذّر تحميل الاستطلاعات: "+T(e),!0)}}function Y(){const t=new Date,e=K(t),a=c.filter(f=>V(f,t)==="open").length,s=c.reduce((f,m)=>f+L(m),0),i=c.reduce((f,m)=>f+(Number((m.daily||{})[e])||0),0);o("kpis").innerHTML=[["عدد الاستطلاعات",c.length],["تظهر الآن على الموقع",a],["إجمالي الأصوات",s],["أصوات اليوم",i]].map(([f,m])=>'<div class="card kpi"><div class="label">'+f+'</div><div class="value">'+m.toLocaleString("en-US")+"</div></div>").join("");const r=o("fSearch").value.trim().toLowerCase(),p=o("fStatus").value;let b=c.filter(f=>{const m=V(f,t);return p==="live"&&m!=="open"||p!=="all"&&p!=="live"&&m!==p?!1:r?[f.q,f.id].concat(z(f).map(R=>R.text)).join(" ").toLowerCase().includes(r):!0});const u=f=>(S(f.createdAt)||new Date(0)).getTime(),d=o("fSort").value;b.sort((f,m)=>d==="old"?u(f)-u(m):d==="votes"?L(m)-L(f):d==="site"&&(Number(m.order)||0)-(Number(f.order)||0)||u(m)-u(f));const v=o("tbody");v.innerHTML="",o("emptyMsg").hidden=b.length>0,b.forEach(f=>v.appendChild(yt(f,t)))}function yt(t,e){const a=V(t,e),s=document.createElement("tr"),i=["draft","open","closed","archived"].map(r=>'<option value="'+r+'"'+(t.status===r?" selected":"")+">"+X[r]+"</option>").join("");return s.innerHTML='<td class="q-cell"><div class="q-text"></div><div class="q-id"></div></td><td data-label="الحالة"><div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start"><span class="badge b-'+a+'">'+X[a]+'</span><select class="input status-sel btn-sm" aria-label="تغيير الحالة">'+i+'</select></div></td><td class="num" data-label="الأصوات">'+L(t).toLocaleString("en-US")+'</td><td class="num" data-label="التثبيت"><input class="input order-in" type="number" lang="en" step="1" aria-label="التثبيت" value="'+(Number(t.order)||0)+'"></td><td style="white-space:nowrap" data-label="الإنشاء">'+St(M(t.createdAt))+'</td><td><div class="actions"><button class="btn btn-sm" data-act="results" type="button">النتائج</button><button class="btn btn-sm" data-act="edit" type="button">تعديل</button><button class="btn btn-sm" data-act="dup" type="button">نسخ</button><button class="btn btn-sm btn-danger" data-act="reset" type="button">تصفير</button><button class="btn btn-sm btn-danger" data-act="del" type="button">حذف</button></div></td>',s.querySelector(".q-text").textContent=t.q||"",s.querySelector(".q-id").textContent=t.id+(t.mode==="special"?" · استطلاع خاص":"")+(t.resultsVisibility==="after_close"?" · النتائج مخفية حتى الإغلاق":""),s.querySelector(".status-sel").addEventListener("change",r=>nt(t,{status:r.target.value})),s.querySelector(".order-in").addEventListener("change",r=>{const p=parseInt(r.target.value,10);nt(t,{order:isNaN(p)?0:p})}),s.querySelector(".actions").addEventListener("click",r=>{const p=r.target&&r.target.getAttribute("data-act");p==="results"&&Ct(t),p==="edit"&&st(t),p==="dup"&&xt(t),p==="reset"&&wt(t),p==="del"&&At(t)}),s}["fSearch","fStatus","fSort"].forEach(t=>o(t).addEventListener("input",Y)),o("btnReload").addEventListener("click",async()=>{if(!$("التحديث من الخادم"))return;const t=o("btnReload");t.disabled=!0,await g(!0),t.disabled=!1,w("حُدّثت البيانات من الخادم")});async function nt(t,e){try{const a={...t};"status"in e&&Object.assign(e,et(t,e.status));const s=B(Z(U(C,"polls",t.id),{...e,updatedAt:q()}));Object.assign(t,e),t.closedAt=ft(e,a.closedAt),Y(),await s,mt("حُفظ",await h(G(a,t)))}catch(a){w("تعذّر الحفظ: "+T(a),!0),g()}}function st(t){const e=!t,a=e?0:L(t),s=e?[0,0,0,0,0,0]:Q(t);n={id:e?null:t.id,orig:t||null,hasVotes:a>0,special:!e&&t.mode==="special",opts:e?[{text:"",slot:1},{text:"",slot:2}]:z(t).map(i=>({text:i.text,slot:i.slot,votes:s[i.slot-1]}))},o("editTitle").textContent=e?"استطلاع جديد":"تعديل الاستطلاع",o("eQ").value=e?"":t.q||"",o("eStatus").value=e?"draft":t.status||"draft",o("eOrder").value=e?0:Number(t.order)||0,o("eStart").value=e?"":pt(t.startAt),o("eEnd").value=e?"":pt(t.endAt),o("eUrl").value=e?"":t.postUrl||"",o("eSpecial").checked=n.special,o("eSpecial").disabled=n.hasVotes,o("eHideRes").checked=!e&&t.resultsVisibility==="after_close",o("editMsg").textContent="",I(),_(),o("pDlgEdit").showModal(),o("eQ").focus()}function I(){const t=o("eOpts");t.innerHTML="";const e=n.hasVotes;n.opts.forEach((s,i)=>{const r=document.createElement("div");r.className="opt-row";const p=i===n.opts.length-1,b=n.opts.length>2&&(!e||p&&!s.votes);r.innerHTML='<span class="n">'+(i+1)+'</span><input class="input" maxlength="100" placeholder="نص الخيار">'+(e?'<span class="votes">'+(s.votes||0)+" صوت</span>":"")+(e?"":'<button class="btn btn-sm" type="button" data-m="up" title="أعلى"'+(i===0?" disabled":"")+'>▲</button><button class="btn btn-sm" type="button" data-m="down" title="أسفل"'+(p?" disabled":"")+">▼</button>")+'<button class="btn btn-sm btn-danger" type="button" data-m="del" title="حذف"'+(b?"":" disabled")+">✕</button>";const u=r.querySelector("input");u.value=s.text,u.addEventListener("input",()=>{s.text=u.value,_()}),r.addEventListener("click",d=>{const v=d.target.getAttribute&&d.target.getAttribute("data-m");if(!(!v||d.target.disabled)){if(v==="up"&&i>0&&([n.opts[i-1],n.opts[i]]=[n.opts[i],n.opts[i-1]]),v==="down"&&!p&&([n.opts[i+1],n.opts[i]]=[n.opts[i],n.opts[i+1]]),v==="del"){if(!confirm("حذف الخيار "+(i+1)+(s.text?" «"+s.text+"»":"")+"؟"))return;n.opts.splice(i,1)}I(),_()}}),t.appendChild(r)});const a=n.special?F:O;o("btnAddOpt").disabled=n.opts.length>=a,o("optLabel").textContent="الخيارات (من 2 إلى "+a+")",o("specialHint").textContent=n.special?"اكتب له مقالة فيها سطر «منطقة الاستطلاع» (زر في مُجهّز المقالات)، ثم ضع رابط المقالة في «رابط المقالة المرتبطة» أدناه، فيظهر الاستطلاع داخل المقالة مكان السطر."+(n.hasVotes?" عليه أصوات، فلا يتغيّر نوعه.":""):"",o("optHint").className="hint"+(e?" warn":""),o("optHint").textContent=e?"على هذا الاستطلاع أصوات: يمكن تعديل نصوص الخيارات وإضافة خيارات جديدة، ولا يمكن حذف خيار عليه أصوات أو تغيير الترتيب.":"يمكن الترتيب والحذف بحرية ما دام الاستطلاع بلا أصوات."}o("eSpecial").addEventListener("change",()=>{const t=o("eSpecial").checked;if(!t&&n.opts.length>O){o("eSpecial").checked=!0,w("احذف الخيارات الزائدة أولاً: الاستطلاع العادي يقبل 6 خيارات على الأكثر",!0);return}n.special=t,I()}),o("btnAddOpt").addEventListener("click",()=>{if(n.opts.length>=(n.special?F:O))return;n.opts.push({text:"",slot:null,votes:0}),I(),_();const t=o("eOpts").querySelectorAll("input");t[t.length-1].focus()});function _(){const t=o("preview");t.innerHTML="<h3></h3>",t.querySelector("h3").textContent=o("eQ").value.trim()||"نص السؤال",n.opts.forEach((e,a)=>{const s=document.createElement("div");s.className="pv-opt",s.innerHTML='<span class="pv-dot"></span><span></span>',s.lastChild.textContent=e.text.trim()||"الخيار "+(a+1),t.appendChild(s)})}o("eQ").addEventListener("input",_),o("btnSave").addEventListener("click",gt);async function gt(){const t=o("editMsg");t.textContent="";const e=ot(o("eQ").value,500),a=n.opts.map(A=>({...A,text:ot(A.text,100)})),s=bt(o("eStart").value),i=bt(o("eEnd").value),r=o("eStatus").value,p=parseInt(o("eOrder").value,10)||0,b=Vt(o("eUrl").value.trim()),u=n.special,d=u?F:O,v=o("eHideRes").checked?"after_close":"after_vote";if(!e)return t.textContent="اكتب السؤال";if(a.length<2)return t.textContent="خياران على الأقل";if(a.length>d)return t.textContent="الحد "+d+" خيارات";if(a.some(A=>!A.text))return t.textContent="لا يُترك خيار فارغاً — احذفه أو اكتب نصه";if(s&&i&&i<=s)return t.textContent="تاريخ الانتهاء يجب أن يكون بعد البدء";if(b&&!/^https?:\/\//i.test(b))return t.textContent="رابط المقالة يجب أن يبدأ بـ https://";if(u&&r==="open"&&!b&&!confirm("الاستطلاع الخاص بلا رابط مقالة: سيظهر في صفحة الاستطلاعات وحدها، لا داخل مقالة. أتابع الحفظ؟"))return;const f=o("btnSave");f.disabled=!0;let m=[];try{const A={};if(n.hasVotes){let x=Math.max(0,...a.filter(y=>y.slot).map(y=>y.slot))+1;a.forEach(y=>{A[y.slot||x++]=y.text})}else a.forEach((x,y)=>{A[y+1]=x.text});if(Object.keys(A).some(x=>Number(x)>d)){t.textContent="الحد "+d+" خيارات";return}const R={},Et=Math.max(d,N(n.orig));for(let x=1;x<=Et;x++)R["opt"+x]=A[x]||"";const j={q:e,...R,status:r,order:p,postUrl:b,resultsVisibility:v,mode:u?"special":null,startAt:s?J.fromDate(s):null,endAt:i?J.fromDate(i):null,updatedAt:q()};if(n.id){const x=U(C,"polls",n.id);if(!n.hasVotes&&rt()){const D=await Dt(x);if(D.exists()&&L(D.data())>0){t.textContent="وصلت أصوات لهذا الاستطلاع أثناء التعديل — أغلق النافذة وأعد فتحها";return}}const y=n.orig,E={};if(Object.keys(j).forEach(D=>{if(D==="updatedAt")return;const H=j[D],k=y[D];(H&&H.toMillis&&k&&k.toMillis?H.toMillis()===k.toMillis():H==null&&(k==null||k==="")||H===k)||(E[D]=H)}),!Object.keys(E).length){o("pDlgEdit").close(),w("لا تغييرات"),f.disabled=!1;return}"status"in E&&Object.assign(E,et({status:y.status,endAt:j.endAt},E.status)),E.updatedAt=q(),await B(Z(x,E)),m=G(y,{...y,...E,closedAt:ft(E,y.closedAt)})}else{const x=ut(),y={...j};u||delete y.mode,await B(dt(U(C,"polls",x),{...y,pollId:x,counts:tt(O),total:0,daily:{},createdAt:q(),createdBy:P.currentUser&&P.currentUser.email||"",source:"dashboard",...et(null,r)}))}o("pDlgEdit").close(),await g(),mt("حُفظ الاستطلاع",await h(m))}catch(A){t.textContent="تعذّر الحفظ: "+T(A)}finally{f.disabled=!1}}o("btnNew").addEventListener("click",()=>st(null));async function xt(t){if(confirm('إنشاء نسخة "مسودة" من هذا الاستطلاع بلا أصوات؟'))try{const e=ut(),a={};z(t).forEach((s,i)=>{a["opt"+(i+1)]=s.text});for(let s=1;s<=N(t);s++)a["opt"+s]||(a["opt"+s]="");await B(dt(U(C,"polls",e),{pollId:e,q:t.q||"",...a,...t.mode==="special"?{mode:"special"}:{},counts:tt(O),total:0,daily:{},status:"draft",order:0,startAt:null,endAt:null,postUrl:t.postUrl||"",resultsVisibility:t.resultsVisibility==="after_close"?"after_close":"after_vote",createdAt:q(),updatedAt:q(),createdBy:P.currentUser&&P.currentUser.email||"",source:"dashboard_copy"})),await g(),w("أُنشئت نسخة مسودة")}catch(e){w("تعذّر النسخ: "+T(e),!0)}}async function at(t){const a=(await ct(W(C,"polls",t,"votes"))).docs.map(s=>s.ref);for(let s=0;s<a.length;s+=450){const i=Ht(C);a.slice(s,s+450).forEach(r=>i.delete(r)),await i.commit()}return a.length}async function wt(t){if(!$("تصفير الأصوات"))return;const e=L(t),a=prompt("تصفير "+e+` صوتاً من:
«`+(t.q||"")+`»

لا يمكن التراجع. للتأكيد اكتب: تصفير`);if(!(a==null||a.trim()!=="تصفير"))try{const s=await at(t.id);await Z(U(C,"polls",t.id),{counts:tt(N(t)),total:0,daily:{},updatedAt:q()}),await g(),await h(G(t)),w("صُفّرت الأصوات ("+s+" سجل)")}catch(s){w("تعذّر التصفير: "+T(s),!0)}}async function At(t){if(!$("حذف الاستطلاع"))return;const e=prompt("حذف الاستطلاع نهائياً مع "+L(t)+` صوتاً:
«`+(t.q||"")+`»

لا يمكن التراجع. للتأكيد اكتب: حذف`);if(!(e==null||e.trim()!=="حذف"))try{await at(t.id),await Ot(U(C,"polls",t.id)),await g(),await h(G(t)),w("حُذف الاستطلاع")}catch(a){w("تعذّر الحذف: "+T(a),!0)}}function Ct(t){const e=Q(t),a=L(t),s=o("resBody");s.innerHTML='<h3 id="rQ" style="font-size:17px;margin-bottom:14px"></h3><div id="rItems"></div><div class="hint" id="rTotal"></div><dl class="meta" id="rMeta"></dl><div class="chart-wrap"><h3>الأصوات اليومية (آخر 30 يوماً)</h3><div id="rChart"></div></div>',o("rQ").textContent=t.q||"";const i=o("rItems");z(t).forEach(b=>{const u=e[b.slot-1],d=a?u/a*100:0,v=document.createElement("div");v.className="res-item",v.innerHTML='<div class="res-label"><span></span><b>'+u.toLocaleString("en-US")+" · "+d.toFixed(1)+'%</b></div><div class="bar"><i style="width:'+d.toFixed(2)+'%"></i></div>',v.querySelector("span").textContent=b.text,i.appendChild(v)}),o("rTotal").textContent="المجموع: "+a.toLocaleString("en-US")+" صوت";const r=[["المعرّف",t.id],["النوع",t.mode==="special"?"استطلاع خاص (حتى 30 خياراً)":"عادي"],["النتائج للزوار",t.resultsVisibility==="after_close"?"مخفية حتى انتهاء التصويت":"لمن صوّت"],["الحالة",X[V(t)]],["أُنشئ",M(t.createdAt)],["آخر تعديل",M(t.updatedAt)],["يبدأ",M(t.startAt)],["ينتهي",M(t.endAt)],["أُغلق",t.status==="closed"?M(t.closedAt):"—"],["المقالة",t.postUrl||"—"]],p=o("rMeta");r.forEach(([b,u])=>{const d=document.createElement("dt");d.textContent=b;const v=document.createElement("dd");v.textContent=u,p.appendChild(d),p.appendChild(v)}),o("rChart").innerHTML=Lt(t.daily||{}),o("pDlgResults").showModal()}function Lt(t){const e=[];for(let d=29;d>=0;d--){const v=new Date(Date.now()-d*864e5);e.push({d:v,v:Number(t[K(v)])||0})}const a=Math.max(1,...e.map(d=>d.v)),s=600,i=160,r=22,p=(s-r)/e.length;let b="",u="";return e.forEach((d,v)=>{const f=d.v/a*(i-r-14),m=s-(v+1)*p;b+='<rect class="bar-r" x="'+(m+2).toFixed(1)+'" y="'+(i-r-f).toFixed(1)+'" width="'+Math.max(1,p-4).toFixed(1)+'" height="'+f.toFixed(1)+'" rx="2"><title>'+lt.format(d.d)+": "+d.v+"</title></rect>",(v%5===0||v===e.length-1)&&(u+='<text x="'+(m+p/2).toFixed(1)+'" y="'+(i-6)+'" text-anchor="middle">'+lt.format(d.d)+"</text>")}),'<svg class="chart" viewBox="0 0 '+s+" "+i+'" preserveAspectRatio="none" role="img" aria-label="الأصوات اليومية"><line class="axis" x1="0" x2="'+s+'" y1="'+(i-r)+'" y2="'+(i-r)+'"/>'+b+u+'<text x="4" y="12">'+a+"</text></svg>"}o("btnLog").addEventListener("click",async()=>{const t=o("logBody");t.innerHTML='<p class="hint">جارٍ التحميل…</p>',o("pDlgLog").showModal();try{const e=kt(W(C,"polls_log"),Ut("createdAt","desc"),Nt(100)),a=await(rt()?ct(e):qt(e));if(a.empty){t.innerHTML='<p class="hint">لا توجد محاولات مرفوضة.</p>';return}const s={};c.forEach(b=>{s[b.id]=b.q,s[b.pollId]=b.q});const i=document.createElement("table");i.className="log-table",i.innerHTML="<thead><tr><th>الوقت</th><th>السبب</th><th>الدرجة</th><th>الاستطلاع</th></tr></thead><tbody></tbody>";const r=i.querySelector("tbody");a.docs.forEach(b=>{const u=b.data(),d=document.createElement("tr");d.innerHTML='<td style="white-space:nowrap"></td><td></td><td class="num"></td><td></td>',d.children[0].textContent=M(u.createdAt),d.children[1].textContent=jt[u.reason]||u.reason||"",d.children[2].textContent=typeof u.score=="number"?u.score.toFixed(1):"—",d.children[3].textContent=s[u.pollId]||u.pollId||"",r.appendChild(d)}),t.innerHTML="";const p=document.createElement("div");p.className="table-wrap",p.appendChild(i),t.appendChild(p)}catch(e){t.innerHTML="";const a=document.createElement("p");a.className="hint warn",a.textContent="تعذّر التحميل: "+T(e),t.appendChild(a)}}),o("btnCsv").addEventListener("click",()=>{const t=["pollId","السؤال","الحالة","الخيار 1","الخيار 2","الخيار 3","الخيار 4","الخيار 5","الخيار 6","عدد 1","عدد 2","عدد 3","عدد 4","عدد 5","عدد 6","المجموع","التثبيت","تاريخ الإنشاء","المقالة","الخيارات 7+ (الاستطلاع الخاص)"],e=r=>'"'+String(r??"").replace(/"/g,'""')+'"',a=[t.map(e).join(",")];c.forEach(r=>{const p=Q(r),b=[r.id,r.q,X[V(r)]];for(let d=1;d<=6;d++)b.push(r["opt"+d]||"");b.push(...p.slice(0,6),L(r),Number(r.order)||0,M(r.createdAt),r.postUrl||"");const u=[];for(let d=7;d<=N(r);d++)r["opt"+d]&&u.push(d+") "+r["opt"+d]+" = "+p[d-1]);b.push(u.join(" | ")),a.push(b.map(e).join(","))});const s=new Blob(["\uFEFF"+a.join(`\r
`)],{type:"text/csv;charset=utf-8"}),i=document.createElement("a");i.href=URL.createObjectURL(s),i.download="s24-polls-"+K(new Date).slice(1)+".csv",document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),2e3)}),l.querySelectorAll("[data-close]").forEach(t=>t.addEventListener("click",()=>t.closest("dialog").close())),vt=g,g()}};
