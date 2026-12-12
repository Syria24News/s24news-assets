/* ============================================================
   S24News — البحث الفوري (ajax-search-results) + صفحة نتائج البحث
   ملف خارجي — لا يُعدَّل داخل قالب بلوجر

   2.0 (12 ديسمبر 2026):
   - الترتيب من الأحدث إلى الأقدم في كل مكان: صفحة /search تُفتح دائماً
     بـ by-date=true (بلوجر يرتّب «حسب الصلة» افتراضياً، فتظهر أخبار قديمة أولاً)،
     وروابط «تحميل المزيد» تحمل by-date=true تلقائياً من بلوجر.
   - صيغ الكتابة العربية: الهمزة في أول الكلمة (ا/أ/إ)، التاء المربوطة (ة/ه)،
     الألف المقصورة (ى/ي)، بلا تشكيل؛ تُرسل كمجموعة بديلة واحدة (أ|ا) إلى بلوجر.
   - حدث input بدل keyup (اللصق والإملاء الصوتي والإكمال التلقائي).
   - رسالة عند الخطأ، و«لا توجد نتائج» إذا كانت كل النتائج من الموسوعة.
   - تهريب النصوص، والتنقل بالأسهم وEnter وEsc.
   ============================================================ */

(function () {
    var GLOSSARY_LABEL = 'الموسوعة';

    // حذف التشكيل والتطويل فقط، دون تغيير حروف ما كتبه القارئ
    function stripMarks(t) {
        return (t || '').replace(/[ً-ْٰٓ-ٕۖ-ۭـ]/g, '')
            .replace(/\s+/g, ' ').trim();
    }

    // صيغ الكلمة الواحدة؛ الصيغة التي كتبها القارئ أولاً
    function wordVariants(w) {
        var out = [];
        function add(v) { if (out.indexOf(v) < 0) out.push(v); }
        add(w);
        if (w.length < 3 || /[^؀-ۿ]/.test(w)) return out;
        var bases = [w];
        // الهمزة في أول الكلمة (احمد، الكتروني) أو بعد «ال» (الاسد)
        [0, 2].forEach(function (pos) {
            if (pos === 2 && !/^ال/.test(w)) return;
            if (!/[اأإآ]/.test(w.charAt(pos))) return;
            ['ا', 'أ', 'إ'].forEach(function (a) { bases.push(w.slice(0, pos) + a + w.slice(pos + 1)); });
        });
        bases.forEach(function (b) {
            add(b);
            var stem = b.slice(0, -1), last = b.slice(-1);
            if (last === 'ة') add(stem + 'ه'); else if (last === 'ه') add(stem + 'ة');
            if (last === 'ى') add(stem + 'ي'); else if (last === 'ي') add(stem + 'ى');
        });
        return out;
    }

    // نص البحث كما يُرسل إلى بلوجر: (احمد|أحمد|إحمد) الشرع
    function buildQuery(q) {
        q = stripMarks(q);
        if (/["()|]/.test(q)) return q; // القارئ كتب صيغة بحث خاصة بنفسه
        return q.split(' ').map(function (w) {
            var v = wordVariants(w);
            return v.length > 1 ? '(' + v.join('|') + ')' : w;
        }).join(' ');
    }

    // إظهار النص للقارئ كما كتبه: (احمد|أحمد) الشرع ← احمد الشرع
    function displayQuery(q) {
        return (q || '').replace(/\(([^()|]+)\|[^()]*\)/g, '$1');
    }

    function searchUrl(q) {
        return '/search?q=' + encodeURIComponent(buildQuery(q)) + '&by-date=true';
    }

    function esc(t) {
        return String(t).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    // ---------- صفحة نتائج البحث ----------
    if (location.pathname === '/search') {
        var params = new URLSearchParams(location.search);
        var pageQ = params.get('q');
        if (pageQ && params.get('by-date') !== 'true' && !params.has('updated-max')) {
            // دخول من خارج نموذج البحث (Google، رابط قديم): أعد الفتح مرتباً من الأحدث
            location.replace(searchUrl(displayQuery(pageQ)));
            return;
        }
        if (pageQ) {
            var showQ = displayQuery(pageQ);
            document.title = displayQuery(document.title);
            document.addEventListener('DOMContentLoaded', function () {
                document.querySelectorAll('.search-query-text').forEach(function (el) { el.textContent = showQ; });
            });
        }
    }

    // ---------- البحث الفوري ----------
    function initSearch() {
        document.querySelectorAll("input[name='q']").forEach(function (input) {
            var resultsBox = document.createElement('div');
            resultsBox.className = 'ajax-search-results';
            if (input.parentNode) {
                input.parentNode.style.position = 'relative';
                input.parentNode.appendChild(resultsBox);
            }

            var typingTimer;
            var searchRequestId = 0;
            var activeIndex = -1;

            function hideBox() { resultsBox.style.display = 'none'; activeIndex = -1; }

            function runSearch() {
                clearTimeout(typingTimer);
                var query = stripMarks(input.value);
                if (query.length < 2) { hideBox(); searchRequestId++; return; }

                typingTimer = setTimeout(function () {
                    var currentRequestId = ++searchRequestId;
                    resultsBox.style.display = 'block';
                    resultsBox.innerHTML = '<div class="ajax-loading">...</div>';
                    activeIndex = -1;

                    fetch('/feeds/posts/summary?alt=json&max-results=12&orderby=published&q=' + encodeURIComponent(buildQuery(query)))
                    .then(function (res) { if (!res.ok) throw new Error(res.status); return res.json(); })
                    .then(function (data) {
                        if (currentRequestId !== searchRequestId) return;
                        var entries = ((data.feed && data.feed.entry) || []).filter(function (entry) {
                            return !(entry.category || []).some(function (cat) { return cat.term === GLOSSARY_LABEL; });
                        });
                        // من الأحدث إلى الأقدم مهما كان ترتيب الاستجابة
                        entries.sort(function (a, b) { return new Date(b.published.$t) - new Date(a.published.$t); });
                        if (!entries.length) {
                            resultsBox.innerHTML = '<div class="ajax-no-result">لا توجد نتائج</div>';
                            return;
                        }
                        var html = entries.slice(0, 4).map(function (entry) {
                            var link = (entry.link.find(function (l) { return l.rel == 'alternate'; }) || {}).href || '#';
                            var img = entry.media$thumbnail ? entry.media$thumbnail.url.replace('s72-c', 's100-c') : "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'%3E%3Crect width='60' height='60' fill='%23e0e0e0'/%3E%3C/svg%3E";
                            return '<a href="' + esc(link) + '" class="ajax-result-item">' +
                                '<img src="' + esc(img) + '" class="ajax-result-img" loading="lazy" alt="">' +
                                '<div class="ajax-result-info"><span class="ajax-result-title">' + esc(entry.title.$t) + '</span></div></a>';
                        }).join('');
                        html += '<a href="' + esc(searchUrl(query)) + '" class="ajax-view-all">عرض كافة النتائج لـ "' + esc(query) + '"</a>';
                        resultsBox.innerHTML = html;
                    })
                    .catch(function () {
                        if (currentRequestId !== searchRequestId) return;
                        resultsBox.innerHTML = '<div class="ajax-no-result">تعذّر البحث الآن، حاول مرة أخرى</div>';
                    });
                }, 300);
            }

            input.addEventListener('input', runSearch);

            // الأسهم وEnter وEsc داخل القائمة
            input.addEventListener('keydown', function (e) {
                var links = resultsBox.style.display === 'block' ? resultsBox.querySelectorAll('a') : [];
                if (e.key === 'Escape') { hideBox(); return; }
                if (!links.length) return;
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    activeIndex = e.key === 'ArrowDown' ? Math.min(activeIndex + 1, links.length - 1) : Math.max(activeIndex - 1, -1);
                    links.forEach(function (a, i) { a.classList.toggle('is-active', i === activeIndex); });
                    if (activeIndex > -1) links[activeIndex].scrollIntoView({ block: 'nearest' });
                } else if (e.key === 'Enter' && activeIndex > -1) {
                    e.preventDefault();
                    location.href = links[activeIndex].href;
                }
            });

            // زر البحث وEnter: صفحة النتائج مرتبة من الأحدث، مع صيغ الكتابة
            var form = input.form;
            if (form && !form.s24SearchBound && /\/search\/?$/.test(form.getAttribute('action') || '')) {
                form.s24SearchBound = true;
                form.addEventListener('submit', function (e) {
                    var q = stripMarks(input.value);
                    if (!q) return;
                    e.preventDefault();
                    window.open(searchUrl(q), form.getAttribute('target') || '_self');
                });
            }

            // إخفاء عند النقر في الخارج
            document.addEventListener('click', function (e) {
                if (e.target !== input && !resultsBox.contains(e.target)) hideBox();
            });
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSearch);
    else initSearch();
})();
