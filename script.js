const projects={
 results:{title:'Personal branding visual direction',category:'Branding · Creative exploration',description:'Personal-brand visual direction with dramatic blue lighting, strong contrast and editorial type to communicate results and creative authority. This is an exploratory portfolio design.'},
 artora:{title:'Artora Network — Creator Campaign',category:'Social Media · Community launch',description:'Creator-community graphics for welcome communications and learning content, with visual development and AI-assisted creative iterations.'},
 rc:{title:'RC Gaming Identity',category:'Logo · AI-assisted concept',description:'Concept explorations integrating a bold RC monogram with gaming-controller motifs and colorful esports badge styling. Not a claim of commissioned client work.'},
 ugc:{title:'AI Beauty Product Storyboard',category:'AI Content · Spec concept',description:'An AI-assisted storyboard for cosmetic product visuals, exploring detail shots, product texture and usage. This is a speculative exercise, not an official collaboration with the reference brand.'},
 focus:{title:'Focus Builds Better Designs',category:'Social Media · Creative exploration',description:'Cinematic composition, bold messaging and strong visual hierarchy created as an AI-assisted editorial design exploration.'},
 instagram:{title:'Instagram Client Acquisition',category:'Social Media · Personal brand',description:'An attention-grabbing personal-brand cover exploring client acquisition and creative positioning on Instagram, with cinematic imagery and highlighted typography.'},
};
const social=[
 ['Instagram','https://www.instagram.com/abdullahkhanceo','<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/>'],
 ['LinkedIn','https://www.linkedin.com/in/abdullahkhanceo','<path d="M5 9v10M5 5v.01M10 19V9m0 4a4 4 0 0 1 8 0v6"/>'],
 ['Behance','https://www.behance.net/abdullahkhanceo','<path d="M4 5v14h5a3.5 3.5 0 0 0 0-7H4m0 0h4a3.5 3.5 0 0 0 0-7H4m12 2h5m-6 7h7c0-6-8-6-8 0s5 7 8 4"/>'],
 ['Facebook','https://www.facebook.com/abdullahkhanceo','<path d="M15 3h-2a4 4 0 0 0-4 4v14m-4-11h10"/>'],
 ['YouTube','https://www.youtube.com/@abdullahkhanceo','<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>'],
 ['TikTok','https://www.tiktok.com/@abdullahkhanceo','<path d="M14 3v13a4 4 0 1 1-4-4m4-9a6 6 0 0 0 6 6"/>'],
];
for(const group of document.querySelectorAll('.social-links'))for(const [name,href,icon] of social){const a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',name);a.title=name;a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icon+'</svg>';group.append(a)}
const filterButtons=document.querySelectorAll('.filter');
for(const btn of filterButtons){btn.addEventListener('click',()=>{for(const f of filterButtons){f.classList.toggle('active',f===btn);f.setAttribute('aria-pressed',String(f===btn))}for(const p of document.querySelectorAll('.project'))p.hidden=btn.dataset.filter!=='all'&&!p.dataset.category.split(' ').includes(btn.dataset.filter)})}
const dialog=document.querySelector('#project-dialog');let trigger=null;
document.querySelectorAll('[data-project]').forEach(btn=>btn.addEventListener('click',()=>{const p=projects[btn.dataset.project];if(!p)return;trigger=btn;document.querySelector('#dialog-title').textContent=p.title;document.querySelector('#dialog-category').textContent=p.category;document.querySelector('#dialog-description').textContent=p.description;const gallery=document.querySelector('#dialog-gallery');gallery.replaceChildren();gallery.hidden=true;dialog.showModal();document.body.classList.add('modal-open')}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');trigger?.focus({preventScroll:true})});dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});document.querySelector('#dialog-contact').addEventListener('click',()=>{dialog.close();document.querySelector('#contact').scrollIntoView({behavior:'smooth'});document.querySelector('#name').focus({preventScroll:true})});
const menu=document.querySelector('#menu-toggle');const nav=document.querySelector('#site-nav');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{closeMenu();activate(a.hash)}));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
function activate(hash){nav.querySelectorAll('a').forEach(a=>{const on=a.hash===hash;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
const sections=[...document.querySelectorAll('#home,#about,#services,#works,#contact')];let pending=false;function activeSection(){let current='#home';for(const sec of sections){if(sec.getBoundingClientRect().top<=150)current='#'+sec.id}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-15)current='#contact';activate(current);pending=false}window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(activeSection)}},{passive:true});activeSection();
document.querySelector('#project-form').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const text='Hi Abdullah! I would like to discuss a project.\n\nName: '+d.get('name')+'\nEmail: '+d.get('email')+'\nProject: '+d.get('brief');window.location.href='https://wa.me/923208082274?text='+encodeURIComponent(text)});
if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('animate-in');observer.unobserve(e.target)}}},{threshold:.08});document.querySelectorAll('.about-photo,.about-copy,.service-card,.process-card,.client-card,.cta,.contact-card').forEach(el=>{el.classList.add('reveal');observer.observe(el)})}

// Placeholder tabs preserve the reference structure without fabricated reviews.
document.querySelectorAll('.review-tab').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.review-tab').forEach(tab=>{tab.classList.toggle('active',tab===btn);tab.setAttribute('aria-pressed',String(tab===btn))});
 document.querySelector('#review-name').textContent='Client Name '+btn.dataset.review;
 document.querySelector('#review-copy').textContent='Client testimonial to be added.';
}));

// Pauseable showcase motion; leave the content readable without JavaScript or when reduced motion is enabled.
{
 const showcase=document.querySelector('.portrait-collage');
 const toggle=showcase?.querySelector('.motion-toggle');
 if(showcase&&toggle){
   const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
   let paused=false;
   function syncMotion(){
     showcase.classList.toggle('motion-ready',!preference.matches);
     showcase.classList.toggle('motion-paused',paused);
     toggle.hidden=preference.matches;
     toggle.setAttribute('aria-label',paused?'Play showcase animation':'Pause showcase animation');
     toggle.title=paused?'Play animation':'Pause animation';
   }
   toggle.addEventListener('click',()=>{paused=!paused;syncMotion()});
   preference.addEventListener?.('change',syncMotion);
   if('IntersectionObserver' in window){
     new IntersectionObserver(entries=>showcase.classList.toggle('motion-offscreen',!entries[0].isIntersecting),{threshold:.02}).observe(showcase);
   }
   syncMotion();
 }
}
