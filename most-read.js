(function(h,p){if(!(/(^|\.)syria24\.news$/.test(h)||/^(www-)?syria24-news\.translate\.goog$/.test(h)||h==="syria24news.github.io"||(/\.blogspot\.com$/.test(h)&&p.indexOf("/b/")===0)||location.href==="about:srcdoc"))throw new Error("S24: this file only runs on syria24.news")})(location.hostname,location.pathname);
document.addEventListener("DOMContentLoaded",function(){document.body.classList.add("most-read-page");const t=document.getElementById("most-read-renderer"),a=document.getElementById("PopularPosts1");if(a&&t){t.innerHTML=getSkeletonHTML("list");let i=Array.prototype.slice.call(a.querySelectorAll(".item-content, li, .widget-content .post"));(window.S24VideoShortPaths?window.S24VideoShortPaths():Promise.resolve(new Set)).then(y=>{i=i.filter(r=>{const l=r.querySelector("a[href]");try{return!(l&&y.has(new URL(l.href).pathname))}catch{return!0}}),setTimeout(()=>{if(i.length>0){let r="";const l=Math.min(i.length,10);for(let n=0;n<l;n++){const s=i[n];let d=s.querySelector("img"),c="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23e0e0e0'/%3E%3C/svg%3E";d&&(c=d.src.replace(/\/s[0-9]+.*?\//,"/w720-h405-c/").replace(/\/w[0-9]+.*?\//,"/w720-h405-c/"));let e=s.querySelector("a");if(!e||!e.innerText.trim()){const o=s.querySelectorAll("a");for(let v of o)if(v.innerText.trim().length>0){e=v;break}!e&&o.length>0&&(e=o[0])}let m=e?e.innerText.trim():"بدون عنوان",p=e?e.href:"#",g=s.querySelector(".item-snippet, .post-summary"),h=g?g.innerText:"";r+=`
                    <div class="post-outer">
                        <div class="post hentry">
                            <h3 class="post-title entry-title added-title">
                                <a href="${p}">${m}</a>
                            </h3>
                            <div class="post-header"><div class="post-header-line-1"></div></div>
                            
                            <div class="post-body entry-content">
                                <div class="separator" style="clear: both; text-align: center; margin-bottom: 15px;">
                                    <a href="${p}">
                                        <img src="${c}" alt="${m}" loading="${n===0?"eager":"lazy"}">
                                    </a>
                                </div>
                                ${h?'<div class="post-snippet" style="margin-top:10px;">'+h+"</div>":""}
                            </div>
                        </div>
                    </div>`}t.innerHTML=r,typeof generateCustomFooters=="function"&&generateCustomFooters()}else t.innerHTML='<div style="padding:50px; text-align:center;">لم يتم العثور على مقالات شائعة.</div>'},100)})}else t.innerHTML='<div style="padding:50px; text-align:center; color:var(--color-red);">تنبيه: أداة المشاركات الشائعة غير موجودة.</div>'});
