/* ════════════════════════════════════════════════════════════
   05c · PUERTAS que se abren y se cierran
   Aulas y laboratorios (los dos pisos) y puerta de ENTRADA.
   · Recorrer: acércate y pulsa F (en celular, toca el aviso).
   · En cualquier vista: clic o toque sobre la puerta.
   Cerrada, la puerta no deja pasar. Empiezan abiertas.
   ════════════════════════════════════════════════════════════ */
{
  const PUERTAS=window.__puertas=[];
  const caja=new THREE.BoxGeometry(1,1,1);
  const hojaM=S(0x2f5f9e,.5,{metalness:.25}),marcoM=S(0x123a73,.45,{metalness:.5}),manija=S(0xd9dde2,.25,{metalness:.9}),
        visor=new THREE.MeshStandardMaterial({color:0xbfe4f7,roughness:.1,metalness:.4,transparent:true,opacity:.45});
  const pon=(p,mat,w,h,d,x,y,z)=>{const m=new THREE.Mesh(caja,mat);m.scale.set(w,h,d);m.position.set(x,y,z);p.add(m);return m};
  const angulo=(dx,dz)=>Math.atan2(-dz,dx);                   /* giro para que el eje +x de la hoja apunte a (dx,dz) */
  const FUERA=[1e6,1e6+1,1e6,1e6+1];

  /* o: {padre,x,z (bisagra, locales al padre),ancho,cerrada:[dx,dz],abierta:[dx,dz],piso,nombre,dibujar} */
  function puerta(o){
    const piv=new THREE.Group();piv.position.set(o.x,0,o.z);o.padre.add(piv);o.dibujar(piv,o.ancho);
    const ac=angulo(...o.cerrada),dif=Math.atan2(Math.sin(angulo(...o.abierta)-ac),Math.cos(angulo(...o.abierta)-ac));
    const bx=o.x+o.padre.position.x,bz=o.z+o.padre.position.z,ex=bx+o.cerrada[0]*o.ancho,ez=bz+o.cerrada[1]*o.ancho;
    const hueco=[Math.min(bx,ex),Math.max(bx,ex),Math.min(bz,ez)-.04,Math.max(bz,ez)+.04];
    const choque=FUERA.slice();cols[o.piso].push(choque);       /* misma lista que usa blocked() */
    const P0={piv,ac,dif,k:1,abierta:true,choque,hueco,piso:o.piso,nombre:o.nombre,cx:(bx+ex)/2,cz:(bz+ez)/2};
    piv.rotation.y=ac+dif;piv.traverse(m=>m.userData.puerta=P0);PUERTAS.push(P0);return P0}

  /* hoja de aula: tablero azul con visor de vidrio y manija a ambos lados */
  function hojaAula(g_,w){
    pon(g_,hojaM,w,1.12,.05,w/2,.57,0);pon(g_,hojaM,w,.22,.05,w/2,1.95,0);
    for(const x of[.11,w-.11])pon(g_,hojaM,.22,.72,.05,x,1.49,0);
    pon(g_,visor,w-.44,.7,.015,w/2,1.49,0);
    for(const y of[1.13,1.85])pon(g_,marcoM,w-.42,.04,.065,w/2,y,0);
    for(const s of[-1,1]){pon(g_,manija,.14,.035,.03,w-.13,1.03,s*.06);pon(g_,manija,.035,.035,.05,w-.07,1.03,s*.04)}
    pon(g_,marcoM,w-.12,.16,.062,w/2,.16,0)}

  for(const r of rooms){
    const dir=Math.sign(r.X(1)-r.X(0));                        /* hacia dónde crece u en x */
    puerta({padre:g[r.f],x:r.X(.4),z:r.s*CW,ancho:.9,cerrada:[dir,0],abierta:[0,r.s],piso:r.f,nombre:r.name,dibujar:hojaAula});
  }

  /* puerta de ENTRADA del ingreso: reja con marco, se abre hacia el campus */
  const I=window.__puertaIngreso;
  if(I)puerta({padre:scene,x:I.x,z:I.z,ancho:I.ancho,cerrada:[1,0],abierta:[0,1],piso:0,nombre:'ENTRADA',dibujar:(g_,w)=>{
    for(const x of[.03,w-.03])pon(g_,I.azul,.07,I.alto-.06,.07,x,I.alto/2+.03,0);
    for(const y of[.1,1.05,I.alto-.04])pon(g_,I.azul,w,.07,.06,w/2,y,0);
    for(let x=.17;x<w-.1;x+=.14)pon(g_,I.reja,.03,I.alto-.12,.03,x,I.alto/2+.04,0);
    for(const s of[-1,1])pon(g_,I.amar,.16,.07,.05,w-.17,1.05,s*.06)}});

  const dentro=(h,m)=>mode==='walk'&&P.x>h[0]-m&&P.x<h[1]+m&&P.z>h[2]-m&&P.z<h[3]+m;
  const pisoJugador=()=>P.y>1.5?1:0;
  function alternar(d){
    if(d.abierta&&pisoJugador()===d.piso&&dentro(d.hueco,.3))return;         /* no cerrarla encima del jugador */
    d.abierta=!d.abierta;
    const c=d.abierta?FUERA:d.hueco;for(let i=0;i<4;i++)d.choque[i]=c[i]}
  window.alternarPuerta=alternar;

  function cercana(){
    if(mode!=='walk'||(window.INT&&INT.mode!=='foot'))return null;
    let mejor=null,min=1.7;
    for(const d of PUERTAS){if(d.piso!==pisoJugador())continue;const q=Math.hypot(P.x-d.cx,P.z-d.cz);if(q<min){min=q;mejor=d}}
    return mejor}

  const aviso=document.createElement('button');aviso.type='button';aviso.id='puertaAviso';
  aviso.style.cssText='position:fixed;left:50%;bottom:140px;transform:translateX(-50%);z-index:15;display:none;padding:10px 18px;border:1px solid #42829b;border-radius:10px;background:rgba(10,24,40,.9);color:#fff;font:600 15px Barlow,Arial,sans-serif;cursor:pointer';
  document.body.appendChild(aviso);
  aviso.onclick=()=>{const d=cercana();if(d)alternar(d)};
  addEventListener('keydown',e=>{if(e.code!=='KeyF'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||typingTarget(e))return;const d=cercana();if(d){e.preventDefault();alternar(d)}});

  /* clic o toque directo sobre la hoja (sin arrastrar y sin estar colocando personas) */
  const rayo=new THREE.Raycaster(),pt=new THREE.Vector2();let ini=null;
  renderer.domElement.addEventListener('pointerdown',e=>{ini=[e.clientX,e.clientY]},true);
  renderer.domElement.addEventListener('pointerup',e=>{
    if(!ini||Math.hypot(e.clientX-ini[0],e.clientY-ini[1])>5||(typeof tool!=='undefined'&&tool))return;
    pt.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);rayo.setFromCamera(pt,camera);
    const h=rayo.intersectObjects([g[0],g[1],...PUERTAS.filter(d=>d.piv.parent===scene).map(d=>d.piv)].filter(o=>o.visible),true)
      .find(h=>h.object.isMesh&&!(h.object.material.transparent&&!h.object.userData.puerta));
    const d=h&&h.object.userData.puerta;
    if(d&&(mode!=='walk'||h.distance<7))alternar(d)},true);

  let ult='';
  const antes=animate;
  animate=function(dt){antes(dt);
    for(const d of PUERTAS){const meta=d.abierta?1:0;if(d.k!==meta){d.k+=Math.sign(meta-d.k)*Math.min(Math.abs(meta-d.k),dt*2.2);const e=d.k*d.k*(3-2*d.k);d.piv.rotation.y=d.ac+d.dif*e}}
    const d=cercana(),txt=d?'F · '+(d.abierta?'Cerrar':'Abrir')+' puerta · '+d.nombre:'';
    if(txt!==ult){ult=txt;aviso.textContent=txt;aviso.style.display=txt?'block':'none'}};
}
