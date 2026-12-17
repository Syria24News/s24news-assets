/* ============================================================
   S24News — رأس صفحة التسمية (عنوان القسم في صفحات /search/label/)
   ملف خارجي — لا يُعدَّل داخل قالب بلوجر
   يميّز أيضاً زر الصفحة الحالية في الترويسة (.sy-mosaic-item و.sy-related-btn) في كل الأقسام:
   خلفية بلون الزر، والنص أبيض أو داكن تلقائياً حسب وضوحه على ذلك اللون
   ============================================================ */

// تمييز زر الصفحة الحالية. يُستدعى قبل حدث load لأن config.js يبدّل بعده الرابط الظاهر إلى الاسم العربي
function s24MarkActiveButton(header) {
    function clean(p) { try { return decodeURIComponent(p).replace(/\/$/, ''); } catch (e) { return p; } }
    var here = clean(location.pathname);
    header.querySelectorAll('a.sy-mosaic-item, a.sy-related-btn').forEach(function (a) {
        if (clean(a.pathname) !== here) return;
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'page');
        var varName = a.classList.contains('sy-mosaic-item') ? '--mosaic-color' : '--sy-green';
        var hex = getComputedStyle(a).getPropertyValue(varName).trim();
        if (!/^#[0-9a-f]{6}$/i.test(hex)) return;
        // اللمعان النسبي: فوق 0.179 يكون النص الداكن أوضح من الأبيض
        var l = [1, 3, 5].map(function (i) {
            var c = parseInt(hex.substr(i, 2), 16) / 255;
            return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
        });
        if (0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2] > 0.179) a.classList.add('is-active-dark');
    });
}

// أزرار رأس القسم من تبويب «الأقسام» في لوحة 24 (17 ديسمبر 2026)
// window.S24_HEADER_BTNS (من config.js): { '*Sy': [ { title, style: 'tiles' | 'list', only, also: [أسماء], items: [ { n: اسم التسمية, t: النص الظاهر, c: لون } ] } ] }
// يظهر في صفحة القسم نفسه وفي صفحة أيّ زر من أزراره (أو اسم في also)، ويحلّ محل أزرار القالب في رأس الصفحة.
// only: المجموعة لا تظهر إلا في صفحات أزرارها وفي صفحات also (مثل «الدوريات» في صفحة «كرة قدم» وصفحات الدوريات وحدها).
// القسم الذي لا أزرار له في اللوحة لا يُمسّ (تبقى أزرار القالب احتياطاً). يُرجع true إن رسم شيئاً.
function s24PanelButtons(header) {
    var all = window.S24_HEADER_BTNS || {};
    var here;
    try { here = decodeURIComponent(location.pathname.split('/search/label/')[1] || '').replace(/\/$/, '').replace(/\+/g, ' '); }
    catch (e) { return false; }
    if (!here) return false;
    var code = null;
    Object.keys(all).some(function (k) {
        var hit = k === here || (all[k] || []).some(function (g) {
            return g && ((Array.isArray(g.items) && g.items.some(function (it) { return it && it.n === here; }))
                || (Array.isArray(g.also) && g.also.indexOf(here) > -1));
        });
        if (hit) code = k;
        return hit;
    });
    if (!code) return false;
    var tags = window.S24_TAGS || {}, br = window.S24_BRANCHES || {}, cc = window.S24_CATEGORY_COLORS || {};
    var secColor = (tags[code] && tags[code][2]) || '--sy-green';
    // لون الزر: لون القسم الرئيسي أو الفرع من اللوحة، ثم ألوان الكود، ثم لون القسم صاحب الرأس
    // لون مكتوب للزر في اللوحة (c: #RRGGBB أو متغيّر --sy-…) يغلب الكل
    function colorOf(n, c) {
        if (typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c)) return c;
        if (typeof c === 'string' && /^--[\w-]+$/.test(c)) return 'var(' + c + ')';
        if (tags[n] && tags[n][2]) return 'var(' + tags[n][2] + ')';
        if (br[n] && br[n].color) return 'var(' + br[n].color + ')';
        if (typeof cc[n] === 'string' && /^var\(/.test(cc[n])) return cc[n];
        return 'var(' + secColor + ')';
    }
    // النص الظاهر: المكتوب في اللوحة، ثم الاسم القصير للقسم الرئيسي، ثم «الاسم الظاهر» للفرع، ثم اسم التسمية
    function textOf(it) {
        return it.t || (tags[it.n] && tags[it.n][0]) || (br[it.n] && br[it.n].label) || it.n;
    }
    var frag = document.createDocumentFragment();
    all[code].forEach(function (g) {
        if (!g || !Array.isArray(g.items)) return;
        var items = g.items.filter(function (it) { return it && typeof it.n === 'string' && it.n; });
        if (!items.length) return;
        if (g.only && !items.some(function (it) { return it.n === here; })
            && !(Array.isArray(g.also) && g.also.indexOf(here) > -1)) return;
        if (g.title) {
            var h = document.createElement('h3');
            h.className = 'sy-related-title';
            h.textContent = String(g.title);
            frag.appendChild(h);
        }
        var tiles = g.style !== 'list';
        var box = document.createElement('div');
        box.className = tiles ? 'sy-mosaic-container' : 'sy-related-list';
        items.forEach(function (it) {
            var a = document.createElement('a');
            a.className = tiles ? 'sy-mosaic-item' : 'sy-related-btn';
            a.href = '/search/label/' + encodeURIComponent(it.n);
            if (tiles) {
                a.style.setProperty('--mosaic-color', colorOf(it.n, it.c));
                var sp = document.createElement('span');
                sp.className = 'sy-mosaic-text';
                sp.textContent = textOf(it);
                a.appendChild(sp);
            } else {
                a.textContent = textOf(it);
            }
            box.appendChild(a);
        });
        frag.appendChild(box);
    });
    if (!frag.childNodes.length) return false;
    // إزالة أزرار القالب من الرأس ثم وضع أزرار اللوحة مكانها (آخر الرأس، كما في القالب)
    header.querySelectorAll('.sy-mosaic-container, .sy-related-title, .sy-related-list').forEach(function (el) { el.remove(); });
    header.appendChild(frag);
    return true;
}

// أزرار جاءت من جلب جديد بعد رسم الصفحة (config.js): إعادة الرسم في الرأس الموجود
document.addEventListener('s24:header-btns', function () {
    if (location.pathname.indexOf('/search/label/') === -1) return;
    var header = document.getElementById('dynamic-tag-header') || document.querySelector('.sy-section-header');
    if (header && s24PanelButtons(header)) s24MarkActiveButton(header);
});

document.addEventListener("DOMContentLoaded", function() {
    if (window.location.href.indexOf("/search/label/") > -1) {  
        try {
            var storiesSection = document.getElementById("Stories_Section") || document.querySelector(".stories-container");
            var blogPostsArea = document.querySelector(".main-container");           
            var existingHeader = document.querySelector('.sy-section-header');
            
            if (existingHeader) {
                s24PanelButtons(existingHeader);
                s24MarkActiveButton(existingHeader);
                if (storiesSection) {
                    storiesSection.insertAdjacentElement('afterend', existingHeader);
                } else if (blogPostsArea) {
                    blogPostsArea.insertAdjacentElement("afterbegin", existingHeader);
                }
                return;
            }
            
            // أسماء الأقسام الكاملة من القاموس الموحد في config.js
            var labelTranslations = window.S24TagNames ? window.S24TagNames('full') : {};
            
            // ألوان الأقسام وأوصافها من القاموس الموحد في config.js
            var colorMap = window.S24TagNames ? window.S24TagNames('color') : {};
            // فروع لوحة 24 (تبويب «الأقسام»): لون رأس صفحة التسمية
            var panelBr = window.S24_BRANCHES || {};
            Object.keys(panelBr).forEach(function (k) { colorMap[k] = panelBr[k].color; });
            var descriptionMap = window.S24TagNames ? window.S24TagNames('desc') : {};
            
            var urlParts = window.location.href.split("/search/label/");
            if (urlParts[1]) {
                var tagRaw = urlParts[1].split("?")[0];
                var tagName = decodeURIComponent(tagRaw).replace(/\+/g, " "); 
                var cleanTagName = tagName.replace(/#/g, "");
                
                // 🔴 جديد: ترجمة إذا كان كوداً
                // اسم رأس الصفحة حسب «أماكن الظهور» في لوحة 24 (15 نوفمبر 2026)
                // وللفرع: «الاسم الظاهر» من لوحة 24 إن وُجد (15 ديسمبر 2026)
                var displayName = (window.S24TagName && window.S24TagName(cleanTagName, 'header'))
                    || (panelBr[cleanTagName] && panelBr[cleanTagName].label)
                    || labelTranslations[cleanTagName] || cleanTagName;
                var pageColor = colorMap[cleanTagName] || "--sy-green";
                var description = descriptionMap[cleanTagName] || 
                    ("أنت تتصفح آخر الأخبار والمستجدات الخاصة بـ " + displayName);
                
                var headerHTML = `
                    <div class="sy-section-header" id="dynamic-tag-header">
                        <div class="sy-section-title-row">
                            <span class="sy-generic-square" style="--page-color: var(${pageColor});"></span>
                            <h2 class="sy-section-title-text">${displayName}</h2>
                        </div>
                        <div class="sy-section-desc">
                            ${description}
                        </div>
                    </div>
                `;
                
                if (storiesSection) {
                    storiesSection.insertAdjacentHTML('afterend', headerHTML);
                } else if (blogPostsArea) {
                    blogPostsArea.insertAdjacentHTML("afterbegin", headerHTML);
                }
                // أزرار رأس القسم من لوحة 24 لصفحة لا رأس لها في القالب
                var dynHeader = document.getElementById('dynamic-tag-header');
                if (dynHeader && s24PanelButtons(dynHeader)) s24MarkActiveButton(dynHeader);
            }
        } catch (e) {}
    }
});
