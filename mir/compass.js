"use strict";
const sceneCard=()=>{
 const i=sceneIds[people];
 const [key,title,product,one,two]=chartDefs[people][i];
 return `<a href="#${key}" class="scene-door" aria-label="ТУЧА ${product} — ${title}">${boxArt}<g class="spec-drawing">${techShape(key,one,two)}</g></svg>
 <div class="sketch-foot"><span>0${i+1} &nbsp; / &nbsp; 04</span><strong>ТУЧА ${product}</strong>${ic('right',24)}</div></a>`
};
function listRoutes(){
 return chartDefs[people].map(([key,title],n)=>`<a data-path="${n}" href="#${key}" class="${sceneIds[people]===n?'on':''}">${title}${ic('up',24)}</a>`).join('')
}
function compass(){
 return `<div class="finder">
 <div class="picker">
  <div class="for" role="group" aria-label="Кому нужны услуги">
   <button data-group="0" aria-pressed="${people===0}">Для бизнеса</button><button data-group="1" aria-pressed="${people===1}">Для себя</button>
  </div>
  <h1>Чем вам <br>помочь<span>?</span></h1>
  <nav class="possible" aria-label="Выберите задачу">${listRoutes()}</nav>
 </div>
 <div class="sketch">${sceneCard()}</div>
 <div class="chart-mobile"><button type="button" aria-label="Назад" data-chartstep="-1">${ic('left',19)}</button>
 <div><i></i><i></i><i></i><i></i></div><button type="button" aria-label="Вперёд" data-chartstep="1">${ic('right',19)}</button></div>
 </div>`
}
function showSketch(index,force=false){
 const el=$('.sketch');if(!el)return;
 const i=(index+4)%4;
 if(!force&&sceneIds[people]===i)return;
 sceneIds[people]=i;
 $$('[data-path]').forEach((a,k)=>a.classList.toggle('on',i===k));
 el.innerHTML=sceneCard()
}
function tryPath(e){
 const link=e.target.closest('[data-path]');
 if(link)showSketch(+link.dataset.path)
}
document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')tryPath(e)});
document.addEventListener('focusin',tryPath);
document.addEventListener('click',e=>{
 const group=e.target.closest('[data-group]'),step=e.target.closest('[data-chartstep]');
 if(group){
  people=+group.dataset.group;
  $$('[data-group]').forEach((el,k)=>el.setAttribute('aria-pressed',String(people===k)));
  $('.possible').innerHTML=listRoutes();showSketch(sceneIds[people],true)
 }
 if(step)showSketch(sceneIds[people]+ +step.dataset.chartstep)
 if(e.target.closest('[data-scroll-builder]'))$('.journey')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
});
let startX=0,startY=0,noTap=0;
document.addEventListener('touchstart',e=>{
 if(e.target.closest('.sketch')&&e.touches.length===1){startX=e.touches[0].clientX;startY=e.touches[0].clientY}else startX=null
},{passive:true});
document.addEventListener('touchend',e=>{
 if(startX==null||!e.target.closest('.sketch'))return;
 const dist=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;startX=null;
 if(Math.abs(dist)>48&&Math.abs(dist)>Math.abs(dy)*1.5){noTap=Date.now()+320;showSketch(sceneIds[people]+(dist>0?-1:1))}
},{passive:true});
document.addEventListener('click',e=>{if(Date.now()<noTap&&e.target.closest('.sketch')){e.preventDefault();e.stopImmediatePropagation()}},true);
function guidePage(){
 return compass()+`<section class="service-lead"><div><h2>Несколько задач? Одна заявка</h2><p>Например, можно поручить нам хранение, упаковку и доставку. Если удобнее обсудить задачу лично, приходите на СтаNцию.</p></div><div class="btns">${btn('builder','Собрать заявку','primary','up')}${btn('about','О ТУЧЕ','plain','up')}</div></section>`+journey()+`<section class="shop-window">
 <a href="#shop"><div>${asset('still.webp','Лампа, керамика и аксессуары в Лавке')}</div><strong>Лавка ${ic('up',26)}</strong><p>Выберите товар и закажите его с самовывозом.</p></a>
 <a href="#showcase"><div>${asset('show.jpg','Образец с карточкой на Витрине')}</div><strong>Витрина ${ic('up',26)}</strong><p>Познакомьтесь с брендами или представьте свой товар.</p></a>
 </section>
 <section class="meet-guide"><a href="#home">${asset('team.png','Тучка и Тучинский')}<div><small>Проводники по услугам</small><h2>Мир ТУЧИ</h2></div>${ic('up',36)}</a></section>`+faqBlock()
}
