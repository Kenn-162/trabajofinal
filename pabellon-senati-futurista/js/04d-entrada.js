/* ════════════════════════════════════════════════════════════
   04d · INGRESO SENATI: frente cerrado con rejas
   Vista desde la calle (Panamericana), de izquierda a derecha:
   PORTÓN DE CARROS Y MOTOS · puerta de SALIDA · CASETA DE
   VIGILANCIA · puerta de ENTRADA · PORTÓN DE CARROS Y MOTOS.
   (Desde la calle se mira hacia +z, así que la izquierda es +x.)
   Los guardias se colocan en js/05b-guardias.js.
   ════════════════════════════════════════════════════════════ */

/* cartel de lienzo reutilizable: plano con textura propia */
function cartel(parent,t,w,h,x,y,z,ry=0){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true}));
  m.position.set(x,y,z);m.rotation.y=ry;parent.add(m);return m}
/* texto de una o varias líneas sobre fondo de color */
function texCartel(w,h,bg,lineas,fg='#fff'){return tex(w,h,(c)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=fg;c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
  c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';const hs=(h-20)/lineas.length;
  lineas.forEach((t,i)=>{let s=hs*.72;do{c.font='900 '+s+'px "Barlow Condensed",Arial Narrow,Arial';s-=2}while(c.measureText(t).width>w-34&&s>8);c.fillText(t,w/2,10+hs*(i+.52))})})}

{
  const Z=-159.8,ZI=-155.2,HR=3.2;                      /* línea del frente · fin de los pasillos · altura de reja */
  const azul=S(0x1646a0,.4,{metalness:.6,envMapIntensity:.9}),osc=S(0x0d2f6b,.5,{metalness:.5}),
        reja=S(0x1d2430,.45,{metalness:.7,envMapIntensity:.8}),blanco=S(0xeef0f2,.6),amar=S(0xf2c038,.55),
        vidrio=new THREE.MeshStandardMaterial({color:0x9fd0ee,roughness:.08,metalness:.5,transparent:true,opacity:.28,depthWrite:false});

  /* todos los barrotes van en una sola malla instanciada */
  const barras=[];
  const barra=(x,z,y0,y1)=>barras.push([x,(y0+y1)/2,z,y1-y0]);
  /* paño de reja recto entre (x0,z0) y (x1,z1), alineado con un eje */
  function pano(x0,z0,x1,z1,choca=true,h=HR){
    const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/.18));
    for(let i=0;i<=n;i++)barra(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n,.08,h);
    for(const y of[.22,1.35,h-.28])boxM(reja,Math.min(x0,x1)-.03,Math.max(x0,x1)+.03,y,y+.08,Math.min(z0,z1)-.03,Math.max(z0,z1)+.03);
    if(choca)obst(Math.min(x0,x1)-.05,Math.max(x0,x1)+.05,Math.min(z0,z1)-.05,Math.max(z0,z1)+.05)}
  const pilar=(x,z=Z,h=3.75)=>{boxM(azul,x-.15,x+.15,0,h,z-.15,z+.15);boxM(osc,x-.2,x+.2,h,h+.12,z-.2,z+.2)};

  /* ── frente fijo y pilares ── */
  pano(-12.8,Z,-12.4,Z);pano(-6.6,Z,-6.2,Z);pano(-1.8,Z,-1.2,Z);pano(1.8,Z,2.6,Z);pano(9.2,Z,9.6,Z);
  [-12.65,-12.4,-6.6,-1.2,1.8,2.6,9.4].forEach(x=>pilar(x));

  /* línea de espera, franja del piso y letrero de una puerta */
  function rotulos(a,b,nombre,col,anchoCartel,zFin){
    const t=texCartel(512,128,col,[nombre]),cx=(a+b)/2;
    cartel(scene,t,anchoCartel,anchoCartel/4,cx,3.2,Z-.19,Math.PI);cartel(scene,t,anchoCartel,anchoCartel/4,cx,3.2,zFin+.19,0);
    const piso=tex(256,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle=col;c.fillRect(8,8,w-16,h-16);c.fillStyle='#fff';c.font='900 52px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(nombre,w/2,h/2,w-30)});
    const an=Math.min(2.4,b-a-.1),m=cartel(scene,piso,an,an/2,cx,.024,-157.2,0);m.rotation.set(-Math.PI/2,0,nombre==='ENTRADA'?Math.PI:0);
    boxM(amar,a+.1,b-.1,.004,.022,Z-1.05,Z-.87)}

  /* ── puerta de SALIDA: pasillo cercado con rejas a los costados y por arriba ── */
  {const a=-1.2,b=1.8;
    pano(a,Z,a,ZI);pano(b,Z,b,ZI);pilar(a,ZI,3.3);pilar(b,ZI,3.3);
    for(let z=Z;z<=ZI+.01;z+=.42)boxM(reja,a,b,HR+.02,HR+.07,z-.025,z+.025);
    for(const x of[a,(a+b)/2,b])boxM(reja,x-.035,x+.035,HR-.04,HR+.04,Z,ZI);
    pano(a+.2,Z+.2,a+.2,Z+1.65,false,2.5);
    boxM(azul,a,b,2.72,2.84,Z-.08,Z+.08);
    rotulos(a,b,'SALIDA','#b3201b',2.6,ZI)}

  /* ── puerta de ENTRADA: del tamaño de una puerta normal (1.2 m × 2.2 m), pegada a la caseta ── */
  {const a=-6.2,b=-5.0,HP=2.2;
    pano(-6.6,Z,-6.6,ZI);pano(a,Z+.05,a,ZI,true);pano(b,Z,b,ZI);
    for(const x of[a,b]){boxM(azul,x-.07,x+.07,0,HP+.12,Z-.09,Z+.09);boxM(azul,x-.06,x+.06,0,HR+.1,Z-.06,Z+.06)}
    boxM(azul,a-.07,b+.07,HP,HP+.12,Z-.09,Z+.09);                                          /* dintel */
    for(let x=a+.18;x<b-.05;x+=.18)barra(x,Z,HP+.12,HR);                                   /* reja sobre la puerta */
    boxM(reja,a,b,HR-.08,HR,Z-.03,Z+.03);
    for(let z=Z;z<=ZI+.01;z+=.42)boxM(reja,a,b,HR-.02,HR+.03,z-.025,z+.025);              /* techo del pasillo */
    for(const x of[a,b])boxM(reja,x-.03,x+.03,HR-.06,HR+.02,Z,ZI);
    pilar(a,ZI,3.3);pilar(b,ZI,3.3);
    /* hoja abierta hacia adentro, con marco y manija */
    const xh=a+.1,z0=Z+.14,z1=z0+1.04;pano(xh,z0,xh,z1,false,HP-.04);
    for(const z of[z0,z1])boxM(azul,xh-.035,xh+.035,.06,HP-.02,z-.035,z+.035);
    for(const y of[.06,HP-.09])boxM(azul,xh-.035,xh+.035,y,y+.07,z0,z1);
    boxM(amar,xh+.04,xh+.09,1.02,1.1,z1-.22,z1-.08);
    rotulos(a,b,'ENTRADA','#0b7a3b',1.5,ZI)}

  /* ── caseta de vigilancia, entre las dos puertas ── */
  {const x0=-5,x1=-1.8,z0=-161.3,z1=-157.5;
    boxM(blanco,x0,x1,0,.1,z0,z1);
    for(const [a,b,c,d] of [[x0,x1,z0,z0+.12],[x0,x1,z1-.12,z1],[x0,x0+.12,z0,z1],[x1-.12,x1,z0,z1]]){
      boxM(blanco,a,b,.1,1.05,c,d);boxM(azul,a-.01,b+.01,1.05,1.14,c-.01,d+.01);boxM(vidrio,a+.04,b-.04,1.14,2.5,c+.04,d-.04);boxM(blanco,a,b,2.5,2.82,c,d)}
    for(const x of[x0+.07,x1-.07])for(const z of[z0+.07,z1-.07])boxM(azul,x-.09,x+.09,.1,2.82,z-.09,z+.09);
    for(const x of[(x0+x1)/2])for(const z of[z0+.06,z1-.06])boxM(azul,x-.03,x+.03,1.14,2.5,z-.05,z+.05);
    boxM(azul,x0-.35,x1+.35,2.82,3.02,z0-.4,z1+.4);boxM(osc,x0-.15,x1+.15,3.02,3.14,z0-.2,z1+.2);
    boxM(S(0x6b4a2f,.7),x0+.3,x1-.3,.84,.92,z0+.14,z0+.75);                              /* mostrador */
    boxM(S(0x10151d,.3,{emissive:0x2bd7ff,emissiveIntensity:.4}),x0+.5,x0+1.05,.98,1.34,z0+.45,z0+.5);   /* monitor de cámaras */
    const t=texCartel(512,96,'#0d2f6b',['VIGILANCIA · SEGURIDAD']);
    cartel(scene,t,2.9,.3,(x0+x1)/2,2.66,z0-.012,Math.PI);cartel(scene,t,2.9,.3,(x0+x1)/2,2.66,z1+.012,0);
    cartel(scene,texCartel(512,192,'#f5c400',['CONTROL DE INGRESO','MUESTRE SU CARNET'],'#14161a'),1.9,.7,(x0+x1)/2,.57,z0-.014,Math.PI);
    obst(x0,x1,z0,z1);
    /* baliza ámbar en el techo */
    cylM(new THREE.MeshBasicMaterial({color:0xffa31a}),.13,.16,.22,-3.4,3.25,-159.4,10)}

  /* ── portón de carros y motos (corredizo, abierto en su mayor parte) ── */
  {pano(7.3,Z+.28,12.9,Z+.28,false,2.7);                                                   /* hoja corrida hacia el lado izquierdo */
    for(const x of[8,12])cylM(carTire,.13,.13,.1,x,.13,Z+.28,10).rotation.x=Math.PI/2;
    boxM(osc,2.7,13,0,.04,Z+.23,Z+.33);                                                    /* riel */
    obst(9.5,12.9,Z+.2,Z+.36);
    boxM(azul,2.6,9.4,3.75,3.95,Z-.1,Z+.1);
    const t=texCartel(1024,128,'#0d2f6b',['INGRESO DE VEHÍCULOS Y MOTOS']);
    cartel(scene,t,5,.625,6,4.3,Z-.12,Math.PI);cartel(scene,t,5,.625,6,4.3,Z+.12,0);
    /* pluma levantada */
    boxM(amar,8.75,9.15,0,1.15,-161.1,-160.7);obst(8.75,9.15,-161.1,-160.7);
    const franjas=tex(256,24,(c,w,h)=>{c.fillStyle='#f2f2f0';c.fillRect(0,0,w,h);c.fillStyle='#c4231a';for(let x=0;x<w;x+=48)c.fillRect(x,0,24,h)});
    const p=new THREE.Group();p.position.set(8.95,1.08,-160.9);p.rotation.z=-1.6;scene.add(p);
    const br=new THREE.Mesh(new THREE.BoxGeometry(4.6,.13,.13),new THREE.MeshStandardMaterial({map:franjas,roughness:.5}));br.position.x=-2.3;br.castShadow=true;p.add(br);
    /* rompemuelle amarillo y negro + línea de PARE */
    for(let i=0;i<12;i++)boxM(i%2?carDark:amar,2.8+i*.52,3.32+i*.52,0,.07,-157.7,-157.3);
    const pare=tex(512,192,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,22);c.font='900 140px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('PARE',w/2,112)});
    cartel(scene,pare,5.4,2,6,.026,-162.9,0).rotation.set(-Math.PI/2,0,Math.PI);
  }

  /* ── segundo portón de carros y motos, junto a la puerta de ENTRADA (corredizo) ── */
  {pano(-16.4,Z+.28,-10.8,Z+.28,false,2.7);
    for(const x of[-15.8,-11.4])cylM(carTire,.13,.13,.1,x,.13,Z+.28,10).rotation.x=Math.PI/2;
    boxM(osc,-16.5,-6.7,0,.04,Z+.23,Z+.33);
    obst(-16.4,-12.8,Z+.2,Z+.36);
    boxM(azul,-12.4,-6.6,3.75,3.95,Z-.1,Z+.1);
    const t=texCartel(1024,128,'#0d2f6b',['INGRESO DE VEHÍCULOS Y MOTOS']);
    cartel(scene,t,4.8,.6,-9.5,4.3,Z-.12,Math.PI);cartel(scene,t,4.8,.6,-9.5,4.3,Z+.12,0);
    boxM(amar,-12.3,-11.9,0,1.15,-161.1,-160.7);obst(-12.3,-11.9,-161.1,-160.7);
    const franjas=tex(256,24,(c,w,h)=>{c.fillStyle='#f2f2f0';c.fillRect(0,0,w,h);c.fillStyle='#c4231a';for(let x=0;x<w;x+=48)c.fillRect(x,0,24,h)});
    const p=new THREE.Group();p.position.set(-12.1,1.08,-160.9);p.rotation.z=1.6;scene.add(p);
    const br=new THREE.Mesh(new THREE.BoxGeometry(4.6,.13,.13),new THREE.MeshStandardMaterial({map:franjas,roughness:.5}));br.position.x=2.3;br.castShadow=true;p.add(br);
    for(let i=0;i<10;i++)boxM(i%2?carDark:amar,-12.1+i*.52,-11.58+i*.52,0,.07,-157.7,-157.3);
    const pare=tex(512,192,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,22);c.font='900 140px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('PARE',w/2,112)});
    cartel(scene,pare,4.8,1.8,-9.5,.026,-162.9,0).rotation.set(-Math.PI/2,0,Math.PI);
    asphalt(-13,-8.9,-159.9,-151.9,8);                                                   /* empalme con la calzada */
  }

  /* barrotes instanciados */
  {const im=new THREE.InstancedMesh(new THREE.CylinderGeometry(.022,.022,1,6),reja,barras.length),d=new THREE.Object3D();
    barras.forEach(([x,y,z,h],i)=>{d.position.set(x,y,z);d.scale.set(1,h,1);d.updateMatrix();im.setMatrixAt(i,d.matrix)});im.castShadow=true;im.frustumCulled=false;scene.add(im)}

  /* ── marquesina con el letrero INGRESO SENATI sobre las puertas y la caseta ── */
  {for(const x of[-6.45,1.8])boxM(azul,x-.13,x+.13,3.75,4.7,Z-.13,Z+.13);
    boxM(osc,-6.6,2.1,4.75,6.15,Z-.2,Z+.2);box(0xe9ebed,-6.75,2.3,6.15,6.3,Z-.35,Z+.35);
    const ing=tex(1536,208,(c,w,h)=>{c.fillStyle='#1646a0';c.fillRect(0,0,w,h);c.fillStyle='#f5b700';c.fillRect(0,h-14,w,14);logo(c,150,h*.47,68,'#ffffff');c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='900 140px "Barlow Condensed",Arial Narrow,Arial';c.fillText('INGRESO SENATI',880,h*.49,1180)});
    cartel(scene,ing,8.5,1.15,-2.25,5.45,Z-.215,Math.PI);cartel(scene,ing,8.5,1.15,-2.25,5.45,Z+.215,0)}

  /* ── señales en postes ── */
  const poste=(x,z,t,w,h,y=1.9)=>{cylM(S(0x7a818b,.4,{metalness:.7}),.05,.05,y,x,y/2,z,8);
    cartel(scene,t,w,h,x,y+h/2,z-.03,Math.PI);cartel(scene,t,w,h,x,y+h/2,z+.03,0);solid(x,z,.14)};
  const vel=tex(256,256,(c)=>{c.fillStyle='#fff';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.strokeStyle='#d0201c';c.lineWidth=26;c.beginPath();c.arc(128,128,108,0,7);c.stroke();c.fillStyle='#111';c.textAlign='center';c.textBaseline='middle';c.font='900 112px Arial';c.fillText('10',128,116);c.font='900 36px Arial';c.fillText('km/h',128,188)});
  poste(10.2,-162.4,vel,1,1);
  poste(-14.2,-162.4,texCartel(384,256,'#1646a0',['ZONA VIGILADA','CÁMARAS DE','SEGURIDAD 24 H']),1.35,.9);

  /* cámaras de seguridad sobre los pilares */
  for(const x of[-12.65,2.6,9.4]){boxM(blanco,x-.13,x+.13,3.92,4.12,Z-.55,Z-.1);boxM(carDark,x-.07,x+.07,3.96,4.08,Z-.58,Z-.55)}

  /* placa SENATI ① 3540 en el cerco, a la derecha vista desde la calle */
  {const sg=tex(512,128,(c,w,h)=>{c.fillStyle='#1646a0';c.fillRect(0,0,w,h);c.strokeStyle='#8fb4f2';c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);
      logo(c,70,64,34,'#ffffff');c.fillStyle='#fff';c.font='900 64px "Barlow Condensed",Arial Narrow,Arial';c.textAlign='left';c.textBaseline='middle';c.fillText('SENATI',122,66);
      c.beginPath();c.arc(338,64,32,0,7);c.fill();c.fillStyle='#1646a0';c.font='bold 44px Arial';c.textAlign='center';c.fillText('1',338,66);
      c.fillStyle='#fff';c.font='900 58px Arial';c.textAlign='left';c.fillText('3540',386,68)});
    cartel(scene,sg,4.4,1.1,-19.6,2.55,Z-.13,Math.PI)}
}
