/* ============================================================
   S24News — صفحة الأفلام الوثائقية /p/docfilms.html — الإصدار 1.0
   ------------------------------------------------------------
   يُستدعى من داخل الصفحة الثابتة نفسها (بلوجر ← الصفحات ← docfilms)،
   لا من القالب. كان الكود كله في القالب حتى 12 ديسمبر 2026.
   - يقرأ آخر 22 مقالة بالوسم *DF: أول 10 في السلايدر، والباقي في الشبكة.
   - السلايدر بمكتبة Swiper التي يحمّلها embeds.js حين يجد عنصر swiper في الصفحة؛
     ينتظرها هذا الملف حتى 10 ثوانٍ، وإن لم تصل تبقى الشرائح ظاهرة بلا تنقّل.
   - التنسيق كله داخل الصفحة الثابتة في كتلة <style> (لا في s24-main.css)،
     فالصفحة مستقلة تماماً عن صفحة الفيديوهات.
   - لا علاقة له بـ video-club.js: لكل صفحة ملفها.
   ============================================================ */
(function () {
    var LABEL_NAME = '*DF';   // وسم الأفلام الوثائقية
    var TOTAL = 22;           // عدد المقالات المجلوبة
    var SLIDER_COUNT = 10;    // كم منها في السلايدر
    var PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23e0e0e0'/%3E%3C/svg%3E";

    // تهريب النص قبل وضعه في HTML (العنوان قد يحوي " أو < أو &)
    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function parts(entry) {
        var alt = (entry.link || []).filter(function (l) { return l.rel === 'alternate'; })[0];
        return {
            title: esc(entry.title.$t),
            link: alt ? esc(alt.href) : '#',
            img: entry.media$thumbnail
                ? esc(entry.media$thumbnail.url.replace(/\/s[0-9]+.*?\//, '/w864-h486-c/'))
                : PLACEHOLDER
        };
    }

    function slideHTML(p) {
        return '<div class="swiper-slide rotator-slider__swiper-slide"><article class="rotator-slider__content">' +
            '<figure class="rotator-slider__main-figure main-figure"><img class="main-figure__img" src="' + p.img + '" alt="' + p.title + '" loading="lazy"></figure>' +
            '<a class="rotator-slider__link" href="' + p.link + '">' + p.title + '</a></article></div>';
    }

    function cardHTML(p) {
        return '<a href="' + p.link + '" class="sy-v-card"><div class="sy-v-thumb">' +
            '<img src="' + p.img + '" class="sy-v-img" loading="lazy" alt="' + p.title + '"/>' +
            '<div class="sy-play-icon-overlay"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div></div>' +
            '<div class="sy-v-content"><h3 class="sy-v-title">' + p.title + '</h3></div></a>';
    }

    // ينتظر مكتبة Swiper (يحمّلها embeds.js) ثم يشغّل السلايدر
    function startSwiper(tries) {
        if (window.Swiper) {
            new Swiper('.docSwiper', {
                effect: 'fade',
                fadeEffect: { crossFade: true },
                loop: true,
                pagination: {
                    el: '#doc-pagination',
                    clickable: true,
                    renderBullet: function (index, className) {
                        return '<span class="' + className + ' rotator-slider__button">' + (index + 1) + '</span>';
                    }
                }
            });
        } else if (tries < 50) {
            setTimeout(function () { startSwiper(tries + 1); }, 200); // 50 × 200ms = 10 ثوانٍ
        }
    }

    function init() {
        var sliderWrapper = document.getElementById('doc-slider-wrapper');
        var gridWrapper = document.getElementById('doc-grid-container');
        if (!sliderWrapper) return; // ليست صفحة الوثائقيات

        fetch('/feeds/posts/summary/-/' + encodeURIComponent(LABEL_NAME) + '?alt=json&max-results=' + TOTAL)
            .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
            .then(function (data) {
                var entries = (data.feed && data.feed.entry) || [];
                if (!entries.length) {
                    sliderWrapper.innerHTML = '<div class="sy-vc-msg">لا توجد أفلام وثائقية بعد.</div>';
                    return;
                }
                var items = entries.map(parts);
                sliderWrapper.innerHTML = items.slice(0, SLIDER_COUNT).map(slideHTML).join('');
                if (gridWrapper) gridWrapper.innerHTML = items.slice(SLIDER_COUNT).map(cardHTML).join('');
                startSwiper(0);
            })
            .catch(function () {
                sliderWrapper.innerHTML = '<div class="sy-vc-msg">تعذّر تحميل الأفلام. أعد تحميل الصفحة.</div>';
            });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
