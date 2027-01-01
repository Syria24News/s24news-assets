/* ============================================================
   S24News — ألوان الأقسام: قائمة الأقسام الثمانية + تلوين موحّد
   ملف خارجي — لا يُعدَّل داخل قالب بلوجر
   ملاحظة ترتيب: الجزء 1 يُنشئ window.S24_CATEGORY_COLORS
   والجزء 2 يقرؤه — لا تعكس ترتيبهما

   [تنظيف] تمت إزالة مفاتيح مكررة من خريطة الألوان (*L, *SW, *WN)
   وحذف قسم "النظام القديم" الذي كان يحوي فقط نسخة مكررة من *WN.
   [تنظيف] تمت إعادة ترتيب priorityList: حذف الأكواز الميتة
   (عناصر كانت مكررة في المستوى 6 ولن تُنفَّذ أبداً لأن المستوى 5
   يطابقها أولاً)، وحذف سطرين فارغين بلا وظيفة.
   [26 أكتوبر 2026] شجرة الاقتصاد الجديدة: حُذفت الفروع القديمة (طاقة، نفط، العملات والذهب،
   ذهب، مال وأعمال، اقتصاد محلي) وأُضيفت عشرة فروع بمتغيرات --sy-econ-* المربوطة بمتغيرات
   cat.econXxx في «تخصيص» بلوجر. كل متغيّر معه لون احتياطي يعمل قبل إضافة المتغيّر إلى القالب.
   [2 نوفمبر 2026] قائمة الأقسام الثمانية: لا تُحفظ في الكاش إلا كاملة (كانت تُحفظ بقسم واحد إن فشلت
   بقية الطلبات، فيرى الزائر قسماً واحداً ساعة)، ومفتاح الكاش v2 يبطل النسخ الناقصة القديمة.
   [1 نوفمبر 2026] لا فروع للطقس: «تحذيرات جوية» وسم عادي يظهر في وسوم المقال، والشارة تأخذ لون *L.
   «صرف العملات والذهب» باقٍ: هو وسم نشرة الأسعار اليومية في القائمة العلوية، لا فرع اقتصادي.
   [18 أكتوبر 2026] أسماء الأكواز (*X) وألوانها تأتي من القاموس الموحد
   window.S24_TAGS في config.js. التسميتان «صرف العملات والذهب» و«العملات والذهب»
   (كلتاهما مستخدمة في القالب) تأخذان اللون الذهبي --sy-gold، وأُضيف *U و*DF إلى المستوى 5.
   [15 ديسمبر 2026] سلّم الأولويات من لوحة 24: إن حُفظ ترتيب في اللوحة (S24_PRIORITY من config.js) يحلّ محل priorityList أدناه،
   ثم تُطبَّق عليه التعديلات نفسها (حذف الموقوف، والفروع والأقسام الجديدة غير الموجودة فيه في مواضعها الافتراضية).
   اللوحة تقرأ priorityList أدناه نصاً لتعرضه: أبقِ كل عنصر سطراً وحده بصيغة "الاسم",
   [15 ديسمبر 2026] فروع الكود تظهر في لوحة 24 (تبويب «الأقسام») وتُعدَّل منها: تعديل لون فرع مكتوب هنا يغيّر لونه فقط
   ويبقى في مكانه من الأولوية؛ الفرع الموقوف من اللوحة (S24_BRANCHES_OFF) يُحذف من الخريطة والأولوية.
   اللوحة تقرأ خريطة S24_CATEGORY_COLORS أدناه نصاً: أبقِ كل سطر بصيغة "الاسم": "var(--متغيّر, #لون)".
   [12 ديسمبر 2026] حُذف تحديث اسم القسم ورابطه في مسار التنقل (#bc-category-*): المسار حُذف من الموقع.
   ============================================================ */

/* ===================== 1) قائمة الأقسام الثمانية ===================== */
/* --- كود تشغيل قائمة الـ 8 أقسام الملونة (النسخة المعدلة للمتغيرات المركزية) --- */
document.addEventListener("DOMContentLoaded", function() {
    function runCategoryList() {
    
    // 1. 🎨 خريطة ألوان موحّدة ومشتركة (مصدر حقيقة واحد لكل الموقع)
    // ألوان الوسوم (*X) تأتي من القاموس الموحد في config.js؛ هنا التسميات العادية فقط
    const tagColors = {};
    if (window.S24TagNames) {
        const c = window.S24TagNames('color');
        Object.keys(c).forEach(function (k) { tagColors[k] = 'var(' + c[k] + ')'; });
    }
    // فروع لوحة 24 (تبويب «الأقسام») — تغلب الألوان المكتوبة أدناه للتسمية نفسها
    const panelBranches = window.S24_BRANCHES || {};
    Object.keys(panelBranches).forEach(function (k) { tagColors[k] = 'var(' + panelBranches[k].color + ')'; });
    window.S24_CATEGORY_COLORS = window.S24_CATEGORY_COLORS || Object.assign({
        // فروع الرياضة (8 نوفمبر 2026): لكل لون متغيّر في «تخصيص» بلوغر، والرقم احتياط
        "الرياضة السورية": "var(--sy-sport-syria, #AD1457)",
        "الكرة السورية": "var(--sy-sport-syria, #AD1457)",
        "كرة قدم": "var(--sy-sport-football, #004D40)",
        "رياضة جماعية": "var(--sy-sport-team, #0277BD)",
        "تنس": "var(--sy-sport-tennis, #9E9D24)",
        "مضرب": "var(--sy-sport-tennis, #9E9D24)",
        "محركات": "var(--sy-sport-motor, #212121)",
        "رياضات قتالية": "var(--sy-sport-combat, #4E342E)",
        "رياضات فردية": "var(--sy-sport-solo, #00ACC1)",
        "ألعاب إلكترونية": "var(--sy-sport-esports, #6200EA)",
        "دوري الأبطال": "var(--sy-sport-ucl, #283593)",
        "الدوري الأوروبي": "var(--sy-sport-uel, #FF6F00)",
        "الدوري الإسباني": "var(--sy-sport-esp, #FF1744)",
        "الدوري الإنجليزي": "var(--sy-sport-eng, #311B92)",
        "الدوري الإيطالي": "var(--sy-sport-ita, #26C6DA)",
        "الدوري الألماني": "var(--sy-sport-ger, #000000)",
        "الدوري الفرنسي": "var(--sy-sport-fra, #1565C0)",
        "الدوري السعودي": "var(--sy-sport-ksa, #33691E)",
        "كرة سلة": "var(--sy-sport-basket, #f59e0b)",
        "كرة طائرة": "var(--sy-sport-volley, #06b6d4)",
        "كرة يد": "var(--sy-sport-handball, #8b5cf6)",
        "بيسبول": "var(--sy-sport-baseball, #ef4444)",
        "فورمولا 1": "var(--sy-sport-f1, #dc2626)",
        "موتور جي بي": "var(--sy-sport-motogp, #ea580c)",
        "دراجات نارية": "var(--sy-sport-bikes, #0F766E)",
        "سيارات": "var(--sy-sport-cars, #3b82f6)",
        "فنون قتالية": "var(--sy-sport-martial, #7c2d12)",
        "الملاكمة": "var(--sy-sport-boxing, #dc2626)",
        "مصارعة": "var(--sy-sport-wrestling, #92400e)",
        "UFC": "var(--sy-sport-ufc, #1e1b4b)",
        "الجودو": "var(--sy-sport-judo, #0369a1)",
        "كرة طاولة": "var(--sy-sport-tabletennis, #dc2626)",
        "ريشة": "var(--sy-sport-badminton, #f59e0b)",
        "سكواش": "var(--sy-sport-squash, #0284c7)",
        "ألعاب قوى": "var(--sy-sport-athletics, #f59e0b)",
        "سباحة وألعاب مائية": "var(--sy-sport-swim, #0ea5e9)",
        "جمباز": "var(--sy-sport-gym, #8b5cf6)",
        "كمال أجسام": "var(--sy-sport-bodybuilding, #ef4444)",
        "ألعاب فيديو تنافسية": "var(--sy-sport-videogames, #dc2626)",
        "شطرنج": "var(--sy-sport-chess, #7C3AED)",
        "بطولات الاعلام والاستاذ": "var(--sy-sport-chessmasters, #3b82f6)",
        "عاجل": "var(--color-red)",
        "وثائق ومذكرات": "var(--sy-docs)",
        "مذكرات سياسية": "var(--sy-docs)",
        "صرف العملات والذهب": "var(--sy-gold)",
        "أسعار الدواء": "var(--sy-health-light)",
        "مشافي": "var(--sy-health-light)",
        // فروع الاقتصاد (26 أكتوبر 2026)
        "اقتصاد سوري": "var(--sy-econ-syria, #00838F)",
        "أسواق ومال": "var(--sy-econ-markets, #1E8449)",
        "عملات وصرف": "var(--sy-econ-fx, #16A085)",
        "معادن ثمينة": "var(--sy-econ-metals, #D4AF37)",
        "أصول مشفرة": "var(--sy-econ-crypto, #5B2C6F)",
        "اقتصاد عالمي": "var(--sy-econ-world, #1A5276)",
        "طاقة وموارد": "var(--sy-econ-energy, #D35400)",
        "تحليلات اقتصادية": "var(--sy-econ-analysis, #800020)",
        "قراءات اقتصادية": "var(--sy-econ-analysis, #800020)",
        "رأي اقتصادي": "var(--sy-econ-opinion, #5D6D7E)",
        "صحة وطب": "var(--sy-health-light)",
        "علوم وتكنولوجيا": "var(--sy-tech)",
        "اقتصاد": "var(--sy-Econ)",
        "رياضة": "var(--sy-sport)",
        "صحة": "var(--sy-health)",
        "تكنولوجيا": "var(--sy-tech)",
        "تعليم": "var(--sy-education)",
        "فنون": "var(--sy-culture)",
        "ثقافة": "var(--sy-culture)",
        "تاريخ": "var(--sy-history)",
        "متفرقات": "var(--sy-Miscellaneous)",
        "مجتمع": "var(--sy-social)",
        "سياسي": "var(--sy-dark-green)",
        "ميدان": "var(--sy-Arena)",
        "الطقس": "var(--sy-weather)",
        "تقارير": "var(--sy-Reports)",

        "عربي": "var(--sy-ArabNews)",
        "العالم العربي": "var(--sy-ArabNews)",
        "منوعات": "var(--sy-purple)",
        "أستراليا المفتوحة": "var(--sy-orange)",
        "رولان غاروس": "var(--sy-orange)",
        "ويمبلدون": "var(--sy-orange)",
        "أمريكا المفتوحة": "var(--sy-orange)",
        "كأس ديفيز": "var(--sy-orange)",
        "عالم": "var(--sy-INT)"
    }, tagColors);
    const categoryColorMap = window.S24_CATEGORY_COLORS;
    // فروع أُوقفت من لوحة 24 (15 ديسمبر 2026)
    Object.keys(window.S24_BRANCHES_OFF || {}).forEach(function (k) { delete categoryColorMap[k]; });

    const FALLBACK_IMG = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200">' +
        '<rect width="300" height="200" fill="#e9e9e9"/>' +
        '<g fill="none" stroke="#9a9a9a" stroke-width="4">' +
        '<rect x="112" y="70" width="76" height="60" rx="8"/>' +
        '</g>' +
        '<circle cx="134" cy="94" r="7" fill="#9a9a9a"/>' +
        '<path d="M112 130l22-20 18 16 20-24 26 32H112z" fill="#9a9a9a"/>' +
        '<text x="150" y="163" font-family="Arial, sans-serif" font-size="13" fill="#9a9a9a" text-anchor="middle">لا توجد صورة</text>' +
        '</svg>'
    );

    // تنقية النص قبل إدراجه في HTML — الدالة المشتركة من utils.js (يُحمَّل قبل هذا الملف)
    const escapeHTML = window.S24Util.esc;

        const configList = document.querySelectorAll('#custom-cat-config-list li');
    const targetContainer = document.getElementById('custom-category-container');

    if (!configList.length || !targetContainer) {
        if(targetContainer) targetContainer.innerHTML = ''; 
        return;
    }

    // v2 (2 نوفمبر 2026): يُبطل نسخاً قديمة حُفظت ناقصة (قسم واحد بدل ثمانية) لمدة ساعة
    const CACHE_KEY = 's24_cat_list_cache_v2';
    const CACHE_EXPIRY_MS = 60 * 60 * 1000; // ساعة واحدة — عدّلها حسب رغبتك

   

    function buildItemHTML(it) {
    // اسم القسم حسب «أماكن الظهور» (قائمة الأقسام الثمانية)، ثم الاسم الكامل، ثم التسمية كما هي
    const displayLabel = (window.S24TagName && window.S24TagName(it.safeLabel, 'catlist'))
        || (window.labelMap && window.labelMap[it.safeLabel])
        || it.safeLabel;
    
    return `
                <div class="custom-cat-item" style="order:${it.index};" data-cat-last="${it.isLast ? 'true' : 'false'}">
            <div class="cat-item-content">
                <a class="cat-label-row" href="${it.categoryUrl}">
                    <span class="cat-color-box" aria-hidden="true" style="background-color: ${it.colorCode};"></span>
                    <span>${displayLabel}</span>
                </a>
                <h3 class="cat-item-title">
                    <a href="${it.safeLink}">${it.safeTitle}</a>
                </h3>
            </div>
            <a href="${it.safeLink}" class="cat-item-img">
                <img src="${it.img}" alt="${it.safeTitle}" loading="lazy">
            </a>
        </div>
    `;
}

    function renderItems(items) {
        targetContainer.innerHTML = '';
        if (!items || !items.length) {
            targetContainer.innerHTML = '<div class="cat-list-empty">تعذر تحميل الأقسام حالياً، حاول لاحقاً.</div>';
            return;
        }
        items.forEach(function(it) {
            targetContainer.insertAdjacentHTML('beforeend', buildItemHTML(it));
        });
    }

    const cachedItems = window.S24Cache.get(CACHE_KEY, CACHE_EXPIRY_MS);
    if (cachedItems) {
        renderItems(cachedItems);
        return;
    }

    let renderedCount = 0;
    let settledCount = 0;
    const totalCount = configList.length;
    const collectedItems = [];

    function onRequestSettled() {
        settledCount++;
        if (settledCount === totalCount) {
            // تُحفظ النسخة كاملة فقط: إن فشل طلب قسم واحد أو أكثر لا تُحفظ، فتعيد الزيارة التالية المحاولة
            // (كانت تُحفظ ناقصة فيبقى الزائر يرى قسماً واحداً ساعة كاملة)
            if (collectedItems.length === totalCount) {
                window.S24Cache.set(CACHE_KEY, collectedItems);
            } else if (renderedCount === 0) {
                targetContainer.innerHTML = '<div class="cat-list-empty">تعذر تحميل الأقسام حالياً، حاول لاحقاً.</div>';
            }
        }
    }

    const fetchCategoryPost = (labelName, colorCode, index) => {
        const cleanLabel = labelName.trim();
        const displayLabel = cleanLabel.startsWith('#') ? cleanLabel.substring(1) : cleanLabel;
        // 3 لا 1: يُتخطّى «شورت فيديو وحده» إن كان الأحدث (1 يناير 2027)
        const feedUrl = '/feeds/posts/summary/-/' + encodeURIComponent(cleanLabel) + '?alt=json&max-results=3';
        const categoryUrl = '/search/label/' + encodeURIComponent(cleanLabel);

        fetch(feedUrl)
            .then(response => response.json())
            .then(data => {
                if (data.feed && data.feed.entry) data.feed.entry = data.feed.entry.filter(e => !(window.S24IsVideoShort && window.S24IsVideoShort(e)));
                if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
                    const entry = data.feed.entry[0];
                    const title = entry.title.$t;
                    
                    let link = '#';
                    entry.link.forEach(l => { if (l.rel === 'alternate') link = l.href; });

                    let img = FALLBACK_IMG;
                    if (entry.media$thumbnail) {
                        img = entry.media$thumbnail.url.replace(/\/s[0-9]+.*?\//, '/w400-h260-c-rw/');
                    }

                    if (renderedCount === 0) {
                        targetContainer.innerHTML = '';
                    }

                    const it = {
                        index: index,
                        isLast: (index === totalCount - 1),
                        colorCode: colorCode,
                        categoryUrl: escapeHTML(categoryUrl),
                        safeLabel: escapeHTML(displayLabel),
                        safeTitle: escapeHTML(title),
                        safeLink: escapeHTML(link),
                        img: img
                    };

                    targetContainer.insertAdjacentHTML('beforeend', buildItemHTML(it));
                    collectedItems.push(it);
                    renderedCount++;
                }
                onRequestSettled();
            })
            .catch(err => {
                onRequestSettled();
            });
    };

        configList.forEach((item, index) => {
        const label = item.textContent.trim();
        const color = categoryColorMap[label] || '#2980b9';
        fetchCategoryPost(label, color, index);
    });
    } // نهاية دالة runCategoryList

    const catListTargetEl = document.getElementById('custom-category-container');
    if (catListTargetEl && 'IntersectionObserver' in window) {
        const catListObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) { catListObserver.disconnect(); runCategoryList(); }
            });
        }, { rootMargin: '300px' });
        catListObserver.observe(catListTargetEl);
    } else {
        runCategoryList();
    }
});

/* ============ 2) التلوين الموحّد لبقية الموقع ============ */
document.addEventListener("DOMContentLoaded", function() {

    // ============================================================
    // 🎨 خريطة الألوان الموحدة (ربط الأقسام بمتغيرات CSS)
    // ملاحظة: تأكد أن كل وسم ستضعه في الأولويات موجود هنا وله لون
    // ============================================================
    const sectionColors = window.S24_CATEGORY_COLORS || {};
    Object.keys(window.S24_BRANCHES_OFF || {}).forEach(function (k) { delete sectionColors[k]; });

   // ============================================================
    // 📝 قاموس ترجمة الأكواز إلى أسماء واضحة (حرف واحد فقط)
    // ============================================================
    // الوسوم (*X) تأخذ اسم الشارة من config.js حسب «أماكن الظهور» واستثناء القسم (لوحة 24 ← الأقسام)،
    // والتسمية العادية المطابقة للاسم القصير (مثل «عربي») تأخذ اسم شارة قسمها (15 نوفمبر 2026)
    const labelTranslations = {};
    if (window.S24TagName) {
        Object.keys(window.S24_TAGS || {}).forEach(function (k) {
            const name = window.S24TagName(k, 'badge');
            labelTranslations[k] = name;
            labelTranslations[window.S24_TAGS[k][0]] = name;
        });
    } else if (window.S24TagNames) {
        Object.assign(labelTranslations, window.S24TagNames('short'));
    }
    Object.assign(labelTranslations, {
        "الطقس": "الطقس اليوم",
        "صرف العملات والذهب": "سعر صرف العملات والذهب"
    });
    // «الاسم الظاهر» للفرع من لوحة 24 (تبويب «الأقسام») يغلب الترجمات أعلاه (15 ديسمبر 2026)
    Object.keys(window.S24_BRANCHES || {}).forEach(function (k) {
        if (window.S24_BRANCHES[k].label) labelTranslations[k] = window.S24_BRANCHES[k].label;
    });

    /* --- دالة تنظيف النصوص العربية --- */
    function normalizeArabic(text) {
        if (!text) return "";
        return text.trim()
            .replace(/[#_\-\*]/g, '')
            .replace(/[أإآ]/g, 'ا')
            .replace(/ة/g, 'ه')
            .replace(/ى/g, 'ي');
    }

    /* --- دالة تلوين واختيار الأيقونة الموحدة (6 مستويات) --- */
    function applyUnifiedColors() {
        const allLabels = document.querySelectorAll('.sy-post-meta .sy-meta-label');
        if (allLabels.length === 0) return;

        // 🟢 مصفوفة الأولويات (6 مستويات)
        // الترتيب هنا هو القانون: من الأعلى (1) إلى الأسفل (6)
        // [تنظيف] المستويات 1-3 محجوزة لعناوين مستقبلية (فارغة حالياً عمداً)
        const priorityList = [

            // 🔥 المستوى 1: عاجل وخطير (يغلب أي شيء) — محجوز، لا عناصر بعد

            // 📂 المستوى 2: وثائق ومناطق جغرافية محددة — محجوز، لا عناصر بعد

            // 🎯 المستوى 3: تخصصات دقيقة (نيش) — محجوز، لا عناصر بعد

            // ⚽ المستوى 4: فروع الأقسام (Broad Sub-categories)
            // فروع الرياضة (8 نوفمبر 2026): «الرياضة السورية» أولاً، ثم الفرع الدقيق قبل فرعه الأب
            "الرياضة السورية",
            "الكرة السورية",
            "دوري الأبطال",
            "الدوري الأوروبي",
            "الدوري الإسباني",
            "الدوري الإنجليزي",
            "الدوري الإيطالي",
            "الدوري الألماني",
            "الدوري الفرنسي",
            "الدوري السعودي",
            "كرة سلة",
            "كرة طائرة",
            "كرة يد",
            "بيسبول",
            "فورمولا 1",
            "موتور جي بي",
            "دراجات نارية",
            "سيارات",
            "فنون قتالية",
            "الملاكمة",
            "مصارعة",
            "UFC",
            "الجودو",
            "كرة طاولة",
            "ريشة",
            "سكواش",
            "ألعاب قوى",
            "سباحة وألعاب مائية",
            "جمباز",
            "كمال أجسام",
            "ألعاب فيديو تنافسية",
            "شطرنج",
            "بطولات الاعلام والاستاذ",
            "تنس",
            "مضرب",
            "كرة قدم",
            "رياضة جماعية",
            "محركات",
            "رياضات قتالية",
            "رياضات فردية",
            "ألعاب إلكترونية",
            "أستراليا المفتوحة",
            "ويمبلدون",
            "أمريكا المفتوحة",
            "كأس ديفيز",
            "فنون",
            // فروع الاقتصاد: الفرع الدقيق قبل فرعه الأب (26 أكتوبر 2026)
            "عملات وصرف",
            "معادن ثمينة",
            "أصول مشفرة",
            "قراءات اقتصادية",
            "رأي اقتصادي",
            "اقتصاد سوري",
            "أسواق ومال",
            "اقتصاد عالمي",
            "طاقة وموارد",
            "تحليلات اقتصادية",
            "مجتمع",
            "صرف العملات والذهب",

            // 🏛️ المستوى 5: الأقسام الرئيسية (Main Pillars)
            "عربي",
            "*AN",
            "*WN",
            "رياضة",
            "*S",
            "تكنولوجيا",
            "اقتصاد",
            "*E",
            "صحة",
            "*H",
            "صحة وطب",
            "تعليم",
            "*D",
            "ثقافة",
            "*C",
            "سياسي",
            "*P",
            "محلي",
            "*L",
            "سوريا والعالم",
            "*SW",
            "الطقس",
            "منوعات",
            "*M",
            "تقارير",
            "*Z",
            "وثائق ومذكرات",
            "*U",
            "*DF",

            // 🌍 المستوى 6: تصنيفات عامة وشاملة (الأضعف) — عناصر جديدة فقط
            "عالم",
            "سوريا",
            "*Sy"
        ];

        // سلّم الأولويات من لوحة 24 (15 ديسمبر 2026): يحلّ محل القائمة أعلاه إن وُجد
        const panelPriority = window.S24_PRIORITY;
        if (Array.isArray(panelPriority) && panelPriority.length) {
            priorityList.length = 0;
            panelPriority.forEach(function (k) {
                if (typeof k === 'string' && k && priorityList.indexOf(k) === -1) priorityList.push(k);
            });
        }

        // أقسام لوحة 24: الفروع في الأعلى (تغلب قسمها الأم) بترتيبها في اللوحة،
        // والأقسام الرئيسية الجديدة قبل المستوى 6، وحذف الأقسام الموقوفة من اللوحة
        const tagsNow = window.S24_TAGS || {};
        const br = window.S24_BRANCHES || {};
        // (15 ديسمبر 2026) فرع مكتوب في القائمة أدناه يبقى في مكانه حتى لو عُدّل لونه من اللوحة؛ الصاعد إلى الأعلى فروع اللوحة الجديدة فقط،
        // والموقوف من اللوحة يُحذف
        const brOff = window.S24_BRANCHES_OFF || {};
        const brNames = Object.keys(br).filter(function (k) { return priorityList.indexOf(k) === -1; })
            .sort(function (a, b) { return br[a].order - br[b].order; });
        for (let i = priorityList.length - 1; i >= 0; i--) {
            const k = priorityList[i];
            if (brOff[k] || (k.charAt(0) === '*' && window.S24_TAGS && !tagsNow[k])) priorityList.splice(i, 1);
        }
        priorityList.unshift.apply(priorityList, brNames);
        const lvl6 = priorityList.indexOf("عالم");
        Object.keys(tagsNow).forEach(function (k) {
            if (priorityList.indexOf(k) === -1) priorityList.splice(lvl6 > -1 ? priorityList.indexOf("عالم") : priorityList.length, 0, k);
        });

        let selectedLabel = null;
        let finalColor = "var(--sy-INT)"; 

        // تنفيذ البحث بناءً على المستويات الستة
        for (let priorityKey of priorityList) {
            for (let label of allLabels) {
                const textElement = label.querySelector('.sy-label-text');
                if (!textElement) continue;
                const currentText = normalizeArabic(textElement.innerText);

                // المطابقة
                if (normalizeArabic(priorityKey) === currentText) {
                    selectedLabel = label;
                    
                    // جلب اللون
                    for (let [key, color] of Object.entries(sectionColors)) {
                        if (normalizeArabic(key) === currentText) {
                             finalColor = color;
                        }
                    }
                    break; 
                }
            }
            if (selectedLabel) break; // وجدنا الأولوية الأعلى.. توقف فوراً
        }

        // خطة احتياطية: إذا لم نجد أي وسم من القائمة، خذ أي وسم ملون متوفر
        if (!selectedLabel) {
            for (let label of allLabels) {
                const textElement = label.querySelector('.sy-label-text');
                if (!textElement) continue;
                const currentText = normalizeArabic(textElement.innerText);

                for (let [key, color] of Object.entries(sectionColors)) {
                    if (normalizeArabic(key) === currentText) {
                        selectedLabel = label;
                        finalColor = color;
                        break;
                    }
                }
                if (selectedLabel) break;
            }
        }

        // تطبيق التغييرات
        if (selectedLabel) {
            // علامة الشارة المختارة: كود إخفاء الوسوم في misc.js يتجاوزها
            selectedLabel.classList.add('sy-badge-main');
            selectedLabel.style.removeProperty('display');
            selectedLabel.style.setProperty('display', 'flex', 'important'); 
            
            const genericSquare = selectedLabel.querySelector('.sy-generic-square');
            if (genericSquare && 
                !genericSquare.classList.contains('country-flag') && 
                !genericSquare.classList.contains('syria-flag-icon') && 
                !genericSquare.classList.contains('all-news-logo')) {
                
                genericSquare.style.setProperty('--page-color', finalColor);
                genericSquare.style.setProperty('background-color', finalColor, 'important');
                genericSquare.style.setProperty('border-color', finalColor, 'important');
            }

             // ترجمة الوسم من الأكواز إلى الأسماء الواضحة
             const labelTextEl = selectedLabel.querySelector('.sy-label-text');
             if (labelTextEl) {
            const originalText = labelTextEl.innerText.trim();
            const translatedText = labelTranslations[originalText] || originalText;
            labelTextEl.innerText = translatedText;
            }
        }
    }

        // التنفيذ
    applyUnifiedColors();
});
