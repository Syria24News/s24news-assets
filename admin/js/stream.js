if(location.hostname!=="syria24news.github.io")throw new Error("S24: this panel only runs on syria24news.github.io");
import{db as Y,$ as e,esc as c,clean as D,fmtDate as _,toast as g,errText as V,smartLoad as bt,commit as z,collection as mt,doc as wt,setDoc as P,serverTimestamp as q}from"./core.js";const Q="https://www.syria24.news",gt=Q+"/p/live.html",Z=8,L=120,R=10,O=()=>wt(Y,"live_stream","current"),xt=7,W={live:"على الهواء",ended:"انتهى البث وصار الرقم فيديو عادياً",gone:"الفيديو محذوف أو صار خاصاً",noembed:"القناة تمنع عرض البث خارج يوتيوب",nolive:"لا بث جارٍ في القناة الآن",upcoming:"بث مجدول لم يبدأ بعد",vod:"فيديو عادي وليس بثاً مباشراً",error:"تعذّر الفحص"},tt={ended:1,gone:1,noembed:1,nolive:1},yt={main:"البث الرئيسي",strip:"الشريط",event:"الحدث الكبير"},et=u=>u==="live"?"ok":tt[u]?"bad":"warn";export function parseVideoId(u){const a=String(u||"").trim();if(/^[\w-]{11}$/.test(a))return a;const v=a.match(/(?:youtu\.be\/|[?&]v=|\/live\/|\/embed\/|\/shorts\/)([\w-]{11})(?![\w-])/);return v?v[1]:""}export function parseChannelId(u){const v=String(u||"").trim().match(/(?:^|\/channel\/)(UC[\w-]{22})(?![\w-])/);return v?v[1]:""}const U=u=>"https://i.ytimg.com/vi/"+u+"/hqdefault.jpg",st=u=>/^https:\/\/[^\s"'<>]+$/i.test(u),Ct=`
  <section id="stView">
    <style>
      #stView .st-form{padding:16px;margin-bottom:14px;display:flex;flex-direction:column;gap:14px}
      #stView .st-row{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}
      #stView .st-row .field{flex:1 1 240px;min-width:0}
      #stView .st-row.st-top{align-items:flex-start} /* الحقلان على مستوى واحد مهما اختلف طول الملاحظة تحتهما */
      #stView .st-chips{display:flex;flex-wrap:wrap;gap:6px}
      #stView .st-chip{position:relative;cursor:pointer}
      #stView .st-chip input{position:absolute;opacity:0;pointer-events:none}
      #stView .st-chip span{display:inline-block;padding:7px 14px;border-radius:999px;border:1px solid var(--border,rgba(127,127,127,.35));font-size:14px;user-select:none}
      #stView .st-chip input:checked + span{background:var(--brand,#77bd1d);border-color:var(--brand,#77bd1d);color:var(--brand-ink,#fff);font-weight:600}
      #stView .st-chip input:focus-visible + span{outline:2px solid var(--brand,#77bd1d);outline-offset:2px}
      #stView .st-chip.off input:checked + span{background:#E71414;border-color:#E71414;color:#fff}
      #stView .st-preview{display:flex;gap:12px;align-items:center;min-height:68px}
      #stView .st-preview img{width:120px;aspect-ratio:16/9;object-fit:cover;border-radius:8px;background:rgba(127,127,127,.15);flex:none}
      #stView .st-ok{color:var(--brand,#77bd1d);font-weight:600}
      #stView .st-bad{color:#E71414}
      #stView .st-recent{display:flex;flex-direction:column;gap:8px}
      #stView .st-rec{display:flex;gap:10px;align-items:center;padding:8px 12px}
      #stView .st-rec img{width:80px;aspect-ratio:16/9;object-fit:cover;border-radius:6px;flex:none}
      #stView .st-rec .st-meta{flex:1;min-width:0;overflow-wrap:anywhere}
      #stView .st-rec .st-sub{font-size:12px;opacity:.75}
      #stView .st-h{font-size:17px;margin:22px 0 8px}
      #stView .st-health{padding:12px 16px;margin-bottom:14px;display:flex;flex-direction:column;gap:6px;font-size:14px}
      #stView .st-health.bad{border:1px solid #E71414}
      #stView .st-health .st-hh{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:baseline;justify-content:space-between}
      #stView .st-health .st-sub{font-size:12px;opacity:.75}
      #stView .st-line.bad{color:#E71414;font-weight:600}
      #stView .st-line.warn{color:#b26a00}
      #stView .st-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-inline-end:6px;vertical-align:middle;background:rgba(127,127,127,.5)}
      #stView .st-dot.ok{background:var(--brand,#77bd1d)}
      #stView .st-dot.bad{background:#E71414}
      #stView .st-dot.warn{background:#e0a100}
      #stView .st-main{display:inline-block;margin-inline-start:6px;padding:1px 8px;border-radius:999px;background:var(--brand,#77bd1d);color:var(--brand-ink,#fff);font-size:11px;font-weight:700;vertical-align:middle}
      #stView .st-rec.is-main{border:1px solid var(--brand,#77bd1d)}
      #stView .st-ev{padding:16px;margin-bottom:14px;display:flex;flex-direction:column;gap:14px;border:1px solid rgba(119,189,29,.45)}
      #stView .st-ev-state{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;justify-content:space-between}
      #stView .st-ev-on{color:#E71414;font-weight:700}
      #stView .st-ev select{min-width:160px}
      #stView code{direction:ltr;unicode-bidi:isolate;font-family:ui-monospace,Consolas,monospace;background:rgba(119,189,29,.14);padding:1px 6px;border-radius:4px;font-size:.92em}
    </style>

    <div class="kpis" id="stKpis"></div>
    <div id="stHealth"></div>

    <p class="hint">طريقة العمل كاملة في هذا التبويب: زر «؟» أعلى اللوحة.</p>

    <div class="card st-form">
      <div class="field"><span>الحالة</span>
        <div class="st-chips">
          <label class="st-chip"><input type="radio" name="stAir" value="on"><span>على الهواء</span></label>
          <label class="st-chip off"><input type="radio" name="stAir" value="off"><span>متوقف</span></label>
        </div>
      </div>
      <div class="field"><span>المصدر</span>
        <div class="st-chips">
          <label class="st-chip"><input type="radio" name="stMode" value="video"><span>فيديو محدد</span></label>
          <label class="st-chip"><input type="radio" name="stMode" value="channel"><span>قناتي</span></label>
        </div>
      </div>

      <div id="stVideoBox" class="st-row">
        <label class="field"><span>رابط البث من يوتيوب أو رقمه</span>
          <input class="input" id="stVideo" dir="ltr" placeholder="https://www.youtube.com/watch?v=...">
        </label>
      </div>
      <div id="stChannelBox" class="st-row" hidden>
        <label class="field"><span>معرّف قناتي على يوتيوب</span>
          <input class="input" id="stChannel" dir="ltr" placeholder="UCxxxxxxxxxxxxxxxxxxxxxx">
        </label>
      </div>
      <div class="st-preview" id="stPreview"></div>

      <div class="st-row st-top">
        <label class="field"><span>العنوان (اختياري)</span>
          <input class="input" id="stTitle" maxlength="${L}" placeholder="مثال: البث المباشر لقناة الإخبارية السورية">
          <!-- ملاحظة: أين يظهر العنوان -->
          <small class="hint">يظهر في شاشة قفل الهاتف أثناء التشغيل، وفي قائمة «آخر الأرقام» هنا. لا يظهر داخل صفحات الموقع.</small>
        </label>
        <label class="field"><span>صورة الغلاف (اختياري)</span>
          <input class="input" id="stPoster" type="url" dir="ltr" placeholder="فارغ = الغلاف الحالي في الموقع">
          <!-- ملاحظة: مواصفات الغلاف وطريقة الحصول على رابطه -->
          <small class="hint">رابط مباشر لصورة (لا رفع ملف). المقاس 1280×720 (16:9)، بصيغة JPG أو WebP، وأقل من 200 كيلوبايت. للحصول على الرابط: ارفع الصورة في مسودة Blogger وانسخ رابطها، ثم استبدل /s320/ بـ /s1280/.</small>
        </label>
      </div>

      <div class="field"><span>قنوات الشريط تحت الشاشة (حتى ${R})</span></div>
      <div class="st-row">
        <label class="field"><span>اسم القناة</span>
          <input class="input" id="stChName" maxlength="40" placeholder="مثال: الجزيرة مباشر">
        </label>
        <label class="field"><span>رابط البث أو معرّف القناة</span>
          <input class="input" id="stChId" dir="ltr" placeholder="youtube.com/watch?v=... أو UC...">
        </label>
        <label class="field"><span>رابط الشعار (اختياري)</span>
          <input class="input" id="stChLogo" type="url" dir="ltr" placeholder="https://...">
        </label>
        <button class="btn" id="stChAdd" type="button">إضافة</button>
        <button class="btn" id="stChCancel" type="button" hidden>إلغاء</button>
      </div>
      <div class="st-recent" id="stChList"></div>

      <div class="st-row" style="align-items:center">
        <button class="btn btn-primary" id="stSave" type="button">حفظ</button>
        <span class="hint" id="stMsg"></span>
      </div>
    </div>

    <div class="card st-ev" id="stEv">
      <div class="st-ev-state"><b>وضع الحدث الكبير</b><span id="stEvState" class="hint"></span></div>
      <div class="field"><span>مصدر الحدث</span>
        <div class="st-chips">
          <label class="st-chip"><input type="radio" name="stEvSrc" value="main"><span>البث الرئيسي</span></label>
          <label class="st-chip"><input type="radio" name="stEvSrc" value="link"><span>رابط آخر</span></label>
        </div>
      </div>
      <div class="st-row" id="stEvLinkBox" hidden>
        <label class="field"><span>رابط الفيديو أو البث من يوتيوب، أو معرّف القناة</span>
          <input class="input" id="stEvLink" dir="ltr" placeholder="youtube.com/watch?v=... أو UC...">
        </label>
      </div>
      <div class="st-preview" id="stEvPreview"></div>
      <div class="st-row">
        <label class="field"><span>العنوان فوق الفيديو</span>
          <input class="input" id="stEvTitle" maxlength="${L}" placeholder="مثال: جلسة مجلس الشعب الافتتاحية">
          <small class="hint">فارغ = عنوان البث الرئيسي، وإلا «البث المباشر».</small>
        </label>
        <label class="field"><span>يُطفأ وحده بعد</span>
          <select class="input" id="stEvHours">
            <option value="1">ساعة</option>
            <option value="2" selected>ساعتين</option>
            <option value="3">3 ساعات</option>
            <option value="6">6 ساعات</option>
            <option value="12">12 ساعة</option>
            <option value="24">يوم كامل</option>
            <option value="0">لا يُطفأ وحده</option>
          </select>
        </label>
      </div>
      <div class="st-row" style="align-items:center">
        <button class="btn btn-primary" id="stEvOn" type="button">تشغيل الحدث</button>
        <button class="btn" id="stEvOff" type="button">إيقاف الحدث</button>
        <button class="btn" id="stEvSaveOnly" type="button">حفظ دون تشغيل</button>
        <a class="btn" href="${Q}/?s24event=preview" target="_blank" rel="noopener">معاينة</a>
        <span class="hint" id="stEvMsg"></span>
      </div>
      <small class="hint">«معاينة» تعرض في الرئيسية آخر إعدادات محفوظة لك وحدك، ولو كان الحدث غير مُشغّل. احفظ أولاً بـ«حفظ دون تشغيل» إن غيّرت شيئاً.</small>
    </div>

    <div class="card toolbar">
      <span class="hint" id="stInfo"></span>
      <span class="spacer"></span>
      <button class="btn" id="stReload" type="button">تحديث</button>
      <a class="btn" href="${gt}" target="_blank" rel="noopener">صفحة البث</a>
    </div>

    <h3 class="st-h">آخر الأرقام المستخدمة</h3>
    <div class="st-recent" id="stRecent"></div>
  </section>
`;let nt=!1,it=()=>{};export default{id:"stream",title:"البث",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="13" rx="2"/><path d="m10 9 5 2.5-5 2.5z"/><path d="M8 21h8"/></svg>',mount(u){if(nt)return it();nt=!0,u.innerHTML=Ct;let a={},v=null,K=0,m=!1,p=[],x=-1,w=[];const y=t=>(u.querySelector('input[name="'+t+'"]:checked')||{}).value,C=(t,s)=>{const n=u.querySelector('input[name="'+t+'"][value="'+s+'"]');n&&(n.checked=!0)};async function B(t){try{await bt(mt(Y,"live_stream"),"stream",s=>{const n=s.docs.find(l=>l.id==="current");a=n?n.data():{};const i=s.docs.find(l=>l.id==="health");v=i?i.data():null,K=Date.now(),m||at(),j()},{force:t===!0})}catch(s){g("تعذّر تحميل إعدادات البث: "+V(s),!0)}}function at(){C("stAir",a.onAir===!1?"off":"on"),C("stMode",a.mode==="channel"?"channel":"video"),e("stVideo").value=a.videoId||"",e("stChannel").value=a.channelId||"",e("stTitle").value=a.title||"",e("stPoster").value=a.poster||"",p=Array.isArray(a.channels)?a.channels.slice(0,R):[],M(),w=Array.isArray(a.recent)?a.recent.slice():[],k(),A(),ut()}function A(){const t=y("stMode")==="channel";e("stVideoBox").hidden=t,e("stChannelBox").hidden=!t,X()}function X(){const t=e("stPreview");if(y("stMode")==="channel"){const i=e("stChannel").value.trim(),l=parseChannelId(i);t.innerHTML=i?l?'<span class="st-ok">معرّف صحيح:</span> <code>'+c(l)+"</code>":'<span class="st-bad">المعرّف غير صحيح: يبدأ بـ UC ويتكوّن من 24 حرفاً. رابط القناة بالاسم (@...) لا يصلح.</span>':"";return}const s=e("stVideo").value.trim(),n=parseVideoId(s);t.innerHTML=s?n?'<img src="'+U(n)+'" alt="" loading="lazy"><div><span class="st-ok">الرقم:</span> <code>'+c(n)+'</code><div class="hint">تأكد من الصورة أنها البث المطلوب.</div></div>':'<span class="st-bad">لم أجد رقم فيديو في هذا الرابط.</span>':""}function k(){e("stChList").innerHTML=p.length?p.map((t,s)=>{const n=t.logo||(t.kind==="video"?U(t.id):""),i=F("strip",t.id),l=i?'<span class="st-dot '+et(i.state)+'" title="'+c(W[i.state]||i.state)+'"></span>':"",o=lt(t);return'<div class="card st-rec'+(o?" is-main":"")+'"'+(s===x?' style="outline:2px solid #77bd1d"':"")+">"+(n?'<img src="'+c(n)+'" alt="" loading="lazy">':'<img alt="">')+'<div class="st-meta"><div>'+l+c(t.name)+(o?'<span class="st-main">الرئيسية</span>':"")+'</div><div class="st-sub">'+(t.kind==="channel"?"قناة":"فيديو")+" · <code>"+c(t.id)+'</code></div></div><button class="btn btn-sm" type="button" data-ch="main" data-i="'+s+'"'+(o?" disabled":"")+'>★ اجعلها الرئيسية</button><button class="btn btn-sm" type="button" data-ch="up" data-i="'+s+'" aria-label="تقديم"'+(s===0?" disabled":"")+'>↑</button><button class="btn btn-sm" type="button" data-ch="down" data-i="'+s+'" aria-label="تأخير"'+(s===p.length-1?" disabled":"")+'>↓</button><button class="btn btn-sm" type="button" data-ch="edit" data-i="'+s+'">تعديل</button><button class="btn btn-sm" type="button" data-ch="del" data-i="'+s+'">حذف</button></div>'}).join(""):'<div class="card empty">لا قنوات في الشريط بعد (لا يظهر الشريط في الموقع).</div>'}function lt(t){return!t||!a.mode?!1:a.mode==="channel"?t.kind==="channel"&&t.id===a.channelId:t.kind==="video"&&t.id===a.videoId}async function dt(t,s){const n=p[t];if(!n)return;const i=F("strip",n.id),l=[];if(i&&tt[i.state]&&l.push("⚠️ آخر فحص: "+(W[i.state]||i.state)+"."),n.kind==="channel"&&l.push("ℹ️ هذه القناة محفوظة بمعرّف قناة (UC): يعرض المشغّل ما تبثه الآن، ولا تظهر رسالة «البث متوقف» إن لم تكن تبث."),a.onAir===!1&&l.push("ℹ️ البث متوقف الآن، وسيصير «على الهواء»."),!confirm("جعل «"+(n.name||n.id)+`» البث الرئيسي؟

يظهر في صفحة البث والمشغّل الجانبي في الرئيسية والمصغّر في الموبايل، ويُحفظ فوراً.`+(l.length?`

`+l.join(`
`):"")))return;const o=n.kind==="channel"?"channel":"video",d=D(n.name||"",L),r=o==="video"?n.id:a.videoId||"",f=o==="channel"?n.id:a.channelId||"";let h=w.slice();o==="video"&&(h=h.filter(E=>E.id!==r),h.unshift({id:r,title:d,at:Date.now()}),h=h.slice(0,Z));const b={mode:o,onAir:!0,videoId:r,channelId:f,title:d,recent:h,updatedAt:q()};s&&(s.disabled=!0);try{const E=await z(P(O(),b,{merge:!0}));a=Object.assign({},a,b,{updatedAt:new Date}),w=h.slice(),C("stAir","on"),C("stMode",o),e("stVideo").value=r,e("stChannel").value=f,e("stTitle").value=d,A(),j(),e("stMsg").textContent=E.queued?"حُفظ على الجهاز، ويُرسل عند عودة الاتصال.":"«"+n.name+"» هي البث الرئيسي الآن. تصل إلى صفحة البث خلال دقيقة، وإلى الرئيسية خلال 15 دقيقة.",g("البث الرئيسي: "+n.name)}catch(E){s&&(s.disabled=!1),g("تعذّر الحفظ: "+V(E),!0)}}function ot(){const t=e("stMsg"),s=D(e("stChName").value,40),n=e("stChId").value.trim(),i=e("stChLogo").value.trim(),l=parseVideoId(n),o=l?"":parseChannelId(n);if(!s){t.textContent="اكتب اسم القناة.";return}if(!l&&!o){t.textContent="لم أجد رقم فيديو ولا معرّف قناة (UC...) في الرابط.";return}if(i&&!st(i)){t.textContent="رابط الشعار يجب أن يبدأ بـ https://";return}if(x<0&&p.length>=R){t.textContent="الحد الأقصى "+R+" قنوات.";return}const d=l||o;if(p.some((h,b)=>h.id===d&&b!==x)){t.textContent="هذه القناة موجودة في الشريط.";return}const r={name:s,kind:l?"video":"channel",id:d,logo:i},f=x>=0;f?p[x]=r:p.push(r),M(),m=!0,k(),t.textContent=f?"عُدّلت. اضغط «حفظ» لاعتماد التعديل.":"أُضيفت. اضغط «حفظ» لاعتمادها."}function rt(t){const s=p[t];s&&(x=t,e("stChName").value=s.name||"",e("stChId").value=s.kind==="video"?"https://www.youtube.com/watch?v="+s.id:s.id,e("stChLogo").value=s.logo||"",e("stChAdd").textContent="حفظ التعديل",e("stChCancel").hidden=!1,e("stMsg").textContent="عدّل الحقول ثم اضغط «حفظ التعديل».",e("stChName").scrollIntoView({behavior:"smooth",block:"center"}),e("stChName").focus({preventScroll:!0}))}function M(){x=-1,["stChName","stChId","stChLogo"].forEach(t=>{e(t)&&(e(t).value="")}),e("stChAdd")&&(e("stChAdd").textContent="إضافة"),e("stChCancel")&&(e("stChCancel").hidden=!0)}const G=()=>v&&Array.isArray(v.items)?v.items:[];function F(t,s){return G().find(n=>n.role===t&&n.id===s)||null}const ct=t=>t&&t.toMillis?t.toMillis():Date.parse(t)||0;function pt(){const t=e("stHealth");if(!v){t.innerHTML="";return}const s=(Date.now()-ct(v.checkedAt))/36e5,n=a.mode==="channel"?a.channelId:a.videoId,i=[];v.error&&i.push('<div class="st-line warn">⚠️ تعذّر آخر فحص: '+c(v.error)+"</div>"),s>xt&&i.push('<div class="st-line warn">⚠️ لم تُفحص المحطات منذ '+Math.floor(s)+" ساعة — راجع المشغّل الساعي في اللوحة المركزية.</div>");let l=0,o=0;G().forEach(d=>{if(d.role==="main"&&d.id!==n||d.role==="strip"&&!p.some(f=>f.id===d.id)||d.role==="event"&&!(a.event&&a.event.on===!0&&a.event.id===d.id)||(o++,d.state==="live"))return;const r=et(d.state);r==="bad"&&l++,i.push('<div class="st-line '+r+'"><span class="st-dot '+r+'"></span>'+c(d.name)+" ("+(yt[d.role]||d.role)+"): "+c(W[d.state]||d.state)+(d.note?" — "+c(d.note):"")+"</div>")}),o&&!i.length&&i.push('<div class="st-line"><span class="st-dot ok"></span>كل المحطات على الهواء ('+o+").</div>"),t.innerHTML='<div class="card st-health'+(l?" bad":"")+'"><div class="st-hh"><b>مراقبة المحطات'+(l?": "+l+" منقطعة":"")+'</b><span class="st-sub">آخر فحص: '+c(_(v.checkedAt))+"</span></div>"+i.join("")+"</div>"}const T=()=>a.event&&typeof a.event=="object"?a.event:{},I=t=>t.on===!0&&(!t.until||Date.now()<t.until),J=t=>new Date(t).toLocaleString("ar-SY-u-nu-latn",{weekday:"long",hour:"2-digit",minute:"2-digit"});function ut(){const t=T(),s=t.kind==="video"?"https://www.youtube.com/watch?v="+t.id:t.kind==="channel"?t.id:"";C("stEvSrc",s?"link":"main"),e("stEvLink").value=s||"",e("stEvTitle").value=t.title||"",t.hours!=null&&(e("stEvHours").value=String(t.hours)),N(),S()}function N(){const t=y("stEvSrc")==="link";e("stEvLinkBox").hidden=!t;const s=e("stEvPreview");if(!t){s.innerHTML='<span class="hint">يعرض '+(a.mode==="channel"?"بث قناتك":"الفيديو المحفوظ أعلاه")+" كما في صفحة البث.</span>";return}const n=e("stEvLink").value.trim(),i=parseVideoId(n),l=i?"":parseChannelId(n);s.innerHTML=n?i?'<img src="'+U(i)+'" alt="" loading="lazy"><div><span class="st-ok">الرقم:</span> <code>'+c(i)+"</code></div>":l?'<span class="st-ok">معرّف قناة:</span> <code>'+c(l)+"</code>":'<span class="st-bad">لم أجد رقم فيديو ولا معرّف قناة (UC...) في هذا الرابط.</span>':""}function S(){const t=T();e("stEvState").innerHTML=I(t)?'<span class="st-ev-on">● يعمل الآن</span>'+(t.until?" · يُطفأ "+c(J(t.until)):" · بلا إطفاء آلي"):t.on===!0?"انتهى وقته وأُطفئ وحده":"غير مُشغّل",e("stEvOff").disabled=!I(t)}function vt(){const t=e("stEvMsg"),s=D(e("stEvTitle").value,L),n=Number(e("stEvHours").value)||0;let i="main",l="";if(y("stEvSrc")==="link"){const o=e("stEvLink").value.trim(),d=parseVideoId(o),r=d?"":parseChannelId(o);if(!d&&!r)return t.textContent="الصق رابط فيديو أو بث صحيحاً، أو معرّف قناة يبدأ بـ UC.",null;i=d?"video":"channel",l=d||r}return{kind:i,id:l,title:s,hours:n}}async function $(t,s){const n=e("stEvMsg"),i=vt();if(!i)return;const l=T();let o;if(t===!0){if(i.kind==="main"&&a.onAir===!1){n.textContent="البث الرئيسي «متوقف» أعلاه: شغّله أولاً، أو اختر «رابط آخر».";return}if(i.kind==="main"&&!a.mode){n.textContent="لا بث رئيسياً محفوظاً بعد: احفظ البث أعلاه أولاً، أو اختر «رابط آخر».";return}const d=Date.now(),r=i.hours?d+i.hours*36e5:0;if(!confirm(`تشغيل وضع الحدث الكبير؟

تتحول الصفحة الرئيسية كلها إلى شاشة الفيديو `+(r?"حتى "+J(r):"بلا إطفاء آلي")+"، وتصل إلى الزوار خلال 15 دقيقة على الأكثر."))return;o={on:!0,kind:i.kind,id:i.id,title:i.title,hours:i.hours,until:r,startedAt:d}}else if(t===!1){if(!confirm(`إيقاف وضع الحدث الكبير؟

تعود الرئيسية كما كانت خلال 15 دقيقة على الأكثر.`))return;o=Object.assign({},l,{on:!1})}else o=Object.assign({},l,{kind:i.kind,id:i.id,title:i.title,hours:i.hours,on:l.on===!0&&I(l)}),"until"in o||(o.until=0),"startedAt"in o||(o.startedAt=0);s&&(s.disabled=!0);try{const d=await z(P(O(),{event:o,updatedAt:q()},{merge:!0}));a=Object.assign({},a,{event:o}),S(),n.textContent=d.queued?"حُفظ على الجهاز، ويُرسل عند عودة الاتصال.":t===!0?"الحدث يعمل. يظهر للزوار خلال 15 دقيقة على الأكثر.":t===!1?"أُوقف الحدث. تعود الرئيسية خلال 15 دقيقة على الأكثر.":"حُفظت الإعدادات. «معاينة» تعرضها الآن.",g(t===!0?"وضع الحدث الكبير يعمل":t===!1?"أُوقف وضع الحدث الكبير":"حُفظت إعدادات الحدث")}catch(d){g("تعذّر الحفظ: "+V(d),!0)}finally{s&&(s.disabled=!1),S()}}function H(t,s){return'<div class="card kpi"><div class="label">'+t+'</div><div class="value">'+c(String(s))+"</div></div>"}function j(){const t=!!a.mode;pt(),k(),e("stKpis").innerHTML=H("الحالة",t?a.onAir===!1?"متوقف":"على الهواء":"لم يُضبط بعد")+H("المصدر",t?a.mode==="channel"?"قناتي":"فيديو محدد":"—")+H("آخر تعديل",a.updatedAt?_(a.updatedAt):"—")+H("الحدث الكبير",I(T())?"يعمل":"مُطفأ"),S(),e("stInfo").textContent=t?"آخر تحميل: "+_(K):"لم يُحفظ شيء بعد: الموقع يعمل الآن بالرقم المكتوب في القالب.";const s=w;e("stRecent").innerHTML=s.length?s.map(n=>{const i=n.id===a.videoId&&a.mode!=="channel";return'<div class="card st-rec"><img src="'+U(c(n.id))+'" alt="" loading="lazy"><div class="st-meta"><div>'+c(n.title||"بلا عنوان")+'</div><div class="st-sub"><code>'+c(n.id)+"</code> · "+c(_(n.at))+(i?" · <b>الحالي</b>":"")+'</div></div><button class="btn btn-sm" type="button" data-id="'+c(n.id)+'" data-title="'+c(n.title||"")+'">استخدام</button>'+(i?"":'<button class="btn btn-sm" type="button" data-del="'+c(n.id)+'">حذف</button>')+"</div>"}).join(""):'<div class="card empty">لا أرقام محفوظة بعد.</div>'}async function ht(){const t=y("stMode")==="channel"?"channel":"video",s=y("stAir")!=="off",n=D(e("stTitle").value,L),i=e("stPoster").value.trim(),l=parseVideoId(e("stVideo").value)||t==="channel"&&a.videoId||"",o=parseChannelId(e("stChannel").value)||t==="video"&&a.channelId||"",d=e("stMsg");if(t==="video"&&!l){d.textContent="الصق رابط بث صحيحاً من يوتيوب.";return}if(t==="channel"&&!o){d.textContent="أدخل معرّف قناة صحيحاً (يبدأ بـ UC).";return}if(i&&!st(i)){d.textContent="رابط الغلاف يجب أن يبدأ بـ https://";return}let r=w.slice();t==="video"&&(r=r.filter(b=>b.id!==l),r.unshift({id:l,title:n,at:Date.now()}),r=r.slice(0,Z));const f={mode:t,onAir:s,videoId:l,channelId:o,title:n,poster:i,recent:r,channels:p,updatedAt:q()};a.event&&(f.event=a.event);const h=e("stSave");h.disabled=!0,d.textContent="جارٍ الحفظ…";try{const b=await z(P(O(),f));a=Object.assign({},a,f,{updatedAt:new Date}),w=r.slice(),m=!1,j(),d.textContent=b.queued?"حُفظ على الجهاز، ويُرسل عند عودة الاتصال.":"تم الحفظ. يصل إلى صفحة البث خلال دقيقة.",g(s?"حُفظت إعدادات البث":"البث متوقف الآن")}catch(b){d.textContent="",g("تعذّر الحفظ: "+V(b),!0)}finally{h.disabled=!1}}async function ft(t){const s=t.dataset.del,n=w.find(l=>l.id===s)||{};if(!confirm("حذف «"+(n.title||"بلا عنوان")+"» ("+s+") من «آخر الأرقام المستخدمة»؟"))return;const i=w.filter(l=>l.id!==s);t.disabled=!0;try{const l=await z(P(O(),{recent:i},{merge:!0}));w=i,a=Object.assign({},a,{recent:i}),j(),g(l.queued?"حُذف على الجهاز، ويُرسل عند عودة الاتصال":"حُذف الرقم من القائمة")}catch(l){t.disabled=!1,g("تعذّر الحذف: "+V(l),!0)}}u.addEventListener("change",t=>{t.target.name==="stMode"&&A(),(t.target.name==="stMode"||t.target.name==="stAir")&&(m=!0)}),["stVideo","stChannel"].forEach(t=>e(t).addEventListener("input",()=>{m=!0,X()})),["stTitle","stPoster"].forEach(t=>e(t).addEventListener("input",()=>{m=!0})),e("stSave").addEventListener("click",ht),u.addEventListener("change",t=>{t.target.name==="stEvSrc"&&N()}),e("stEvLink").addEventListener("input",N),e("stEvOn").addEventListener("click",t=>$(!0,t.currentTarget)),e("stEvOff").addEventListener("click",t=>$(!1,t.currentTarget)),e("stEvSaveOnly").addEventListener("click",t=>$(null,t.currentTarget)),e("stChAdd").addEventListener("click",ot),e("stChCancel").addEventListener("click",()=>{M(),k(),e("stMsg").textContent=""}),e("stChList").addEventListener("click",t=>{const s=t.target.closest("button[data-ch]");if(!s)return;const n=+s.dataset.i,i=s.dataset.ch;if(i==="edit"){rt(n),k();return}if(i==="main"){dt(n,s);return}if(x>=0&&M(),i==="del"){if(!confirm("حذف القناة «"+(p[n].name||p[n].id)+`» من شريط القنوات؟

يُعتمد الحذف في الموقع بعد «حفظ».`))return;p.splice(n,1)}else{const l=i==="up"?n-1:n+1;if(l<0||l>=p.length)return;[p[n],p[l]]=[p[l],p[n]]}m=!0,k(),e("stMsg").textContent="اضغط «حفظ» لاعتماد التغيير."}),e("stReload").addEventListener("click",()=>{m=!1,B(!0)}),e("stRecent").addEventListener("click",t=>{const s=t.target.closest("button[data-del]");if(s){ft(s);return}const n=t.target.closest("button[data-id]");n&&(C("stMode","video"),e("stVideo").value=n.dataset.id,e("stTitle").value=n.dataset.title||"",m=!0,A(),e("stMsg").textContent="اضغط «حفظ» لاعتماده.",e("stSave").scrollIntoView({behavior:"smooth",block:"center"}))}),it=()=>B(!1),B(!1)}};
