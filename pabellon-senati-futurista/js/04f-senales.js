/* ════════════════════════════════════════════════════════════
   04f · SEÑALIZACIÓN DE SEGURIDAD
   Verde = evacuación y auxilio · Rojo = contra incendios y
   prohibición · Amarillo = advertencia.
   Pictogramas dibujados en canvas (no se usan imágenes externas).
   ════════════════════════════════════════════════════════════ */
{
  const VERDE='#00843d',ROJO='#c8201c';
  const texto=(c,t,x,y,px,max,col='#fff')=>{c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';do{c.font='900 '+px+'px "Barlow Condensed",Arial Narrow,Arial';px-=2}while(c.measureText(t).width>max&&px>8);c.fillText(t,x,y)};
  /* persona corriendo (dir=1 hacia la derecha) */
  function corredor(c,x,y,k,dir,col='#fff'){c.save();c.translate(x,y);c.scale(k*dir,k);c.strokeStyle=c.fillStyle=col;c.lineCap=c.lineJoin='round';
    c.beginPath();c.arc(12,-36,10,0,7);c.fill();c.lineWidth=13;c.beginPath();c.moveTo(6,-20);c.lineTo(-6,8);c.stroke();c.lineWidth=9;
    for(const p of[[[4,-16],[-18,-14],[-26,0]],[[4,-16],[22,-6],[36,-12]],[[-6,8],[16,18],[12,42]],[[-6,8],[-18,28],[-40,32]]]){c.beginPath();c.moveTo(...p[0]);c.lineTo(...p[1]);c.lineTo(...p[2]);c.stroke()}c.restore()}
  function flecha(c,x,y,k,ang,col='#fff'){c.save();c.translate(x,y);c.rotate(ang);c.scale(k,k);c.fillStyle=col;c.beginPath();
    [[-45,-13],[5,-13],[5,-34],[48,0],[5,34],[5,13],[-45,13]].forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.closePath();c.fill();c.restore()}
  const cache=new Map();
  const T=(k,w,h,fn)=>{if(!cache.has(k))cache.set(k,tex(w,h,(c)=>fn(c,w,h)));return cache.get(k)};
  const marco=(c,w,h,bg,borde='#fff')=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=borde;c.lineWidth=7;c.strokeRect(7,7,w-14,h-14)};

  /* SALIDA con corredor y flecha: ang 0 = derecha, π = izquierda, -π/2 = de frente */
  const salida=(ang,txt='SALIDA')=>T('sal'+ang+txt,512,192,(c,w,h)=>{marco(c,w,h,VERDE);const izq=Math.abs(ang-Math.PI)<.1;
    corredor(c,izq?400:112,100,1.45,izq?-1:1);flecha(c,izq?96:416,96,1.15,ang);texto(c,txt,w/2+(izq?-4:4),98,76,190)});
  const emergencia=T('emer',768,192,(c,w,h)=>{marco(c,w,h,VERDE);corredor(c,100,100,1.45,1);texto(c,'SALIDA DE EMERGENCIA',460,98,82,560)});
  const zonaSegura=T('zona',256,320,(c,w,h)=>{marco(c,w,h,VERDE);c.fillStyle='#fff';c.beginPath();c.arc(128,102,74,0,7);c.fill();texto(c,'S',128,108,126,120,VERDE);
    texto(c,'ZONA SEGURA',128,222,50,222);texto(c,'EN CASO DE SISMO',128,274,36,222)});
  const reunion=T('reunion',384,384,(c,w,h)=>{marco(c,w,h,VERDE);for(const [x,y,a] of [[62,62,Math.PI/4],[322,62,3*Math.PI/4],[62,230,-Math.PI/4],[322,230,-3*Math.PI/4]])flecha(c,x,y,.8,a);
    for(const [x,y] of [[150,130],[192,116],[234,130]]){c.fillStyle='#fff';c.beginPath();c.arc(x,y,17,0,7);c.fill();c.fillRect(x-17,y+21,34,58)}
    texto(c,'PUNTO DE',192,296,52,340);texto(c,'REUNIÓN',192,346,58,340)});
  const extintor=T('ext',256,320,(c,w,h)=>{marco(c,w,h,ROJO);c.fillStyle='#fff';c.beginPath();c.moveTo(94,118);c.quadraticCurveTo(94,82,128,82);c.quadraticCurveTo(162,82,162,118);c.lineTo(162,222);c.lineTo(94,222);c.closePath();c.fill();
    c.fillRect(116,56,24,30);c.fillRect(88,44,70,14);c.strokeStyle='#fff';c.lineWidth=10;c.beginPath();c.moveTo(138,68);c.quadraticCurveTo(204,70,196,170);c.stroke();texto(c,'EXTINTOR',128,274,56,222)});
  const botiquin=T('boti',256,320,(c,w,h)=>{marco(c,w,h,VERDE);c.fillStyle='#fff';c.fillRect(98,40,60,180);c.fillRect(38,100,180,60);texto(c,'BOTIQUÍN',128,274,56,222)});
  const alarma=T('alarma',256,320,(c,w,h)=>{marco(c,w,h,ROJO);c.fillStyle='#fff';c.beginPath();c.arc(128,126,66,Math.PI,0);c.lineTo(194,178);c.lineTo(62,178);c.closePath();c.fill();c.fillRect(48,184,160,20);texto(c,'ALARMA',128,272,60,222)});
  const nofumar=T('nofumar',256,320,(c,w,h)=>{marco(c,w,h,'#fff','#222');c.fillStyle='#222';c.fillRect(56,126,112,24);c.fillRect(176,126,12,24);c.fillRect(194,126,8,24);
    c.strokeStyle=ROJO;c.lineWidth=18;c.beginPath();c.arc(128,130,96,0,7);c.stroke();c.beginPath();c.moveTo(60,62);c.lineTo(196,198);c.stroke();texto(c,'PROHIBIDO FUMAR',128,274,44,224,'#111')});
  const electrico=T('elec',256,320,(c,w,h)=>{marco(c,w,h,'#f7c600','#111');c.strokeStyle='#111';c.lineWidth=12;c.lineJoin='round';c.beginPath();c.moveTo(128,32);c.lineTo(228,210);c.lineTo(28,210);c.closePath();c.stroke();
    c.fillStyle='#111';c.beginPath();[[142,76],[102,146],[126,146],[108,196],[160,122],[134,122],[158,76]].forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.closePath();c.fill();texto(c,'RIESGO ELÉCTRICO',128,268,44,222,'#111')});

  const rojo=S(0xb81713,.4,{metalness:.2});
  const pulsador=T('pulsa',128,128,(c,w,h)=>{c.fillStyle='#c8201c';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(20,18,88,66);c.fillStyle='#14161a';c.beginPath();c.arc(64,51,22,0,7);c.fill();c.fillStyle='#c8201c';c.beginPath();c.arc(64,51,12,0,7);c.fill();texto(c,'PULSAR',64,105,28,108)});
  const geos=new Map(),materiales=new Map();
  function pon(parent,t,w,h,x,y,z,ry=0){
    const k=w+'x'+h;if(!geos.has(k))geos.set(k,new THREE.PlaneGeometry(w,h));
    if(!materiales.has(t))materiales.set(t,new THREE.MeshBasicMaterial({map:t,color:0xdddddd}));
    const m=new THREE.Mesh(geos.get(k),materiales.get(t));m.userData.senal=true;m.position.set(x,y,z);m.rotation.y=ry;parent.add(m);return m}
  const cajaG=new THREE.BoxGeometry(1,1,1);
  const cubo=(parent,mat,w,h,d,x,y,z)=>{const m=new THREE.Mesh(cajaG,mat);m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m};
  const varilla=S(0x8a929c,.4,{metalness:.8}),carcasa=S(0xf4f5f6,.5),foco=new THREE.MeshBasicMaterial({color:0xfff7d8}),piloto=new THREE.MeshBasicMaterial({color:0xff3b30}),tablero=S(0x8e979f,.45,{metalness:.65});

  const IZQ=Math.PI,DER=0,FRENTE=-Math.PI/2;
  for(const f of[0,1]){
    const P_=g[f];
    /* salidas del piso (x): en el 1.º, los extremos del pasillo; en el 2.º, además las tres escaleras */
    const exits=f===0?[0,L]:[0,12.5,29.5,46.5,L];
    const cercana=x=>exits.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a);

    /* 1 · letreros colgantes a lo largo del pasillo */
    for(const x of[4.8,15.5,22,35,41.5,52,61]){
      const sube=cercana(x)>x;
      for(const mira of[-1,1]){                                  /* cara que ve quien camina hacia +x (mira=-1) o hacia -x */
        const adelante=(mira<0)===sube;
        pon(P_,adelante?salida(FRENTE):salida(Math.PI/2,'ATRÁS'),1.05,.394,x+mira*.016,2.4,0,mira*Math.PI/2)}
      cubo(P_,carcasa,.025,.42,1.08,x,2.4,0);
      for(const z of[-.42,.42])cubo(P_,varilla,.015,.2,.015,x,2.71,z);
    }
    /* 2 · salida de emergencia en los dos extremos */
    pon(P_,emergencia,2,.5,.13,2.52,0,Math.PI/2);pon(P_,emergencia,2,.5,L-.13,2.52,0,-Math.PI/2);
    /* 3 · señales en las paredes del pasillo. lado: +1 = pared z=+CW, -1 = pared z=-CW */
    const muro=(t,w,h,x,y,lado)=>pon(P_,t,w,h,x,y,lado*(CW-.072),lado>0?Math.PI:0);
    for(const [x,lado] of [[3.1,1],[8.9,-1],[24.2,1],[36,-1],[36.8,1],[53.8,-1],[62.4,1],[63,-1]]){
      const dx=cercana(x)-x,derecha=lado>0?dx<0:dx>0;              /* en z=+CW la derecha del observador es -x */
      muro(salida(derecha?DER:IZQ),.9,.338,x,2.2,lado)}
    for(const x of[8,25,40,58])muro(extintor,.34,.425,x,2.06,1);   /* sobre los extintores colgados (js/04g-equipos.js) */
    for(const [x,lado] of [[7,1],[24.8,-1],[61.9,1]])muro(zonaSegura,.46,.575,x,1.55,lado);
    muro(botiquin,.36,.45,49.7,1.65,-1);cubo(P_,carcasa,.42,.34,.14,49.7,1.08,-CW+.13);cubo(P_,piloto,.16,.05,.01,49.7,1.08,-CW+.205);cubo(P_,piloto,.05,.16,.01,49.7,1.08,-CW+.205);
    muro(electrico,.36,.45,53.8,1.55,-1);cubo(P_,tablero,.46,.6,.1,53.8,.82,-CW+.11);
    for(const x of[9.8,63.2])muro(nofumar,.34,.425,x,1.55,-1);
    for(const x of[1.5,42]){muro(alarma,.32,.4,x,1.95,1);cubo(P_,rojo,.2,.2,.07,x,1.35,CW-.095);
      pon(P_,pulsador,.17,.17,x,1.35,CW-.132,Math.PI)}
    /* escaleras de evacuación (2.º piso) */
    if(f===1)for(const [x,lado] of [[12.5,-1],[29.5,1],[46.5,-1]])
      {pon(P_,salida(FRENTE,'ESCALERA'),1.15,.43,x,2.38,lado*(CW-.13),lado>0?Math.PI:0);
       cubo(P_,carcasa,1.19,.47,.03,x,2.38,lado*(CW-.108));for(const d of[-.46,.46])cubo(P_,varilla,.02,.24,.02,x+d,2.72,lado*(CW-.108))}
    /* 4 · luces de emergencia y detectores de humo */
    for(let x=5;x<L;x+=10){
      cubo(P_,carcasa,.42,.16,.09,x+3.2,2.56,-CW+.11);for(const d of[-.12,.12])cubo(P_,foco,.1,.09,.02,x+3.2+d,2.56,-CW+.165);
      cubo(P_,carcasa,.18,.05,.18,x+1.2,H-.1,.55);cubo(P_,piloto,.03,.015,.03,x+1.2,H-.133,.55)}
    /* 5 · galones de evacuación en el centro del pasillo, apuntando a la salida más cercana.
       Donde cambia el sentido (a mitad de camino entre dos salidas) no se pinta nada. */
    const piso=T('piso',256,128,(c,w,h)=>{c.strokeStyle='#3dff9a';c.lineWidth=26;c.lineJoin=c.lineCap='round';
      for(const x of[40,105,170]){c.beginPath();c.moveTo(x,22);c.lineTo(x+44,64);c.lineTo(x,106);c.stroke()}});
    const cortes=exits.slice(1).map((b,i)=>(b+exits[i])/2);
    for(let x=3;x<L-1;x+=4){if(cortes.some(q=>Math.abs(q-x)<2))continue;
      const m=pon(P_,piso,1.1,.55,x,.022,0,0);m.rotation.set(-Math.PI/2,0,cercana(x)>x?0:Math.PI);m.material.color.setHex(0xffffff);m.material.transparent=true;m.material.depthWrite=false}
    /* 6 · dentro de cada aula: salida sobre la puerta, zona segura, luz de emergencia y detector */
    for(const r of rooms.filter(r=>r.f===f)){
      const z=r.s*(CW+.072),ry=r.s>0?0:Math.PI;
      pon(P_,salida(r.s*Math.sign(r.X(1)-r.X(0))>0?DER:IZQ),.8,.3,r.X(.85),2.4,z,ry);
      pon(P_,zonaSegura,.4,.5,r.X(1.85),1.65,z,ry);
      cubo(P_,carcasa,.36,.14,.09,r.X(2.8),2.52,r.s*(CW+.11));for(const d of[-.1,.1])cubo(P_,foco,.08,.08,.02,r.X(2.8)+d,2.52,r.s*(CW+.165));
      cubo(P_,carcasa,.18,.05,.18,r.X(2.7),H-.05,r.Z(3));cubo(P_,piloto,.03,.015,.03,r.X(2.7),H-.083,r.Z(3));
    }
  }

  /* 7 · exteriores: punto de reunión, zonas seguras y salidas (coordenadas del mundo) */
  const poste=(t,w,h,x,z,ry=0,y=1.55)=>{cylM(varilla,.05,.05,y,x,y/2,z,8);
    const n=new THREE.Vector3(Math.sin(ry),0,Math.cos(ry));
    pon(scene,t,w,h,x+n.x*.03,y+h/2,z+n.z*.03,ry);pon(scene,t,w,h,x-n.x*.03,y+h/2,z-n.z*.03,ry+Math.PI);solid(x,z,.14)};
  poste(reunion,1.4,1.4,44.2,16,-Math.PI/2);                              /* junto a la pintura ZONA DE SEGURIDAD */
  poste(reunion,1.2,1.2,PAV.x+20,PAV.z+11.6);
  poste(zonaSegura,.8,1,PAV.x+44,PAV.z+11.6);
  poste(salida(DER),1.7,.64,PAV.x+L+4.4,PAV.z+3.2,-Math.PI/2);
  poste(salida(FRENTE,'SALIDA'),1.7,.64,10.2,-146,0,1.9);                 /* camino hacia la salida del campus */
}
