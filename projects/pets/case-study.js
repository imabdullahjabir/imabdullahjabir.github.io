const collections=[
 ['essentials-gallery',[
  ['dog-bed','Memory foam dog bed'],
  ['water-fountain','Veken pet water fountain'],
  ['smart-feeder','Wi-Fi automatic pet feeder']
 ]],
 ['grooming-gallery',[
  ['hair-removal-glove','Pet hair removal glove'],
  ['nail-clippers','Pet nail clippers'],
  ['chomchom-roller','ChomChom pet hair remover']
 ]],
 ['lifestyle-gallery',[
  ['pet-monitor','Smart indoor pet monitor'],
  ['movie-night','Pet-themed Blu-ray promotion']
 ]]
];
const files=collections.flatMap(([,items])=>items);
const url=slug=>'../../assets/pets/'+slug+'.webp';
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
 for(const [slug,label] of items){
  const fig=document.createElement('figure');fig.className='artwork';
  const button=document.createElement('button');button.type='button';button.setAttribute('aria-label','Enlarge '+label);
  const img=document.createElement('img');img.src=url(slug);img.alt=label;img.loading='lazy';img.decoding='async';img.width=1800;img.height=1800;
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
