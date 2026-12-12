/* ============================================================
   S24News — نظام القصص (Stories) وعارض الشاشة الكاملة
   ملف خارجي — لا يُعدَّل داخل قالب بلوجر
   ============================================================ */

document.addEventListener("DOMContentLoaded", function() { 
    var overlay = document.getElementById('story-overlay');
    var fullImg = document.getElementById('storyFullImg');
    var fullVideo = document.getElementById('storyFullVideo');
    var fullIframe = document.getElementById('storyFullIframe');
    var muteBtn = document.getElementById('storyMuteBtn');
    var watermarkEl = document.getElementById('storyWatermark');
    var titleEl = document.getElementById('storyFullTitle');
    var catEl = document.getElementById('storyCategoryText');
    var iconEl = document.getElementById('storyHeaderIcon');
    var btnEl = document.getElementById('storyLinkBtn');
    var segmentsContainer = document.getElementById('progressSegments');
    var loader = document.getElementById('storyLoader');
    var cardWrapper = document.getElementById('storyCardWrapper'); 
    var peekPrev = document.getElementById('peekPrevCard');
    var peekNext = document.getElementById('peekNextCard');
    var peekPrevIcon = document.getElementById('peekPrevIcon');
    var peekPrevCat = document.getElementById('peekPrevCat');
    var peekPrevImage = document.getElementById('peekPrevImage');
    var peekPrevTitle = document.getElementById('peekPrevTitle');
    var peekNextIcon = document.getElementById('peekNextIcon');
    var peekNextCat = document.getElementById('peekNextCat');
    var peekNextImage = document.getElementById('peekNextImage');
    var peekNextTitle = document.getElementById('peekNextTitle');
    var peekPrev2 = document.getElementById('peekPrev2Card');
    var peekNext2 = document.getElementById('peekNext2Card');
    var peekPrev2Icon = document.getElementById('peekPrev2Icon');
    var peekPrev2Cat = document.getElementById('peekPrev2Cat');
    var peekPrev2Image = document.getElementById('peekPrev2Image');
    var peekPrev2Title = document.getElementById('peekPrev2Title');
    var peekNext2Icon = document.getElementById('peekNext2Icon');
    var peekNext2Cat = document.getElementById('peekNext2Cat');
    var peekNext2Image = document.getElementById('peekNext2Image');
    var peekNext2Title = document.getElementById('peekNext2Title');
    var peekPrevViews = document.getElementById('peekPrevViews');
    var peekNextViews = document.getElementById('peekNextViews');
    var peekPrev2Views = document.getElementById('peekPrev2Views');
    var peekNext2Views = document.getElementById('peekNext2Views');
    var footerBar = document.getElementById('storyFooterBar');
    var viewsCountEl = document.getElementById('storyViewsCount');
    var shareBtn = document.getElementById('storyShareBtn');
    var saveBtn = document.getElementById('storySaveBtn');

    var posts = [];
    var currentIndex = 0;
    var currentGroupIndex = 0;
    var progressInterval;
    var STORY_DURATION = 5000;
    var isPaused = false, isHoveringCard = false, currentLoadTicket = 0;
    var isVideoMuted = true;
    var storyYtPlayer = null;
    var storyItemsArray = []; // ✅ متغير عام

    var storyYtApiReady = false;
    var storyYtApiPendingQueue = [];
    (function loadStoryYouTubeApi() {
        if (window.YT && window.YT.Player) { storyYtApiReady = true; return; }
        if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
            var tag = document.createElement('script');
            tag.src = 'https://www.youtube.com/iframe_api';
            document.head.appendChild(tag);
        }
        var prevCallback = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = function () {
            if (typeof prevCallback === 'function') prevCallback();
            storyYtApiReady = true;
            storyYtApiPendingQueue.forEach(function (fn) { fn(); });
            storyYtApiPendingQueue = [];
        };
    })();
    function whenStoryYtApiReady(fn) {
        if (storyYtApiReady) fn(); else storyYtApiPendingQueue.push(fn);
    }
    let seenStories = JSON.parse(sessionStorage.getItem('s24_seen_stories') || '{}');

    var groupDataCache = {};
    var STORY_MAX_AGE_MS = 24 * 60 * 60 * 1000;
    // ── مفتاح حالة «لا قصص» (2 ديسمبر 2026) ──
    // 'placeholder' = صندوق الهوية (Syria24.News + حرية ومسؤولية + زر الاستطلاع)؛ الشريط يبقى فلا تقفز الصفحة
    // 'hide'        = سلوك ما قبل 30 نوفمبر: يُخفى الشريط كاملاً — للعودة غيّر هذه الكلمة وحدها
    var STORIES_EMPTY_MODE = 'placeholder';
    var STORY_GROUP_MAX_RESULTS = 40;
    var GROUP_CACHE_TTL_MS = 60 * 60 * 1000;
    
    // ============================================================
    // الاختيار اليدوي من اللوحة المركزية (قسم «القصص» — Stories.gs)
    // ملف stories-pins.json على GitHub Pages: { labels: { '*WH': { pin: [روابط], hide: [روابط] } } }
    // 📌 pin = أول القصة بالترتيب، 🚫 hide = خارج القصة. قاعدة الـ 24 ساعة تبقى كما هي.
    // الملف غير موجود أو تعذّر جلبه خلال 3 ثوانٍ ← القصص آلية بالكامل كما كانت.
    // ============================================================
    var STORY_PINS_URL = 'https://syria24news.github.io/s24news-assets/stories-pins.json';
    var storyPins = {};
    var storyPinsReady = Promise.race([
        fetch(STORY_PINS_URL + '?t=' + Math.floor(Date.now() / 60000))   // يتجدد كل دقيقة
            .then(function (r) { return r.ok ? r.json() : {}; })
            .then(function (d) { storyPins = (d && d.labels) || {}; })
            .catch(function () {}),
        new Promise(function (res) { setTimeout(res, 3000); })
    ]);

    // مقارنة الروابط بالمسار وحده (http/https و?m=1 لا تهم)
    function storyPathOf(u) {
        try { return new URL(u, location.origin).pathname; } catch (e) { return String(u || ''); }
    }

    // يطبّق التثبيت والإخفاء على قائمة؛ urlOf تعيد رابط العنصر
    function applyStoryPins(label, list, urlOf) {
        var cfg = storyPins[label];
        if (!cfg) return list;
        var pin = (cfg.pin || []).map(storyPathOf), hide = (cfg.hide || []).map(storyPathOf);
        var visible = list.filter(function (x) { return hide.indexOf(storyPathOf(urlOf(x))) === -1; });
        var pinned = [], rest = [];
        visible.forEach(function (x) { (pin.indexOf(storyPathOf(urlOf(x))) > -1 ? pinned : rest).push(x); });
        pinned.sort(function (a, b) { return pin.indexOf(storyPathOf(urlOf(a))) - pin.indexOf(storyPathOf(urlOf(b))); });
        return pinned.concat(rest);
    }
    function storyEntryUrl(entry) {
        var l = (entry.link || []).find(function (x) { return x.rel === 'alternate'; });
        return l ? l.href : '';
    }

    function isWithin24h(dateStr) {
        if (!dateStr) return false;
        var postTime = new Date(dateStr).getTime();
        if (isNaN(postTime)) return false;
        return (Date.now() - postTime) <= STORY_MAX_AGE_MS;
    }

    // ============================================================
    // ✅ دالة attachStoryClickHandlers - معرّفة هنا
    // ============================================================
    function attachStoryClickHandlers() {
        storyItemsArray = Array.from(document.querySelectorAll('#main-stories-grid .story-item'));
        
        document.removeEventListener('click', storyClickHandler);
        document.addEventListener('click', storyClickHandler);
    }

    function storyClickHandler(e) {
        var targetLink = e.target.closest('#main-stories-grid a');
        if (!targetLink || targetLink.classList.contains('story-empty-btn')) return; // زر الاستطلاع رابط عادي
        
        e.preventDefault();
        e.stopPropagation();
        
        var idx = storyItemsArray.indexOf(targetLink);
        if (idx === -1) return;
        
        openOverlay();
        loadStoryGroup(idx);
    }

    // ============================================================
    // 0. بناء دوائر الستوريز ديناميكيًا من ودجت الإعدادات
    // ============================================================
    (function buildAndSortStoryItemsFromConfig_Option1() {
        var grid = document.getElementById('main-stories-grid');
        var configItems = document.querySelectorAll('#s24-story-labels-config li a');
        
        // الـ CSS يحجز ارتفاع الشريط قبل الرسم (منع إزاحة التخطيط)؛ إن لم تُرسم أي دائرة يُخفى الشريط فلا يبقى فراغ
        function hideEmptyStrip() { if (grid && !grid.children.length && grid.parentElement) grid.parentElement.style.display = 'none'; }
        if (!grid || !configItems.length) { hideEmptyStrip(); return; }
        // بعد اكتمال الجلب: لا دوائر ← صندوق الهوية أو الإخفاء، حسب STORIES_EMPTY_MODE
        function showEmptyOrHide() {
            if (STORIES_EMPTY_MODE !== 'placeholder' || grid.children.length) { hideEmptyStrip(); return; }
            // صندوق الهوية: الاسم والشعار يميناً، وزر استطلاع اليوم يساراً (بلا أي طلب إضافي)
            var ph = document.createElement('div');
            ph.className = 'story-empty';
            var brand = document.createElement('div');
            brand.className = 'story-empty-brand';
            var name = document.createElement('span');
            name.className = 'story-empty-name';
            name.dir = 'ltr';
            name.textContent = 'Syria24.News';
            var motto = document.createElement('span');
            motto.className = 'story-empty-motto';
            motto.textContent = 'حرية ومسؤولية';
            brand.appendChild(name);
            brand.appendChild(motto);
            var btn = document.createElement('a');
            btn.className = 'story-empty-btn';
            btn.href = '/p/polls.html';
            // «شارك في» تختفي حين يضيق الصندوق فيبقى «استطلاع اليوم» (CSS: container query)
            var pre = document.createElement('span');
            pre.className = 'story-empty-btn-pre';
            pre.textContent = 'شارك في ';
            btn.appendChild(pre);
            btn.appendChild(document.createTextNode('استطلاع اليوم'));
            var inner = document.createElement('div'); // الحاوية الداخلية: الصندوق نفسه حاوية قياس (container query)
            inner.className = 'story-empty-in';
            inner.appendChild(brand);
            inner.appendChild(btn);
            ph.appendChild(inner);
            grid.appendChild(ph);
        }

        var storiesMetadata = [];
        
        configItems.forEach(function (cfg, index) {
            var caption = cfg.textContent.trim();
            var label = cfg.getAttribute('href');
            
            if (!label || !caption) return;
            
            storiesMetadata.push({
                caption: caption,
                label: label,
                configIndex: index,
                lastPostDate: null,
                postCount: 0,
                domElement: null
            });
        });

        var fetchedCount = 0;
        // الخلاصة تُرجع مقالات آخر 24 ساعة فقط (نصف الحجم تقريباً بدل 40 مقالة كاملة)؛ فحص isWithin24h يبقى احتياطاً
        var sinceIso = new Date(Date.now() - STORY_MAX_AGE_MS).toISOString();
        var totalToFetch = storiesMetadata.length;
        if (!totalToFetch) hideEmptyStrip();
        
        storiesMetadata.forEach(function (item) {
            // طلب واحد لكل دائرة: يعطينا عدد مقالات آخر 24 ساعة، وأحدثها (للصورة والرابط)
            fetch('/feeds/posts/summary/-/' + encodeURIComponent(item.label) + '?alt=json&max-results=40&published-min=' + encodeURIComponent(sinceIso))
                .then(res => res.json())
                .then(data => {
                    if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
                        var validPosts = data.feed.entry.filter(entry => 
                            isWithin24h(entry.published && entry.published.$t)
                        );
                        
                        item.validPosts = validPosts; // تُفرز بعد وصول ملف الاختيار اليدوي
                    }
                    
                    fetchedCount++;
                    if (fetchedCount === totalToFetch) {
                        storyPinsReady.then(function () { sortAndRenderStories_Option1(storiesMetadata); });
                    }
                })
                .catch(() => {
                    item.fetchFailed = true; // تعذّر الجلب: تبقى الدائرة كما كانت سابقاً
                    fetchedCount++;
                    if (fetchedCount === totalToFetch) {
                        storyPinsReady.then(function () { sortAndRenderStories_Option1(storiesMetadata); });
                    }
                });
        });
        
        function sortAndRenderStories_Option1(items) {
            // بعد الإخفاء والتثبيت: الأحدث الظاهر يحدد ترتيب الدائرة، والأول (المثبّت إن وُجد) يعطيها صورتها
            items.forEach(function (item) {
                var shown = applyStoryPins(item.label, item.validPosts || [], storyEntryUrl);
                if (!shown.length) return;
                var newest = shown.slice().sort(function (a, b) { return new Date(b.published.$t) - new Date(a.published.$t); })[0];
                item.lastPostDate = new Date(newest.published.$t).getTime();
                item.postCount = shown.length;
                item.latestEntry = shown[0];
                item.newestUrl = storyEntryUrl(newest);
            });

            items.sort((a, b) => {
                if (a.lastPostDate !== b.lastPostDate) {
                    return (b.lastPostDate || 0) - (a.lastPostDate || 0);
                }
                
                if (a.postCount !== b.postCount) {
                    return b.postCount - a.postCount;
                }
                
                return a.caption.localeCompare(b.caption, 'ar');
            });
            
            grid.innerHTML = '';
            
            items.forEach(function (metadata) {
                // دائرة بلا مقالات خلال 24 ساعة لا تُرسم أصلاً (كانت تُرسم ثم تُخفى بطلب ثانٍ)
                if (!metadata.latestEntry && !metadata.fetchFailed) return;
                var a = document.createElement('a');
                a.setAttribute('href', '/search/label/' + encodeURIComponent(metadata.label)); // رابط كامل: كان نسبياً فيفتح صفحة غير موجودة في تبويب جديد
                a.setAttribute('data-label', metadata.label); // اسم القسم لجلب القصص (الرابط صار كاملاً)
                a.className = 'story-item';
                
                var img = document.createElement('img');
                img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23e0e0e0"/%3E%3C/svg%3E';
                img.alt = metadata.caption;
                
                var span = document.createElement('span');
                span.className = 'story-caption';
                span.textContent = metadata.caption;
                
                a.appendChild(img);
                a.appendChild(span);
                
                metadata.domElement = a;
                if (metadata.latestEntry) applyLatestEntry(a, img, metadata.label, metadata.latestEntry, metadata.newestUrl);
                grid.appendChild(a);
            });
            
            reinitializeStoryItemsArray();
            showEmptyOrHide();
            buildStoriesPreview(items);
        }

        // المعاينة المجمّعة (نهج RT في صفحات المقالات على الموبايل):
        // سطر واحد فيه عدد الأخبار و3 دوائر متراكبة؛ لمسة واحدة تفتح الشريط كاملاً.
        // الـ CSS يُظهرها تحت 1024px فقط، فالكمبيوتر يرى الشريط كاملاً دائماً.
        function buildStoriesPreview(items) {
            var box = grid.parentElement;
            var bc = document.body.classList;
            // المقالات فقط (الصفحات الثابتة كـ«من نحن» تبقى بالشريط الكامل)
            if (!box || !bc.contains('item-page') || bc.contains('static-page-view')) return;
            var drawn = items.filter(function (m) { return m.domElement; });
            if (!drawn.length) return;

            var total = drawn.reduce(function (n, m) { return n + (m.postCount || 0); }, 0);
            var old = box.querySelector('.stories-preview');
            if (old) old.remove();

            var pv = document.createElement('div');
            pv.className = 'stories-preview';
            var info = document.createElement('span');
            info.className = 'stories-preview-info';
            info.textContent = storiesCountText(total || drawn.length);
            var thumbs = document.createElement('div');
            thumbs.className = 'stories-preview-thumbs';
            drawn.slice(0, 3).forEach(function (m) {
                var src = m.domElement.querySelector('img');
                var t = document.createElement('img');
                t.src = src ? src.src : '';
                t.alt = '';
                thumbs.appendChild(t);
            });
            pv.appendChild(info);
            pv.appendChild(thumbs);
            box.insertBefore(pv, grid);
            box.classList.add('stories-collapsed');

            box.addEventListener('click', function openStrip(e) {
                if (!box.classList.contains('stories-collapsed')) return;
                if (window.matchMedia('(min-width: 1024px)').matches) return;
                e.preventDefault(); e.stopPropagation();
                box.classList.remove('stories-collapsed');
                box.classList.add('stories-opening');
                setTimeout(function () { box.classList.remove('stories-opening'); }, 400);
                box.removeEventListener('click', openStrip, true);
            }, true);
        }

        // العدد بصيغته العربية الصحيحة
        function storiesCountText(n) {
            if (n === 1) return 'خبر واحد';
            if (n === 2) return 'خبران';
            if (n >= 3 && n <= 10) return n + ' أخبار';
            return n + ' خبراً';
        }
    })();

    // ============================================================
    // 1. تحديث دوائر الدخول
    // ============================================================
    // صورة الدائرة ورابط أحدث مقالة وحالة «شوهدت» — من بيانات الطلب الأول نفسه
    function applyLatestEntry(item, imgElement, label, entry, newestUrl) {
        var imgUrl = '';
        if (entry.media$thumbnail) {
            var u = entry.media$thumbnail.url;
            // صيغتا روابط بلوجر: ‎/s72-c/‎ القديمة و‎=s72-c‎ الحديثة
            imgUrl = /=s\d+(-c)?$/.test(u) ? u.replace(/=s\d+(-c)?$/, '=s150-c') : u.replace(/\/s[0-9]+.*?\//, '/s150-c/');
        } else {
            var html = (entry.content && entry.content.$t) || (entry.summary && entry.summary.$t) || '';
            var m = html.match(/<img.+?src="([^"]+)"/);
            if (m) imgUrl = m[1];
        }
        if (imgUrl) { imgElement.src = imgUrl; imgElement.style.animation = 'fadeIn 0.5s ease-in'; }

        // «شوهدت» تتبع أحدث مقالة فعلاً، لا المثبّتة: مقالة جديدة تعيد الدائرة ملوّنة
        var latest = newestUrl || storyEntryUrl(entry);
        if (!latest) return;
        item.setAttribute('data-latest-post', latest);
        if (seenStories[label] === latest) item.classList.add('story-seen');
        else item.classList.remove('story-seen');
    }

    function reinitializeStoryItemsArray() {
        storyItemsArray = Array.from(document.querySelectorAll('#main-stories-grid .story-item'));
        
        // ✅ تحديث الـ listeners
        setTimeout(function() {
            attachStoryClickHandlers();
        }, 100);
    }

    // ============================================================
    // 2. كشف الفيديو داخل محتوى المقال
    // ============================================================
    function extractVideoInfo(entry) {
        var contentHtml = (entry.content && entry.content.$t) || (entry.summary && entry.summary.$t) || '';
        var ytMatch = contentHtml.match(/(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
        if (ytMatch) return { type: 'youtube', id: ytMatch[1] };
        var directMatch = contentHtml.match(/<video[^>]*src=["']([^"']+)["']/i) || contentHtml.match(/<source[^>]*src=["']([^"']+\.mp4[^"']*)["']/i);
        if (directMatch) return { type: 'direct', url: directMatch[1] };
        return null;
    }

    // ============================================================
    // 3. جلب بيانات مجموعة كاملة
    // ============================================================
    function getGroupData(groupIndex, callback) {
        if (groupIndex < 0 || groupIndex >= storyItemsArray.length) { callback(null); return; }
        if (groupDataCache[groupIndex] && (Date.now() - groupDataCache[groupIndex].fetchedAt) < GROUP_CACHE_TTL_MS) { callback(groupDataCache[groupIndex]); return; }

        var targetLink = storyItemsArray[groupIndex];
        var label = targetLink.getAttribute('data-label');
        var sectionName = targetLink.querySelector('.story-caption').innerText;
        var sectionIcon = targetLink.querySelector('img').src;

        fetch('/feeds/posts/default/-/' + encodeURIComponent(label) + '?alt=json&max-results=' + STORY_GROUP_MAX_RESULTS)
            .then(res => res.json()).then(data => {
                var groupPosts = [];
                if (data.feed && data.feed.entry) {
                    data.feed.entry.forEach(entry => {
                        if (!isWithin24h(entry.published && entry.published.$t)) return;
                        var img = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23e0e0e0'/%3E%3C/svg%3E";
                        if (entry.media$thumbnail) img = entry.media$thumbnail.url.replace(/\/s[0-9]+.*?\//, '/s1600/');
                        var link = entry.link.find(l => l.rel === 'alternate').href;
                        var cleanTitle = entry.title.$t.replace(/^[^:]*:\s*/, '');
                        var videoInfo = extractVideoInfo(entry);
                        groupPosts.push({ title: cleanTitle, img: img, link: link, views: null, video: videoInfo, published: entry.published && entry.published.$t });
                    });
                }
                groupPosts = applyStoryPins(label, groupPosts, function (p) { return p.link; });
                var groupData = { label: label, sectionName: sectionName, sectionIcon: sectionIcon, posts: groupPosts, targetLink: targetLink, fetchedAt: Date.now() };
                groupDataCache[groupIndex] = groupData;
                callback(groupData);
            }).catch(() => callback(null));
    }

    // ============================================================
    // 4. تحميل مجموعة كاملة
    // ============================================================
    // startAtEnd: عند الرجوع من مجموعة لاحقة تبدأ المجموعة السابقة من آخر قصة فيها
    function loadStoryGroup(groupIndex, direction, startAtEnd) {
        direction = (direction === undefined) ? 1 : direction;
        if (groupIndex < 0 || groupIndex >= storyItemsArray.length) {
            closeOverlay();
            return;
        }
        loader.style.display = 'block';
        segmentsContainer.innerHTML = '';
        currentGroupIndex = groupIndex;

        getGroupData(groupIndex, function(groupData) {
            if (!groupData || groupData.posts.length === 0) {
                loadStoryGroup(groupIndex + direction, direction, startAtEnd);
                return;
            }

            groupData.targetLink.classList.add('story-seen');
            var latestPostUrl = groupData.targetLink.getAttribute('data-latest-post');
            if (latestPostUrl) {
                seenStories[groupData.label] = latestPostUrl;
                sessionStorage.setItem('s24_seen_stories', JSON.stringify(seenStories));
            }

            posts = groupData.posts;
            catEl.innerText = groupData.sectionName;
            iconEl.src = groupData.sectionIcon;
            createSegments(posts.length);
            currentIndex = startAtEnd ? posts.length - 1 : 0;
            showSlide();

            prefetchAdjacentGroups(groupIndex);
        });
    }

    function createSegments(count) {
        let html = '';
        for (let i = 0; i < count; i++) html += `<div class="story-segment" id="segwrap-${i}"><div class="story-segment-fill" id="seg-${i}"></div></div>`;
        segmentsContainer.innerHTML = html;
    }

    // ============================================================
    // 5. بطاقات المعاينة
    // ============================================================
    function prefetchAdjacentGroups(groupIndex) {
        getGroupData(groupIndex - 1, function(data) {
            renderPeekCard(peekPrev, peekPrevIcon, peekPrevCat, peekPrevImage, peekPrevTitle, peekPrevViews, data);
        });
        getGroupData(groupIndex + 1, function(data) {
            renderPeekCard(peekNext, peekNextIcon, peekNextCat, peekNextImage, peekNextTitle, peekNextViews, data);
        });
        getGroupData(groupIndex - 2, function(data) {
            renderPeekCard(peekPrev2, peekPrev2Icon, peekPrev2Cat, peekPrev2Image, peekPrev2Title, peekPrev2Views, data);
        });
        getGroupData(groupIndex + 2, function(data) {
            renderPeekCard(peekNext2, peekNext2Icon, peekNext2Cat, peekNext2Image, peekNext2Title, peekNext2Views, data);
        });
    }

    // وقت نسبي قصير: «الآن» أو «قبل 12 د» أو «قبل 3 س» (القصص كلها خلال 24 ساعة)
    function storyTimeAgo(dateStr) {
        var t = new Date(dateStr).getTime();
        if (!dateStr || isNaN(t)) return '';
        var min = Math.floor((Date.now() - t) / 60000);
        if (min < 1) return 'الآن';
        if (min < 60) return 'قبل ' + min + ' د';
        return 'قبل ' + Math.floor(min / 60) + ' س';
    }
    // يُنشأ عنصر الوقت بجانب اسم القسم مرة واحدة (لا يحتاج تعديلاً في القالب). يظهر على الكمبيوتر فقط (CSS)
    function ensureTimeEl(afterEl, cls) {
        var el = afterEl.nextElementSibling;
        if (el && el.classList.contains(cls)) return el;
        el = document.createElement('span');
        el.className = cls;
        afterEl.insertAdjacentElement('afterend', el);
        return el;
    }
    var storyTimeEl = ensureTimeEl(catEl, 'story-time');

    function renderPeekCard(card, iconEl2, catEl2, imageEl, titleEl2, viewsEl, groupData) {
        if (groupData && groupData.posts.length > 0) {
            card.style.opacity = '1';
            card.style.pointerEvents = 'auto';
            iconEl2.src = groupData.sectionIcon;
            catEl2.innerText = groupData.sectionName;
            var newest = groupData.posts.reduce(function (a, b) { return new Date(b.published) > new Date(a.published) ? b : a; });
            ensureTimeEl(catEl2, 'rt-peek-time').textContent = storyTimeAgo(newest.published);
            imageEl.style.backgroundImage = `url(${groupData.posts[0].img})`;
            titleEl2.innerText = groupData.posts[0].title;
            if (viewsEl) fetchPeekViewsCount(groupData.posts[0].link, viewsEl);
        } else {
            card.style.opacity = '0';
            card.style.pointerEvents = 'none';
        }
    }

    function fetchPeekViewsCount(postUrl, viewsEl) {
        try {
            if (typeof firebase === 'undefined') { viewsEl.innerText = '0'; return; }
            if (!firebase.apps.length) {
                firebase.initializeApp(window.S24_FIREBASE_CONFIG);
            }
            var urlObj = new URL(postUrl);
            var cleanPath = window.S24Util.viewsKey(urlObj.pathname);
            firebase.database().ref('views/' + cleanPath).once('value').then(function(snapshot) {
                viewsEl.innerText = snapshot.val() || 0;
            }).catch(function() { viewsEl.innerText = '0'; });
        } catch(e) { viewsEl.innerText = '0'; }
    }

    function updateFooterBar() {
        var p = posts[currentIndex];
        if (!p) return;
        footerBar.style.display = 'flex';
        viewsCountEl.innerText = '...';
        if (typeof isPostSaved === 'function' && isPostSaved(p.link)) saveBtn.classList.add('saved');
        else saveBtn.classList.remove('saved');
        fetchRealViewsCount(p.link, currentIndex, currentGroupIndex);
    }

    function fetchRealViewsCount(postUrl, requestedIndex, requestedGroup) {
        try {
            if (typeof firebase === 'undefined') { viewsCountEl.innerText = '0'; return; }
            if (!firebase.apps.length) {
                firebase.initializeApp(window.S24_FIREBASE_CONFIG);
            }
            var urlObj = new URL(postUrl);
            var cleanPath = window.S24Util.viewsKey(urlObj.pathname);
            var dbRef = firebase.database().ref('views/' + cleanPath);
            dbRef.once('value').then(function(snapshot) {
                if (currentIndex !== requestedIndex || currentGroupIndex !== requestedGroup) return;
                viewsCountEl.innerText = snapshot.val() || 0;
            }).catch(function() {
                if (currentIndex === requestedIndex && currentGroupIndex === requestedGroup) viewsCountEl.innerText = '0';
            });
        } catch (err) { viewsCountEl.innerText = '0'; }
    }

    // ============================================================
    // 6. عرض القصة
    // ============================================================
    function stopCurrentMedia() {
        try { fullVideo.pause(); fullVideo.removeAttribute('src'); fullVideo.load(); } catch (e) {}
        fullIframe.src = 'about:blank';
    }

    function updateMuteIcon() {
        document.getElementById('muteIconOn').style.display = isVideoMuted ? 'block' : 'none';
        document.getElementById('muteIconOff').style.display = isVideoMuted ? 'none' : 'block';
    }

    function finalizeSlideUI(p) {
        titleEl.innerText = p.title;
        storyTimeEl.textContent = storyTimeAgo(p.published);
        btnEl.href = p.link;
        updateFooterBar();
        updateNavArrows();
        isPaused = isHoveringCard;
    }

    function updateNavArrows() {
        var atStart = currentGroupIndex === 0 && currentIndex === 0;
        var atEnd = currentGroupIndex === storyItemsArray.length - 1 && currentIndex === posts.length - 1;
        document.getElementById('prevStoryBtn').classList.toggle('is-disabled', atStart);
        document.getElementById('nextStoryBtn').classList.toggle('is-disabled', atEnd);
    }

    function showSlide() {
        if (posts.length === 0) return;
        clearInterval(progressInterval);
        loader.style.display = 'block';
        stopCurrentMedia();
        fullImg.style.display = 'none';
        fullVideo.style.display = 'none';
        fullIframe.style.display = 'none';
        muteBtn.classList.remove('show');
        watermarkEl.classList.remove('show');

        for (let i = 0; i < posts.length; i++) {
            let seg = document.getElementById(`seg-${i}`);
            if (seg) seg.style.width = (i < currentIndex) ? '100%' : '0%';
        }
        segmentsContainer.querySelectorAll('.story-segment').forEach((el, i) => el.classList.toggle('is-current', i === currentIndex));

        var p = posts[currentIndex];
        var myTicket = ++currentLoadTicket;
        isVideoMuted = true;
        updateMuteIcon();

        if (p.video && p.video.type === 'youtube') {
            loader.style.display = 'none';
            fullIframe.src = 'https://www.youtube.com/embed/' + p.video.id + '?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&playsinline=1&loop=1&playlist=' + p.video.id + '&enablejsapi=1&origin=' + encodeURIComponent(location.origin);
            fullIframe.style.display = 'block';
            muteBtn.classList.add('show');
            watermarkEl.classList.add('show');
            storyYtPlayer = null;
            whenStoryYtApiReady(function () {
                if (myTicket !== currentLoadTicket) return;
                storyYtPlayer = new YT.Player(fullIframe, {
                    events: { 'onReady': function (e) { e.target.mute(); e.target.playVideo(); } }
                });
            });
            finalizeSlideUI(p);
            startProgress();
        } else if (p.video && p.video.type === 'direct') {
            loader.style.display = 'none';
            fullVideo.src = p.video.url;
            fullVideo.muted = true;
            fullVideo.style.display = 'block';
            fullVideo.play().catch(() => {});
            muteBtn.classList.add('show');
            watermarkEl.classList.add('show');
            finalizeSlideUI(p);
            startProgress();
        } else {
            fullImg.style.opacity = '0';
            var imgLoader = new Image();
            imgLoader.onload = function() {
                if (myTicket !== currentLoadTicket) return;
                fullImg.src = p.img;
                fullImg.style.display = 'block';
                fullImg.style.opacity = '1';
                loader.style.display = 'none';
                finalizeSlideUI(p);
                startProgress();
            };
            imgLoader.onerror = function() { if (myTicket === currentLoadTicket) nextSlide(); };
            imgLoader.src = p.img;
        }
    }

    function startProgress() {
        clearInterval(progressInterval);
        var width = 0, step = 50, widthStep = 100 / (STORY_DURATION / step);
        var currentSeg = document.getElementById(`seg-${currentIndex}`);
        progressInterval = setInterval(function() {
            if (!isPaused) {
                width += widthStep;
                if (currentSeg) currentSeg.style.width = width + '%';
                if (width >= 100) { clearInterval(progressInterval); nextSlide(); }
            }
        }, step);
    }

    // ============================================================
    // 7. الانتقال بين المواضيع
    // ============================================================
    function nextSlide() {
        if (currentIndex < posts.length - 1) {
            currentIndex++;
            showSlide();
        } else {
            loadStoryGroup(currentGroupIndex + 1, 1);
        }
    }
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            showSlide();
        } else if (currentGroupIndex > 0) {
            loadStoryGroup(currentGroupIndex - 1, -1, true);
        } else {
            showSlide();
        }
    }
    window.nextSlide = nextSlide; window.prevSlide = prevSlide;

    function openOverlay() { overlay.style.display = 'flex'; setTimeout(() => overlay.classList.add('active'), 10); document.documentElement.style.overflow = 'hidden'; /* القفل على html لا body: قفل body يكسر التصاق شريط العاجل */ }
    function closeOverlay() {
        currentLoadTicket++;
        overlay.classList.remove('active');
        setTimeout(() => { overlay.style.display = 'none'; footerBar.style.display = 'none'; }, 300);
        clearInterval(progressInterval);
        stopCurrentMedia();
        fullImg.src = '';
        document.documentElement.style.overflow = ''; /* يعود html إلى قاعدته في CSS (overflow-x: hidden) */
        isHoveringCard = false;
    }

    // ============================================================
    // 8. زر كتم/تشغيل الصوت
    // ============================================================
    if (muteBtn) muteBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        isVideoMuted = !isVideoMuted;
        updateMuteIcon();
        var p = posts[currentIndex];
        if (!p || !p.video) return;
        if (p.video.type === 'direct') {
            fullVideo.muted = isVideoMuted;
        } else if (p.video.type === 'youtube' && storyYtPlayer && typeof storyYtPlayer.mute === 'function') {
            if (isVideoMuted) storyYtPlayer.mute(); else storyYtPlayer.unMute();
        }
    });

    // ============================================================
    // 9. أزرار المشاركة والحفظ
    // ============================================================
    if (shareBtn) shareBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        var p = posts[currentIndex]; if (!p) return;
        if (navigator.share) navigator.share({ title: p.title, url: p.link }).catch(() => {});
        else if (typeof performCopy === 'function') performCopy(p.link);
    });
    if (saveBtn) saveBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        var p = posts[currentIndex]; if (!p || typeof isPostSaved !== 'function') return;
        if (isPostSaved(p.link)) { removePost(p.link); saveBtn.classList.remove('saved'); if (typeof showToast === 'function') showToast('تمت الإزالة'); }
        else { savePost(p.link); saveBtn.classList.add('saved'); if (typeof showToast === 'function') showToast('تم الحفظ'); }
    });

    peekPrev.addEventListener('click', () => loadStoryGroup(currentGroupIndex - 1, -1));
    peekNext.addEventListener('click', () => loadStoryGroup(currentGroupIndex + 1, 1));
    peekPrev2.addEventListener('click', () => loadStoryGroup(currentGroupIndex - 2, -1));
    peekNext2.addEventListener('click', () => loadStoryGroup(currentGroupIndex + 2, 1));

    // ============================================================
    // 10. التحكم بالسحب واللمس والنقر
    // ============================================================
    let touchStartX = 0, holdTimer, isDragging = false, isTouchDevice = false;
    if (cardWrapper) {
        cardWrapper.addEventListener('mouseenter', function() { if (isTouchDevice) return; isHoveringCard = true; isPaused = true; });
        cardWrapper.addEventListener('mouseleave', function() { if (isTouchDevice) return; isHoveringCard = false; isPaused = false; });
        cardWrapper.addEventListener('click', function(e) {
            if (e.target.closest('.stories-card__main-button') || e.target.closest('.close-story-btn') || e.target.closest('.story-mute-btn') || e.target.closest('.nav-story-btn')) return;
            if (isDragging) return;
            var rect = cardWrapper.getBoundingClientRect();
            var x = e.clientX - rect.left;
            if (x > rect.width / 2) prevSlide(); else nextSlide();
        });
        cardWrapper.addEventListener('touchstart', function(e) {
            isTouchDevice = true;
            if (e.target.closest('.stories-card__main-button') || e.target.closest('.close-story-btn') || e.target.closest('.story-mute-btn') || e.target.closest('.nav-story-btn')) return;
            touchStartX = e.changedTouches[0].screenX; isDragging = false;
            holdTimer = setTimeout(function() { isPaused = true; }, 150);
        }, { passive: true });
        cardWrapper.addEventListener('touchmove', function(e) {
            let currentX = e.changedTouches[0].screenX;
            if (Math.abs(currentX - touchStartX) > 10) { isDragging = true; clearTimeout(holdTimer); }
        }, { passive: true });
        cardWrapper.addEventListener('touchend', function(e) {
            if (e.target.closest('.stories-card__main-button') || e.target.closest('.close-story-btn') || e.target.closest('.story-mute-btn') || e.target.closest('.nav-story-btn')) return;
            clearTimeout(holdTimer); isPaused = false;
            let touchEndX = e.changedTouches[0].screenX;
            let swipeDistance = touchEndX - touchStartX;
            if (isDragging && Math.abs(swipeDistance) > 40) { if (swipeDistance < -40) nextSlide(); else if (swipeDistance > 40) prevSlide(); }
            setTimeout(() => { isDragging = false; }, 50);
        });
    }

    document.getElementById('closeStoryBtn').onclick = closeOverlay;
    document.getElementById('nextStoryBtn').onclick = (e) => { e.stopPropagation(); nextSlide(); };
    document.getElementById('prevStoryBtn').onclick = (e) => { e.stopPropagation(); prevSlide(); };
    overlay.onclick = (e) => { if (e.target === overlay) closeOverlay(); };

    // ============================================================
    // 11. سحب شريط الدوائر بالماوس
    // ============================================================
    // اللمس يبقى على التمرير الأصلي للمتصفح؛ هذا القسم للماوس فقط:
    //  • السحب يتبع اليد 1:1 ويبدأ بعد 6px (النقرة العادية تبقى نقرة)
    //  • يستمر السحب لو خرج المؤشر من الشريط (المتابعة على window)
    //  • بعد السحب تُلغى النقرة التالية فلا تُفتح قصة بالخطأ
    //  • يُمنع سحب الصورة/الرابط الأصلي للمتصفح (الصورة الشبحية التي توقف الحركة)
    //  (على نهج روسيا اليوم: سحب فقط بلا أسهم ولا تمرير بالعجلة)
    const slider = document.getElementById('main-stories-grid') || document.querySelector('.stories-grid');
    if (slider) {
        let isDown = false, moved = false, startX = 0, startScroll = 0;
        const DRAG_THRESHOLD = 6;

        slider.addEventListener('dragstart', (e) => e.preventDefault());

        slider.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            isDown = true; moved = false;
            startX = e.clientX; startScroll = slider.scrollLeft;
        });
        window.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            const dx = e.clientX - startX;
            if (!moved && Math.abs(dx) < DRAG_THRESHOLD) return;
            if (!moved) { moved = true; slider.classList.add('is-dragging'); }
            e.preventDefault();
            slider.scrollLeft = startScroll - dx;
        });
        window.addEventListener('mouseup', () => {
            if (!isDown) return;
            isDown = false;
            slider.classList.remove('is-dragging');
        });
        // مرحلة الالتقاط: تسبق مستمع فتح القصة على document
        slider.addEventListener('click', (e) => {
            if (!moved) return;
            moved = false;
            e.preventDefault(); e.stopPropagation();
        }, true);
    }

    // ✅ تهيئة الـ listeners عند البدء
    attachStoryClickHandlers();
});
