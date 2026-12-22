(function(h,p){if(!(/(^|\.)syria24\.news$/.test(h)||/^(www-)?syria24-news\.translate\.goog$/.test(h)||h==="syria24news.github.io"||(/\.blogspot\.com$/.test(h)&&p.indexOf("/b/")===0)||location.href==="about:srcdoc"))throw new Error("S24: this file only runs on syria24.news")})(location.hostname,location.pathname);
document.addEventListener("DOMContentLoaded",function(){document.body.classList.add("most-read-page");const t=document.getElementById("most-read-renderer"),r=document.getElementById("PopularPosts1");if(r&&t){t.innerHTML=getSkeletonHTML("list");const l=r.querySelectorAll(".item-content, li, .widget-content .post");setTimeout(()=>{if(l.length>0){let o="";const h=Math.min(l.length,10);for(let i=0;i<h;i++){const n=l[i];let a=n.querySelector("img"),d="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23e0e0e0'/%3E%3C/svg%3E";a&&(d=a.src.replace(/\/s[0-9]+.*?\//,"/w720-h405-c/").replace(/\/w[0-9]+.*?\//,"/w720-h405-c/"));let e=n.querySelector("a");if(!e||!e.innerText.trim()){const s=n.querySelectorAll("a");for(let v of s)if(v.innerText.trim().length>0){e=v;break}!e&&s.length>0&&(e=s[0])}let c=e?e.innerText.trim():"بدون عنوان",m=e?e.href:"#",p=n.querySelector(".item-snippet, .post-summary"),g=p?p.innerText:"";o+=`
                    <div class="post-outer">
                        <div class="post hentry">
                            <h3 class="post-title entry-title added-title">
                                <a href="${m}">${c}</a>
                            </h3>
                            <div class="post-header"><div class="post-header-line-1"></div></div>
                            
                            <div class="post-body entry-content">
                                <div class="separator" style="clear: both; text-align: center; margin-bottom: 15px;">
                                    <a href="${m}">
                                        <img src="${d}" alt="${c}" loading="${i===0?"eager":"lazy"}">
                                    </a>
                                </div>
                                ${g?'<div class="post-snippet" style="margin-top:10px;">'+g+"</div>":""}
                            </div>
                        </div>
                    </div>`}t.innerHTML=o,typeof generateCustomFooters=="function"&&generateCustomFooters()}else t.innerHTML='<div style="padding:50px; text-align:center;">لم يتم العثور على مقالات شائعة.</div>'},100)}else t.innerHTML='<div style="padding:50px; text-align:center; color:var(--color-red);">تنبيه: أداة المشاركات الشائعة غير موجودة.</div>'});
