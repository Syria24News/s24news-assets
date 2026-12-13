/* ============================================================
   S24News — مشغّل البث المباشر (playFast / loadVideoLibs)
   playFast تُستدعى من onclick داخل HTML القالب — يجب أن تبقى دالة عامة

   الإصدار 2.32 — 13 ديسمبر 2026: شريط صوت عمودي على الهاتف واللمس (s24TouchVolume) — الضغطة الأولى على أيقونة الصوت تفتح
   فوقها شريطاً عمودياً صغيراً (وتشغّل الصوت إن كان مكتوماً)، والضغطة عليها وهو مفتوح تكتم. لا يأخذ مكاناً في الشريط فلا يتحرك
   عداد الوقت، ويُغلق بعد ثوانٍ أو بلمسة خارجه. لا يُبنى على الآيفون والآيباد (iOS لا يسمح بتغيير مستوى الصوت من المواقع).

   الإصدار 2.31 — 12 ديسمبر 2026: مشغّل فيديو المقالات على الهاتف — الضغط على الصوت لا يدفع عداد الوقت خارج الشريط
   (s24-main.css: زر كتم بعرض ثابت بلا شريط مستوى على الهاتف واللمس)، وزرّا ±10 يحسبان من الهدف ما دام يوتيوب
   لم يصل إليه (بدل مهلة 1.5 ثانية) والعداد يعرض الهدف فوراً.

   الإصدار 2.30 — 11 ديسمبر 2026: زر المشاركة على الشاشات الكبيرة وحدها (1024px فأكثر مع فأرة)؛ حُذف من الهاتف والتابلت والشاشات
                الصغيرة بطلب حسان بعد أن لم يعمل على الهاتف، وحُذفت معه قائمة المشاركة في الجهاز
   الإصدار 2.29 — 11 ديسمبر 2026: زر المشاركة على الهاتف — إن لم تتوفر قائمة المشاركة في الجهاز أو رفضها المتصفح تُفتح نافذة
                المشاركة نفسها (بحجم يناسب الهاتف) بدل أن يبدو الزر معطّلاً
   الإصدار 2.28 — 11 ديسمبر 2026: زر المشاركة في مشغّل صفحة البث وحده (rt-live-page-player) ويختفي حين يصير عائماً. على
                الكمبيوتر يفتح نافذة فوق الفيديو: عنوان، وأزرار دائرية (واتساب، تيليغرام، فيسبوك، إكس)، وخانة «رابط مباشر» بزر نسخ،
                وتُغلق بـ ✕ أو Esc أو الضغط خارجها. على الهاتف قائمة المشاركة في الجهاز كما كانت. حُذف من المشغّلات الصغيرة
   الإصدار 2.27 — 11 ديسمبر 2026: شريط البث الحي بنمط الجزيرة (الترتيب فقط، بألوان الموقع) — شريط أسود ثابت وفوقه خط أخضر
                رفيع (رمادي عند الإيقاف أو بعيداً عن اللحظة الحالية)، «● مباشر» بجانب الصوت يساراً، وزر مشاركة وملء الشاشة
                يميناً، وشريط الصوت يظهر عند المرور، وزر صوت دائري أعلى يسار الصورة حين يعمل البث مكتوماً. للبث الحي وحده
                (الصنف s24-live)؛ الفيديو المسجّل وفيديو المقالات كما هما. لا قائمة جودة: يوتيوب لا يسمح للمواقع باختيارها
   الإصدار 2.26 — 11 ديسمبر 2026: «وضع الحدث الكبير» (S24Event، آخر الملف) — مفتاح في تبويب «البث» في لوحة 24 (الحقل event
                في live_stream/current) يحوّل الرئيسية إلى شاشة فيديو واحدة: خلفية داكنة وشعار القناة علامةً مائية، والفيديو
                في المنتصف بتوهج أخضر وفوقه «● مباشر» والعنوان، وشريط علوي خافت فيه الشعار و«دخول الموقع». يُطفأ وحده عند
                الموعد المحدد، ولا يُحذف شيء من الصفحة (طبقة فوقها فقط). المعاينة قبل التشغيل: /?s24event=preview
   الإصدار 2.25 — 11 ديسمبر 2026: البث الحي بلا تقديم ولا تأخير — في المشغّلات الثلاثة (صفحة البث ومعها العائم، والجانبي،
                والمرافق) يختفي شريط التقدم وزرّا ±10 ثوانٍ حين يكون المصدر بثاً حياً فعلاً (القناة دائماً، والفيديو برقم
                إن قال يوتيوب إنه حي)، وتظهر شارة «● مباشر» بجانب ملء الشاشة: النقطة حمراء عند حافة البث ورمادية بعد
                الإيقاف، والضغط عليها يعيد إلى اللحظة الحالية. الفيديو المسجّل في خانة البث وفيديو المقالات بأدواتهما كما هي.
                وأيقونة الصوت يسار شريطه في كل المشغّلات (s24-main.css)
   الإصدار 2.24 — 9 ديسمبر 2026: زرّا ±10 ثوانٍ يتراكمان عند الضغط المتتالي (كانت الضغطة الثانية تضيع على الموبايل)،
                ومؤشرا التقدم والصوت دائرتان على الشريط نفسه (s24-main.css)

   الإصدار 2.23 — 9 ديسمبر 2026: مشغّل فيديو المقالات — كل فيديو يوتيوب في متن المقالات (قديمها وجديدها، كمبيوتر
                وموبايل) بشكل مشغّل سوريا 24 (VideoJS + s24Skin)، مسجَّل في منسّق المشغّلات، مع حفظ الموضع؛
                وs24Skin(player, vod) بلا النقطة الحمراء للفيديو المسجّل. الإيقاف: ARTICLE_PLAYER_ON في قسمه
   الإصدار 2.22 — 27 نوفمبر 2026: صندوق التغطية في العمود الأيسر في كل الصفحات (الكمبيوتر فقط): في الرئيسية تحت المشغّل
                الجانبي كما كان، وفي غيرها أول العمود الأيسر؛ ما عدا lbs24n وlive وcoverages وquran وshorts،
                وكل صفحة فيها نص آيات قرآنية (مقالات الموسوعة القرآنية)، ووضع الصيانة
   الإصدار 2.21 — 26 نوفمبر 2026: صندوق التغطية في العمود الأيسر بالرئيسية تحت المشغّل الجانبي (الكمبيوتر فقط):
                آخر 4 أخبار من التغطية التي يختارها حسان في لوحة 24، من مستند واحد coverage_side/current
                (يكتبه Syria24_Coverage_Sync 2.8) — قراءة واحدة لكل زائر كل 5 دقائق
   الإصدار 2.20 — 17 نوفمبر 2026: شارة «الرئيسية» في شريط القنوات بصفحة البث؛ إن كان البث الرئيسي إحدى قنوات الشريط
                (زر «★ اجعلها الرئيسية» في لوحة 24) تبقى في مكانها بترتيب حسان بدل نقلها إلى أول الشريط؛
                وإن لم يكن منها يبقى أولاً كما كان (strip.mainIdx بدل strip.hasMain)
   الإصدار 2.19 — 11 نوفمبر 2026: إخفاء لوحة يوتيوب الرمادية عُمّم على المشغّلين الجانبي (الرئيسية) والمرافق،
                بدالة واحدة مشتركة s24HideUntilPlaying
   الإصدار 2.18 — 11 نوفمبر 2026: (1) شاشة صفحة البث تبقى على صورة الغلاف ودائرة التحميل حتى يبدأ الفيديو فعلاً،
                فلا تظهر لوحة يوتيوب الرمادية (النقاط الثلاث) أثناء التحميل. (2) زر ⤒ في العائم يُرجع الصندوق كاملاً
                تحت الهيدر بدل أن يُخفي الهيدرُ رأسه؛ وارتفاع الهيدر يُقرأ قيمةً فعلية (كان يُقرأ صفراً)
   الإصدار 2.17 — 10 نوفمبر 2026: حُذف حدث scroll من بدء المصغّر (سلايدر الفيديو كان يطلقه وحده)
   الإصدار 2.16 — 10 نوفمبر 2026: المشغّل المصغّر على الموبايل يبدأ عند أول تفاعل للزائر بدل حدث load (السرعة)
   الإصدار 2.15 — 9 نوفمبر 2026: معرّف القناة بالمشغّل المتفق عليه نفسه (VideoJS)، ويرجع إلى إطار يوتيوب إن رفضه يوتيوب
   الإصدار 2.14 — 9 نوفمبر 2026: شكل ثابت للمشغّل — النقطة الحمراء موحّدة داخل s24Skin، وانتظار ملف يوتيوب قبل التشغيل،
                ومهلة 15 ثانية للمرافق قبل الرجوع إلى مشغّل يوتيوب
   الإصدار 2.13 — 8 نوفمبر 2026: مكتبات VideoJS في الرئيسية تُحمَّل عند الضغط على المشغّل الجانبي فقط
   الإصدار 2.11 — 4 نوفمبر 2026: منسّق المشغّلات — مشغّل واحد يعمل في الاتجاهين (المرافق والجانبي)، من أي زر؛
                والمرافق على البث الرئيسي نفسه يُطوى حين يبدأ الجانبي؛ لا عودة تلقائية (بقرار حسان)
   الإصدار 2.7 — 2 نوفمبر 2026: المشغّل المرافق يتبع القارئ بين الصفحات (الكمبيوتر)، و?ch= لفتح صفحة البث على قناة
                (سطر القنوات تحت المشغّل الجانبي في الرئيسية حُذف بقرار حسان)
   الإصدار 2.6 — 1 نوفمبر 2026: التغطية المباشرة النشطة (آخر 5 أخبار) تحت الشاشة فوق «أحدث الأخبار»
   الإصدار 2.5 — 1 نوفمبر 2026: المشغّل العائم على الكمبيوتر (يُسحب ويُحفظ موضعه) حين يخرج الصندوق من الصورة
   الإصدار 2.4 — 1 نوفمبر 2026: «أحدث الأخبار» أولاً ثم «شاهد أيضاً» تحتها؛ وتثبيت الشاشة فوق الأخبار على الموبايل
   الإصدار 2.3 — 1 نوفمبر 2026: «شاهد أيضاً» تحت صندوق البث (فيديوهات *V)، و«أحدث الأخبار» احتياطاً
   الإصدار 2.2 — 1 نوفمبر 2026: على الشاشات العريضة (≥1450px) الشاشة يميناً والقنوات يساراً
                داخل العمود الأوسط، و«أحدث الأخبار» تحت صندوق البث (خلاصة بلوغر)
   الإصدار 2.1 — 30 أكتوبر 2026: شريط القنوات تحت شاشة صفحة البث (الحقل channels)
   الإصدار 2.0 — 18 أكتوبر 2026: إعدادات البث من لوحة 24 (تبويب «البث»)
   المصدر: مستند Firestore واحد live_stream/current عبر S24Feed (utils.js)
     mode      'video' فيديو محدد | 'channel' البث الجاري لقناة
     videoId   رقم فيديو يوتيوب (11 حرفاً)     channelId  معرّف القناة UC...
     onAir     false = البث متوقف: رسالة في صفحة البث وإخفاء المشغّل المصغّر
     title     عنوان اختياري (يظهر في شاشة القفل)   poster  صورة غلاف اختيارية
   المشغّلات الثلاثة هنا: صفحة البث (playFast)، والجانبي في الرئيسية (playSidebarFast —
   نُقل من القالب في 18 أكتوبر)، والمصغّر في الرئيسية (initMiniLive / closeMiniLive —
   نُقل من القالب في 18 أكتوبر أيضاً).
   يُقرأ فقط حيث يوجد مشغّل (صفحة البث والرئيسية)، مع كاش 15 دقيقة في الرئيسية
   ودقيقة في صفحة البث. إن فشل الجلب يبقى LIVE_CONFIG (ودجت القالب أو الاحتياطي أدناه).
   ============================================================ */

/* ============ الغلاف ورسالة الانقطاع (3 نوفمبر 2026) ============
   الغلاف: رابط «صورة الغلاف» من اللوحة، وإلا صورة البث نفسه من يوتيوب (فيديو برقم)، وإلا خلفية داكنة بلا صورة.
   الانقطاع: حين يُبلغ VideoJS أن البث انتهى أو تعذّر تشغيله، تظهر رسالة الموقع بدل رسالة يوتيوب. */
// ارتفاع الهيدر المثبّت + شريط العاجل بالبكسل (2.18). المتغيّر --sticky-top-offset مكتوب بصيغة calc()،
// وقراءته بـ getPropertyValue تعيد النص لا الرقم، فيلزم قياسه على عنصر مؤقت
function s24StickyTop() {
    var p = document.createElement('div');
    p.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;top:0;width:0;' +
        'height:calc(var(--sticky-top-offset, 0px) + var(--s24-breaking-h, 0px))';
    document.body.appendChild(p);
    var h = p.offsetHeight;
    p.remove();
    return h;
}
function s24Poster() {
    var c = window.LIVE_CONFIG || {};
    if (c.posterImage) return c.posterImage;
    var mode = window.S24Live && S24Live.state ? S24Live.state.mode : 'video';
    return mode === 'video' && c.videoId ? 'https://i.ytimg.com/vi/' + c.videoId + '/hqdefault.jpg' : '';
}
function s24SetPoster(img) {
    if (!img) return;
    var u = s24Poster();
    if (u) {
        img.onerror = function () { img.style.visibility = 'hidden'; };   // صورة تعذّر تحميلها: لا أيقونة مكسورة
        if (img.src !== u) img.src = u;
        img.style.visibility = '';
    }
    else { img.removeAttribute('src'); img.style.visibility = 'hidden'; if (img.parentElement) img.parentElement.style.background = '#111'; }
}
function s24ShowDown(host) {
    if (!host || host.querySelector('.s24-live-down')) return;
    var d = document.createElement('div');
    d.className = 's24-live-offair s24-live-down';
    d.setAttribute('role', 'status');
    d.innerHTML = '<strong>البث متوقف حالياً</strong><span>تابعونا، سيعود البث المباشر قريباً</span>';
    host.appendChild(d);
}
function s24WatchDown(player, loaderId) {
    function down() {
        if ((player.isDisposed && player.isDisposed()) || player.s24Guard) return;   // s24Guard: محاولة القناة ما زالت جارية
        try { player.pause(); } catch (e) {}
        var l = loaderId && document.getElementById(loaderId);
        if (l) l.style.display = 'none';
        s24ShowDown(player.el());
    }
    player.on('error', down);
    player.on('ended', down);
}

/* ============ الاحتياطي: يعمل البث حتى لو حُذف ودجت «إعدادات البث المباشر» ============ */
if (typeof window.LIVE_CONFIG === 'undefined') {
    window.LIVE_CONFIG = {
        videoId: "HQnkyS2u-Ks",
        posterImage: ""   // الغلاف من حقل «صورة الغلاف» في تبويب البث فقط (3 نوفمبر 2026: حُذفت الصورة الخضراء)
    };
}
if (typeof window.getLiveUrl !== 'function') {
    window.getLiveUrl = function () {
        return "https://www.youtube.com/watch?v=" + window.LIVE_CONFIG.videoId;
    };
}

/* ============ S24Live: جلب إعدادات اللوحة وتطبيقها على المشغّلات ============ */
window.S24Live = (function () {
    var state = { mode: 'video', onAir: true, channelId: '', title: '' };
    var ready = null;
    var isLivePage = window.location.pathname === "/p/live.html";

    // رابط التضمين المباشر (iframe) للمصغّر ولوضع القناة في صفحة البث
    function embedUrl(extra) {
        var base = state.mode === 'channel' && state.channelId
            ? "https://www.youtube.com/embed/live_stream?channel=" + encodeURIComponent(state.channelId) + "&"
            : "https://www.youtube.com/embed/" + encodeURIComponent(window.LIVE_CONFIG.videoId) + "?";
        return base + extra;
    }
    var MINI_PARAMS = "autoplay=1&mute=1&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1";

    function apply(d) {
        if (!d || !d.mode) return;                       // لا مستند أو فشل = يبقى LIVE_CONFIG كما هو
        lastDoc = d;
        state.mode = d.mode === 'channel' && d.channelId ? 'channel' : 'video';
        state.onAir = d.onAir !== false;
        state.channelId = d.channelId || '';
        state.title = d.title || '';
        state.event = d.event && typeof d.event === 'object' ? d.event : null;   // 2.26: وضع الحدث الكبير
        if (d.videoId) window.LIVE_CONFIG.videoId = d.videoId;
        if (d.poster) window.LIVE_CONFIG.posterImage = d.poster;

        // صورة الغلاف في صفحة البث (ما دام المشغّل لم يبدأ)
        var poster = document.getElementById('main-fake-poster');
        if (poster && !isPlayerActive) s24SetPoster(poster);

        // المشغّل الجانبي في الرئيسية: الغلاف، ورسالة «البث متوقف» حين يكون متوقفاً
        // (3 نوفمبر 2026، بطلب حسان: يبقى ظاهراً ولا يختفي — كان يُخفى كله)
        var side = document.querySelector('.live-tv-widget');
        if (side) {
            var sp = document.getElementById('fake-poster-img');
            if (sp && !sidebarPlayerActive) s24SetPoster(sp);
            if (!sidebarPlayerActive) offAir(document.getElementById('video-placeholder'), 's24-side-offair', 'sidebar-play-btn', !state.onAir);
        }

        // المشغّل المصغّر في الرئيسية
        var mini = document.getElementById('miniLiveWidget');
        if (mini) {
            if (!state.onAir) {
                if (typeof window.closeMiniLive === 'function') window.closeMiniLive();
                else mini.style.display = 'none';
            } else {
                var ifr = document.getElementById('mini-live-iframe');
                if (ifr && ifr.src && ifr.src !== 'about:blank') {
                    var u = embedUrl(MINI_PARAMS);
                    if (ifr.src !== u) ifr.src = u;
                }
            }
        }

        // صفحة البث: رسالة بدل زر التشغيل حين يكون البث متوقفاً
        if (isLivePage && !isPlayerActive) offAir(document.getElementById('main-video-placeholder'), 's24-live-offair', 'btn-overlay', !state.onAir);

        // صفحة البث: شريط القنوات تحت الشاشة (من المستند نفسه، بلا قراءة إضافية)
        if (isLivePage) renderStrip(d);

        try { document.dispatchEvent(new CustomEvent('s24:live-config', { detail: state })); } catch (e) {}
    }

    // رسالة «البث متوقف» على الشاشة كلها (3 نوفمبر 2026): كانت داخل زر التشغيل الصغير (68×48)
    // فتنكسر كلمة كلمة. الآن طبقة بعرض الشاشة فوق الغلاف، ويُخفى زر التشغيل ما دامت ظاهرة.
    function offAir(host, id, btnId, on) {
        if (!host) return;
        var el = document.getElementById(id), btn = document.getElementById(btnId);
        if (on) {
            if (!el) {
                el = document.createElement('div');
                el.className = 's24-live-offair s24-live-stop';
                el.id = id;
                el.setAttribute('role', 'status');
                el.innerHTML = '<strong>البث متوقف حالياً</strong><span>تابعونا، سيعود البث المباشر قريباً</span>';
                host.appendChild(el);
            }
            if (btn) btn.style.display = 'none';
        } else if (el) {
            el.remove();
            if (btn) btn.style.display = '';
        }
    }

    /* ============ شريط القنوات (صفحة البث فقط) ============
       channels: [{ name, kind 'video'|'channel', id, logo }] — حتى 10 قنوات.
       الضغط على قناة يبدّل المشغّل داخل متصفح الزائر فقط، ولا يقرأ من Firestore. */
    var ID_RE = { video: /^[\w-]{11}$/, channel: /^UC[\w-]{22}$/ };
    var strip = { items: [], active: -1, mainIdx: -1 };   // mainIdx: موضع البث الرئيسي في الشريط (-1 = متوقف)

    function escTxt(v) {
        return String(v || '').replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; });
    }
    // صورة المصغّر: الشعار إن وُجد، وإلا صورة الفيديو من يوتيوب (القناة بلا شعار = الحرف الأول من اسمها)
    function thumbOf(c) {
        if (c.logo && /^https:\/\/[^\s"'<>]+$/i.test(c.logo)) return c.logo;
        return c.kind === 'video' ? 'https://i.ytimg.com/vi/' + c.id + '/mqdefault.jpg' : '';
    }

    /* ============ تخطيط صفحة البث (2.2) ============
       غلاف .s24-live-split يجمع الشاشة وشريط القنوات: على الشاشات العريضة (≥1450px) صف واحد
       مثبّت، الشاشة يميناً والقنوات يساراً؛ وتحت ذلك display: contents فيبقى الشريط تحت الشاشة.
       يُبنى عند تحميل الصفحة قبل تشغيل أي مشغّل، لأن نقل إطار يوتيوب بعد تشغيله يعيد تحميله. */
    function ensureSplit() {
        var host = document.getElementById('main-video-placeholder');
        if (!host) return null;
        var split = host.parentElement;
        if (split && split.classList.contains('s24-live-split')) return split;
        split = document.createElement('div');
        split.className = 's24-live-split';
        host.insertAdjacentElement('beforebegin', split);
        split.appendChild(host);
        return split;
    }

    /* تحت صندوق البث، في موضع «إقرأ المزيد» نفسه في المقالات (بعد .post.hentry) — 2.4:
       أولاً «أحدث الأخبار» (3 بطاقات .sy-related-*)، ثم تحتها «شاهد أيضاً»: شريط أفقي من فيديوهات
       الموقع (الوسم *V، كسلايدر الرئيسية والشورتس)، كل بطاقة تفتح الفيديو في مشغّل الشورتس.
       يُحجز موضع القسمين فوراً بالترتيب، فلا يتبدّل ترتيبهما مهما سبق أحد الطلبين الآخر.
       المصدر خلاصة بلوغر في الحالتين: بلا أي كلفة على Firestore. */
    var VIDEO_LABEL = '*V', VIDEO_COUNT = 8, LATEST_COUNT = 3;
    var THUMB_PH = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23222'/%3E%3C/svg%3E";
    function feedLink(e) {
        var l = (e.link || []).filter(function (x) { return x.rel === 'alternate'; })[0];
        return l ? l.href : '';
    }
    function feedThumb(e) {
        return e.media$thumbnail ? e.media$thumbnail.url
            .replace(/\/s[0-9]+(-c)?\//, '/w400-h225-c/')
            .replace(/=s[0-9]+(-c)?$/, '=w400-h225-c') : '';
    }
    function getFeed(url) {
        return fetch(url).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
            .then(function (d) { return ((d.feed || {}).entry || []).filter(feedLink); });
    }
    // قسم فارغ مخفي يُملأ حين تصل بياناته
    function section(id) {
        var box = document.createElement('div');
        box.id = id;
        box.className = 'sy-related-posts-container';
        box.hidden = true;
        return box;
    }
    function fill(box, title, body) {
        var h = document.createElement('h3');
        h.className = 'sy-related-main-title';
        h.textContent = title;
        box.appendChild(h);
        box.appendChild(body);
        box.hidden = false;
    }
    /* ============ التغطية المباشرة تحت الشاشة (2.6) ============
       إن كانت هناك تغطية ظاهرة (بمنطق صندوق الرئيسية نفسه: مثبّتة، أو نشطة وفيها خبر خلال 24 ساعة)
       يظهر فوق «أحدث الأخبار» آخر 5 أخبار منها مع رابط التغطية كاملة؛ وإلا لا يظهر شيء.
       القراءات: مستند coverage_groups/current (عبر S24Feed) + استعلام واحد حتى 8 أخبار، وكلاهما
       مخبّأ 5 دقائق على جهاز الزائر؛ ويُحدَّث كل 5 دقائق ما دامت الصفحة ظاهرة والتغطية قائمة. */
    var COV_TTL = 5 * 60 * 1000, COV_SHOW = 5, COV_WINDOW = 24 * 60 * 60 * 1000;
    var FS_QUERY = 'https://firestore.googleapis.com/v1/projects/s24n-views/databases/(default)/documents:runQuery';
    function covNum(v) { return Number(v) || 0; }
    function covShown(id, d, now) {
        var st = (d.statuses || {})[id] || 'active';
        if (st === 'pinned') return true;
        if (st === 'closed' || st === 'inactive') return false;
        var last = covNum((d.lastAt || {})[id]), start = covNum((d.since || {})[id]);
        return !!last && last >= start && last >= now - COV_WINDOW;
    }
    function covPick(d) {
        var now = Date.now(), best = null;
        Object.keys(d.groups || {}).forEach(function (id) {
            if (!covShown(id, d, now)) return;
            var pinned = (d.statuses || {})[id] === 'pinned';
            var last = covNum((d.lastAt || {})[id]);
            if (!best || (pinned && !best.pinned) || (pinned === best.pinned && last > best.last))
                best = { id: id, name: d.groups[id], pinned: pinned, last: last, since: covNum((d.since || {})[id]) };
        });
        return best;
    }
    function covItems(g) {
        var key = 's24_live_cov_' + g.id;
        var c = window.S24Cache && window.S24Cache.get(key, COV_TTL);
        if (c && c.last === g.last) return Promise.resolve(c.items);
        return fetch(FS_QUERY, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ structuredQuery: {
                from: [{ collectionId: 'live_coverage' }],
                where: { fieldFilter: { field: { fieldPath: 'groupId' }, op: 'EQUAL', value: { stringValue: g.id } } },
                orderBy: [{ field: { fieldPath: 'timestamp' }, direction: 'DESCENDING' }],
                limit: 8
            } })
        }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(function (rows) {
              var items = (rows || []).filter(function (x) { return x.document; }).map(function (x) {
                  return window.S24Feed.fsVal({ mapValue: { fields: x.document.fields || {} } }) || {};
              }).filter(function (n) {
                  return !n.hidden && n.title && covNum(n.timestamp) >= g.since;   // كما في lbs24n: الأقدم من بداية التغطية لا يُعرض
              }).slice(0, COV_SHOW).map(function (n) {
                  return { t: covNum(n.timestamp), title: n.title, url: n.url || '', urgent: !!n.isUrgent };
              });
              if (window.S24Cache) window.S24Cache.set(key, { last: g.last, items: items });
              return items;
          });
    }
    var covFmt = null;
    function covTime(ms) {
        try {
            covFmt = covFmt || new Intl.DateTimeFormat('ar-u-nu-latn', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Damascus' });
            return covFmt.format(new Date(ms));
        } catch (e) { return ''; }
    }
    function renderCoverage(box) {
        if (!window.S24Feed) return;
        var draw = function () {
            if (document.hidden) return;
            window.S24Feed.get('coverage_groups/current', { key: 's24_live_cov_groups', ttl: COV_TTL }).then(function (d) {
                var g = d && covPick(d);
                if (!g) { box.hidden = true; box.innerHTML = ''; return null; }
                return covItems(g).then(function (items) {
                    if (!items.length) { box.hidden = true; box.innerHTML = ''; return; }
                    box.innerHTML = '';
                    var head = document.createElement('div');
                    head.className = 's24-cov-head';
                    head.innerHTML = '<h3 class="sy-related-main-title"><span class="pulse-dot" aria-hidden="true"></span> تغطية مباشرة: <span class="s24-cov-name"></span></h3>' +
                        '<a class="s24-cov-all">التغطية كاملة &rsaquo;</a>';
                    head.querySelector('.s24-cov-name').textContent = g.name || '';
                    head.querySelector('.s24-cov-all').href = '/p/lbs24n.html?tab=' + encodeURIComponent(g.id);
                    var list = document.createElement('ol');
                    list.className = 's24-cov-list';
                    items.forEach(function (n) {
                        var li = document.createElement('li');
                        li.className = 's24-cov-item' + (n.urgent ? ' is-urgent' : '');
                        var el = document.createElement(n.url ? 'a' : 'span');
                        el.className = 's24-cov-link';
                        if (n.url) el.href = n.url;
                        el.innerHTML = '<time class="s24-cov-time"></time><span class="s24-cov-title"></span>';
                        el.querySelector('time').textContent = covTime(n.t);
                        el.querySelector('time').setAttribute('datetime', new Date(n.t).toISOString());
                        el.querySelector('.s24-cov-title').textContent = n.title;
                        li.appendChild(el);
                        list.appendChild(li);
                    });
                    box.appendChild(head);
                    box.appendChild(list);
                    box.hidden = false;
                });
            }).catch(function () {});
        };
        draw();
        setInterval(draw, COV_TTL);
        document.addEventListener('visibilitychange', function () { if (!document.hidden) draw(); });
    }

    function renderMore() {
        var host = document.getElementById('main-video-placeholder');
        var anchor = host && (host.closest('.post.hentry') || host.closest('.live-stream-wrapper'));
        if (!anchor || document.getElementById('s24-live-latest')) return;
        var cov = section('s24-live-cov'), latest = section('s24-live-latest'), watch = section('s24-live-watch');
        anchor.insertAdjacentElement('afterend', cov);
        cov.insertAdjacentElement('afterend', latest);
        latest.insertAdjacentElement('afterend', watch);

        // 0) التغطية المباشرة النشطة (إن وُجدت) فوق كل شيء — 2.6
        renderCoverage(cov);

        // 1) أحدث الأخبار (بلا مقالات الموسوعة)
        getFeed('/feeds/posts/summary?alt=json&max-results=' + (LATEST_COUNT + 6)).then(function (all) {
            var list = all.filter(function (e) {
                return !(e.category || []).some(function (c) { return c.term === 'الموسوعة'; });
            }).slice(0, LATEST_COUNT);
            if (!list.length) return;
            var grid = document.createElement('div');
            grid.className = 'sy-related-grid';
            list.forEach(function (e) {
                var a = document.createElement('a');
                a.className = 'sy-related-card';
                a.href = feedLink(e);
                a.innerHTML = '<div class="sy-related-thumb"><img loading="lazy" alt=""></div>' +
                    '<div class="sy-related-info"><h3 class="sy-related-card-title"></h3></div>';
                var src = feedThumb(e);
                if (src) a.querySelector('img').src = src;
                a.querySelector('h3').textContent = e.title.$t;
                grid.appendChild(a);
            });
            fill(latest, 'أحدث الأخبار', grid);
        }).catch(function () {});

        // 2) شاهد أيضاً (لا يظهر إن لم توجد فيديوهات)
        getFeed('/feeds/posts/summary/-/' + encodeURIComponent(VIDEO_LABEL) +
                '?alt=json&orderby=published&max-results=' + VIDEO_COUNT).then(function (list) {
            if (!list.length) return;
            var row = document.createElement('div');
            row.className = 's24-watch-row';
            list.forEach(function (e) {
                var m = (e.id.$t || '').match(/post-(\d+)/);
                var a = document.createElement('a');
                a.className = 's24-watch-card';
                a.href = m ? '/p/shorts.html?id=' + m[1] : feedLink(e);
                a.innerHTML = '<span class="s24-watch-thumb"><img loading="lazy" alt="">' +
                    '<span class="s24-watch-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>' +
                    '<span class="s24-watch-tag">فيديو</span></span>' +
                    '<span class="s24-watch-title"></span>';
                a.querySelector('img').src = feedThumb(e) || THUMB_PH;
                a.querySelector('.s24-watch-title').textContent = e.title.$t;
                row.appendChild(a);
            });
            fill(watch, 'شاهد أيضاً', row);
        }).catch(function () {});
    }

    function renderStrip(d) {
        var host = document.getElementById('main-video-placeholder');
        if (!host) return;
        var list = (Array.isArray(d.channels) ? d.channels : []).filter(function (c) {
            return c && ID_RE[c.kind] && ID_RE[c.kind].test(c.id || '');
        }).slice(0, 10);
        var box = document.getElementById('s24-ch-strip');
        if (!list.length) { if (box) box.remove(); return; }

        // البث الرئيسي (2.20): إن كان إحدى قنوات الشريط يبقى في مكانها (ترتيب اللوحة) وعليه شارة «الرئيسية»؛
        // وإلا يُضاف أول الشريط كما كان. متوقف = لا رئيسي في الشريط (وتُحذف نسخته منه كما كان)
        var main = {
            name: state.title || 'البث الرئيسي', kind: state.mode,
            id: state.mode === 'channel' ? state.channelId : window.LIVE_CONFIG.videoId,
            logo: window.LIVE_CONFIG.posterImage || ''
        };
        var same = function (c) { return c.kind === main.kind && c.id === main.id; };
        var at = -1;
        for (var q = 0; q < list.length; q++) { if (same(list[q])) { at = q; break; } }
        if (!state.onAir) { strip.items = list.filter(function (c) { return !same(c); }); strip.mainIdx = -1; }
        else if (at >= 0) { strip.items = list.slice(); strip.mainIdx = at; }
        else { strip.items = [main].concat(list); strip.mainIdx = 0; }
        strip.active = strip.mainIdx;

        // القناة المطلوبة (2.7): ?ch= من سطر الرئيسية، أو القناة التي يتبعها المشغّل المرافق — تُختار دون تشغيل
        if (!strip.picked) {
            strip.picked = true;
            var want = '';
            try { want = new URLSearchParams(location.search).get('ch') || ''; } catch (e) {}
            if (!want) { var f = followGet(); if (f && !f.main) want = f.id; }
            for (var w = 0; want && w < strip.items.length; w++) {
                if (strip.items[w].id === want) { if (w !== strip.active) select(w); break; }
            }
        }

        if (!box) {
            box = document.createElement('div');
            box.id = 's24-ch-strip';
            box.className = 's24-ch-strip';
            box.setAttribute('role', 'group');
            box.setAttribute('aria-label', 'القنوات');
            ensureSplit().appendChild(box);
            // موضع الشريط المثبّت = موضع تثبيت الشاشة + ارتفاعها، يُقاس لحظياً
            // (يتغيّر مع حجم النافذة وظهور شريط العاجل)
            var pending = false;
            var setTop = function () {
                pending = false;
                var t = parseFloat(getComputedStyle(host).top) || 0;
                box.style.top = (t + host.offsetHeight) + 'px';
            };
            var queue = function () { if (!pending) { pending = true; requestAnimationFrame(setTop); } };
            setTop();
            if (window.ResizeObserver) new ResizeObserver(queue).observe(host);
            window.addEventListener('resize', queue);
            window.addEventListener('scroll', queue, { passive: true });
            box.addEventListener('click', function (e) {
                var b = e.target.closest('.s24-ch');
                if (b) switchTo(+b.getAttribute('data-i'));
            });
        }
        box.innerHTML = strip.items.map(function (c, i) {
            var t = thumbOf(c), on = i === strip.active, isMain = i === strip.mainIdx;
            return '<button type="button" class="s24-ch' + (on ? ' is-active' : '') + (isMain ? ' is-main' : '') + '" data-i="' + i + '" aria-pressed="' + on + '">' +
                '<span class="s24-ch-thumb">' + (t ? '<img src="' + escTxt(t) + '" alt="" loading="lazy">' : '<b>' + escTxt((c.name || '؟').charAt(0)) + '</b>') +
                (isMain ? '<span class="s24-ch-badge">الرئيسية</span>' : '') + '</span>' +
                '<span class="s24-ch-name">' + escTxt(c.name || 'قناة') + '</span></button>';
        }).join('');
    }

    function switchTo(i) {
        var c = strip.items[i];
        if (!c || i === strip.active) return;
        ss(FOLLOW_OFF, null);                     // اختيار قناة = عودة للمتابعة إن كان القارئ قد أغلق المرافق
        select(i);
        restartMain();
    }

    // اختيار قناة في الشريط دون تشغيل (2.7)
    function select(i) {
        var c = strip.items[i];
        strip.active = i;
        state.mode = c.kind;
        state.onAir = true;                       // اختيار الزائر لقناة = تشغيلها حتى لو كان الرئيسي متوقفاً
        state.title = c.name || '';
        if (c.kind === 'channel') state.channelId = c.id;
        else window.LIVE_CONFIG.videoId = c.id;
        var bs = document.querySelectorAll('#s24-ch-strip .s24-ch');
        for (var k = 0; k < bs.length; k++) {
            bs[k].classList.toggle('is-active', k === i);
            bs[k].setAttribute('aria-pressed', String(k === i));
        }
        var poster = document.getElementById('main-fake-poster');
        if (poster && !window.isPlayerActive && c.kind === 'video') poster.src = 'https://i.ytimg.com/vi/' + c.id + '/hqdefault.jpg';
    }

    /* ============ المشغّل العائم (2.5) — الكمبيوتر فقط (≥1024px) ============
       حين يخرج صندوق البث من الصورة أثناء التمرير، ينتقل المشغّل نفسه إلى نافذة صغيرة عائمة
       (position: fixed — لا يُنقل العنصر في الصفحة، فلا يُعاد تحميل إطار يوتيوب). يسحبها القارئ
       من شريطها الأسود إلى أي مكان ويُحفظ موضعها؛ ⤒ يعيد للشاشة، ✕ يغلقها حتى يعود للصندوق.
       لا تظهر إلا بعد تشغيل البث. على الموبايل الشاشة مثبّتة أصلاً (2.4)، فلا عائم. */
    function initFloat() {
        var host = document.getElementById('main-video-placeholder');
        var box = host && host.closest('.live-stream-wrapper');
        if (!host || !box || document.querySelector('.s24-float-bar')) return;
        // الحجم مشترك مع المرافق (3 نوفمبر 2026): أساسي 380، من 240 إلى 640 بالسحب من المقبض
        var W = pSize(), H = 0, BAR = 30, KEY = 's24_float_pos';
        var mq = window.matchMedia('(min-width: 1024px)');

        var bar = document.createElement('div');
        bar.className = 's24-float-bar';
        bar.innerHTML = '<span><span class="s24-float-dot">●</span> مباشر</span><span>' +
            '<button type="button" data-a="up" title="العودة إلى الشاشة" aria-label="العودة إلى الشاشة">⤒</button>' +
            '<button type="button" data-a="x" title="إغلاق" aria-label="إغلاق">✕</button></span>';
        // المقبض دائماً في الشريط الأسود العلوي (3 نوفمبر 2026، بطلب حسان: الشريط السفلي كان يبدو زائداً تحت أزرار VideoJS)
        var rs = document.createElement('span');
        rs.className = 's24-follow-rs s24-float-rs';
        rs.title = 'اسحب لتكبير المشغّل أو تصغيره';
        rs.innerHTML = '<svg viewBox="0 0 16 16" width="16" height="16"><path d="M2 10 L10 2 M2 14 L14 2"/></svg>';
        bar.appendChild(rs);
        document.body.appendChild(bar);

        var pos = null;
        try { pos = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
        if (!pos || typeof pos.x !== 'number') pos = { x: 20, y: window.innerHeight - Math.round(W * 9 / 16) - BAR - 90 };

        // الحاويات المثبّتة (sticky) حول الشاشة تصنع طبقة أدنى من الهيدر (z-index 10000)، فكان الهيدر يغطي
        // الفيديو في صفحة البث وحدها (3 نوفمبر 2026). ما دام عائماً تُرفع طبقاتها فوق الهيدر ثم تُعاد.
        var lifted = [];
        function lift(on) {
            if (!on) { lifted.forEach(function (el) { el.style.removeProperty('z-index'); }); lifted = []; return; }
            for (var el = host.parentElement; el && el !== document.body; el = el.parentElement) {
                var cs = getComputedStyle(el);
                if (cs.position !== 'static' && cs.zIndex !== 'auto') { el.style.setProperty('z-index', '10001', 'important'); lifted.push(el); }
            }
        }
        var gripB = false, gripR = false;
        function size() {
            var iw = document.documentElement.clientWidth;
            var w = Math.min(Math.max(W, P_MIN), Math.max(P_MIN, Math.min(P_MAX, iw - 32)));
            H = Math.round(w * 9 / 16);
            [host, bar].forEach(function (el) { el.style.setProperty('--s24-fw', w + 'px'); });
            host.style.setProperty('--s24-fh', H + 'px');
            return w;
        }
        function extra() { return BAR + H; }
        // المقبض في الزاوية العليا المقابلة لجهة المشغّل من الشاشة؛ وفي النصف الأعلى يكبر نحو الأسفل
        function gripSide(w) {
            gripR = pos.x + w / 2 < document.documentElement.clientWidth / 2;
            gripB = pos.y + (BAR + H) / 2 < window.innerHeight / 2;
            bar.classList.toggle('grip-r', gripR);
        }
        // الموضع يُكتب بأولوية important ليغلب قواعد التثبيت (top !important) في s24-main.css
        function draw(w) {
            bar.style.left = pos.x + 'px';
            bar.style.top = pos.y + 'px';
            host.style.setProperty('left', pos.x + 'px', 'important');
            host.style.setProperty('top', (pos.y + BAR) + 'px', 'important');
        }
        function place() {
            var w = size();
            gripSide(w);
            pos.x = Math.min(Math.max(0, pos.x), Math.max(0, document.documentElement.clientWidth - w));
            pos.y = Math.min(Math.max(0, pos.y), Math.max(0, window.innerHeight - extra()));
            draw(w);
        }
        var floating = false, dismissed = false;
        function started() { return !!host.querySelector('.video-js, iframe'); }
        function setFloat(on) {
            if (on === floating) return;
            floating = on;
            if (on) { box.style.minHeight = box.offsetHeight + 'px'; lift(true); place(); }   // حجز المكان فلا تقفز الصفحة
            else { box.style.minHeight = ''; lift(false); host.style.removeProperty('left'); host.style.removeProperty('top'); }
            host.classList.toggle('s24-float', on);
            var sp = window.videojs && videojs.getPlayer && videojs.getPlayer('rt-live-page-player');   // 2.28: لا نافذة مشاركة في العائم
            if (on && sp && sp.s24CloseShare) sp.s24CloseShare();
            bar.classList.toggle('on', on);
        }
        function check() {
            if (!mq.matches) return setFloat(false);
            if (stickyH < 0) stickyH = s24StickyTop();
            var top = stickyH;
            var out = box.getBoundingClientRect().bottom < top + 60;
            if (!out) dismissed = false;
            setFloat(out && !dismissed && started());
        }
        var queued = false, stickyH = -1;   // ارتفاع الهيدر يُحسب مرة ويُعاد عند تغيّر حجم النافذة
        window.addEventListener('scroll', function () {
            if (queued) return;
            queued = true;
            requestAnimationFrame(function () { queued = false; check(); });
        }, { passive: true });
        window.addEventListener('resize', function () { stickyH = -1; if (floating) place(); check(); });

        // السحب من الشريط إلى أي مكان، فوق كل شيء حتى الهيدر (لا من الفيديو، كي تبقى أزرار المشغّل تعمل)
        var drag = null;
        bar.addEventListener('pointerdown', function (e) {
            if (e.target.closest('button') || e.target.closest('.s24-float-rs')) return;
            drag = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
            noSelect();
            bar.setPointerCapture(e.pointerId);
            bar.classList.add('drag');
            document.body.classList.add('s24-dragging');
        });
        bar.addEventListener('pointermove', function (e) {
            if (!drag) return;
            var w = size();
            pos.x = Math.min(Math.max(0, e.clientX - drag.dx), Math.max(0, document.documentElement.clientWidth - w));
            pos.y = Math.min(Math.max(0, e.clientY - drag.dy), Math.max(0, window.innerHeight - extra()));
            draw(w);
        });
        function endDrag() {
            if (!drag) return;
            drag = null;
            bar.classList.remove('drag');
            document.body.classList.remove('s24-dragging');
            place();
            try { localStorage.setItem(KEY, JSON.stringify(pos)); } catch (e) {}
        }
        bar.addEventListener('pointerup', endDrag);
        bar.addEventListener('pointercancel', endDrag);

        // تغيير الحجم: الحافة المقابلة للمقبض ثابتة
        var rz = null;
        rs.addEventListener('pointerdown', function (e) {
            var w = size();
            rz = { x: e.clientX, w: w, right: pos.x + w, bottom: pos.y + extra(), fromLeft: gripR, fromTop: gripB };
            noSelect();
            rs.setPointerCapture(e.pointerId);
            document.body.classList.add('s24-dragging');
            e.preventDefault();
            e.stopPropagation();
        });
        rs.addEventListener('pointermove', function (e) {
            if (!rz) return;
            var dx = e.clientX - rz.x;
            W = Math.min(Math.max(rz.w + (rz.fromLeft ? dx : -dx), P_MIN), P_MAX);
            var w = size();
            if (!rz.fromLeft) pos.x = rz.right - w;
            if (!rz.fromTop) pos.y = rz.bottom - extra();
            draw(w);
        });
        function endResize() {
            if (!rz) return;
            rz = null;
            document.body.classList.remove('s24-dragging');
            W = size();
            pSave(W);
            place();
            try { localStorage.setItem(KEY, JSON.stringify(pos)); } catch (e) {}
        }
        rs.addEventListener('pointerup', endResize);
        rs.addEventListener('pointercancel', endResize);

        bar.addEventListener('click', function (e) {
            var b = e.target.closest('button');
            if (!b) return;
            if (b.getAttribute('data-a') === 'x') { dismissed = true; setFloat(false); ss(FOLLOW_OFF, '1'); ss(FOLLOW, null); }
            else {
                // ⤒: رأس الصندوق (العنوان وشارة «مباشر») يظهر كاملاً تحت الهيدر المثبّت، لا تحته (2.18)
                var y = box.getBoundingClientRect().top + window.pageYOffset - s24StickyTop() - 10;
                window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
            }
        });
    }

    /* ============ منسّق المشغّلات (2.11 — 4 نوفمبر 2026، بقرار حسان) ============
       مشغّل واحد يعمل في الصفحة: كل مشغّل مسجَّل يُبلغ المنسّق حين يبدأ (claim)، فيُوقَف كل ما عداه —
       في الاتجاهين، ومن أي زر وفي أي وقت (كان الإيقاف في اتجاه واحد ومع الضغطة الأولى على الجانبي فقط).
       المسجَّلان: 'follow' المرافق، و'sidebar' الجانبي في الرئيسية. لا عودة تلقائية: المتوقف يبقى متوقفاً
       حتى يشغّله القارئ بنفسه. وفيديو غير مسجَّل في الصفحة (داخل مقالة مثلاً) يوقف المسجَّلين كلهم.
       pause(by) تُستدعى بمعرّف المشغّل الذي بدأ، ليقرر كل مشغّل طريقة توقفه. */
    var players = {}, active = null;
    function register(id, el, pause) { players[id] = { el: el, pause: pause }; }
    function unregister(id) { delete players[id]; if (active === id) active = null; }
    function claim(id) {
        active = id;
        Object.keys(players).forEach(function (k) {
            if (k !== id) { try { players[k].pause(id); } catch (e) {} }
        });
    }
    function ownerOf(node) {
        for (var k in players) if (players[k].el && players[k].el.contains(node)) return k;
        return '';
    }
    // عنصر <video> حقيقي في الصفحة
    document.addEventListener('play', function (e) {
        if (e.target && e.target.tagName === 'VIDEO') claim(ownerOf(e.target));
    }, true);
    // نقرة داخل إطار غير مسجَّل (يوتيوب في مقالة مثلاً)؛ إطارات المسجَّلين تُبلغ بنفسها
    window.addEventListener('blur', function () {
        setTimeout(function () {
            var a = document.activeElement;
            if (a && a.tagName === 'IFRAME' && !ownerOf(a)) claim('');
        }, 0);
    });
    // إطار يوتيوب لمشغّل مسجَّل (وضع «قناة»): يُبلغ حين يبدأ التشغيل (IFrame API، playerState 1)
    function ytWatch(ifr, id) {
        function listen() { try { ifr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*'); } catch (e) {} }
        ifr.addEventListener('load', function () { listen(); setTimeout(listen, 1500); });
        window.addEventListener('message', function (e) {
            if (!ifr.isConnected || e.source !== ifr.contentWindow || !/youtube/.test(e.origin)) return;
            var d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
            if (d && d.info && d.info.playerState === 1) claim(id);
        });
    }
    function ytCmd(ifr, fn) {
        try { ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: fn, args: [] }), '*'); } catch (e) {}
    }

    /* ============ المشغّل المرافق (2.7) — يتبع القارئ بين الصفحات، الكمبيوتر فقط (≥1024px) ============
       يبدأ حين يغادر القارئ صفحة البث والبث يعمل: تُحفظ القناة التي يشاهدها في هذا التبويب (sessionStorage)،
       وفي كل صفحة بعدها يظهر مشغّل يوتيوب عائم بالقناة نفسها بعد اكتمال تحميل الصفحة، إلى أن يضغط ✕.
       - مكتوم في البداية (شرط المتصفحات ويوتيوب)؛ إن شغّل القارئ الصوت مرة يعود وحده مع أول نقرة في الصفحة.
       - الموضع والحجم يُحفظان؛ يلتصق بأقرب زاوية، وينزاح عن أماكن الإعلانات (سياسة أدسنس).
       - الحجم بين 330 بكسل (عرض المشغّل الجانبي في الرئيسية، بقرار حسان) و640 أو ثلث الشاشة، بمقبض في الشريط.
       - زر «–» يوقف البث ويطوي المشغّل إلى شريط «● مباشر · القناة ▶ مشاهدة» (2.7.1).
       - مشغّل واحد يعمل (منسّق المشغّلات 2.11): إن شغّل القارئ فيديو آخر يتوقف المرافق، ويعود بزر «▶ متابعة»؛
         وتشغيل المرافق يوقف الجانبي. وإن كان المرافق على البث الرئيسي نفسه الذي في الجانبي، يُطوى بدل الإيقاف.
       - لا شيء فوق إطار يوتيوب (شرط يوتيوب): المقبض والأزرار كلها في الشريط الأسود (2.7.2).
       - القناة المحذوفة من الشريط تعود إلى البث الرئيسي، والبث الرئيسي المتوقف من اللوحة يخفي المرافق.
       - Google Analytics: الحدث s24_live_follow (show / close / unmute / minimize / resume). */
    var FOLLOW = 's24_follow', FOLLOW_OFF = 's24_follow_off', FOLLOW_SND = 's24_follow_snd',
        FOLLOW_MIN = 's24_follow_min', FPOS = 's24_float_pos';
    var desk = window.matchMedia('(min-width: 1024px)');
    // حجم المشغّل العائم والمرافق معاً (3 نوفمبر 2026): أساسي 380، من 240 إلى 640، ويُحفظ اختيار القارئ
    var PSIZE = 's24_player_w', P_BASE = 380, P_MIN = 240, P_MAX = 640;
    function pSize() { var v = 0; try { v = Number(localStorage.getItem(PSIZE)); } catch (e) {} return v >= P_MIN && v <= P_MAX ? v : P_BASE; }
    // يمسح أي نص حدّده المتصفح عند بدء السحب (كان يظهر تظليلاً أخضر على البطاقات)
    function noSelect() { try { var sel = window.getSelection(); if (sel) sel.removeAllRanges(); } catch (e) {} }
    function pSave(w) { try { localStorage.setItem(PSIZE, String(Math.round(w))); } catch (e) {} }
    var lastDoc = null, follow = null;

    function ss(k, v) {
        try {
            if (v === undefined) return sessionStorage.getItem(k);
            if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v);
        } catch (e) {}
        return null;
    }
    function followGet() { try { return JSON.parse(ss(FOLLOW) || 'null'); } catch (e) { return null; } }
    // موضع الفيديو المسجَّل (3 نوفمبر 2026، بطلب حسان): الفيديو الثابت كان يبدأ من أوله في كل صفحة.
    // يُحفظ الموضع عند مغادرة الصفحة ويُستأنف منه، مع إضافة الثواني التي مرّت أثناء الانتقال إن كان يعمل.
    // البث المباشر لا يُحفظ له موضع: يبقى على اللحظة الحية (الفرق بين المدة والموضع أقل من 30 ثانية).
    var FTIME = 's24_follow_t';
    function saveTime(id, player) {
        try {
            var t = player.currentTime(), d = player.duration();
            if (!id || !(t > 5) || !isFinite(d) || !(d > 0) || d - t < 30) { ss(FTIME, null); return; }
            ss(FTIME, JSON.stringify({ id: id, t: t, d: d, p: player.paused() ? 0 : 1, at: Date.now() }));
        } catch (e) {}
    }
    function resumeTime(id) {
        var r = null;
        try { r = JSON.parse(ss(FTIME) || 'null'); } catch (e) {}
        if (!r || r.id !== id || !(r.t > 0)) return 0;
        var t = r.t + (r.p ? Math.max(0, (Date.now() - r.at) / 1000) : 0);
        return t < r.d - 5 ? t : 0;
    }
    function track(action, name) {
        try { if (window.gtag) window.gtag('event', 's24_live_follow', { follow_action: action, channel: name || '' }); } catch (e) {}
    }

    // صفحة البث: ما يشاهده القارئ الآن { kind, id, name, main }
    function currentSource() {
        var c = strip.active >= 0 ? strip.items[strip.active] : null;
        if (c) return { kind: c.kind, id: c.id, name: c.name || '', main: strip.mainIdx >= 0 && strip.active === strip.mainIdx };
        return { kind: state.mode, id: state.mode === 'channel' ? state.channelId : window.LIVE_CONFIG.videoId,
                 name: state.title || '', main: true };
    }

    // صفحة البث: عند المغادرة والبث يعمل (لا متوقفاً مؤقتاً) تُحفظ القناة ليتبع المرافق القارئ
    function recordOnLeave() {
        window.addEventListener('pagehide', function () {
            if (!window.isPlayerActive || !desk.matches || ss(FOLLOW_OFF)) return;
            var p = window.videojs && videojs.getPlayer && videojs.getPlayer('rt-live-page-player');
            if (p && p.paused && p.paused()) { ss(FOLLOW, null); return; }   // أوقفه القارئ بنفسه
            try {
                if (p && p.muted && !p.muted() && p.volume() > 0) {   // كان الصوت يعمل في صفحة البث
                    ss(FOLLOW_SND, '1');
                    ss('s24_follow_vol', String(Math.round(p.volume() * 100)));
                }
            } catch (e) {}
            var s = currentSource();
            if (s.id && ID_RE[s.kind] && ID_RE[s.kind].test(s.id)) ss(FOLLOW, JSON.stringify(s));
            if (p && s.kind === 'video') saveTime(s.id, p); else ss(FTIME, null);
        });
    }

    // المصدر الذي يُعرض فعلاً بعد مطابقته بإعدادات اللوحة؛ null = لا يُعرض
    function resolveSource(src) {
        var d = lastDoc;
        var main = { kind: state.mode, id: state.mode === 'channel' ? state.channelId : window.LIVE_CONFIG.videoId,
                     name: state.title || src.name || 'البث المباشر', main: true };
        if (!src.main && d) {
            var still = (Array.isArray(d.channels) ? d.channels : []).some(function (c) {
                return c && c.kind === src.kind && c.id === src.id;
            });
            if (!still) src = main;                       // حُذفت القناة من الشريط ← البث الرئيسي
        }
        if (src.main) {
            if (d && d.onAir === false) return null;     // البث الرئيسي متوقف من اللوحة
            src = main;
        }
        return src.id && ID_RE[src.kind] && ID_RE[src.kind].test(src.id) ? src : null;
    }

    function initFollow() {
        if (isLivePage || !desk.matches || ss(FOLLOW_OFF) || /^\/p\/shorts\.html/.test(location.pathname)) return;
        var saved = followGet();
        if (!saved || !saved.id) return;
        // بعد اكتمال الصفحة كلها، فلا يبطئ إطار يوتيوب فتح المقالة
        // VideoJS نفسه الذي في صفحة البث (3 نوفمبر 2026، بطلب حسان: شكل موحّد) — يُنتظر 15 ثانية على الأكثر (كانت 6؛ 9 نوفمبر 2026)،
        // وإلا يُعرض مشغّل يوتيوب المضمّن
        var go = function () {
            setTimeout(function () {
                loadVideoLibs();
                var n = 0, t = setInterval(function () {
                    var ok = window.videojs && videojs.getTech && videojs.getTech('Youtube');
                    if (ok || ++n > 150) { clearInterval(t); whenReady(function () { showFollow(saved, !!ok); }); }
                }, 100);
            }, 400);
        };
        if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
    }

    function showFollow(saved, vjsOK) {
        if (follow || !desk.matches || document.getElementById('s24-follow')) return;
        if (window.S24Event && S24Event.isOn()) return;   // 2.26: شاشة الحدث الكبير ظاهرة — لا مشغّل ثانٍ خلفها
        var src = resolveSource(saved);
        if (!src) { ss(FOLLOW, null); return; }
        if (!src.main || saved.main !== src.main) ss(FOLLOW, JSON.stringify(src));

        var base = src.kind === 'channel'
            ? 'https://www.youtube.com/embed/live_stream?channel=' + encodeURIComponent(src.id) + '&'
            : 'https://www.youtube.com/embed/' + encodeURIComponent(src.id) + '?';
        var url = base + 'autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&enablejsapi=1&origin=' +
            encodeURIComponent(location.origin);
        if (src.kind === 'video' && resumeTime(src.id)) url += '&start=' + Math.floor(resumeTime(src.id));
        // VideoJS كصفحة البث، للفيديو برقم وللقناة معاً (9 نوفمبر 2026)؛ وإطار يوتيوب إن تعذّرت المكتبات
        var useVjs = !!vjsOK;
        var vjsSource = s24VjsSource(src.kind, src.id);
        // held: أوقفه مشغّل آخر — لا يعمل حتى يشغّله القارئ بنفسه (ولو وصل تشغيله التلقائي متأخراً).
        // إن كان مشغّل آخر يعمل لحظة ظهوره (الجانبي مثلاً) يظهر متوقفاً
        var held = !!(active && active !== 'follow' && players[active]);
        var playUrl = url;   // للفتح بزر «▶ مشاهدة»: يعمل دائماً
        if (held) url = url.replace('autoplay=1', 'autoplay=0');

        // الحجم (3 نوفمبر 2026، بقرار حسان): الأساسي 380، ويُصغَّر حتى 240 أو يُكبَّر حتى 640 بالسحب من المقبض،
        // والحجم المختار مشترك مع العائم في صفحة البث (PSIZE). حسان يعلم أن ما دون 200×200 يخالف شرط يوتيوب
        var BAR = 30, FOOT = useVjs ? 0 : 28, MIN = P_MIN, GAP = 16;
        function maxW() { return Math.max(MIN, Math.min(P_MAX, document.documentElement.clientWidth - 2 * GAP)); }
        var W = pSize(), H = 0, mini = ss(FOLLOW_MIN) === '1';
        var upper = false;   // المشغّل في النصف الأعلى من الشاشة: يكبر نحو الأسفل، وإلا نحو الأعلى
        function extra() { return mini ? 36 : H + BAR + FOOT; }   // ارتفاع المشغّل كاملاً
        var pos = null;
        try { pos = JSON.parse(localStorage.getItem(FPOS)); } catch (e) {}

        var box = document.createElement('div');
        box.id = 's24-follow';
        box.className = 's24-follow';
        box.setAttribute('role', 'region');
        box.setAttribute('aria-label', 'البث المباشر');
        box.innerHTML =
            '<div class="s24-follow-bar">' +
              '<span class="s24-follow-ttl"><span class="s24-float-dot">●</span> مباشر' +
                (src.name ? ' · <b>' + escTxt(src.name) + '</b>' : '') + '</span>' +
              '<span class="s24-follow-btns">' +
                '<button type="button" data-a="resume" class="s24-follow-resume" title="متابعة البث" hidden>▶ متابعة</button>' +
                '<button type="button" data-a="min" title="طيّ المشغّل" aria-label="طيّ المشغّل">–</button>' +
                '<button type="button" data-a="open" class="s24-follow-open" title="مشاهدة البث">▶ مشاهدة</button>' +
                '<button type="button" data-a="live" title="صفحة البث" aria-label="صفحة البث">⤢</button>' +
                '<button type="button" data-a="x" title="إغلاق" aria-label="إغلاق">✕</button>' +
              '</span>' +
              // المقبض في الشريط العلوي، في الزاوية المقابلة لجهة المشغّل من الشاشة (كالعائم في صفحة البث)
              '<span class="s24-follow-rs" title="اسحب لتكبير المشغّل أو تصغيره"><svg viewBox="0 0 16 16" width="16" height="16">' +
                '<path d="M2 10 L10 2 M2 14 L14 2"/></svg></span></div>' +
            '<div class="s24-follow-video">' + (useVjs ? '<div class="s24-follow-vjs"></div>' :
              '<iframe src="' + (mini ? 'about:blank' : escTxt(url)) + '" title="البث المباشر" ' +
              'allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>') + '</div>' +
            // الشريط السفلي للصوت — لمشغّل يوتيوب المضمّن فقط («قناة»): يضع يوتيوب صوته في الأعلى وشريطاً عمودياً
            // قصيراً حين يُحمَّل صغيراً. مع VideoJS لا حاجة له، فأزرار VideoJS نفسها في الأسفل كصفحة البث
            (useVjs ? '' : '<div class="s24-follow-foot">' +
              '<span class="s24-follow-vol is-muted"><button type="button" data-a="mute" title="الصوت" aria-label="تشغيل الصوت أو كتمه">' +
                '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>' +
                '<path class="m" d="M16 9l5 6M21 9l-5 6"/></svg></button>' +
                '<input type="range" min="0" max="100" step="1" value="0" dir="ltr" aria-label="مستوى الصوت"></span>' +
            '</div>');
        document.body.appendChild(box);
        follow = box;
        var bar = box.querySelector('.s24-follow-bar');
        var ifr = box.querySelector(useVjs ? '.s24-follow-vjs' : 'iframe');   // ما يُضبط ارتفاعه
        if (useVjs) box.classList.add('is-vjs');
        var vp = null, vjsArmed = false;   // مشغّل VideoJS
        function startVjs() {
            if (vp || !useVjs) return;
            var v = document.createElement('video');
            v.className = 'video-js vjs-default-skin';
            v.setAttribute('playsinline', '');
            v.muted = true;
            ifr.appendChild(v);
            vp = videojs(v, {
                techOrder: ['youtube'],
                sources: [{ type: 'video/youtube', src: vjsSource.src }],
                youtube: s24YtOpts({ iv_load_policy: 3, modestbranding: 1, rel: 0, autoplay: 1, playsinline: 1, fs: 0 }, vjsSource),
                controlBar: { pictureInPictureToggle: false, liveDisplay: true },
                controls: true, liveui: true, language: 'ar', muted: true, autoplay: 'muted', fill: true
            });
            if (src.kind === 'channel') s24ChannelGuard(vp, function () {   // رفض يوتيوب القناة داخل VideoJS: يُعاد المرافق بإطار يوتيوب
                vp = null;
                window.removeEventListener('resize', queue);
                box.remove();
                follow = null;
                unregister('follow');
                showFollow(saved, false);
            }, held);
            // لا لوحة يوتيوب الرمادية أثناء التحميل (2.19). الموقوف بمشغّل آخر (held) لا يبدأ وحده، فيظهر فوراً
            if (!held) s24HideUntilPlaying(vp);
            s24WatchDown(vp);
            vp.ready(function () {
                setTimeout(function () { vjsArmed = true; }, 1500);
                s24Skin(vp);
                vp.muted(true);
                if (held) { resumeBtn.hidden = false; return; }   // مشغّل آخر يعمل: لا تشغيل تلقائي
                var pr = vp.play(); if (pr && pr.catch) pr.catch(function () {});
                // الاستئناف من الموضع السابق (فيديو ثابت فقط)
                var rt = src.kind === 'video' ? resumeTime(src.id) : 0;
                if (rt) vp.one('playing', function () { try { vp.currentTime(rt); } catch (e) {} });
            });
            window.addEventListener('pagehide', function () { if (vp && !mini && src.kind === 'video') saveTime(src.id, vp); });
            // بدأ المرافق: يتوقف غيره؛ وإن كان موقوفاً بمشغّل آخر ولم يشغّله القارئ بنفسه يُعاد إيقافه
            vp.on('play', function () {
                if (held) { vp.pause(); resumeBtn.hidden = false; return; }
                claim('follow');
            });
            // حفظ الصوت ومستواه حين يشغّله القارئ من أزرار VideoJS
            vp.on('volumechange', function () {
                if (!vjsArmed) return;   // الكتم الأولي عند التشغيل ليس قرار القارئ
                if (!vp.muted() && vp.volume() > 0) { ss(FOLLOW_SND, '1'); ss('s24_follow_vol', String(Math.round(vp.volume() * 100))); }
                else ss(FOLLOW_SND, null);
            });
        }
        if (!mini) startVjs();
        var resumeBtn = box.querySelector('.s24-follow-resume'), minBtn = box.querySelector('[data-a="min"]');

        function cmd(fn) {
            if (useVjs) {
                if (!vp) return;
                try {
                    if (fn === 'unMute') vp.muted(false);
                    else if (fn === 'mute') vp.muted(true);
                    else if (fn === 'playVideo') { var pr = vp.play(); if (pr && pr.catch) pr.catch(function () {}); }
                    else if (fn === 'pauseVideo') vp.pause();
                } catch (e) {}
                return;
            }
            try { ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: fn, args: [] }), '*'); } catch (e) {}
        }
        // الطيّ (2.7.1): «–» يوقف البث ويطوي المشغّل إلى شريط صغير «● مباشر · القناة ▶ مشاهدة»؛
        // لا يبقى صوت بلا صورة (شرط يوتيوب)، والإطار لا يُحمَّل في الصفحات التالية ما دام مطويّاً
        function size() {
            box.classList.toggle('is-collapsed', mini);
            if (mini) {
                H = 0;
                box.style.width = '';
                return box.getBoundingClientRect().width || 220;
            }
            var w = Math.min(Math.max(W, MIN), maxW());
            H = Math.round(w * 9 / 16);
            box.style.width = w + 'px';
            ifr.style.height = H + 'px';
            box.classList.toggle('is-narrow', w < 300);
            return w;
        }
        // الحركة حرّة (3 نوفمبر 2026، بقرار حسان): يبقى المشغّل حيث يتركه القارئ تماماً، فوق كل شيء
        // حتى الهيدر — لا التصاق بالزوايا ولا ابتعاد عن الإعلانات. يُحصر فقط داخل حدود النافذة.
        // المقبض دائماً في الشريط السفلي، في الزاوية المقابلة لجهة المشغّل من الشاشة:
        //   المشغّل في النصف الأيسر ← المقبض أسفل يمين، وفي النصف الأيمن ← أسفل يسار
        var x = 0, y = 0;
        function gripSide() {
            var iw = document.documentElement.clientWidth, ih = window.innerHeight, w = box.offsetWidth;
            box.classList.toggle('grip-r', x + w / 2 < iw / 2);
            upper = y + extra() / 2 < ih / 2;
        }
        function place() {
            if (drag || rz) return;
            var w = size();
            gripSide();
            var iw = document.documentElement.clientWidth, ih = window.innerHeight;
            x = Math.min(Math.max(0, x), Math.max(0, iw - w));
            y = Math.min(Math.max(0, y), Math.max(0, ih - extra()));
            box.style.left = Math.round(x) + 'px';
            box.style.top = Math.round(y) + 'px';
        }
        function savePos() { try { localStorage.setItem(FPOS, JSON.stringify({ x: Math.round(x), y: Math.round(y) })); } catch (e) {} }

        if (pos && typeof pos.x === 'number' && typeof pos.y === 'number') { x = pos.x; y = pos.y; }
        else { size(); x = GAP; y = window.innerHeight - extra() - GAP; }   // افتراضياً أسفل يسار
        place();
        requestAnimationFrame(function () { box.classList.add('is-ready'); });

        var queued = false;
        function queue() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; place(); }); }
        window.addEventListener('resize', queue);

        // السحب من الشريط إلى أي مكان
        var drag = null;
        bar.addEventListener('pointerdown', function (e) {
            if (e.target.closest('button, input, .s24-follow-rs')) return;
            drag = { dx: e.clientX - x, dy: e.clientY - y };
            noSelect();
            bar.setPointerCapture(e.pointerId);
            box.classList.add('is-drag');
            document.body.classList.add('s24-dragging');
        });
        bar.addEventListener('pointermove', function (e) {
            if (!drag) return;
            var iw = document.documentElement.clientWidth, ih = window.innerHeight;
            x = Math.min(Math.max(0, e.clientX - drag.dx), Math.max(0, iw - box.offsetWidth));
            y = Math.min(Math.max(0, e.clientY - drag.dy), Math.max(0, ih - extra()));
            box.style.left = Math.round(x) + 'px';
            box.style.top = Math.round(y) + 'px';
        });
        function endDrag() {
            if (!drag) return;
            drag = null;
            box.classList.remove('is-drag');
            document.body.classList.remove('s24-dragging');
            place();
            savePos();
        }
        bar.addEventListener('pointerup', endDrag);
        bar.addEventListener('pointercancel', endDrag);

        // تغيير الحجم: الحافة المقابلة للمقبض ثابتة، فيكبر المشغّل ويصغر من جهة المقبض
        var rs = box.querySelector('.s24-follow-rs'), rz = null;
        rs.addEventListener('pointerdown', function (e) {
            e.stopPropagation();
            noSelect();
            rz = { x: e.clientX, w: box.offsetWidth, right: x + box.offsetWidth, bottom: y + extra(),
                   fromLeft: box.classList.contains('grip-r'), fromTop: upper };
            rs.setPointerCapture(e.pointerId);
            box.classList.add('is-drag');
            document.body.classList.add('s24-dragging');
            e.preventDefault();
        });
        rs.addEventListener('pointermove', function (e) {
            if (!rz) return;
            var dx = e.clientX - rz.x;
            W = Math.min(Math.max(rz.w + (rz.fromLeft ? dx : -dx), MIN), maxW());
            var w = size();
            if (!rz.fromLeft) x = rz.right - w;
            if (!rz.fromTop) y = rz.bottom - extra();
            box.style.left = Math.round(x) + 'px';
            box.style.top = Math.round(y) + 'px';
        });
        function endResize() {
            if (!rz) return;
            rz = null;
            box.classList.remove('is-drag');
            document.body.classList.remove('s24-dragging');
            pSave(W);
            place();
            savePos();
        }
        rs.addEventListener('pointerup', endResize);
        rs.addEventListener('pointercancel', endResize);

        // الصوت (3 نوفمبر 2026): يُحفظ أيضاً حين يشغّله القارئ من زر يوتيوب نفسه، ومعه مستوى الصوت
        var soundOn = false;
        // مع VideoJS لا شريط صوت خاص بنا: عنصران وهميان يكفيان لبقية المنطق
        var volBox = box.querySelector('.s24-follow-vol') || document.createElement('span');
        var volIn = volBox.querySelector('input') || document.createElement('input'), volDrag = false;
        function vol() { var v = Number(ss('s24_follow_vol')); return v > 0 && v <= 100 ? v : 0; }
        function setVol(v) {
            if (useVjs) { try { if (vp) vp.volume(v / 100); } catch (e) {} return; }
            try { ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [v] }), '*'); } catch (e) {}
        }
        // مكتوم: سمّاعة بعلامة الكتم والشريط عند الصفر؛ النقر على أيّهما يشغّل الصوت
        function showVol(muted) {
            volBox.classList.toggle('is-muted', !!muted);
            if (!volDrag) volIn.value = muted ? 0 : (vol() || 100);
        }
        function unmute() {
            cmd('unMute');
            if (vol()) setVol(vol());
            cmd('playVideo');
            showVol(false);
            ss(FOLLOW_SND, '1');
        }
        volIn.addEventListener('pointerdown', function () { volDrag = true; });
        volIn.addEventListener('pointerup', function () { volDrag = false; });
        volIn.addEventListener('input', function () {
            var v = Number(volIn.value);
            if (v > 0) {
                if (volBox.classList.contains('is-muted')) { cmd('playVideo'); track('unmute', src.name); }
                cmd('unMute'); setVol(v); ss('s24_follow_vol', String(v)); ss(FOLLOW_SND, '1'); volBox.classList.remove('is-muted');
            }
            else { cmd('mute'); volBox.classList.add('is-muted'); }
        });
        volIn.addEventListener('change', function () { volDrag = false; });
        // أحداث مشغّل يوتيوب (IFrame API): كتمه ومستوى صوته
        function listen() { try { ifr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*'); } catch (e) {} }
        if (!useVjs) ifr.addEventListener('load', function () { listen(); setTimeout(listen, 1500); });
        window.addEventListener('message', function (e) {
            if (!follow || e.source !== ifr.contentWindow || !/youtube/.test(e.origin)) return;
            var d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
            var info = d && d.info;
            if (!info || typeof info !== 'object') return;
            if (info.playerState === 1) {                 // بدأ التشغيل (منسّق المشغّلات)
                if (held) cmd('pauseVideo'); else claim('follow');
            }
            if (typeof info.volume === 'number' && info.volume > 0) {
                ss('s24_follow_vol', String(Math.round(info.volume)));
                if (soundOn && !volDrag && !volBox.classList.contains('is-muted')) volIn.value = Math.round(info.volume);
            }
            if (info.muted === false && !soundOn) { soundOn = true; showVol(false); ss(FOLLOW_SND, '1'); }
            else if (info.muted === true && soundOn) { soundOn = false; showVol(true); ss(FOLLOW_SND, null); }
        });
        // أول نقرة أو ضغطة زر خارج المشغّل تعيد الصوت (والنقرة داخله لا تُلغي الانتظار)
        if (ss(FOLLOW_SND)) {
            var once = function (e) {
                if (!follow) return;
                if (box.contains(e.target)) return;
                window.removeEventListener('pointerdown', once, true);
                window.removeEventListener('keydown', once, true);
                unmute();
                setTimeout(unmute, 800);   // إن لم يكن المشغّل جاهزاً بعد
            };
            window.addEventListener('pointerdown', once, true);
            window.addEventListener('keydown', once, true);
        }

        // منسّق المشغّلات: مشغّل آخر بدأ ← يتوقف المرافق، أو يُطوى إن كان الجانبي على البث الرئيسي نفسه
        function collapse() {
            cmd('pauseVideo');
            mini = true;
            ss(FOLLOW_MIN, '1');
            place();
        }
        register('follow', box, function (by) {
            if (!follow || mini) return;
            held = true;
            if (by === 'sidebar' && src.main) { collapse(); track('minimize', src.name); return; }
            cmd('pauseVideo');
            resumeBtn.hidden = false;
        });
        // القارئ يتعامل مع المرافق نفسه (أزرار VideoJS أو داخل إطار يوتيوب): تشغيله قراره هو
        box.addEventListener('pointerdown', function () { held = false; }, true);
        window.addEventListener('blur', function () {
            setTimeout(function () { if (follow && box.contains(document.activeElement)) held = false; }, 0);
        });
        if (held) resumeBtn.hidden = false;

        box.addEventListener('click', function (e) {
            var b = e.target.closest('button');
            if (!b) return;
            var a = b.getAttribute('data-a');
            if (a === 'mute') {
                if (volBox.classList.contains('is-muted')) { unmute(); track('unmute', src.name); }
                else { cmd('mute'); showVol(true); }
            }
            else if (a === 'resume') { held = false; claim('follow'); cmd('playVideo'); resumeBtn.hidden = true; track('resume', src.name); }
            else if (a === 'min') { collapse(); track('minimize', src.name); }
            else if (a === 'open') {
                mini = false;
                ss(FOLLOW_MIN, null);
                held = false;
                claim('follow');
                if (useVjs) { if (!vp) startVjs(); else cmd('playVideo'); }
                else if (!ifr.src || ifr.src === 'about:blank') ifr.src = playUrl;   // أول فتح في هذه الصفحة
                else cmd('playVideo');
                resumeBtn.hidden = true;
                place();
                track('resume', src.name);
            }
            else if (a === 'live') { location.href = '/p/live.html'; }
            else if (a === 'x') {
                ss(FOLLOW, null); ss(FOLLOW_SND, null); ss(FOLLOW_MIN, null); ss(FOLLOW_OFF, '1');
                track('close', src.name);
                window.removeEventListener('resize', queue);
                if (vp) { try { vp.dispose(); } catch (e) {} vp = null; }
                box.remove();
                follow = null;
                unregister('follow');
            }
        });
        track('show', src.name);
    }

    var api = { state: state, whenReady: whenReady, embedUrl: embedUrl, MINI_PARAMS: MINI_PARAMS, switchTo: switchTo,
                register: register, unregister: unregister, claim: claim, ytWatch: ytWatch, ytCmd: ytCmd };

    function load() {
        if (isLivePage) { ensureSplit(); renderMore(); initFloat(); recordOnLeave(); }
        initFollow();
        var wantsFollow = !isLivePage && desk.matches && !!ss(FOLLOW) && !ss(FOLLOW_OFF);
        // 2.26: الرئيسية تقرأ المستند دائماً (وضع الحدث الكبير)، و?s24event=preview يجلبه طازجاً للمعاينة
        var isHome = location.pathname === '/', preview = isHome && /[?&]s24event=preview\b/.test(location.search);
        var needed = isLivePage || isHome || wantsFollow || document.getElementById('miniLiveWidget') || document.querySelector('.live-tv-widget');
        if (!needed || !window.S24Feed) { ready = Promise.resolve(); return; }
        ready = window.S24Feed.get('live_stream/current', {
            key: 's24_live_v1',
            ttl: isLivePage ? 60 * 1000 : 15 * 60 * 1000,
            force: preview
        }).then(apply, function () {});
    }

    // ينتظر الإعدادات 3 ثوانٍ على الأكثر ثم ينفّذ (لا يتعطل التشغيل أبداً)
    function whenReady(fn) {
        var done = false;
        function go() { if (!done) { done = true; fn(); } }
        (ready || Promise.resolve()).then(go, go);
        setTimeout(go, 3000);
    }

    document.addEventListener("DOMContentLoaded", load);
    return api;
})();

document.addEventListener("DOMContentLoaded", function() {
    // 1. تفعيل وضع صفحة البث عند الدخول لرابط البث
    // يقتصر وضع البث على صفحة /p/live.html وحدها (كان أي رابط فيه الحروف live يفعّله)
    if (window.location.pathname === "/p/live.html") {
        document.body.classList.add('live-page-mode'); 
        loadVideoLibs();
    }
    // المشغّل المصغّر في الرئيسية (الموبايل)
    initMiniLive();
    // المشغّل الجانبي في الرئيسية: الغلاف المبدئي؛ المكتبات (نحو 170KB) عند الضغط فقط (playSidebarFast)
    if (document.querySelector('.live-tv-widget')) {
        var sp = document.getElementById('fake-poster-img');
        s24SetPoster(sp);
    }
});

// دوال تحميل المكتبات
function loadVideoLibs() {
    const VJS_CSS = "https://vjs.zencdn.net/7.20.3/video-js.css";
    const VJS_JS = "https://vjs.zencdn.net/7.20.3/video.min.js";
    const VJS_YT = "https://cdnjs.cloudflare.com/ajax/libs/videojs-youtube/2.6.1/Youtube.min.js";

    if (!document.querySelector(`link[href="${VJS_CSS}"]`)) {
        let link = document.createElement("link");
        link.rel = "stylesheet"; link.href = VJS_CSS;
        document.head.appendChild(link);
    }
    
    s24SetPoster(document.getElementById('main-fake-poster'));

    if (!document.querySelector(`script[src="${VJS_JS}"]`)) {
        let s1 = document.createElement("script");
        s1.src = VJS_JS; s1.async = true;
        s1.onload = function() {
            let s2 = document.createElement("script");
            s2.src = VJS_YT; s2.async = true;
            document.head.appendChild(s2);
        };
        document.head.appendChild(s1);
    }
}

// جاهزية VideoJS وإضافة يوتيوب معاً: الإضافة تُحمَّل بعد المكتبة، والبدء قبلها يعطي «لا يوجد مصدر متوافق» (9 نوفمبر 2026)
function s24VjsReady() {
    return !!(window.videojs && videojs.getTech && videojs.getTech('Youtube'));
}

// مصدر VideoJS (9 نوفمبر 2026): معرّف القناة يعمل كتضمين /embed/live_stream?channel= داخل VideoJS،
// فيظهر الشكل المتفق عليه نفسه بلا رقم بث وبلا أي حصة من يوتيوب
function s24VjsSource(kind, id) {
    return kind === 'channel'
        ? { src: 'https://www.youtube.com/embed/live_stream?channel=' + encodeURIComponent(id), vars: { channel: id } }
        : { src: 'https://www.youtube.com/watch?v=' + id, vars: null };
}
function s24YtOpts(opts, source) {
    if (source.vars) opts.customVars = source.vars;
    return opts;
}
// إخفاء لوحة تحميل يوتيوب الرمادية (2.18 لصفحة البث، وعُمّمت في 2.19 على الجانبي والمرافق):
// المشغّل شفاف حتى يبدأ الفيديو فعلاً، فيبقى ما تحته ظاهراً (صورة الغلاف ودائرة التحميل).
// يظهر أيضاً عند خطأ، أو بعد 8 ثوانٍ إن منع المتصفح التشغيل التلقائي كي يضغط القارئ زر التشغيل بنفسه.
// loaderId اختياري: دائرة التحميل تُخفى لحظة الظهور
function s24HideUntilPlaying(player, loaderId) {
    var el = player.el(), t = 0;
    el.style.opacity = '0';
    el.style.transition = 'opacity .3s ease';
    function reveal() {
        clearTimeout(t);
        if (player.isDisposed()) return;
        el.style.opacity = '';
        var l = loaderId && document.getElementById(loaderId);
        if (l) l.style.display = 'none';
    }
    player.one('playing', reveal);
    player.one('error', reveal);
    t = setTimeout(reveal, 8000);
    return reveal;
}

// حارس القناة: إن رفض يوتيوب التشغيل أو لم يبدأ خلال 15 ثانية، يرجع إلى إطار يوتيوب كما كان (fallback)
function s24ChannelGuard(player, fallback, noTimer) {
    var done = false, t = 0;
    player.s24Guard = true;
    function end() { done = true; clearTimeout(t); player.s24Guard = false; }
    function go() {
        if (done || player.isDisposed()) return;
        end();
        try { player.dispose(); } catch (e) {}
        fallback();
    }
    if (!noTimer) t = setTimeout(go, 15000);
    player.one('playing', end);
    player.one('error', go);
}

// النقطة الحمراء عند حافة البث — مصدر واحد للمشغّلات الثلاثة (صفحة البث والجانبي والمرافق)
function s24LiveEdge(player) {
    if (player.s24EdgeOn) return;
    player.s24EdgeOn = true;
    player.on('timeupdate', function () {
        var d = player.duration(), isLive = false;
        if (!player.hasClass('s24-live')) isLive = false;   // 2.25: النقطة الحمراء للبث الحي وحده، لا لآخر الفيديو المسجّل
        else if (d === Infinity) isLive = !player.paused();   // يوتيوب بلّغ بمدة لا نهائية: لا يمكن حساب الموضع
        else if (player.liveTracker && player.liveTracker.atLiveEdge()) isLive = true;
        else if (d > 0 && (d - player.currentTime()) < 20) isLive = true;
        player.toggleClass('is-at-live-edge', isLive);
    });
    player.on('pause', function () { player.removeClass('is-at-live-edge'); });   // 2.25: رمادية فور الإيقاف
}

// 2.25: هل المصدر بث حي فعلاً؟ القناة (live_stream) دائماً حية، والفيديو برقم يُسأل عنه يوتيوب نفسه.
// إن لم يُجب يوتيوب يُعامَل كفيديو مسجّل فتبقى أدوات التقديم (لا يخسر الفيديو المسجّل شيئاً)
function s24IsLive(player) {
    if (/live_stream/.test(player.currentSrc() || '')) return true;
    if (player.duration() === Infinity) return true;
    try {
        var yt = player.tech(true).ytPlayer, vd = yt && yt.getVideoData && yt.getVideoData();
        if (vd && vd.isLive) return true;
    } catch (e) {}
    return false;
}
// الصنف s24-live يُخفي شريط التقدم وزرّي ±10 ويُظهر شارة «● مباشر» (s24-main.css)
function s24LiveMode(player) {
    function check() { if (!player.isDisposed()) player.toggleClass('s24-live', s24IsLive(player)); }
    player.on(['loadedmetadata', 'durationchange', 'playing'], check);
    player.one('playing', function () { setTimeout(check, 2000); });   // بيانات يوتيوب قد تتأخر قليلاً
}

// 2.31: قفزة ±10 لم يصل إليها يوتيوب بعد (حدّها 5 ثوانٍ)، وعرض هدفها في عداد الوقت فوراً
function s24SeekPending(player) { return !!player.s24SeekAt && Date.now() - player.s24SeekAt < 5000; }
function s24ShowSeekTime(player) {
    var bar = player.getChild('controlBar'), ct = bar && bar.getChild('CurrentTimeDisplay');
    if (ct && ct.updateTextNode_) ct.updateTextNode_(player.s24SeekTo);
}

// ===== مظهر المشغّل (s24-skin): زرّا رجوع/تقديم 10 ثوانٍ وتعريب «مباشر» =====
// vod (2.23): فيديو مسجّل (فيديو المقالة) — بلا النقطة الحمراء، فهي للبث المباشر وحده
function s24Skin(player, vod) {
    player.addClass('s24-skin');
    if (!vod) { s24LiveMode(player); s24LiveEdge(player); }
    if (window.videojs && videojs.addLanguage) videojs.addLanguage('ar', { 'LIVE': 'مباشر', 'Play': 'تشغيل', 'Pause': 'إيقاف', 'Mute': 'كتم', 'Unmute': 'صوت', 'Fullscreen': 'ملء الشاشة', 'Non-Fullscreen': 'خروج من ملء الشاشة' });
    var bar = player.getChild('controlBar');
    if (!bar || bar.getChild('s24Back')) return;
    [[-10, 'رجوع 10 ثوانٍ', 1], [10, 'تقديم 10 ثوانٍ', 2]].forEach(function (s) {
        var b = bar.addChild('button', { name: s[0] < 0 ? 's24Back' : 's24Fwd' }, s[2]);
        b.addClass('s24-seek');
        b.controlText(s[1]);
        // سهم دائري مع الرقم 10 (يُعكس السهم فقط للتقديم)
        b.el().insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true"><g' + (s[0] > 0 ? ' transform="matrix(-1 0 0 1 24 0)"' : '') +
            '><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 3.5v4h4"/></g><text x="12" y="15.3" text-anchor="middle">10</text></svg>');
        // 2.24: الضغطات المتتالية تتراكم من الهدف السابق — يوتيوب يتأخر في تحديث currentTime أثناء القفز
        // (خصوصاً على الموبايل)، فكانت الضغطة الثانية تُحسب من الموضع القديم وتبدو كأنها لم تعمل
        // 2.31: لا مهلة ثابتة — يبقى الهدف السابق أساساً ما دام يوتيوب لم يصل إليه (قد يتأخر أكثر من ثانية ونصف
        // على الموبايل أو أثناء التحميل، فكانت الضغطة التالية تُحسب من الموضع القديم فتضيع أو ترجع للخلف)
        b.on('click', function () {
            var d = player.duration();
            var base = s24SeekPending(player) ? player.s24SeekTo : player.currentTime();
            var t = base + s[0];
            if (d && isFinite(d)) t = Math.min(t, d - 0.5);
            t = Math.max(0, t);
            player.s24SeekTo = t; player.s24SeekAt = Date.now();
            player.currentTime(t);
            s24ShowSeekTime(player);
            if (player.paused() && player.hasStarted()) player.trigger('timeupdate');
        });
    });
    // 2.31: يُعدّ القفز منتهياً حين يبلّغ يوتيوب موضعاً قريباً من الهدف، أو بعد 5 ثوانٍ، أو حين يسحب القارئ شريط التقدم.
    // وحتى ينتهي يعرض العداد الهدف فوراً بدل الوقت القديم
    player.on('timeupdate', function () {
        if (!s24SeekPending(player)) return;
        if (Math.abs(player.currentTime() - player.s24SeekTo) < 1.5) player.s24SeekAt = 0;
        else s24ShowSeekTime(player);
    });
    var prog = bar.getChild('ProgressControl');
    if (prog) prog.on(['mousedown', 'touchstart'], function () { player.s24SeekAt = 0; });
    s24TouchVolume(player);   // 2.32: شريط صوت عمودي على الهاتف واللمس
    if (vod) return;
    // 2.25: شارة «● مباشر» — تظهر في البث الحي وحده (الصنف s24-live)، والضغط يعيد إلى اللحظة الحالية
    // 2.27: مكانها بجانب الصوت يساراً (كان بجانب ملء الشاشة)
    var vpn = bar.getChild('VolumePanel'), at = vpn ? bar.children().indexOf(vpn) + 1 : undefined;
    var live = bar.addChild('button', { name: 's24LiveBadge' }, at);
    live.addClass('s24-live-badge');
    live.controlText('العودة إلى البث المباشر');
    live.el().insertAdjacentHTML('afterbegin', '<span class="s24-live-dot" aria-hidden="true"></span><span class="s24-live-txt" aria-hidden="true">مباشر</span>');
    live.on('click', function () {
        var d = player.duration();
        if (d === Infinity && player.liveTracker) player.liveTracker.seekToLiveEdge();
        else if (d > 0) player.currentTime(d);
        if (player.paused()) { var pr = player.play(); if (pr && pr.catch) pr.catch(function () {}); }
    });
    if (player.id() === 'rt-live-page-player') s24LiveShare(player, bar, at === undefined ? undefined : at + 1);   // 2.28: صفحة البث وحدها
    s24UnmuteBtn(player);
}

// ===== 2.32: شريط الصوت العمودي على الهاتف واللمس =====
// شريط VideoJS الأفقي مخفي على الهاتف (2.31) لأنه كان يدفع عداد الوقت خارج الشريط. هنا شريط عمودي صغير يظهر فوق
// أيقونة الصوت فلا يزاحم شيئاً: الضغطة الأولى على الأيقونة تفتحه (وتشغّل الصوت إن كان مكتوماً) بدل الكتم، والضغطة
// على الأيقونة وهو مفتوح تكتم كالمعتاد. يُغلق بعد 3 ثوانٍ بلا لمس أو بلمس أي مكان خارجه.
// الآيفون والآيباد: لا شريط — iOS لا يسمح لأي موقع بتغيير مستوى الصوت (أزرار الجهاز وحدها)، فيبقى زر الكتم
var S24_VOL_MQ = '(max-width: 768.98px), (hover: none)';
function s24IsIOS() {
    var ua = navigator.userAgent || '';
    return /iP(hone|od|ad)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}
function s24TouchVolume(player) {
    if (s24IsIOS() || !window.matchMedia) return;
    var bar = player.getChild('controlBar'), vpn = bar && bar.getChild('VolumePanel');
    if (!vpn || vpn.el().querySelector('.s24-vvol')) return;
    var mq = window.matchMedia(S24_VOL_MQ), panel = vpn.el(), mute = panel.querySelector('.vjs-mute-control');
    if (!mute) return;
    var pop = document.createElement('div');
    pop.className = 's24-vvol';
    pop.setAttribute('role', 'slider');
    pop.setAttribute('aria-label', 'مستوى الصوت');
    pop.setAttribute('aria-valuemin', '0');
    pop.setAttribute('aria-valuemax', '100');
    pop.innerHTML = '<div class="s24-vvol-track"><div class="s24-vvol-fill"></div><div class="s24-vvol-knob"></div></div>';
    panel.appendChild(pop);
    var track = pop.firstChild, fill = track.firstChild, knob = track.lastChild, timer = 0, drag = false;

    function level() { return (player.muted() || player.volume() === 0) ? 0 : player.volume(); }
    function paint() {
        var p = Math.round(level() * 100);
        fill.style.height = p + '%';
        knob.style.bottom = p + '%';
        pop.setAttribute('aria-valuenow', String(p));
    }
    function isOpen() { return panel.classList.contains('s24-vvol-open'); }
    function arm() { clearTimeout(timer); timer = setTimeout(close, 3000); }
    function open() {
        // ارتفاع الشريط بحسب المساحة فوق أزرار التحكم (المشغّلات الصغيرة)
        // وفوق صف التقدم إن كان صفاً مستقلاً فوق الأزرار (فيديو مسجّل على الهاتف)
        var pr = bar.el().querySelector('.vjs-progress-control');
        var row = pr && getComputedStyle(pr).position === 'absolute' ? pr.offsetHeight : 0;
        var room = player.el().clientHeight - bar.el().offsetHeight - row - 14;
        pop.style.bottom = 'calc(100% + ' + (row + 6) + 'px)';
        pop.style.height = Math.max(64, Math.min(104, room)) + 'px';
        panel.classList.add('s24-vvol-open');
        paint();
        arm();
        player.reportUserActivity();
        document.addEventListener('pointerdown', outside, true);
    }
    function close() {
        clearTimeout(timer);
        panel.classList.remove('s24-vvol-open');
        document.removeEventListener('pointerdown', outside, true);
    }
    function outside(e) { if (!panel.contains(e.target)) close(); }

    // الضغطة الأولى على الأيقونة تفتح الشريط بدل الكتم (مرحلة الالتقاط: قبل معالج VideoJS).
    // VideoJS على اللمس يكتم عند touchend (حدث tap) لا عند click، فيُحجب touchend عن الزر فيصل click إلينا
    function first(e) { return mq.matches && mute.contains(e.target) && !isOpen(); }
    panel.addEventListener('touchend', function (e) { if (first(e)) e.stopPropagation(); }, true);
    panel.addEventListener('click', function (e) {
        if (!first(e)) return;
        e.stopPropagation();
        e.preventDefault();
        if (player.muted() || player.volume() === 0) {
            player.muted(false);
            if (player.volume() === 0) player.volume(1);
        }
        open();
    }, true);

    function setFrom(e) {
        var r = track.getBoundingClientRect();
        var v = Math.max(0, Math.min(1, (r.bottom - e.clientY) / r.height));
        v = Math.round(v * 20) / 20;   // خطوات 5%
        if (v === 0) player.muted(true);
        else { player.volume(v); if (player.muted()) player.muted(false); }
        paint();
    }
    pop.addEventListener('pointerdown', function (e) {
        e.stopPropagation();
        e.preventDefault();
        drag = true;
        clearTimeout(timer);
        try { pop.setPointerCapture(e.pointerId); } catch (x) {}
        player.reportUserActivity();
        setFrom(e);
    });
    pop.addEventListener('pointermove', function (e) {
        if (!drag) return;
        e.preventDefault();
        player.reportUserActivity();
        setFrom(e);
    });
    function end() { if (drag) { drag = false; arm(); } }
    pop.addEventListener('pointerup', end);
    pop.addEventListener('pointercancel', end);
    // لمسة الشريط لا تصل إلى الفيديو (لا إيقاف ولا إخفاء للأزرار)
    ['click', 'touchstart', 'touchend'].forEach(function (t) { pop.addEventListener(t, function (e) { e.stopPropagation(); }); });

    player.on('volumechange', function () { paint(); if (isOpen() && !drag) arm(); });
    player.on('userinactive', function () { if (!drag) close(); });
    player.on('dispose', close);
}

// 2.28: زر المشاركة — في مشغّل صفحة البث وحده (لا في الجانبي ولا المرافق ولا الحدث الكبير، ويُخفى في العائم).
// 2.30: على الشاشات الكبيرة وحدها، ويفتح نافذة فوق الفيديو. الرابط دائماً صفحة البث /p/live.html
function s24LiveShare(player, bar, at) {
    var btn = bar.addChild('button', { name: 's24Share' }, at);
    btn.addClass('s24-share');
    btn.controlText('مشاركة البث');
    btn.el().insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 16a3 3 0 0 0-2.2 1l-7-4a3 3 0 0 0 0-2l7-4A3 3 0 1 0 15 5l-7 4a3 3 0 1 0 0 6l7 4a3 3 0 1 0 3-3z"/></svg>');
    var url = location.origin + '/p/live.html', title = 'البث المباشر — سوريا 24', ov = null;
    var ico = {
        wa: 'M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5zm0 1.8a7.7 7.7 0 1 1-3.9 14.3l-.3-.2-2.8.8.8-2.7-.2-.3A7.7 7.7 0 0 1 12 4.3zm-3 3.6c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4.9 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4l-.5-.3-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-2c-.2-.5-.4-.5-.6-.5H9z',
        tg: 'M21.4 3.6 2.9 10.8c-1.2.5-1.2 1.2 0 1.6l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.8-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.5-1.4zM9 14l9.2-5.8c.4-.3.8-.1.5.2l-7.6 6.9-.3 3.2L9 14z',
        fb: 'M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v1.9H8v3.2h2.6V21H14v-9.3h2.6l.4-3.2H14z',
        x: 'M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z'
    };
    function track(how) { try { if (window.gtag) gtag('event', 's24_live_share', { method: how }); } catch (e) {} }
    function key(e) { if (e.key === 'Escape') close(); }
    function close() { if (ov) { ov.remove(); ov = null; document.removeEventListener('keydown', key); } }
    btn.on('click', function () {
        if (ov) { close(); return; }
        open();   // 2.30: الكمبيوتر وحده — الزر مخفي على الهاتف والشاشات الصغيرة (s24-main.css)
    });
    function open() {
        if (ov) return;
        var u = encodeURIComponent(url), t = encodeURIComponent(title);
        var nets = [
            ['wa', 'واتساب', 'https://api.whatsapp.com/send?text=' + t + '%20' + u],
            ['tg', 'تيليغرام', 'https://t.me/share/url?url=' + u + '&text=' + t],
            ['fb', 'فيسبوك', 'https://www.facebook.com/sharer/sharer.php?u=' + u],
            ['x', 'إكس', 'https://twitter.com/intent/tweet?url=' + u + '&text=' + t]
        ];
        ov = document.createElement('div');
        ov.className = 's24-share-ov';
        ov.setAttribute('role', 'dialog');
        ov.setAttribute('aria-label', 'مشاركة البث');
        ov.innerHTML = '<button type="button" class="s24-share-x" aria-label="إغلاق">✕</button><div class="s24-share-box">' +
            '<p class="s24-share-ttl">شارك: ' + title + '</p><p class="s24-share-sub">تابع البث الحي لسوريا 24 على مدار الساعة</p>' +
            '<div class="s24-share-nets">' + nets.map(function (n) {
                return '<a href="' + n[2] + '" target="_blank" rel="noopener" data-m="' + n[1] + '" title="' + n[1] + '" aria-label="' + n[1] + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ico[n[0]] + '"/></svg></a>';
            }).join('') + '</div><div class="s24-share-lbl">رابط مباشر</div>' +
            '<div class="s24-share-link"><input type="text" readonly aria-label="رابط البث"><button type="button" class="s24-share-cp">نسخ</button></div></div>';
        var inp = ov.querySelector('input'), cp = ov.querySelector('.s24-share-cp');
        inp.value = url;
        inp.addEventListener('focus', function () { inp.select(); });
        ov.addEventListener('click', function (e) {
            e.stopPropagation();
            if (e.target === ov || e.target.closest('.s24-share-x')) { close(); return; }
            if (e.target.closest('.s24-share-cp')) {
                var done = function () { cp.textContent = 'نُسخ ✓'; track('copy'); setTimeout(function () { if (cp.isConnected) cp.textContent = 'نسخ'; }, 1500); };
                inp.select();
                if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { try { document.execCommand('copy'); done(); } catch (er) {} });
                else { try { document.execCommand('copy'); done(); } catch (er) {} }
                return;
            }
            var a = e.target.closest('a[data-m]');
            if (a) track(a.dataset.m);
        });
        ov.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Escape') close(); });
        player.el().appendChild(ov);
        document.addEventListener('keydown', key);
        ov.querySelector('.s24-share-x').focus();
    }
    player.on('dispose', close);
    player.s24CloseShare = close;
}

// 2.27: زر صوت دائري أعلى يسار الصورة — يظهر في البث الحي حين يعمل مكتوماً (التشغيل التلقائي)، ويختفي بعد تشغيل الصوت
function s24UnmuteBtn(player) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 's24-unmute';
    b.title = 'تشغيل الصوت';
    b.setAttribute('aria-label', 'تشغيل الصوت');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.6 3 2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4z"/></svg>';
    player.el().appendChild(b);
    function sync() {
        if (player.isDisposed()) return;
        player.toggleClass('s24-muted', !!(player.muted() || player.volume() === 0));
    }
    b.addEventListener('click', function (e) {
        e.stopPropagation();
        player.muted(false);
        if (player.volume() === 0) player.volume(1);
        if (player.paused()) { var pr = player.play(); if (pr && pr.catch) pr.catch(function () {}); }
        sync();
    });
    player.on(['volumechange', 'playing', 'loadedmetadata'], sync);
    sync();
}

// دوال التشغيل
var isPlayerActive = false;

// إعادة تشغيل الشاشة الرئيسية بالمصدر الجديد بعد اختيار قناة من الشريط
function restartMain() {
    var off = document.getElementById('s24-live-offair');   // اختيار قناة من الشريط يزيل رسالة «البث متوقف»
    if (off) off.remove();
    if (!isPlayerActive) { playFast(); return; }
    var old = window.videojs && videojs.getPlayer && videojs.getPlayer('rt-live-page-player');
    if (old) old.dispose();
    document.getElementById('main-real-player-target').innerHTML = '';
    document.getElementById('fast-loader').style.display = 'block';
    launchPlayer();
}
function playFast() {
    if(isPlayerActive) return;
    if (!S24Live.state.onAir) return;   // البث متوقف من اللوحة
    isPlayerActive = true;
    try { sessionStorage.removeItem('s24_follow_off'); } catch (e) {}   // تشغيل البث = المرافق يتبع القارئ من جديد (2.7)
    var oldError = document.getElementById('main-load-error');
    if (oldError) oldError.remove();
    document.getElementById('btn-overlay').style.display = 'none';
    document.getElementById('fast-loader').style.display = 'block';

    var mainAttempts = 0;
    var mainMaxAttempts = 100; // 🟢 إصلاح: 100 × 100ms = مهلة 10 ثوانٍ كحد أقصى بدل الانتظار للأبد
    let checkInterval = setInterval(function() {
        if (s24VjsReady()) {
            clearInterval(checkInterval);
            S24Live.whenReady(launchPlayer);
        } else if (++mainAttempts >= mainMaxAttempts) {
            clearInterval(checkInterval);
            if (S24Live.state.mode === 'channel') { S24Live.whenReady(launchPlayer); return; }   // إطار يوتيوب لا يحتاج المكتبات
            var loader = document.getElementById('fast-loader');
            if (loader) {
                loader.style.display = 'none';
                loader.insertAdjacentHTML('afterend', '<div class="video-load-error" id="main-load-error">تعذّر تحميل المشغّل، اضغط للمحاولة مجدداً</div>');
            }
            var btn = document.getElementById('btn-overlay');
            if (btn) btn.style.display = 'flex';
            isPlayerActive = false; // للسماح بإعادة المحاولة عند الضغط مجدداً
        }
    }, 100);
}

function launchPlayer() {
    const target = document.getElementById('main-real-player-target');

    var isChannel = S24Live.state.mode === 'channel';
    // إطار يوتيوب: للقناة إن تعذّرت المكتبات أو رفض يوتيوب التشغيل داخل VideoJS
    function channelFrame() {
        target.innerHTML = '<iframe id="rt-live-page-iframe" src="' + S24Live.embedUrl('autoplay=1&rel=0&modestbranding=1&playsinline=1') +
            '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen frameborder="0" title="البث المباشر"></iframe>';
        target.querySelector('iframe').addEventListener('load', function () {
            document.getElementById('fast-loader').style.display = 'none';
            document.getElementById('main-fake-poster').style.display = 'none';
        });
    }
    if (isChannel && !s24VjsReady()) { channelFrame(); return; }
    var liveSource = s24VjsSource(isChannel ? 'channel' : 'video', isChannel ? S24Live.state.channelId : window.LIVE_CONFIG.videoId);
    target.innerHTML = `<video id="rt-live-page-player" class="video-js vjs-default-skin vjs-big-play-centered" controls autoplay preload="auto" disablePictureInPicture playsinline webkit-playsinline></video>`;

    var player = videojs('rt-live-page-player', {
        techOrder: ["youtube"],
        sources: [{ "type": "video/youtube", "src": liveSource.src }],
        youtube: s24YtOpts({ 
            "iv_load_policy": 3, 
            "modestbranding": 1, 
            "rel": 0, 
            "autoplay": 1,
            "playsinline": 1, // مهم جداً للموبايل
            "fs": 0 // منع ملء الشاشة التلقائي
        }, liveSource),
        controlBar: { pictureInPictureToggle: false, liveDisplay: true },
        liveui: true,
        language: 'ar'
    });

    s24HideUntilPlaying(player, 'fast-loader');   // لا لوحة يوتيوب الرمادية أثناء التحميل (2.18)

    if (isChannel) s24ChannelGuard(player, channelFrame);
    s24WatchDown(player, 'fast-loader');   // انقطاع مفاجئ ← رسالة الموقع (3 نوفمبر 2026)
    player.ready(function() {
        s24Skin(player);
        player.play();
        
        // --- 🟢 كود Media Session للتحكم من شاشة القفل 🟢 ---
        if ('mediaSession' in navigator) {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: S24Live.state.title || 'Syria24.News Live',
                artist: 'بث مباشر',
                album: 'Syria24.News',
                artwork: [
                    { src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgeuurJSEqv95Xbqa7rYRACLNXO6YFHA1YhWsH_3pb57sA_g01cDkD44MGxWQNDTJNeO4Ol2tRAOOBMVWPKoahUXss3sbQMmHQu3GzRmE3FpAK7r6NDzRx3joLDgGgkduyZU0vmx1AoZinzDhehul5DDuR_9J30CnAAS9hyE1AekqBKk2nynpp2UlqZT7Hf/s16000/logo24sn.png', sizes: '96x96', type: 'image/png' },
                    { src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgeuurJSEqv95Xbqa7rYRACLNXO6YFHA1YhWsH_3pb57sA_g01cDkD44MGxWQNDTJNeO4Ol2tRAOOBMVWPKoahUXss3sbQMmHQu3GzRmE3FpAK7r6NDzRx3joLDgGgkduyZU0vmx1AoZinzDhehul5DDuR_9J30CnAAS9hyE1AekqBKk2nynpp2UlqZT7Hf/s16000/logo24sn.png', sizes: '192x192', type: 'image/png' }
                ]
            });

            // تفعيل أزرار شاشة القفل
            navigator.mediaSession.setActionHandler('play', function() { player.play(); });
            navigator.mediaSession.setActionHandler('pause', function() { player.pause(); });
            navigator.mediaSession.setActionHandler('stop', function() { player.pause(); });
        }

        player.on('playing', function() {
            document.getElementById('fast-loader').style.display = 'none';
            document.getElementById('main-fake-poster').style.display = 'none';
        });
        
        // --- 🟢 محاولة فرض التشغيل عند إطفاء الشاشة 🟢 ---
        // هذا الكود يراقب حالة الصفحة، إذا تم إخفاؤها يحاول إعادة التشغيل
        document.addEventListener("visibilitychange", function() {
            if (player.isDisposed() || !document.hidden) return; // مشغّل قديم بعد تبديل القناة
            if (!player.paused()) { // لا يُستأنف البث إن كان المستخدم قد أوقفه بنفسه
                // إذا أطفأ المستخدم الشاشة، نحاول الاستمرار في التشغيل
                setTimeout(function(){
                    if(player.paused()) {
                        player.play().catch(function(e){});
                    }
                }, 300);
            }
        });
    });

    // تحديث حالة شاشة القفل (النقطة الحمراء صارت في s24LiveEdge)
    player.on('timeupdate', function() {
        // تحديث حالة التشغيل لشاشة القفل
        if ('mediaSession' in navigator) {
            navigator.mediaSession.playbackState = player.paused() ? 'paused' : 'playing';
        }
    });
}

/* ============================================================
   المشغّل الجانبي في الرئيسية (.live-tv-widget)
   نُقل من القالب (18 أكتوبر 2026). playSidebarFast تُستدعى من onclick في القالب.
   ============================================================ */
var sidebarPlayerActive = false;

function playSidebarFast() {
    if (sidebarPlayerActive) return;
    if (!S24Live.state.onAir) return;   // البث متوقف من اللوحة
    sidebarPlayerActive = true;
    loadVideoLibs(); // التحميل يبدأ هنا عند الضغط (الدالة لا تكرر التحميل إن سبق)
    sidebarRegister();
    S24Live.claim('sidebar');   // مشغّل واحد يعمل (منسّق المشغّلات 2.11)
    var oldError = document.getElementById('sidebar-load-error');
    if (oldError) oldError.remove();
    document.getElementById('sidebar-play-btn').style.display = 'none';
    document.getElementById('sidebar-loader').style.display = 'block';

    var sbAttempts = 0;
    var sbMaxAttempts = 100; // 100 × 100ms = مهلة 10 ثوانٍ كحد أقصى
    var checkInterval = setInterval(function () {
        if (s24VjsReady()) {
            clearInterval(checkInterval);
            S24Live.whenReady(launchSidebarPlayer);
        } else if (++sbAttempts >= sbMaxAttempts) {
            clearInterval(checkInterval);
            if (S24Live.state.mode === 'channel') { S24Live.whenReady(launchSidebarPlayer); return; }   // إطار يوتيوب لا يحتاج المكتبات
            var loader = document.getElementById('sidebar-loader');
            if (loader) {
                loader.style.display = 'none';
                loader.insertAdjacentHTML('afterend', '<div class="video-load-error" id="sidebar-load-error">تعذّر تحميل المشغّل، اضغط للمحاولة مجدداً</div>');
            }
            var btn = document.getElementById('sidebar-play-btn');
            if (btn) btn.style.display = 'flex';
            sidebarPlayerActive = false; // للسماح بإعادة المحاولة عند الضغط مجدداً
        }
    }, 100);
}

// يُسجَّل الجانبي في منسّق المشغّلات: إيقافه حين يبدأ مشغّل آخر (VideoJS، أو إطار يوتيوب في وضع «قناة»)
function sidebarRegister() {
    var w = document.querySelector('.live-tv-widget');
    if (!w) return;
    S24Live.register('sidebar', w, function () {
        var p = window.videojs && videojs.getPlayer && videojs.getPlayer('rt-sidebar-player');
        if (p) { try { p.pause(); } catch (e) {} }
        var f = document.getElementById('rt-sidebar-iframe');
        if (f) S24Live.ytCmd(f, 'pauseVideo');
    });
}

function launchSidebarPlayer() {
    var container = document.getElementById('real-player-container');
    function hideCover() {
        document.getElementById('sidebar-loader').style.display = 'none';
        document.getElementById('fake-poster-img').style.display = 'none';
    }

    var isChannel = S24Live.state.mode === 'channel';
    // إطار يوتيوب: للقناة إن تعذّرت المكتبات أو رفض يوتيوب التشغيل داخل VideoJS
    function channelFrame() {
        // enablejsapi: ليستطيع المنسّق إيقافه، ويعرف متى يبدأ (2.11)
        container.innerHTML = '<iframe id="rt-sidebar-iframe" src="' + S24Live.embedUrl('autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=' +
            encodeURIComponent(location.origin)) +
            '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen frameborder="0" title="البث المباشر"></iframe>';
        var sf = container.querySelector('iframe');
        sf.addEventListener('load', hideCover);
        S24Live.ytWatch(sf, 'sidebar');
    }
    if (isChannel && !s24VjsReady()) { channelFrame(); return; }
    var sideSource = s24VjsSource(isChannel ? 'channel' : 'video', isChannel ? S24Live.state.channelId : window.LIVE_CONFIG.videoId);

    container.innerHTML = '<video id="rt-sidebar-player" class="video-js vjs-default-skin" controls autoplay preload="auto" disablePictureInPicture></video>';
    var player = videojs('rt-sidebar-player', {
        techOrder: ["youtube"],
        sources: [{ "type": "video/youtube", "src": sideSource.src }],
        youtube: s24YtOpts({ "iv_load_policy": 3, "modestbranding": 1, "rel": 0, "autoplay": 1 }, sideSource),
        controlBar: { pictureInPictureToggle: false, liveDisplay: true },
        liveui: true,
        language: 'ar'
    });

    s24HideUntilPlaying(player, 'sidebar-loader');   // لا لوحة يوتيوب الرمادية أثناء التحميل (2.19)

    if (isChannel) s24ChannelGuard(player, channelFrame);
    s24WatchDown(player, 'sidebar-loader');   // انقطاع مفاجئ ← رسالة الموقع (3 نوفمبر 2026، بطلب حسان)
    player.on('play', function () { S24Live.claim('sidebar'); });   // كل تشغيل للجانبي يوقف غيره (2.11)
    player.ready(function () {
        s24Skin(player);
        player.play();
        player.on('playing', hideCover);
    });
}

/* ============================================================
   المشغّل المصغّر في الرئيسية (#miniLiveWidget) — للشاشات حتى 768px
   نُقل من القالب (18 أكتوبر 2026). closeMiniLive تُستدعى من onclick في القالب.
   يُحمَّل الإطار بعد وصول إعدادات اللوحة، فيبدأ بالبث الصحيح من أول مرة.
   ============================================================ */
function initMiniLive() {
    var widget = document.getElementById('miniLiveWidget');
    var iframe = document.getElementById('mini-live-iframe');
    if (!widget || !iframe) return;

    function start() {
        if (!S24Live.state.onAir || widget.style.display === 'none') return;
        if (iframe.src && iframe.src !== 'about:blank') return;
        iframe.src = S24Live.embedUrl(S24Live.MINI_PARAMS);
    }
    // يبدأ عند أول تفاعل للزائر (2.16 — 10 نوفمبر 2026)؛ كان قبلها يبدأ بعد حدث load (8 نوفمبر)
    function afterLoad(fn) {
        var done = false;
        function run() { if (!done) { done = true; fn(); } }
        // (2.16 — 10 نوفمبر 2026) يبدأ عند أول تفاعل للزائر (لمس، نقر، عجلة الفأرة، لوحة مفاتيح) بدل حدث load،
        // فلا يُحمَّل يوتيوب (~1 MB) في اختبارات السرعة الآلية التي لا تتفاعل مع الصفحة
        // (2.17) بلا 'scroll': سلايدر الفيديو (#rt-video-track) يطلق scroll بنفسه عند التهيئة (~1 ث) فيبدأ المشغّل دون تفاعل؛
        // والتمرير باللمس يطلق touchstart أصلاً
        var evs = ['touchstart', 'pointerdown', 'keydown', 'wheel'];
        function onFirst() { evs.forEach(function (e) { window.removeEventListener(e, onFirst, true); }); run(); }
        evs.forEach(function (e) { window.addEventListener(e, onFirst, { capture: true, passive: true }); });
    }
    S24Live.whenReady(function () {
        afterLoad(function () {
            if (window.matchMedia('(max-width: 768.98px)').matches) start();
            else window.addEventListener('resize', function () {
                if (window.matchMedia('(max-width: 768.98px)').matches) start();
            });
        });
    });
}

function closeMiniLive() {
    var widget = document.getElementById('miniLiveWidget');
    if (!widget) return;
    widget.style.display = 'none';
    var iframe = document.getElementById('mini-live-iframe');
    if (iframe) iframe.src = 'about:blank';
    // إعادة زر العودة للأعلى إلى مكانه بعد إغلاق المصغّر
    var arrow = document.querySelector('.progress-wrap');
    if (arrow) arrow.style.setProperty('bottom', '20px', 'important');
}

/* ============================================================
   مشغّل فيديو المقالات (2.23 — 9 ديسمبر 2026، بقرار حسان: «كل شيء جديد على كل شيء»)
   كل فيديو يوتيوب في متن مقالة (القائد والمساند، في المقالات القديمة والجديدة، كمبيوتر وموبايل)
   يأخذ شكل مشغّل سوريا 24 نفسه (VideoJS + s24Skin) بدل إطار يوتيوب الافتراضي:
   - غلاف خفيف مكان الإطار (صورة الفيديو + زر تشغيل أخضر)؛ يوتيوب والمكتبات لا تُحمَّل إلا عند الضغط
     (تبدأ المكتبات بالتحميل عند مرور الفأرة أو لمس الغلاف لتسريع البدء).
   - الصورة خلفيةٌ لا وسم <img>، كي لا يحسبها المعرض التلقائي ولا نظام الصور صورةً من المقالة.
   - مسجَّل في منسّق المشغّلات (article-0، article-1…): تشغيله يوقف المرافق والجانبي وأي فيديو آخر، والعكس.
   - يُحفظ الموضع على جهاز القارئ (localStorage، آخر 30 فيديو) ويُستأنف منه، مع «متابعة من 12:34» على الغلاف.
   - إن تعذّرت المكتبات خلال 10 ثوانٍ أو رفض يوتيوب التشغيل داخل VideoJS يعود إطار يوتيوب الأصلي كما كان.
   - لا يلمس: البث (embed/live_stream)، وقوائم التشغيل (videoseries)، وفيديو بلوجر المرفوع، وتضمينات التواصل.
   - الصفحة نفسها في بلوجر لا تتغيّر (يبقى الإطار في HTML المقالة لمحركات البحث)؛ التحويل يتم في متصفح القارئ فقط.
   الإيقاف بسطر واحد: ARTICLE_PLAYER_ON = false أدناه، أو window.S24_ARTICLE_PLAYER = false في القالب.
   ============================================================ */
(function () {
    var ARTICLE_PLAYER_ON = true;   // ← مفتاح الإيقاف
    var VPOS = 's24_vpos', VPOS_MAX = 30;
    var YT_RE = /^(?:https?:)?\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})(?:[?#]|$)/;
    var SKIP_PAGES = /^\/p\/(live|shorts|quran)\.html$/;

    // ---- حفظ الموضع: { id: { t, d, at } } ----
    function posAll() { try { return JSON.parse(localStorage.getItem(VPOS) || '{}') || {}; } catch (e) { return {}; } }
    function posGet(id) { var r = posAll()[id]; return r && r.t > 5 && r.d - r.t > 30 ? r.t : 0; }
    function posSet(id, t, d) {
        var all = posAll();
        if (t > 5 && isFinite(d) && d > 0 && d - t > 30) all[id] = { t: Math.floor(t), d: Math.floor(d), at: Date.now() };
        else delete all[id];                                   // البداية أو قرب النهاية: لا استئناف
        var keys = Object.keys(all);
        if (keys.length > VPOS_MAX) {                          // يُحذف الأقدم
            keys.sort(function (a, b) { return all[a].at - all[b].at; });
            keys.slice(0, keys.length - VPOS_MAX).forEach(function (k) { delete all[k]; });
        }
        try { localStorage.setItem(VPOS, JSON.stringify(all)); } catch (e) {}
    }
    function clock(s) {
        s = Math.floor(s);
        var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
        return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (x < 10 ? '0' : '') + x;
    }
    // بداية الفيديو من الرابط نفسه (start= أو t=) إن وضعها الكاتب
    function startOf(src) {
        var m = src.match(/[?&](?:start|t)=(\d+)/);
        return m ? Number(m[1]) : 0;
    }

    var PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    var count = 0;

    // الغلاف مكان الإطار: يحتفظ بأصناف الإطار (s24-lead-video-iframe…) فتبقى قواعد الفيديو القائد كما هي
    function mount(ifr) {
        var src = ifr.getAttribute('src') || ifr.getAttribute('data-src') || '';
        var m = src.match(YT_RE);
        if (!m) return;
        var id = m[1], key = 'article-' + (count++);
        var box = document.createElement('div');
        // أصناف الموقع فقط (s24-…)؛ BLOG_video_class وأمثاله تخص فيديو بلوجر المرفوع في القواعد والسكربتات
        box.className = ['s24-vp'].concat((ifr.className || '').split(/\s+/).filter(function (c) { return /^s24-/.test(c); })).join(' ');
        box.setAttribute('data-yt', id);
        box.style.backgroundImage = 'url("https://i.ytimg.com/vi/' + id + '/hqdefault.jpg")';
        var title = ifr.getAttribute('title') || '';
        // كل النص داخل الزر: سكربت المعين (sliders-postbody.js) يتجاوز الأزرار، فلا يُضاف إلى الغلاف
        box.innerHTML = '<button type="button" class="s24-vp-play" aria-label="تشغيل الفيديو' + (title ? ': ' + title.replace(/"/g, '&quot;') : '') + '">' +
            '<span class="s24-vp-icon">' + PLAY_SVG + '</span><span class="s24-vp-resume" hidden></span></button>';
        var t = posGet(id);
        if (t) { var r = box.querySelector('.s24-vp-resume'); r.textContent = 'متابعة من ' + clock(t); r.hidden = false; }
        var original = ifr.cloneNode(false);
        ifr.replaceWith(box);   // يُوقف تحميل إطار يوتيوب الثقيل

        var warm = function () { loadVideoLibs(); };
        box.addEventListener('pointerenter', warm, { once: true });
        box.addEventListener('touchstart', warm, { once: true, passive: true });
        box.querySelector('.s24-vp-play').addEventListener('click', function () { start(box, id, key, src, original); });
    }

    // يعيد إطار يوتيوب الأصلي (الاحتياطي) مع التشغيل التلقائي
    function restore(box, original, key) {
        try { S24Live.unregister(key); } catch (e) {}
        var f = original.cloneNode(false);
        var s = f.getAttribute('src') || f.getAttribute('data-src') || '';
        f.setAttribute('src', s + (s.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1&enablejsapi=1&origin=' + encodeURIComponent(location.origin));
        f.removeAttribute('data-src');
        f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
        box.replaceWith(f);
        try { S24Live.ytWatch(f, key); S24Live.register(key, f, function () { S24Live.ytCmd(f, 'pauseVideo'); }); } catch (e) {}
    }

    function start(box, id, key, src, original) {
        if (box.classList.contains('is-on')) return;
        box.classList.add('is-on');
        S24Live.claim(key);
        var spin = document.createElement('span');
        spin.className = 's24-vp-spin';
        box.appendChild(spin);
        loadVideoLibs();
        var n = 0, wait = setInterval(function () {
            if (s24VjsReady()) { clearInterval(wait); launch(box, id, key, src, original, spin); }
            else if (++n >= 100) { clearInterval(wait); restore(box, original, key); }   // 10 ثوانٍ بلا مكتبات
        }, 100);
    }

    function launch(box, id, key, src, original, spin) {
        var v = document.createElement('video');
        v.className = 'video-js vjs-default-skin vjs-big-play-centered';
        v.setAttribute('playsinline', '');
        box.appendChild(v);
        var playing = false, saveAt = 0;
        var player = videojs(v, {
            techOrder: ['youtube'],
            sources: [{ type: 'video/youtube', src: 'https://www.youtube.com/watch?v=' + id }],
            youtube: { iv_load_policy: 3, modestbranding: 1, rel: 0, autoplay: 1, playsinline: 1, fs: 0 },
            controlBar: { pictureInPictureToggle: false },
            playbackRates: [1, 1.25, 1.5, 2],
            controls: true, autoplay: true, fill: true, language: 'ar'
        });
        var el = player.el();
        el.style.opacity = '0';                                // لا لوحة يوتيوب الرمادية أثناء التحميل
        function reveal() { el.style.opacity = ''; spin.remove(); box.classList.add('is-ready'); }
        S24Live.register(key, box, function () { try { player.pause(); } catch (e) {} });
        player.on('error', function () { if (!playing) { try { player.dispose(); } catch (e) {} restore(box, original, key); } });
        player.ready(function () {
            if (window.videojs && videojs.addLanguage) videojs.addLanguage('ar', { 'Playback Rate': 'السرعة' });
            s24Skin(player, true);
            var pr = player.play(); if (pr && pr.catch) pr.catch(function () {});
            setTimeout(reveal, 3500);                          // منع التشغيل التلقائي (iOS): يظهر زر VideoJS للضغط
        });
        player.one('playing', function () {
            playing = true;
            reveal();
            var t = posGet(id) || startOf(src);
            if (t) { try { player.currentTime(t); } catch (e) {} }
        });
        player.on('play', function () {
            S24Live.claim(key);
            mediaSession(player);
        });
        function save() { try { posSet(id, player.currentTime(), player.duration()); } catch (e) {} }
        player.on('pause', save);
        player.on('ended', function () { posSet(id, 0, 0); });
        player.on('timeupdate', function () {
            var now = Date.now();
            if (playing && now - saveAt > 5000) { saveAt = now; save(); }
        });
        window.addEventListener('pagehide', function () { if (playing && !player.isDisposed()) save(); });
    }

    // أزرار شاشة القفل في الموبايل (كما في صفحة البث)
    function mediaSession(player) {
        if (!('mediaSession' in navigator) || !window.MediaMetadata) return;
        try {
            var h = document.querySelector('h1.post-title, .post-title, h1');
            navigator.mediaSession.metadata = new MediaMetadata({
                title: (h && h.textContent.trim()) || document.title,
                artist: 'سوريا 24',
                album: 'Syria24.News'
            });
            navigator.mediaSession.setActionHandler('play', function () { player.play(); });
            navigator.mediaSession.setActionHandler('pause', function () { player.pause(); });
        } catch (e) {}
    }

    function init() {
        if (!ARTICLE_PLAYER_ON || window.S24_ARTICLE_PLAYER === false) return;
        if (!document.body.classList.contains('item-page') || SKIP_PAGES.test(location.pathname)) return;
        if (!window.S24Live || typeof loadVideoLibs !== 'function') return;
        var frames = document.querySelectorAll('.post-body iframe');
        for (var i = 0; i < frames.length; i++) {
            var f = frames[i];
            if (f.closest('.s24-follow, .live-stream-wrapper, .live-tv-widget, #miniLiveWidget')) continue;
            mount(f);
        }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();

/* ============================================================
   صندوق التغطية في العمود الأيسر (2.21 — 26 نوفمبر 2026؛ كل الصفحات منذ 2.22 — 27 نوفمبر 2026)
   على الكمبيوتر فقط (العمود الأيسر مخفي تحت 1024px). في الرئيسية تحت المشغّل الجانبي (.live-tv-widget)،
   وفي بقية الصفحات أول العمود الأيسر #force-left-sidebar (المشغّل الجانبي في الرئيسية وحدها).
   لا يظهر في: صفحة التغطية نفسها lbs24n، وصفحة البث (فيها التغطية تحت الشاشة)، وصفحة التغطيات، وصفحة القرآن،
   وصفحة الفيديوهات القصيرة، وأي صفحة فيها نص آيات قرآنية (SKIP_CONTENT)، ووضع الصيانة.
   إنهاء التغطية أو «إيقاف» من اللوحة يخفيه من كل الصفحات معاً (المستند واحد)، عند القراء خلال 5 دقائق.
   المصدر: مستند واحد coverage_side/current يكتبه Syria24_Coverage_Sync 2.8 وحده:
     { gid, name, pinned, last, items: [{ t, title, url, urgent }] (حتى 4), at }
   والتغطية المعروضة يختارها حسان من لوحة 24 (تبويب التغطية ← «العمود الأيسر»): تلقائي، أو تغطية بعينها، أو إيقاف.
   الكلفة: قراءة واحدة لكل زائر كل 5 دقائق على الأكثر (نسخة S24Cache)، والصفحة المخفية لا تقرأ.
   يختفي الصندوق إن لم توجد تغطية، أو كانت غير مثبّتة ولم يصلها خبر خلال 24 ساعة
   (المزامنة التلقائية تتوقف في الهدوء، فيُحسم ذلك هنا بلا كتابة إضافية).
   ============================================================ */
(function () {
    var TTL = 5 * 60 * 1000, DAY = 24 * 60 * 60 * 1000;
    // صفحات لا يظهر فيها الصندوق
    var SKIP = /^\/p\/(lbs24n|live|coverages|quran|shorts)\.html$/;
    // ولا في أي صفحة فيها نص آيات قرآنية (مقالات الموسوعة القرآنية) — المحدّدات نفسها في encyclopedia.js
    var SKIP_CONTENT = '.s24-ayah,.s24-quran-text,.s24-ayah-block,.s24-quran-basmala';
    var box = null, feed = null, fmt = null;

    function clock(ms) {
        try {
            fmt = fmt || new Intl.DateTimeFormat('ar-u-nu-latn', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Damascus' });
            return fmt.format(new Date(ms));
        } catch (e) { return ''; }
    }
    // «منذ 12 د» — كما في تغطيات الجزيرة، مع الساعة بين قوسين
    function ago(ms) {
        var m = Math.floor((Date.now() - ms) / 60000);
        if (m < 1) return 'الآن';
        if (m < 60) return 'منذ ' + m + ' د';
        var h = Math.floor(m / 60);
        if (h < 24) return 'منذ ' + h + ' س';
        return clock(ms);
    }
    function visible(d) {
        if (!d || !d.gid || !Array.isArray(d.items) || !d.items.length) return false;
        return d.pinned === true || (Number(d.last) || 0) >= Date.now() - DAY;
    }
    function draw() {
        if (!visible(feed) || document.body.classList.contains('maintenance-active')) { box.hidden = true; box.innerHTML = ''; return; }
        var href = '/p/lbs24n.html?tab=' + encodeURIComponent(feed.gid);
        box.innerHTML = '';
        var head = document.createElement('a');
        head.className = 's24-sc-head';
        head.href = href;
        head.innerHTML = '<span class="s24-sc-badge"><span class="pulse-dot" aria-hidden="true"></span>مباشر</span><span class="s24-sc-name"></span>';
        head.querySelector('.s24-sc-name').textContent = feed.name || '';
        var upd = document.createElement('div');
        upd.className = 's24-sc-upd';
        upd.textContent = 'آخر تحديث ' + ago(Number(feed.items[0].t) || 0);
        var list = document.createElement('ol');
        list.className = 's24-sc-list';
        feed.items.forEach(function (n) {
            var t = Number(n.t) || 0;
            var li = document.createElement('li');
            li.className = 's24-sc-item' + (n.urgent ? ' is-urgent' : '');
            var el = document.createElement(n.url ? 'a' : 'div');
            el.className = 's24-sc-link';
            if (n.url) el.href = n.url;
            el.innerHTML = '<time class="s24-sc-time"></time><span class="s24-sc-title"></span>';
            var tm = el.querySelector('time');
            tm.setAttribute('datetime', new Date(t).toISOString());
            tm.setAttribute('data-t', String(t));
            tm.textContent = (n.urgent ? 'عاجل · ' : '') + ago(t) + ' (' + clock(t) + ')';
            el.querySelector('.s24-sc-title').textContent = n.title || '';
            li.appendChild(el);
            list.appendChild(li);
        });
        var all = document.createElement('a');
        all.className = 's24-sc-all';
        all.href = href;
        all.innerHTML = 'تابع التغطية كاملة &rsaquo;';
        box.appendChild(head);
        box.appendChild(upd);
        box.appendChild(list);
        box.appendChild(all);
        box.hidden = false;
    }
    function load(force) {
        if (document.hidden || !window.S24Feed) return;
        window.S24Feed.get('coverage_side/current', { key: 's24_side_cov', ttl: TTL, force: !!force }).then(function (d) {
            feed = d || null;
            draw();
        });
    }
    function init() {
        if (SKIP.test(location.pathname) || document.querySelector(SKIP_CONTENT)) return;
        if (!window.matchMedia || !window.matchMedia('(min-width: 1024px)').matches) return;   // الكمبيوتر فقط
        var side = document.getElementById('force-left-sidebar');
        if (!side || document.getElementById('s24-side-cov')) return;
        var player = side.querySelector('.live-tv-widget');                     // الرئيسية وحدها
        box = document.createElement('section');
        box.id = 's24-side-cov';
        box.className = 's24-side-cov';
        box.setAttribute('aria-label', 'آخر أخبار التغطية المباشرة');
        box.hidden = true;
        if (player) player.insertAdjacentElement('afterend', box);              // الرئيسية: تحت المشغّل
        else side.insertBefore(box, side.firstChild);                           // غيرها: أول العمود
        load();
        setInterval(load, TTL);                          // قراءة كل 5 دقائق والصفحة ظاهرة
        setInterval(function () { if (feed) draw(); }, 60 * 1000);   // تحديث «منذ…» كل دقيقة بلا قراءة
        document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();

/* ============================================================
   وضع الحدث الكبير (2.26 — 11 ديسمبر 2026، بطلب حسان؛ صُمّم في محادثة «Hero video homepage redesign»)
   الحقل event في live_stream/current (يكتبه تبويب «البث» في لوحة 24):
     { on: true|false, kind: 'main'|'video'|'channel', id, title, until: وقت الإطفاء بالملّي ثانية (0 = بلا إطفاء), startedAt }
   حين يكون مُشغّلاً: الرئيسية وحدها (/) تُغطّى بطبقة تملأ الشاشة — خلفية داكنة وشعار القناة علامةً مائية، والفيديو
   في المنتصف بتوهج أخضر، وفوقه «● مباشر» (للبث الحي وحده) والعنوان، وشريط علوي خافت فيه الشعار و«دخول الموقع».
   - لا يُحذف شيء من الصفحة ولا يتأثر السيو: الطبقة فوقها، وتُزال بـ«دخول الموقع» (ولا تعود في الجلسة نفسها لهذا الحدث).
   - يوتيوب والمكتبات لا تُحمَّل إلا عند الضغط على زر التشغيل (المتصفحات تمنع التشغيل التلقائي بالصوت).
   - يُطفأ وحده عند until حتى للصفحة المفتوحة. المصغّر في الموبايل يُغلق، والمرافق لا يظهر ما دامت الطبقة ظاهرة.
   - المعاينة: /?s24event=preview تعرض الإعدادات المحفوظة طازجة ولو كان المفتاح مُطفأً (بلا كاش).
   ============================================================ */
window.S24Event = (function () {
    var LOGO = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgeuurJSEqv95Xbqa7rYRACLNXO6YFHA1YhWsH_3pb57sA_g01cDkD44MGxWQNDTJNeO4Ol2tRAOOBMVWPKoahUXss3sbQMmHQu3GzRmE3FpAK7r6NDzRx3joLDgGgkduyZU0vmx1AoZinzDhehul5DDuR_9J30CnAAS9hyE1AekqBKk2nynpp2UlqZT7Hf/s16000/logo24sn.png';
    var SKIP = 's24_ev_skip';
    var root = null, player = null, src = null, ev = null, offT = 0, lastFocus = null;

    function isHome() { return location.pathname === '/'; }
    function isPreview() { return isHome() && /[?&]s24event=preview\b/.test(location.search); }
    function esc(s) {
        return window.S24Util ? S24Util.esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, '');
    }
    // بصمة الحدث: «دخول الموقع» يخفيه في الجلسة لهذا الحدث فقط، وحدث جديد يظهر من جديد
    function sig(e) { return String(e.startedAt || '') + '|' + (e.kind || '') + '|' + (e.id || ''); }
    function skipped(e) { try { return sessionStorage.getItem(SKIP) === sig(e); } catch (x) { return false; } }
    function isActive(e) {
        if (isPreview()) return true;
        if (!e || e.on !== true) return false;
        var u = Number(e.until) || 0;
        return !u || Date.now() < u;
    }
    // مصدر الحدث: رابط خاص به، وإلا البث الرئيسي (null = البث الرئيسي متوقف من اللوحة)
    function resolve(e, st) {
        if (e.kind === 'video' && /^[\w-]{11}$/.test(e.id || '')) return { kind: 'video', id: e.id };
        if (e.kind === 'channel' && /^UC[\w-]{22}$/.test(e.id || '')) return { kind: 'channel', id: e.id };
        if (st.onAir === false && !isPreview()) return null;
        return st.mode === 'channel' && st.channelId ? { kind: 'channel', id: st.channelId }
            : { kind: 'video', id: window.LIVE_CONFIG.videoId };
    }

    function show(e, st) {
        if (root || !isHome()) return;
        src = resolve(e, st);
        if (!src) return;
        ev = e;
        var title = e.title || st.title || 'البث المباشر';
        root = document.createElement('div');
        root.id = 's24-event';
        root.className = 's24-event';
        root.setAttribute('role', 'dialog');
        root.setAttribute('aria-modal', 'true');
        root.setAttribute('aria-label', title);
        root.innerHTML =
            '<div class="s24-ev-wm" aria-hidden="true"><span><img src="' + LOGO + '" alt=""></span></div>' +
            '<div class="s24-ev-top">' +
                '<span class="s24-ev-logo"><img src="' + LOGO + '" alt="سوريا 24"></span>' +
                (isPreview() ? '<span class="s24-ev-prev">معاينة' + (e.on === true ? '' : ': الحدث غير مُشغّل') + '</span>' : '') +
                '<button type="button" class="s24-ev-enter">دخول الموقع</button>' +
            '</div>' +
            '<div class="s24-ev-stage">' +
                '<div class="s24-ev-head">' +
                    '<span class="s24-ev-badge"' + (src.kind === 'channel' ? '' : ' hidden') + '><span class="s24-ev-dot" aria-hidden="true"></span>مباشر</span>' +
                    '<h2 class="s24-ev-title">' + esc(title) + '</h2>' +
                '</div>' +
                '<div class="s24-ev-frame">' +
                    '<div class="s24-ev-box"></div>' +
                    '<button type="button" class="s24-ev-cover" aria-label="تشغيل: ' + esc(title) + '"><img alt="" decoding="async"><span class="s24-ev-play" aria-hidden="true"></span></button>' +
                '</div>' +
            '</div>';
        document.body.appendChild(root);
        document.documentElement.classList.add('s24-event-on');

        // الغلاف: صورة اللوحة للبث الرئيسي، وإلا أعلى دقة من يوتيوب (وإن لم توجد فالعادية)
        var img = root.querySelector('.s24-ev-cover img');
        var poster = (e.kind !== 'video' && e.kind !== 'channel' && window.LIVE_CONFIG.posterImage) || '';
        if (!poster && src.kind === 'video') {
            poster = 'https://i.ytimg.com/vi/' + src.id + '/maxresdefault.jpg';
            img.onerror = function () { img.onerror = function () { img.style.visibility = 'hidden'; }; img.src = 'https://i.ytimg.com/vi/' + src.id + '/hqdefault.jpg'; };
        }
        if (poster) img.src = poster; else img.style.visibility = 'hidden';

        root.querySelector('.s24-ev-cover').addEventListener('click', start);
        root.querySelector('.s24-ev-cover').addEventListener('pointerenter', function () { loadVideoLibs(); }, { once: true });
        root.querySelector('.s24-ev-enter').addEventListener('click', function () { close(true); });

        // مشغّل واحد في الصفحة: الحدث يوقف غيره، والمصغّر في الموبايل يُغلق (كان سيبدأ صامتاً خلف الطبقة)
        S24Live.register('event', root, pauseMe);
        S24Live.claim('event');
        if (typeof window.closeMiniLive === 'function') window.closeMiniLive();

        // الإطفاء الآلي للصفحة المفتوحة أيضاً (حتى 24 ساعة؛ بعدها تكفي القراءة التالية)
        var left = (Number(e.until) || 0) - Date.now();
        if (!isPreview() && left > 0 && left < 864e5) offT = setTimeout(function () { close(false); }, left);

        lastFocus = document.activeElement;
        try { root.querySelector('.s24-ev-cover').focus({ preventScroll: true }); } catch (x) {}
        try { if (window.gtag) window.gtag('event', 's24_big_event', { ev_action: 'show', ev_title: title }); } catch (x) {}
    }

    function pauseMe() {
        if (player && !player.isDisposed()) { try { player.pause(); } catch (x) {} return; }
        var f = root && root.querySelector('.s24-ev-box iframe');
        if (f) S24Live.ytCmd(f, 'pauseVideo');
    }
    function playing() { if (root) { root.classList.remove('is-loading'); root.classList.add('is-playing'); } }
    function syncBadge() {
        var b = root && root.querySelector('.s24-ev-badge');
        if (b && player && !player.isDisposed()) b.hidden = !player.hasClass('s24-live');
    }

    function start() {
        if (!root || root.classList.contains('is-playing')) return;
        // ضغطة ثانية والمشغّل جاهز (منع المتصفح التشغيل التلقائي): تشغيل مباشر
        if (player && !player.isDisposed()) { var pr = player.play(); if (pr && pr.catch) pr.catch(function () {}); return; }
        if (root.classList.contains('is-loading')) return;
        root.classList.add('is-loading');
        loadVideoLibs();
        var t0 = Date.now();
        (function wait() {
            if (!root) return;
            if (s24VjsReady()) return build();
            if (Date.now() - t0 > 10000) return frame();   // المكتبات لم تصل: إطار يوتيوب كما هو
            setTimeout(wait, 150);
        })();
    }

    function build() {
        var box = root.querySelector('.s24-ev-box');
        var s = s24VjsSource(src.kind, src.id);
        box.innerHTML = '<video id="s24-ev-player" class="video-js vjs-default-skin" controls autoplay preload="auto" playsinline disablePictureInPicture></video>';
        player = videojs('s24-ev-player', {
            techOrder: ['youtube'],
            sources: [{ type: 'video/youtube', src: s.src }],
            youtube: s24YtOpts({ iv_load_policy: 3, modestbranding: 1, rel: 0, autoplay: 1, playsinline: 1 }, s),
            controlBar: { pictureInPictureToggle: false, liveDisplay: true },
            liveui: true,
            language: 'ar'
        });
        s24HideUntilPlaying(player);
        if (src.kind === 'channel') s24ChannelGuard(player, frame);
        s24WatchDown(player);
        player.on('error', playing);   // رسالة «البث متوقف» من s24WatchDown تظهر بدل الغلاف
        player.on('play', function () { S24Live.claim('event'); });
        player.on(['playing', 'durationchange'], function () { setTimeout(syncBadge, 2100); });   // s24LiveMode يحسم بعد ثانيتين
        player.ready(function () {
            s24Skin(player);
            var pr = player.play();
            if (pr && pr.catch) pr.catch(function () {});
            player.on('playing', playing);
        });
    }

    function frame() {
        if (!root) return;
        if (player) { try { if (!player.isDisposed()) player.dispose(); } catch (x) {} player = null; }
        var box = root.querySelector('.s24-ev-box');
        var base = src.kind === 'channel'
            ? 'https://www.youtube.com/embed/live_stream?channel=' + encodeURIComponent(src.id) + '&'
            : 'https://www.youtube.com/embed/' + encodeURIComponent(src.id) + '?';
        box.innerHTML = '<iframe src="' + base + 'autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=' +
            encodeURIComponent(location.origin) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen frameborder="0" title="البث المباشر"></iframe>';
        var f = box.querySelector('iframe');
        f.addEventListener('load', playing);
        S24Live.ytWatch(f, 'event');
    }

    // user = ضغط «دخول الموقع» (يُحفظ فلا يعود في الجلسة)، وإلا انتهى وقته
    function close(user) {
        if (!root) return;
        clearTimeout(offT);
        if (user && ev && !isPreview()) { try { sessionStorage.setItem(SKIP, sig(ev)); } catch (x) {} }
        if (player) { try { if (!player.isDisposed()) player.dispose(); } catch (x) {} player = null; }
        S24Live.unregister('event');
        root.remove();
        root = null;
        document.documentElement.classList.remove('s24-event-on');
        if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (x) {} }
        try { if (window.gtag && user) window.gtag('event', 's24_big_event', { ev_action: 'enter_site' }); } catch (x) {}
    }

    // تصل إعدادات اللوحة مع كل جلب لـ live_stream/current (S24Live.apply)
    document.addEventListener('s24:live-config', function (e) {
        var st = e.detail || {};
        var evt = st.event || (isPreview() ? { kind: 'main' } : null);
        if (!evt) { if (root) close(false); return; }
        if (isActive(evt) && (isPreview() || !skipped(evt))) show(evt, st);
        else if (root) close(false);
    });

    return { isOn: function () { return !!root; }, close: close };
})();
