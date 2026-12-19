const collections=[
 [
  "brand-gallery",
  [
   [
    "build-bold-brands",
    "Build bold brands",
    1638,
    2048
   ],
   [
    "stronger-brand",
    "Stronger brand, higher growth",
    1536,
    2048
   ],
   [
    "why-choose-us",
    "Why choose Crown Pixel?",
    1638,
    2048
   ]
  ]
 ],
 [
  "seo-gallery",
  [
   [
    "powerful-seo",
    "Powerful SEO",
    1638,
    2048
   ],
   [
    "seo-benefits",
    "Three SEO benefits",
    1638,
    2048
   ],
   [
    "website-warning-signs",
    "Five website warning signs",
    1535,
    2048
   ]
  ]
 ],
 [
  "strategy-gallery",
  [
   [
    "ignoring-analytics",
    "Ignoring analytics",
    1646,
    2048
   ],
   [
    "content-rules",
    "Social media content rules",
    1638,
    2048
   ],
   [
    "content-strategy",
    "Content strategy",
    1536,
    2048
   ]
  ]
 ]
];
const files=collections.flatMap(([,items])=>items);
const url=slug=>'../../assets/crown-pixel/'+slug+'.webp';
const dialog=document.querySelector('#lightbox');
const large=document.querySelector('#lightbox-img');
const count=document.querySelector('#lightbox-count');
const title=document.querySelector('#lightbox-title');
let index=0,trigger=null;
function show(i){
 index=(i+files.length)%files.length;
 const [slug,label]=files[index]; large.src=url(slug);large.alt=label;count.textContent=(index+1)+' / '+files.length;title.textContent=label;
}
collections.forEach(([target,items])=>{
 const container=document.getElementById(target);
 for(const [slug,label,w,h] of items){
  const fig=document.createElement('figure');fig.className='artwork';
  const button=document.createElement('button');button.type='button';button.setAttribute('aria-label','Enlarge '+label);
  const img=document.createElement('img');img.src=url(slug);img.alt=label;img.loading='lazy';img.decoding='async';img.width=w;img.height=h;
  const expand=document.createElement('span');expand.className='expand';expand.textContent='↗';expand.setAttribute('aria-hidden','true');
  const caption=document.createElement('figcaption');caption.textContent=label;
  button.append(img,expand);fig.append(button,caption);container.append(fig);
  button.addEventListener('click',()=>{trigger=button;show(files.findIndex(([file])=>file===slug));dialog.showModal();document.body.classList.add('modal-open');document.querySelector('#close-lightbox').focus()});
 }
});
document.querySelector('#close-lightbox').addEventListener('click',()=>dialog.close());
document.querySelector('#prev').addEventListener('click',()=>show(index-1));
document.querySelector('#next').addEventListener('click',()=>show(index+1));
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');trigger?.focus({preventScroll:true})});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
