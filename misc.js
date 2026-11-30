/* ============================================================
   S24News — متفرقات: التحميل الكسول للصور، قائمة اللغات،
   إخفاء وسوم محددة
   (ثلاث كتل متلاصقة دُمجت بترتيبها الأصلي)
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
document.addEventListener("DOMContentLoaded", function() {
    // --- [منطقة التعديل] ---
    // أضف هنا أسماء التاغات التي تريد إخفاءها بالضبط (بين علامتي تنصيص وفواصل)
        var customHiddenTags = [
        // الطقس
        "الطقس",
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
        "رياضات قتالية", "فنون قتالية", "مصارعة", "ملاكمة", "UFC", "الجودو",
        // رياضات أخرى
        "ألعاب قوى", "سباحة وألعاب مائية", "جمباز", "كمال أجسام",
        // الألعاب
        "شطرنج", "ألعاب إلكترونية", "ألعاب فيديو تنافسية",
        // المنوعات (أقسامها الفرعية بلا نجمة؛ القسم الرئيسي *M يُخفى بقاعدة النجمة)
        "فنون", "تكنولوجيا", "مجتمع", "صحة وطب", "متفرقات",
        // أسماء متفرقة
        "مغامرة", "شتوية", "بحرية", "هوائية", "بطولات الاعلام والاستاذ"
    ];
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
