"use strict";
const raysInfo=[
 ['pause','Поиграй в','GTA 6','Игры на PlayStation','game'],
 ['pickup','Заказы с маркетплейсов','в одном месте','Соберём из разных ПВЗ','box'],
 ['keep','Ответственное','хранение','От личных вещей до крупных партий товаров','stock'],
 ['wish','ТУЧА','Желаний','Помощь в решении задач','lamp']
];
const rayIcons={
 game:'M10 14C6 15 3 26 3 34c0 8 6 8 10 3l5-6h12l5 6c5 6 11 4 10-4-1-8-4-18-8-19-4-2-9 1-13 1s-10-3-14-1ZM11 23h9m-4.5-4.5v9M30 25h.3M36 21h.3',
 box:'M24 3 4 13v22l20 10 20-10V13L24 3ZM4 13l20 10 20-10M24 23v22m-10-37 20 10v9',
 stock:'M4 43V16L24 5l20 11v27H4Zm7 0V22h26v21M11 28h26M11 34h26',
 lamp:'M9 27c0-9 8-3 15-3 8 0 11-6 21-5-7 2-8 16-23 16-6 0-13-4-13-8Zm1 3C0 30 1 19 7 20q4 0 5 4m3-4q6-8 13 0m-6-4v-3m-2 22-4 5h12l-4-5M34 10l2-5 2 5 5 2-5 2-2 4-2-4-5-2Z'
};
const rayIcon=key=>`<svg aria-hidden="true" viewBox="0 0 48 48" width="46" height="46"><path d="${rayIcons[key]}" stroke="currentColor" fill="none" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
function rays(){
 return `<div class="rays">
 <div class="ray-cloud">${asset('cloud.png','Облако ТУЧИ')}</div>
 ${raysInfo.map(([key,one,two,info,icon],i)=>`<a class="ray ray${i}" href="#${key}"><span class="beam"></span>${rayIcon(icon)}<strong>${one}<br><span>${two}</span></strong><small>${info}</small></a>`).join('')}
 </div>`
}
function rayPage(){
 if(page==='rays')return trail('Услуги на СтаNции','station')+rays()+`<div class="line-cta"><div>${ic('pin')}<strong>${moscow}</strong></div>${btn('station','О СтаNции')}</div>`;
 if(page==='keep')return trail('Ответственное хранение')+headerBlock('Что нужно сохранить?','Для вещей и для партий товаров действуют разные условия приёмки.')+`<div class="duet"><article class="peach"><h2>Личные вещи</h2><p>В ТУЧА Доме принимаем вещи по местам. Одна закрытая коробка считается одним местом.</p>${btn('house','Посмотреть условия')}</article><article class="ice"><h2>Партии товаров</h2><p>В Хранилище в Депо принимаем товар на ответственное хранение, проверяем и ведём учёт.</p>${btn('storage','Услуги Депо')}</article></div>`;
 return trail('Заказы с маркетплейсов','station')+`<div class="split ice"><div>${chip('Получение в одном месте')}<h1>Заказы из разных ПВЗ</h1><p class="lead">Хотите забрать все посылки за один раз? Сообщите, в каких пунктах выдачи они находятся. Уточним, сможем ли мы собрать их для вас, и согласуем условия до поездки.</p><div class="btns">${action('collect','Обсудить сбор заказов')+btn('station','Куда прийти','white','pin')}</div></div>${sidePic('receive.gif','Получение заказа')}</div><div class="line-cta"><p>Для обращения достаточно адресов пунктов и количества посылок. Не передавайте коды получения и данные аккаунта в форме.</p>${telLink(true)}</div>`
}
Object.assign(titles,{rays:'Услуги на СтаNции',pickup:'Заказы с маркетплейсов',keep:'Ответственное хранение'});
menuGroups[1][1].splice(1,0,'rays','pickup');
names.rays='Облако услуг';names.pickup='Сбор заказов из ПВЗ';
function applyBrand(el){
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
 const nodes=[];
 while(walker.nextNode()){const n=walker.currentNode;if(n.data.includes('СтаNци')&&!n.parentElement.closest('button.wm-island, .wm-details,select,textarea,.record'))nodes.push(n)}
 for(const node of nodes){
 const box=document.createElement('span');
 box.innerHTML=h(node.data).replace(/СтаNци([яиюе])/g,(m,c)=>station.replace('Станция','Станци'+c).replace('>ция</span>','>ци'+c+'</span>').replace('class="station"','class="station inlineBrand"'));
 node.replaceWith(...box.childNodes)
 }
}
