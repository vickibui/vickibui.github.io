// All Pages: Refreshing Page Scrolls to Top
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
} else {
    window.onbeforeunload = function () {
        window.scrollTo(0, 0);
    }
}

// All Pages: Header
const NAV=[["Work","work.html"],["Archive","archive.html"],["About","about.html"],["Blog","blog.html"],["Contact","index.html#contact"]];
const page=document.body.dataset.page;
const ROOT=document.body.dataset.root||"";
function fan(w){const h=w/2,r=h-2;let l="";for(let a=0;a<=180;a+=20){const t=a*Math.PI/180;l+=`<line x1="${w/2}" y1="${h}" x2="${(w/2+r*Math.cos(t)).toFixed(1)}" y2="${(h-r*Math.sin(t)).toFixed(1)}"/>`}
return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true" fill="none" stroke="#A8863A" stroke-width="1.5">${l}<path d="M2 ${h}A${r} ${r} 0 0 1 ${w-2} ${h}"/></svg>`}
document.getElementById("masthead").innerHTML=`<div class="top label"><span class="fan">${fan(34)}</span><span>Year 2026, No. 727</span><span>Data Scientist</span></div>
<a class="name" href="index.html">Vicki Bui</a>
<button class="menu-btn label" aria-expanded="false" aria-controls="menu">Menu</button>
<div class="dr"></div><nav id="menu" aria-label="Main"><ul>${NAV.map(([n,h])=>`<li><a href="${h}"${page===n.toLowerCase()?' aria-current="page"':""}>${n}</a></li>`).join("")}</ul></nav><div class="dr"></div>`;
const dia='<i class="dia" aria-hidden="true"></i>';

// All Pages: Open Links in New Tab
function openExternal(){
  document.querySelectorAll('a[href^="http"]').forEach(a=>{
    if(a.hostname!==location.hostname){a.target="_blank";a.rel="noopener noreferrer"}
  });
}
openExternal();

// All Pages: End of Body Fan
(function () {
  var endFanEl = document.getElementById("endfan");
  if (endFanEl) endFanEl.innerHTML = fan(72);
})();

// All Pages: Footer
document.getElementById("footer").innerHTML=`<div class="dr"></div><div class="foot label"><span>© 2026 Vicki Bui</span>${dia}<span>Available for contract and full-time roles</span>${dia}<span><a href="mailto:vickibui3@gmail.com">Email</a> | <a href="https://www.linkedin.com/in/vickibui">LinkedIn</a> | <a href="https://github.com/vickibui">GitHub</a> | <a href="https://thegroundedtechjournal.substack.com/">Substack</a> | <a href="${ROOT}privacy.html">Privacy</a></span></div>
<p class="colophon"><em>Colophon.</em> Set in Vanity by Hendrick Rolandez, with background colors and serif headlines inspired by <i>The Tortured Poets Department</i>, and Archivo for 1960s-esque text. Subtle Art Deco elements. Coded in VS Code and hosted on GitHub Pages.</p>`;
const mb=document.querySelector(".menu-btn"),nv=document.getElementById("menu");
mb.onclick=()=>{const o=nv.classList.toggle("open");mb.setAttribute("aria-expanded",o)};

// All Project Pages: PDF
(function(){
 const boxes=document.querySelectorAll(".pdf-pages");
 if(!boxes.length||!matchMedia("(hover:none) and (pointer:coarse), (max-width:900px)").matches) return;
 const s=document.createElement("script");
 s.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
 s.onload=()=>{
  pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  boxes.forEach(async box=>{
   try{
    const pdf=await pdfjsLib.getDocument(box.dataset.src).promise;
    const dpr=window.devicePixelRatio||1;
    for(let n=1;n<=pdf.numPages;n++){
     const page=await pdf.getPage(n);
     const base=page.getViewport({scale:1});
     const vp=page.getViewport({scale:(box.clientWidth/base.width)*dpr});
     const c=document.createElement("canvas");
     c.width=vp.width;c.height=vp.height;
     await page.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;
     box.appendChild(c);
    }
   }catch(e){box.remove()}
  });
 };
 document.head.appendChild(s);
})();

// Archive Page: List
const list=document.getElementById("list");
const roman=n=>["","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX"][n]||n;
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
if(list){
 const sel={topic:new Set(),skills:new Set(),tools:new Set()};
 const panel=document.getElementById("panel"),fb=document.querySelectorAll("[data-filter]");
 panel.querySelector(".cols").innerHTML=Object.entries(GROUPS).map(([k,v])=>`<div><div class="label red tag">${k}</div>${v.map(x=>`<label><input type="checkbox" data-k="${k}" value="${x}">${x}</label>`).join("")}</div>`).join("");
 fb.forEach(b=>b.onclick=()=>{const o=panel.classList.toggle("open");fb.forEach(x=>{x.classList.toggle("on",o);x.setAttribute("aria-expanded",o)})});
 panel.onchange=e=>{const c=e.target;c.checked?sel[c.dataset.k].add(c.value):sel[c.dataset.k].delete(c.value);render()};
 const ok=p=>Object.keys(sel).every(k=>!sel[k].size||p[k].some(v=>sel[k].has(v)));
 let rt=0;
 function render(){
  const items=ARCHIVE.filter(ok);let n=0,h="";
  ["Project","Paper"].forEach(t=>{const g=items.filter(p=>p.type===t);if(!g.length)return;
   h+=`<div class="label red sec">${t}s</div>`+g.map(p=>`<a class="row" href="${p.url||"#"}"><span class="label red">${roman(++n)}</span><span class="t">${p.title}</span><span class="label y">${p.date}</span></a>`).join("")+'<div class="gap"></div>'});
  list.innerHTML=h||'<p class="mute">Nothing matches those filters.</p>';
  const tok=++rt;
  Promise.all(items.map((p,i)=>new Promise(r=>{const im=new Image();im.onload=()=>r(im.naturalHeight/im.naturalWidth);im.onerror=()=>r([.75,1.33,1][i%3]);im.src=`images/archive/${slug(p.title)}.jpg`}))).then(rs=>{
   if(tok!==rt)return;const c=["",""],h=[0,0];
   items.forEach((p,i)=>{const k=h[1]<h[0]?1:0;h[k]+=rs[i]+.05;c[k]+=`<a class="thumb" href="${p.url||"#"}"><figure class="frame" style="--r:${rs[i]}"><img src="images/archive/${slug(p.title)}.jpg" alt="" onerror="this.parentNode.classList.add('missing');this.remove()"></figure><span class="ov label">${p.title}</span></a>`});
   document.getElementById("thumbs").innerHTML=`<div class="mcol">${c[0]}</div><div class="mcol">${c[1]}</div>`});  fb.forEach(b=>{const k=b.dataset.filter;b.firstChild.textContent=k+(sel[k].size?` (${sel[k].size})`:"")+" ⌄"});
 }
 render();
}
(function(){
 const key=document.body.dataset.entry; if(!key) return;
 const i=ARCHIVE.findIndex(p=>slug(p.title)===key); if(i<0) return;
 const p=ARCHIVE[i];
 const meta=document.getElementById("entry-meta");
 if(meta) meta.innerHTML=["topic","skills","tools"].filter(k=>p[k]&&p[k].length)
   .map(k=>`<div><div class="label red">${k}</div><div>${p[k].join(", ")}</div></div>`).join("");
 const nav=document.getElementById("entry-nav");
 if(nav){
  const a=ARCHIVE[i-1],b=ARCHIVE[i+1];
  nav.innerHTML=(a&&a.url?`<a href="${a.url}">← ${a.title}</a>`:"<span></span>")
   +`<a href="archive.html">Archive</a>`
   +(b&&b.url?`<a href="${b.url}">${b.title} →</a>`:"<span></span>");
 }
})();

// Project Page: Image Slider
document.querySelectorAll("[data-slider]").forEach(sl=>{
  const slides=[...sl.querySelectorAll(".slide")],count=sl.querySelector(".count"),
        arrows=[...sl.querySelectorAll(".arrow")],n=slides.length;
  let i=0;
  const show=k=>{i=(k+n)%n;slides.forEach((s,j)=>s.classList.toggle("is-active",j===i));count.textContent=`${i+1}/${n}`};
  if(n<2){arrows.forEach(a=>a.hidden=true);sl.classList.add("single")}
  sl.querySelectorAll("[data-prev]").forEach(b=>b.onclick=()=>show(i-1));
  sl.querySelectorAll("[data-next]").forEach(b=>b.onclick=()=>show(i+1));
  sl.addEventListener("keydown",e=>{if(n<2)return;if(e.key==="ArrowLeft")show(i-1);if(e.key==="ArrowRight")show(i+1)});
  show(0);
});
document.querySelectorAll(".slider").forEach(s=>{
 const imgs=[...s.querySelectorAll(".stage img")];
 const size=()=>{
  const W=Math.max(...imgs.map(i=>i.naturalWidth)),H=Math.max(...imgs.map(i=>i.naturalHeight));
  if(W&&H){s.style.setProperty("--w",W+"px");s.style.setProperty("--ar",W/H)}
 };
 imgs.forEach(i=>i.complete?size():i.addEventListener("load",size));
 size();
});