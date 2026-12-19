/* ══════════════════════════════════════════════════════════════
   encyclopedia.js — سلوك نظام الموسوعة في Syria24News
   يُستدعى من ودجت HTML930 في القالب:
   <script defer='defer' src='https://syria24news.github.io/s24news-assets/encyclopedia.js'></script>

   يشمل: حساب العمر الحي، الإحالات المرجعية، خطوط الآيات المقتبسة، تصنيف مقالات الفيديو.
   الموسوعة القرآنية (نص السور، المشغّل، البحث، الخط، علامة القراءة) صارت موقعاً مستقلاً:
   quran.syria24.news — مستودع Syria24News/s24-quran (19 ديسمبر 2026).
   ══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded',function(){
  // تحميل خطوط المصحف فقط إن وُجدت آيات مقتبسة في الصفحة
  // (نص السور الكامل ومشغّل التلاوة انتقلا إلى quran.syria24.news — مستودع s24-quran)
  if(document.querySelector('.s24-ayah,.s24-ayah-block')){
    var qf=document.createElement('link');
    qf.rel='stylesheet';
    qf.href='https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Scheherazade+New:wght@400;500&family=Noto+Naskh+Arabic:wght@400;500&family=Lateef&display=swap';
    document.head.appendChild(qf);
  }
  function calcLiveAge(birthStr){
    var p=birthStr.split('-').map(Number);
    var birth=new Date(p[0],p[1]-1,p[2]);
    var today=new Date();
    var age=today.getFullYear()-birth.getFullYear();
    var had=(today.getMonth()>birth.getMonth())||
            (today.getMonth()===birth.getMonth()&&today.getDate()>=birth.getDate());
    if(!had)age--;
    return age;
  }
  document.querySelectorAll('.s24-live-age[data-birth]').forEach(function(el){
    var age=calcLiveAge(el.getAttribute('data-birth'));
    if(!isNaN(age))el.textContent=age;
  });

     /* ═══ الإحالات المرجعية المختصرة ═══
     الصيغة المختصرة في المقالة:
       داخل النص:  <sup class="s24-ref">1</sup>
       في القائمة: <li>نص المرجع</li> داخل <div class="s24-enc-refs"><ol>
     يُكمل هذا الكود الروابط تلقائياً: id لكل مرجع (بترتيبه)، وسهم العودة، ورابط [N] في النص.
     الصيغة الكاملة القديمة (id + رابط + سهم) تبقى تعمل ولا تُمس. */
  (function(){
    var body=document.querySelector('.s24-enc-body');
    if(!body)return;
    body.querySelectorAll('.s24-enc-refs ol > li').forEach(function(li,i){
      var n=i+1;
      if(!li.id)li.id='s24-ref-'+n;
      if(!li.querySelector('.s24-backref')){
        var back=document.createElement('a');
        back.className='s24-backref';
        back.setAttribute('href','#s24-src-'+n);
        back.textContent='↑';
        li.insertBefore(document.createTextNode(' '),li.firstChild);
        li.insertBefore(back,li.firstChild);
      }
    });
    var seen={};
    body.querySelectorAll('sup.s24-ref').forEach(function(sup){
      var m=sup.textContent.match(/\d+/);
      if(!m)return;
      var n=m[0];
      if(sup.querySelector('a')){seen[n]=true;return;}
      var a=document.createElement('a');
      a.setAttribute('href','#s24-ref-'+n);
      a.textContent='['+n+']';
      sup.textContent='';
      sup.appendChild(a);
      if(!seen[n]){sup.id='s24-src-'+n;seen[n]=true;}
    });
  })();

  var encVideo=document.querySelector('.s24-enc-video');
  if(encVideo){
    document.body.classList.add('s24-has-enc-video');
    document.body.classList.add('s24-video-article');
    encVideo.classList.add('separator','s24-lead-video-wrapper');
    var ifr=encVideo.querySelector('iframe');
    if(ifr && /youtube\.com\/embed/.test(ifr.getAttribute('src')||'')){
      ifr.classList.add('s24-lead-video-iframe');
    }
  }
});
