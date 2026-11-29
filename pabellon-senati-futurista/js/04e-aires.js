/* ════════════════════════════════════════════════════════════
   04e · AIRES ACONDICIONADOS del pabellón (2 por aula)
   Interior tipo split: carcasa curva, franja plateada, salida de
   aire con aleta, pantalla de temperatura, canaleta y brisa.
   Exterior: condensadora con rejilla de ventilador, soportes y tuberías.
   Todo va instanciado por piso para no bajar los FPS.
   ════════════════════════════════════════════════════════════ */
{
  /* perfil lateral de la unidad interior: x = salida desde la pared, y = altura */
  const s=new THREE.Shape();s.moveTo(0,-.17);s.lineTo(.13,-.17);s.quadraticCurveTo(.25,-.13,.265,0);s.lineTo(.255,.13);s.quadraticCurveTo(.245,.17,.2,.17);s.lineTo(0,.17);s.closePath();
  const perfil=(ancho,bisel)=>{const g=new THREE.ExtrudeGeometry(s,{depth:ancho,bevelEnabled:bisel>0,bevelSize:bisel,bevelThickness:bisel,bevelSegments:2,curveSegments:10});g.translate(0,0,-ancho/2);return g};
  const caja=(w,h,d,x,y,z,rz=0)=>{const g=new THREE.BoxGeometry(w,h,d);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g};
  const placa=(w,h,x,y,z)=>{const g=new THREE.PlaneGeometry(w,h);g.rotateY(Math.PI/2);g.translate(x,y,z);return g};
  const M=(c,r,o)=>S(c,r,o);
  const pantalla=tex(128,64,(c,w,h)=>{c.fillStyle='#07131c';c.fillRect(0,0,w,h);c.fillStyle='#4ff0ff';c.font='bold 40px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('18°C',w/2,h/2+2)});
  const brisa=tex(128,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.lineWidth=3;c.lineCap='round';
    for(let i=0;i<7;i++){const x=10+i*18,q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(80,185,255,.95)');q.addColorStop(1,'rgba(80,185,255,0)');c.strokeStyle=q;
      c.beginPath();c.moveTo(x,4);c.bezierCurveTo(x+12,40,x-12,70,x+4,h-8);c.stroke()}});
  const brisaG=new THREE.PlaneGeometry(.95,.55);brisaG.rotateY(Math.PI/2);brisaG.translate(0,-.275,0);brisaG.rotateZ(.62);brisaG.translate(.2,-.19,0);

  const interior=[
    [caja(.025,.43,1.12,.012,0,0),M(0xd5dbe2,.6)],                                   /* base en la pared */
    [perfil(1.02,.012),M(0xfbfcfd,.28,{metalness:.12,envMapIntensity:.8})],          /* carcasa */
    [caja(.012,.018,1.0,.272,-.025,0),M(0xaeb8c4,.2,{metalness:.9,envMapIntensity:1.3})],  /* franja plateada */
    [caja(.012,.045,.9,.222,-.122,0,.62),M(0x1a2028,.7)],                            /* salida de aire */
    [caja(.095,.012,.9,.235,-.178,0,-.32),M(0xdfe8f2,.3,{metalness:.2})],            /* aleta */
    [placa(.17,.075,.279,.045,.31),new THREE.MeshBasicMaterial({map:pantalla})],
    [caja(.008,.018,.12,.274,.075,-.36),M(0x1646a0,.35,{metalness:.5})],             /* distintivo azul */
    [caja(.012,.014,.014,.278,-.002,.42),new THREE.MeshBasicMaterial({color:0x35ff77})],   /* LED encendido */
    [caja(.07,.36,.1,.045,.35,-.47),M(0xe9edf1,.55)],                                /* canaleta hacia el techo */
    [brisaG,new THREE.MeshBasicMaterial({map:brisa,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide})]];

  /* unidad exterior: frente = +x (se gira según la fachada) */
  const rejilla=tex(256,192,(c,w,h)=>{c.fillStyle='#e4e8ec';c.fillRect(0,0,w,h);
    c.fillStyle='#20262e';c.beginPath();c.arc(96,96,78,0,7);c.fill();
    c.fillStyle='#4b545f';for(let k=0;k<5;k++){c.beginPath();c.moveTo(96,96);c.arc(96,96,68,k*1.256,k*1.256+.75);c.closePath();c.fill()}
    c.strokeStyle='#cfd6de';c.lineWidth=3;for(let r=18;r<=78;r+=12){c.beginPath();c.arc(96,96,r,0,7);c.stroke()}
    for(let k=0;k<8;k++){c.beginPath();c.moveTo(96,96);c.lineTo(96+78*Math.cos(k*.785),96+78*Math.sin(k*.785));c.stroke()}
    c.fillStyle='#aab3bd';c.fillRect(96-12,96-12,24,24);
    for(let y=24;y<150;y+=12){c.fillStyle='#8d97a3';c.fillRect(190,y,50,5)}
    c.fillStyle='#1646a0';c.fillRect(190,164,50,12)});
  const exterior=[
    [caja(.27,.56,.84,.145,0,0),M(0xdde2e7,.45,{metalness:.4,envMapIntensity:.7})],
    [placa(.8,.52,.282,0,0),new THREE.MeshStandardMaterial({map:rejilla,roughness:.5,metalness:.35})],
    [caja(.31,.035,.88,.155,.296,0),M(0x9aa4af,.4,{metalness:.6})],
    [caja(.3,.035,.05,.15,-.31,-.3),M(0x2b3038,.5,{metalness:.7})],
    [caja(.3,.035,.05,.15,-.31,.3),M(0x2b3038,.5,{metalness:.7})],
    [caja(.035,.34,.035,.05,-.43,.47),M(0xf3f4f5,.7)],                               /* tubería aislada */
    [caja(.035,.035,.09,.05,-.26,.445),M(0xb8733f,.35,{metalness:.9})]];             /* unión de cobre */

  for(const f of[0,1]){
    const rs=rooms.filter(r=>r.f===f),dentro=[],fuera=[];
    for(const r of rs){
      const dir=Math.sign(r.X(1)-r.X(0));
      for(const v of[1.8,4.2])dentro.push([r.X(.062),2.31,r.Z(v),dir>0?0:Math.PI]);
      for(const u of[1.7,3.8])fuera.push([r.X(u),2.45,r.s*(D+.07),-r.s*Math.PI/2]);
    }
    for(const [partes,pos] of [[interior,dentro],[exterior,fuera]])for(const [geo,mat] of partes){
      const im=new THREE.InstancedMesh(geo,mat,pos.length),d=new THREE.Object3D();
      pos.forEach(([x,y,z,ry],i)=>{d.position.set(x,y,z);d.rotation.set(0,ry,0);d.updateMatrix();im.setMatrixAt(i,d.matrix)});
      im.frustumCulled=false;g[f].add(im)}
  }
}
