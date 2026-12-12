/* ============================================================
   S24News — صفحة الفيديوهات /p/video-club.html — الإصدار 1.0
   ------------------------------------------------------------
   يُستدعى من داخل الصفحة الثابتة نفسها (بلوجر ← الصفحات ← video-club)،
   لا من القالب. كان الكود كله في القالب حتى 12 ديسمبر 2026.
   - يقرأ مقالات الوسم *V من خلاصة بلوجر، 12 في كل دفعة.
   - زر «مشاهدة المزيد» يجلب الدفعة التالية، ويختفي عند آخر دفعة.
   - التنسيق كله داخل الصفحة الثابتة في كتلة <style> (لا في s24-main.css)،
     فالصفحة مستقلة تماماً عن صفحة الوثائقيات.
   - لا علاقة له بـ docfilms.js: لكل صفحة ملفها.
   ============================================================ */
(function () {
    var VIDEO_LABEL = '*V';     // وسم مقالات الفيديو
    var POSTS_PER_PAGE = 12;    // عدد البطاقات في كل دفعة
    var PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23e0e0e0'/%3E%3C/svg%3E";

    // تهريب النص قبل وضعه في HTML (العنوان قد يحوي " أو < أو &)
    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function cardHTML(entry) {
        var title = esc(entry.title.$t);
        var alt = (entry.link || []).filter(function (l) { return l.rel === 'alternate'; })[0];
        var link = alt ? esc(alt.href) : '#';
        var img = entry.media$thumbnail
            ? esc(entry.media$thumbnail.url.replace(/\/s[0-9]+.*?\//, '/w400-h225-c/'))
            : PLACEHOLDER;
        return '<a href="' + link + '" class="sy-v-card">' +
            '<div class="sy-v-thumb"><img src="' + img + '" class="sy-v-img" loading="lazy" alt="' + title + '"/>' +
            '<div class="sy-play-icon-overlay"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div></div>' +
            '<div class="sy-v-content"><h3 class="sy-v-title">' + title + '</h3></div></a>';
    }

    function init() {
        var grid = document.getElementById('sy-video-grid');
        var btn = document.getElementById('sy-load-more-btn');
        if (!grid) return; // ليست صفحة الفيديوهات

        var startIndex = 1;
        var isLoading = false;

        function setBtn(busy) {
            if (!btn) return;
            btn.disabled = busy;
            btn.textContent = busy ? 'جاري التحميل...' : 'مشاهدة المزيد';
        }

        function fetchVideos() {
            if (isLoading) return;
            isLoading = true;
            setBtn(true);
            var url = '/feeds/posts/summary/-/' + encodeURIComponent(VIDEO_LABEL) +
                '?alt=json&max-results=' + POSTS_PER_PAGE + '&start-index=' + startIndex;

            fetch(url)
                .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
                .then(function (data) {
                    var entries = (data.feed && data.feed.entry) || [];
                    if (startIndex === 1) grid.innerHTML = '';
                    if (!entries.length) {
                        if (startIndex === 1) grid.innerHTML = '<div class="sy-vc-msg">لا توجد فيديوهات بعد.</div>';
                        if (btn) btn.style.display = 'none';
                        return;
                    }
                    grid.insertAdjacentHTML('beforeend', entries.map(cardHTML).join(''));
                    startIndex += POSTS_PER_PAGE;
                    if (entries.length < POSTS_PER_PAGE && btn) btn.style.display = 'none';
                })
                .catch(function () {
                    // فشل الجلب: يبقى الزر ظاهراً ليعيد القارئ المحاولة
                    if (startIndex === 1) grid.innerHTML = '<div class="sy-vc-msg">تعذّر تحميل الفيديوهات. اضغط «مشاهدة المزيد» للمحاولة مجدداً.</div>';
                })
                .then(function () { isLoading = false; setBtn(false); });
        }

        if (btn) btn.addEventListener('click', fetchVideos);
        fetchVideos();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
