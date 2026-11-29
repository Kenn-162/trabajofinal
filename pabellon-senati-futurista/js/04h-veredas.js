/* ════════════════════════════════════════════════════════════
   04h · VEREDAS junto a las pistas y cruces peatonales.
   ════════════════════════════════════════════════════════════ */
{
  const baldosa=tex(128,128,(c,w,h)=>{c.fillStyle='#c4c7ca';c.fillRect(0,0,w,h);noise(c,w,h,300,.14,130,225);c.strokeStyle='#92979d';c.lineWidth=4;c.strokeRect(0,0,w,h)});
  baldosa.wrapS=baldosa.wrapT=THREE.RepeatWrapping;
  const sardinel=S(0xe4c04a,.7);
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

  /* ── calzada de ingreso: vereda a cada lado, desde los portones hasta la pista sur ── */
  for(const [z0,z1] of [[-150,32.6],[35.9,60]])vereda(-9,-5.8,z0,z1,'x1');
  vereda(5.8,9,-150,60,'x0');
  boxM(sardinel,-9,-5.8,0,.095,32.54,32.72);boxM(sardinel,-9,-5.8,0,.095,35.78,35.96);   /* sardinel de las esquinas */
  cebra(-9,-5.8,32.6,35.9,false);                             /* cruce de la calle del pabellón */
  cebra(-5.8,5.8,-150,-147.6,true);                           /* cruce junto al ingreso */
  cebra(-5.8,5.8,28.2,30.6,true);cebra(-5.8,5.8,55.2,57.6,true);

  /* ── calle entre Artes Gráficas y el pabellón: veredas más anchas ── */
  vereda(-121.2,-9,30.35,32.6,'z1');vereda(-121.2,-9,35.9,38,'z0');
  lineY(-123,-9,32.95,0xe3b93c,.8,.22);lineY(-123,-9,35.55,0xe3b93c,.8,.22);
  cebra(-45,-42.6,32.6,35.9,false);

  /* ── pista oeste ── */
  for(const [z0,z1] of [[-146,32.6],[35.9,60]])vereda(-123,-121.2,z0,z1,'x0');
  boxM(sardinel,-123,-121.2,0,.095,32.54,32.72);boxM(sardinel,-123,-121.2,0,.095,35.78,35.96);
  vereda(-130.8,-129,-146,60,'x1');
  cebra(-123,-121.2,32.6,35.9,false);cebra(-129,-123,28,30.4,true);

  /* ── pista sur (el muro queda al otro lado) ── */
  for(const [x0,x1] of [[-174,-130.8],[-121.2,-9],[9,174]])vereda(x0,x1,57.8,60,'z1');
  cebra(-5.8,5.8,57.8,60,true);cebra(-129,-123,57.8,60,true);cebra(-1.3,1.3,60,66.2,false);       /* hacia la puerta del muro sur */

  /* quienes caminan por estas veredas van a un destino: js/05d-rutinas.js */
}
