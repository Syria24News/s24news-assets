(function(h,p){if(!(/(^|\.)syria24\.news$/.test(h)||/^(www-)?syria24-news\.translate\.goog$/.test(h)||h==="syria24news.github.io"||(/\.blogspot\.com$/.test(h)&&p.indexOf("/b/")===0)||location.href==="about:srcdoc"))throw new Error("S24: this file only runs on syria24.news")})(location.hostname,location.pathname);
document.addEventListener("DOMContentLoaded",function(){const c=document.getElementById("subcats-wrapper");if(!c)return;[{tag:"فنون",title:"فنون ومشاهير"},{tag:"متفرقات",title:"متفرقات"},{tag:"صحة وطب",title:"صحة"},{tag:"تكنولوجيا",title:"علوم وتكنولوجيا"},{tag:"مجتمع",title:"مجتمع"}].forEach(a=>{const i=document.createElement("div");i.className="theme-section",i.innerHTML=`
              <div class='theme-section-header'>
                  <div class='theme-title-text'><a href="/search/label/${encodeURIComponent(a.tag)}">${a.title}</a></div>
              </div>
              <div class='theme-content-area' id='sub-area-${a.tag.replace(/\s+/g,"-")}'>
                  <div style='padding:40px; text-align:center; color:var(--text-sec);'>جاري التحميل...</div>
              </div>
          `,c.appendChild(i);const g="/feeds/posts/summary/-/"+encodeURIComponent(a.tag)+"?alt=json&max-results=4";fetch(g).then(e=>e.json()).then(e=>{const f=document.getElementById("sub-area-"+a.tag.replace(/\s+/g,"-"));if(e.feed&&e.feed.entry&&e.feed.entry.length>0){let n="";const s=e.feed.entry,l=s[0],o=l.title.$t;let r="#";l.link.forEach(t=>{t.rel==="alternate"&&(r=t.href)});let m='data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23e0e0e0"/%3E%3C/svg%3E';if(l.media$thumbnail&&(m=l.media$thumbnail.url.replace(/\/s[0-9]+.*?\//,"/w500-h280-c/")),n+=`
                      <a href="${r}" class="theme-main-post">
                          <img src="${m}" class="theme-main-img" alt="${o}" loading="lazy" style="width:100%; height:auto; aspect-ratio: 16 / 9; object-fit:cover;">
                          <h3 class="theme-main-title">${o}</h3>
                      </a>
                  `,s.length>1){n+='<ul class="theme-sub-list">';for(let t=1;t<s.length;t++){const u=s[t].title.$t;let h="#";s[t].link.forEach(d=>{d.rel==="alternate"&&(h=d.href)}),n+=`
                              <li class="theme-sub-item">
                                  <a href="${h}" class="theme-sub-link">${u}</a>
                              </li>
                          `}n+="</ul>"}n+=`
                      <div class="theme-section__button-block">
                          <a href="/search/label/${encodeURIComponent(a.tag)}" class="main-button">
                              المزيد من الأخبار
                          </a>
                      </div>
                  `,f.innerHTML=n}else i.style.display="none"}).catch(e=>{i.style.display="none"})})});
