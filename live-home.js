/* ============================================================
   S24News — صندوق التغطيات المباشرة في الرئيسية (#s24-live-home)
   يُحمَّل في الرئيسية فقط (داخل b:if data:view.isHomepage) بعد حاوية الصندوق.

   الإصدار 2.0 — 12 ديسمبر 2026: القراءة عبر S24Feed بدل Firestore SDK
   - قبلها: قراءة مستند عند كل فتح للرئيسية، وقراءة أخرى عند كل عودة إلى التبويب بلا حد،
     مع تحميل مكتبة Firestore كاملة في كل زيارة.
   - الآن: المستند coverage_groups/current مخبّأ على جهاز الزائر بالمفتاح نفسه الذي يستعمله
     live-player.js (s24_live_cov_groups)، فالصندوقان يتشاركان قراءة واحدة.
     الحد الأقصى: قراءة واحدة لكل زائر كل 5 دقائق مهما فتح الرئيسية أو عاد إلى التبويب.
   - لا تُحمَّل مكتبة Firebase لهذا الصندوق إطلاقاً (S24Feed يقرأ عبر REST).
   - طريق العودة إلى السرعة الكاملة: window.S24_SPEED = 'full' في config.js ← الكاش دقيقة واحدة.
   منطق الظهور كما كان: pinned يظهر دائماً، inactive/closed يختفي، active يظهر إن وصله خبر
   خلال 24 ساعة ضمن التغطية الحالية (بعد since).
   ============================================================ */
(function () {
    var WINDOW_MS = 24 * 60 * 60 * 1000;   // نافذة التغطية النشطة: 24 ساعة
    var TTL = window.S24_SPEED === 'full' ? 60 * 1000 : 5 * 60 * 1000;
    var CACHE_KEY = 's24_live_cov_groups'; // مشترك مع live-player.js — لا يُغيَّر في أحدهما دون الآخر

    function render(d) {
        var wrapper = document.getElementById('s24-live-home');
        if (!wrapper) return;
        var body = wrapper.querySelector('.live-card-body');
        var names = d.groups || {}, statuses = d.statuses || {};
        var lastAt = d.lastAt || {}, starts = d.since || {};
        var cutoff = Date.now() - WINDOW_MS;
        var ids = Object.keys(names).filter(function (id) {
            var st = statuses[id] || 'active';
            var last = Number(lastAt[id]) || 0;
            var start = Number(starts[id]) || 0;
            return st === 'pinned' || (st === 'active' && last >= cutoff && last >= start);
        }).sort(function (a, b) {
            return parseInt(a.slice(2), 10) - parseInt(b.slice(2), 10);
        });
        // لا توجد تغطية نشطة: يبقى الصندوق مخفياً
        if (!ids.length) { wrapper.style.display = 'none'; return; }
        body.innerHTML = '';
        ids.forEach(function (id) {
            var row = document.createElement('a');
            row.className = 'live-event-row';
            row.href = '/p/lbs24n.html?tab=' + id;
            var text = document.createElement('span');
            text.className = 'live-event-text';
            text.textContent = names[id] || id;
            var arrow = document.createElement('span');
            arrow.className = 'live-event-arrow';
            arrow.textContent = '❯';
            row.appendChild(text);
            row.appendChild(arrow);
            body.appendChild(row);
        });
        wrapper.style.display = '';
    }

    function load() {
        if (document.hidden || !window.S24Feed) return;
        // من الكاش إن كان أحدث من TTL، وإلا قراءة واحدة (والطلبات المتزامنة تُدمج في طلب واحد)
        window.S24Feed.get('coverage_groups/current', { key: CACHE_KEY, ttl: TTL }).then(function (d) {
            if (d) render(d);   // null = تعذّر الجلب: يبقى الصندوق على حاله
        });
    }

    // الملف مؤجَّل (defer) ويأتي بعد utils.js، فالحاوية وS24Feed جاهزان هنا
    load();
    // عند العودة إلى التبويب: لا قراءة جديدة إلا إن انتهى عمر الكاش
    document.addEventListener('visibilitychange', load);
})();
