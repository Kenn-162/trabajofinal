/* ════════════════════════════════════════════════════════════
   05b · GUARDIAS DE SEGURIDAD del ingreso, con animación.
   Usan el mismo modelo que las demás personas, con uniforme,
   gorra y chaleco reflectivo. Van directo a la escena (no a
   «people»): no se borran con «Borrar todo».
   Rutinas: vigilar a los lados, saludar, indicar «pase»,
   hablar por radio, caminar su puesto y registrar en la caseta.
   Si te acercas caminando, se voltean y te saludan.
   ════════════════════════════════════════════════════════════ */
{
  TY2.guardia={top:0x1c2534,bot:0x11151d,h:1.76};
  const chaleco=S(0xc8f000,.6,{emissive:0x3a4600,emissiveIntensity:.35}),cinta=S(0xdfe5ea,.25,{metalness:.7}),gorra=S(0x0b1220,.7);
  const rot=texCartel(256,64,'#0b1220',['SEGURIDAD']);
  const caja=(p,mat,w,h,d,x,y,z)=>{const m=new THREE.Mesh(bg,mat);m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=true;p.add(m);return m};
  const GUARDIAS=window.__guardias=[];
  function guardia(x,z,ry,rutina,fase=0,paseo=null){
    const p=person('guardia',false,{skin:SKINS[1],hair:HAIRS[0],fem:false,scale:1}),hy=.82;
    for(const s of[1,-1]){                                               /* chaleco: pecho y espalda */
      caja(p,chaleco,.36,.42,.03,0,hy+.3,s*.13);caja(p,cinta,.365,.045,.034,0,hy+.2,s*.131);
      cartel(p,rot,.3,.075,0,hy+.42,s*.148,s>0?0:Math.PI)}
    caja(p,gorra,.23,.085,.23,0,hy+.9,-.005);caja(p,gorra,.18,.025,.12,0,hy+.865,.14);
    caja(p,gorra,.06,.12,.05,.2,hy+.3,.1);                              /* radio */
    p.position.set(x,0,z);p.rotation.y=ry;scene.add(p);
    const sol=[x,z,.28];SOL.push(sol);
    GUARDIAS.push({p,x,z,ry,rutina,paseo,sol,t:fase,yaw:ry,saluda:0})}

  /* ry = π mira hacia la calle. Cada rutina es una lista de [gesto, segundos] que se repite. */
  guardia(-6.65,-161.1,Math.PI,[['mirar',6],['pase',4],['mirar',5],['saludo',3],['radio',4]],0);          /* puerta de ENTRADA */
  guardia(2.2,-160.95,Math.PI,[['mirar',5],['caminar',9],['saludo',3],['mirar',4],['pase',4]],7,[1.6,0]); /* puerta de SALIDA */
  guardia(-3.9,-159.9,Math.PI,[['registrar',7],['mirar',4],['radio',4],['saludo',3]],3);                  /* caseta: atiende */
  guardia(-2.8,-158.7,0,[['mirar',6],['radio',5],['registrar',5]],9);                                      /* caseta: vigila el campus */

  const suave=(a,b,k)=>a+(b-a)*k;
  function mover(G,dt){
    G.t+=dt;const u=G.p.userData,total=G.rutina.reduce((s,r)=>s+r[1],0);
    let t=G.t%total,i=0;while(t>=G.rutina[i][1]){t-=G.rutina[i][1];i++}
    let [gesto,dur]=G.rutina[i];
    /* objetivo de la pose. Brazo 0 = derecho del guardia, 1 = izquierdo: [x, z] */
    const A=[[0,0],[0,0]];let yaw=G.ry,px=G.x,pz=G.z,pierna=0;
    const cerca=typeof mode!=='undefined'&&mode==='walk'&&P.y<1.5&&Math.hypot(P.x-G.p.position.x,P.z-G.p.position.z)<4.5;
    if(cerca){gesto='saludo';yaw=Math.atan2(P.x-G.p.position.x,P.z-G.p.position.z)}
    if(gesto==='mirar')yaw=G.ry+Math.sin(t/dur*Math.PI*2)*.8;
    else if(gesto==='saludo')A[0]=[0,-2.5+Math.sin(G.t*8)*.25];                          /* mano en alto */
    else if(gesto==='pase'){A[0]=[-1.35+Math.sin(G.t*4)*.3,-.35];yaw=G.ry+.25}           /* indica que pasen */
    else if(gesto==='radio'){A[1]=[-2.35,-.28];yaw=G.ry+Math.sin(G.t*.8)*.25}
    else if(gesto==='registrar'){A[0]=[-1+Math.sin(G.t*11)*.1,0];A[1]=[-1+Math.sin(G.t*9+2)*.1,0]}
    if(gesto==='caminar'&&G.paseo){const f=t/dur,ida=f<.5,q=ida?f*2:2-f*2,e=q*q*(3-2*q),[dx,dz]=G.paseo;
      px+=dx*e;pz+=dz*e;yaw=Math.atan2(ida?dx:-dx,ida?dz:-dz);pierna=Math.sin(G.t*6.5)*.5*Math.min(1,Math.sin(((f*2)%1)*Math.PI)*2);
      A[0]=[-pierna*.7,0];A[1]=[pierna*.7,0]}
    const k=1-Math.exp(-7*dt);
    G.yaw+=Math.atan2(Math.sin(yaw-G.yaw),Math.cos(yaw-G.yaw))*k;G.p.rotation.y=G.yaw;
    G.p.position.x=suave(G.p.position.x,px,k);G.p.position.z=suave(G.p.position.z,pz,k);
    G.p.position.y=Math.sin(G.t*2.1)*.006;                                                /* respiración */
    G.sol[0]=G.p.position.x;G.sol[1]=G.p.position.z;
    for(let n=0;n<2;n++){u.arms[n].rotation.x=suave(u.arms[n].rotation.x,A[n][0],k);u.arms[n].rotation.z=suave(u.arms[n].rotation.z,A[n][1],k)}
    u.legs[0].rotation.x=suave(u.legs[0].rotation.x,pierna,k*2>1?1:k*2);u.legs[1].rotation.x=suave(u.legs[1].rotation.x,-pierna,k*2>1?1:k*2)}

  /* se acopla igual que salto.js y npc.js: envuelve animate(dt) */
  const antes=animate;
  animate=function(dt){antes(dt);for(const G of GUARDIAS)mover(G,dt)};
}
