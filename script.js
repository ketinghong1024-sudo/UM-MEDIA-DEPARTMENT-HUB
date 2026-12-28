const members = [
 ['Sri Abhirami A/P Yuvarajah','26006026'],['DU YANNING','25007684'],['Liu Zirui','25007620'],['Abhikhya Varshne A/P Sangkaran','23056989'],['Eshaa Jasmin','26076098'],['Dinesh A/L Nagarajan','26003877'],['Jia Yihan','25007713'],['Hyda Ridznida Binti Mohammed Ridzal','26056312'],['ALIF MUHAIMIN BIN MOHD SHAILANNIE','26004772'],['Hong Ke Ting','25007627'],['Miao Xinyu','24218381'],['Pei Yiran','25007685'],['ChengSixuan','25007641'],['YangTaoming','25008040']
];
const portraitGrid=document.getElementById('portraitGrid');
members.forEach((m,i)=>{const card=document.createElement('div');card.className='portrait-card reveal';card.innerHTML=`<img src="assets/portraits/portrait-${String(i+1).padStart(2,'0')}.jpg" alt="Group portrait ${i+1}" loading="lazy"><span>GROUP MEMBER ${String(i+1).padStart(2,'0')}</span>`;portraitGrid.appendChild(card)});
const rosterGrid=document.getElementById('rosterGrid');
members.forEach((m,i)=>{const row=document.createElement('div');row.className='roster-item';row.innerHTML=`<span>${String(i+1).padStart(2,'0')}. ${m[0]}</span><span>${m[1]}</span>`;rosterGrid.appendChild(row)});
const menuToggle=document.getElementById('menuToggle'),mainNav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open))});
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');revealObserver.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const sections=[...document.querySelectorAll('main section[id]')],navLinks=[...mainNav.querySelectorAll('a')];
const navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>navObserver.observe(s));
const progress=document.getElementById('scrollProgress'),backTop=document.getElementById('backTop');
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%';backTop.classList.toggle('visible',window.scrollY>600)},{passive:true});backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
document.querySelectorAll('.stage').forEach(btn=>btn.addEventListener('click',()=>{const was=btn.classList.contains('active');document.querySelectorAll('.stage').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-expanded','false')});if(!was){btn.classList.add('active');btn.setAttribute('aria-expanded','true')}}));
const lightbox=document.getElementById('lightbox'),lightboxImage=document.getElementById('lightboxImage');
document.querySelectorAll('[data-lightbox]').forEach(btn=>btn.addEventListener('click',()=>{lightboxImage.src=btn.dataset.lightbox;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false')}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightboxImage.src=''}
document.getElementById('lightboxClose').addEventListener('click',closeLightbox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});
