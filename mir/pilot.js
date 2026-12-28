window.makePilot = function makePilot(T) {
  const root = new T.Group(), head = new T.Group();
  root.name = 'Тучка';
  root.add(head);
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const paint=(color,roughness=.45,glaze=0)=>new T.MeshStandardMaterial({color,roughness,metalness:glaze,envMapIntensity:.35});
  const put=(parent,g,m,x=0,y=0,z=0)=>{const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);parent.add(mesh);return mesh;};
  const group=(parent,x,y,z)=>{const obj=new T.Group();obj.position.set(x,y,z);parent.add(obj);return obj;};
  const sphere=new T.SphereGeometry(1,32,20);
  function oval(parent,mat,x,y,z,w,h,d){const p=put(parent,sphere,mat,x,y,z);p.scale.set(w,h,d);return p;}
  const blue=paint(0x009dff,.22,.07), white=paint(0xfffcfa,.26);
  const lash=paint(0x102451,.61), rim=paint(0x09255a,.43);
  const dark=new T.MeshBasicMaterial({color:0x071533});
  const gleam=new T.MeshBasicMaterial({color:0xffffff});
  const sky=new T.MeshBasicMaterial({color:0x8feeff});
  const blush=new T.Color(0xff8094), milk=new T.Color(0xf3f7ff), shade=new T.Color(0x8dbbf7);
  const fluffy=paint(0xfcfdff,.48); fluffy.vertexColors=true;
  const smooth=(a,b,k)=>Math.min(a,b)-Math.max(0,k-Math.abs(a-b))**2/(4*k);
  function cloud(x,y,z){
    x=Math.abs(x);
    let s=(Math.sqrt((x/.78)**2+((y+.015)/.612)**2+(z/.657)**2)-1)*.65;
    s=smooth(s,Math.sqrt(x*x+(y-.29)**2+(z+.045)**2)-.504,.09);
    s=smooth(s,Math.sqrt((x-.479)**2+(y-.171)**2+(z+.052)**2)-.364,.086);
    s=smooth(s,Math.sqrt((x-.62)**2+(y+.169)**2+(z-.01)**2)-.385,.096);
    s=smooth(s,Math.sqrt((x-.313)**2+(y+.34)**2+(z+.037)**2)-.37,.092);
    return s;
  }
  function surf(x,y){let a=0,b=.85;for(let i=0;i<15;i++){const c=(a+b)*.5;if(cloud(x,y,c)>0)b=c;else a=c;}return(a+b)*.5;}
  const geo=new T.SphereGeometry(1,104,72), pos=geo.attributes.position, col=[], c=milk.clone();
  const eps=.0006;
  for(let i=0;i<pos.count;i++){
    let x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i), a=0,b=1.2;
    for(let k=0;k<16;k++){const h=(a+b)*.5;if(cloud(x*h,y*h,z*h)>0)b=h;else a=h;}
    x*=b;y*=b;z*=b;pos.setXYZ(i,x,y,z);
    const n=v(cloud(x+eps,y,z)-cloud(x-eps,y,z),cloud(x,y+eps,z)-cloud(x,y-eps,z),cloud(x,y,z+eps)-cloud(x,y,z-eps)).normalize();
    geo.attributes.normal.setXYZ(i,n.x,n.y,n.z);
    const cheek=Math.exp(-(((Math.abs(x)-.505)/.176)**2+((y+.125)/.103)**2))*Math.min(1,Math.max(0,z*4));
    c.copy(milk).lerp(shade,Math.max(0,.35-y)*.48).lerp(blush,cheek*.99);col.push(c.r,c.g,c.b);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3));put(head,geo,fluffy);
  function arc(parent,points,r,mat) {
    const path=new T.CatmullRomCurve3(points.map(q=>v(...q)));
    put(parent,new T.TubeGeometry(path,15,r,8,false),mat);
    for(const i of [0,points.length-1])oval(parent,mat,...points[i],r,r,r);
  }
  const eyes=[];
  const irisGeo=sphere.clone(), irisColors=[];
  for(let i=0;i<irisGeo.attributes.position.count;i++){
    let f=(irisGeo.attributes.position.getY(i)+1)*.5;
    c.setHex(0x00dfff).lerp(new T.Color(0x0876ee),Math.min(1,2.1*f)).lerp(new T.Color(0x182170),Math.max(0,1.8*f-.8));
    irisColors.push(c.r,c.g,c.b);
  }
  irisGeo.setAttribute('color',new T.Float32BufferAttribute(irisColors,3));
  const irisMat=new T.MeshBasicMaterial({vertexColors:true});
  for(const s of [-1,1]){
    const x=s*.276;
    const eye=group(head,x,.098,surf(x,.098)-.018);
    eye.rotation.set(-.145,s*.25,-s*.066,'YXZ');
    oval(eye,white,0,0,0,.181,.207,.10);
    const look=group(eye,-s*.019,.004,.082);
    oval(look,rim,0,0,0,.139,.166,.046);
    put(look,irisGeo,irisMat,0,-.006,.009).scale.set(.129,.151,.049);
    oval(look,dark,-s*.006,.012,.033,.106,.129,.04);
    oval(look,gleam,-.052,.085,.075,.037,.039,.014);
    oval(look,sky,.054,-.074,.070,.013,.014,.006);
    arc(eye,[[-s*.16,.066,.042],[-s*.093,.174,.046],[s*.017,.205,.038],[s*.136,.152,.021],[s*.183,.05,.007],[s*.174,-.061,-.008]],.0125,lash);
    arc(eye,[[s*.116,.169,.022],[s*.164,.177,.024],[s*.186,.211,.018]],.012,lash);
    arc(eye,[[s*.16,.128,.021],[s*.209,.14,.012],[s*.23,.165,.005]],.0105,lash);
    arc(eye,[[s*.178,.081,.013],[s*.223,.082,.004],[s*.25,.105,0]],.009,lash);
    const brow=group(head,0,0,0);
    const browShape=[[.177,.39],[.226,.415],[.29,.418],[.348,.39]].map(([u,y])=>[s*u,y,surf(s*u,y)+.006]);
    arc(brow,browShape,.024,lash);
    eyes.push({eye,look,brow,s});
    oval(head,gleam,s*.485,-.101,surf(s*.485,-.101)+.003,.022,.013,.016);
    oval(head,gleam,s*.538,-.096,surf(s*.538,-.096)+.003,.01,.008,.01);
  }
  oval(head,paint(0xe4eeff,.42),0,-.055,.648,.069,.042,.041);
  function smile(mat,lim,top,bottom,off){
    const g=new T.BufferGeometry(),verts=[],idx=[];
    const N=32;
    for(let i=0;i<=N;i++){
      const u=i*2/N-1, x=u*lim;
      for(const y of [top(u),bottom(u)]) verts.push(x,y,surf(x,y)+off);
      const n=i*2;
      if(i)idx.push(n-2,n-1,n,n,n-1,n+1);
    }
    g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();
    mat.side=T.DoubleSide;put(head,g,mat);
  }
  smile(new T.MeshBasicMaterial({color:0x601837}),.184,u=>-.155+.044*u*u,u=>-.322+.211*(1-Math.sqrt(Math.max(0,1-u*u))),.012);
  smile(new T.MeshBasicMaterial({color:0xff6177}),.126,u=>-.238-.027*u*u,u=>-.318+.054*u*u,.028);
  smile(white,.112,u=>-.153+.017*u*u,u=>-.194+.058*u**4,.023);
  const contour=new T.SplineCurve([[0,0],[.09,.005],[.159,.054],[.18,.13],[.165,.2],[.098,.298],[.036,.394],[.009,.465],[0,.471]].map(([x,y])=>new T.Vector2(x,y)));
  const crest=new T.LatheGeometry(contour.getPoints(38),40);
  const q=crest.attributes.position;
  for(let i=0;i<q.count;i++){
    const f=q.getY(i)/.471;
    q.setXYZ(i,q.getX(i)+.073*f**3,q.getY(i),q.getZ(i)-.107*f**2);
  }
  crest.computeVertexNormals();
  const drop=put(head,crest,blue,0,.646,.206);
  drop.rotation.x=.16;
  oval(head,blue,.468,-.387,.496,.176,.16,.179);
  const wave=group(head,-.676,-.29,.188);
  oval(wave,blue,-.122,.086,.117,.127,.252,.131).rotation.z=.78;
  oval(wave,blue,-.277,.23,.21,.17,.181,.14);
  oval(wave,blue,-.159,.297,.243,.073,.105,.069).rotation.z=-.49;
  return {root,update(t,x=0,y=0){
    const a=Math.sin(t*1.58), pulse=Math.max(0,Math.sin(.99*t+.58))**5;
    head.rotation.set(.028*a-.048*y,.074*x+.044*Math.sin(t*.8),.04*a+.04*pulse);
    const phase=t%4.36;
    const blink=1-.969*Math.max(0,1-Math.abs(phase-2.95)/.102);
    for(const {eye,look,brow,s} of eyes){
      eye.scale.y=blink;look.position.x=-s*.019+x*.024;
      look.position.y=.004+y*.024;
      brow.position.y=.01*a-.021*(1-blink);
    }
    wave.rotation.z=-.22-.66*pulse-.208*pulse*Math.sin(10.2*t);
    wave.rotation.x=.22*pulse;
    drop.rotation.z=.034*Math.sin(t*1.58-.7);
  }};
};