/* ════════════════════════════════════════════════════════════
   04g · EXTINTORES colgados en la pared y TACHOS del punto ecológico
   ════════════════════════════════════════════════════════════ */
{
  const rojo=S(0xcc1410,.25,{metalness:.35,envMapIntensity:1.1}),negro=S(0x15171b,.55),bronce=S(0xc89b3c,.3,{metalness:.9,envMapIntensity:1.2}),
        acero=S(0xb9c0c8,.3,{metalness:.85,envMapIntensity:1.1}),placaM=S(0xf4f5f6,.6),franja=S(0xc8201c,.5);
  const etiqueta=tex(256,256,(c,w,h)=>{c.fillStyle='#f6f3ea';c.fillRect(0,0,w,h);c.fillStyle='#c8201c';c.fillRect(0,0,w,58);c.textAlign='center';c.textBaseline='middle';
    c.fillStyle='#fff';c.font='900 38px Arial';c.fillText('EXTINTOR',w/2,31);c.fillStyle='#14161a';c.font='900 54px Arial';c.fillText('PQS 6 kg',w/2,100);
    [['A','#1c8a3c'],['B','#c8201c'],['C','#1646a0']].forEach(([l,col],i)=>{c.fillStyle=col;c.fillRect(37+i*66,142,52,52);c.fillStyle='#fff';c.font='900 38px Arial';c.fillText(l,63+i*66,170)});
    c.fillStyle='#555';c.font='bold 21px Arial';c.fillText('JALE · APUNTE · PRESIONE',w/2,228)});
  const manometro=tex(64,64,(c)=>{c.fillStyle='#fff';c.beginPath();c.arc(32,32,31,0,7);c.fill();c.strokeStyle='#1c8a3c';c.lineWidth=10;c.beginPath();c.arc(32,32,21,-2.3,-.8);c.stroke();c.strokeStyle='#111';c.lineWidth=4;c.beginPath();c.moveTo(32,32);c.lineTo(38,15);c.stroke()});

  function pieza(grp,geo,mat,x,y,z){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;grp.add(m);return m}
  const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d),cy=(a,b,h,n=18)=>new THREE.CylinderGeometry(a,b,h,n);
  /* geometrías compartidas: el cilindro con hombro redondeado es un torno */
  const cuerpoG=new THREE.LatheGeometry([[0,0],[.085,0],[.097,.015],[.097,.43],[.088,.47],[.062,.5],[.03,.515],[.028,.53],[0,.53]].map(p=>new THREE.Vector2(...p)),24);
  const etiqG=new THREE.CylinderGeometry(.099,.099,.25,24,1,true,-1.15,2.3);
  const mangueraG=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[.03,.555,0],[.13,.55,.02],[.15,.42,.05],[.13,.25,.07],[.08,.17,.085]].map(p=>new THREE.Vector3(...p))),24,.014,8);
  const etiqM=new THREE.MeshStandardMaterial({map:etiqueta,roughness:.5}),manoM=new THREE.MeshBasicMaterial({map:manometro,transparent:true});

  /* extintor sobre su repisa. Origen: la cara de la pared; el frente mira a +z */
  function extintor(){const e=new THREE.Group();
    pieza(e,bx(.42,.84,.018),placaM,0,1.13,.009);                                   /* placa de montaje */
    for(const y of[.74,1.52])pieza(e,bx(.42,.045,.022),franja,0,y,.012);
    pieza(e,bx(.3,.035,.24),acero,0,.82,.14);                                       /* repisa donde se apoya */
    for(const x of[-.12,.12]){const s=pieza(e,bx(.025,.025,.23),acero,x,.765,.11);s.rotation.x=-.62}
    const z=.135,y0=.838;
    pieza(e,cuerpoG,rojo,0,y0,z);pieza(e,etiqG,etiqM,0,y0+.24,z);
    pieza(e,cy(.099,.099,.02),negro,0,y0+.012,z);                                    /* zócalo */
    pieza(e,cy(.103,.103,.032),acero,0,y0+.405,z);                                   /* abrazadera a la placa */
    pieza(e,cy(.034,.034,.06,12),bronce,0,y0+.555,z);                                /* válvula */
    pieza(e,bx(.15,.022,.035),negro,.025,y0+.6,z);const pal=pieza(e,bx(.14,.018,.032),negro,.03,y0+.638,z);pal.rotation.z=.2;
    pieza(e,new THREE.TorusGeometry(.022,.005,8,16),bronce,-.055,y0+.6,z+.02);       /* seguro */
    pieza(e,new THREE.CircleGeometry(.03,20),manoM,-.002,y0+.55,z+.036);
    pieza(e,mangueraG,negro,0,y0,z);const boq=pieza(e,cy(.018,.027,.07,10),negro,.078,y0+.14,z+.088);boq.rotation.z=.5;
    return e}

  /* tacho de reciclaje: cuerpo redondeado, tapa vaivén y etiqueta. Frente a +z */
  const perfil=(w,d,r)=>{const s=new THREE.Shape(),x=-w/2,y=-d/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+d-r);s.quadraticCurveTo(x+w,y+d,x+w-r,y+d);s.lineTo(x+r,y+d);s.quadraticCurveTo(x,y+d,x,y+d-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
  const prisma=(w,d,r,h,bis)=>{const g=new THREE.ExtrudeGeometry(perfil(w,d,r),{depth:h,bevelEnabled:true,bevelSize:bis,bevelThickness:bis,bevelSegments:3,curveSegments:8});g.rotateX(-Math.PI/2);return g};
  const baseG=prisma(.3,.25,.06,.04,.008),cuerpoT=prisma(.34,.28,.07,.62,.012),aroG=prisma(.36,.3,.075,.035,.008),tapaG=prisma(.3,.24,.09,.045,.035);
  const TIPOS=[['ORGÁNICOS',0x8a4524],['VIDRIO',0x167a4a],['PLÁSTICO',0xe9e6da],['PAPEL',0x1646a0],['GENERAL',0x24272c]];
  const mats_=TIPOS.map(([n,c])=>({cuerpo:S(c,.38,{metalness:.2,envMapIntensity:.9}),
    et:new THREE.MeshBasicMaterial({color:0xdddddd,map:tex(256,256,(x,w,h)=>{const claro=n==='PLÁSTICO',tinta=claro?'#14161a':'#ffffff';
      x.fillStyle='#'+c.toString(16).padStart(6,'0');x.fillRect(0,0,w,h);x.strokeStyle=tinta;x.lineWidth=5;x.strokeRect(6,6,w-12,h-12);
      x.fillStyle=tinta;x.textAlign='center';x.textBaseline='middle';x.font='130px Arial';x.fillText('♻',w/2,96);let s=52;do{x.font='900 '+s+'px "Barlow Condensed",Arial Narrow,Arial';s-=2}while(x.measureText(n).width>w-26);x.fillText(n,w/2,206)})})}));
  function tacho(i){const t=new THREE.Group(),m=mats_[i];
    pieza(t,baseG,negro,0,.008,0);pieza(t,cuerpoT,m.cuerpo,0,.062,0);pieza(t,aroG,acero,0,.7,0);pieza(t,tapaG,m.cuerpo,0,.778,0);
    pieza(t,bx(.2,.075,.014),negro,0,.8,.153);                                      /* boca */
    pieza(t,new THREE.PlaneGeometry(.25,.25),m.et,0,.42,.155);
    return t}

  for(const f of[0,1]){
    for(const x of[8,25,40,58]){const e=extintor();e.position.set(x,0,CW-.062);e.rotation.y=Math.PI;girado[f].add(e)}
    TIPOS.forEach((_,i)=>{const t=tacho(i);t.position.set(17.46+i*.42,.012,CW-.24);t.rotation.y=Math.PI;girado[f].add(t)});
  }
}
