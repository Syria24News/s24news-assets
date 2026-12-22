(function(h,p){if(!(/(^|\.)syria24\.news$/.test(h)||/^(www-)?syria24-news\.translate\.goog$/.test(h)||h==="syria24news.github.io"||(/\.blogspot\.com$/.test(h)&&p.indexOf("/b/")===0)||location.href==="about:srcdoc"))throw new Error("S24: this file only runs on syria24.news")})(location.hostname,location.pathname);
document.addEventListener("DOMContentLoaded",function(){if(document.body.classList.contains("item-page")){var p=document.querySelector('[id^="post-body-"]');if(!(!p||!p.querySelector(".s24-poll-embed")&&p.textContent.indexOf("منطقة الاستطلاع")<0)&&!document.querySelector('script[src*="poll-embed.js"]')){var m=document.createElement("script");m.src="https://syria24news.github.io/s24news-assets/poll-embed.js",m.async=!0,document.head.appendChild(m)}}}),document.addEventListener("DOMContentLoaded",function(){if(!document.body.classList.contains("item-page")||window.location.href.includes("/p/")||document.querySelector(".weather-post-container")||document.querySelector(".currency-post-container")||document.body.classList.contains("s24-glossary-article"))return;if(document.body.classList.contains("s24-gallery-article")){var p=document.querySelector('[id^="post-body-"]'),m=0;if(p){for(var L=p.cloneNode(!0),T=L.querySelectorAll("script, style"),E=0;E<T.length;E++)T[E].remove();m=(L.textContent||"").trim().length}if(m<60)return}var t=document.querySelector('[id^="post-body-"]');if(!t)return;function A(o){for(var s="",r=o.childNodes,a=0;a<r.length;a++){var e=r[a];if(e.nodeType===3)s+=e.textContent;else if(e.nodeType===1){var n=e.tagName.toUpperCase();if(["IFRAME","VIDEO","IMG","SCRIPT","STYLE","FIGURE","AUDIO","OBJECT","EMBED"].includes(n))continue;var c=e.innerText||e.textContent||"";c.trim().length>0&&(s+=c,s+=" ")}}var V=s.trim().split(/\s+/).filter(function(F){return F.length>0}).length;return V}const B=A(t);let g=Math.ceil(B/200);if(g<1&&(g=1),B<50)return;var u=document.createElement("div");u.className="sy-article-tools",u.innerHTML=`
        <div class="sy-tools-group">
            
            <div class="sy-audio-capsule" id="audio-capsule">
                <button id="btn-read-aloud" title="استماع للمقال">
                    <svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
                </button>
                <div class="sy-capsule-divider"></div>
                <button id="btn-tts-speed" title="سرعة القراءة">
                    <span id="tts-speed-text">1x</span>
                </button>
            </div>

            <button class="sy-tool-btn" id="btn-print-article" title="طباعة المقال">
                <svg viewBox="0 0 24 24"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/></svg>
                <span class="hide-mobile">طباعة</span>
            </button>
            <div class="s24-read-time" title="وقت القراءة التقريبي">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                <span class="hide-mobile">يقرأ في ${g} دقيقة</span>
                <span class="show-mobile-only">${g} د</span>
            </div>
        </div>
        <div class="sy-tools-group">
            <button class="sy-tool-btn" id="btn-font-plus" title="تكبير الخط"><span>A+</span></button>
            <button class="sy-tool-btn" id="btn-font-reset" title="الخط الافتراضي"><span>A</span></button>
            <button class="sy-tool-btn" id="btn-font-minus" title="تصغير الخط"><span>A-</span></button>
        </div>
    `;var l=t.querySelector(".separator")||t.querySelector("img"),v=document.body.classList.contains("s24-video-article")?t.querySelector(".s24-vp, iframe")||t.querySelector("video"):null;if(v)v.nextSibling?v.parentNode.insertBefore(u,v.nextSibling):v.parentNode.appendChild(u);else if(l){for(;l&&l.parentNode!==t;)l=l.parentNode;l&&l!==t&&l.nextSibling?t.insertBefore(u,l.nextSibling):l&&l!==t?t.appendChild(u):t.insertBefore(u,t.firstChild)}else t.insertBefore(u,t.firstChild);let q=document.createElement("style");document.head.appendChild(q);let i=parseInt(localStorage.getItem("s24_font_size"))||19;function y(o){q.innerHTML=`
            .item-page .post-body, 
            .item-page .post-body p, 
            .item-page .post-body span:not(.sy-article-tools *):not([class*="s24-enc"]):not(.s24-gallery-wrapper *), 
            .item-page .post-body div:not(.sy-article-tools):not(.sy-article-tools *):not([class*="s24-enc"]):not(.s24-ending):not(.s24-gallery-wrapper):not(.s24-gallery-wrapper *), 
            .item-page .post-body a:not(.sy-article-tools *):not(.s24-ref *):not(.s24-ending *), 
            .item-page .post-body li { 
                font-size: ${o}px !important; 
                line-height: 1.9 !important; 
            }
            
            .item-page .post-body .sy-article-tools,
            .item-page .post-body .sy-article-tools div,
            .item-page .post-body .sy-article-tools span,
            .item-page .post-body .sy-article-tools button {
                font-size: 13px !important;
                line-height: normal !important;
            }
        `}y(i),document.getElementById("btn-font-plus").addEventListener("click",function(){i<30&&(i+=2,y(i),localStorage.setItem("s24_font_size",i))}),document.getElementById("btn-font-reset").addEventListener("click",function(){i=19,y(i),localStorage.setItem("s24_font_size",i)}),document.getElementById("btn-font-minus").addEventListener("click",function(){i>14&&(i-=2,y(i),localStorage.setItem("s24_font_size",i))}),document.getElementById("btn-print-article").addEventListener("click",function(){window.print()});var w=document.getElementById("btn-read-aloud"),z=document.getElementById("audio-capsule"),N=document.getElementById("btn-tts-speed"),_=document.getElementById("tts-speed-text"),d=window.speechSynthesis,h=!1,f=[],b=0,x=[1,1.5,2],S=0;N.addEventListener("click",function(){S=(S+1)%x.length;var o=x[S];_.innerText=o+"x",h&&(d.cancel(),setTimeout(function(){H()},100))});function M(){h=!1,b=0,z.classList.remove("active-tts"),w.querySelector("svg").innerHTML='<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>'}speechSynthesis.onvoiceschanged!==void 0&&(speechSynthesis.onvoiceschanged=function(){d.getVoices()});function H(){if(f.length!==0){d.cancel();var o=d.getVoices(),s=o.find(function(e){return e.lang.startsWith("ar")}),r=x[S];for(let e=b;e<f.length;e++){var a=f[e].trim();if(a.length===0)continue;let n=new SpeechSynthesisUtterance(a);n.lang="ar-SA",s&&(n.voice=s),n.rate=r,n.pitch=1.1,n.volume=1,n.onstart=function(){b=e},e===f.length-1&&(n.onend=function(){M()}),n.onerror=function(c){console.warn("TTS Error:",c)},d.speak(n)}h=!0,z.classList.add("active-tts"),w.querySelector("svg").innerHTML='<path d="M6 6h12v12H6z"/>'}}w.addEventListener("click",function(){if(h||d.speaking){d.cancel(),M();return}var o=t.cloneNode(!0),s=o.querySelector(".sy-article-tools");s&&s.remove();var r=o.querySelector("h1.post-title, h3.post-title, .post-title");r&&r.remove();var a=o.querySelectorAll('script, style, .sy-article-tools, [class*="widget"], [class*="meta"], [id*="ad"]');a.forEach(function(c){c.remove()});var e=o.innerText;if(e=e.trim(),e.length!==0){e=e.replace(/\s+/g," ").trim();var n=e.match(/[^.،؟!]+[.،؟!]*/g)||[];n=n.map(function(c){return c.trim()}).filter(function(c){return c.length>3}),f=n.length>0?n:[e],b=0,H()}}),window.addEventListener("beforeunload",function(){d.speaking&&d.cancel()});const C=document.createElement("div");C.id="s24-progress-container",C.innerHTML='<div id="s24-progress-bar"></div>',document.body.appendChild(C);const O=document.getElementById("s24-progress-bar");let I=!1;const k=document.querySelector('[id^="post-body-"]');function R(){const o=document.documentElement.scrollTop||document.body.scrollTop,s=document.documentElement.clientHeight;let r;k?r=k.getBoundingClientRect().bottom+o-s:r=document.documentElement.scrollHeight-s;let a=r>0?Math.min(100,o/r*100):0;O.style.width=a+"%",I=!1}window.addEventListener("scroll",()=>{I||(window.requestAnimationFrame(R),I=!0)},{passive:!0})});
