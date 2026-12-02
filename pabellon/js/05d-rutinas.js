/* ════════════════════════════════════════════════════════════
   05d · RUTINAS: cada persona tiene un rol y un motivo para moverse.

   Cada AULA ACTIVA tiene un profesor y sus alumnos, y repite este ciclo:
     LLEGADA  → entran por la puerta de ENTRADA y van a su aula
     CLASE 1  → el profesor explica y escribe; los alumnos escuchan
     BREAK    → los alumnos salen (comedor, parque, vereda o pasillo) y vuelven
     CLASE 2
     ALMUERZO → el profesor va a comer al comedor; los alumnos salen del SENATI
                por la puerta de SALIDA (algunos almuerzan antes de irse)
     y otra vez LLEGADA, con los mismos alumnos que se fueron.
   Las aulas van desfasadas: siempre hay gente entrando, estudiando y saliendo.

   Además: partido de fútbol con balón en la cancha (equipos, arqueros y árbitro).
   Los guardias (05b), el conserje y el personal del comedor tienen su rutina aparte.
   Abajo en la pantalla se puede pausar o acelerar la rutina.
   ════════════════════════════════════════════════════════════ */
{
  const azar=(a,b)=>a+Math.random()*(b-a),uno=a=>a[Math.random()*a.length|0];
  const DUR={clase:[100,130],break:[45,70],almuerzo:[50,75],fuera:[15,45]};
  const AULAS=16;                                                       /* aulas con clase (de 32) */
  const fuera=new THREE.Group();fuera.visible=false;scene.add(fuera);   /* quien ya salió del SENATI no se dibuja */

  /* ── puntos de las rutas: {x,y,z (mundo), t: dónde se dibuja ('s' exterior, 0 o 1 piso del pabellón)} ── */
  const P_=(x,z,y=0,t='s')=>({x,y,z,t});
  const pab=(lx,lz,f)=>P_(PAV.x+lx,PAV.z+lz,f*3,f);                     /* punto dentro del pabellón */
  const EL=1.2,VX=-6.7;                                                 /* altura del paseo · carril de la vereda (al este de la escalera) */

  /* del SENATI (vereda, a la altura z) a la calle, saliendo por SALIDA; y de la calle hacia adentro por ENTRADA */
  const salirCalle=(a)=>{const lado=Math.random()<.5?-1:1;
    return [P_(VX+a.dx*.5,-149),P_(.3+a.dx*.4,-154.2),P_(.3+a.dx*.4,-163.8),P_(lado*azar(20,34),-166+a.dx)]};
  const entrarCalle=(a)=>[P_(-5.6,-163),P_(-5.6,-159.8),P_(-5.6,-154.4),P_(VX+a.dx*.5,-149)];
  const inicioCalle=()=>P_((Math.random()<.5?-1:1)*azar(18,34),azar(-167.5,-165));

  /* vereda (z=-149…) ⇄ pasillo del pabellón. Devuelve la ruta desde la vereda a la altura zDesde. */
  function alPasillo(a,f){
    const lz=a.dz;
    if(f===0)return [P_(VX+a.dx*.5,PAV.z+lz),P_(PAV.x+68.8,PAV.z+lz),pab(65,lz,0)];
    const sx=PAV.x+67.2+a.dx*.35;                                       /* escalera este: se sube desde la vereda de la calle */
    return [P_(VX+a.dx*.5,31.4+a.dx*.5),P_(sx,31.2),P_(sx,PAV.z+7.55),{x:sx,y:3,z:PAV.z+2.05,t:'s'},{x:sx,y:3,z:PAV.z+lz,t:'s'},pab(65,lz,1)]}
  const desdePasillo=(a,f)=>alPasillo(a,f).reverse();

  /* pasillo ⇄ interior del aula */
  const enAula=(r,u,v)=>pab(r.X(u),r.Z(v),r.f);
  function entrarAula(a,r){return [pab(r.X(.92),a.dz,r.f),enAula(r,.92,-.5),enAula(r,.92,.5)]}
  function alPuesto(r,st){
    if(r.lab)return [enAula(r,.95,.16),enAula(r,st.u,.16),enAula(r,st.u,st.v)];
    return [enAula(r,1.1,st.v+.47),enAula(r,st.u,st.v+.47),enAula(r,st.u,st.v)]}
  const aPizarra=r=>r.lab?[enAula(r,.95,.16),enAula(r,5.05,.16),enAula(r,5.05,3)]:[enAula(r,1,.75),enAula(r,4.5,.75),enAula(r,4.95,2.4),enAula(r,4.95,3.2)];
  const invertir=ruta=>ruta.slice(0,-1).reverse();                      /* del puesto hasta la puerta */
  const salirAula=(a,r,hastaPuesto)=>[...invertir(hastaPuesto),enAula(r,.92,-.5),pab(r.X(.92),a.dz,r.f)];

  /* ── comedor: sillas libres (las que no ocupa el público fijo) ── */
  let SILLAS=[];
  const PUERTA_C=-96;
  function rutaSilla(a,s){                                              /* desde la vereda hasta la silla */
    const pasillo=s.z>-42?-41.9:s.z>-47?-46.9:-47.1;
    const zA=Math.abs(s.z+39.5)<1?-42:Math.abs(s.z+44.5)<1?(s.z>-44.5?-42:-47):-47;
    return [P_(VX+a.dx*.5,-33.2),P_(-10.6,-33.2),P_(-13.6,-33.2,EL),P_(-18,-32.4+a.dx*.4,EL),P_(PUERTA_C+a.dx*.5,-32.4+a.dx*.4,EL),
      P_(PUERTA_C+a.dx*.5,-37.4,EL),P_(PUERTA_C+a.dx*.5,zA,EL),P_(s.x,zA,EL),P_(s.x,s.z,EL)]}
  function pideSilla(a){const libres=SILLAS.filter(s=>!s.de);if(!libres.length)return null;const s=uno(libres);s.de=a;return s}
  function dejaSilla(a){if(a.silla){a.silla.de=null;a.silla=null}}

  /* ── lugares de descanso. Cada uno devuelve {ida (desde la vereda), mira} ── */
  function descansoParque(a){const gx=azar(-29,-15),gz=uno([-44,-48.5])+azar(-.6,.6),k=azar(0,6.28);
    return {ida:[P_(VX+a.dx*.5,-45.5),P_(-12,-45.5),P_(gx+Math.sin(k)*.7,gz+Math.cos(k)*.7)],mira:k+Math.PI}}
  function descansoVereda(a){const gx=uno([-17,-22,-28,-35,-43])+azar(-.8,.8),k=uno([0,Math.PI/2,-Math.PI/2]);
    return {ida:[P_(VX+a.dx*.5,31.4),P_(gx,31.3+azar(-.5,.7))],mira:k}}

  /* ── agentes ── */
  const AG=[],GRUPOS=[];
  function nuevo(tipo,grupo){
    const look={skin:uno(SKINS),hair:uno(HAIRS),fem:Math.random()<.45,pack:Math.random()<.6,scale:azar(.95,1.05)};
    const de=person(tipo,false,look),se=person(tipo,true,look);
    for(const m of[de,se])m.userData.agente=true;
    const ini=inicioCalle();
    const a={tipo,grupo,de,se,m:de,x:ini.x,y:0,z:ini.z,t:'out',ry:0,ruta:[],fin:null,estado:'fuera',espera:0,fase:azar(0,6.28),reloj:azar(0,40),
      vel:azar(1.55,2.05),dx:azar(-1,1),dz:azar(-.85,.85),silla:null,puesto:null,mira:0};
    fuera.add(de);people.push(de);AG.push(a);return a}
  const vivo=a=>!!a.m.parent;                                           /* «Borrar todo» o «Eliminar» quitan la malla */

  /* cambia entre la figura de pie y la sentada sin perder su lugar en la lista de personas */
  function postura(a,sentado){
    const m=sentado?a.se:a.de;if(m===a.m||!vivo(a))return;
    const i=people.indexOf(a.m),padre=a.m.parent;padre.remove(a.m);padre.add(m);m.visible=true;if(i>=0)people[i]=m;a.m=m}

  /* ir(a, ruta, estado al caminar, qué hacer al llegar) */
  function ir(a,ruta,estado,fin){postura(a,false);a.ruta=ruta.slice();a.estado=estado;a.fin=fin||null}

  function dibujar(a){
    const m=a.m,donde=a.t==='out'?fuera:a.t===0?g[0]:a.t===1?g[1]:scene;
    if(m.parent!==donde){donde.add(m);m.visible=true}
    if(a.t===0||a.t===1)m.position.set(a.x-PAV.x,a.y-a.t*3,a.z-PAV.z);else m.position.set(a.x,a.y,a.z);
    m.rotation.y=a.ry}

  /* abre la puerta si va a cruzarla y está cerrada */
  function abrirPuertas(a){
    const lista=window.__puertas;if(!lista||!window.alternarPuerta)return;
    const piso=a.y>1.5?1:0;
    for(const d of lista)if(!d.abierta&&d.piso===piso&&Math.abs(d.cx-a.x)<1.1&&Math.abs(d.cz-a.z)<1.1)window.alternarPuerta(d)}

  function caminar(a,dt){
    let resto=a.vel*dt;
    while(resto>0&&a.ruta.length){
      const q=a.ruta[0],dx=q.x-a.x,dy=q.y-a.y,dz=q.z-a.z,d=Math.hypot(dx,dz);
      a.t=q.t;
      if(d>.01)a.ry=Math.atan2(dx,dz);
      if(d<=resto){a.x=q.x;a.y=q.y;a.z=q.z;resto-=d;a.ruta.shift()}
      else{const k=resto/d;a.x+=dx*k;a.y+=dy*k;a.z+=dz*k;resto=0}}
    if(a.t!=='out')abrirPuertas(a);
    a.fase+=dt*(2.4+a.vel*2.6);
    if(!a.ruta.length){const f=a.fin;a.fin=null;if(f)f(a)}}

  /* ── gestos según lo que está haciendo ── */
  function posar(a,dt){
    const u=a.m.userData,A=u.arms,L=u.legs,T=a.reloj;let b0=0,b1=0,pierna=0;
    if(a.ruta.length){const s=Math.sin(a.fase)*.55;pierna=s;b0=-s*.7;b1=s*.7}
    else if(a.estado==='escucha'){                                        /* sentado en clase: toma apuntes y a veces levanta la mano */
      const mano=Math.sin(T*.17+a.dz*9)>.975;
      b0=-.8+Math.sin(T*7+a.dx*5)*.06;b1=mano?-2.85:-.8+Math.sin(T*7+2)*.03;
      a.ry=a.mira+Math.sin(T*.4+a.dx*7)*.08}
    else if(a.estado==='come'){b0=-.8;b1=-.8-Math.max(0,Math.sin(T*2.2+a.fase))*1.15;a.ry=a.mira}
    else if(a.estado==='ensena'){                                         /* alterna: explica mirando a la clase / escribe en la pizarra */
      const ciclo=(T+a.dz*10)%22;
      if(ciclo<14){b1=-1.05+Math.sin(T*3)*.35;b0=-.1+Math.sin(T*1.7)*.12;a.ry=a.mira+Math.sin(T*.5)*.4}
      else{b1=-1.9+Math.sin(T*8)*.18;a.ry=a.mira+Math.PI}}
    else if(a.estado==='descansa'){                                       /* conversa */
      const habla=Math.sin(T*.7+a.fase)>.2;b1=habla?-.95+Math.sin(T*3.4)*.3:0;b0=habla?0:Math.sin(T*1.3)*.08;
      a.ry=a.mira+Math.sin(T*.45+a.fase)*.3}
    const k=1-Math.exp(-10*dt);
    if(a.m===a.de){L[0].rotation.x=pierna;L[1].rotation.x=-pierna}
    A[0].rotation.x+=(b0-A[0].rotation.x)*k;A[1].rotation.x+=(b1-A[1].rotation.x)*k}

  /* ── acciones del ciclo ── */
  const sentarClase=a=>{const r=a.grupo.r;postura(a,true);a.estado='escucha';a.mira=r.ex>0?Math.PI/2:-Math.PI/2;a.ry=a.mira};
  const darClase=a=>{const r=a.grupo.r;a.estado='ensena';a.mira=(r.ex>0?Math.PI/2:-Math.PI/2)+Math.PI;a.ry=a.mira};
  function esconder(a){a.estado='fuera';a.t='out';a.ruta=[];a.espera=azar(...DUR.fuera)}
  function irseCalle(a,previa){ir(a,[...previa,...salirCalle(a)],'sale',esconder)}

  /* desde la calle hasta su aula (alumno) */
  function llegar(a){
    const G=a.grupo,ini=inicioCalle();a.x=ini.x;a.y=0;a.z=ini.z;a.t='s';
    ir(a,[...entrarCalle(a),...alPasillo(a,G.r.f),...entrarAula(a,G.r),...alPuesto(G.r,a.puesto)],'llega',sentarClase)}

  function comer(a,s,segundos,despues){
    ir(a,[...a.hastaComedor,...rutaSilla(a,s)],'vaAComer',b=>{postura(b,true);b.estado='come';b.mira=b.ry=s.ry;b.espera=segundos;b.despues=despues})}
  /* de la silla de vuelta a la vereda de la calzada */
  const volverDeSilla=a=>{const r=rutaSilla(a,a.silla);dejaSilla(a);return r.slice(0,-1).reverse()};

  function recreo(a){
    const G=a.grupo,r=G.r,salida=salirAula(a,r,alPuesto(r,a.puesto)),quedan=azar(...DUR.break);
    const regresar=(b,vuelta)=>ir(b,[...vuelta,...entrarAula(b,r),...alPuesto(r,b.puesto)],'regresa',sentarClase);
    const dado=Math.random();
    if(dado<.3){                                                          /* conversa en el pasillo */
      const lx=Math.max(1.5,Math.min(L-1.5,r.X(.92)+azar(-3,3))),lz=uno([-.75,.75]);
      ir(a,[...salida,pab(lx,lz,r.f)],'sale',b=>{b.estado='descansa';b.mira=lz>0?Math.PI:0;b.espera=quedan;
        b.despues=c=>regresar(c,[pab(c.x-PAV.x,c.dz,r.f)])});return}
    const s=dado<.55?pideSilla(a):null;
    if(s){a.silla=s;a.hastaComedor=[...salida,...desdePasillo(a,r.f)];
      comer(a,s,quedan*.6,b=>regresar(b,[...volverDeSilla(b),...alPasillo(b,r.f)]));return}
    const d=Math.random()<.5&&r.f===1?descansoParque(a):(Math.random()<.6?descansoVereda(a):descansoParque(a));
    ir(a,[...salida,...desdePasillo(a,r.f),...d.ida],'sale',b=>{b.estado='descansa';b.mira=d.mira;b.espera=quedan;
      b.despues=c=>regresar(c,[...d.ida.slice(0,-1).reverse(),...alPasillo(c,r.f)])})}

  function finDeTurno(a){                                                 /* alumno: se va a casa, a veces almorzando antes */
    const r=a.grupo.r,salida=[...salirAula(a,r,alPuesto(r,a.puesto)),...desdePasillo(a,r.f)];
    const s=Math.random()<.2?pideSilla(a):null;
    if(s){a.silla=s;a.hastaComedor=salida;comer(a,s,azar(25,45),b=>irseCalle(b,volverDeSilla(b)))}
    else irseCalle(a,salida)}

  function profesorAlmuerza(a){
    const G=a.grupo,r=G.r,salida=[...salirAula(a,r,aPizarra(r)),...desdePasillo(a,r.f)];
    const volver=(b,vuelta)=>ir(b,[...vuelta,...entrarAula(b,r),...aPizarra(r)],'vuelveProfe',c=>{c.estado='espera';c.mira=(r.ex>0?Math.PI/2:-Math.PI/2)+Math.PI;c.ry=c.mira});
    const s=pideSilla(a);
    if(s){a.silla=s;a.hastaComedor=salida;comer(a,s,azar(...DUR.almuerzo),b=>volver(b,[...volverDeSilla(b),...alPasillo(b,r.f)]))}
    else{const d=descansoParque(a);ir(a,[...salida,...d.ida],'sale',b=>{b.estado='descansa';b.mira=d.mira;b.espera=azar(...DUR.almuerzo);
      b.despues=c=>volver(c,[...d.ida.slice(0,-1).reverse(),...alPasillo(c,r.f)])})}}

  /* ── el aula cambia de fase ── */
  function fase(G,n){
    G.fase=n;G.t=0;
    G.alumnos=G.alumnos.filter(vivo);const al=G.alumnos,pr=G.prof&&vivo(G.prof)?G.prof:null;
    if(n==='llegada')al.forEach((a,i)=>{a.estado='fuera';a.t='out';a.espera=3+i*azar(1.5,4);a.despues=llegar});
    else if(n==='clase1'||n==='clase2')G.dura=azar(...DUR.clase);
    else if(n==='break')al.forEach((a,i)=>{a.estado='porSalir';a.espera=i*.9+azar(0,1.5);a.despues=recreo});
    else if(n==='almuerzo'){if(pr){pr.estado='porSalir';pr.espera=1;pr.despues=profesorAlmuerza}
      al.forEach((a,i)=>{a.estado='porSalir';a.espera=6+i*1.1+azar(0,2);a.despues=finDeTurno})}}

  const todos=(G,est)=>G.alumnos.every(a=>!vivo(a)||est.includes(a.estado));
  const profListo=G=>!G.prof||!vivo(G.prof)||G.prof.estado==='ensena'||G.prof.estado==='espera';
  function avanzarGrupo(G,dt){
    G.t+=dt;
    const pr=G.prof&&vivo(G.prof)?G.prof:null;
    if(pr&&pr.estado==='espera'&&!pr.ruta.length&&G.fase!=='almuerzo'&&todos(G,['escucha','llega']))darClase(pr);
    if(G.fase==='llegada'){if((todos(G,['escucha'])&&profListo(G))||G.t>420){if(pr&&pr.estado==='espera')darClase(pr);fase(G,'clase1')}}
    else if(G.fase==='clase1'){if(G.t>G.dura)fase(G,'break')}
    else if(G.fase==='break'){if((G.t>20&&todos(G,['escucha']))||G.t>520)fase(G,'clase2')}
    else if(G.fase==='clase2'){if(G.t>G.dura&&todos(G,['escucha']))fase(G,'almuerzo')}
    else if(G.fase==='almuerzo'){                                       /* cuando todos salieron y el profesor regresó, empieza el siguiente turno */
      if(G.t>10&&todos(G,['fuera'])&&(!pr||pr.estado==='espera'))fase(G,'llegada')}}

  function avanzarAgente(a,dt){
    a.reloj+=dt;
    if(a.ruta.length)caminar(a,dt);
    else if(a.espera>0){a.espera-=dt;if(a.espera<=0&&a.despues){const f=a.despues;a.despues=null;f(a)}}}

  function limpiar(){for(let i=AG.length-1;i>=0;i--){const a=AG[i];if(!vivo(a)){dejaSilla(a);AG.splice(i,1)}}}
  function simular(dt){
    limpiar();
    for(const a of AG)avanzarAgente(a,dt);
    for(let i=GRUPOS.length-1;i>=0;i--){const G=GRUPOS[i];if(!AG.some(a=>a.grupo===G))GRUPOS.splice(i,1);else avanzarGrupo(G,dt)}}

  /* ── fútbol ── */
  const balonM=new THREE.Mesh(new THREE.SphereGeometry(.16,12,10),S(0xf4f4f0,.45));balonM.castShadow=true;balonM.userData.type='balon';scene.add(balonM);
  const camiseta=[S(0xc62828,.8),S(0x1f55c9,.8),S(0x16181c,.8)];
  const J=[],bal={x:0,z:0,vx:0,vz:0,libre:0};
  let CA=null;
  function crearPartido(){
    J.length=0;CA=window.__cancha||{x:-72.5,z:-9.8,hl:30,hw:19,y:1.2};
    Object.assign(bal,{x:CA.x,z:CA.z,vx:0,vz:0,libre:1.5});
    const ficha=(equipo,bx,bz,arco)=>{const p=person('deportista',false);p.userData.agente=true;
      p.traverse(m=>{if(m.isMesh&&m.material===PM(TY2.deportista.top))m.material=camiseta[equipo]});
      p.position.set(CA.x+bx,CA.y,CA.z+bz);scene.add(p);people.push(p);J.push({p,equipo,bx,bz,arco,t:azar(0,6),patea:0})};
    for(const e of[0,1]){const s=e?1:-1;ficha(e,s*(CA.hl-1.4),0,true);for(const [x,z] of[[19,-9],[19,9],[8,0],[3,-12],[3,12]])ficha(e,s*x,z*(e?1:-1),false)}
    ficha(2,0,7,false)}
  function jugar(dt){
    if(!CA)return;
    for(let i=J.length-1;i>=0;i--)if(!J[i].p.parent)J.splice(i,1);
    balonM.visible=J.length>0;if(!J.length)return;
    /* balón: rueda y se frena; rebota en las bandas; gol = vuelve al centro */
    bal.x+=bal.vx*dt;bal.z+=bal.vz*dt;const fr=Math.exp(-.75*dt);bal.vx*=fr;bal.vz*=fr;bal.libre-=dt;
    const rx=bal.x-CA.x,rz=bal.z-CA.z;
    if(Math.abs(rz)>CA.hw-.5){bal.z=CA.z+Math.sign(rz)*(CA.hw-.5);bal.vz*=-.7}
    if(Math.abs(rx)>CA.hl-.4){if(Math.abs(rz)<3.4){bal.x=CA.x;bal.z=CA.z;bal.vx=bal.vz=0;bal.libre=3}else{bal.x=CA.x+Math.sign(rx)*(CA.hl-.4);bal.vx*=-.7}}
    balonM.position.set(bal.x,CA.y+.18,bal.z);balonM.rotation.x+=bal.vz*dt*5;balonM.rotation.z-=bal.vx*dt*5;
    const cerca=[null,null],dist=j=>Math.hypot(j.p.position.x-bal.x,j.p.position.z-bal.z);
    for(const j of J)if(j.equipo<2&&!j.arco&&(!cerca[j.equipo]||dist(j)<dist(cerca[j.equipo])))cerca[j.equipo]=j;
    for(const j of J){
      const p=j.p,u=p.userData;let tx,tz,v=2.4;
      if(j.arco){tx=CA.x+j.bx;tz=CA.z+Math.max(-3,Math.min(3,bal.z-CA.z));v=2.2}
      else if(j.equipo===2){tx=bal.x-3;tz=bal.z+(bal.z>CA.z?-5:5);v=2}
      else if(j===cerca[j.equipo]){tx=bal.x;tz=bal.z;v=3.5}
      else{tx=CA.x+j.bx*.6+(bal.x-CA.x)*.55;tz=CA.z+j.bz*.8+(bal.z-CA.z)*.25}
      tx=Math.max(CA.x-CA.hl+.8,Math.min(CA.x+CA.hl-.8,tx));tz=Math.max(CA.z-CA.hw+.8,Math.min(CA.z+CA.hw-.8,tz));
      const dx=tx-p.position.x,dz=tz-p.position.z,d=Math.hypot(dx,dz),corre=d>.35;
      if(corre){const k=Math.min(d,v*dt)/d;p.position.x+=dx*k;p.position.z+=dz*k;p.rotation.y=Math.atan2(dx,dz);j.t+=dt*v*3}
      else p.rotation.y=Math.atan2(bal.x-p.position.x,bal.z-p.position.z);
      const s=corre?Math.sin(j.t)*.7:0;j.patea=Math.max(0,j.patea-dt);
      u.legs[0].rotation.x=j.patea>0?-1.1:s;u.legs[1].rotation.x=-s;u.arms[0].rotation.x=-s*.8;u.arms[1].rotation.x=s*.8;
      if(j.equipo<2&&bal.libre<=0&&dist(j)<(j.arco?1.1:.65)){            /* patea hacia el arco contrario, con algo de error */
        const meta=CA.x+(j.equipo?-1:1)*CA.hl,mx=meta-bal.x,mz=CA.z+azar(-8,8)-bal.z,m=Math.hypot(mx,mz)||1,f=azar(6,13);
        bal.vx=mx/m*f;bal.vz=mz/m*f;bal.libre=.5;j.patea=.25}}}

  /* ── control en pantalla: ritmo de la rutina y qué está haciendo la gente ── */
  let ritmo=1;
  const barra=document.createElement('div');barra.id='rutinaBarra';
  const css=document.createElement('style');
  css.textContent=`#rutinaBarra{position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:14;display:flex;flex-direction:column;gap:5px;align-items:center;width:max-content;max-width:min(560px,94vw);padding:6px 10px;border:1px solid #2c4468;border-radius:10px;background:rgba(10,24,40,.82);color:#eaf4ff;font:600 12px Barlow,Arial,sans-serif;text-align:center}
#rutinaBarra div{display:flex;gap:6px;align-items:center}#rutinaBarra button{padding:3px 9px;border-radius:7px;border:1px solid #2c4468;background:#16233b;color:#eaf4ff;font:inherit;cursor:pointer}
#rutinaBarra button.on{background:#f5b700;color:#1a1200}
@media(max-width:760px){#rutinaBarra{left:auto;right:8px;transform:none;padding:4px 6px}#rutinaTxt{display:none}}`;
  document.head.appendChild(css);
  barra.innerHTML='<span id="rutinaTxt">Rutina del día</span><div>'+[[0,'Pausa'],[1,'x1'],[3,'x3'],[8,'x8']].map(([v,t])=>'<button type="button" data-r="'+v+'">'+t+'</button>').join('')+'</div>';
  document.body.appendChild(barra);
  const marcar=()=>barra.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.r===ritmo));
  barra.onclick=e=>{const b=e.target.closest('button');if(b){ritmo=+b.dataset.r;marcar()}};
  marcar();
  const NOMBRE={escucha:'en clase',ensena:'en clase',espera:'en clase',porSalir:'en clase',descansa:'en descanso',come:'comiendo',llega:'llegando',vuelveProfe:'caminando',regresa:'caminando',vaAComer:'caminando',sale:'caminando',fuera:'fuera'};
  function resumen(){
    const n={'en clase':0,'caminando':0,'llegando':0,'en descanso':0,'comiendo':0,'fuera':0};
    for(const a of AG)n[NOMBRE[a.estado]]++;
    return Object.entries(n).map(([k,v])=>v+' '+k).join(' · ')}

  /* ── creación (la llama populate) ── */
  function crear(){
    AG.length=0;GRUPOS.length=0;
    /* sillas del comedor que no usa el público sentado fijo */
    SILLAS=ASIENTOS.filter(s=>s.kind==='silla del comedor'&&s.x>-119&&s.x<-74&&s.z>-52&&s.z<-37).map(s=>({x:s.x,z:s.z,ry:s.yaw===0?Math.PI:0,de:null}))
      .filter(s=>!(window.__pabellonCampus||[]).some(q=>q[4]&&Math.hypot(q[0]-s.x,q[1]-s.z)<.5));
    const salas=rooms.slice().sort(()=>Math.random()-.5);
    const elegidas=[...salas.filter(r=>r.f===0).slice(0,AULAS/2),...salas.filter(r=>r.f===1).slice(0,AULAS/2)].sort(()=>Math.random()-.5);
    for(const r of elegidas){
      const G={r,alumnos:[],prof:null,fase:'llegada',t:0,dura:0};GRUPOS.push(G);
      const pr=G.prof=nuevo('profesor',G),pz=aPizarra(r).pop();
      Object.assign(pr,{x:pz.x,y:pz.y,z:pz.z,t:pz.t,estado:'espera'});pr.ry=pr.mira=(r.ex>0?Math.PI/2:-Math.PI/2)+Math.PI;
      const libres=r.seats.slice().sort(()=>Math.random()-.5).slice(0,r.lab?7:6+(Math.random()*3|0));
      for(const st of libres){const a=nuevo('alumno',G);a.puesto=st;G.alumnos.push(a)}}
    /* arranque desfasado: se adelanta el reloj para que desde el inicio haya gente en cada momento del día */
    const CICLO=760;
    GRUPOS.forEach(G=>{G.inicio=null});
    const orden=GRUPOS.slice();
    orden.forEach((G,i)=>G.inicio=i*CICLO/orden.length);
    for(const G of orden)G.fase='sinEmpezar';
    for(let t=0;t<CICLO+60;t+=.5){
      for(const G of orden)if(G.fase==='sinEmpezar'&&t>=G.inicio)fase(G,'llegada');
      for(const a of AG)avanzarAgente(a,.5);
      for(const G of orden)if(G.fase!=='sinEmpezar')avanzarGrupo(G,.5)}
    for(const a of AG){posar(a,1);dibujar(a)}
    crearPartido();cnt()}

  window.__rutinas={crear,agentes:AG,grupos:GRUPOS,sillas:()=>SILLAS,resumen,balon:bal,jugadores:J,simular,
    ritmo:v=>{ritmo=v;marcar()}};

  let reloj=0;
  const antes=animate;
  animate=function(dt){antes(dt);
    limpiar();                                                           /* también en pausa */
    let queda=dt*ritmo;
    while(queda>1e-6){const h=Math.min(queda,.1);simular(h);jugar(h);queda-=h}
    for(const a of AG){posar(a,dt);dibujar(a)}
    if((reloj+=dt)>1){reloj=0;barra.style.display=AG.length?'flex':'none';document.getElementById('rutinaTxt').textContent='Rutina: '+resumen()}};
}
