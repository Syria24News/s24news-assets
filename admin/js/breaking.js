if(location.hostname!=="syria24news.github.io")throw new Error("S24: this panel only runs on syria24news.github.io");
import{db as j,$ as e,esc as E,clean as R,fmtDate as M,fmtAgo as It,toast as B,errText as F,smartLoad as Mt,commit as it,requireOnline as V,collection as Dt,doc as rt,getDoc as O,setDoc as lt,updateDoc as W,writeBatch as Tt,serverTimestamp as S}from"./core.js";import{deleteField as K,arrayUnion as Pt,arrayRemove as St}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";const z="https://www.syria24.news",Lt=/^https?:\/\/(www\.)?syria24\.news(\/[^\s]*)?$/i,D=300,At=10080*60*1e3,U=60,Nt="*A",Xt=new Intl.DateTimeFormat("ar-u-nu-latn",{timeZone:"Asia/Damascus",hour:"numeric",minute:"2-digit"}),dt=10,_t=20,ot=[[5,"5 د"],[10,"10 د"],[15,"15 د"],[30,"30 د"],[60,"ساعة"],[180,"3 س"],[360,"6 س"],[1440,"24 س"],[0,"مخصّص"]],Ut=[[180,"3 س"],[360,"6 س"],[720,"12 س"],[1440,"يوم"],[2880,"يومان"],[4320,"3 أيام"],[10080,"أسبوع"]],ct=1440,ut=()=>rt(j,"important_news","current");function Q(d){const i=Number(d)||0;return i<60?i+" دقيقة":i%60===0?i/60===1?"ساعة":i/60+" ساعات":Math.floor(i/60)+" س "+i%60+" د"}export const breakingRef=()=>rt(j,"breaking_news","current"),quickBreakingId=d=>"b_"+String(d).replace(/^q_/,"");export function addBreakingToBatch(d,{id:i,title:u,url:m,minutes:v,src:w,ref:k}){const h=Date.now();d.set(breakingRef(),{items:{[i]:{title:u,url:m||"",start:h,end:h+(v||U)*6e4,hidden:!1,src:w||"panel",ref:k||""}},updatedAt:S()},{merge:!0})}export async function syncQuickToBreaking(d,{title:i,url:u,isUrgent:m}){const v=quickBreakingId(d),w=await O(breakingRef()),k=w.exists()?(w.data().items||{})[v]:null;if(!k)return!1;const h={["items."+v+".title"]:i,["items."+v+".url"]:u||"",updatedAt:S()},T=Date.now();return m===!1&&Number(k.end)>T&&(h["items."+v+".end"]=T),await W(breakingRef(),h),!0}export async function endQuickInBreaking(d){const i=quickBreakingId(d),u=await O(breakingRef()),m=u.exists()?(u.data().items||{})[i]:null,v=Date.now();return!m||Number(m.end)<=v?!1:(await W(breakingRef(),{["items."+i+".end"]:v,updatedAt:S()}),!0)}export async function setPostHiddenInBreaking(d,i){await lt(breakingRef(),{hiddenPosts:i?Pt(String(d)):St(String(d)),updatedAt:S()},{merge:!0})}export async function removeQuickFromBreaking(d){const i=quickBreakingId(d),u=await O(breakingRef());return!u.exists()||!(u.data().items||{})[i]?!1:(await W(breakingRef(),{["items."+i]:K(),updatedAt:S()}),!0)}function Z(d){const i=String(d||"").trim();return i?Lt.test(i)?i.replace(/^https?:\/\/(www\.)?syria24\.news/i,z).split("#")[0].replace(/\?m=1$/,""):null:""}function X(d){return String(d||"").trim().toLowerCase().replace(/^https?:\/\//,"").replace(/^www\./,"").split("#")[0].split("?")[0].replace(/\/$/,"")}let $t=0;function bt(d,i){return new Promise((u,m)=>{const v="__s24BrFeed"+ ++$t,w=document.createElement("script"),k=setTimeout(()=>{h(),m(new Error("انتهت المهلة"))},12e3);function h(){clearTimeout(k),delete window[v],w.remove()}window[v]=T=>{h(),u((T.feed&&T.feed.entry||[]).map(y=>{const p=(y.link||[]).find(L=>L.rel==="alternate"),P=/post-(\d+)/.exec(y.id&&y.id.$t||"");return{id:P?P[1]:"",title:String(y.title&&y.title.$t||"").replace(/^\s*\*A\s*/i,"").trim(),url:p?p.href:"",time:Date.parse(y.published.$t)}}))},w.onerror=()=>{h(),m(new Error("تعذّر جلب الخلاصة"))},w.src=z+"/feeds/posts/summary"+(d?"/-/"+encodeURIComponent(d):"")+"?alt=json-in-script&max-results="+i+"&callback="+v+"&cb="+Date.now(),document.head.appendChild(w)})}function pt(d,i){return'<div class="br-durs" role="radiogroup">'+ot.map(([u,m])=>'<label class="br-dur"><input type="radio" name="'+d+'" value="'+u+'"'+(u===i?" checked":"")+"><span>"+m+"</span></label>").join("")+"</div>"}function jt(d){return new Date(d-new Date(d).getTimezoneOffset()*6e4).toISOString().slice(0,16)}const Bt=`
  <section id="brView">
    <style>
      #brView .br-h{font-size:17px;margin:22px 0 4px}
      #brView .br-form{padding:16px;margin-bottom:14px;display:flex;flex-direction:column;gap:12px}
      #brView .br-row{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}
      #brView .br-row .field{flex:1 1 240px;min-width:0}
      .br-durs{display:flex;flex-wrap:wrap;gap:6px}
      .br-dur{position:relative;cursor:pointer}
      .br-dur input{position:absolute;opacity:0;pointer-events:none}
      .br-dur span{display:inline-block;padding:6px 12px;border-radius:999px;border:1px solid var(--border,rgba(127,127,127,.35));
        font-size:13px;min-width:44px;text-align:center;user-select:none}
      .br-dur input:checked + span{background:var(--brand,#77bd1d);border-color:var(--brand,#77bd1d);color:var(--brand-ink,#fff);font-weight:600}
      .br-dur input:focus-visible + span{outline:2px solid var(--brand,#77bd1d);outline-offset:2px}
      #brView .br-title{font-weight:600;line-height:1.7;overflow-wrap:anywhere}
      #brView tr.is-off .br-title{opacity:.55}
      #brView .br-sub{font-size:12px;opacity:.75;margin-top:2px}
      #brView .br-act{display:flex;flex-wrap:wrap;gap:6px}
      #brView code{direction:ltr;unicode-bidi:isolate;font-family:ui-monospace,Consolas,monospace;
        background:rgba(119,189,29,.14);padding:1px 6px;border-radius:4px;font-size:.92em}
    </style>

    <div class="kpis" id="brKpis"></div>

    <p class="hint">طريقة العمل كاملة في هذا التبويب: زر «؟» أعلى اللوحة.</p>

    <div class="card br-form">
      <label class="field"><span>نص الخبر العاجل</span>
        <textarea class="input" id="brText" maxlength="${D}" rows="2"
          placeholder="مثال: انفجار في حي الميدان بدمشق، والتفاصيل تتبع"></textarea>
      </label>
      <div class="hint"><span id="brCount">0</span> / ${D}</div>
      <div class="br-row">
        <label class="field"><span>ربط بمقالة من الموقع (اختياري)</span>
          <select class="input" id="brPick"></select>
        </label>
        <label class="field"><span>أو الصق رابطاً من الموقع (اختياري)</span>
          <input class="input" id="brUrl" type="url" dir="ltr" placeholder="https://www.syria24.news/...">
        </label>
      </div>
      <div class="field"><span>مدة الظهور</span>${pt("brDur",U)}</div>
      <label class="field" id="brCustomWrap" hidden><span>ينتهي في (بتوقيت جهازك)</span>
        <input class="input" id="brCustom" type="datetime-local">
      </label>
      <div class="br-row" style="align-items:center">
        <button class="btn btn-primary" id="brPublish" type="button">نشر في الشريط</button>
        <span class="hint" id="brMsg"></span>
      </div>
    </div>

    <div class="card toolbar">
      <span class="hint" id="brInfo"></span>
      <span class="spacer"></span>
      <button class="btn" id="brReload" type="button">تحديث</button>
      <a class="btn" href="${z}/" target="_blank" rel="noopener">الموقع</a>
    </div>

    <h3 class="br-h">أخبار اللوحة</h3>
    <div class="card table-wrap">
      <table class="cards-sm">
        <thead><tr><th>الخبر</th><th>الحالة</th><th>المدة</th><th>الرابط</th><th>إجراءات</th></tr></thead>
        <tbody id="brBody"></tbody>
      </table>
      <div class="empty" id="brEmpty" hidden>لا أخبار عاجلة خلال الأيام السبعة الماضية.</div>
    </div>

    <h3 class="br-h">مقالات <code>*A</code> من بلوغر</h3>
    <div class="card toolbar">
      <label class="field" style="flex-direction:row;align-items:center;gap:8px">
        <span>مدة ظهورها في الشريط:</span>
        <select class="input" id="brAutoMin"></select>
      </label>
      <span class="spacer"></span>
      <span class="hint">آخر ${dt} مقالات بالتصنيف <code>*A</code></span>
    </div>
    <div class="card table-wrap">
      <table class="cards-sm">
        <thead><tr><th>المقالة</th><th>نُشرت</th><th>في الشريط</th><th>إجراءات</th></tr></thead>
        <tbody id="brFeedBody"></tbody>
      </table>
      <div class="empty" id="brFeedEmpty" hidden>لا مقالات بالتصنيف *A.</div>
    </div>
  </section>

  <dialog id="brDlgEdit">
    <form method="dialog" novalidate>
      <div class="dlg-head">
        <h2>تعديل / ربط</h2>
        <button class="btn btn-sm" value="cancel" type="submit" formnovalidate>إغلاق</button>
      </div>
      <div class="dlg-body">
        <div style="display:flex;flex-direction:column;gap:14px">
          <label class="field"><span>نص الخبر</span>
            <textarea class="input" id="brEText" maxlength="${D}" rows="3"></textarea>
          </label>
          <div class="hint"><span id="brECount">0</span> / ${D}</div>
          <label class="field"><span>ربط بمقالة من الموقع</span>
            <select class="input" id="brEPick"></select>
          </label>
          <label class="field"><span>أو الصق رابطاً من الموقع</span>
            <input class="input" id="brEUrl" type="url" dir="ltr" placeholder="https://www.syria24.news/...">
          </label>
          <div class="hint">امسح الحقلين لفك الربط. المدة لا تتغير هنا: استخدم «تمديد / تغيير المدة» أو «إنهاء».</div>
          <div class="hint" id="brELive" hidden>هذا الخبر جاء من «خبر سريع» في التغطية الحية؛ تعديله هنا لا يغيّر نصه في التغطية.</div>
        </div>
      </div>
      <div class="dlg-foot">
        <button class="btn btn-primary" id="brESave" type="button">حفظ</button>
        <button class="btn" value="cancel" type="submit" formnovalidate>إلغاء</button>
        <span class="msg" id="brEMsg"></span>
      </div>
    </form>
  </dialog>

  <dialog id="brDlgImp">
    <form method="dialog" novalidate>
      <div class="dlg-head">
        <h2>نقل إلى «هام»</h2>
        <button class="btn btn-sm" value="cancel" type="submit" formnovalidate>إغلاق</button>
      </div>
      <div class="dlg-body">
        <div style="display:flex;flex-direction:column;gap:14px">
          <label class="field"><span>نص الخبر في «هام»</span>
            <textarea class="input" id="brIText" maxlength="${D}" rows="3"></textarea>
          </label>
          <div class="hint"><span id="brICount">0</span> / ${D} — أعد الصياغة بقالب «هام»: الفاعل + الفعل + الأثر أو الرقم، من 8 إلى 18 كلمة، بلا «عاجل».</div>
          <div class="hint" id="brIInfo"></div>
          <div class="field"><span>مدة الظهور في «هام» (من الآن)</span>
            <div class="br-durs" role="radiogroup">${Ut.map(([d,i])=>'<label class="br-dur"><input type="radio" name="brIDur" value="'+d+'"'+(d===ct?" checked":"")+"><span>"+i+"</span></label>").join("")}</div>
          </div>
          <label class="field" id="brIEndWrap" style="flex-direction:row;align-items:center;gap:8px">
            <input type="checkbox" id="brIEnd" checked>
            <span>إنهاء في الشريط الآن (حتى لا يظهر في المكانين)</span>
          </label>
          <div class="hint" id="brIDup" hidden></div>
        </div>
      </div>
      <div class="dlg-foot">
        <button class="btn btn-primary" id="brISave" type="button">نقل إلى «هام»</button>
        <button class="btn" value="cancel" type="submit" formnovalidate>إلغاء</button>
        <span class="msg" id="brIMsg"></span>
      </div>
    </form>
  </dialog>

  <dialog id="brDlgExt">
    <form method="dialog" novalidate>
      <div class="dlg-head">
        <h2 id="brXTitle">تمديد الظهور</h2>
        <button class="btn btn-sm" value="cancel" type="submit" formnovalidate>إغلاق</button>
      </div>
      <div class="dlg-body">
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="field" id="brXModeWrap"><span>ماذا تريد؟</span>
            <div class="br-durs" role="radiogroup">
              <label class="br-dur"><input type="radio" name="brXMode" value="add" checked><span>تمديد (إضافة)</span></label>
              <label class="br-dur"><input type="radio" name="brXMode" value="set"><span>تغيير المدة</span></label>
            </div>
          </div>
          <div class="hint" id="brXNow"></div>
          <div class="field"><span id="brXDurLbl">أضف</span>${pt("brXDur",U)}</div>
          <label class="field" id="brXCustomWrap" hidden><span>ينتهي في (بتوقيت جهازك)</span>
            <input class="input" id="brXCustom" type="datetime-local">
          </label>
        </div>
      </div>
      <div class="dlg-foot">
        <button class="btn btn-primary" id="brXSave" type="button">تمديد</button>
        <button class="btn" value="cancel" type="submit" formnovalidate>إلغاء</button>
        <span class="msg" id="brXMsg"></span>
      </div>
    </form>
  </dialog>`;let ft=!1,mt=()=>{};export default{id:"breaking",title:"عاجل",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg>',mount(d){if(ft)return mt();ft=!0,d.innerHTML=Bt;let i={},u=[],m="",v=[],w=0,k=null,h=null,T=null,y=null;const p=()=>i.items||{},P=()=>Number(i.autoMinutes)||U,L=()=>i.hiddenPosts||[];async function q(t){try{await Mt(Dt(j,"breaking_news"),"breaking",n=>{const s=n.docs.find(r=>r.id==="current");i=s?s.data():{},w=Date.now(),A()},{force:t===!0,maxAge:60*1e3})}catch(n){B("تعذّر تحميل الأخبار العاجلة: "+F(n),!0)}}async function H(){const[t,n]=await Promise.allSettled([bt(Nt,dt),bt("",_t)]);t.status==="fulfilled"?(u=t.value,m=""):m=t.reason&&t.reason.message||"تعذّر الجلب",n.status==="fulfilled"&&(v=n.value),A()}function _(t,n){return t.hidden===!0?{on:!1,label:"مخفي",cls:"b-draft"}:n>=Number(t.end)?{on:!1,label:"منتهٍ",cls:"b-archived"}:n<Number(t.start)?{on:!1,label:"مجدول",cls:"b-scheduled"}:{on:!0,label:"في الشريط",cls:"b-open"}}function vt(){const t={};return Object.values(p()).forEach(n=>{const s=X(n.url);s&&(t[s]=!0)}),t}function G(t,n){if(L().includes(t.id))return{on:!1,label:"مخفية",cls:"b-draft"};if(vt()[X(t.url)])return{on:!1,label:"عبر خبر اللوحة",cls:"b-scheduled"};const s=t.time+P()*6e4;return n>=s?{on:!1,label:"انتهت",cls:"b-archived"}:{on:!0,label:"حتى "+Xt.format(s),cls:"b-open",end:s}}function ht(t){const n=Math.max(0,Math.round(t/6e4));return n<60?n+" د":Math.floor(n/60)+" س"+(n%60?" "+n%60+" د":"")}function A(){const t=Date.now(),n=Object.entries(p()).map(([a,c])=>({id:a,...c})).sort((a,c)=>Number(c.start)-Number(a.start)),s=n.filter(a=>_(a,t).on).length,r=u.filter(a=>G(a,t).on).length;e("brKpis").innerHTML=$("في الشريط الآن",s+r)+$("من اللوحة",s)+$("مقالات *A",r)+$("مدة *A",Q(P())),e("brInfo").textContent=w?"آخر تحديث: "+It(w):"";const o=e("brBody");o.innerHTML="",e("brEmpty").hidden=n.length>0,n.forEach(a=>{const c=_(a,t),I=document.createElement("tr");c.on||(I.className="is-off");const C=c.on?"متبقٍ "+ht(Number(a.end)-t)+'<div class="br-sub">حتى '+E(M(Number(a.end)))+"</div>":E(M(Number(a.start)))+'<div class="br-sub">إلى '+E(M(Number(a.end)))+"</div>";I.innerHTML='<td data-label="الخبر"><div class="br-title">'+E(a.title)+"</div>"+(a.src==="live"?'<div class="br-sub">من خبر سريع في التغطية الحية</div>':"")+(a.imp?'<div class="br-sub">نُقل إلى «هام»</div>':"")+'</td><td data-label="الحالة"><span class="badge '+c.cls+'">'+c.label+'</span></td><td data-label="المدة">'+C+'</td><td data-label="الرابط">'+(a.url?'<a href="'+E(a.url)+'" target="_blank" rel="noopener">مربوط</a>':'<span class="hint">بلا رابط</span>')+'</td><td data-label="إجراءات"><div class="br-act"><button class="btn btn-sm" data-act="edit" type="button">تعديل / ربط</button><button class="btn btn-sm" data-act="ext" type="button">'+(c.on?"تمديد / تغيير المدة":"إعادة نشر")+"</button>"+(c.on?'<button class="btn btn-sm btn-danger" data-act="end" type="button">إنهاء</button>':"")+'<button class="btn btn-sm" data-act="imp" type="button">نقل إلى هام</button><button class="btn btn-sm btn-danger" data-act="del" type="button">حذف</button></div></td>',I.addEventListener("click",f=>{const x=f.target&&f.target.getAttribute("data-act");x==="imp"?at({kind:"item",id:a.id,title:a.title,url:a.url||"",time:Number(a.start),on:c.on}):x==="edit"?xt(a.id):x==="ext"?yt(a.id):x==="end"?Et(a.id):x==="del"&&kt(a.id)}),o.appendChild(I)});const l=e("brAutoMin"),b=ot.filter(([a])=>a>0).map(([a])=>a);b.includes(P())||b.push(P()),l.innerHTML=b.sort((a,c)=>a-c).map(a=>'<option value="'+a+'"'+(a===P()?" selected":"")+">"+Q(a)+"</option>").join("");const g=e("brFeedBody");g.innerHTML="",e("brFeedEmpty").hidden=u.length>0&&!m,e("brFeedEmpty").textContent=m?"تعذّر جلب المقالات: "+m:"لا مقالات بالتصنيف *A.",u.forEach(a=>{const c=G(a,t),I=L().includes(a.id),C=document.createElement("tr");c.on||(C.className="is-off"),C.innerHTML='<td data-label="المقالة"><a class="br-title" href="'+E(a.url)+'" target="_blank" rel="noopener">'+E(a.title)+'</a></td><td data-label="نُشرت">'+E(M(a.time))+'</td><td data-label="في الشريط"><span class="badge '+c.cls+'">'+E(c.label)+'</span></td><td data-label="إجراءات"><div class="br-act">'+(a.id?'<button class="btn btn-sm'+(I?"":" btn-danger")+'" data-act="hide" type="button">'+(I?"إظهار في الشريط":"إخفاء من الشريط")+"</button>":"")+(a.id?'<button class="btn btn-sm" data-act="imp" type="button">نقل إلى هام</button>':"")+"</div></td>";const f=C.querySelector('[data-act="hide"]');f&&f.addEventListener("click",()=>Ct(a.id));const x=C.querySelector('[data-act="imp"]');x&&x.addEventListener("click",()=>at({kind:"post",id:a.id,title:a.title,url:a.url||"",time:a.time,on:c.on})),g.appendChild(C)}),J(e("brPick"),"")}function $(t,n){return'<div class="card kpi"><div class="label">'+t+'</div><div class="value">'+E(String(n))+"</div></div>"}function J(t,n){const s=t.value;t.innerHTML='<option value="">— بلا ربط —</option>'+(v.length?v:u).map(l=>'<option value="'+E(l.url)+'">'+E(M(l.time)+" — "+(l.title.length>70?l.title.slice(0,70)+"…":l.title))+"</option>").join("");const r=n!==void 0&&n!==""?n:s,o=[...t.options].find(l=>l.value&&X(l.value)===X(r));return t.value=o?o.value:"",!!o}function Y(t,n,s){const r=Number((d.querySelector('input[name="'+t+'"]:checked')||{}).value);if(r>0)return s+r*6e4;const o=Date.parse(e(n).value);return isNaN(o)?null:o}function tt(t,n,s){d.querySelectorAll('input[name="'+t+'"]').forEach(r=>r.addEventListener("change",()=>{const o=r.value==="0"&&r.checked;e(n).hidden=!o,o&&!e(s).value&&(e(s).value=jt(Date.now()+2*36e5))}))}tt("brDur","brCustomWrap","brCustom"),tt("brXDur","brXCustomWrap","brXCustom");function gt(t){const n={};return Object.entries(p()).forEach(([s,r])=>{Number(r.end)<t-At&&(n["items."+s]=K())}),n}function wt(t){Object.keys(t).forEach(n=>{i.items&&delete i.items[n.slice(6)]})}async function N(t,n,s){const r=Date.now(),o=gt(r);try{const l=lt(breakingRef(),{...et({...t,...o}),updatedAt:S()},{merge:!0});wt(o),A();const b=await it(l);return B(b.queued?"حُفظ على الجهاز — يُنشر عند عودة الاتصال":n),!0}catch(l){return s&&s(),A(),B("تعذّر الحفظ: "+F(l),!0),!1}}function et(t){const n={};return Object.entries(t).forEach(([s,r])=>{const o=s.split(".");let l=n;o.forEach((b,g)=>{g===o.length-1?l[b]=r:l=l[b]=l[b]||{}})}),n}e("brText").addEventListener("input",()=>{e("brCount").textContent=e("brText").value.length}),e("brPick").addEventListener("change",()=>{e("brPick").value&&(e("brUrl").value="")}),e("brUrl").addEventListener("input",()=>{e("brUrl").value.trim()&&(e("brPick").value="")}),e("brPublish").addEventListener("click",async()=>{const t=e("brMsg");t.textContent="";const n=R(e("brText").value,D);if(!n){t.textContent="اكتب نص الخبر";return}const s=Z(e("brPick").value||e("brUrl").value);if(s===null){t.textContent="الرابط يجب أن يكون من موقع syria24.news";return}const r=Date.now(),o=Y("brDur","brCustom",r);if(!o||o<=r+6e4){t.textContent="اختر وقت انتهاء بعد دقيقة على الأقل من الآن";return}if(o>r+168*36e5){t.textContent="أقصى مدة 7 أيام";return}const l="b_"+r,b={title:n,url:s||"",start:r,end:o,hidden:!1,src:"panel",ref:""},g=Object.values(p()).some(c=>c&&!c.hidden&&c.title&&Number(c.start)<=r&&Number(c.end)>r);i.items={...p(),[l]:b},e("brPublish").disabled=!0;const a=await N({["items."+l]:b},g?"نُشر في الشريط — يظهر للقراء خلال دقيقة إلى 3 دقائق":"نُشر في الشريط — يظهر فوراً لمن يفتح الموقع الآن، وخلال 5 إلى 10 دقائق لمن يتصفحه",()=>{delete i.items[l]});e("brPublish").disabled=!1,a&&(e("brText").value="",e("brUrl").value="",e("brPick").value="",e("brCount").textContent="0")}),e("brEText").addEventListener("input",()=>{e("brECount").textContent=e("brEText").value.length}),e("brEPick").addEventListener("change",()=>{e("brEPick").value&&(e("brEUrl").value="")}),e("brEUrl").addEventListener("input",()=>{e("brEUrl").value.trim()&&(e("brEPick").value="")});function xt(t){const n=p()[t];if(!n)return;k=t,e("brEText").value=n.title||"",e("brECount").textContent=e("brEText").value.length;const s=J(e("brEPick"),n.url||"");e("brEUrl").value=n.url&&!s?n.url:"",e("brELive").hidden=n.src!=="live",e("brEMsg").textContent="",e("brDlgEdit").showModal()}e("brESave").addEventListener("click",async()=>{const t=p()[k];if(!t)return e("brDlgEdit").close();const n=R(e("brEText").value,D);if(!n){e("brEMsg").textContent="اكتب نص الخبر";return}const s=Z(e("brEPick").value||e("brEUrl").value);if(s===null){e("brEMsg").textContent="الرابط يجب أن يكون من موقع syria24.news";return}const r={title:t.title,url:t.url};t.title=n,t.url=s||"",e("brDlgEdit").close(),await N({["items."+k+".title"]:n,["items."+k+".url"]:s||""},s?"حُفظ الخبر (مرتبط بمقالة)":"حُفظ الخبر",()=>Object.assign(t,r))});function nt(){const t=d.querySelector('input[name="brXMode"]:checked');return t&&t.value==="set"?"set":"add"}function st(){const t=p()[h];if(!t)return;const n=_(t,Date.now()).on,s=n&&nt()==="set";e("brXDurLbl").textContent=s?"المدة الصحيحة (من وقت النشر)":n?"أضف":"المدة (من الآن)",e("brXNow").textContent=n?s?"نُشر "+M(Number(t.start))+" — ينتهي بعد المدة المختارة من وقت النشر (للتقصير أو التصحيح).":"ينتهي حالياً "+M(Number(t.end))+" — المدة المختارة تُضاف إلى ذلك.":"منتهٍ — سيعود إلى الشريط من الآن للمدة المختارة.",e("brXSave").textContent=s?"تغيير المدة":n?"تمديد":"إعادة نشر"}d.querySelectorAll('input[name="brXMode"]').forEach(t=>t.addEventListener("change",st));function yt(t){const n=p()[t];if(!n)return;h=t;const s=_(n,Date.now()).on;d.querySelector('input[name="brXMode"][value="add"]').checked=!0,e("brXModeWrap").hidden=!s,e("brXTitle").textContent=s?"تمديد أو تغيير المدة":"إعادة نشر",st(),e("brXMsg").textContent="",e("brDlgExt").showModal()}e("brXSave").addEventListener("click",async()=>{const t=p()[h];if(!t)return e("brDlgExt").close();const n=Date.now(),s=_(t,n).on,r=s&&nt()==="set",o=r?Number(t.start):s?Number(t.end):n,l=Y("brXDur","brXCustom",o);if(r&&l&&l<=n+6e4){e("brXMsg").textContent="هذه المدة انتهت فعلاً منذ النشر — استخدم «إنهاء»";return}if(!l||l<=n+6e4){e("brXMsg").textContent="اختر وقت انتهاء بعد دقيقة على الأقل من الآن";return}if(l>n+168*36e5){e("brXMsg").textContent="أقصى مدة 7 أيام من الآن";return}const b={start:t.start,end:t.end,hidden:t.hidden},g={["items."+h+".end"]:l,["items."+h+".hidden"]:!1};t.end=l,t.hidden=!1,s||(t.start=n,g["items."+h+".start"]=n),e("brDlgExt").close(),await N(g,(r?"تغيّرت المدة — يظهر حتى ":"يظهر حتى ")+M(l),()=>Object.assign(t,b))});async function Et(t){const n=p()[t];if(!n)return;const s=n.end,r=Date.now();n.end=r,await N({["items."+t+".end"]:r},"أُزيل من الشريط (يختفي عند القراء خلال دقيقة إلى 3 دقائق)",()=>{n.end=s})}async function kt(t){const n=p()[t];if(!n||!confirm("حذف هذا الخبر نهائياً من القائمة؟"+(n.src==="live"?`
الخبر السريع في التغطية الحية يبقى كما هو.`:""))||!V("الحذف"))return;const s={...n};delete i.items[t],await N({["items."+t]:K()},"حُذف الخبر",()=>{i.items[t]=s})}e("brIText").addEventListener("input",()=>{e("brICount").textContent=e("brIText").value.length});async function at(t){if(V("النقل إلى «هام»")){T=t,y=null,e("brIText").value=t.title||"",e("brICount").textContent=e("brIText").value.length,e("brIInfo").textContent="وقت الخبر في «هام»: "+M(t.time)+" (وقته الأصلي)"+(t.url?" — مربوط بمقالته":" — بلا رابط (يمكن ربطه لاحقاً من تبويب «هام»)"),e("brIEndWrap").hidden=!t.on,e("brIEnd").checked=!0,e("brIDup").hidden=!0,e("brIMsg").textContent="",e("brISave").disabled=!0,e("brDlgImp").showModal();try{const n=await O(ut());y=n.exists()?n.data():{};const s=Date.now(),r=X(t.url),o=t.kind==="post"?"post:"+t.id:t.id,l=Object.values(y.items||{}).find(b=>b&&Number(b.end)>s&&b.hidden!==!0&&(b.ref===o||r&&X(b.url)===r));l?(e("brIDup").hidden=!1,e("brIDup").textContent="هذا الخبر في «هام» الآن حتى "+M(Number(l.end))+". لتغيير نصه أو مدته استخدم تبويب «هام»."):e("brISave").disabled=!1}catch(n){e("brIMsg").textContent="تعذّرت قراءة «هام»: "+F(n)}}}e("brISave").addEventListener("click",async()=>{const t=T;if(!t||!y)return;const n=R(e("brIText").value,D);if(!n){e("brIMsg").textContent="اكتب نص الخبر";return}const s=Z(t.url),r=Date.now(),o=Number((d.querySelector('input[name="brIDur"]:checked')||{}).value)||ct,l="i_"+r,b={title:n,url:s||"",time:Number(t.time)||r,start:r,end:r+o*6e4,hidden:!1,src:"breaking",ref:t.kind==="post"?"post:"+t.id:t.id},g=t.on&&e("brIEnd").checked,a=Object.values(y.items||{}).some(f=>f&&!f.hidden&&f.title&&Number(f.start)<=r&&Number(f.end)>r),c={},I={items:{...p()},hiddenPosts:L().slice()};if(t.kind==="item")c["items."+t.id+".imp"]=l,g&&(c["items."+t.id+".end"]=r);else if(g){const f=new Set(u.map(x=>x.id));c.hiddenPosts=L().filter(x=>x!==t.id&&f.has(x)).concat(t.id)}const C=Tt(j);if(C.set(ut(),{items:{[l]:b},updatedAt:S()},{merge:!0}),Object.keys(c).length&&C.set(breakingRef(),{...et(c),updatedAt:S()},{merge:!0}),t.kind==="item"&&p()[t.id]){const f=p()[t.id];i.items={...p(),[t.id]:{...f,imp:l,...g?{end:r}:{}}}}c.hiddenPosts&&(i.hiddenPosts=c.hiddenPosts),e("brISave").disabled=!0;try{const f=await it(C.commit());e("brDlgImp").close(),A(),B(f.queued?"حُفظ على الجهاز — يُنقل عند عودة الاتصال":"نُقل إلى «هام» — يظهر "+(a?"للقراء خلال دقيقتين إلى 5 دقائق":"فوراً لمن يفتح الرئيسية الآن، وخلال 5 إلى 10 دقائق لمن يتصفح")+(g?". وأُزيل من الشريط (خلال دقيقة إلى 3 دقائق عند القراء)":""))}catch(f){i.items=I.items,i.hiddenPosts=I.hiddenPosts,A(),e("brIMsg").textContent="تعذّر النقل: "+F(f)}finally{e("brISave").disabled=!1}}),e("brAutoMin").addEventListener("change",async()=>{const t=i.autoMinutes,n=Number(e("brAutoMin").value)||U;i.autoMinutes=n,await N({autoMinutes:n},"مدة مقالات *A: "+Q(n),()=>{i.autoMinutes=t})});async function Ct(t){const n=L().slice(),s=!n.includes(t),r=new Set(u.map(l=>l.id));let o=n.filter(l=>l!==t&&r.has(l));s&&o.push(t),i.hiddenPosts=o,await N({hiddenPosts:o},s?"أُخفيت المقالة من الشريط":"أُعيد إظهار المقالة في الشريط",()=>{i.hiddenPosts=n})}e("brReload").addEventListener("click",()=>{V("التحديث من الخادم")&&(q(!0),H())}),setInterval(()=>{!document.hidden&&d.isConnected&&A()},60*1e3),mt=()=>{q(),H()},q(),H()}};
