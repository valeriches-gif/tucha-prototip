"use strict";
function stationCover(){
 return `<div class="location-cover">
 <div class="cover-photo">${asset('front.jpg','Витрина и зона отдыха в общем зале ТУЧИ')}</div>
 <div class="cover-body">
  <h1>Встретимся<br>на СтаNции</h1>
  <p>Посмотрите товары вживую, заберите заказ или просто загляните на чашку кофе.</p>
  <button type="button" class="location-jump" data-halls>Что внутри <svg viewBox="0 0 64 18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M0 9h62M54 1l8 8-8 8"/></svg></button>
 </div>
 <div class="location-meta">
  <div><small>Москва, м. Савёловская</small><strong>Нижняя Масловка, 5</strong></div>
  <div><small>Ежедневно</small><strong>8:00 — 23:00</strong></div>
  <a target="_blank" rel="noopener" href="${mapURL}">Смотреть на карте ${ic('up',22)}</a>
 </div></div>`
}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-halls]')){
 const block=document.querySelector('[data-station-halls]');
 if(block){block.focus({preventScroll:true});block.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 }
})
