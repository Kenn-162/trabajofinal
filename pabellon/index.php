<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Visor 3D interactivo del pabellón modular SENATI: dos pisos, 16 aulas, 4 laboratorios de cómputo, baños y escaleras. Render cinematográfico con física de luz, PBR y bloom.">
<meta name="theme-color" content="#060b18">
<title>Pabellón modular SENATI · Visor 3D Futurista</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpolygon points='32,4 58,19 58,45 32,60 6,45 6,19' fill='%23060b18' stroke='%23f5b700' stroke-width='4'/%3E%3Ctext x='32' y='44' font-family='Arial Black,Arial' font-size='32' font-weight='900' fill='%23f5b700' text-anchor='middle'%3ES%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700&family=Barlow+Condensed:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/styles.css?v=8">
<link rel="stylesheet" href="css/pro.css?v=8">
</head><body>
<div id="vignette" aria-hidden="true"></div>
<div id="loader" role="status" aria-live="polite">
  <svg class="hex" viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,4 58,19 58,45 32,60 6,45 6,19" fill="none" stroke="#f5b700" stroke-width="3.5" stroke-linejoin="round"/><text x="32" y="43" font-family="'Barlow Condensed',Arial Black,Arial" font-size="28" font-weight="700" fill="#f5b700" text-anchor="middle">S</text></svg>
  <div class="l-title">Pabellón modular <b>SENATI</b></div>
  <div class="l-bar"><i></i></div>
  <div class="l-sub">Inicializando render cinematográfico…</div>
</div>
<button type="button" id="panelToggle" aria-controls="ui" aria-expanded="true">Ocultar panel</button>
<style>
#panelToggle { position:fixed; top:calc(8px + env(safe-area-inset-top,0px)); left:12px; z-index:20;
  padding:7px 14px; border:1px solid #42829b; border-radius:8px; background:#102638; color:white; cursor:pointer }
#ui { top:calc(48px + env(safe-area-inset-top,0px)); max-height:calc(100% - 60px - env(safe-area-inset-top,0px)) }
#ui[hidden] { display:none }
</style>
<script>
document.getElementById('panelToggle').onclick = function () {
  const sidebar = document.getElementById('ui');
  sidebar.hidden = !sidebar.hidden;
  this.setAttribute('aria-expanded', String(!sidebar.hidden));
  this.textContent = sidebar.hidden ? 'Abrir panel' : 'Ocultar panel';
};
</script>
<div id="ui"><details open><summary><svg class="logo-ic" viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,4 58,19 58,45 32,60 6,45 6,19" fill="#0e2a5e" stroke="#f5b700" stroke-width="4" stroke-linejoin="round"/><text x="32" y="43" font-family="Arial Black,Arial" font-size="26" font-weight="900" fill="#f5b700" text-anchor="middle">S</text></svg>Pabellón modular SENATI</summary>
<p class="sub">Dos pisos, 16 aulas por piso, 4 laboratorios de cómputo.</p>
<h2>Vista</h2><div class="row">
<div class="seg"><button id="vOrb" class="on"><svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12L4 7.5M12 12v9"/></svg>General</button><button id="vTop"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/></svg>Planta</button><button id="vWalk"><svg viewBox="0 0 24 24"><circle cx="12" cy="6" r="2.5"/><path d="M12 9v6M8 21l4-6 4 6M7 12l5-3 5 3"/></svg>Recorrer</button></div></div><div class="seg"><button id="vB1"><svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><path d="M12 8v6m-4 7l1-7m6 7l-1-7M8 10h8"/></svg>Baños piso 1</button><button id="vB2"><svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><path d="M12 8v6m-4 7l1-7m6 7l-1-7M8 10h8"/></svg>Baños piso 2</button></div>
<h2>Cámara al recorrer</h2><div class="seg"><button id="cm1" class="on" title="Primera persona (tecla V)"><svg viewBox="0 0 24 24"><path d="M2.5 12S6 6.2 12 6.2 21.5 12 21.5 12 18 17.8 12 17.8 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2"/></svg>1ª persona</button><button id="cm3" title="Tercera persona (tecla V)"><svg viewBox="0 0 24 24"><circle cx="12" cy="6" r="2.5"/><path d="M12 9v6M8 21l4-6 4 6M7 12l5-3 5 3"/></svg>3ª persona</button></div>
<h2>Mi personaje</h2><div id="pjUI"></div>
<h2>Encuadre</h2><div class="seg"><button id="vAerial"><svg viewBox="0 0 24 24"><rect x="9.2" y="10" width="5.6" height="3.6" rx="1.1"/><path d="M4.5 8.5l4.2 1.6M19.5 8.5l-4.2 1.6M4.5 15.5l4.2-1.6M19.5 15.5l-4.2-1.6"/><circle cx="4.2" cy="8.2" r="1.7"/><circle cx="19.8" cy="8.2" r="1.7"/><circle cx="4.2" cy="15.8" r="1.7"/><circle cx="19.8" cy="15.8" r="1.7"/></svg>Aérea</button><button id="vStreet"><svg viewBox="0 0 24 24"><path d="M2.5 12S6 6.2 12 6.2 21.5 12 21.5 12 18 17.8 12 17.8 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2"/></svg>Calle</button><button id="vGate"><svg viewBox="0 0 24 24"><path d="M3 21V6M21 21V6M3 9h18M3 21h18M7 9v12M11 9v12M15 9v12M18 9v12"/></svg>Ingreso</button><button id="vPhoto"><svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.6"/><path d="M8.5 7l1.2-2.4h4.6L15.5 7"/></svg>Foto</button></div>
<h2>Ambiente</h2><div class="seg"><button id="tDay" class="on"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>Día</button><button id="tSunset"><svg viewBox="0 0 24 24"><path d="M4 17h16M7 17a5 5 0 0110 0"/><path d="M12 6v3M5.6 10.6l1.8 1.3M18.4 10.6l-1.8 1.3M3 21h18"/></svg>Atardecer</button><button id="tNight"><svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>Noche</button></div>
<h2>Calidad gráfica</h2><div class="seg" id="qSeg"><button id="qHigh" title="Calidad alta"><svg viewBox="0 0 24 24"><path d="M5 19v-4M12 19v-9M19 19V5"/></svg>Alta</button><button id="qMed" title="Calidad media"><svg viewBox="0 0 24 24"><path d="M5 19v-4M12 19v-9"/><path class="dim" d="M19 19V5"/></svg>Media</button><button id="qLow" title="Calidad baja"><svg viewBox="0 0 24 24"><path d="M5 19v-4"/><path class="dim" d="M12 19v-9M19 19V5"/></svg>Baja</button></div>
<p class="qinfo"><span id="qTxt"></span> <b id="fps"></b></p>
<h2>Pisos</h2><div class="row">
<label class="ck"><input type="checkbox" id="c1" checked>Piso 1</label><label class="ck"><input type="checkbox" id="c2" checked>Piso 2</label>
<label class="ck"><input type="checkbox" id="cr" checked>Techo</label><label class="ck"><input type="checkbox" id="cx">Separar pisos</label></div>
<h2>Entrar a un aula</h2><select id="go"><option value="">Elegir aula…</option></select>
<h2>Colocar personas</h2><div class="row" id="tools">
<button data-t="alumno"><i class="g" style="background:#2d6cdf"></i> Alumno</button><button data-t="profesor"><i class="g" style="background:#eee"></i> Profesor</button>
<button data-t="persona"><i class="g" style="background:#d9822b"></i> Persona</button><button data-t="limpieza"><i class="g" style="background:#2fa24f"></i> Limpieza</button></div>
<label class="ck" style="width:100%;margin-top:7px"><input type="checkbox" id="sit">Colocar sentado</label>
<div class="row" style="margin-top:6px"><button id="pop">Poblar aulas</button><button id="del" title="Atajo: E">Eliminar una</button><button id="undo" title="Atajo: Supr">Quitar última</button><button id="clr">Borrar todo</button></div>
<p class="sub" id="cnt">0 personas</p>
<div id="livebadge"><i></i>RENDER EN VIVO<span>· PBR · BLOOM · ACES</span></div>
</details></div>
<div id="pad"><span></span><button data-k="w">▲</button><span></span><button data-k="a">◀</button><button data-k="s">▼</button><button data-k="d">▶</button></div>
<div id="hint"><b>Vista general:</b> arrastra para girar, rueda para acercar. <b>Encuadre:</b> Aérea (dron), Calle (a pie) o Foto (fachada). <b>Ambiente:</b> Día, Atardecer u Noche. Elige una persona del panel y toca el piso para colocarla. <b>Modo eliminar:</b> toca una persona para quitarla (Supr quita la última). <b>Recorrer:</b> WASD o flechas, arrastra para mirar, <b>F</b> (o toca la puerta) abre y cierra puertas, <b>Shift</b> corre, <b>C</b> te agacha, <b>Espacio</b> salta y <b>V</b> cambia entre 1ª y 3ª persona (en 3ª, la rueda acerca o aleja la cámara).</div>
<script src="vendor/three.min.js"></script>
<script src="vendor/EffectComposer.js"></script>
<script src="vendor/CopyShader.js"></script>
<script src="vendor/LuminosityHighPassShader.js"></script>
<script src="vendor/ShaderPass.js"></script>
<script src="vendor/RenderPass.js"></script>
<script src="vendor/UnrealBloomPass.js"></script>
<script src="vendor/GammaCorrectionShader.js"></script>
<script src="vendor/BokehShader.js"></script>
<script src="vendor/BokehPass.js"></script>
<script src="vendor/OrbitControls.js"></script>
<script src="js/01-escena.js?v=8"></script>
<script src="js/02-materiales.js?v=11"></script>
<script src="js/03-edificio.js?v=16"></script>
<script src="js/04-entorno.js?v=11"></script>
<script src="js/04b-cerco-verde.js?v=11"></script>
<script src="js/04c-ajustes.js?v=11"></script>
<script src="js/04d-entrada.js?v=12"></script>
<script src="js/04e-aires.js?v=10"></script>
<script src="js/04f-senales.js?v=15"></script>
<script src="js/04g-equipos.js?v=13"></script>
<script src="js/04h-veredas.js?v=19"></script>
<script src="js/05-personas.js?v=17"></script>
<script src="js/05b-guardias.js?v=11"></script>
<script src="js/06-colocacion.js?v=8"></script>
<script src="js/07-navegacion.js?v=13"></script>
<script src="js/npc.js?v=17"></script>
<script src="js/features.js?v=17"></script>
<script src="js/08-calidad.js?v=14"></script>
<script src="js/salto.js?v=8"></script>
<script src="js/jugador.js?v=8"></script>
<script src="js/interaccion.js?v=8"></script>
<script src="js/05c-puertas.js?v=12"></script>
<script src="js/05d-rutinas.js?v=17"></script>
<script src="https://cdn.socket.io/4.8.1/socket.io.min.js"></script>
<script src="js/multiplayer.js?v=8"></script>
<script>window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('done'),3500));</script>
<script>if(window.THREE){populate();}else{document.getElementById('loader').innerHTML='<div class="l-title" style="color:#ff7a70">No se pudo cargar Three.js</div><div class="l-sub">Verifica que la carpeta vendor/ esté completa y recarga.</div>';}</script>
<script src="js/09-rendimiento.js?v=16"></script>
</body></html>
