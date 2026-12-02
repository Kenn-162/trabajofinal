/* ════════════════════════════════════════════════════════════
   04h · VEREDAS junto a las pistas y cruces peatonales.
   ════════════════════════════════════════════════════════════ */
{
  const baldosa=tex(128,128,(c,w,h)=>{c.fillStyle='#c4c7ca';c.fillRect(0,0,w,h);noise(c,w,h,300,.14,130,225);c.strokeStyle='#92979d';c.lineWidth=4;c.strokeRect(0,0,w,h)});
  baldosa.wrapS=baldosa.wrapT=THREE.RepeatWrapping;
  const sardinel=S(0xd97a0b,.65);                          /* bordillo naranja, como en las fotos */
  const SA=33,SB=38;                                          /* calle pabellón / Gráficas: de bordillo a bordillo (5 m) */
  /* losa de vereda; «borde» indica de qué lado está la pista para pintar ahí el sardinel */
  function vereda(x0,x1,z0,z1,borde){
    const t=baldosa.clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set((x1-x0)/1.1,(z1-z0)/1.1);t.needsUpdate=true;
    const m=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,.1,z1-z0),new THREE.MeshStandardMaterial({map:t,roughness:.92,metalness:.02,envMapIntensity:.2}));
    m.position.set((x0+x1)/2,.03,(z0+z1)/2);m.receiveShadow=true;scene.add(m);
    if(borde==='x0')boxM(sardinel,x0-.12,x0+.06,0,.095,z0,z1);if(borde==='x1')boxM(sardinel,x1-.06,x1+.12,0,.095,z0,z1);
    if(borde==='z0')boxM(sardinel,x0,x1,0,.095,z0-.12,z0+.06);if(borde==='z1')boxM(sardinel,x0,x1,0,.095,z1-.06,z1+.12)}
  function cebra(x0,x1,z0,z1,aLoLargoDeX){                    /* franjas blancas; el peatón avanza en X o en Z */
    const [a,b]=aLoLargoDeX?[x0,x1]:[z0,z1];
    for(let q=a+.2;q<b-.4;q+=.95){const m=new THREE.Mesh(new THREE.PlaneGeometry(aLoLargoDeX?.5:x1-x0,aLoLargoDeX?z1-z0:.5),new THREE.MeshBasicMaterial({color:0xeceee9}));
      m.rotation.x=-Math.PI/2;m.position.set(aLoLargoDeX?q+.25:(x0+x1)/2,.03,aLoLargoDeX?(z0+z1)/2:q+.25);scene.add(m)}}

  /* ── PAVIMENTO de la calle pabellón / Gráficas (como en las fotos): paños de concreto gris claro con juntas ── */
  const concreto=tex(512,512,(c,w,h)=>{c.fillStyle='#a4a5a3';c.fillRect(0,0,w,h);noise(c,w,h,2600,.12,105,200);
    for(let i=0;i<12;i++){c.fillStyle='rgba(75,75,72,.07)';c.beginPath();c.ellipse(Math.random()*w,Math.random()*h,20+Math.random()*70,10+Math.random()*30,Math.random()*3,0,7);c.fill()}
    c.strokeStyle='rgba(60,62,62,.7)';c.lineWidth=4;c.strokeRect(0,0,w,h)});
  function pavimento(x0,x1,z0,z1){
    const t=concreto.clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set((x1-x0)/3.3,(z1-z0)/3.3);t.needsUpdate=true;
    plane(new THREE.MeshStandardMaterial({map:t,roughness:.95,metalness:.01,envMapIntensity:.12}),x1-x0,z1-z0,(x0+x1)/2,.008,(z0+z1)/2)}
  pavimento(-121.2,-5.8,SA,SB);                               /* toda la calle */
  pavimento(-5.8,5.8,24,44);                                  /* cruce con la calzada de ingreso */
  const blanco=0xf2f3ee;
  for(const x of[-5,-3.4,-1.8,-.2,1.4])lineX(x,27.2,44,blanco,.95,.13);   /* líneas blancas del cruce */
  lineY(-5,5.8,36.4,blanco,.95,.13);
  const franja=0xc9c9c3;                                      /* franja clara en diagonal, como en la foto */
  {const m=new THREE.Mesh(new THREE.PlaneGeometry(14,.42),new THREE.MeshBasicMaterial({color:franja,transparent:true,opacity:.55,depthWrite:false}));
    m.rotation.set(-Math.PI/2,0,.2);m.position.set(-6.6,.011,35.5);scene.add(m)}
  for(const [x,z] of [[-10.5,35.2],[-31,36.4],[-63,35.0],[-97,36.0]]){          /* buzones y tapas */
    const tapa=new THREE.Mesh(new THREE.CircleGeometry(.34,24),S(0x6d6f70,.7,{metalness:.4}));tapa.rotation.x=-Math.PI/2;tapa.position.set(x,.014,z);scene.add(tapa)}
  {const t=tex(512,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='rgba(55,135,118,.82)';c.beginPath();c.ellipse(w/2,h/2,250,122,0,0,7);c.fill();
      c.fillStyle='#e8efe8';c.textAlign='center';c.textBaseline='middle';c.font='bold 46px Arial';c.fillText('ZONA DE SEGURIDAD',w/2,h/2,420)});
    for(const x of[-19,-72]){const m=plane(new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.95}),5.2,2.5,x,.015,35.5,-Math.PI/2);m.rotation.z=Math.PI/2}}

  /* esquina redondeada con sardinel amarillo. sg = -1 esquina norte (lado pabellón), +1 esquina sur (lado Gráficas) */
  const RC=3;
  function esquina(zBorde,sg){
    const cx=-8.8,cz=zBorde+sg*RC,sh=new THREE.Shape();        /* la forma se dibuja en (x, -z) */
    sh.moveTo(-9,-zBorde);sh.lineTo(cx,-zBorde);
    for(let i=1;i<=16;i++){const a=i/16*Math.PI/2;sh.lineTo(cx+RC*Math.sin(a),-(cz-sg*RC*Math.cos(a)))}
    sh.lineTo(-9,-cz);sh.closePath();
    const t=baldosa.clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/1.1,1/1.1);t.needsUpdate=true;
    const geo=new THREE.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false,curveSegments:2});
    const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:t,roughness:.92,metalness:.02,envMapIntensity:.2}));
    m.rotation.x=-Math.PI/2;m.position.y=-.02;m.receiveShadow=true;scene.add(m);
    for(let i=0;i<16;i++){const p=k=>{const a=k/16*Math.PI/2;return[cx+RC*Math.sin(a),cz-sg*RC*Math.cos(a)]},[ax,az]=p(i),[bx,bz]=p(i+1);
      const s=new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(bx-ax,bz-az)+.03,.095,.18),sardinel);s.position.set((ax+bx)/2,.0475,(az+bz)/2);s.rotation.y=-Math.atan2(bz-az,bx-ax);scene.add(s)}}

  /* ── calzada de ingreso: vereda a cada lado, desde los portones hasta la pista sur ── */
  for(const [z0,z1] of [[-150,SA-RC],[SB+RC,60]])vereda(-9,-5.8,z0,z1,'x1');
  esquina(SA,-1);esquina(SB,1);
  vereda(5.8,9,-150,60,'x0');
  cebra(-9,-5.8,SA,SB,false);                                 /* cruce de la calle del pabellón */
  cebra(-5.8,5.8,-150,-147.6,true);                           /* cruce junto al ingreso */
  cebra(-5.8,5.8,28.2,30.6,true);cebra(-5.8,5.8,55.2,57.6,true);

  /* ── calle entre Artes Gráficas y el pabellón ──
     lado pabellón: vereda de losetas con bordillo naranja · lado Gráficas: bordillo naranja, franja de césped, senda junto al muro y sauces */
  vereda(-121.2,-9,30.35,SA,'z1');
  boxM(sardinel,-121.2,-9,0,.13,SB-.02,SB+.2);
  {const g=gm.map.clone();g.wrapS=g.wrapT=THREE.RepeatWrapping;g.repeat.set(112/4,2.2/4);g.needsUpdate=true;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(112.2,2.2),new THREE.MeshStandardMaterial({map:g,roughness:1,metalness:0,envMapIntensity:.18}));
    m.rotation.x=-Math.PI/2;m.position.set(-65.1,.02,SB+.2+1.1);m.receiveShadow=true;scene.add(m)}
  vereda(-121.2,-9,SB+2.4,41,null);                           /* senda de losetas pegada al muro de Gráficas */
  tree(-96,SB+1.3,1);tree(-52,SB+1.3,1.05);tree(-27,SB+1.3,.95);
  cebra(-45,-42.6,SA,SB,false);

  /* ── pista oeste ── */
  for(const [z0,z1] of [[-146,SA],[SB,60]])vereda(-123,-121.2,z0,z1,'x0');
  boxM(sardinel,-123,-121.2,0,.095,SA-.06,SA+.12);boxM(sardinel,-123,-121.2,0,.095,SB-.18,SB);
  vereda(-130.8,-129,-146,60,'x1');
  cebra(-123,-121.2,SA,SB,false);cebra(-129,-123,28,30.4,true);

  /* ── pista sur (el muro queda al otro lado) ── */
  for(const [x0,x1] of [[-174,-130.8],[-121.2,-9],[9,174]])vereda(x0,x1,57.8,60,'z1');
  cebra(-5.8,5.8,57.8,60,true);cebra(-129,-123,57.8,60,true);cebra(-1.3,1.3,60,66.2,false);       /* hacia la puerta del muro sur */

  /* quienes caminan por estas veredas van a un destino: js/05d-rutinas.js */
}
