/* people */
const pm={},PM=c=>pm[c]||(pm[c]=S(c,.8));
const TY={alumno:{shirt:0x2d6cdf,pants:0x1d2433,h:1.68},profesor:{shirt:0xf0f0f0,pants:0x3a3a40,h:1.78,tie:1},persona:{shirt:0xd9822b,pants:0x3a5a8c,h:1.7},limpieza:{shirt:0x2fa24f,pants:0x1c7a3a,h:1.7}};
const sph=new THREE.SphereGeometry(.115,12,10),bg=new THREE.BoxGeometry(1,1,1);

/* personas más realistas con rostro y articulaciones (codos, rodillas y tobillos) */
const cyl=(a,b,h,s=12)=>new THREE.CylinderGeometry(a,b,h,s),SP=new THREE.SphereGeometry(1,16,14);
const _SHARED_PERSON_GEO=new Set([bg,SP,sph]);
function shGeo(g){_SHARED_PERSON_GEO.add(g);return g}
const G_THIGH=shGeo(cyl(.078,.064,.40,12)),
      G_SHIN=shGeo(cyl(.062,.048,.36,12)),
      G_UARM=shGeo(cyl(.050,.043,.24,10)),
      G_FARM=shGeo(cyl(.041,.032,.22,10)),
      G_TORSO=shGeo(cyl(.195,.162,.54,14)),
      G_PELVIS=shGeo(cyl(.165,.155,.15,14)),
      G_NECK=shGeo(cyl(.045,.048,.11,10)),
      G_HAIRF=shGeo(cyl(.095,.085,.28,12)),
      G_CAP=shGeo(cyl(.12,.12,.06,12)),
      G_STHIGH=shGeo(cyl(.075,.065,.44,10)),
      G_SSHIN=shGeo(cyl(.065,.055,.46,10));

const TY2={alumno:{top:0x1b4fd8,bot:0x0e0f12,h:1.68},profesor:{top:0xe9edf2,bot:0x2b2e36,h:1.78},persona:{top:0xd9822b,bot:0x3a5a8c,h:1.7},limpieza:{top:0x2fa24f,bot:0x1d7a3b,h:1.68},deportista:{top:0xd62f2f,bot:0x14161a,h:1.7},mecanico:{top:0x2f3b52,bot:0x2f3b52,h:1.7}};let logoMat=null;
/* `look` (opcional) fija el aspecto: {skin,hair,fem,pack,scale}. Sin él cada persona sale aleatoria (como antes).
   Lo usa jugador.js para que tu avatar (y los de otros jugadores) se vean siempre igual. */
const SKINS=[0xf1c9a5,0xd9a47a,0xb97a52,0x8a5a3a],HAIRS=[0x14110f,0x2b1d12,0x4a3524,0x777777];

function person(type,seated,look){
 look=look||{};
 const T=TY2[type],p=new THREE.Group();
 const sk=look.skin!==undefined?look.skin:SKINS[Math.random()*4|0];
 const hc=look.hair!==undefined?look.hair:HAIRS[Math.random()*4|0];
 const fem=look.fem!==undefined?look.fem:Math.random()<.4;
 const lipCol=fem?0xb55858:0xa36456;
 const shoeCol=type=='alumno'?0xf2f2f2:0x1a1a1a;

 const mk=(g,c,x,y,z,par=p,sx=1,sy=1,sz=1)=>{
  const m=new THREE.Mesh(g,PM(c));
  m.position.set(x,y,z);
  m.scale.set(sx,sy,sz);
  m.castShadow=true;
  par.add(m);
  return m;
 };

 const hy=seated?.5:.82,legs=[],knees=[],feet=[],arms=[],elbows=[];

 /* Grupo superior (pelvis + torso + cabeza + brazos) para poder bajarlo e inclinarlo al agacharse */
 const body=new THREE.Group();
 body.position.set(0,hy,0);
 p.add(body);

 /* Pelvis / cadera */
 mk(G_PELVIS,T.bot,0,.04,0,body,1,1,.66);

 /* Piernas con pivote de cadera, rodilla y tobillo */
 for(const k of[-1,1]){
  const l=new THREE.Group();
  l.position.set(k*.098,hy,0);
  p.add(l);
  if(seated){
   mk(G_STHIGH,T.bot,0,0,.22,l).rotation.x=Math.PI/2;
   mk(SP,T.bot,0,0,.43,l,.068,.068,.068);
   mk(G_SSHIN,T.bot,0,-.24,.42,l);
   mk(bg,0xf2f2f2,0,-.49,.48,l,.12,.06,.26);
   knees.push(null);
   feet.push(null);
  }else{
   mk(SP,T.bot,0,0,0,l,.078,.078,.078);                  /* articulación cadera */
   mk(G_THIGH,T.bot,0,-.20,0,l);                          /* muslo */
   const kn=new THREE.Group();
   kn.position.set(0,-.40,0);
   l.add(kn);
   mk(SP,T.bot,0,0,0,kn,.065,.065,.065);                  /* rodilla */
   mk(G_SHIN,T.bot,0,-.18,0,kn);                          /* pantorrilla */
   const ft=new THREE.Group();
   ft.position.set(0,-.35,0);
   kn.add(ft);
   /* calzado / zapatilla en el tobillo */
   mk(bg,0xe8ecf2,0,-.035,.035,ft,.115,.028,.25);         /* suela */
   mk(bg,shoeCol,0,-.008,.02,ft,.106,.046,.21);           /* cuerpo zapatilla */
   mk(SP,shoeCol,0,-.012,.115,ft,.053,.026,.045);         /* puntera redondeada */
   knees.push(kn);
   feet.push(ft);
  }
  legs.push(l);

  /* Brazos con pivote de hombro y pivote de codo */
  const a=new THREE.Group();
  a.position.set(k*.235,.52,0);
  body.add(a);
  mk(SP,T.top,0,0,0,a,.056,.056,.056);                    /* hombro */
  mk(G_UARM,T.top,0,-.12,0,a);                            /* brazo superior / manga */
  const el=new THREE.Group();
  el.position.set(0,-.24,0);
  a.add(el);
  mk(SP,sk,0,0,0,el,.042,.042,.042);                      /* codo */
  mk(G_FARM,sk,0,-.11,0,el);                              /* antebrazo */
  /* mano */
  mk(SP,sk,0,-.235,.004,el,.030,.042,.022);               /* palma */
  mk(SP,sk,-k*.024,-.225,.018,el,.012,.022,.012);         /* pulgar */
  if(seated)a.rotation.x=-.8;
  arms.push(a);
  elbows.push(el);
 }

 /* Torso y cuello */
 mk(G_TORSO,T.top,0,.31,0,body,1,1,.62);
 if(fem)mk(SP,T.top,0,.36,.065,body,.145,.075,.065);
 mk(G_NECK,sk,0,.62,0,body);

 /* Cabeza y rostro detallado */
 const head=new THREE.Group();
 head.position.set(0,.77,0);
 body.add(head);

 /* Cráneo, mandíbula y orejas */
 mk(SP,sk,0,.008,-.004,head,.102,.118,.110);
 mk(SP,sk,0,-.046,.018,head,.074,.064,.082);              /* mentón y mandíbula */
 for(const k of[-1,1]){
  mk(SP,sk,k*.098,-.005,-.006,head,.016,.030,.022);       /* orejas */
 }

 /* Ojos (esclerótica blanca, iris/pupila y brillo) y cejas */
 for(const k of[-1,1]){
  mk(SP,0xffffff,k*.035,.012,.097,head,.020,.013,.011);   /* ojo blanco */
  mk(SP,0x1a130e,k*.035,.012,.105,head,.0105,.0105,.007); /* pupila / iris */
  mk(SP,0xffffff,k*.035+.003,.015,.110,head,.0032,.0032,.003); /* brillo ocular */
  const brow=mk(bg,hc,k*.036,.031,.101,head,.034,.0075,.010);
  brow.rotation.z=-k*.07;                                 /* ceja natural */
 }

 /* Nariz y boca */
 mk(SP,sk,0,-.006,.109,head,.013,.022,.018);              /* puente nasal */
 mk(SP,sk,0,-.016,.113,head,.015,.012,.015);              /* punta de la nariz */
 mk(SP,lipCol,0,-.044,.100,head,.026,.007,.011);          /* labios */

 /* Cabello */
 mk(SP,hc,0,.024,-.014,head,.108,.115,.116);              /* volumen superior */
 if(fem){
  mk(G_HAIRF,hc,0,-.12,-.082,head,1,1,.72);               /* cabello largo posterior */
  mk(SP,hc,-.048,.055,.068,head,.058,.042,.052);          /* flequillo lateral */
  mk(SP,hc,.048,.055,.068,head,.058,.042,.052);
 }else{
  mk(SP,hc,0,.066,.042,head,.096,.042,.076);              /* flequillo corto frontal */
 }

 /* Accesorios según rol */
 if(type=='alumno'){
  if(!logoMat)logoMat=new THREE.MeshBasicMaterial({map:tex(64,64,(c,w,h)=>{logo(c,32,32,26,'#fff')}),transparent:true});
  const lg=new THREE.Mesh(new THREE.PlaneGeometry(.075,.075),logoMat);
  lg.position.set(.09,.45,.126);
  body.add(lg);
  if(look.pack!==undefined?look.pack:Math.random()<.5)mk(bg,0x15171b,0,.32,-.165,body,.3,.4,.12);
 }
 if(type=='limpieza')mk(G_CAP,0x1f7a3a,0,.115,0,head);
 if(type=='mecanico')mk(SP,0xf5c400,0,.075,0,head,.125,.085,.13); /* casco amarillo */
 if(type=='deportista')mk(bg,0xffffff,0,.45,.112,body,.3,.05,.02); /* franja blanca */
 if(type=='profesor')mk(bg,0x7a1f1f,0,.38,.116,body,.05,.28,.02); /* corbata */

 p.scale.setScalar(T.h/1.7*(look.scale!==undefined?look.scale:.95+Math.random()*.1));
 if(look.fem!==undefined&&fem)p.scale.x*=.92;
 p.userData={legs,knees,feet,arms,elbows,body,head,hy,type,seated};
 return p;
}

const people=[],walkers=[];
const cnt=()=>{document.getElementById('cnt').textContent=people.length+' personas';if(typeof updStats==='function')updStats()};
function put(f,type,x,z,ry,seated){const p=person(type,seated);p.position.set(x,0,z);p.rotation.y=ry;g[f].add(p);people.push(p);cnt();return p}
/* putW: igual que put, pero x,z son del MUNDO (campus); el pabellón está desplazado PAV del origen */
const putW=(f,type,x,z,ry,seated)=>put(f,type,x-PAV.x,z-PAV.z,ry,seated);
function clearAll(){people.forEach(p=>p.parent&&p.parent.remove(p));people.length=0;walkers.length=0;cnt()}
function populate(){clearAll();
 /* aulas: profesores y alumnos con su rutina diaria → js/05d-rutinas.js (se crean al final) */
 /* conserjes: barren el pasillo de cada piso y la zona de los baños */
 for(const f of[0,1]){put(f,'limpieza',20,.5,Math.PI/2,false).userData.rad=14;put(f,'limpieza',L-50,-3.5,0,false).userData.rad=1.2}
 if(window.__pabellonCampus)window.__pabellonCampus.forEach(([x,z,t,ry,st])=>{const q=putW(0,t,x,z,ry,st);if(q&&typeof groundH==='function')q.position.y+=groundH(x,z);if(!st)q.userData.talk=true})   /* comedor y plaza están a 1.20 m: personal que atiende y grupos que conversan */
 /* dos estudiantes conversando junto al ingreso */
 putW(0,'alumno',2.6,-8.4,Math.PI/2,false).userData.talk=true;putW(0,'persona',3.6,-8.1,-Math.PI/2,false).userData.talk=true;
 if(window.__rutinas)window.__rutinas.crear();
}
function animate(dt){for(const w of walkers){w.x+=w.v*dt;w.t+=dt*4;if(w.x>w.b){w.x=w.b;w.v=-Math.abs(w.v)}if(w.x<w.a){w.x=w.a;w.v=Math.abs(w.v)}
 w.p.position.set(w.x-(w.world?PAV.x:0),w.y||0,w.z-(w.world?PAV.z:0));w.p.rotation.y=w.v>0?Math.PI/2:-Math.PI/2;const s=Math.sin(w.t)*.6,u=w.p.userData;u.legs[0].rotation.x=s;u.legs[1].rotation.x=-s;u.arms[0].rotation.x=-s*.7;u.arms[1].rotation.x=s*.7}}