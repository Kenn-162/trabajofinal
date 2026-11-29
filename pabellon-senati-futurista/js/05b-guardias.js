/* ════════════════════════════════════════════════════════════
   05b · GUARDIAS DE SEGURIDAD del ingreso.
   Usan el mismo modelo que las demás personas, con uniforme,
   gorra y chaleco reflectivo. Van directo a la escena (no a
   «people»): no pasean y no se borran con «Borrar todo».
   ════════════════════════════════════════════════════════════ */
{
  TY2.guardia={top:0x1c2534,bot:0x11151d,h:1.76};
  const chaleco=S(0xc8f000,.6,{emissive:0x3a4600,emissiveIntensity:.35}),cinta=S(0xdfe5ea,.25,{metalness:.7}),gorra=S(0x0b1220,.7);
  const rot=texCartel(256,64,'#0b1220',['SEGURIDAD']);
  const caja=(p,mat,w,h,d,x,y,z)=>{const m=new THREE.Mesh(bg,mat);m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=true;p.add(m)};
  function guardia(x,z,ry){
    const p=person('guardia',false,{skin:SKINS[1],hair:HAIRS[0],fem:false,scale:1}),hy=.82;
    for(const s of[1,-1]){                                               /* chaleco: pecho y espalda */
      caja(p,chaleco,.36,.42,.03,0,hy+.3,s*.13);caja(p,cinta,.365,.045,.034,0,hy+.2,s*.131);
      cartel(p,rot,.3,.075,0,hy+.42,s*.148,s>0?0:Math.PI)}
    caja(p,gorra,.23,.085,.23,0,hy+.9,-.005);caja(p,gorra,.18,.025,.12,0,hy+.865,.14);
    caja(p,gorra,.06,.12,.05,.2,hy+.3,.1);                              /* radio */
    p.position.set(x,0,z);p.rotation.y=ry;scene.add(p);solid(x,z,.28)}
  /* ry = π mira hacia la calle */
  guardia(-8.95,-160.95,Math.PI);          /* puerta de ENTRADA */
  guardia(2.2,-160.95,Math.PI);            /* puerta de SALIDA */
  guardia(-3.9,-159.9,Math.PI);            /* dentro de la caseta */
  guardia(-2.8,-158.7,0);                  /* dentro de la caseta, mirando al campus */
}
