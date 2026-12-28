const journeys=[
 ['brand','Показать товар','Витрина','Привезите образец на СтаNцию. Представим ваш бренд в зале, на сайте ТУЧИ и на Авито.','display.jpg','Условия для брендов'],
 ['storage','Сдать на хранение','Депо','Примем поставку, проверим товар и разместим на складе в Подолино. Учтём остатки и подготовим отгрузку.','warehouse.gif','Посмотреть Депо'],
 ['workshop','Собрать заказ','Мастерская','Нанесём маркировку, соберём наборы и упакуем заказы по вашим требованиям.','pack.jpg','Выбрать операции'],
 ['delivery','Доставить','Телепорт','Отправим партию на склад маркетплейса или доставим покупку по адресу. Стоимость зависит от груза и маршрута.','deliver.gif','Условия доставки']
];
function storyAt(k){
 const [to,t,mark,para,image,cta]=journeys[k];
 return `<div class="story-shot">${asset(image,mark)}</div><div class="story-line"><strong>ТУЧА ${mark}</strong><p>${para}</p><a class="link" href="#${to}">${cta} ${ic('right',20)}</a></div>`
}
function journey(){
 return `<section class="journey"><div class="gallery-head"><div><a href="#builder">ТУЧА Архитектура ${ic('up',18)}</a><h2>Путь вашего товара</h2></div>${btn('builder','Подобрать услуги','citymain')}</div>
 <div class="roadmap"><div class="road-stops">${journeys.map(([,t],i)=>`<button type="button" data-journey="${i}" aria-pressed="${i===0}"><small>0${i+1}</small> ${t} ${ic('right')}</button>`).join('')}</div>
 <div class="journey-details" aria-live="polite">${storyAt(0)}</div></div></section>`
}

document.addEventListener('click',e=>{
 const road=e.target.closest('[data-journey]');
 if(road){$$('[data-journey]').forEach(b=>b.setAttribute('aria-pressed',String(road===b)));$('.journey-details').innerHTML=storyAt(Number(road.dataset.journey));applyBrand($('.journey-details'))}
});