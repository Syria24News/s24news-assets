/* ============================================================
   S24News — صندوق التغطيات المباشرة في الرئيسية (#s24-live-home)
   نُقل من القالب في 12 ديسمبر 2026 بلا تغيير في السلوك.
   يُحمَّل في الرئيسية فقط (داخل b:if data:view.isHomepage) بعد حاوية الصندوق.
   القراءات: مستند واحد coverage_groups/current عند فتح الصفحة،
   ومرة عند كل عودة إلى التبويب (visibilitychange).
   ============================================================ */
// تغطيات مباشرة (الرئيسية) — تظهر تلقائياً المجموعات التي فيها أخبار خلال آخر 24 ساعة
(function () {
    var FB_GSTATIC = 'https://www.gstatic.com/firebasejs/';
    var CONFIG = { apiKey: 'AIzaSyBD8sDOnDXtWnzLGbGZI-w45OqTKJ6M5KI', projectId: 's24n-views' };
    var WINDOW_MS = 24 * 60 * 60 * 1000; // نافذة التغطية النشطة: 24 ساعة
    function loadScript(src) {
        return new Promise(function (res, rej) {
            var s = document.createElement('script');
            s.src = src; s.onload = res; s.onerror = rej;
            document.head.appendChild(s);
        });
    }
    // القالب يحمّل Firebase 8.10.1 مسبقاً — يجب تحميل Firestore من نفس الإصدار تماماً
    function ensureFirestore() {
        var p = window.firebase ? Promise.resolve() : loadScript(FB_GSTATIC + '10.7.0/firebase-app-compat.js');
        return p.then(function () {
            if (firebase.firestore) return null;
            var ver = firebase.SDK_VERSION; // مثل 8.10.1 أو 10.7.0
            var file = parseInt(ver, 10) >= 9 ? 'firebase-firestore-compat.js' : 'firebase-firestore.js';
            return loadScript(FB_GSTATIC + ver + '/' + file);
        });
    }
    // نفس التطبيق المستقل المستخدم في صفحة lbs24n — لا يمسّ تهيئة Firebase الأخرى في القالب
    function getApp() {
        return firebase.apps.find(function (a) { return a.name === 's24-live'; }) ||
            firebase.initializeApp(CONFIG, 's24-live');
    }
    function render(groups, names) {
        var wrapper = document.getElementById('s24-live-home');
        if (!wrapper) return;
        var body = wrapper.querySelector('.live-card-body');
        var ids = Object.keys(groups).sort(function (a, b) {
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
            text.textContent = names[id] || groups[id].groupName || id;
            var arrow = document.createElement('span');
            arrow.className = 'live-event-arrow';
            arrow.textContent = '\u276F';
            row.appendChild(text);
            row.appendChild(arrow);
            body.appendChild(row);
        });
        wrapper.style.display = '';
    }
    // قراءة مستند واحد فقط (coverage_groups/current) بدل كل أخبار 24 ساعة
    // الحالات من لوحة التحكم: pinned يظهر دائماً، inactive/closed يختفي،
    // active يظهر إن وصله خبر خلال 24 ساعة ضمن التغطية الحالية (بعد since)
    function load() {
        var db = getApp().firestore();
        return db.collection('coverage_groups').doc('current').get().then(function (doc) {
            var d = doc.exists ? doc.data() : {};
            var names = d.groups || {}, statuses = d.statuses || {};
            var lastAt = d.lastAt || {}, starts = d.since || {};
            var cutoff = Date.now() - WINDOW_MS;
            var groups = {};
            Object.keys(names).forEach(function (id) {
                var st = statuses[id] || 'active';
                var last = Number(lastAt[id]) || 0;
                var start = Number(starts[id]) || 0;
                if (st === 'pinned' || (st === 'active' && last >= cutoff && last >= start)) {
                    groups[id] = { groupName: names[id] };
                }
            });
            render(groups, names);
        }).catch(function (e) {
            console.error('[S24 Live Home] تعذّر جلب التغطيات:', e);
        });
    }
    // يبدأ بعد اكتمال قراءة الصفحة، حين تكون ملفات Firebase المؤجّلة (defer) قد نُفّذت
    document.addEventListener('DOMContentLoaded', function () {
        ensureFirestore().then(function () {
            load();
            // تحديث عند العودة إلى التبويب (بدل كل 30 ثانية لتقليل القراءات)
            document.addEventListener('visibilitychange', function () {
                if (document.visibilityState === 'visible') load();
            });
        }).catch(function (e) {
            console.error('[S24 Live Home] تعذّر تحميل Firebase:', e);
        });
    });
})();
