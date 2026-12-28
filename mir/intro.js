const slideData=[
 ['ТУЧА — Мировая Лавка','Построй свой<br>мир с <em>ТУЧЕЙ<svg viewBox="0 0 310 23" preserveAspectRatio="none" aria-hidden="true"><path d="M5 19Q126 -3 305 10Q177 7 5 23Z" fill="#f6971c"/></svg></em>','Покупайте в Лавке, открывайте новые бренды на Витрине и выбирайте услуги для своего бизнеса.',btn('guide','Выбрать услуги')+btn('world',ic('game',22)+' Новый мир','glass',''),'duo.png','Тучинский и Тучка с посылкой'],
 ['Москва · Нижняя Масловка, 5',`Заходите на<br>СтаNцию`,'Заберите заказ или загляните на чашку кофе. На игру в PlayStation запишитесь заранее.',btn('station','Что есть на СтаNции')+mapButton('glass'),'station.png','Станция в мире ТУЧИ'],
 ['ТУЧА Витрина','Покажите товар<br><em>вживую</em>','Привезите образец на СтаNцию. Первые три месяца размещения в зале и на сайте — бесплатно.',btn('brand','Разместить товар')+btn('showcase','На Витрину','glass',''),'vitrina.webp','Витрина брендов'],
 ['ТУЧА Архитектура','Соберите свой<br><em>набор услуг</em>','Маркировка новой партии, хранение на складе или доставка покупателям? Объедините всё в одной заявке.',btn('builder','Открыть конструктор'),'team.png','Проводники в мире ТУЧИ']
];
let slide=0;
function flightHome(){
 const controls=`<div class="slides">${ib('prev','Предыдущий сюжет','left')}${slideData.map((s,i)=>`<button aria-label="${s[0]}" aria-pressed="${slide===i}" data-act="slide:${i}"><i></i></button>`).join('')}${ib('next','Следующий сюжет','right')}</div>`;
 return `<div class="flight-home slide-0" aria-label="Мир ТУЧИ">
 <div class="airfield" aria-hidden="true">
 <div class="cumulus c1"></div><div class="cumulus c2"></div><div class="cumulus c3"></div>
 <svg class="sky-route" viewBox="0 0 1450 770" preserveAspectRatio="none" fill="none">
 <path d="M470 621C654 604 893 368 797 314C734 280 672 419 833 469C1077 545 1278 353 1514 171" stroke="white" opacity=".92" stroke-linecap="round" stroke-dasharray="6.5 10" stroke-width="2.8"/>
 <circle cx="470" cy="621" r="11" fill="#ffffff77"/><circle cx="470" cy="621" r="6" fill="#ff8600"/>
 </svg></div>
 <div class="aircopy">
 <h1>Построй свой<br>мир с <span>ТУЧЕЙ</span></h1>
 <p>Покупайте в Лавке, открывайте новые бренды на Витрине и выбирайте услуги для своего бизнеса.</p>
 <div class="flylinks">${btn('guide','Выбрать услуги','primary')}<a class="to-world" href="#world"><span class="world-faces">${asset('duo.png','Тучка и Тучинский')}</span>Новый мир ${ic('up',17)}</a></div>
 </div>
 <tucha-flight>
 <div class="air-model" tabindex="0" role="group" aria-label="Тучка за штурвалом самолёта ТУЧИ. Поверните самолёт пальцем, мышью или стрелками на клавиатуре.">${asset('flight.webp','Тучка за штурвалом самолёта с посылками','air-poster')}</div>
 <div class="air-buttons">
 <button type="button" class="turn" data-turn aria-label="Повернуть самолёт" title="Повернуть самолёт"><svg width="35" height="22" viewBox="0 0 37 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 18C7 18 2 14 2 11Q2 4 18 4Q35 4 35 11C35 13 32 15 28 16M14 14l5 4-5 3"/></svg>360°</button>
 <button type="button" class="flypause" data-pausefly aria-label="Приостановить анимацию"><svg width="17" height="17" viewBox="0 0 20 20" fill="currentColor"><path class="pp" d="M5 3h3.5v14H5zM12 3h3.5v14H12z"/><path class="pl" d="M5 2L17 10 5 18Z"/></svg></button>
 </div>
 </tucha-flight>${controls}</div>`
}
function hero(){
 if(slide===0)return flightHome();

 const [tag,title,body,ctas,img,alt]=slideData[slide];
 return `<div class="hero slide-${slide}" aria-roledescription="Карусель" aria-label="Знакомство с ТУЧЕЙ">
 <div class="sky" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
 <div class="scene">
 <svg class="orbit" aria-hidden="true" viewBox="0 0 680 500" fill="none"><path d="M52 302C9 284 15 228 74 226C125 224 80 301 47 233C20 175 114 87 283 91S584 222 586 124C587 60 523 95 566 118Q598 133 635 64" stroke="#fff" stroke-width="3" stroke-dasharray="7 9" stroke-linecap="round"/><g transform="translate(592 34) rotate(-17 40 31)"><path fill="#f59618" d="M0 19 77 0 31 37 21 55 18 32Z"/><path fill="#d6700a" d="M18 32 77 0 29 39 21 55Z"/><path fill="#ffb940" d="M77 0 56 60 25 36Z"/></g></svg>
 ${asset(img,alt,'hero-img')}</div>
 <div class="heroText"><div class="tagline"><span></span>${tag}</div><h1>${title}</h1><p>${body}</p><div class="btns">${ctas}</div></div>
 <div class="slides">${ib('prev','Предыдущий сюжет','left')}${slideData.map((s,i)=>`<button aria-label="${s[0]}" aria-pressed="${slide===i}" data-act="slide:${i}"><i></i></button>`).join('')}${ib('next','Следующий сюжет','right')}</div></div>`
}
function introPage(){
 return `<div id="hero" aria-live="polite">${hero()}</div>
 <nav aria-label="Основные направления" class="quick">${tiles(['showcase','shop','station','storage'])}</nav>
 <section>${sectionTop('Сейчас на Витрине','showcase','Все товары')}<div class="products featured">${[3,1,5,2].map(n=>card(n,'showcase')).join('')}</div><p class="note">Примеры товаров. Заказ и оплату принимает продавец.</p></section>
 <section class="builder-banner"><div>${chip('ТУЧА Архитектура')}<h2>Что поручить ТУЧЕ?</h2><p>Выберите нужные услуги и объедините их в одной заявке — от приёмки партии до доставки.</p>
 ${btn('builder','Собрать решение','warm')}</div><div class="islands">${['sklad','masterskaya','gruzovik'].map(f=>asset(f+'.webp')).join('')}</div></section>
 <section class="location"><div class="placePhoto">${asset('front.jpg','Витрина и зона отдыха на Нижней Масловке')}</div><div>${chip('Уже открыта')}<h2>ТУЧА ${station}</h2><p>Заберите заказ, посмотрите товары на Витрине или поиграйте на PlayStation. Во втором зале поможем разобраться с вашей задачей.</p>${addressLine()}<div class="btns">${btn('station','Что внутри')}${mapButton('pale')}</div></div></section>
 ${storageBand()}${faqBlock()}`
}
let heroTouch=null;
document.addEventListener('touchstart',event=>{
 heroTouch=event.touches.length===1 && event.target.closest('#hero') && !event.target.closest('button,a,tucha-flight') ? event.touches[0] : null;
},{passive:true});
document.addEventListener('touchcancel',()=>{heroTouch=null},{passive:true});
document.addEventListener('touchend',event=>{
 const from=heroTouch;
 heroTouch=null;
 if(!from||!event.target.closest('#hero'))return;
 const dest=event.changedTouches[0], dx=dest.clientX-from.clientX, dy=dest.clientY-from.clientY;
 if(Math.abs(dx)>48&&Math.abs(dx)>1.5*Math.abs(dy)){
  const step=dx<0?1:-1;
  slide=(slide+step+slideData.length)%slideData.length;
  const panel=$('#hero');
  panel.innerHTML=hero();
  applyBrand(panel)
 }
},{passive:true});
document.addEventListener('keydown',event=>{
 if(!event.target.closest('#hero .slides')||event.altKey||event.metaKey||!['ArrowRight','ArrowLeft'].includes(event.key))return;
 event.preventDefault();
 const dir=event.key==='ArrowRight'?'next':'prev';
 document.querySelector('#hero [data-act="'+dir+'"]').click();
 document.querySelector('#hero [aria-pressed=true]').focus({preventScroll:true})
});
