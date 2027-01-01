(function(h,p){if(!(/(^|\.)syria24\.news$/.test(h)||/^(www-)?syria24-news\.translate\.goog$/.test(h)||h==="syria24news.github.io"||(/\.blogspot\.com$/.test(h)&&p.indexOf("/b/")===0)||location.href==="about:srcdoc"))throw new Error("S24: this file only runs on syria24.news")})(location.hostname,location.pathname);
document.addEventListener("DOMContentLoaded",function(){if(!document.body.classList.contains("item-page"))return;let t="";const a=document.querySelector(".sy-meta-label"),o=a&&a.querySelector(".sy-label-text"),c=a&&/\/search\/label\/([^?#]+)/.exec(a.getAttribute("href")||"");if(c)try{t=decodeURIComponent(c[1]).replace(/\+/g," ")}catch{t=""}if(!t&&o)t=o.innerText.trim();else if(!t){const e=document.querySelector('a[rel="tag"]');e&&(t=e.innerText.trim())}t&&fetch("/feeds/posts/summary/-/"+encodeURIComponent(t)+"?alt=json&max-results=6").then(e=>e.json()).then(e=>{if(e.feed&&e.feed.entry){const y=window.location.href.split("?")[0].split("#")[0],d=e.feed.entry.filter(r=>{let l="";r.link.forEach(s=>{s.rel==="alternate"&&(l=s.href)});const n=(r.category||[]).some(s=>s.term==="الموسوعة");return l&&!l.includes(window.location.pathname)&&!n&&!(window.S24IsVideoShort&&window.S24IsVideoShort(r))}).slice(0,3);if(d.length>0){let r="";d.forEach(i=>{const f=i.title.$t;let h="";i.link.forEach(u=>{u.rel==="alternate"&&(h=u.href)});let m="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23e0e0e0'/%3E%3C/svg%3E";i.media$thumbnail&&(m=i.media$thumbnail.url.replace(/\/s[0-9]+.*?\//,"/w400-h225-c/").replace(/\/w[0-9]+.*?\//,"/w400-h225-c/")),r+=`
                        <a href="${h}" class="sy-related-card">
                            <div class="sy-related-thumb">
                                <img src="${m}" alt="${f}" loading="lazy">
                            </div>
                            <div class="sy-related-info">
                                <h3 class="sy-related-card-title">${f}</h3>
                            </div>
                        </a>
                    `});const l=`
                    <div class="sy-related-posts-container">
                        <h3 class="sy-related-main-title">إقرأ المزيد</h3>
                        <div class="sy-related-grid">
                            ${r}
                        </div>
                    </div>
                `,n=document.querySelector(".post.hentry"),s=n&&n.querySelector(".post-body");s?s.insertAdjacentHTML("afterend",l):n&&n.insertAdjacentHTML("afterend",l)}}}).catch(e=>{})});
