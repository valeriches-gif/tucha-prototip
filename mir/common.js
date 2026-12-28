"use strict";
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const shapes={
 right:'M4 12h16m-7-7 7 7-7 7', left:'M20 12H4m7 7-7-7 7-7', up:'M6 18 18 6M6 6h12v12', down:'m6 9 6 6 6-6',chev:'m9 6 6 6-6 6',
 menu:'M3 6h18M3 12h18M3 18h18',close:'M6 6l12 12M6 18 18 6',
 check:'m4 12 5 5L20 6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4.6 21a7.4 6 0 0 1 14.8 0',
 cart:'M2 4h3l2.4 11h11.5l2.5-8H6.5M10 19.5a1 1 0 1 1-2 0 1 1 0 1 1 2 0m9 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 heart:'M12 21S2 14.5 2 8.5a5.5 5.5 0 0 1 10-3.1A5.5 5.5 0 0 1 22 8.5C22 14.5 12 21 12 21Z',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17',
 game:'M5 7c1-3 5-1 7-1s6-2 7 1c1 2 4 10 2 12s-5-3-7-3h-4c-2 0-5 5-7 3S4 9 5 7ZM6 11h4m-2-2v4m7-1h.1m2.4-2h.1',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
 mail:'M3 5h18v14H3zM3 6l9 7 9-7',
 phone:'M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 3-4 2C10 19 5 14 3 7Q2 3 5 3Z',
 box:'M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2ZM2.5 7l9.5 5 9.5-5M12 12v10M7 4.7l9.5 5',
 sun:'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
 file:'M5 2h10l4 4v16H5ZM9 11h6m-6 4h6M14 2v5h5',
 trash:'M3 6h18m-15 0 1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6M12 7h.01',
 tag:'M3 3h8l10 10-8 8L3 11zM8 8h.1',
 sliders:'M3 7h5m5 0h8M3 17h10m5 0h3M8 4h5v6H8zM13 14h5v6h-5z'
};
const ic=(k,s=22)=>`<svg aria-hidden="true" class="ico ico-${k}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${shapes[k]}"/></svg>`;
const h=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const asset=(file,alt='',cls='')=>`<img src="assets/${file}" alt="${h(alt)}" class="${cls}">`;
const station=`<span class="station" aria-label="Станция">Ста<svg aria-hidden="true" viewBox="0 0 44 66"><path fill="#f49216" d="M1 0 21 23 32 15 44 66 23 40 12 49Z"/></svg>ция</span>`;
function applyBrand(el){
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
 const nodes=[];
 while(walker.nextNode()){const n=walker.currentNode;if(n.data.includes('СтаNци')&&!n.parentElement.closest('button.wm-island, .wm-details,select,textarea,.record'))nodes.push(n)}
 for(const node of nodes){
 const box=document.createElement('span');
 box.innerHTML=h(node.data).replace(/СтаNци([яиюе])([.,!?)…]*)/g,(m,c,mark)=>station.replace('Станция','Станци'+c).replace('>ция</span>','>ци'+c+mark+'</span>').replace('class="station"','class="station inlineBrand"'));
 node.replaceWith(...box.childNodes)
 }
}
const moscow='Москва, Нижняя Масловка, 5', address='Химки, д. Подолино, Промышленная зона, 2Б';
const mapURL='https://yandex.ru/maps/org/tucha_stantsiya/205233818458/';
const mapButton=(c='primary')=>`<a class="btn ${c}" href="${mapURL}" target="_blank" rel="noopener">На карте ${ic('up',19)}</a>`;
const btn=(to,label,c='primary',ico='right')=>`<a href="#${to}" class="btn ${c}">${label}${ico?ic(ico,19):''}</a>`;
const action=(a,label,c='primary',ico='right')=>`<button type="button" class="btn ${c}" data-act="${a}">${label}${ico?ic(ico,19):''}</button>`;
const ib=(a,label,i,c='')=>`<button class="round ${c}" type="button" data-act="${a}" title="${h(label)}" aria-label="${h(label)}">${ic(i)}</button>`;
const trail=(t,parent)=>`<nav class="crumb" aria-label="Навигация"><a href="#home">Главная</a>${ic('chev',14)}${parent?`<a href="#${parent}">${titles[parent]}</a>${ic('chev',14)}`:''}<span>${h(t)}</span></nav>`;
const headerBlock=(t,desc='',cta='')=>`<div class="headrow"><div><h1>${t}</h1>${desc?`<p class="lead">${desc}</p>`:''}</div>${cta}</div>`;
const sectionTop=(t,to='',label='Все услуги')=>`<div class="section-top"><h2>${t}</h2>${to?`<a href="#${to}" class="link">${label} ${ic('right',19)}</a>`:''}</div>`;
const faq=rows=>`<div class="faq">${rows.map(([t,p])=>`<details><summary>${t}${ic('plus')}</summary><p>${p}</p></details>`).join('')}</div>`;
const num=n=>Number(n).toLocaleString('ru-RU'), rub=n=>num(n)+' ₽';
const titles={guide:'Подбор по задаче',home:'ТУЧА — Мировая Лавка', services:'Услуги',showcase:'Витрина',shop:'Лавка',station:'СтаNция',storage:'Депо',house:'Дом',workshop:'Мастерская',delivery:'Телепорт',portal:'Портал',pause:'Пауза',wish:'Желаний',border:'Рубеж', offers:'Акции',world:'Новый мир',builder:'Архитектура',about:'О ТУЧЕ',contacts:'Контакты',brand:'Размещение товара',product:'Карточка товара',cart:'Корзина',checkout:'Оформление заказа',done:'Заказ в Лавке',account:'Личный кабинет',favorites:'Избранное',help:'Вопросы и ответы',price:'Стоимость хранения'};
const saveKey='tucha.site.preview.28-12.v1';
let memory={cart:{},fav:[],services:[],orders:[],drafts:[],requests:[],mode:'simple',units:3,days:30};
try{Object.assign(memory,JSON.parse(localStorage.getItem(saveKey)||'{}'))}catch{}
const countCart=()=>Object.values(memory.cart).reduce((a,b)=>a+b,0);
function persist(){
 try{localStorage.setItem(saveKey,JSON.stringify(memory))}catch{}
 $$('[data-counter]').forEach(n=>{const val=n.dataset.counter==='fav'?memory.fav.length:countCart();n.hidden=!val;n.textContent=val})
}
let timer;
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('visible'),2600)}
const phone=(st=false)=>st?'tel:+79995544838':'tel:+79296340988';
const phoneText=(st=false)=>st?'+7 (999) 554-48-38':'+7 (929) 634-09-88';
const telLink=(st=false)=>`<a class="ph" href="${phone(st)}">${phoneText(st)}</a>`;
const logo=()=>`<a href="#home" class="logo" aria-label="ТУЧА Мировая Лавка — главная">${asset(document.body.dataset.cover?'wlogo.svg':'logo.png','ТУЧА Мировая Лавка')}</a>`;
const navItems=[['showcase','Витрина'],['shop','Лавка'],['station',station],['offers','Акции'],['contacts','Контакты']];
const menuGroups=[['Для бизнеса',['storage','workshop','delivery','border','price']],['На СтаNции',['station','portal','house','pause','wish']],['Товары',['showcase','brand','shop']],['Мир ТУЧИ',['guide','about','builder','world','help']]];
const names={storage:'Хранение в Депо',workshop:'Упаковка и сборка',delivery:'Доставка',border:'Таможенные услуги',price:'Стоимость хранения',house:'Хранение вещей',pause:'Отдых и игры',portal:'Получение заказов',station:station,wish:'Помощь в решении задач',builder:'Собрать услуги',brand:'Разместить товар',showcase:'ТУЧА Витрина',shop:'ТУЧА Лавка',world:'Карта мира ТУЧИ'};
const menuCols=()=>menuGroups.map(([t,g])=>`<div><strong>${t.replace('СтаNция',station)}</strong>${g.map(k=>`<a href="#${k}">${names[k]||titles[k]}</a>`).join('')}</div>`).join('');
function renderHeader(key){
 $('#header').innerHTML=`<div class="wrap bar">${logo()}
 <button type="button" data-act="menu" class="navToggle" aria-expanded="false" aria-controls="mega">${ic('grid',19)}<span>Услуги</span>${ic('down',15)}</button>
 <nav class="desktop">${navItems.map(([k,t])=>`<a ${k===key?'aria-current="page"':''} href="#${k}">${t}</a>`).join('')}</nav>
 <div class="actions">${ib('search','Поиск по сайту','search','bare')}
 <a class="round bare mark headFav" href="#favorites" aria-label="Избранное">${ic('heart')}<i data-counter="fav" hidden></i></a>
 <a href="#cart" class="round bare mark" aria-label="Корзина">${ic('cart')}<i data-counter="cart" hidden></i></a>
 <a href="#account" class="profile" aria-label="Личный кабинет">${ic('user',20)}<span>Кабинет</span></a>
 ${ib('menu','Меню','menu','mobileMenu bare')}</div></div>
 <div id="mega" hidden><div class="wrap panel"><div class="section-top"><a class="link" href="#services">Все услуги ${ic('right',19)}</a>${ib('menu','Закрыть меню','close')}</div><div class="cols">${menuCols()}<div class="mobnav"><strong>Ещё</strong><a href="#offers">Акции</a><a href="#favorites">Избранное</a><a href="#contacts">Контакты</a></div></div></div></div>`;persist()
}
function renderFooter(){
 $('#footer').innerHTML=`<div class="wrap"><div class="foothead"><a href="#home" aria-label="Главная">${asset('wlogo.svg','ТУЧА — Мировая Лавка')}</a><div><h2>Обсудим вашу задачу?</h2><p>Соберите услуги или расскажите, что вам нужно.</p></div>${action('contact','Задать вопрос','warm')}</div>
 <nav class="cols">${menuCols()}</nav>
 <div class="end">${telLink()}<a href="mailto:info@tucha-ml.ru">info@tucha-ml.ru</a><a href="#contacts">Контакты</a><a href="#offers">Акции</a><button type="button" data-act="top">Наверх ↑</button></div><div class="note">ТУЧА — Мировая Лавка · Интерактивный макет. Товары и цены в Лавке показаны для примера. Формы работают локально, без отправки данных.</div></div>`
}
