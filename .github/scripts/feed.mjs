import{readFile as w,writeFile as $}from"node:fs/promises";import{updateGalleries as C}from"./galleries.mjs";const g="https://www.syria24.news",T=`${g}/feeds/posts/default?alt=json&max-results=25`,m="feed.xml",h="feed-cache.json",A="https://syria24news.github.io/s24news-assets/feed.xml",E="Syria24News-Feed/1.0 (+https://www.syria24.news/p/contact.html)",f="سوريا 24 — أخبار سوريا والعالم",L="منصة سوريا 24 الإخبارية — وحدة الحقيقة",O="https://syria24news.github.io/s24news-assets/favicon/logo-square-144.png",y=e=>new Promise(t=>setTimeout(t,e)),n=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),b=e=>String(e??"").replace(/&quot;/g,'"').replace(/&#39;|&#039;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&nbsp;/g," ").replace(/&#(\d+);/g,(t,a)=>String.fromCodePoint(+a)).replace(/&amp;/g,"&"),q=e=>b(String(e??"").replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi," ").replace(/<[^>]+>/g," ")).replace(/\s+/g," ").trim(),D=(e,t)=>e.length>t?e.slice(0,t).replace(/\s+\S*$/,"")+"…":e;function F(e){return e?/img\.youtube\.com|i\.ytimg\.com/.test(e)?e.replace(/\/(default|mqdefault)\.jpg$/,"/hqdefault.jpg"):e.replace(/\/s\d+(-[a-z0-9-]+)?\/([^/]+)$/i,"/w1200/$2").replace(/=s\d+(-[a-z0-9-]+)?$/i,"=w1200"):""}const S=e=>/\.webp(\?|$)/i.test(e)?"image/webp":/\.png(\?|$)/i.test(e)?"image/png":/\.gif(\?|$)/i.test(e)?"image/gif":"image/jpeg";async function p(e,t){for(let a=1;a<=3;a++)try{const s=await fetch(e,{headers:{"User-Agent":E},signal:AbortSignal.timeout(2e4)});if(!s.ok)throw new Error(`HTTP ${s.status}`);return t==="json"?await s.json():await s.text()}catch(s){if(a===3)throw s;await y(2e3*a)}}async function U(e){const t=await p(e,"text"),a={};for(const s of t.match(/<meta\b[^>]*>/gi)||[]){const i={};for(const l of s.matchAll(/([\w:-]+)\s*=\s*("([^"]*)"|'([^']*)')/g))i[l[1].toLowerCase()]=l[3]??l[4];const c=(i.name||i.property||"").toLowerCase();c&&i.content!=null&&!(c in a)&&(a[c]=b(i.content).trim())}return{desc:a.description||a["og:description"]||"",image:a["twitter:image"]||a["og:image"]||""}}const P=await p(T,"json"),d=P?.feed?.entry||[];if(!d.length)throw new Error("خلاصة بلوجر فارغة — لم يُكتب شيء");let r={};try{r=JSON.parse(await w(h,"utf8"))}catch{}const k={},u=[];for(const e of d){const t=e.id?.$t||"",a=e.updated?.$t||"",s=(e.link||[]).find(o=>o.rel==="alternate")?.href;if(!s)continue;let i=r[t]&&r[t].updated===a&&(r[t].desc||r[t].image)?r[t]:null;if(!i)try{const o=await U(s);i={updated:a,desc:o.desc,image:o.image},await y(300)}catch(o){console.warn("تعذّر جلب",s,o.message),i={updated:"",desc:"",image:""}}k[t]=i;const c=i.image||F(e.media$thumbnail?.url)||"",l=i.desc||D(q(e.content?.$t||e.summary?.$t),280);u.push({title:e.title?.$t||"",link:s,guid:t,pub:new Date(e.published?.$t||a).toUTCString(),author:e.author?.[0]?.name?.$t||"سوريا 24",cats:(e.category||[]).map(o=>o.term).filter(o=>o&&!/^\*/.test(o)),image:c,desc:l})}const v=u.map(e=>{const t=(e.image?`<p><img src="${n(e.image)}" alt="${n(e.title)}" width="1200" /></p>`:"")+`<p>${n(e.desc)}</p><p><a href="${n(e.link)}">اقرأ المقالة كاملة على سوريا 24</a></p>`;return`  <item>
    <title>${n(e.title)}</title>
    <link>${n(e.link)}</link>
    <guid isPermaLink="false">${n(e.guid)}</guid>
    <pubDate>${e.pub}</pubDate>
    <dc:creator>${n(e.author)}</dc:creator>
${e.cats.map(a=>`    <category>${n(a)}</category>`).join(`
`)}
    <description>${n(e.desc)}</description>
    <content:encoded><![CDATA[${t.replace(/]]>/g,"]]&gt;")}]]></content:encoded>${e.image?`
    <enclosure url="${n(e.image)}" type="${S(e.image)}" length="0" />
    <media:content url="${n(e.image)}" medium="image" type="${S(e.image)}" width="1200" />
    <media:thumbnail url="${n(e.image)}" width="1200" />`:""}
  </item>`}).join(`
`),x=`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
  <title>${n(f)}</title>
  <link>${g}/</link>
  <atom:link href="${A}" rel="self" type="application/rss+xml" />
  <description>${n(L)}</description>
  <language>ar</language>
  <image><url>${O}</url><title>${n(f)}</title><link>${g}/</link></image>
  <ttl>20</ttl>
${v}
</channel>
</rss>
`;let j="";try{j=await w(m,"utf8")}catch{}j===x?console.log("لا تغيير في الخلاصة"):(await $(m,x),console.log(`كُتب ${m}: ${u.length} مقالة`)),await $(h,JSON.stringify(k,null,0)+`
`);try{await C(d,(e,t)=>p(`${g}/feeds/posts/default?alt=json&start-index=${e}&max-results=${t}`,"json"))}catch(e){console.warn("::warning::تعذّر تحديث galleries.json:",e.message)}
