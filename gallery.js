/* ============================================================
   S24News — نظام معرض الصور الذكي (Swiper Gallery) — الإصدار 3.2
   ملف خارجي — لا يُعدَّل داخل قالب بلوجر

   ما الجديد في 2.0 (29 أكتوبر 2026):
   1. تحجيم الصور يفهم صيغة بلوجر الحالية (s16000-rw) — كانت المصغّرات
      150px تحمّل الصورة الأصلية كاملة لأن التعبير القديم لا يطابقها
   2. الشريحة الكبيرة بلا قص من الخادم (w1200-rw)، والعرض بـ contain:
      الصورة العمودية تظهر كاملة على خلفية داكنة بدل قص رأسها وقدميها
   3. تعليق الصورة وحقوق المصوّر (tr-caption) يظهران أسفل الشريحة
   4. لا يُسحب إلى المعرض عنصرٌ فيه صورة ونص حقيقي معاً (كان النص يختفي)
   5. إن تعذّر تحميل Swiper خلال 10 ثوانٍ تظهر الصور عادية بدل اختفائها
   6. الشريحة الأولى في المعرض القائد تُحمَّل فوراً (تحسين LCP)
   7. نص بديل صحيح ومُهرَّب للصور، وتنقّل بأسهم لوحة المفاتيح
   2.1: المصغّرات بنسبة الصورة 16:9 وبدقة مضاعفة (300×169) — القص القديم 3:2 كان
        يقطع شعار 24SN فيبقى منه «2»؛ وفراغ 10px عند طرفي الشريط؛ وتوسيط المصغّرات
        حين لا تملأ الشريط
   2.2: سطر «بلا معرض» في المقالة يمنع بناء المعرض فيها (عكس «منطقة الألبوم»):
        يُكتب سطراً وحده في أي مكان من المقالة، فيُخفى عن القارئ وتبقى الصور عادية.
        أو في عرض HTML: أي عنصر بالصنف no-gallery
   2.3 (1 نوفمبر 2026): حاوية الإعلان .s24-ad (ads.js) لا تُفحص ولا تُسحب إلى المعرض —
        إعلان صورة بلا نص كان سيُعدّ صورة من صور المقالة
   3.0 (5 ديسمبر 2026):
        - صنف الحاوية الجديد sn-album-source، والقديم rt-album-source مدعوم دائماً (مقالات منشورة)
        - المصغّرات تبدأ من اليمين مهما قلّ عددها؛ طرفا الشريط 10px في المعرض القائد و0 داخل النص
        - عدّاد مخصّص: رقم الصورة الحالية كبير، بلا أي كلمة
        - شريط امتلاء أسفل المصغّرات (من اليمين إلى اليسار)
        - صورة واحدة: إطارها فقط بلا أسهم ولا عدّاد ولا مصغّرات
        - صور التحميل الكسول (data:image) يُؤخذ رابطها من <a href>
        - زاوية السحب 40° كي لا يقلّب التمريرُ العمودي الصور، ووصف عربي لكل مصغّرة (aria-label)
   3.1 (5 ديسمبر 2026):
        - شريط التقدم انتقل إلى داخل الصورة الكبيرة (فوق حافتها السفلية)
        - شارة «معرض صور» مع العدد على بطاقات الأخبار، من galleries.json (القسم 4)
   3.2 (5 ديسمبر 2026): صورة الغلاف تدخل المعرض القائد شريحةً أولى — كانت تختفي من الصفحة كلها
        حين تُرفع الصور متتالية في أول المقالة
        ⚠️ أي تغيير في قواعد الكشف يُنقل إلى .github/scripts/galleries.mjs
   كل التنسيق في s24-main.css (قسم S24News Swiper Gallery System) — لا يُحقن CSS من هنا
   ============================================================ */

/* ---------- أدوات مشتركة ---------- */

// 🏷️ محدِّد حاويات المصدر: الصنف الجديد والقديم معاً — لا يُحذف القديم، فالمقالات المنشورة به باقية.
//    الصنفان مذكوران أيضاً في: embeds.js و ads.js و sliders-postbody.js و s24-main.css
var S24_ALBUM_SEL = '.sn-album-source, .rt-album-source';

// 🔗 صور التحميل الكسول: src بديل مؤقت (data:image) والرابط الحقيقي في <a href> المحيط.
//    تعمل فور تحميل الملف (defer) أي قبل أحداث DOMContentLoaded، لأن القالب يحذف href من روابط الصور فيها
(function s24RestoreLazySrc() {
    document.querySelectorAll('body.item-page [id^="post-body-"] a > img').forEach(function(img) {
        var src = img.getAttribute('data-src') || img.getAttribute('src') || '';
        if (src && src.indexOf('data:image/') !== 0) return;
        var href = img.parentNode.getAttribute('href') || '';
        if (/googleusercontent\.com|bp\.blogspot\.com|\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(href)) {
            img.setAttribute('src', href);
            img.removeAttribute('data-src');
        }
    });
})();

// 🔑 مفتاح الصورة: يميّز الصورة نفسها مهما اختلف حجمها في الرابط (لمقارنة الغلاف بصور المعرض)
function s24ImgKey(src) {
    src = src || '';
    var m = src.match(/AVvXsE[\w-]+/);
    return m ? m[0] : src.split('?')[0].split('/').pop();
}

// 📝 طول النص الحقيقي في العنصر — بلا تعليقات الصور (tr-caption) وبلا السكربتات والأنماط،
//    لأن التعليق جزء من الصورة نفسها، لا كتابة تُنهي المعرض
function s24RealTextLen(el) {
    if (!el || el.tagName === 'IMG') return 0;
    var hasJunk = el.querySelector && el.querySelector('.tr-caption, script, style');
    if (!hasJunk) return (el.textContent || '').trim().length;
    var clone = el.cloneNode(true);
    clone.querySelectorAll('.tr-caption, script, style').forEach(function(n) { n.remove(); });
    return (clone.textContent || '').trim().length;
}

// 🖼️ تغيير حجم صورة بلوجر من الرابط نفسه — يدعم الصيغتين:
//    المسار: .../s16000-rw/name.jpg  أو  .../w640-h360/name.jpg
//    اللاحقة: ...=s1600  أو  ...=w640-h360-rw
//    إن لم يُعرف الحجم في الرابط يبقى كما هو
function s24ResizeBlogger(src, size) {
    var pathRe = /\/[swh]\d+(?:-[\w-]*)?\/(?=[^\/]+$)/;
    if (pathRe.test(src)) return src.replace(pathRe, '/' + size + '/');
    var suffixRe = /=[swh]\d+[^\/?#]*$/;
    if (suffixRe.test(src)) return src.replace(suffixRe, '=' + size);
    return src;
}

// 🛡️ تهريب النص قبل وضعه داخل HTML (النص البديل والتعليق قد يحويان " أو <)
function s24EscAttr(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
        .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* ---------- 0. منع المعرض في مقالة بعينها ---------- */

// 🚫 هل طلب الكاتب «بلا معرض»؟ — سطر وحده نصه «بلا معرض» (تُتجاهل الرموز والإيموجي حوله)،
//    أو أي عنصر بالصنف no-gallery. يُخفى السطر عن القارئ، ويُعلَّم الجسم بـ s24-no-gallery
//    فلا يُبنى معرض، وأي حاوية ألبوم قديمة مكتوبة يدوياً تظهر صورها عادية
function s24NoGalleryRequested(postBody) {
    if (document.body.classList.contains('s24-no-gallery')) return true; // فُحص مسبقاً
    var NO_GALLERY_TEXT = 'بلا معرض';
    var found = false;

    if (postBody.querySelector('.no-gallery')) found = true;

    postBody.querySelectorAll('p, div, span, b, strong, h2, h3, h4').forEach(function(el) {
        if (el.children.length > 1) return; // السطر المقصود قصير بسيط، لا كتلة فيها عناصر كثيرة
        var t = (el.textContent || '').replace(/[^\u0600-\u06FF\s]/g, '').replace(/\s+/g, ' ').trim();
        if (t === NO_GALLERY_TEXT) {
            el.style.setProperty('display', 'none', 'important');
            found = true;
        }
    });

    if (found) {
        document.body.classList.add('s24-no-gallery');
        postBody.querySelectorAll(S24_ALBUM_SEL).forEach(function(s) { s.classList.add('s24-album-fallback'); });
    }
    return found;
}

/* ---------- 1. بناء حاوية المصدر ---------- */

// يبني تلقائياً حاوية "sn-album-source" — إما من النص المرجعي "📷 منطقة الألبوم" (وضع يدوي، له الأولوية دائماً إن وُجد)
// أو تلقائياً بالكشف عن أي تتابع كافٍ من الصور الحقيقية دون كتابة أي شيء في المقال (وضع تلقائي)
// وفي كل الحالات (بما فيها وجود حاوية قديمة مبنية يدوياً من قبل) يُفحص إخفاء الغلاف بشكل مستقل عبر s24HideCoverIfGalleryIsLead
function s24AutoWrapAlbumFromMarker() {
    if (!document.body.classList.contains('item-page')) return;
    var postBody = document.querySelector('[id^="post-body-"]');
    if (!postBody) return;

    if (s24NoGalleryRequested(postBody)) return; // الكاتب طلب «بلا معرض» في هذه المقالة

    var existingSource = postBody.querySelector(S24_ALBUM_SEL);
    if (existingSource) {
        // الحاوية موجودة مسبقاً (مقال قديم مبني يدوياً، أو تشغيل سابق) — لا تُبنى من جديد،
        // لكن إخفاء الغلاف يُفحص بشكل مستقل
        s24HideCoverIfGalleryIsLead(postBody, existingSource);
        return;
    }

    var MIN_AUTO_GALLERY_IMAGES = 2; // الحد الأدنى لعدد الصور المتتالية ليُعتبر "معرضاً" تلقائياً
    var MARKER_TEXT = 'منطقة الألبوم';
    var MARKER_MAX_LEN = 60; // سطر الماركر قصير؛ عنصر أطول من هذا فيه كتابة حقيقية فلا يُخفى كله

    // تفكيك غلاف <div dir="rtl"> الذي يضع كل الفقرات والصور بداخله كعنصر واحد،
    // حتى تصبح الصور عناصر مباشرة قابلة للفحص بدل أن تكون مدفونة بداخله
    function s24FlattenRtlWrapper(list) {
        var out = [];
        list.forEach(function(el) {
            if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
            if (el.classList.contains('s24-ad')) return; // حاوية إعلان (ads.js) ليست من صور المقالة
            var isPlainRtlWrapper = el.tagName === 'DIV' && el.getAttribute('dir') === 'rtl' &&
                !el.classList.contains('separator') && !el.matches(S24_ALBUM_SEL);
            if (isPlainRtlWrapper) {
                out = out.concat(Array.from(el.children));
            } else {
                out.push(el);
            }
        });
        return out;
    }
    var children = s24FlattenRtlWrapper(Array.from(postBody.children));

    // معرّف صورة الغلاف الكبيرة (إن وُجدت) — يُتجاهل عند العدّ لمنع ظهور نفس الصورة مرتين
    var coverEl = postBody.querySelector('.s24-cover-injected');
    var coverId = coverEl ? s24ImgKey(coverEl.getAttribute('data-cover-src')) : null;
    function isCoverImg(img) {
        return !!(coverId && img && s24ImgKey(img.getAttribute('src')) === coverId);
    }

    var markerIndex = children.findIndex(function(el) {
        var t = (el.textContent || '').trim();
        return t.indexOf(MARKER_TEXT) > -1 && t.length <= MARKER_MAX_LEN;
    });

    var startIndex = -1;
    var markerEl = null;

    if (markerIndex !== -1) {
        // ✅ الوضع اليدوي: النص المرجعي موجود، فله الأولوية دائماً
        startIndex = markerIndex + 1;
        markerEl = children[markerIndex];
    } else {
        // الوضع التلقائي: أول تتابع كافٍ من الصور الحقيقية (غير صورة الغلاف المكررة)
        var runStart = -1, runCount = 0;
        for (var i = 0; i < children.length; i++) {
            var el = children[i];
            var img = el.tagName === 'IMG' ? el : el.querySelector('img');
            var textLen = s24RealTextLen(el);

            if (img && !isCoverImg(img) && textLen === 0) {
                if (runStart === -1) runStart = i;
                runCount++;
            } else if (textLen > 0) {
                if (runCount >= MIN_AUTO_GALLERY_IMAGES) break; // معرض كافٍ قبل هذا النص
                runStart = -1; runCount = 0; // نص حقيقي بلا معرض كافٍ قبله: صفّر التتابع
            }
            // عنصر فارغ تماماً، أو صورة الغلاف المكررة: لا يكسر التتابع
        }
        if (runCount < MIN_AUTO_GALLERY_IMAGES) return;
        startIndex = runStart;
    }

    // مدّ نقطة البداية للخلف لتشمل العناصر الفارغة التي تسبق أول صورة (كانت تسبب فراغاً بصرياً)
    var wrapStart = startIndex;
    while (wrapStart > 0) {
        var prevEl = children[wrapStart - 1];
        if (prevEl === coverEl) break; // لا نتجاوز الغلاف المُحقن نفسه
        var prevImg = prevEl.tagName === 'IMG' ? prevEl : prevEl.querySelector('img');
        if (prevImg && !isCoverImg(prevImg)) break; // صورة حقيقية أخرى
        if (s24RealTextLen(prevEl) > 0) break;      // نص حقيقي
        wrapStart--;
    }

    var collected = [];
    var MAX_LOOKAHEAD = 200;

    for (var j = wrapStart; j < children.length && collected.length < MAX_LOOKAHEAD; j++) {
        var node = children[j];
        var nImg = node.tagName === 'IMG' ? node : node.querySelector('img');
        var nText = s24RealTextLen(node);

        // 🔧 عنصر فيه نص حقيقي (حتى لو فيه صورة) = انتهى المعرض — لا يُسحب أبداً،
        //    وإلا اختفت كتابته داخل الحاوية المخفية
        if (nText > 0) break;
        if (nImg && isCoverImg(nImg)) { continue; } // صورة الغلاف المكررة: لا تُسحب كشريحة
        collected.push(node); // صورة (مع تعليقها إن وُجد) أو عنصر فارغ تماماً
    }

    // لا معرض بلا صورة واحدة على الأقل (قد يكون كل ما جُمع عناصر فارغة)
    if (!collected.some(function(n) { return n.tagName === 'IMG' || n.querySelector('img'); })) return;

    var wrapper = document.createElement('div');
    wrapper.className = 'sn-album-source';
    collected[0].parentNode.insertBefore(wrapper, collected[0]);
    collected.forEach(function(n) { wrapper.appendChild(n); });

    if (markerEl) markerEl.style.display = 'none'; // إخفاء سطر التعليمات عن القارئ (وضع يدوي فقط)

    s24HideCoverIfGalleryIsLead(postBody, wrapper);
}

/* ---------- 2. هل المعرض قائد المقال؟ ---------- */

// يفحص: هل تسبق حاوية المعرض صورةُ الغلاف الثابتة مباشرة بلا أي محتوى حقيقي بينهما؟
// لو نعم، فالمقال يبدأ بالمعرض، فيُخفى الغلاف ليحل المعرض محله (بلا تكرار الصورة)
function s24HideCoverIfGalleryIsLead(postBody, galleryEl) {
    var coverEl = postBody.querySelector('.s24-cover-injected');
    if (!coverEl || !galleryEl) return;

    var coverId = s24ImgKey(coverEl.getAttribute('data-cover-src'));
    function isCoverImg(img) {
        return !!(coverId && img && s24ImgKey(img.getAttribute('src')) === coverId);
    }

    var node = galleryEl.previousElementSibling;
    var guard = 0;
    while (node && guard < 30) {
        if (node === coverEl) { // وصلنا للغلاف بلا أي محتوى حقيقي بينهما
            coverEl.style.setProperty('display', 'none', 'important');
            galleryEl.classList.add('s24-lead-source'); // علامة محلية: هذا المعرض بالذات هو القائد
            s24KeepCoverInLeadGallery(postBody, galleryEl, coverEl, isCoverImg);
            return;
        }
        if (node.tagName === 'SCRIPT' || node.tagName === 'STYLE') { // السكربتات الفاصلة ليست محتوى
            node = node.previousElementSibling;
            guard++;
            continue;
        }
        var img = node.tagName === 'IMG' ? node : node.querySelector('img');
        var isHiddenAlready = !!(node.style && node.style.display === 'none'); // مخفي أصلاً — لا يُحتسب
        if (!isHiddenAlready && ((img && !isCoverImg(img)) || (!img && s24RealTextLen(node) > 0))) {
            return; // محتوى حقيقي قبل المعرض — لا نُخفي الغلاف
        }
        node = node.previousElementSibling;
        guard++;
    }
}

// 🖼️ أُخفي الغلاف، فصورته يجب أن تكون شريحة في المعرض وإلا لم يرها القارئ أبداً:
//    القالب يخفي نسختها الأولى في المتن، والكشف التلقائي كان يستبعدها من المعرض.
//    إن لم تكن داخل الحاوية تُنقل نسختها الأولى إلى أولها، وتُخفى أي نسخة أخرى خارجها
function s24KeepCoverInLeadGallery(postBody, galleryEl, coverEl, isCoverImg) {
    var copies = Array.from(postBody.querySelectorAll('img')).filter(function(img) {
        return isCoverImg(img) && !coverEl.contains(img);
    });
    if (!copies.length) return;
    var inside = copies.some(function(img) { return galleryEl.contains(img); });
    copies.forEach(function(img) {
        if (galleryEl.contains(img)) return;
        var node = img.closest('.separator, table.tr-caption-container') || img.closest('a') || img;
        if (inside) {
            node.style.setProperty('display', 'none', 'important');
        } else {
            node.style.removeProperty('display');
            galleryEl.insertBefore(node, galleryEl.firstChild);
            inside = true;
        }
    });
}

/* ---------- 3. بناء المعرض ---------- */

var S24_GALLERY_MAX_TRIES = 50; // 50 × 200ms = 10 ثوانٍ انتظاراً لمكتبة Swiper، ثم البديل

function initS24SwiperGallery(tries) {
    if (!document.body.classList.contains('item-page')) return;
    tries = tries || 0;

    if (tries === 0) s24AutoWrapAlbumFromMarker(); // مرة واحدة فقط، لا مع كل إعادة محاولة
    if (document.body.classList.contains('s24-no-gallery')) return; // «بلا معرض»: لا بناء

    var sources = document.querySelectorAll(S24_ALBUM_SEL);
    if (sources.length === 0) return;

    // ⏳ انتظر حتى تُحمَّل مكتبة Swiper (embeds.js يحمّلها من jsDelivr)
    if (typeof Swiper === 'undefined') {
        if (tries < S24_GALLERY_MAX_TRIES) {
            setTimeout(function() { initS24SwiperGallery(tries + 1); }, 200);
        } else {
            // 🛟 البديل: المكتبة لم تصل — أظهر الصور كما في مقال عادي بدل اختفائها
            sources.forEach(function(s) { s.classList.add('s24-album-fallback'); });
            console.warn('S24 Gallery: تعذّر تحميل Swiper، عُرضت الصور بلا معرض');
        }
        return;
    }

    var titleEl = document.querySelector('h1.post-title, h3.post-title');
    var defaultAlt = titleEl ? titleEl.textContent.trim() : 'سوريا 24';

    sources.forEach(function(source) {
        try {
            if (source.previousElementSibling && source.previousElementSibling.classList.contains('s24-gallery-wrapper')) return; // مبني مسبقاً

            var images = source.querySelectorAll('img');
            if (images.length === 0) return;

            var isLead = source.classList.contains('s24-lead-source'); // هل هذا المعرض بالذات قائد المقال؟
            var slidesHTML = '';
            var thumbsHTML = '';
            var n = 0;

            images.forEach(function(img) {
                var parentLink = img.closest('a');
                if (parentLink) {
                    parentLink.removeAttribute('href');
                    parentLink.onclick = function(e) { e.preventDefault(); };
                }

                var src = img.getAttribute('data-src') || img.getAttribute('src') || img.src;
                if (!src) return;

                // التعليق وحقوق المصوّر من جدول بلوجر (tr-caption-container) إن وُجد
                var capTable = img.closest('table.tr-caption-container');
                var capEl = capTable ? capTable.querySelector('.tr-caption') : null;
                var caption = capEl ? capEl.textContent.trim() : '';

                var rawAlt = (img.getAttribute('alt') || '').trim();
                // اسم الملف ليس وصفاً (IMG_1234.jpg أو sharaa-doha): يُستبدل بالتعليق أو عنوان المقال ورقم الصورة — 12 ديسمبر 2026
                if (/\.(jpe?g|png|webp|gif|avif)$/i.test(rawAlt) || /^[A-Za-z0-9_\-.]+$/.test(rawAlt)) rawAlt = '';
                var alt = rawAlt || caption || (defaultAlt + ' - صورة ' + (n + 1));
                var bigImg = s24ResizeBlogger(src, 'w1200-rw');        // بلا قص: الصورة كاملة
                var thumbImg = s24ResizeBlogger(src, 'w300-h169-c-rw'); // المصغّرة 16:9 كالصورة (لا يُقطع الشعار)، بدقة مضاعفة

                // الشريحة الأولى في المعرض القائد هي أول ما يراه القارئ: تُحمَّل فوراً
                var loadAttr = (isLead && n === 0) ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';

                slidesHTML += '<div class="swiper-slide"><img src="' + s24EscAttr(bigImg) + '" alt="' + s24EscAttr(alt) + '" ' + loadAttr + '/>' +
                    (caption ? '<div class="s24-slide-caption">' + s24EscAttr(caption) + '</div>' : '') + '</div>';
                thumbsHTML += '<div class="swiper-slide"><img src="' + s24EscAttr(thumbImg) + '" alt="' + s24EscAttr(alt) + '" loading="lazy"/></div>';
                n++;
            });

            if (slidesHTML === '') return;

            var isSingle = n === 1; // صورة واحدة: لا شيء يُتنقَّل إليه

            var galleryHTML =
                '<div class="s24-gallery-wrapper' + (isLead ? ' s24-gallery-lead' : '') + (isSingle ? ' s24-gallery-single' : '') + '" dir="rtl">' +
                    '<div class="swiper s24-main-swiper">' +
                        '<div class="swiper-wrapper">' + slidesHTML + '</div>' +
                        (isSingle ? '' :
                            '<div class="swiper-button-next"></div>' +
                            '<div class="swiper-button-prev"></div>' +
                            '<div class="swiper-pagination custom-fraction"></div>' +
                            '<div class="s24-gallery-progress" aria-hidden="true"><div class="s24-gallery-progress-fill"></div></div>') +
                    '</div>' +
                    (isSingle ? '' :
                        '<div class="swiper s24-thumb-swiper">' +
                            '<div class="swiper-wrapper">' + thumbsHTML + '</div>' +
                        '</div>') +
                '</div>';

            source.insertAdjacentHTML('beforebegin', galleryHTML);
            source.style.cssText = 'display: none !important; height: 0; visibility: hidden; opacity: 0;';

            // العناصر تُمرَّر مباشرة (لا محددات عامة) حتى لا يتداخل معرضان في مقال واحد
            var wrapperEl = source.previousElementSibling;
            if (isSingle) return;

            var mainEl = wrapperEl.querySelector('.s24-main-swiper');
            var fillEl = wrapperEl.querySelector('.s24-gallery-progress-fill');
            var edgeGap = isLead ? 10 : 0; // القائد يمتد لحافة الشاشة فيحتاج فراغاً؛ داخل النص محاذاة تامة مع اليمين

            // 📊 شريط الامتلاء = (الشريحة الحالية ÷ العدد الكلي)
            function updateProgress(swiper) {
                fillEl.style.width = ((swiper.activeIndex + 1) / swiper.slides.length * 100) + '%';
            }

            var thumbSwiper = new Swiper(wrapperEl.querySelector('.s24-thumb-swiper'), {
                spaceBetween: 10,
                slidesOffsetBefore: edgeGap,     // فراغ بين حافة الحاوية وأول مصغّرة
                slidesOffsetAfter: edgeGap,      // والفراغ نفسه عند الطرف الآخر
                centerInsufficientSlides: false, // المصغّرات القليلة تبدأ من اليمين كالكثيرة
                a11y: { slideLabelMessage: 'عرض الصورة {{index}}' },
                slidesPerView: 4,
                freeMode: true,
                watchSlidesProgress: true,
                breakpoints: { 768: { slidesPerView: 6 } }
            });

            new Swiper(mainEl, {
                spaceBetween: 10,
                navigation: { nextEl: mainEl.querySelector('.swiper-button-next'), prevEl: mainEl.querySelector('.swiper-button-prev') },
                a11y: { prevSlideMessage: 'الصورة السابقة', nextSlideMessage: 'الصورة التالية' }, // أسماء زرّي التنقل لقارئات الشاشة
                pagination: {
                    el: mainEl.querySelector('.swiper-pagination'),
                    type: 'custom',
                    renderCustom: function(swiper, current, total) {
                        return '<span class="s24-frac-cur">' + current + '</span>' +
                            '<span class="s24-frac-sep">/</span>' +
                            '<span class="s24-frac-tot">' + total + '</span>';
                    }
                },
                on: { init: updateProgress, slideChange: updateProgress },
                touchAngle: 40, // السحب يُحتسب حين يغلب الأفقي العمودي بنحو 1.2 ضعفاً
                thumbs: { swiper: thumbSwiper },
                keyboard: { enabled: true, onlyInViewport: true }, // التنقل بأسهم لوحة المفاتيح
                effect: 'slide',
                grabCursor: true
            });

        } catch (error) {
            // فشل البناء: احذف المعرض الناقص (إن أُدرج) وأظهر الصور عادية
            var broken = source.previousElementSibling;
            if (broken && broken.classList.contains('s24-gallery-wrapper')) broken.remove();
            source.style.cssText = '';
            source.classList.add('s24-album-fallback');
            console.error('Error creating gallery: ', error);
        }
    });
}
document.addEventListener('DOMContentLoaded', function() { initS24SwiperGallery(0); });

/* ---------- 4. شارة «معرض صور» على بطاقات الأخبار ---------- */

// القائمة { مسار المقالة: عدد الصور } يبنيها .github/scripts/galleries.mjs كل دورة خلاصة
var S24_GALLERY_INDEX_URL = 'https://syria24news.github.io/s24news-assets/galleries.json';

// صور البطاقات: الشبكة المميزة، أقسام الرئيسية والمنوعات، قوائم الأقسام والمحفوظات، «إقرأ المزيد»
var S24_CARD_IMG_SEL = '.grid-item[data-s24-url] img, .theme-main-img, .s24-list-thumb img, ' +
    '.saved-item-wrapper .separator img, .sy-related-thumb img';

var S24_BADGE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">' +
    '<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/><path d="M4 18l4-4 3 3 2-2 4 4"/></svg>';

function s24CardPath(img) {
    var holder = img.closest('[data-s24-url], a[href]');
    var url = holder ? (holder.getAttribute('data-s24-url') || holder.getAttribute('href')) : null;
    if (!url) {
        var post = img.closest('.post-outer');
        var titleLink = post && post.querySelector('.post-title a');
        url = titleLink && titleLink.getAttribute('href');
    }
    try { return url ? new URL(url, location.href).pathname : null; } catch (e) { return null; }
}

function s24DecorateCards(index) {
    document.querySelectorAll(S24_CARD_IMG_SEL).forEach(function(img) {
        if (img.getAttribute('data-s24-badged')) return;
        var count = index[s24CardPath(img)];
        if (!count) return;
        img.setAttribute('data-s24-badged', '1');

        // الشارة تُثبَّت على إطار بحجم الصورة نفسها: الأب إن لم يحوِ غيرها، وإلا إطار جديد حولها
        var box = img.parentNode;
        if (box.childElementCount !== 1 || box.textContent.trim()) {
            box = document.createElement('div');
            img.parentNode.insertBefore(box, img);
            box.appendChild(img);
        }
        box.classList.add('s24-gallery-box');

        // عناصر div لا span: تنسيق القوائم يخفي كل span داخل .post-body
        var badge = document.createElement('div');
        badge.className = 's24-gallery-badge';
        badge.setAttribute('role', 'img');
        badge.setAttribute('aria-label', 'معرض صور، عدد الصور ' + count);
        badge.innerHTML = '<div class="s24-gallery-badge-icon">' + S24_BADGE_ICON + '</div>' +
            '<div class="s24-gallery-badge-num">' + Number(count) + '</div>';
        box.appendChild(badge);
    });
}

function s24InitGalleryBadges() {
    fetch(S24_GALLERY_INDEX_URL)
        .then(function(res) { return res.ok ? res.json() : null; })
        .then(function(data) {
            var index = data && data.posts;
            if (!index || !Object.keys(index).length) return;
            var timer = null;
            s24DecorateCards(index);
            // البطاقات تُرسم لاحقاً (الخلاصات، «المزيد»): أعد الفحص بعد كل دفعة تغييرات
            new MutationObserver(function() {
                if (timer) return;
                timer = setTimeout(function() { timer = null; s24DecorateCards(index); }, 250);
            }).observe(document.body, { childList: true, subtree: true });
        })
        .catch(function() { /* بلا فهرس: بطاقات بلا شارة */ });
}
document.addEventListener('DOMContentLoaded', s24InitGalleryBadges);
