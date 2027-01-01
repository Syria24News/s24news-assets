(function(h,p){if(!(/(^|\.)syria24\.news$/.test(h)||/^(www-)?syria24-news\.translate\.goog$/.test(h)||h==="syria24news.github.io"||(/\.blogspot\.com$/.test(h)&&p.indexOf("/b/")===0)||location.href==="about:srcdoc"))throw new Error("S24: this file only runs on syria24.news")})(location.hostname,location.pathname);
document.addEventListener("DOMContentLoaded",function(){const o=document.getElementById("subcats-wrapper");if(!o)return;[{tag:"فنون",title:"فنون ومشاهير"},{tag:"متفرقات",title:"متفرقات"},{tag:"صحة وطب",title:"صحة"},{tag:"تكنولوجيا",title:"علوم وتكنولوجيا"},{tag:"مجتمع",title:"مجتمع"}].forEach(i=>{const s=document.createElement("div");s.className="theme-section",s.innerHTML=`
              <div class='theme-section-header'>
                  <div class='theme-title-text'><a href="/search/label/${encodeURIComponent(i.tag)}">${i.title}</a></div>
              </div>
              <div class='theme-content-area' id='sub-area-${i.tag.replace(/\s+/g,"-")}'>
                  <div style='padding:40px; text-align:center; color:var(--text-sec);'>جاري التحميل...</div>
              </div>
          `,o.appendChild(s);const f="/feeds/posts/summary/-/"+encodeURIComponent(i.tag)+"?alt=json&max-results=4";fetch(f).then(e=>e.json()).then(e=>{const g=document.getElementById("sub-area-"+i.tag.replace(/\s+/g,"-"));if(e.feed&&e.feed.entry&&(e.feed.entry=e.feed.entry.filter(t=>!(window.S24IsVideoShort&&window.S24IsVideoShort(t)))),e.feed&&e.feed.entry&&e.feed.entry.length>0){let t="";const a=e.feed.entry,l=a[0],c=l.title.$t;let r="#";l.link.forEach(n=>{n.rel==="alternate"&&(r=n.href)});let h='data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23e0e0e0"/%3E%3C/svg%3E';if(l.media$thumbnail&&(h=l.media$thumbnail.url.replace(/\/s[0-9]+.*?\//,"/w500-h280-c/")),t+=`
                      <a href="${r}" class="theme-main-post">
                          <img src="${h}" class="theme-main-img" alt="${c}" loading="lazy" style="width:100%; height:auto; aspect-ratio: 16 / 9; object-fit:cover;">
                          <h3 class="theme-main-title">${c}</h3>
                      </a>
                  `,a.length>1){t+='<ul class="theme-sub-list">';for(let n=1;n<a.length;n++){const u=a[n].title.$t;let d="#";a[n].link.forEach(m=>{m.rel==="alternate"&&(d=m.href)}),t+=`
                              <li class="theme-sub-item">
                                  <a href="${d}" class="theme-sub-link">${u}</a>
                              </li>
                          `}t+="</ul>"}t+=`
                      <div class="theme-section__button-block">
                          <a href="/search/label/${encodeURIComponent(i.tag)}" class="main-button">
                              المزيد من الأخبار
                          </a>
                      </div>
                  `,g.innerHTML=t}else s.style.display="none"}).catch(e=>{s.style.display="none"})})});
