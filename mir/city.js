"use strict";
const districts=[
 ['shop','Лавка','В магазин','В Лавку за покупками','Выберите вещи для дома, соберите корзину и заберите покупку в Портале на Нижней Масловке.','Перейти в Лавку'],
 ['showcase','Витрина','Узнать о брендах','Знакомьтесь с брендами','Посмотрите коллекции вживую или онлайн. Образец можно рассмотреть на СтаNции, а заказать товар прямо у бренда.','Смотреть Витрину'],
 ['station',station,'В гости','Встретимся на СтаNции','Здесь можно забрать заказ, сдать вещи, поиграть на PlayStation или обратиться за помощью. Москва, Нижняя Масловка, 5.','Заглянуть внутрь'],
 ['storage','Депо','На склад','А здесь работает Депо','Доверьте нам партию товара. В Хранилище мы примем её и учтём остатки. В Мастерской соберём и упакуем заказы.','Открыть Депо']
];
let cityStep=-1;
function cityPitch(){
 const tour=cityStep>=0,[key,title,short,heading,desc,cta]=districts[cityStep]||[];
 return tour?`<div class="trip-story">
 <button class="trip-out" data-tour="-1">${ic('left',16)} Весь город</button>
 <div class="trip-count">0${cityStep+1} <span></span> 04</div>
 <h1>${heading}</h1><p>${desc}</p>
 <div class="landing-actions">${btn(key,cta,'citymain')}<button class="turns" data-tour="${cityStep===3?-1:cityStep+1}">${cityStep===3?'К началу':'Дальше'} ${ic('right',18)}</button></div>
 <nav class="miniRoute" aria-label="Маршрут по городу">${districts.map(([k,t],i)=>`<button data-tour="${i}" aria-pressed="${i===cityStep}">${t}</button>`).join('')}</nav></div>`:`<div class="city-intro">
 <span class="byline">ТУЧА <span></span> Мировая Лавка</span>
 <h1>Построй свой<br>мир с <em>ТУЧЕЙ<svg viewBox="0 0 310 38" aria-hidden="true"><path d="M5 26Q163 -1 302 12Q286 14 255 20L270 14Q159 12 6 33Q1 32 5 26Z" fill="#ff9518"/></svg></em></h1>
 <p>Покупайте в Лавке, открывайте новые бренды на Витрине и выбирайте услуги для своего бизнеса.</p>
 <div class="landing-actions"><button data-tour="0" class="btn citymain">Прогуляться по городу ${ic('right',21)}</button>
 <a href="#services" class="citylink">Все услуги</a></div>
 </div>`
}
function town(){
 const stars=`<svg aria-hidden="true" class="shines" viewBox="0 0 1000 1000"><g fill="white">${[[767,502,1],[453,467,.78],[142,581,.89],[705,279,.8],[869,139,.8],[345,212,.75]].map(([x,y,z],i)=>`<path style="--d:${i*.71}s" transform="translate(${x} ${y}) scale(${z})" d="M0 -19 Q1 -1 16 0 Q1 1 0 20 Q-1 1 -16 0 Q-1 -1 0 -19"/>`).join('')}</g></svg>`;
 return `<div class="cityscape" data-step="-1">
 ${asset('sky.webp','','skylayer')}
 <div class="landing-bg"></div>
 <div class="city-inner">
 <div class="city-copy" aria-live="polite">${cityPitch()}</div>
 <div class="city-art">
 <div class="town-model">${asset('city.webp','Город ТУЧИ на облаке. Выбирайте здание, чтобы войти.','isle-art')}${stars}
 ${districts.map(([key,t,d],i)=>`<a href="#${key}" data-building="${i}" class="city-pin pin-${key}" aria-label="${titles[key]} — ${d}"><span class="pin-sign">${t}<span class="signal">${ic('up',15)}</span></span><i></i></a>`).join('')}
 </div>
 <svg class="flight" viewBox="0 0 210 198" aria-hidden="true"><path d="M2 190C43 186 88 122 39 116C6 107 42 167 105 93Q128 65 134 44" fill="none" stroke="#fff" stroke-dasharray="6 7" stroke-width="2.5" stroke-linecap="round"/><g transform="translate(97 8) rotate(-8 33 23)"><path fill="#ed7811" d="M0 19 77 0 31 37 21 55 18 32Z"/><path fill="#bc5f09" d="M18 32 77 0 29 39 21 55Z"/><path fill="#ffae25" d="M77 0 56 60 25 36Z"/></g></svg>
 </div>
 <div class="duo-guide">
 ${asset('friends.webp','Профессор Тучинский и Туча','city-duo')}
 <a class="lil-note" href="#builder"><span>Есть задача?</span><b>Подберём услуги</b> ${ic('up',19)}</a></div>
 <a href="#world" class="map-mode">Игровая карта ${ic('right',18)}</a>
 </div></div>`
}
function refreshTown(n){
 cityStep=n;$('.cityscape').dataset.step=String(n);
 $('.city-copy').innerHTML=cityPitch();applyBrand($('.city-copy'));
 $$('[data-building]').forEach((el,i)=>el.classList.toggle('picked',i===n));
}
function roomProducts(n){
 const p=getPr(n);
 return `<div class="still-item">${asset(p.img)}<div><a href="#product/shop/${n}">${p.name} ${ic('up',19)}</a><b>${rub(p.price)}</b></div></div><div class="still-controls">${heart(p,'shop')}${action('add:'+n,'В корзину','citymain','cart')}</div>`
}
function shopAtHome(){
 return `<section class="shop-at-home"><div class="gallery-head"><div><a href="#shop">ТУЧА Лавка ${ic('up',18)}</a><h2>Присмотритесь <em>поближе</em></h2></div><p>Нажмите на вещь в интерьере, чтобы узнать цену или добавить её в корзину.</p></div>
 <div class="interior">${asset('still.webp','На столе оранжевая лампа и чашки, справа светлый шопер')}
 ${[[3,28,40],[1,51,60],[5,79,49]].map(([n,x,y])=>`<button class="look-pin" type="button" aria-pressed="${n===3}" data-look="${n}" style="left:${x}%;top:${y}%" aria-label="${getPr(n).name}">${ic('plus')}</button>`).join('')}</div>
 <div class="picked-item" aria-live="polite">${roomProducts(3)}</div>
 </section>`
}
const journeys=[
 ['brand','Показать товар','Витрина','Привезите образец на СтаNцию. Представим ваш бренд в зале, на сайте ТУЧИ и на Авито.','display.jpg','Условия для брендов'],
 ['storage','Хранить партию','Депо','Примем поставку, проверим товар и разместим на складе в Подолино. Учтём остатки и подготовим отгрузку.','warehouse.gif','Посмотреть Депо'],
 ['workshop','Собрать заказ','Мастерская','Нанесём маркировку, соберём наборы и упакуем заказы по вашим требованиям.','pack.jpg','Выбрать операции'],
 ['delivery','Доставить','Телепорт','Отправим партию на склад маркетплейса или доставим покупку по адресу. Стоимость зависит от груза и маршрута.','deliver.gif','Рассчитать доставку']
];
function storyAt(k){
 const [to,t,mark,para,image,cta]=journeys[k];
 return `<div class="story-shot">${asset(image,mark)}</div><div class="story-line"><strong>ТУЧА ${mark}</strong><p>${para}</p><a class="link" href="#${to}">${cta} ${ic('right',20)}</a></div>`
}
function journey(){
 return `<section class="journey"><div class="gallery-head"><div><a href="#builder">ТУЧА Архитектура ${ic('up',18)}</a><h2>Какой путь <em>у вашего товара?</em></h2></div>${btn('builder','Собрать услуги','citymain')}</div>
 <div class="roadmap"><div class="road-stops">${journeys.map(([,t],i)=>`<button type="button" data-journey="${i}" aria-pressed="${i===0}"><small>0${i+1}</small> ${t} ${ic('right')}</button>`).join('')}</div>
 <div class="journey-details" aria-live="polite">${storyAt(0)}</div></div></section>`
}
function newHome(){
 cityStep=-1;
 return town()+shopAtHome()+journey()+`<section class="station-end">${asset('station.png','ТУЧА СтаNция')}<div><small>Нижняя Масловка, 5 · Москва</small><h2>Встретимся<br>на СтаNции</h2><p>Здесь можно посмотреть товары, забрать заказ, оставить вещи на хранение или просто зайти на чашку кофе.</p><div class="btns">${btn('station','Что внутри','citymain')}${mapButton('white')}</div></div></section>`+faqBlock()
}
document.addEventListener('click',e=>{
 const tour=e.target.closest('[data-tour]'),item=e.target.closest('[data-look]'),road=e.target.closest('[data-journey]');
 if(tour){
  refreshTown(Number(tour.dataset.tour));
  if(e.detail===0)$('.city-copy a,.city-copy .citymain')?.focus({preventScroll:true})
 }
 if(item){$$('[data-look]').forEach(b=>b.setAttribute('aria-pressed',item===b));$('.picked-item').innerHTML=roomProducts(Number(item.dataset.look))}
 if(road){$$('[data-journey]').forEach(b=>b.setAttribute('aria-pressed',road===b));$('.journey-details').innerHTML=storyAt(Number(road.dataset.journey));applyBrand($('.journey-details'))}
});
document.addEventListener('pointermove',ev=>{
 const zone=ev.target.closest('.cityscape');if(!zone||ev.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const r=zone.getBoundingClientRect();zone.style.setProperty('--across',((ev.clientX-r.left)/r.width-.5).toFixed(3));zone.style.setProperty('--down',((ev.clientY-r.top)/r.height-.5).toFixed(3))
},{passive:true})
