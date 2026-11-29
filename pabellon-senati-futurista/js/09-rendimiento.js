/* ════════════════════════════════════════════════════════════
   09 · RENDIMIENTO
   El costo principal eran miles de piezas sueltas (una orden de
   dibujo por pieza). Al terminar de cargar:
     1 · lo que nunca se mueve se une por material y por zona;
     2 · cada persona queda en pocas mallas (cuerpo, brazos, piernas)
         sin perder la animación;
     3 · las personas lejanas no se dibujan.
   No se unen: puertas, autos, banderas, nubes ni nada transparente.
   Se puede desactivar con ?sinoptimizar (para comparar).
   ════════════════════════════════════════════════════════════ */
addEventListener('DOMContentLoaded',()=>{
  if(/[?&]sinoptimizar/.test(location.search))return;

  /* une varias mallas en una sola geometría, en las coordenadas de «base».
     Con porColor=true, el color de cada material pasa a ser color por vértice. */
  const inv=new THREE.Matrix4(),rel=new THREE.Matrix4(),nm=new THREE.Matrix3(),v=new THREE.Vector3();
  function unir(base,mallas,porColor){
    let nv=0,ni=0;for(const m of mallas){const q=m.geometry;nv+=q.attributes.position.count;ni+=q.index?q.index.count:q.attributes.position.count}
    const ref=mallas[0].geometry.attributes,pos=new Float32Array(nv*3),nor=ref.normal?new Float32Array(nv*3):null,
      uv=ref.uv&&!porColor?new Float32Array(nv*2):null,col=porColor?new Float32Array(nv*3):null,idx=new Uint32Array(ni);
    let ov=0,oi=0;inv.copy(base.matrixWorld).invert();
    for(const m of mallas){const q=m.geometry,P_=q.attributes.position,n=P_.count;
      rel.multiplyMatrices(inv,m.matrixWorld);nm.getNormalMatrix(rel);const c=porColor?m.material.color:null;
      for(let i=0;i<n;i++){
        v.fromBufferAttribute(P_,i).applyMatrix4(rel);pos.set([v.x,v.y,v.z],(ov+i)*3);
        if(nor){v.fromBufferAttribute(q.attributes.normal,i).applyMatrix3(nm).normalize();nor.set([v.x,v.y,v.z],(ov+i)*3)}
        if(uv){uv[(ov+i)*2]=q.attributes.uv.getX(i);uv[(ov+i)*2+1]=q.attributes.uv.getY(i)}
        if(col)col.set([c.r,c.g,c.b],(ov+i)*3)}
      const I=q.index,k=I?I.count:n;for(let i=0;i<k;i++)idx[oi+i]=ov+(I?I.getX(i):i);
      ov+=n;oi+=k}
    const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(pos,3));
    if(nor)q.setAttribute('normal',new THREE.BufferAttribute(nor,3));if(uv)q.setAttribute('uv',new THREE.BufferAttribute(uv,2));
    if(col)q.setAttribute('color',new THREE.BufferAttribute(col,3));
    q.setIndex(new THREE.BufferAttribute(idx,1));q.computeBoundingSphere();return q}

  const sirve=m=>m.isMesh&&!m.isInstancedMesh&&!m.isSkinnedMesh&&m.visible&&!m.children.length&&!Array.isArray(m.material)&&
    m.material.visible&&!m.material.transparent&&m.renderOrder===0&&m.geometry.isBufferGeometry&&m.geometry.attributes.position&&
    !Object.keys(m.geometry.morphAttributes).length&&m.geometry.drawRange.count===Infinity&&m.matrixWorld.determinant()>0;
  scene.updateMatrixWorld(true);

  /* ── 1 · escenario fijo ── */
  const excluir=new Set([flag,flagPeru,moon,clouds,camera]);
  for(const a of AUTOS)excluir.add(a);
  const CP=window.__comedorPuertas;if(CP){excluir.add(CP.izq);excluir.add(CP.der)}
  for(const d of window.__puertas||[])excluir.add(d.piv);
  const anclas=[scene,g[0],g[1],roofG],gente=[...people,...(window.__peatones||[]).map(w=>w.p),...(window.__guardias||[]).map(G=>G.p)];
  for(const p of gente)excluir.add(p);
  /* Materiales lisos (sin textura ni brillo propio) que solo difieren en el color: comparten un material
     con color por vértice. Se respetan los que cambian durante la ejecución. */
  const intocables=new Set([gm,...beacons.map(b=>b.m.material)]);
  for(const a of AUTOS)if(a.userData.veh.tailM)intocables.add(a.userData.veh.tailM);
  const lisa=m=>{const t=m.material;return sirve(m)&&!intocables.has(t)&&(t.isMeshStandardMaterial||t.isMeshBasicMaterial)&&
    !t.map&&!t.alphaMap&&!t.normalMap&&!t.roughnessMap&&!t.emissiveMap&&!t.envMap&&!t.vertexColors&&!m.geometry.attributes.color&&
    !(t.emissive&&t.emissive.getHex())};
  const r1=x=>x===undefined?'':Math.round(x*5)/5;
  const clase=t=>[t.type,r1(t.roughness),r1(t.metalness),r1(t.envMapIntensity),t.side,+!!t.flatShading,+t.fog,+t.toneMapped,+t.polygonOffset,t.polygonOffsetFactor].join();
  const compartidos=new Map();
  function comun(t){const k=clase(t);let m=compartidos.get(k);if(!m){m=t.clone();m.color.setHex(0xffffff);m.vertexColors=true;compartidos.set(k,m)}return m}
  /* firma de una malla para agruparla */
  const firma=m=>lisa(m)?'c:'+clase(m.material):'m:'+m.material.uuid+Object.keys(m.geometry.attributes).sort().join();
  function fundir(base,lista,cache){
    const porColor=lisa(lista[0]);let q;
    if(cache){inv.copy(base.matrixWorld).invert();
      const k=lista.map(m=>{rel.multiplyMatrices(inv,m.matrixWorld);return m.geometry.uuid+(porColor?m.material.color.getHex():m.material.uuid)+rel.elements.map(e=>e.toFixed(3))}).join(';');
      q=cache.get(k);if(!q){q=unir(base,lista,porColor);cache.set(k,q)}}
    else q=unir(base,lista,porColor);
    const m=new THREE.Mesh(q,porColor?comun(lista[0].material):lista[0].material);
    m.castShadow=lista[0].castShadow;m.receiveShadow=lista[0].receiveShadow;base.add(m);m.updateMatrixWorld(true);
    for(const o of lista)o.parent.remove(o);return m}

  /* Losas, césped, pistas y demás superficies grandes no se tocan: están casi pegadas unas a otras y, si cambia
     su orden de dibujo, parpadean o tapan lo que va encima. */
  const caja=new THREE.Box3(),lado=new THREE.Vector3();
  const superficie=m=>{if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
    caja.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld).getSize(lado);return lado.x*lado.z>25};
  const grupos=new Map();
  function recorrer(o,ancla){
    for(const h of o.children){
      if(excluir.has(h)||anclas.includes(h)||!h.visible||h.userData.type||h.userData.veh||h.userData.puerta)continue;
      if(sirve(h)){
        if(superficie(h))continue;
        if(!h.geometry.boundingSphere)h.geometry.computeBoundingSphere();
        v.copy(h.geometry.boundingSphere.center).applyMatrix4(h.matrixWorld);
        const k=[ancla.uuid,firma(h),+h.castShadow,+h.receiveShadow,Math.floor(v.x/60),Math.floor(v.z/60)].join('|');
        let a=grupos.get(k);if(!a)grupos.set(k,a={ancla,lista:[]});a.lista.push(h)
      }else recorrer(h,ancla)}}
  for(const a of anclas)recorrer(a,a);
  let antesN=0,despuesN=0;
  for(const {ancla,lista} of grupos.values()){
    if(lista.length<2)continue;
    const m=fundir(ancla,lista);m.matrixAutoUpdate=false;antesN+=lista.length;despuesN++}

  /* ── 2 · personas, autos y puertas: se unen las piezas de cada parte móvil, que sigue moviéndose igual ── */
  const cacheGeo=new Map();
  function compactarPartes(partes,cache,marca){
    for(const base of partes){if(!base)continue;
      const porFirma=new Map();
      (function rec(o){for(const h of o.children){if(partes.includes(h))continue;
        if(sirve(h)){const k=firma(h)+'|'+(+h.castShadow);let a=porFirma.get(k);if(!a)porFirma.set(k,a=[]);a.push(h)}else if(h.visible)rec(h)}})(base);
      for(const lista of porFirma.values()){if(lista.length<2)continue;const m=fundir(base,lista,cache);if(marca)Object.assign(m.userData,marca)}}}
  function compactar(p){
    if(p.userData.compacta)return;p.userData.compacta=true;p.updateMatrixWorld(true);
    const u=p.userData;compactarPartes([p,...(u.legs||[]),...(u.arms||[])],cacheGeo)}
  gente.forEach(compactar);
  for(const a of AUTOS){const d=a.userData.veh;a.updateMatrixWorld(true);
    compactarPartes([a,d.body,d.steerG,d.anchor,...(d.wheels||[]).flatMap(w=>[w.pv,w.sp])],cacheGeo)}
  for(const d of window.__puertas||[]){d.piv.updateMatrixWorld(true);compactarPartes([d.piv],null,{puerta:d})}

  /* ── 3 · personas lejanas ocultas (también compacta a las que se agreguen después) ── */
  const fijos=gente.filter(p=>!people.includes(p)),pm=new THREE.Vector3();
  const LIMITE={high:170,medium:110,low:70};
  let reloj=0;
  const antes=animate;
  animate=function(dt){antes(dt);
    if((reloj+=dt)<.3)return;reloj=0;
    const lim=LIMITE[window.__calidad]||110;
    for(const p of people)compactar(p);
    for(const lista of [people,fijos])for(const p of lista){pm.setFromMatrixPosition(p.matrixWorld);p.visible=pm.distanceToSquared(camera.position)<lim*lim}};

  renderer.shadowMap.needsUpdate=true;
  window.__optimizado={unidas:antesN,en:despuesN};
});
