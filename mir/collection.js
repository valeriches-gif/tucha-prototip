"use strict";

function collectionHero(){
 return `<tucha-collection role="region" aria-label="Коллекция для дома">
  <div class="tc-caption">
   <div><div class="tc-eyebrow">Коллекция для дома</div><h1 class="tc-title">ТУЧА Лавка</h1></div>
   <div class="tc-intro"><p>Предметы для дома и повседневной жизни. Выберите товар прямо на фото.</p><a class="tc-all" href="#shop">Все товары ${ic('right',21)}</a></div>
  </div>
  <div class="tc-scene">
   ${asset('still.webp','Настольная лампа, чашки и хлопковый шопер')}
   <div class="tc-controls"></div>
  </div>
  <div class="tc-row">
   <div class="tc-count" aria-hidden="true"><strong>01</strong><i></i>03</div>
   <div class="tc-categories"></div>
   <div class="tc-arrows">${[-1,1].map(step=>`<button type="button" data-move="${step}" aria-label="${step<0?'Предыдущий':'Следующий'} товар"><svg aria-hidden="true" viewBox="0 0 34 14" width="34" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 7h31M26 1l6 6-6 6"/></svg></button>`).join('')}</div>
  </div>
 </tucha-collection>`
}

customElements.define('tucha-collection',class extends HTMLElement{
 connectedCallback(){
  // Coordinates refer to the full photograph, before cropping.
  this.items=[
   {id:3,x:.28,y:.38,title:'Настольная лампа',label:'Свет'},
   {id:1,x:.51,y:.59,title:'Пара чашек',label:'Посуда'},
   {id:5,x:.79,y:.47,title:'Хлопковый шопер',label:'Текстиль'}
  ];
  this.current=1;
  this.scene=this.querySelector('.tc-scene');
  this.photo=this.scene.querySelector('img');
  this.querySelector('.tc-controls').innerHTML=this.items.map(({id},i)=>
   `<div class="tc-pin"><button type="button" class="tc-point" data-pick="${i}" aria-label="Показать · ${h(getPr(id).name)}"></button></div>`
  ).join('');
  this.querySelector('.tc-categories').innerHTML=this.items.map(({label},i)=>
   `<button type="button" data-pick="${i}">${label}</button>`
  ).join('<span aria-hidden="true">/</span>');
  this.pins=[...this.querySelectorAll('.tc-pin')];
  this.panel=document.createElement('div');
  this.panel.className='tc-card';
  this.panel.setAttribute('aria-live','polite');
  this.select(this.current);
  this.controller=new AbortController();
  const signal=this.controller.signal;
  this.addEventListener('click',e=>{
   const target=e.target.closest('button,a');
   if(!target)return;
   if(target.matches('.tc-all')&&this.closest('.p-shop')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
    e.preventDefault();
    e.stopPropagation();
    const shop=this.closest('.p-shop');
    if(query.shop.cat!=='Все'||query.shop.q){
     query.shop.cat='Все';
     query.shop.q='';
     shop.querySelector('#find').value='';
     shop.querySelector('[data-act="filter:Все"]').click()
    }
    const heading=shop.querySelector('.catalogBar h2');
    heading.tabIndex=-1;
    heading.focus({preventScroll:true});
    heading.closest('.catalogBar').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
   }else if(target.hasAttribute('data-pick'))this.select(+target.dataset.pick);
   else if(target.hasAttribute('data-move'))this.select(this.current+Number(target.dataset.move))
  },{signal});
  this.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key))return;
   e.preventDefault();
   this.select(this.current+(e.key==='ArrowRight'?1:-1));
   this.pins[this.current].querySelector('button').focus({preventScroll:true})
  },{signal});
  let start;
  this.scene.addEventListener('touchstart',e=>{
   start=e.touches.length===1?e.touches[0]:null
  },{signal,passive:true});
  this.scene.addEventListener('touchend',e=>{
   if(!start)return;
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
   start=null;
   if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)this.select(this.current+(dx>0?-1:1))
  },{signal,passive:true});
  this.photo.addEventListener('load',()=>this.layout(),{signal});
  this.resize=new ResizeObserver(()=>this.layout());
  this.resize.observe(document.documentElement);
  this.resize.observe(this.scene)
 }
 disconnectedCallback(){
  this.controller?.abort();
  this.resize?.disconnect()
 }
 select(i){
  this.current=(i+this.items.length)%this.items.length;
  const item=this.items[this.current],p=getPr(item.id);
  this.panel.innerHTML=`<a href="#product/shop/${p.id}" aria-label="О товаре · ${h(p.name)}">${item.title} ${ic('up',18)}</a>
   <div><span>${rub(p.price)}</span><button type="button" data-act="add:${p.id}" aria-label="В корзину · ${h(p.name)}">В корзину</button></div>`;
  this.pins[this.current].append(this.panel);
  this.querySelectorAll('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pick===this.current));
  const position=(this.current+2)%3+1;
  this.querySelector('.tc-count strong').textContent='0'+position;
  this.style.setProperty('--tc-progress',position/3);
  this.layout()
 }
 layout(){
  this.style.setProperty('--tc-width',document.documentElement.clientWidth+'px');
  const w=this.scene.clientWidth,h=this.scene.clientHeight;
  if(!w||!h||!this.photo.naturalWidth)return;
  const ratio=this.photo.naturalWidth/this.photo.naturalHeight;
  const width=Math.max(w,h*ratio),height=width/ratio;
  const active=this.items[this.current];
  const anchor=active.id===1 ? .83 : .5;
  const pan=Math.max(0,Math.min(width-w,active.x*width-anchor*w));
  const top=(height-h)*.62;
  this.photo.style.objectPosition=`${width>w?100*pan/(width-w):50}% 62%`;
  this.pins.forEach((pin,i)=>{
   const x=this.items[i].x*width-pan;
   const y=this.items[i].y*height-top;
   pin.hidden=x<22||x>w-22;
   pin.style.left=x+'px';
   pin.style.top=Math.max(38,Math.min(h-28,y))+'px';
   if(this.current===i){
    const half=this.panel.offsetWidth/2;
    const shift=Math.max(half+12-x,Math.min(w-12-half-x,0));
    this.panel.style.setProperty('--tc-shift',shift+'px');
    this.panel.classList.toggle('tc-below',y<this.panel.offsetHeight+39)
   }
  })
 }
});
