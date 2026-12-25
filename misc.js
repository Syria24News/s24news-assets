/* ============================================================
   S24News — متفرقات: التحميل الكسول للصور، قائمة اللغات،
   إخفاء وسوم محددة، روابط صور المقالات
   (ثلاث كتل متلاصقة دُمجت بترتيبها الأصلي)
   [12 ديسمبر 2026] نُقلت من القالب كتلتان: روابط قائمة اللغات (إلى قسم قائمة اللغات)،
   و«إصلاح صور المقالات» (قسم جديد في آخر الملف).
   ============================================================ */

/* ===================== التحميل الكسول للصور ===================== */
document.addEventListener("DOMContentLoaded", function() {
    // استهداف جميع الصور داخل الموقع (خاصة داخل المقالات)
    const lazyImages = document.querySelectorAll('.post-body img, .sy-v-img, .main-figure__img, .grid-item img');
    
    if ('IntersectionObserver' in window) {
        let imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    let image = entry.target;
                    // تفعيل التحميل فقط عند وصول الزائر للصورة
                    if (image.dataset.src) {
                        image.src = image.dataset.src;
                    }
                    image.setAttribute('loading', 'lazy');
                    imageObserver.unobserve(image);
                }
            });
        }, { rootMargin: "200px 0px" }); // نبدأ التحميل قبل وصول الزائر للصورة بـ 200 بكسل لضمان السلاسة

        lazyImages.forEach(function(image) {
            imageObserver.observe(image);
            // تطبيق السمة الافتراضية للمتصفحات الحديثة
            if (!image.hasAttribute('loading')) {
                image.setAttribute('loading', 'lazy');
            }
        });
    } else {
        // دعم المتصفحات القديمة
        lazyImages.forEach(function(image) {
            image.setAttribute('loading', 'lazy');
        });
    }
});

/* ===================== قائمة اللغات المنسدلة ===================== */
// روابط اللغات (31 أكتوبر 2026، نُقلت من القالب 12 ديسمبر 2026):
// - في المقالة: صفحة الترجمة الخاصة /p/translate.html (Gemini + القاموس)
// - في غيرها (الرئيسية، الأقسام، الصفحات): ترجمة جوجل للصفحة الحالية
// الملف مؤجَّل (defer)، فالقائمة مقروءة عند تنفيذه ولا حاجة لانتظار DOMContentLoaded
(function () {
    // داخل صفحة ترجمها جوجل يصبح النطاق www-syria24-news.translate.goog: نعيده إلى الأصلي
    var page = location.href.split('#')[0].split('?')[0]
        .replace(/^https:\/\/www-syria24-news\.translate\.goog/, 'https://www.syria24.news');
    var isPost = /^https:\/\/www\.syria24\.news\/\d{4}\/\d{2}\/[^\/?#]+\.html$/.test(page);
    var links = document.querySelectorAll('#langList a[data-tl]');
    for (var i = 0; i < links.length; i++) {
        var tl = links[i].getAttribute('data-tl');
        links[i].href = isPost
            ? 'https://www.syria24.news/p/translate.html?lang=' + tl + '&u=' + encodeURIComponent(page)
            : 'https://translate.google.com/translate?hl=' + tl + '&sl=ar&tl=' + tl + '&u=' + encodeURIComponent(page);
    }
})();

// 🌍 كود تشغيل القائمة المنسدلة للغات
document.addEventListener("DOMContentLoaded", function() {
    const langSelector = document.getElementById('langSelector');
    const langToggler = document.getElementById('langToggler');

    if (langToggler && langSelector) {
        // 1. فتح وإغلاق القائمة عند النقر على الزر
        langToggler.addEventListener('click', function(e) {
            e.preventDefault(); // منع أي سلوك افتراضي
            e.stopPropagation(); // منع إغلاق القائمة فور فتحها
            langSelector.classList.toggle('active');
        });

        // 2. إغلاق القائمة عند النقر في أي مكان آخر بالشاشة
        document.addEventListener('click', function(e) {
            // إذا كانت القائمة مفتوحة والنقرة لم تكن بداخلها، قم بإغلاقها
            if (langSelector.classList.contains('active') && !langSelector.contains(e.target)) {
                langSelector.classList.remove('active');
            }
        });
        
        // 3. إغلاق القائمة عند الضغط على زر ESC في الكيبورد (للحواسيب)
        document.addEventListener('keydown', function(e) {
            if (e.key === "Escape" && langSelector.classList.contains('active')) {
                langSelector.classList.remove('active');
            }
        });
    }
});

/* ===================== إخفاء وسوم محددة ===================== */
/* (15 ديسمبر 2026) القائمة تُدار من لوحة 24 ← الأقسام ← «الوسوم المخفية»: إن حُفظت هناك (S24_HIDDEN_TAGS من config.js)
   تحلّ محل القائمة أدناه. اللوحة تقرأ هذه القائمة نصاً: أبقِ الأسماء بين علامتي تنصيص مزدوجتين.
   صُحّح «ملاكمة» إلى «الملاكمة» (اسم الفرع)، وحُذف اسم فارغ. */
document.addEventListener("DOMContentLoaded", function() {
    // --- [منطقة التعديل] ---
    // أضف هنا أسماء التاغات التي تريد إخفاءها بالضبط (بين علامتي تنصيص وفواصل)
        var codeHiddenTags = [
        // الإنساني
        "إنساني", "تقارير إنسانية", "لاجئون",
        // الاقتصاد
        "اقتصاد سوري", "أسواق ومال", "عملات وصرف", "معادن ثمينة", "أصول مشفرة",
        "اقتصاد عالمي", "طاقة وموارد", "تحليلات اقتصادية", "قراءات اقتصادية", "رأي اقتصادي",
        // الرياضة العامة
        "رياضة", "الرياضة والألعاب", "رياضة جماعية", "رياضات فردية",
        // كرة القدم والدوريات
        "كرة قدم", "الكرة السورية", "الرياضة السورية",
        "دوري الأبطال", "الدوري الأوروبي", "الدوري الإسباني", "الدوري الإنجليزي",
        "الدوري الإيطالي", "الدوري الألماني", "الدوري الفرنسي", "الدوري السعودي",
        // كرات أخرى
        "كرة سلة", "كرة طائرة", "كرة يد", "بيسبول", "كرة طاولة",
        // المضرب
        "تنس", "مضرب", "ريشة", "سكواش",
        // المحركات
        "محركات", "سيارات", "موتور جي بي", "فورمولا 1", "دراجات نارية", "سباق دراجات",
        // القتال
        "رياضات قتالية", "فنون قتالية", "مصارعة", "الملاكمة", "UFC", "الجودو",
        // رياضات أخرى
        "ألعاب قوى", "سباحة وألعاب مائية", "جمباز", "كمال أجسام",
        // الألعاب
        "شطرنج", "ألعاب إلكترونية", "ألعاب فيديو تنافسية",
        // المنوعات (أقسامها الفرعية بلا نجمة؛ القسم الرئيسي *M يُخفى بقاعدة النجمة)
        "فنون", "تكنولوجيا", "مجتمع", "صحة وطب", "متفرقات",
        // ملفات صفحة الصحة («ملفات طبية وخدمية»)؛ «وزارة الصحة» = زر «قرارات الوزارة»، و«طب الأعشاب» = «الطب البديل»
        "وزارة الصحة", "تأمين صحي", "طب الأعشاب", "صحة الطفل", "أمراض سارية", "دراسات طبية",
        // أسماء متفرقة
        "مغامرة", "شتوية", "بحرية", "هوائية", "بطولات الاعلام والاستاذ"
    ];
    var customHiddenTags = Array.isArray(window.S24_HIDDEN_TAGS) ? window.S24_HIDDEN_TAGS : codeHiddenTags;
    // -----------------------

    // استهداف جميع روابط التاغات في الموقع
    var allLabels = document.querySelectorAll('a[rel="tag"], .sy-meta-label, .custom-post-tags a');
    
    allLabels.forEach(function(label) {
        // الشارة الملونة المختارة (category-colors.js) لا تُخفى ولو كان اسمها في القائمة
        if (label.classList.contains('sy-badge-main')) return;
        var text = label.innerText.trim();
        
        // التحقق: هل يحتوي على * ؟ أو هل الاسم موجود في القائمة بالأعلى؟
        if (text.indexOf('*') > -1 || customHiddenTags.includes(text)) {
            label.style.display = 'none';
        }
    });
});


/* ===================== روابط صور المقالات ===================== */
// نُقلت من القالب (12 ديسمبر 2026)
document.addEventListener("DOMContentLoaded", function() {
    // 1. القوائم (الرئيسية والأقسام): النقر على صورة البطاقة يفتح المقال لا ملف الصورة
    if (!document.body.classList.contains('item-page')) {
        document.querySelectorAll('.post-outer .post').forEach(function(post) {
            var titleLink = post.querySelector('.post-title a');
            if (!titleLink) return;
            var articleUrl = titleLink.href;
            post.querySelectorAll('.post-body a').forEach(function(link) {
                if (link.querySelector('img')) {
                    link.href = articleUrl;
                    link.removeAttribute('target');
                }
            });
        });
        return;
    }

    // 2. داخل المقال: تعطيل رابط الصورة الذي يشير إلى ملفها نفسه (رفع بلوجر)
    //    حتى لا تُفتح في صفحة بيضاء عند النقر؛ الروابط إلى صفحات أو مقالات تبقى
    var postBody = document.querySelector('[id^="post-body-"]');
    if (!postBody) return;
    postBody.querySelectorAll('a').forEach(function(link) {
        var h = link.getAttribute('href') || '';
        var toImage = /blogger\.googleusercontent\.com|bp\.blogspot\.com|\.(jpe?g|png|gif|webp|avif)(\?|$)/i.test(h);
        if (toImage && link.querySelector('img')) {
            link.removeAttribute('href');
            link.addEventListener('click', function(e) {
                e.preventDefault();
            });
            link.style.cursor = 'default';
        }
    });
});
