/* ============================================================
   S24News — فهرس مقالات معرض الصور (galleries.json)
   يستدعيه feed.mjs، وتقرؤه شارة المعرض في gallery.js على بطاقات الأخبار.

   المقالة «معرض صور» إذا كان معرضها صورتين فأكثر، وتحقّق أحد شرطين (كالقالب):
     وسم «صور»، أو المعرض قائد المقال (لا كتابة قبله).
   العدد = عدد شرائح المعرض كما يبنيه gallery.js (نفس قواعده: «بلا معرض»، sn/rt-album-source،
   «منطقة الألبوم»، الكشف التلقائي، واستثناء تكرار صورة الغلاف).
   ⚠️ أي تغيير في قواعد الكشف داخل gallery.js يُنقل إلى هنا.

   لا مكتبات خارجية عمداً: المهمة تحمل مفتاح النشر. محلّل HTML صغير يكفي لمتن بلوجر.
   الاستهلاك: لا طلبات إضافية في الدورة العادية. أول تشغيل (أو حذف الملف) يمسح كل المقالات مرة واحدة.
   حدّه: تعديل مقالة أقدم من آخر 25 لا يُلتقط إلا بحذف galleries.json.
   ============================================================ */

import { readFile, writeFile } from 'node:fs/promises';

const OUT = 'galleries.json';
const RULES = 2;   // يُرفع مع أي تغيير في قواعد العدّ، فيُعاد مسح كل المقالات
const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','source','track','wbr','param']);

/* ---------- محلّل HTML ---------- */
export function parseHtml(html) {
  const root = { tag: 'root', attrs: {}, kids: [] };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>|<\/([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+|<)/g;
  let m;
  while ((m = re.exec(html))) {
    const top = stack[stack.length - 1];
    if (m[2]) {
      const name = m[2].toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) if (stack[i].tag === name) { stack.length = i; break; }
    } else if (m[3]) {
      const attrs = {};
      for (const a of m[4].matchAll(/([^\s=\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
        attrs[a[1].toLowerCase()] = a[2] ?? a[3] ?? a[4] ?? '';
      }
      const node = { tag: m[3].toLowerCase(), attrs, kids: [] };
      top.kids.push(node);
      if (!VOID.has(node.tag) && !/\/\s*$/.test(m[4])) stack.push(node);
    } else if (m[5]) {
      top.kids.push({ text: m[5].replace(/&nbsp;|&#160;/g, ' ').replace(/&[a-z]+;|&#\d+;/gi, 'x') });
    }
  }
  return root;
}

const els = (n) => (n.kids || []).filter((k) => k.tag);
const all = (n, out = []) => { for (const k of els(n)) { out.push(k); all(k, out); } return out; };
const classes = (n) => (n.attrs.class || '').split(/\s+/);
const has = (n, c) => classes(n).includes(c);
const isAlbum = (n) => has(n, 'sn-album-source') || has(n, 'rt-album-source');
const imgsOf = (n) => (n.tag === 'img' ? [n] : all(n).filter((e) => e.tag === 'img'));
const textOf = (n) => (n.text !== undefined ? n.text : (n.kids || []).map(textOf).join(''));
// نص حقيقي: بلا تعليقات الصور (tr-caption)
const realText = (n) => (n.tag && has(n, 'tr-caption') ? '' : n.text !== undefined ? n.text : (n.kids || []).map(realText).join(''));
const realLen = (n) => (n.tag === 'img' ? 0 : realText(n).trim().length);
const imgKey = (src = '') => (src.match(/AVvXsE[\w-]+/) || [])[0] || src.split('?')[0].split('/').pop();

/* ---------- تحليل متن مقالة: { count, lead } ---------- */
export function analyse(html) {
  const NONE = { count: 0, lead: false };
  const root = parseHtml(html);
  const every = all(root);

  const noGallery = every.some((e) => has(e, 'no-gallery') ||
    (/^(p|div|span|b|strong|h2|h3|h4)$/.test(e.tag) && els(e).length <= 1 &&
      textOf(e).replace(/[^؀-ۿ\s]/g, '').replace(/\s+/g, ' ').trim() === 'بلا معرض'));
  if (noGallery) return NONE;

  const first = every.find((e) => e.tag === 'img');
  const coverId = first ? imgKey(first.attrs.src) : null; // data:post.firstImageUrl
  const isCover = (img) => !!(coverId && img && imgKey(img.attrs.src) === coverId);
  const firstImg = (n) => imgsOf(n)[0];

  const flat = [];
  const wrapped = new Set();   // عناصر كانت داخل غلاف rtl
  for (const e of els(root)) {
    if (e.tag === 'script' || e.tag === 'style' || has(e, 's24-ad')) continue;
    if (e.tag === 'div' && e.attrs.dir === 'rtl' && !has(e, 'separator') && !isAlbum(e)) {
      for (const k of els(e)) { flat.push(k); wrapped.add(k); }
    } else flat.push(e);
  }
  // المعرض القائد (خارج غلاف rtl) تدخله صورة الغلاف إن لم تكن فيه — s24KeepCoverInLeadGallery
  const coverSlide = (idx, lead, inGallery) =>
    (lead && !wrapped.has(flat[idx]) && coverId && !inGallery.some(isCover) ? 1 : 0);
  // لا كتابة ولا صورة غير الغلاف قبل الموضع = المعرض قائد
  const leadBefore = (idx) => flat.slice(0, idx).every((e) => {
    const img = firstImg(e);
    return img ? isCover(img) : realLen(e) === 0;
  });

  const albums = every.filter(isAlbum);
  if (albums.length) {
    const count = albums.reduce((s, a) => s + imgsOf(a).length, 0);
    const idx = flat.findIndex((e) => e === albums[0] || all(e).includes(albums[0]));
    const lead = idx >= 0 && leadBefore(idx);
    return { count: count + coverSlide(idx, lead, albums.flatMap(imgsOf)), lead };
  }

  const marker = flat.findIndex((e) => { const t = textOf(e).trim(); return t.includes('منطقة الألبوم') && t.length <= 60; });
  let start = -1;
  if (marker !== -1) start = marker + 1;
  else {
    let runStart = -1, run = 0;
    for (let i = 0; i < flat.length; i++) {
      const img = firstImg(flat[i]), len = realLen(flat[i]);
      if (img && !isCover(img) && len === 0) { if (runStart === -1) runStart = i; run++; }
      else if (len > 0) { if (run >= 2) break; runStart = -1; run = 0; }
    }
    if (run < 2) return NONE;
    start = runStart;
  }

  let count = 0;
  for (let j = start; j < flat.length; j++) {
    if (realLen(flat[j]) > 0) break;
    const img = firstImg(flat[j]);
    if (img && isCover(img)) continue;
    count += imgsOf(flat[j]).length;
  }
  const at = marker !== -1 ? marker : start;
  const lead = leadBefore(at);
  return { count: count + coverSlide(at, lead, []), lead };
}

/* ---------- كتابة الفهرس ---------- */
export async function updateGalleries(entries, fetchPage) {
  let posts = null;
  try {
    const saved = JSON.parse(await readFile(OUT, 'utf8'));
    if (saved.rules === RULES) posts = saved.posts;
  } catch { /* أول تشغيل */ }

  let batch = entries;
  if (!posts) {                       // أول مرة أو تغيّرت القواعد: كل مقالات المدونة (150 في الطلب)
    posts = {};
    batch = [];
    for (let start = 1; ; ) {
      const page = (await fetchPage(start, 150))?.feed?.entry || [];
      if (!page.length) break;
      batch.push(...page);
      start += page.length;
    }
  }

  for (const e of batch) {
    const link = (e.link || []).find((l) => l.rel === 'alternate')?.href;
    if (!link) continue;
    const path = new URL(link).pathname;
    const { count, lead } = analyse(e.content?.$t || '');
    const labelled = (e.category || []).some((c) => c.term === 'صور');
    if (count >= 2 && (lead || labelled)) posts[path] = count;
    else delete posts[path];
  }

  const sorted = Object.fromEntries(Object.entries(posts).sort(([a], [b]) => b.localeCompare(a)));
  const json = JSON.stringify({ rules: RULES, posts: sorted }) + '\n';
  let old = '';
  try { old = await readFile(OUT, 'utf8'); } catch { /* أول تشغيل */ }
  if (old !== json) await writeFile(OUT, json);
  console.log(`galleries.json: ${Object.keys(sorted).length} مقالة معرض`);
}
