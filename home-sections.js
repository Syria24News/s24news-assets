(function(h,p){if(!(/(^|\.)syria24\.news$/.test(h)||/^(www-)?syria24-news\.translate\.goog$/.test(h)||h==="syria24news.github.io"||(/\.blogspot\.com$/.test(h)&&p.indexOf("/b/")===0)||location.href==="about:srcdoc"))throw new Error("S24: this file only runs on syria24.news")})(location.hostname,location.pathname);
document.addEventListener("DOMContentLoaded",function(){const s=[{id:"theme-col-1",label:"*E",displayTitle:"اقتصاد"},{id:"theme-col-2",label:"*M",displayTitle:"منوعات"},{id:"theme-col-3",label:"*H",displayTitle:"صحة وطب"},{id:"theme-col-4",label:"*D",displayTitle:"تعليم"}],c=document.querySelector(".news-themes__wrapper");if(c&&"IntersectionObserver"in window){const e=new IntersectionObserver(function(t){t.forEach(function(i){i.isIntersecting&&(e.disconnect(),s.forEach(m))})},{rootMargin:"300px"});e.observe(c)}else s.forEach(m);function m(e){const t=document.getElementById(e.id);if(!t)return;const i=t.querySelector(".theme-title-text");if(i){const l=document.createElement("a");l.href="/search/label/"+encodeURIComponent(e.label),l.textContent=window.S24TagName&&window.S24TagName(e.label,"home")||e.displayTitle,i.replaceChildren(l)}const o="s24_theme_"+e.id,n=window.S24Cache.get(o,9e5);n?d(t,e,n):b(t,e,o)}function b(e,t,i){const o="/feeds/posts/summary/-/"+encodeURIComponent(t.label)+"?alt=json&max-results=4";fetch(o).then(n=>n.json()).then(n=>{n.feed&&n.feed.entry?(window.S24Cache.set(i,n.feed.entry),d(e,t,n.feed.entry)):u(e,"لا توجد مقالات")}).catch(n=>{console.error(n),u(e,"خطأ في الاتصال")})}function d(e,t,i){i=(i||[]).filter(r=>!(window.S24IsVideoShort&&window.S24IsVideoShort(r)));const o=e.querySelector(".theme-content-area");let n="";const l=i[0],a=l.title.$t,w=h(l.link);let p=g(l,"/w500-h280-c-rw/");if(n+=`
            <a href="${w}" class="theme-main-post" aria-label="${a}">
                <img src="${p}" class="theme-main-img" alt="${a}" loading="lazy" width="500" height="280">
                <h3 class="theme-main-title">${a}</h3>
            </a>
        `,i.length>1){n+='<ul class="theme-sub-list">';for(let r=1;r<i.length;r++){const f=i[r];n+=`
                    <li class="theme-sub-item">
                        <a href="${h(f.link)}" class="theme-sub-link">${f.title.$t}</a>
                    </li>
                `}n+="</ul>"}n+=`
            <div class="theme-section__button-block">
                <a href="/search/label/${encodeURIComponent(t.label)}" class="main-button" style="background-color: #77bd1d !important; color: #fff !important; display:flex !important;">
                    المزيد من الأخبار
                </a>
            </div>
        `,requestAnimationFrame(()=>{o.innerHTML=n})}function h(e){if(!e)return"#";const t=e.find(i=>i.rel==="alternate");return t?t.href:"#"}function g(e,t){return e.media$thumbnail?e.media$thumbnail.url.replace(/\/s[0-9]+.*?\//,t):'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23e0e0e0"/%3E%3C/svg%3E'}function u(e,t){e.querySelector(".theme-content-area").innerHTML=`<div style="padding:20px; text-align:center; color:#777;">${t}</div>`}});
