/* ============================================================
   S24News — قسم الفيديو في الصفحة الرئيسية (rt-video-track)
   بطاقات عمودية 9:16 بنمط "RT Online": تمرير أفقي باللمس،
   أسهم خضراء ونقاط، وعدد المشاهدات تحت كل بطاقة.
   يعرض فقط المنشورات التي فيها فيديو يعمل في صفحة الشورتس
   (يوتيوب أو فيديو بلوجر) حتى لا تُحوّل البطاقة إلى المقالة.
   ملف خارجي — لا يُعدَّل داخل قالب بلوجر
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
    // 14 ديسمبر 2026: الشريط يقرأ وسم الفيديو العمودي *SH (بطاقاته 9:16 وتفتح في الشورتس)
    var VIDEO_LABEL = "*SH";
    var FETCH_COUNT = 25;   /* نجلب أكثر ثم نستبعد ما لا فيديو فيه */
    var SHOW_COUNT = 10;    /* مثل RT Online: عشر بطاقات */

    var track = document.getElementById('rt-video-track');
    var dotsContainer = document.getElementById('rt-dots-container');
    var btnLeft = document.getElementById('rt-btn-left');
    var btnRight = document.getElementById('rt-btn-right');
    if (!track) return;

    var wrapper = track.closest('.play-slider__wrapper');
    if (wrapper) wrapper.classList.add('s24-reels');

    if (btnLeft) btnLeft.setAttribute('aria-label', 'الفيديو التالي');
    if (btnRight) btnRight.setAttribute('aria-label', 'الفيديو السابق');

    var EYE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>';
    var PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.14v13.72L19 12z"/></svg>';

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    /* نفس شروط shorts.js: يوتيوب أو فيديو بلوجر أو ملف mp4 */
    function hasPlayableVideo(entry) {
        var c = (entry.content && entry.content.$t) || '';
        return /(?:youtube\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)[a-zA-Z0-9_-]{6,}/.test(c) ||
            /blogger\.com\/video\.g\?token=/.test(c) ||
            /<video[\s>]|\.mp4/i.test(c);
    }

    function viewsKeyFromUrl(url) {
        try {
            var u = new URL(url, location.href);
            return (window.S24Util && window.S24Util.viewsKey) ? window.S24Util.viewsKey(u.pathname) : '';
        } catch (e) { return ''; }
    }

    function loadViews(el) {
        var key = viewsKeyFromUrl(el.getAttribute('data-url'));
        try {
            if (!key || typeof firebase === 'undefined' || !firebase.database) return;
            if (!firebase.apps.length) {
                if (!window.S24_FIREBASE_CONFIG) return;
                firebase.initializeApp(window.S24_FIREBASE_CONFIG);
            }
            firebase.database().ref('views/' + key).once('value').then(function (s) {
                var n = s.val() || 0;
                el.querySelector('.s24-reels-views__n').textContent = n;
                el.classList.add('is-ready');
            }).catch(function () {});
        } catch (e) {}
    }

    function createCardHTML(entry) {
        var title = esc(entry.title.$t);
        var alt = entry.link.filter(function (l) { return l.rel === 'alternate'; })[0];
        var link = alt ? alt.href : '#';
        var m = (entry.id.$t || '').match(/post-(\d+)/);
        var shortsLink = m ? '/p/shorts.html?id=' + m[1] : link;
        var img = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 16'%3E%3Crect width='9' height='16' fill='%23e0e0e0'/%3E%3C/svg%3E";
        if (entry.media$thumbnail) {
            img = entry.media$thumbnail.url.replace(/\/s[0-9]+.*?\//, '/w360-h640-c-rw/');
        }
        return '<a href="' + shortsLink + '" class="rt-video-card">' +
            '<div class="rt-video-thumb-box">' +
                '<img src="' + img + '" alt="' + title + '" loading="lazy">' +
                '<span class="s24-reels-play">' + PLAY_SVG + '</span>' +
            '</div>' +
            '<h4 class="rt-video-title">' + title + '</h4>' +
            '<span class="s24-reels-views" data-url="' + esc(link) + '">' + EYE_SVG +
                '<span class="s24-reels-views__n"></span></span>' +
        '</a>';
    }

    /* ---------- التمرير والأسهم والنقاط ---------- */
    function step() {
        var c = track.querySelector('.rt-video-card');
        if (!c) return track.clientWidth;
        var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return c.offsetWidth + gap;
    }
    function pos() { return Math.abs(track.scrollLeft); }          /* RTL: القيمة سالبة في المتصفحات الحديثة */
    function maxPos() { return Math.max(0, track.scrollWidth - track.clientWidth); }
    function pageCount() { return Math.max(1, Math.round(maxPos() / step()) + 1); }
    function goTo(i) {
        var target = Math.min(i * step(), maxPos());
        track.scrollTo({ left: -target, behavior: 'smooth' });
    }
    function current() { return Math.min(pageCount() - 1, Math.round(pos() / step())); }

    function buildDots() {
        if (!dotsContainer) return;
        var n = pageCount();
        if (dotsContainer.children.length === n) return;
        dotsContainer.innerHTML = '';
        for (var i = 0; i < n; i++) {
            var d = document.createElement('button');
            d.type = 'button';
            d.className = 'play-slider__dot-button';
            d.setAttribute('aria-label', 'الانتقال إلى الفيديو ' + (i + 1));
            d.onclick = (function (k) { return function () { goTo(k); }; })(i);
            dotsContainer.appendChild(d);
        }
    }
    function updateDots() {
        if (!dotsContainer) return;
        var cur = current();
        for (var i = 0; i < dotsContainer.children.length; i++) {
            dotsContainer.children[i].classList.toggle('active', i === cur);
        }
    }

    if (btnLeft) btnLeft.addEventListener('click', function () {       /* التالي */
        var c = current();
        goTo(c >= pageCount() - 1 ? 0 : c + 1);
    });
    if (btnRight) btnRight.addEventListener('click', function () {     /* السابق */
        var c = current();
        goTo(c <= 0 ? pageCount() - 1 : c - 1);
    });

    var raf = 0;
    track.addEventListener('scroll', function () {
        if (raf) return;
        raf = requestAnimationFrame(function () { raf = 0; updateDots(); });
    }, { passive: true });
    window.addEventListener('resize', function () { buildDots(); updateDots(); });

    /* ---------- الجلب ---------- */
    fetch('/feeds/posts/default/-/' + encodeURIComponent(VIDEO_LABEL) + '?alt=json&orderby=published&max-results=' + FETCH_COUNT)
        .then(function (res) { return res.json(); })
        .then(function (data) {
            var entries = (data.feed && data.feed.entry) || [];
            var list = entries.filter(hasPlayableVideo).slice(0, SHOW_COUNT);
            if (!list.length) {
                track.innerHTML = '<div class="s24-reels-empty">لا توجد فيديوهات</div>';
                if (dotsContainer) dotsContainer.innerHTML = '';
                return;
            }
            track.innerHTML = list.map(createCardHTML).join('');
            track.scrollLeft = 0;
            buildDots();
            updateDots();
            var views = track.querySelectorAll('.s24-reels-views');
            for (var i = 0; i < views.length; i++) loadViews(views[i]);
        })
        .catch(function () {});
});
