'use strict';
const chartDefs=[
 [['brand','Показать товар покупателям','Витрина','Образец','Продвижение'],['storage','Хранить товар на складе','Депо','Приёмка','Хранение'],['workshop','Собрать и упаковать заказ','Мастерская','Сборка','Маркировка'],['delivery','Доставить груз','Телепорт','Отправка','Доставка']],
 [['shop','Выбрать товары для дома','Лавка','Выбор','Заказ'],['house','Оставить вещи на хранение','Дом','Приём вещей','Хранение'],['portal','Забрать заказ в Москве','Портал','Приёмка','Самовывоз'],['wish','Попросить о помощи','Желаний','Запрос','Решение']]
];
let people=0,sceneIds=[2,0];
const boxArt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 624" aria-hidden="true">
<defs>
<pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#90c1f4" stroke-width=".8" opacity=".28"/></pattern>
<pattern id="cross" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" fill="none" stroke="#96c7ed" stroke-width=".5" opacity=".4"/></pattern>
<linearGradient id="l"><stop stop-color="#214c7c"/><stop offset="1" stop-color="#17365e"/></linearGradient>
<linearGradient id="r" x1="0" y1="0" x2="0.8" y2="0.9"><stop stop-color="#14325d"/><stop offset="1" stop-color="#0e2545"/></linearGradient>
</defs>
<rect width="100%" height="100%" fill="url(#grid)"/>
<g fill="none" stroke="#bce0ff" stroke-width="1" opacity=".55"><path d="M24 151L635 444M25 466L652 165M22 273L488 49M657 283L161 45M156 69V557M528 65V527M342 15V591" stroke-dasharray="4 5"/>
<ellipse cx="342" cy="320" rx="283" ry="283" stroke-width=".7"/><path d="M12 320h656M342 29v15M342 595v15M51 320h16M617 320h16"/></g>
`,packingArt=`<g stroke="#c3e3ff" stroke-linejoin="round" stroke-width="1.55">
<path d="M156 229L342 140 528 229 342 318Z" fill="#183963"/>
<path d="M156 229L342 140 219 71 33 160Z" fill="#1e4979"/>
<path d="M342 140L528 229 630 150 444 61Z" fill="#153661"/>
<path d="M156 229L342 140 342 333 156 422Z" fill="#0c2442"/>
<path d="M342 140L528 229 528 422 342 333Z" fill="#123255"/>
<path d="M156 229L342 140 342 333 156 422Z" fill="url(#cross)"/>
<g transform="translate(0,-29)">
<path d="M250 237L327 200 435 252 358 289Z" fill="#f3f8fc"/>
<path d="M250 237L358 289 358 359 250 307Z" fill="#b9d1e4"/>
<path d="M435 252L358 289 358 359 435 322Z" fill="#86adda"/>
<path d="M291 257L368 220 395 233 318 270V295L291 282Z" fill="#ff8428" stroke="none"/>
</g>
<path d="M156 229L342 318 342 518 156 429Z" fill="url(#l)"/>
<path d="M528 229L342 318 342 518 528 429Z" fill="url(#r)"/>
<path d="M528 229L342 318 342 518 528 429Z" fill="url(#cross)"/>
<path d="M156 229L342 318 253 393 67 304Z" fill="#234e7e"/>
<path d="M528 229L342 318 465 382 651 293Z" fill="#2c5886"/>
<path d="M528 229L342 318 465 382 651 293Z" fill="url(#cross)"/>
<path d="M226 263L270 284 181 359 137 338Z" stroke="none" fill="#ff841d"/>
<path d="M416 283L453 265 576 329 539 347Z" stroke="none" fill="#ff841d"/>
<path d="M414 433l90-43v27l-90 43z" stroke-width="1" fill="#132f4d"/>
</g>
<g transform="translate(186 402) skewY(25.6)" fill="white"><text style="font:700 33px Golos;letter-spacing:-1.6px" y="24">ТУЧА</text></g>
<g stroke="#e9f4ff" transform="translate(418 436) skewY(-25.5)"><path d="M0 0v16M7 0v16M13 0v16M19 0v16M29 0v16M34 0v16M41 0v16M47 0v16M55 0v16M66 0v16M73 0v16M79 0v16" stroke-width="1.5"/><path d="M3 0v16M24 0v16M50 0v16M60 0v16M70 0v16" stroke-width="3.3"/></g>
<g fill="none" stroke="#d7efff"><path d="M191 239L116 199H30M506 420L575 455H648"/><circle cx="191" cy="239" r="4" fill="#ff8428"/><circle cx="506" cy="420" r="4" fill="#ff8428"/></g>
<g fill="#e1efff" font-family="Golos" font-size="18"><text x="30" y="189">Сборка</text><text x="648" y="478" text-anchor="end">Маркировка</text></g>
`;
function techShape(key,a,b){
 if(key==='workshop')return packingArt;
 const c='#ff8726',ink='#112d51',snow='#d8edff',slate='#234f7c',soft='#aacce8';
 const outline='#cae3fb';
 let draw='';
 function poly(ps,fill='none',s=outline,w=1.6){draw+=`<path fill="${fill}" stroke="${s}" stroke-width="${w}" d="M${ps}Z"/>`}
 const o=(x,y,z)=>[340+x-y,300+.46*(x+y)-z];
 function block(x,y,z,l,d,h,col=0){
  const [cap,left,right]=[[slate,'#183b64',ink],['#fff','#bed9f1','#90b7d7'],['#ffae54',c,'#dc6012'],[slate,'#143258','url(#cross)']][col];
  const p=(u,v,t)=>o(x+u,y+v,z+t);
  poly([p(0,0,h),p(l,0,h),p(l,d,h),p(0,d,h)].join(' '),cap);
  poly([p(0,d,h),p(l,d,h),p(l,d,0),p(0,d,0)].join(' '),left);
  poly([p(l,0,h),p(l,d,h),p(l,d,0),p(l,0,0)].join(' '),right);
 }
 function parcel(x,y,z,l,d,h,col=1){
  block(x,y,z,l,d,h,col);
  const mid=x+l*.36,tip=x+l*.62;
  poly([o(mid,y,z+h),o(tip,y,z+h),o(tip,y+d,z+h),o(tip,y+d,z+h-0.31*h),o(mid,y+d,z+h-0.31*h),o(mid,y+d,z+h)].join(' '),c,'none')
 }
 function logo(x,y,z,size){draw+=`<text transform="translate(${o(x,y,z)}) skewY(24.7)" font-size="${size}" font-family="Golos" font-weight="700" fill="#fff">ТУЧА</text>`}
 function stroke(path,col=outline,width=2){draw+=`<path d="${path}" fill="none" stroke="${col}" stroke-width="${width}"/>`}
 function ring(x,y,r,s=1){draw+=`<g transform="translate(${x} ${y}) scale(.9 1) skewY(${s*24})" stroke="${snow}" stroke-width="2"><circle r="${r}" fill="#0b2041"/><circle r="${r*.52}" fill="${slate}"/><circle r="${r*.24}" stroke="none" fill="${c}"/></g>`}
 if(key==='delivery'){
  block(-187,-84,-88,368,168,24);
  block(-189,-87,-65,246,174,208,3);
  block(55,-87,-65,9,174,208,2);
  block(71,-81,-62,114,162,140,0);
  block(183,-79,-45,10,158,24,2);
  poly([o(90,81,62),o(175,81,62),o(175,81,5),o(90,81,5)].join(' '),soft);
  poly([o(185,-73,62),o(185,74,62),o(185,74,5),o(185,-73,5)].join(' '),'#8ed0ff');
  for(const x of [-145,-79,127])ring(...o(x,90,-81),29);
  for(const y of [-68,42])block(193,y,-52,3,26,10,1);
  logo(-159,87,16,42)
 }else if(key==='brand'||key==='storage'){
  const retail=key==='brand';
  block(-152,-68,-130,304,136,18);
  block(-149,-64,-112,297,7,238,3);
  block(-149,-64,-110,7,125,236);
  for(let i=0;i<2;i++){
   let height=i*117-111;
   block(-148,-63,height,292,126,9);
   if(retail){
    for(let k=0;k<3;k++){
     let [x,y]=o(-98+92*k,19,height+16);
     draw+=`<g transform="translate(${x} ${y})"><path d="M-25 0Q-39 -35 -15 -56L-12 -74H14L16 -56Q40 -30 25 0Q1 14 -25 0" fill="${(k+i)%3===1?c:slate}" stroke="${snow}" stroke-width="2"/><ellipse cy="-74" rx="13" ry="5" fill="${ink}" stroke="${snow}" stroke-width="2"/></g>`
    }
   }else{for(let k=0;k<3;k++)parcel(-135+k*92,-29,height+10,76,80,75,k===i?1:0)}
  }
  block(140,-64,-110,7,125,236,3);
  block(-153,-71,121,306,142,24);
  if(retail){block(-153,70,120,306,10,13,2)}
  else{block(141,61,-122,10,10,266,2)}
 }else if(key==='house'){
  parcel(-138,-98,-123,254,193,94,0);
  parcel(-122,-66,-28,136,116,91);
  parcel(16,-66,-28,86,116,91,0);
  parcel(-95,-48,66,100,95,85,0);
  logo(-134,95,-88,22)
 }else if(key==='shop'){
  block(-101,-52,-127,202,104,224,0);
  for(const y of [-51,51]){
   let s=o(-56,y,81),e=o(55,y,81);
   stroke('M'+s+'c0 -182 111 -123 111 51',ink,12);
   stroke('M'+s+'c0 -182 111 -123 111 51',c,7);
   for(const p of [s,e])draw+=`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${c}" stroke="white"/>`
  }
  logo(-77,52,-44,50);
  block(-101,52,-127,202,1,16,2)
 }else if(key==='portal'){
  block(-125,-40,-119,250,70,266,3);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   block(i*80-121,30,j*82-110,76,4,77,i===1&&j===1?2:0)
   block(i*80-64,35,j*82-74,11,2,4,1)
  }
  parcel(40,84,-147,104,98,98);
  block(-125,29,137,250,4,11,2)
 }else{
  draw+=`<g transform="translate(36 34) scale(.9)" fill="${slate}" stroke="${snow}" stroke-width="5" stroke-linejoin="round"><path d="M203 279C122 159 32 327 196 340" fill="none" stroke-width="11"/><path d="M163 275Q289 329 414 258Q529 202 578 233C466 235 472 395 306 394Q181 388 147 310Q136 287 163 275Z"/><path d="M196 268Q289 185 373 268Q285 290 196 268ZM283 231Q236 184 282 180Q325 185 283 231ZM288 395Q284 428 228 440H386Q339 421 332 395Z" fill="${ink}"/><path d="M562 212C496 161 632 170 570 119C527 83 482 162 429 115" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M227 332Q305 368 385 326" stroke="${c}" stroke-width="8" fill="none"/></g>`
 }
 return `<g stroke-linejoin="round">${draw}</g><g stroke="#cfe5fc" fill="none"><path d="M196 306L120 217H36M473 373L557 466H647"/><circle cx="196" cy="306" r="4.5" fill="${c}"/><circle cx="473" cy="373" r="4.5" fill="${c}"/></g><g fill="#e1efff" font-family="Golos" font-size="17"><text x="36" y="205">${a}</text><text x="647" y="493" text-anchor="end">${b}</text></g>`
}
