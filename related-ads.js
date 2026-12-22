(function(h,p){if(!(/(^|\.)syria24\.news$/.test(h)||/^(www-)?syria24-news\.translate\.goog$/.test(h)||h==="syria24news.github.io"||(/\.blogspot\.com$/.test(h)&&p.indexOf("/b/")===0)||location.href==="about:srcdoc"))throw new Error("S24: this file only runs on syria24.news")})(location.hostname,location.pathname);
document.addEventListener("DOMContentLoaded",function(){if(!document.body.classList.contains("item-page"))return;let t="";const n=document.querySelector(".sy-meta-label"),c=n&&n.querySelector(".sy-label-text"),o=n&&/\/search\/label\/([^?#]+)/.exec(n.getAttribute("href")||"");if(o)try{t=decodeURIComponent(o[1]).replace(/\+/g," ")}catch{t=""}if(!t&&c)t=c.innerText.trim();else if(!t){const e=document.querySelector('a[rel="tag"]');e&&(t=e.innerText.trim())}t&&fetch("/feeds/posts/summary/-/"+encodeURIComponent(t)+"?alt=json&max-results=6").then(e=>e.json()).then(e=>{if(e.feed&&e.feed.entry){const u=window.location.href.split("?")[0].split("#")[0],d=e.feed.entry.filter(a=>{let r="";a.link.forEach(s=>{s.rel==="alternate"&&(r=s.href)});const l=(a.category||[]).some(s=>s.term==="الموسوعة");return r&&!r.includes(window.location.pathname)&&!l}).slice(0,3);if(d.length>0){let a="";d.forEach(i=>{const f=i.title.$t;let h="";i.link.forEach(y=>{y.rel==="alternate"&&(h=y.href)});let m="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23e0e0e0'/%3E%3C/svg%3E";i.media$thumbnail&&(m=i.media$thumbnail.url.replace(/\/s[0-9]+.*?\//,"/w400-h225-c/").replace(/\/w[0-9]+.*?\//,"/w400-h225-c/")),a+=`
                        <a href="${h}" class="sy-related-card">
                            <div class="sy-related-thumb">
                                <img src="${m}" alt="${f}" loading="lazy">
                            </div>
                            <div class="sy-related-info">
                                <h3 class="sy-related-card-title">${f}</h3>
                            </div>
                        </a>
                    `});const r=`
                    <div class="sy-related-posts-container">
                        <h3 class="sy-related-main-title">إقرأ المزيد</h3>
                        <div class="sy-related-grid">
                            ${a}
                        </div>
                    </div>
                `,l=document.querySelector(".post.hentry"),s=l&&l.querySelector(".post-body");s?s.insertAdjacentHTML("afterend",r):l&&l.insertAdjacentHTML("afterend",r)}}}).catch(e=>{})});
