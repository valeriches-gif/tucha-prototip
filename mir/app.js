"use strict";
let page='home',part='',id='';
const choices={storage:['Хранить товар','Приёмка и учёт в Депо','sklad.webp'],workshop:['Подготовить заказы','Пересчёт, маркировка и упаковка','masterskaya.webp'],showcase:['Показать товар','Витрина в зале и на сайте','vitrina.webp'],delivery:['Доставить груз','Платная доставка по адресу','gruzovik.webp'],portal:['Забрать в Москве','Самовывоз небольшого заказа','portal.webp'],house:['Оставить вещи','Хранение для частных клиентов','yaschik.webp']};
const journeysReady=[
 ['Поставка на маркетплейс',['storage','workshop','delivery']],
 ['Из Депо на СтаNцию',['storage','portal']],
 ['Вещи на хранение',['house']],
 ['Продвижение товара',['showcase']]
];
function builder(){
 return trail('Подбор услуг','services')+headerBlock('Что вы хотите сделать?','Выберите готовый вариант или отметьте услуги по одной. Состав заявки можно менять.')+
 `<div class="presets" role="group" aria-label="Готовые варианты">${journeysReady.map(([name,keys],i)=>`<button data-act="preset:${i}" aria-pressed="${keys.join()===memory.services.join()}">${name} ${ic('right',16)}</button>`).join('')}</div>
 <div class="two-col"><div class="choose">${Object.entries(choices).map(([k,[t,desc]])=>`<button type="button" aria-pressed="${memory.services.includes(k)}" data-act="choose:${k}"><strong>${t}</strong><span>${desc}</span><b>${ic('check',16)}</b></button>`).join('')}</div>
 <aside class="summary"><h3>Ваша заявка</h3><div id="selection" aria-live="polite">${selection()}</div></aside></div>`
}
function updateBundle(){
 persist();
 $$('.presets button').forEach((el,i)=>el.setAttribute('aria-pressed',journeysReady[i][1].join()===memory.services.join()));
 $$('.choose button').forEach(el=>el.setAttribute('aria-pressed',String(memory.services.includes(el.dataset.act.split(':')[1]))));
 $('#selection').innerHTML=selection()
}
function selection(){
 const rows=memory.services;
 if(!rows.length)return '<p>Здесь появятся выбранные услуги. Откройте любую из них, чтобы узнать условия.</p>';
 return `<div class="route">${rows.map(k=>`<a href="#${k}">ТУЧА ${titles[k]} ${ic('up',17)}</a>`).join('')}</div><label>Что для вас важнее?<select id="priority">${['Обсудить со специалистом','Сроки','Стоимость','Удобство получения'].map(t=>`<option ${memory.priority===t?'selected':''}>${t}</option>`).join('')}</select></label>${action('plan','Составить заявку')}${action('resetplan','Сбросить выбор','plain','')}`
}
function calc(){return `<b>от ${(memory.days*memory.units*16.42).toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2})} ₽</b><p>${num(memory.units)} палл. × ${memory.days} сут. × 16,42 ₽</p>`}
function pricePage(){return trail('Стоимость хранения','storage')+headerBlock('Стоимость хранения','От 16,42 ₽ за паллето-место в сутки с НДС. Предварительный расчёт по базовой ставке из макета сайта.')+
 `<div class="two-col"><div class="pad ice">${[['units','Паллето-мест',500],['days','Срок в днях',365]].map(([k,n,m])=>`<div class="slider"><label for="${k}">${n}<output id="${k}Out">${memory[k]}</output></label><input id="${k}" type="range" min="1" max="${m}" value="${memory[k]}"></div>`).join('')}</div>
 <aside class="summary"><h3>За весь период</h3><div id="calc">${calc()}</div>${action('estimate','Уточнить стоимость')}</aside></div>
 <div class="line-cta"><p>Точный тариф зависит от груза и условий договора. Приёмку, обработку и доставку согласуем отдельно. Скидки в расчёт не включены.</p>${btn('offers','Смотреть акции','pale')}</div>`}
const modal=$('#modal');
function openDialog(title,content){
 if(!modal.open)modal.showModal();
 modal.innerHTML=`<div class="modTop"><h2 id="modalName">${title}</h2>${ib('close','Закрыть','close')}</div>${content}`;modal.scrollTop=0;document.body.classList.add('locked');
 (modal.querySelector('input,textarea')||modal.querySelector('button'))?.focus({preventScroll:true})
}
modal.addEventListener('close',()=>document.body.classList.remove('locked'));
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
function stopMenu(){
 if($('#mega'))$('#mega').hidden=true;
 $('.navToggle')?.setAttribute('aria-expanded','false')
}
const searchItems=Object.keys(titles).filter(k=>!['product','done','checkout','home'].includes(k)).map(k=>[k,(services[k]?titles[k]+' · '+services[k][1]:titles[k]),services[k]?.[3]||'']).concat(products.map(p=>['product/showcase/'+p.id,p.name+' · Витрина',p.cat]),products.map(p=>['product/shop/'+p.id,p.name+' · Лавка',p.cat]));
function searchResults(q=''){
 const val=norm(q);const rows=val?searchItems.filter(([,a,b])=>norm(a+' '+b).includes(val)):searchItems.slice(0,7);
 return rows.map(([k,a])=>`<a href="#${k}">${a}${ic('right',19)}</a>`).join('')||'<p>Попробуйте другой запрос, например «хранение».</p>'
}
function searchSite(){openDialog('Поиск по сайту',`<label class="find">${ic('search')}<input type="search" id="siteSearch" aria-label="Поиск по сайту" placeholder="Услуга или товар"></label><div class="searchResults">${searchResults()}</div>`)}
const input=(name,t,p,kind='text',req=true)=>`<label>${t}<input name="${name}" type="${kind}" placeholder="${p}" maxlength="130" ${req?'required':''}></label>`;
const area=(t,p)=>`<label>${t}<textarea name="info" rows="3" maxlength="800" placeholder="${p}" required></textarea></label>`;
const demoNote='<p class="note">Макет формы. Используйте вымышленные контакты. Сайт не отправляет их и не сохраняет в кабинете.</p>';
function form(title,prompt,context='',placeholder='Коротко расскажите о задаче'){
 openDialog(title,`<form id="requestForm" data-title="${h(title)}" data-context="${h(context)}">${context?`<div class="context">${h(context)}</div>`:''}${area(prompt,placeholder)}${input('contact','Как с вами связаться','Телефон или почта')}${demoNote}<button class="btn primary">Проверить заявку ${ic('right',19)}</button></form>`)
}
function brandform(){
 openDialog('Разместить товар',`<form id="brandForm">
 ${input('item','Название товара','Например, керамическая чашка')+input('url','Ссылка на товар','https://example.com/','url')+area('Короткое описание','Чем интересен товар? Есть ли образец для зала?')+input('contact','Контакт для связи','Телефон или почта')}
 <label>Как работать с обращениями<select name="mode"><option>Передавать контакты с согласия покупателя</option><option>Консультировать по материалам бренда</option></select></label>
 ${demoNote}<button class="btn primary">Посмотреть карточку ${ic('right',19)}</button></form>`)
}
let draft=null,request=null;
function previewDraft(o,old=false){
 openDialog('Карточка бренда',`<h3>${h(o.name)}</h3><p class="pre">${h(o.desc)}</p><p>${h(o.mode)}</p>${o.url?`<p>${h(o.url)}</p>`:''}<p class="note">Пример размещения. Заказ и оплату принимает продавец.</p><div class="btns">${old?btn('showcase','На Витрину'):action('savedraft','Сохранить черновик')+action('edit','Изменить','pale','')}</div>`)
}
let savedForm=null;
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target,x=Object.fromEntries(new FormData(f));
 if(Object.values(x).some(v=>!v.trim())){toast('Заполните все поля');return}
 savedForm={title:$('#modalName').textContent,form:f};
 if(f.id==='brandForm'){
  if(!/^https?:\/\//i.test(x.url)){toast('Укажите ссылку с https:// или http://');return}
  draft={name:x.item,mode:x.mode,desc:x.info,url:x.url};previewDraft(draft)
 }else{
  request={title:f.dataset.title,summary:f.dataset.context||'Обращение в ТУЧУ'};
  openDialog('Проверьте заявку',`<h3>${h(request.title)}</h3><p>${h(request.summary)}</p><p class="pre">${h(x.info)}</p><p>${h(x.contact)}</p><p class="note">В демоверсии в кабинете останется только тема обращения. Текст и контакт не сохраняются.</p><div class="btns">${action('saverequest','Сохранить пример')+action('edit','Изменить','pale','')}</div>`)
 }
});
function addToCart(n,qty=1){memory.cart[n]=Math.min(99,(memory.cart[n]||0)+qty);persist()}
function updateCart(){persist();render(false)}
function jump(path){if(location.hash==='#'+path)render();else location.hash=path}
document.addEventListener('click',e=>{
 const a=e.target.closest('a'),b=e.target.closest('[data-act]');
 if(!e.target.closest('#header'))stopMenu();
 if(a?.getAttribute('href')?.startsWith('#')&&!a.classList.contains('skip')){
  if(modal.open)modal.close();stopMenu();
  if(location.hash===a.getAttribute('href')){e.preventDefault();render()}
 }
 if(!b)return;
 const [key,x,y]=b.dataset.act.split(':'),n=Number(x);
 if(key!=='menu')stopMenu();
 switch(key){
  case 'menu': $('#mega').hidden=!$('#mega').hidden;$('.navToggle').setAttribute('aria-expanded',!$('#mega').hidden);break;
  case 'top':window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});break;
  case 'close':modal.close();break;
  case 'search':searchSite();break;
  case 'next':case 'prev':case 'slide':{
   slide=key==='slide'?n:(slide+(key==='next'?1:slideData.length-1))%slideData.length;
   $('#hero').innerHTML=hero();applyBrand($('#hero'));if(e.detail===0)$('#hero button[data-act="'+b.dataset.act+'"]')?.focus();break}
  case 'filter':query[page].cat=x;$$('#filters button').forEach(el=>el.setAttribute('aria-pressed',el===b));$('#results').innerHTML=results(page);break;
  case 'resetfilter':query[page]={q:'',cat:'Все',sort:'std'};render(false);break;
  case 'fav':{
   let set=new Set(memory.fav);if(set.has(n))set.delete(n);else set.add(n);memory.fav=[...set];persist();
   if(page==='favorites')render(false);else b.outerHTML=heart(getPr(n),y);
   toast(set.has(n)?'Добавлено в избранное':'Удалено из избранного');break}
  case 'add':addToCart(n);toast(getPr(n).name+' · В корзине '+memory.cart[n]+' шт.');break;
  case 'less':case 'delete':case 'more':
   if(key==='more')addToCart(n);else if(key==='delete'||memory.cart[n]<=1)delete memory.cart[n];else memory.cart[n]--;
   updateCart();break;
  case 'finish':{
   if(!countCart())break;memory.orders.unshift({id:1001+memory.orders.length,items:cartRows().map(p=>({id:p.id,n:p.n})),sum:total()});memory.cart={};persist();jump('done');break}
  case 'replay':memory.orders[n].items.forEach(p=>addToCart(p.id,p.n));jump('cart');break;
  case 'preset':memory.services=[...journeysReady[n][1]];updateBundle();break;
  case 'choose':{
   if(memory.services.includes(x))memory.services=memory.services.filter(s=>s!==x);else memory.services.push(x);
   updateBundle();break}
  case 'resetplan':memory.services=[];memory.priority='';persist();render(false);break;
  case 'contact':form('Задать вопрос','Чем можем помочь?');break;
  case 'plan':form('Мой набор услуг','Детали задачи',memory.services.map(k=>titles[k]).join(' + ')+' · '+$('#priority').value);break;
  case 'estimate':form('Расчёт хранения','Что планируете хранить?',memory.units+' палл. × '+memory.days+' сут.');break;
  case 'deal':form(deals[n][1],'Сколько паллет и на какой срок?',deals[n][0]);break;
  case 'request':form('ТУЧА '+titles[x],({pause:'На какой день и час хотите записаться?',wish:'Какую задачу нужно решить?',portal:'Какие товары и сколько?',delivery:'Маршрут, дата, вес и размеры груза',storage:'Что, сколько и на какой срок?',house:'Какие вещи и на какой срок?'})[x]||'Расскажите о задаче',services[x][1],x==='delivery'?'Откуда, куда, когда. Уточните количество мест и погрузку.':'Опишите ваш запрос');break;
  case 'seller':form('Вопрос продавцу','Что вы хотите уточнить?',getPr(n).name+' · Связь через ТУЧУ','Например, какие цвета есть в наличии?');break;
  case 'brandform':brandform();break;
  case 'edit':if(savedForm){openDialog(savedForm.title,'');modal.append(savedForm.form)}break;
  case 'showdraft':previewDraft(memory.drafts[n],true);break;
  case 'saverequest':case 'savedraft':{
   const isDraft=key==='savedraft';if(isDraft){const {name,desc,mode}=draft;memory.drafts.unshift({name,desc,mode})}else memory.requests.unshift(request);
   persist();savedForm=draft=request=null;modal.close();jump('account/'+(isDraft||page==='builder'||page==='price'||part==='business'?'business':'buyer'));toast('Пример сохранён в этом браузере');break}
  case 'clear':openDialog('Очистить макет?','<p>Из этого браузера будут удалены пробные заказы, корзина, выбор услуг, избранное и черновики макета.</p><div class="btns">'+action('clearok','Очистить')+action('close','Отмена','pale','')+'</div>');break;
  case 'clearok':memory={cart:{},fav:[],services:[],orders:[],drafts:[],requests:[],mode:'simple',units:3,days:30};persist();modal.close();render();break;
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')stopMenu()});
document.addEventListener('input',e=>{
 const {id,value}=e.target;
 if(id==='find'||id==='sort'){query[page][id==='find'?'q':'sort']=value;$('#results').innerHTML=results(page)}
 if(id==='siteSearch')$('.searchResults').innerHTML=searchResults(value);
 if(id==='units'||id==='days'){memory[id]=+value;$('#'+id+'Out').textContent=value;$('#calc').innerHTML=calc();persist()}
 if(id==='priority'){memory.priority=value;persist()}
});
function render(reset=true){
 if(modal.open)modal.close();stopMenu();
 [page,part,id]=location.hash.slice(1).split('/');
 if(!Object.hasOwn(titles,page))page='home';
 if(page==='product')part=part==='shop'?'shop':'showcase';
 document.body.dataset.view=page;
 delete document.body.dataset.cover;
 if(page==='guide')document.body.dataset.cover='map';
 if(page==='home'&&reset)slide=0;
 if(page==='station')document.body.dataset.cover='station';
 $('meta[name=theme-color]').content=document.body.dataset.cover?'#102844':'#ffffff';
 const screens={home:introPage,guide:guidePage,services:listServices,showcase:()=>catalog('showcase'),shop:()=>catalog('shop'),world:()=>trail('Новый мир')+window.worldView(),builder,about,station:stationPage,product:()=>product(part,id),account:accountPage,cart:()=>cartPage(),checkout:()=>cartPage(true),brand:marketplace,done,price:pricePage,favorites:favs};
 let html=screens[page]?screens[page]():services[page]?detail(page):infoPage(page);
 renderHeader(page==='product'?part:page);
 $('#content').innerHTML=`<div class="wrap page ${reset?'enter':''} p-${page}">${html}</div>`;
 applyBrand($('#content'));applyBrand($('#header'));
 document.title=(page==='home'?titles.home:(page==='product'?getPr(id).name:titles[page])+' — ТУЧА');
 if(reset){window.scrollTo(0,0);$('#content').focus({preventScroll:true})}
}
window.addEventListener('hashchange',()=>render());
renderFooter();applyBrand($('#footer'));render();
