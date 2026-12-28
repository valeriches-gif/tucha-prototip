/* TUCHA / Flight — procedurally modelled cargo plane and cockpit. */
(()=>{
'use strict';
if(!window.THREE||!window.makePilot)return;
const T=window.THREE, PI=Math.PI, TAU=2*PI;
const vec=(...a)=>new T.Vector3(...a);
const group=(parent,x=0,y=0,z=0)=>{const a=new T.Group();a.position.set(x,y,z);parent.add(a);return a};
const paint=(color,r=.3,metal=.08,props={})=>new T.MeshStandardMaterial({color,roughness:r,metalness:metal,envMapIntensity:.61,...props});
const mesh=(parent,geometry,mat,x=0,y=0,z=0)=>{
 const a=new T.Mesh(geometry,mat);
 a.position.set(x,y,z);parent.add(a);return a
};
function ball(parent,m,x,y,z,w,h=w,d=w){
 const a=mesh(parent,new T.SphereGeometry(1,36,24),m,x,y,z);a.scale.set(w,h,d);return a;
}
function cylinder(parent,m,x,y,z,r,length,along='x',taper=1){
 const a=mesh(parent,new T.CylinderGeometry(r*taper,r,length,48),m,x,y,z);
 if(along==='x')a.rotation.z=-PI/2;
 if(along==='z')a.rotation.x=PI/2;
 return a;
}
function strut(parent,m,start,end,r){
 const v=vec(...start),w=vec(...end),diff=w.clone().sub(v);
 const a=cylinder(parent,m,...v.lerp(w,.5).toArray(),r,diff.length(),'y');
 a.quaternion.setFromUnitVectors(vec(0,1,0),diff.normalize());return a;
}
function ring(parent,mat,x,y,z,r,w,axis='x'){
 const a=mesh(parent,new T.TorusGeometry(r,w,14,64),mat,x,y,z);
 if(axis==='x')a.rotation.y=PI/2;if(axis==='y')a.rotation.x=PI/2;
 return a
}
function canvasMap(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
}
function makeEnvironment(){
 const e=canvasMap(1024,512,(c,w,h)=>{
 const b=c.createLinearGradient(0,0,0,h);
 ['#f3fcff','#aeccec','#4470a2','#c9edff','#b1cbe1'].forEach((a,i)=>b.addColorStop(i*.25,a));
 c.fillStyle=b;c.fillRect(0,0,w,h);
 for(const [x,y,a,l] of [[4,170,175,95],[850,15,144,120],[470,120,190,85],[345,211,45,124],[717,247,26,52]]){
 c.fillStyle='white';c.fillRect(x,y,a,l)}
 });
 e.mapping=T.EquirectangularReflectionMapping;return e
}
function surface(u,v,fn){
 const pos=[],uv=[],tri=[];
 for(let j=0;j<=v;++j)for(let i=0;i<=u;++i){
  pos.push(...fn(i/u,j/v));uv.push(i/u,j/v);
  const a=j*(u+1)+i;
  if(i<u&&j<v)tri.push(a,a+1,a+u+1,a+1,a+u+2,a+u+1)
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(tri);g.computeVertexNormals();return g
}
// A circular hull along the fuselage axis, with raised tail.
function bodyGeo(points){
 const curve=new T.CatmullRomCurve3(points.map(([x,r,o=0])=>vec(x,r,o)));
 return surface(Math.max(points.length*5,18),60,(t,f)=>{
   const p=curve.getPoint(t),a=f*TAU;return [p.x,p.z+p.y*Math.sin(a),p.y*Math.cos(a)]
 })
}
function roundedBlock(parent,m,x,y,z,w,h,d,r){
 const a=w/2-r,b=h/2-r,q=new T.Shape();
 q.moveTo(-a+r,-b);q.lineTo(a-r,-b);q.quadraticCurveTo(a,-b,a,-b+r);q.lineTo(a,b-r);q.quadraticCurveTo(a,b,a-r,b);
 q.lineTo(-a+r,b);q.quadraticCurveTo(-a,b,-a,b-r);q.lineTo(-a,-b+r);q.quadraticCurveTo(-a,-b,-a+r,-b);
 const g=new T.ExtrudeGeometry(q,{depth:d-2*r,bevelSegments:5,steps:1,bevelSize:r,bevelThickness:r,curveSegments:5});
 g.center();return mesh(parent,g,m,x,y,z)
}
function decal(ctx,w,h,write){
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.font='800 216px Rubik, Arial';ctx.fillText(write,w/2,h*.54,w*.96)
}
function airplane(parent){
 const root=group(parent),hull=group(root,0,-.17,0),
 blue=paint('#0676dc',.26,.15),royal=paint('#0054bb',.29,.12),sky=paint('#00a2f4',.23,.15),
 navy=paint('#082860',.29,.15), white=paint('#f5fcff',.26,.11),amber=paint('#ff7406',.26,.1),
 tangerine=paint('#ff9a08',.23,.12), chrome=paint('#daeafb',.2,.7),rubber=paint('#122546',.61,0),
 black=paint('#081935',.36,.1);
 const barrel=[[-2.06,.02],[-2.045,.59],[-1.95,.685],[-1.72,.736],[-1.15,.778],[-.50,.786],[0,.754],[.6,.64,.04],[1.3,.46,.115],[2.30,.239,.21],[2.64,.177,.235],[2.78,.108,.24],[2.82,.001,.24]];
 mesh(hull,bodyGeo(barrel),blue);
 // Painted cowling, nacelle vents, spinner and rotating prop.
 mesh(hull,bodyGeo([[-2.16,.33],[-2.15,.55],[-2.06,.682],[-1.99,.715],[-1.69,.758],[-1.636,.748]]),tangerine);
 cylinder(hull,navy,-2.16,0,0,.54,.026);
 cylinder(hull,black,-2.186,0,0,.34,.044);
 ring(hull,chrome,-2.174,0,0,.54,.027);ring(hull,royal,-2.211,0,0,.34,.027);
 ring(hull,white,-1.59,0,0,.755,.032);
 ring(hull,navy,-1.524,0,0,.765,.012);
 for(let j=0;j<20;j++){
  const t=TAU*j/20;
  const g=group(hull);g.rotation.x=t;
  ball(g,chrome,-1.76,.75,0,.022);
  const fin=roundedBlock(g,chrome,-2.19,.44,0,.04,.144,.02,.004);fin.rotation.z=.1;
 }
 const prop=group(hull,-2.296,0,0);
 cylinder(prop,chrome,0,0,0,.185,.21);
 for(let j=0;j<3;j++){
  const blade=group(prop);blade.rotation.x=j*TAU/3+.21;
  const tip=group(blade);tip.rotation.y=.23;tip.rotation.x=.075;
  ball(tip,navy,0,.748,0,.053,.648,.145);
  ball(tip,white,0,1.228,0,.039,.079,.102);
  ball(tip,amber,0,1.317,0,.03,.094,.081);
 }
 mesh(prop,bodyGeo([[-.411,.001],[-.39,.084],[-.31,.173],[-.21,.222],[-.105,.235],[-.08,.22]]),amber);
 ring(prop,white,-.095,0,0,.23,.016);
 // Raised cockpit cushion and pilot.
 ball(hull,navy,-.404,.718,0,.78,.139,.55);
 const rim=ring(hull,tangerine,-.40,.8,0,.559,.042,'y');rim.scale.x=1.28;
 ball(hull,black,-.40,.797,0,.701,.054,.542);
 const pilot=window.makePilot(T);hull.add(pilot.root);
 pilot.root.position.set(-.429,1.28,0);
 pilot.root.scale.setScalar(.996);
 pilot.root.rotation.y=-.79;
 const letters=canvasMap(768,256,(c,w,h)=>decal(c,w,h,'ТУЧА'));
 const ink=new T.MeshBasicMaterial({map:letters,transparent:true,depthWrite:false,side:T.DoubleSide});
 function radius(x){
  const k=barrel.findIndex(p=>p[0]>=x);
  const a=barrel[k-1],b=barrel[k],v=(x-a[0])/(b[0]-a[0]);
  return [a[1]+(b[1]-a[1])*v,(a[2]||0)*(1-v)+(b[2]||0)*v];
 }
 for(const s of [-1,1]){
  const word=mesh(hull,surface(32,16,(u,v)=>{
   const x=-.315+(u-.5)*s*1.615,a=.35+(v-.5)*.795,[r,y]=radius(x);
   return [x,(r+.019)*Math.sin(a)+y,s*(r+.019)*Math.cos(a)]
  }),ink);
  for(const [y,m,b] of [[-.19,white,.061],[-.29,tangerine,.033]]){
   const line=surface(45,2,(u,v)=>{
    const x=-1.52+u*4.18,a=y+(v-.5)*b,[r,z]=radius(x);
    return [x,z+(r+.014)*Math.sin(a),s*(r+.014)*Math.cos(a)]});
   m.side=T.DoubleSide;mesh(hull,line,m)
  }
  for(let k=0;k<3;k++){
   const x=.784+k*.366,[r,y]=radius(x);
   const p=group(hull,x,y+.095,r*s);
   p.rotation.y=.235*s+(s<0?PI:0);
   ring(p,chrome,0,0,0,.105,.022,'z');ball(p,navy,0,0,0,.092,.092,.045);
   ball(p,sky,-.022,.025,.039,.035,.024,.016)
  }
 }
 // Cambered wings with down-swept roots and contrasting tips.
 function wing(x,y,span,chord,s,tail=false){
  const wingRoot=group(hull,x,y,0);
  const finish=[royal,blue,white,amber];
  const edges=tail?[0,.49,.79,.84,1]:[0,.21,.79,.847,1];
  for(let n=0;n<4;n++){
   const geo=surface(60,12,(u,v)=>{
    const a=TAU*u,t=edges[n]+v*(edges[n+1]-edges[n]),q=t>.90?Math.sqrt(Math.max(.0005,1-((t-.90)*10)**2)):1;
    const k=q*(1-.28*t),l=Math.cos(a);
    return [t*span*(tail?.30:.132)+l*chord*.5*k,t*t*span*.079+(.9-.31*l)*Math.sin(a)*k*chord*.093,s*t*span]
   });
   const mat=finish[n];mat.side=T.DoubleSide;
   mesh(wingRoot,geo,mat)
  }
  ball(wingRoot,s>0?amber:sky,span*(tail?.30:.132),span*.08,s*span,.036,.031,.034)
 }
 for(const s of [-1,1]){wing(-.69,-.36,3.33,1.45,s);wing(2.12,.222,1.28,.85,s,true)}
 const rudder=new T.Shape();rudder.moveTo(1.63,.32);rudder.bezierCurveTo(2.07,.6,2.1,1.37,2.48,1.43);rudder.bezierCurveTo(2.78,1.47,2.79,1.38,2.79,1.23);rudder.lineTo(2.72,.35);rudder.lineTo(1.63,.32);
 mesh(hull,new T.ExtrudeGeometry(rudder,{depth:.115,bevelThickness:.063,bevelSize:.055,bevelSegments:6,curveSegments:18}),amber,0,0,-.057);
 for(const s of [-1,1]){
  const stamp=group(hull,2.425,.969,.126*s);stamp.rotation.z=.08;
  for(const [x,y,r] of [[-.15,0,.093],[-.025,.049,.142],[.125,0,.105]])ball(stamp,white,x,y,0,r,r,.016);
  ball(stamp,white,0,-.039,0,.20,.061,.014);
  for(let j=-1;j<2;j++)ball(stamp,white,j*.084,-.15,0,.018,.036,.009);
  // Landing gear and streamlined fairings.
  strut(hull,navy,[-1.40,-.48,.33*s],[-1.13,-1.02,s*.67],.044);
  strut(hull,chrome,[-.62,-.54,.48*s],[-1.13,-1.02,s*.67],.046);
  const hub=group(hull,-1.13,-1.025,.68*s);
  ring(hub,rubber,0,0,0,.193,.085,'z');cylinder(hub,navy,0,0,0,.14,.16,'z');
  cylinder(hub,chrome,0,0,0,.108,.18,'z');cylinder(hub,amber,0,0,0,.06,.20,'z')
 }
 // Parcel deck with two taped cartons behind the pilot.
 roundedBlock(hull,navy,1.095,.69,0,1.10,.089,.977,.018);
 function parcel(x,y,z,w,h,d){
  const box=group(hull,x,y,z),k=paint('#e9a764',.6,0),tape=paint('#ffdf9a',.48,0);
  roundedBlock(box,k,0,0,0,w,h,d,.029);
  roundedBlock(box,tape,0,h*.5,0,.135,.014,d-.01,.003);
  for(const s of [-1,1]){
   roundedBlock(box,tape,0,h*.345,s*d*.5,.135,.30*h,.011,.002);
   roundedBlock(box,white,w*.203,-h*.198,s*(d/2+.002),.184,.100,.008,.001);
   for(let j=0;j<8;j++)roundedBlock(box,navy,w*.203-.062+j*.017,-h*.201,s*(d/2+.007),.004+.003*(j%3),.056,.004,.001)
  }
  return box
 }
 parcel(1.083,1.047,0,1.032,.62,.885);
 parcel(.942,1.609,-.039,.669,.49,.68).rotation.y=-.18;
 return {root,prop,pilot,hull}
}

let retained=null;
function setupPlane(){
 const gl=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:false});
 gl.setClearColor(0,0);gl.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(24,1,.1,65);
 scene.environment=makeEnvironment();
 scene.add(new T.HemisphereLight(0xfffcfa,0xb7d8ff,1.18));
 const lamp=(c,intensity,x,y,z)=>{let l=new T.DirectionalLight(c,intensity);l.position.set(x,y,z);scene.add(l);return l};
 const key=lamp(0xfff0e2,1.74,-4,7,5);lamp(0xe4f6ff,1.88,4,4,-5);lamp(0xc8ddff,.55,-2,0,-5);
 const model=airplane(scene);
 gl.shadowMap.enabled=true;
 gl.shadowMap.type=T.PCFSoftShadowMap;
 key.castShadow=true;
 Object.assign(key.shadow.camera,{left:-3.8,right:3.8,top:3.8,bottom:-3.8,near:3,far:16});
 key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.00042;key.shadow.normalBias=.018;
 model.hull.traverse(el=>{
  if(!el.isMesh||el.material.transparent||el.material.isMeshBasicMaterial)return;
  el.receiveShadow=true;el.castShadow=true
 });
 gl.domElement.setAttribute('aria-hidden','true');
 return {gl,model,scene,camera}
}
class Flight extends HTMLElement{
 connectedCallback(){
  try{this.boot()}catch(e){this.classList.add('still');console.warn('Flight unavailable',e.message)}
 }
 disconnectedCallback(){
  this.abort?.abort();this.ro?.disconnect();this.io?.disconnect();cancelAnimationFrame(this.frame)
 }
 boot(){
  this.abort=new AbortController();
  const on=(el,n,f,options={})=>el.addEventListener(n,f,{signal:this.abort.signal,...options});
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  if(!retained)retained=setupPlane();
  const {gl,model,scene,camera}=retained;
  const cv=gl.domElement,surface=this.querySelector('.air-model'),pause=this.querySelector('[data-pausefly]'),turn=this.querySelector('[data-turn]');
  surface.appendChild(cv);
  let mx=0,my=0,px=0,py=0,yaw=0,goal=0,visible=true,holding=false,base=0,start=0,t=0,last=0,spinner=.34,paused=media.matches,twirl=0;

  function orient(){
   const w=Math.min(1,Math.abs(Math.sin(yaw)));
   const idle=Math.sin(t*1.35);
   const flight=model.root;
   flight.rotation.order='YXZ';
   flight.rotation.set(.035*idle-.085*py,.695+yaw+.116*px+.027*idle,-.087+.031*idle+.075*py+Math.sin(yaw)*.143);
   flight.position.set(.03,-.27+.063*idle,.05);
   const span=Math.abs(Math.sin(.695+yaw+.116*px+.027*idle));const fit=Math.min(1,.795/Math.max(.1,span),1-.098*w);flight.scale.setScalar(fit);
   model.pilot.root.rotation.y=-.83+.11*px;
   model.pilot.update(t,px,py);
   model.prop.rotation.x=spinner;
   const f=Math.max(5.02,6.05/camera.aspect);
   const distance=f/(2*Math.tan(12*PI/180));
   camera.position.set(0,.29*distance,.957*distance);camera.lookAt(0,0,0);
   gl.render(scene,camera)
  }
  function resize(){
   const w=surface.clientWidth,h=surface.clientHeight;if(!w||!h)return;
   gl.setPixelRatio(Math.min(Math.max(1.34,window.devicePixelRatio||1),1.85,1536/w));
   gl.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();orient()
  }
  const loop=now=>{
   this.frame=0;if(!visible||document.hidden||!this.isConnected)return;
   const dt=last?Math.min(.065,(now-last)/1000):.017;
   if(last&&dt<1/50){wake();return}
   last=now;
   if(!paused){t+=dt;spinner+=dt*(6.3+(holding?1.5:0))}
   const step=1-Math.exp(-dt*6.4);
   px+=(mx-px)*step;py+=(my-py)*step;
   yaw+=(goal-yaw)*(holding?.43:1-Math.exp(-dt*10.4));
   if(twirl){
    const u=Math.min(1,(now-twirl)/1760);
    yaw=goal=base+(TAU*(Math.floor((base+.08)/TAU)+1)-base)*(u*u*(3-2*u));
    if(u>=1){twirl=0;yaw=goal=0}
   }
   orient();
   if(!paused||holding||twirl||Math.abs(yaw-goal)>.002)wake()
  };
  const wake=()=>{if(!this.frame&&visible&&!document.hidden)this.frame=requestAnimationFrame(loop)};
  function refresh(){
   pause.setAttribute('aria-label',paused?'Включить анимацию':'Приостановить анимацию');pause.title=pause.getAttribute('aria-label');
   pause.setAttribute('aria-pressed',String(paused));
   if(paused){twirl=0;goal=yaw}
   wake()
  }
  on(pause,'click',()=>{paused=!paused;refresh()});
  on(media,'change',()=>{paused=media.matches;refresh()});
  const spin=()=>{
   if(twirl)return;
   if(paused){goal=yaw+=PI/2;wake();return}
   base=yaw;twirl=performance.now();wake()
  };
  on(turn,'click',spin);
  const target=(e)=>{
   const rect=surface.getBoundingClientRect();
   mx=Math.min(1,Math.max(-1,(e.clientX-rect.left)/rect.width*2-1));
   my=Math.min(1,Math.max(-1,1-(e.clientY-rect.top)/rect.height*2))
  };
  on(surface,'pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return;
   surface.setPointerCapture(e.pointerId);holding=true;base=goal=yaw;twirl=0;start=e.clientX;
   surface.classList.add('held');wake()
  });
  on(surface,'pointermove',e=>{
   if(!paused)target(e);
   if(holding){goal=base+(e.clientX-start)*TAU/(surface.clientWidth*.91);if(paused)yaw=goal;wake()}
  });
  on(surface,'pointerleave',()=>{mx=my=0});
  function release(e){
   if(!holding)return;
   holding=false;surface.classList.remove('held');
   if(e.type==='pointerup'&&Math.abs(e.clientX-start)<5){spin();return}
   if(!paused)goal=Math.round(yaw/TAU)*TAU;
   wake()
  }
  on(surface,'pointerup',release);on(surface,'lostpointercapture',release);on(surface,'pointercancel',release);
  on(surface,'keydown',e=>{
   if(!['ArrowLeft','ArrowRight','Enter',' '].includes(e.key))return;e.preventDefault();
   if(!e.key.startsWith('Arrow')){spin();return}
   twirl=0;goal+=(e.key==='ArrowRight'?.53:-.53);if(paused)yaw=goal;wake()
  });
  on(cv,'webglcontextlost',e=>{e.preventDefault();this.classList.remove('live');visible=false});
  on(cv,'webglcontextrestored',()=>{visible=true;resize();this.classList.add('live');wake()});
  on(document,'visibilitychange',wake);
  this.ro=new ResizeObserver(resize);this.ro.observe(surface);
  this.io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()});this.io.observe(this);
  resize();refresh();this.classList.add('live');
  document.fonts.ready.then(()=>{if(!this.isConnected)return;wake()});
  this.poster=()=>{
   spinner=.48;t=0;px=py=mx=my=yaw=goal=0;orient();return cv.toDataURL('image/webp',.94)
  };
 }
}
customElements.define('tucha-flight',Flight);
})();
