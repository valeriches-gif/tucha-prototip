"use strict";
const products=[
 [1,'Пара керамических чашек','Посуда',1290,'Голубая и молочная чашки с блюдцами в тон. Для медленного завтрака и короткого перерыва на кофе.','Керамика','2 чашки и 2 блюдца','280 мл'],
 [2,'Набор полотенец','Текстиль',1890,'Два мягких махровых полотенца для ванной. Хлопковые петли хорошо впитывают влагу.','Хлопок','2 полотенца','50 × 90 см'],
 [3,'Настольная лампа','Свет',2490,'Яркий оранжевый акцент для рабочего стола. Подвижный плафон позволяет направить свет на книгу или тетрадь.','Металл','1 лампа','Высота 38 см'],
 [4,'Коробки для хранения','Для дома',850,'Пара коробок с крышками и широкими ручками для хранения мелочей на открытых полках.','Картон','2 коробки','30 × 20 × 14 см'],
 [5,'Хлопковый шопер','Аксессуары',790,'Лёгкая сумка с длинными ручками. Складывается и помещается в небольшой рюкзак.','Хлопок','1 сумка','38 × 42 см'],
 [6,'Футболка тёмно-синяя','Текстиль',1490,'Однотонная футболка прямого кроя с круглой горловиной. Мягкое хлопковое полотно.','Хлопок','1 футболка','Размер M']
].map(([id,name,cat,price,desc,material,qty,size])=>({id,name,cat,price,desc,material,qty,size,img:'product'+id+'.png'}));
const getPr=id=>products.find(p=>p.id===Number(id))||products[0];
function heart(p,mode){
 const saved=memory.fav.includes(p.id);
 return `<button type="button" aria-label="${saved?'Убрать из избранного':'В избранное'} · ${p.name}" aria-pressed="${saved}" data-act="fav:${p.id}:${mode}" class="round love">${ic('heart',20)}</button>`
}
function card(n,mode){
 const p=getPr(n),buy=mode==='shop',url='#product/'+mode+'/'+p.id;
 return `<article class="card"><a href="${url}" class="product-img">${asset(p.img,p.name)}</a>${heart(p,mode)}
 <div class="cardCopy"><small>${p.cat}</small><a class="prd-name" href="${url}">${p.name}</a>${buy?`<div class="buyRow"><strong>${rub(p.price)}</strong>${ib('add:'+p.id,'В корзину · '+p.name,'plus','add')}</div>`:`<a class="link" href="${url}">О товаре ${ic('right',17)}</a>`}</div></article>`
}
const query={shop:{q:'',cat:'Все',sort:'std'},showcase:{q:'',cat:'Все',sort:'std'}};
const categories=['Все',...new Set(products.map(p=>p.cat))];
const empty=(title,text,target,label='Перейти в Лавку')=>`<div class="empty"><h2>${title}</h2><p>${text}</p>${btn(target,label)}</div>`;

// The order of the spread stays independent of sorting in the catalogue.
const shopSpread=[
 [3,'Настольная','лампа'],
 [1,'Пара чашек','из керамики'],
 [2,'Набор','полотенец'],
 [4,'Коробки','для хранения'],
 [5,'Хлопковый','шопер'],
 [6,'Футболка','тёмно-синяя']
];
let shopIndex=0;
const shopNumber=n=>String(n).padStart(2,'0');
const shopMark=word=>`<h1 class="shopMark">ТУЧА <span>${word}</span></h1>`;
function shopActions(p){
 return `<div class="shopActions">${action('add:'+p.id,'В корзину','primary','cart')}
 <button type="button" class="link" data-buy="${p.id}">Купить сразу ${ic('right',19)}</button></div>`
}
function spreadSlide(){
 const [id,first,second]=shopSpread[shopIndex],p=getPr(id);
 return `<a class="spreadPhoto spreadPhoto-${id}" href="#product/shop/${id}" aria-label="Подробнее · ${p.name}">${asset(p.img,'')}</a>
 <div class="spreadCopy">
 <h2><a href="#product/shop/${id}">${first} <em>${second}</em></a></h2>
 <p>${p.material}<span>·</span>${p.size}<span>·</span><a href="#product/shop/${id}">Подробнее ${ic('up',16)}</a></p>
 <strong>${rub(p.price)}</strong>
 ${shopActions(p)}
 </div>`
}
function shopHeader(){
 return `<div class="shopSpread" role="region" aria-roledescription="Карусель" aria-label="Товары Лавки">
 ${shopMark('Лавка')}
 <div class="spreadSlide" aria-live="polite" aria-atomic="true">${spreadSlide()}</div>
 <div class="spreadIndex" aria-hidden="true"><b>${shopNumber(shopIndex+1)}</b> <i></i> ${shopNumber(shopSpread.length)}</div>
 <div class="spreadArrows">
 <button class="round" type="button" data-shop-move="-1" aria-label="Предыдущий товар">${ic('left',25)}</button>
 <button class="round" type="button" data-shop-move="1" aria-label="Следующий товар">${ic('right',25)}</button>
 </div>
 <div class="spreadTabs" role="group" aria-label="Выбрать товар">${shopSpread.map(([id],i)=>`<button type="button" aria-pressed="${i===shopIndex}" data-shop-slide="${i}" aria-label="Показать · ${getPr(id).name}">${asset(getPr(id).img,'')}</button>`).join('')}</div>
 </div>`
}
function showShopSlide(index){
 const spread=$('.shopSpread');
 if(!spread)return;
 shopIndex=(index+shopSpread.length)%shopSpread.length;
 spread.querySelector('.spreadSlide').innerHTML=spreadSlide();
 spread.querySelector('.spreadIndex b').textContent=shopNumber(shopIndex+1);
 spread.querySelectorAll('[data-shop-slide]').forEach((el,i)=>el.setAttribute('aria-pressed',i===shopIndex))
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-shop-move],[data-shop-slide],[data-buy]');
 if(!button)return;
 const {shopMove,shopSlide,buy}=button.dataset;
 if(buy){
  if(!memory.cart[buy])addToCart(Number(buy));
  jump('checkout');
 }else showShopSlide(shopMove?shopIndex+Number(shopMove):Number(shopSlide));
});
document.addEventListener('keydown',e=>{
 if(!e.target.closest('.shopSpread')||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();
  showShopSlide(shopIndex+(e.key==='ArrowRight'?1:-1));
  $('[data-shop-slide][aria-pressed="true"]').focus({preventScroll:true})
 }
});
let shopTouch;
document.addEventListener('touchstart',e=>{
 shopTouch=e.touches.length===1&&e.target.closest('.spreadPhoto')?e.touches[0]:null
},{passive:true});
document.addEventListener('touchend',e=>{
 if(!shopTouch)return;
 const dx=e.changedTouches[0].clientX-shopTouch.clientX,dy=e.changedTouches[0].clientY-shopTouch.clientY;
 shopTouch=null;
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)showShopSlide(shopIndex+(dx>0?-1:1))
},{passive:true});

function showcaseHeader(){
 return `<div class="showroom">
 <div class="showroomText">${shopMark('Витрина')}
 <h2>Ваш товар <em>вживую</em></h2>
 <p>Покажите образец на СтаNции и расскажите о нём на сайте ТУЧИ. Покупатель увидит товар в зале и перейдёт по QR-коду прямо к вам.</p>
 <strong>Первые три месяца размещения бесплатно</strong>
 <div class="btns">${btn('brand','Разместить товар','warm')+btn('station','Где посмотреть','plain','pin')}</div></div>
 ${asset('display.jpg','Образцы керамики и деревянных досок на полках Витрины')}
 </div>
 <a href="#shop" class="toShop"><span>Хотите купить товар?</span><strong>Перейти в ТУЧА Лавку ${ic('right',27)}</strong></a>`
}
function catalog(mode){
 const buy=mode==='shop',q=query[mode];
 return trail(titles[mode])+(buy?shopHeader():showcaseHeader())+`
 <div class="catalogBar"><h2>${buy?'Все товары':'Образцы на Витрине'}</h2><div class="filters"><label class="find">${ic('search',20)}<input type="search" value="${h(q.q)}" id="find" placeholder="Поиск товаров" aria-label="Поиск товаров"></label>
 <select id="sort" aria-label="Сортировка">${[['std','По умолчанию'],['az','По названию'],...(buy?[['asc','Сначала дешевле'],['desc','Сначала дороже']]:[])].map(([v,n])=>`<option value="${v}" ${q.sort===v?'selected':''}>${n}</option>`).join('')}</select></div></div>
 <div class="pills" id="filters">${categories.map(c=>`<button type="button" data-act="filter:${c}" aria-pressed="${q.cat===c}">${c}</button>`).join('')}</div>
 <p class="note catalogNote">${buy?'В макете товары и цены приведены для примера. Оплата отключена.':'Цену и наличие уточняйте у бренда. Заказ и оплату принимает продавец.'}</p>
 <div id="results" aria-live="polite">${results(mode)}</div>
 <section class="line-cta"><div><h3>${buy?'Самовывоз в Портале':'Есть свой бренд?'}</h3><p>${buy?moscow:'Разместите образцы на СтаNции и на сайте ТУЧИ.'}</p></div>${buy?btn('portal','О Портале'):btn('brand','Условия размещения')}</section>`
}
const norm=v=>v.trim().toLowerCase().replaceAll('ё','е');
function results(mode){
 const {cat,q,sort}=query[mode];
 const list=products.filter(p=>(cat==='Все'||cat===p.cat)&&norm([p.name,p.cat,p.material,p.desc,p.size].join(' ')).includes(norm(q)));
 if(sort==='asc'||sort==='desc')list.sort((a,b)=>(a.price-b.price)*(sort==='asc'?1:-1));
 if(sort==='az')list.sort((a,b)=>a.name.localeCompare(b.name,'ru'));
 return list.length?`<div class="products">${list.map(p=>card(p.id,mode)).join('')}</div>`:`<div class="empty"><h3>По вашему запросу ничего нет</h3><p>Попробуйте другое название или категорию.</p>${action('resetfilter','Сбросить фильтры','pale','')}</div>`
}
function product(mode,id){
 const p=getPr(id),buy=mode==='shop';
 return trail(p.name,mode)+`<div class="detail"><div class="product-img">${asset(p.img,p.name)}${heart(p,mode)}</div><div>${chip((buy?'Лавка':'Витрина')+' · '+p.cat)}<h1>${p.name}</h1><p>${p.desc}</p><dl>${[['Материал',p.material],['В комплекте',p.qty],[p.id===1?'Объём':'Размер',p.size]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 ${buy?`<h2>${rub(p.price)}</h2>${shopActions(p)}<p class="note">Самовывоз в Портале на Нижней Масловке, 5. <a class="shopCartLink" href="#cart">Открыть корзину</a></p>`:`<p><b>Цена и наличие у продавца.</b> В зале отсканируйте QR-код на образце, чтобы перейти на сайт бренда. Заказ и оплату принимает продавец.</p><div class="btns">${action('seller:'+p.id,'Связаться с продавцом')+btn('product/shop/'+p.id,'Посмотреть в Лавке','pale','cart')}</div>`}</div></div>
 <section>${sectionTop('Ещё товары',mode,'К каталогу')}<div class="products featured">${products.filter(o=>o.id!==p.id).slice(0,4).map(o=>card(o.id,mode)).join('')}</div></section>`
}
function favs(){
 const buy=part==='shop';
 return trail('Избранное')+headerBlock('Избранное','Сохранённые товары можно посмотреть в обоих каталогах.')+(memory.fav.length?`<div class="pills"><a aria-current="${!buy}" href="#favorites">Витрина</a><a aria-current="${buy}" href="#favorites/shop">Лавка</a></div><div class="products">${memory.fav.map(id=>card(id,buy?'shop':'showcase')).join('')}</div>`:empty('Здесь будут ваши находки','Нажмите на сердце рядом с понравившимся товаром.',buy?'shop':'showcase',buy?'В Лавку':'На Витрину'))
}
const cartRows=()=>products.filter(p=>memory.cart[p.id]).map(p=>({...p,n:memory.cart[p.id]}));
const total=()=>cartRows().reduce((s,p)=>s+p.price*p.n,0);
function cartPage(checkout=false){
 const rows=cartRows();
 const title=checkout?'Оформление заказа':'Корзина';
 return trail(title,checkout?'cart':'shop')+headerBlock(title)+(rows.length?`<div class="two-col"><div>${checkout?`<div class="pad ice"><h3>Самовывоз в ТУЧА Портале</h3><p>${moscow}</p></div><h3 class="sub">Состав заказа</h3>`:''}${rows.map(p=>`<div class="cartRow"><a href="#product/shop/${p.id}">${asset(p.img,p.name)}</a><div><a href="#product/shop/${p.id}"><b>${p.name}</b></a><p>${rub(p.price)} за шт.</p></div>
 ${checkout?`<span>${p.n} шт.</span>`:`<div class="qty">${ib('less:'+p.id,'Уменьшить','minus')}<b>${p.n}</b>${ib('more:'+p.id,'Увеличить','plus')}</div>`}<strong>${rub(p.n*p.price)}</strong>${checkout?'':ib('delete:'+p.id,'Удалить '+p.name,'trash','bare')}</div>`).join('')}
 <a class="link back" href="#${checkout?'cart':'shop'}">${ic('left',19)} ${checkout?'Изменить корзину':'Продолжить покупки'}</a></div>
 <aside class="summary"><h3>Ваш заказ</h3><p>Товаров в корзине <b>${countCart()}</b></p><p>Самовывоз <b>0 ₽</b></p><hr><h3>Итого <b>${rub(total())}</b></h3>${checkout?`<small>Это макет магазина. Заказ сохранится только в этом браузере. Деньги не спишутся, на склад ничего не поступит.</small>${action('finish','Сохранить без оплаты','primary','check')}`:btn('checkout','К оформлению')}</aside></div>`:empty('В корзине пока пусто','Добавьте товар из Лавки.','shop'))
}
function done(){
 const o=memory.orders[0];
 if(!o)return empty('Заказов пока нет','Выберите товары в Лавке.','shop');
 return `<div class="empty ice"><div class="checkmark">${ic('check',34)}</div><h1>Заказ № ${o.id} сохранён</h1><p>${o.items.map(p=>h(getPr(p.id).name)+' × '+p.n).join(' · ')}</p><h3>${rub(o.sum)}</h3><p>Заказ остался только в этом браузере. Оплаты не было, заказ не передан на склад.</p><div class="btns">${btn('account/buyer','Мои покупки')+btn('shop','В Лавку','white','')}</div></div>`
}
function accountPage(){
 const business=part==='business';
 return trail('Кабинет')+headerBlock('Личный кабинет','Ваши покупки, избранное и заявки хранятся в этом браузере.',action('clear','Очистить данные','pale','trash'))+`<div class="pills"><a href="#account/buyer" aria-current="${!business}">Покупатель</a><a href="#account/business" aria-current="${business}">Бизнес</a></div>
 ${business?`<div class="duet"><article class="ice"><h3>Заявки на Витрину</h3><p>${memory.drafts.length?'Черновиков в кабинете — '+memory.drafts.length:'Предложите свой товар для размещения в зале и онлайн.'}</p>${action('brandform','Добавить товар','primary','plus')}</article><article class="peach"><h3>Мои услуги</h3><p>${memory.services.length?memory.services.map(k=>h(choices[k][0])).join(' · '):'Соберите услуги под вашу задачу.'}</p>${btn('builder','К конструктору')}</article></div>
 ${memory.drafts.map((o,i)=>`<div class="record"><div><strong>${h(o.name)}</strong><p>${h(o.mode)} · Черновик</p></div>${action('showdraft:'+i,'Посмотреть','pale','')}</div>`).join('')}
 <section>${sectionTop('Остатки в Депо','price','Стоимость хранения')}<p class="note">Пример учёта. Показаны условные остатки по позициям.</p><div class="stocktable"><div><strong>Товар</strong><strong>Всего</strong><strong>Резерв</strong><strong>Свободно</strong></div>${[[1,48,8],[3,12,2],[5,30,0]].map(([id,n,r])=>`<div><span>${getPr(id).name}</span><b>${n}</b><b>${r}</b><b>${n-r}</b></div>`).join('')}</div></section>`:
 `<div class="duet"><article class="ice"><h3>Избранное · ${memory.fav.length}</h3><p>Товары, к которым хочется вернуться.</p>${btn('favorites/shop','Открыть','primary','heart')}</article><article class="peach"><h3>Корзина · ${countCart()}</h3><p>Получение в Портале на СтаNции.</p>${btn('cart','Перейти в корзину')}</article></div>
 <section>${sectionTop('Мои покупки','shop','В Лавку')}${memory.orders.length?memory.orders.map((o,i)=>`<article class="record"><div><strong>Заказ № ${o.id} · ${rub(o.sum)}</strong><p>${o.items.map(p=>h(getPr(p.id).name)+' × '+p.n).join(', ')}</p><small>Сохранён в браузере · На склад не передан</small></div>${action('replay:'+i,'Повторить','pale','cart')}</article>`).join(''):'<p>Пока нет заказов. Соберите первую корзину в Лавке.</p>'}</section>`}
 <section>${sectionTop('Мои обращения','contacts','Контакты')}${memory.requests.length?memory.requests.map(t=>`<div class="record"><div><strong>${h(t.title)}</strong><p>${h(t.summary)}</p></div><small>Черновик</small></div>`).join(''):'<p>Ваши черновики появятся здесь.</p>'}</section>`
}
