/* ============================================================
   S24 CSS Audit v1.0 — أداة الجلسة 5 (خطة تقسيم s24-main.css)
   تُلصق في كونسول DevTools على أي صفحة من syria24.news ثم Enter.
   لا تعدّل شيئاً في الموقع: تقرأ فقط، وتنزّل ملف JSON.
   ما تسجّله:
     1) usage: لكل قاعدة في s24-main.css (برقمها): كم عنصراً تطابق، وهل أحدها فوق الطيّة
     2) snap:  لقطة للأنماط المحسوبة لعناصر الصفحة (للمقارنة قبل/بعد التقسيم)
   الاستعمال: S24Audit('اسم-الصفحة')  مثال: S24Audit('home-desktop-light')
   ============================================================ */
(function () {
  var CSS_URL = 'https://syria24news.github.io/s24news-assets/s24-main.css';
  // خصائص التخطيط والمظهر المقارَنة (كافية لكشف أي تغيّر بصري)
  var PROPS = ['display','position','top','right','bottom','left','float','width','height',
    'min-width','max-width','min-height','max-height','margin-top','margin-right','margin-bottom','margin-left',
    'padding-top','padding-right','padding-bottom','padding-left','border-top-width','border-right-width',
    'border-bottom-width','border-left-width','border-top-color','border-top-style','border-radius',
    'color','background-color','background-image','font-family','font-size','font-weight','line-height',
    'text-align','text-decoration-line','letter-spacing','opacity','visibility','overflow-x','overflow-y',
    'z-index','flex-direction','flex-wrap','justify-content','align-items','gap','box-shadow','transform',
    'content','grid-template-columns','white-space','direction'];
  var MAX_EL = 4000;

  // مفتاح ثابت لكل عنصر: مساره من الجذر (وسم + معرّف/أول كلاسين + ترتيبه بين إخوته)
  function pathOf(el) {
    var parts = [];
    while (el && el.nodeType === 1 && el !== document.documentElement) {
      var p = el.parentElement, i = 0, s = el;
      while ((s = s.previousElementSibling)) if (s.tagName === el.tagName) i++;
      var cls = (typeof el.className === 'string' ? el.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
      parts.unshift(el.tagName.toLowerCase() + (el.id ? '#' + el.id : cls ? '.' + cls : '') + '[' + i + ']');
      el = p;
    }
    return parts.join('>');
  }

  // تسطيح قواعد الملف بترتيبها الأصلي (الاستعلامات المتداخلة تدخل بنصّها)
  function flatten(rules, media, out) {
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      if (r.type === 1) out.push({ sel: r.selectorText, media: media });
      else if (r.type === 4 || r.type === 12) flatten(r.cssRules, (media ? media + ' && ' : '') + (r.conditionText || r.media.mediaText), out);
    }
    return out;
  }

  window.S24Audit = async function (name) {
    if (!name) { console.error('اكتب اسم الصفحة: S24Audit("home-desktop-light")'); return; }
    var text = await (await fetch(CSS_URL, { cache: 'no-store' })).text();
    var sheet = new CSSStyleSheet();
    sheet.replaceSync(text);
    var rules = flatten(sheet.cssRules, '', []);
    var vh = window.innerHeight, usage = [], unmatched = 0;

    rules.forEach(function (r, idx) {
      var n = 0, fold = false;
      try {
        var sel = r.sel.replace(/::?(before|after|first-line|first-letter|selection|placeholder|-webkit-[\w-]+|-moz-[\w-]+)/g, '')
                       .replace(/:(hover|focus|active|focus-within|focus-visible|visited|checked|disabled)/g, '');
        if (sel.trim()) {
          var els = document.querySelectorAll(sel);
          n = els.length;
          for (var k = 0; k < els.length && !fold; k++) {
            var b = els[k].getBoundingClientRect();
            if (b.width && b.height && b.top < vh && b.bottom > 0) fold = true;
          }
        }
      } catch (e) { n = -1; }          // محدد لا يفهمه المتصفح
      if (n === 0) unmatched++;
      usage.push([idx, n, fold ? 1 : 0]);
    });

    var snap = {}, all = document.body.querySelectorAll('*'), cnt = 0;
    for (var i = 0; i < all.length && cnt < MAX_EL; i++) {
      var el = all[i];
      if (/^(SCRIPT|STYLE|NOSCRIPT|LINK|META)$/.test(el.tagName)) continue;
      var cs = getComputedStyle(el), o = {};
      PROPS.forEach(function (p) { o[p] = cs.getPropertyValue(p); });
      snap[pathOf(el)] = o; cnt++;
    }

    var out = {
      tool: 'S24Audit 1.0', name: name, url: location.href, time: new Date().toISOString(),
      viewport: [window.innerWidth, window.innerHeight],
      theme: document.documentElement.getAttribute('data-theme') || document.body.getAttribute('data-theme') || 'light',
      cssBytes: text.length, ruleCount: rules.length, unmatched: unmatched,
      selectors: rules.map(function (r) { return r.media ? r.sel + ' @' + r.media : r.sel; }),
      usage: usage, snap: snap
    };
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: 'application/json' }));
    a.download = 's24audit-' + name + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    console.log('✅ ' + name + ' — قواعد: ' + rules.length + ' | غير مستعملة في الصفحة: ' + unmatched + ' | عناصر ملتقطة: ' + cnt);
  };
  console.log('S24Audit جاهزة. اكتب: S24Audit("اسم-الصفحة")');
})();
