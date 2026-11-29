# Pabellón modular SENATI · Visor 3D Futurista — Campus Sede Independencia

Visor 3D interactivo (three.js r128, **100 % autocontenido en `vendor/`**) del **pabellón de aulas prefabricadas** (dos pisos, 16 aulas por piso, 4 laboratorios de cómputo, **corredor central amplio de 4.2 m**) **dentro del campus real de la Sede Independencia de SENATI** (Av. Alfredo Mendiola 3520/3540, Panamericana Norte Km 15.2, Lima): pirámide histórica con letrero, Auditorio, Comedor, Parque con obelisco, **Jardín de la Escuela de Mecánica de Mantenimiento** (césped continuo, sendero de tierra en curva con espiral, dátiles, palmeras reales de tronco blanco, magnolia, busto sobre pedestal blanco y brocha gorda, como en las fotos reales), Cancha de fútbol, Loza deportiva, Playa de estacionamiento con pérgolas fotovoltaicas, Escuela de Mecánica de Mantenimiento (fachada con letrero, banner SENATI MANTENIMIENTO y vallas publicitarias apoyadas en el parapeto), **Centro de Formación N°2** (bloque hermano del Mecánica con franja de ventanas luminosa, doble marquesina azul, letras SENATI y sendero de tierra conectado al jardín), Escuela de Artes Gráficas y las Torres A/B/C. Motor visual cinematográfico: ACES tone mapping, PBR con reflejos PMREM, bloom sutil, cielo procedural día/noche, bruma andina y **Modo Fotografía profesional** (nitidez editorial, profundidad de campo tipo cámara, grano de película y captura en **PNG 4K**). Recorrer el campus en 1ª persona **sin atravesar muros** (colisión contra edificios).

![Antes](docs/antes-dia.png) ![Después](docs/despues-dia.png)

## Cómo abrirlo
Doble clic en `index.html` — no necesita internet (three.js y los controles vienen en `vendor/`). Si prefieres un servidor local: `python3 -m http.server 8080`.

## El campus (según el plano oficial de la sede)
Disposición basada en el mapa oficial del campus y en las fotos reales (referencia: fotos del sitio + información pública de SENATI):

- **Panamericana Norte** y **portal de INGRESO SENATI** (columnas azules, caseta de guardianía, pluma y dos banderas — SENATI y Perú — ondeando).
- **Playa de estacionamiento** con **pérgolas fotovoltaicas** (4 módulos), autos, líneas de estacionamiento, guarda-medallón "S" de seguridad vial y postes rojos de doble brazo.
- **AUDITORIO**: muro de ladrillo oxblood con pórtico azul, 4 columnas blancas, gran **banner "SEMANA DE INNOVACIONES TECNOLÓGICAS MECATRÓNICA AUTOMOTRIZ"**, zigzag de trusas en el borde de azotea y la cruz del muro posterior (como en la foto real).
- **COMEDOR**: bloque azul con letras COMEDOR, vidrio con sillas blancas y tubos amarillos de protección, baranda de azotea, tanques y A/C.
- **PARQUE** (réplica según las fotos): **senderos de tierra en “S” con bifurcación en Y** alrededor del **obelisco blanco con busto de bronce** (cama de tierra y anillo de arbustos), magnolia gigante, **dátiles silvestres** de copa erizada, **palmeras reales de base pintada de blanco**, arbustos verde-amarillento grandes, setos oscuros y bancas.
- **CANCHA DE FÚTBOL** (oeste, entre pirámide y aulas) con jugadores azul vs blanco y referí, y **LOZA DEPORTIVA** (volley) de cemento gris.
- **PIRÁMIDE** (oeste): basamento largo color tierra, **torre troncopiramidal** de 8 pisos con ranuras horizontales de ventanas y **aletas verticales** de concreto, **núcleo central** que sobresale con capitel, **caja de concreto blanco** colgada de la fachada, **receso azul profundo**, panel-truss gigante en la azotea (**aleta reticulada**), gran letrero azul **SENATI** apoyado sobre la azotea mirando al campus y **balizas rojas de aviación** parpadeantes — composición según las fotos reales de la sede.
- **ESCUELA DE MECÁNICA DE MANTENIMIENTO** (este): edificio blanco largo con fachada SENATI completa (texto + hexágono + ventanas en ambas caras largas), letras "ESCUELA DE MECÁNICA DE MANTENIMIENTO", banner vertical luminoso SENATI MANTENIMIENTO, parapeto, tanques y A/C, cerco vivo.
- **ESCUELA DE ARTES GRÁFICAS** (sur): bloque de 4 pisos con mural azul **GRÁFICAS** monumental (como el "ESTUDIANDO DISEÑO GRÁFICO" de las fotos) y parapeto azul.
- **TORRE A / TORRE B / TORRE C** (sur, beyond la vía): torres de vidrio negro con **estructura diagrid** (referencia: edificio Torre 1 de la sede, imagen-8) y hexágono SENATI azul.
- **Skyline** tras la Panamericana (losas grises y 2 torres residenciales tipo Comas) y **cordillera andina** con Torres de alta tensión en la cresta.
- El pabellón (tu proyecto) ocupa el lugar de las **Aulas Prefabricadas · Estudios Generales ETI** del plano, con el anexo azul "ESTUDIOS GENERALES" al oeste y la zona pintada "ZONA DE SEGURIDAD" al sur.

## Qué cambió respecto a la versión plana
| Motor visual | Antes | Ahora |
|---|---|---|
| Render | Lineal + sRGB directo | **ACES Filmic + GammaCorrection pass** |
| Iluminación | 1 sol + hemisférica | Sol cálido 2048px, hemisférica calibrada, **contraluz frío**, entorno **PMREM (reflejos reales)** |
| Bloom / post | — | **UnrealBloomPass** sutil (día 0.30 / noche 0.50) |
| Materiales | Colores planos | **PBR procedural**: yeso, zinc con costaneras, porcelanato, concreto con juntas |
| Entorno | Fog gris + cielo plano | **Campus Sede Independencia completo** (plano oficial) + cordillera andina + skyline y bruma |
| Noche | Bombillos amarillos | Estrellas, luna con halo, lámparas con resplandor, **torres diagrid iluminadas**, monitores cian, balizas parpadeantes |
| Ambiente extra | — | **Atardecer**: cielo dorado procedural, sol bajo aditivo, bruma cálida, ventanas semiemisivas |
| Vida | Diorama quieto | **Banderas SENATI y Perú ondeantes**, jugadores, estudiantes bajo el pórtico, autos, conos, césped con **franjas de corte** |
| UI | Plana | **HUD futurista**: oro SENATI + cian sobre navy, vidrio esmerilado, **insignia RENDER EN VIVO** |
| Profundidad | Sin DoF | **Bokeh DoF** estilo f/2.8 (foco dinámico: sigue la distancia de cámara al objetivo; más marcado al caminar) — se desactiva solo en GPU por software |
| Color de foto | — | **Pase de grado editorial**: curva S, saturación 1.14, split-toning (sombras teal / altas luces doradas), **grano de película animado** y **viñeta** |
| Resolución | 1x píxel | **Supermuestreo** (pixel ratio 1.75–2x) + **Capturar imagen (PNG · 4K)**: render apagado a **3840×2160** en GPU real (1920×1080 en GPU por software) |

## Calidad gráfica (Alta · Media · Baja)
Selector en el panel izquierdo (**Calidad gráfica**) con medidor de FPS en vivo. La elección se guarda en el navegador; también puedes abrir `index.html?calidad=alta|media|baja`. Si no hay elección guardada: GPU por software → Baja, pantalla táctil → Media, resto → Alta.

| | Alta | Media | Baja |
|---|---|---|---|
| Resolución interna | ×1.75–2 (supermuestreo) | ×1.25 | ×0.8 |
| Sombras del sol | 2048 px, cada cuadro | 1024 px, cada cuadro | 1024 px, se refrescan 4 veces/seg |
| Profundidad de campo (bokeh) | Sí | — | — |
| Bloom | Sí | Sí | — |
| Grano de película | 0.055 | 0.035 | — |
| Captura PNG | 4K (3840×2160) | Full HD (1920×1080) | HD (1280×720) |

En GPU por software, **Alta** se limita sola (sin DoF, ×1 y captura Full HD) para no bloquear el navegador. El código está en `js/08-calidad.js`.

## Controles
- **Vista general / Planta / Recorrer**: órbita, cenital o primera persona (WASD / flechas, **Shift** corre, **Espacio** salta; táctil: arrastra, pad en pantalla y botones Correr / Cámara). **Recorrer incluye colisión contra todos los edificios** (pirámide, auditorio, comedor, artes gráficas, mecánica, anexo y Torres A/B/C): no se atraviesan muros.
- **Cámara al recorrer**: **1ª persona** o **3ª persona** (tecla **V** o botones del panel; la rueda acerca/aleja en 3ª persona y la cámara se acorta sola si hay un muro). En 3ª persona ves **tu propio personaje**: el mismo modelo de alumno SENATI que el resto de la gente, con aspecto estable derivado de tu nombre de usuario (los demás jugadores te ven igual) y animación de caminar, correr y saltar. Tu preferencia de cámara se recuerda.
- **Mi personaje** (panel izquierdo): elige **Hombre / Mujer**, una **skin** de ropa (Alumno, Profesor, Casual, Mantenimiento, Deportivo, Mecánico), el **tono de piel** (4) y el **cabello** (6 colores). Se guarda en tu navegador y, con el multijugador activo, los demás te ven igual (hay que reiniciar `npm start` para que el servidor reenvíe el aspecto). Botón **Verme en 3ª persona** para comprobarlo.
- **Agacharse**: tecla **C** (o botón Agachar en táctil). Los ojos bajan, el avance se limita a ~1 m/s (sin correr) y tu personaje se ve agachado en 3ª persona y para los demás jugadores. Espacio te levanta y salta.
- **Sentarse** (tecla **E**): acércate a cualquier **silla de aula, silla de laboratorio o banca** y aparece el aviso «E · Sentarte». Tu personaje se sienta de verdad (modelo sentado con tu mismo aspecto); mira con el mouse, **V** cambia 1ª/3ª persona y **E, Espacio o cualquier tecla de movimiento** te levantan. Las sillas ya ocupadas por alumnos no se pueden usar. Los demás jugadores te ven sentado.
- **Conducir** (tecla **E** junto a un **carro o moto del estacionamiento**): **W** acelera · **S** frena y luego da reversa · **A / D** giran · **Espacio** freno de mano (derrape) · **H** bocina · **L** luces · **V** cámara externa / del conductor · **M** sonido · **E** bajar (con el vehículo casi detenido). Física propia: motor con 5 marchas y cambios automáticos (con corte de par), resistencia del aire y de rodadura, freno motor, dirección que se endurece con la velocidad, límite de agarre en curva, derrape con freno de mano, balanceo y cabeceo de la carrocería, **moto que se inclina en las curvas**, ruedas que giran y doblan, volante que gira, luces de freno, tablero (km/h, marcha, revoluciones) y sonido de motor/chirrido/choque (WebAudio). Chocas contra edificios, árboles, postes, bancas, columnas de las pérgolas, el cerco y otros vehículos; no puedes entrar al pabellón. Los demás jugadores te ven conduciendo y mueven el mismo vehículo. En celular aparecen los botones E, Freno y Bocina.
- **Correr**: Shift acelera de 2,3 a 5,8 m/s con aceleración y frenado suaves; el campo de visión se abre y, en 1ª persona, hay un balanceo de cabeza sutil. La diagonal ya no es más rápida.
- **Encuadre**: **Aérea** (dron sobre el campus), **Calle** (a pie, eje del INGRESO SENATI) y **Foto** (postal fachada + pirámide).
- **Ambiente**: **Día** / **Atardecer** / **Noche**.
- **Pisos**: mostrar/ocultar Piso 1, Piso 2 y Techo; **Separar pisos** para exploded view.
- **Colocar personas**: Alumno / Profesor / Persona / Limpieza; **Poblar aulas** llena todo; **E** elimina de a una; **Supr/Retroceso/Ctrl+Z** quita la última.
- **Ficha del proyecto** (panel derecho): datos técnicos, ocupación en vivo, atajos y **Capturar imagen (PNG · 4K)**.
- **Modo Fotografía profesional**: se aplica a los tres ambientes (Día / Atardecer / Noche). En GPU real: profundidad de campo + grano + supermuestreo + captura 4K. En GPU por software (SwiftShader/llvmpipe): el modo DoF se omite automáticamente y la captura rinde a 1920×1080 para mantener la fluidez — sin errores, sin bloqueos.

## Estructura
- `index.html`: panel HUD y carga de scripts.
- `css/styles.css`: piel HUD futurista. `css/pro.css`: ficha, modo eliminar y avisos.
- `js/01-escena.js` … `js/07-navegacion.js`: render (ACES/bloom/PMREM/**Bokeh DoF/pase de grado**/supermuestreo/**captura 4K**), materiales, edificio, **entorno = campus completo**, personas, colocación y navegación — en este orden.
- `js/04b-cerco-verde.js`: área verde y más autos en la playa de pérgolas + **cerco metálico azul perimetral** (paños de malla, portón de ingreso 3540, enredadera con flores lilas).
- `js/08-calidad.js`: selector de calidad Alta/Media/Baja (resolución, sombras, DoF, bloom, grano y captura).
- `js/jugador.js`: tu avatar (mismo diseño que las demás personas), cámara 1ª/3ª persona, animación y extras de correr. También dibuja y anima a los otros jugadores del multijugador.
- `js/npc.js`: comportamiento de cada rol para las personas que colocas o salen de «Poblar aulas»: el alumno pasea y charla (sentado, teclea), el profesor recorre un tramo y explica con el brazo levantado, el conserje barre con su escoba y la persona camina más lejos. Respetan las paredes.
- `js/interaccion.js`: sentarse en sillas/bancas y conducir carros y motos (física, colisiones, cámaras, sonido). Se acopla envolviendo `walkStep`. Los carros se registran desde `car()` (en `AUTOS`), las motos desde `buildMotos()` (instancias → modelo propio al subir) y los obstáculos redondos desde `tree/palm/lampPost/bench` (en `SOL`).
- `js/salto.js`: salto con Espacio. `js/multiplayer.js`: chat y jugadores en línea (ver `MULTIPLAYER.md`).
- `js/features.js`: eliminar de a una, ficha del proyecto, ocupación y captura.
- `vendor/`: three.js r128 + OrbitControls + EffectComposer/UnrealBloomPass/GammaCorrectionShader/**BokehShader/BokehPass** (licenciados MIT por three.js).
- `docs/`: capturas antes/después **con grado fotográfico** verificadas en Chromium headless (día / atardecer / noche) + encuadres.

## Skill asociada
La metodología completa para repetir este upgrade en cualquier escena three.js está empaquetada como skill reutilizable en `/home/user/skills/disenador-3d-futurista/` (SKILL.md + referencias + scripts + assets). Cópiala a `~/.claude/skills/` (o al `.claude/skills/` de tu proyecto) y úsala cuando quieras "más calidad de imagen" o un "look futurista" sin partir de cero.


## Últimos cambios
- **Rutinas de las personas (`js/05d-rutinas.js`):** 16 aulas repiten el ciclo llegada → clase → break → clase → almuerzo → salida → llegada. Los alumnos entran por ENTRADA y salen por SALIDA; el profesor dicta clase y va al comedor. Los grupos van desfasados. En la cancha se juega un partido con balón. La barra superior permite pausar o acelerar (x1, x3, x8).
- **Esquinas de las veredas unidas.**
- **Rendimiento (`js/09-rendimiento.js`):** se unen las piezas fijas y las partes de cada persona, y no se dibujan las personas lejanas. La calidad inicial es Media y baja sola a Baja si va lento (si eliges un nivel a mano, se respeta).
- **Pabellón girado 180°** (laboratorios, baños, depósito y vanos cambian de lado). Solo quedan **dos escaleras**, en los extremos y del lado de Gráficas; se quitaron las tres interiores y sus vanos tienen rejas. Esto reemplaza lo que más abajo se dice de las escaleras anteriores.
- **Escaleras** orientadas todas igual (pie del lado de Gráficas), rejas de seguridad en el 1.er piso (extremos, lado estadio) y retiro de los carteles de la pista.
- **Veredas** junto a las pistas (`js/04h-veredas.js`).
- **Puertas** de las aulas y del ingreso que se abren y cierran con **F**, con un clic o tocándolas (`js/05c-puertas.js`).
- **Puerta de ENTRADA de tamaño normal** y segundo portón de carros y motos a su lado; guardias animados (`js/05b-guardias.js`).
- **Extintores colgados en la pared y tachos de reciclaje rediseñados** (`js/04g-equipos.js`); señales y flechas del pasillo corregidas.
- **Ingreso con rejas (`js/04d-entrada.js`):** puertas separadas de ENTRADA y SALIDA con pasillos enrejados, caseta de vigilancia al centro, portón de carros y motos a la izquierda de la salida (visto desde la calle), pluma, señal de 10 km/h y cámaras. Guardias en `js/05b-guardias.js`. Vista rápida: botón **Ingreso**.
- **Aires acondicionados (`js/04e-aires.js`):** nuevo diseño de la unidad interior (con pantalla 18°C y brisa) y de la condensadora exterior.
- **Señalización de seguridad (`js/04f-senales.js`):** rutas de evacuación, salidas, zonas seguras, puntos de reunión, extintores, alarmas, botiquín, advertencias, luces de emergencia y detectores de humo.
- **Rediseño del mapa:** nueva pista de asfalto al oeste (6 m, igual que la pista sur), veredas peatonales, estadio y loza elevados 50 cm (mismo nivel que comedor y auditorio) con rampa de acceso, loza con el largo igual al ancho de la cancha (2 canchas de vóley), todo el complejo cercado con rejas y portones, y terraza del comedor con 8 mesas y 32 sillas donde puedes sentarte. Pabellón desplazado 6 m al sur y anexo estrechado para dar espacio a la pista.
- **Nivel elevado a 1.20 m (según fotos reales):** el estadio, la loza, el comedor y la plaza del auditorio están a ~1.20 m sobre la vereda, con **muro de piedra negra rugosa**. Se sube por **escaleras de 6 peldaños con borde amarillo y barandas de acero inoxidable** (este, oeste y hacia el parque) a un **paseo elevado** que recorre el frente del comedor y el estadio hasta el fondo; el estadio queda a una vereda de ancho (4 m) de la calzada, con **reja negra alta (6 m) con marcos**. El parque suma palmeras con **tronco pintado de blanco**, la **caseta azul «CTA SENATI»** y senda de concreto con cordones; se retiraron las macetas de la calzada y el arbusto de la vereda. El muro de la pista sur tiene una **puerta peatonal** en el eje de la calzada de ingreso (donde cruza la pista sur). Código en `js/04c-ajustes.js` (bloques 5a–5d).
- **Comedor habilitado (`js/04c-ajustes.js`):** el comedor ahora se puede **entrar** por una puerta corrediza de vidrio que se abre sola; tiene barra de atención, cocina, 18 mesas con 72 sillas y tableros de carta. Junto a la barra pulsa **E** para abrir la carta (Almuerzos, Snacks, Bebidas), elige, paga (efectivo o Yape/Plin), espera el "preparando…" y recoge tu bandeja en **ENTREGA** con **E**. Además: calle entre Artes Gráficas y el pabellón, muro a lo largo de la pista sur, y auditorio más pequeño con plaza e ingreso.
- **Campus reordenado según el plano:** el pabellón de aulas prefabricadas pasa al oeste del eje del ingreso (el camino llega a su extremo este), con Estudios Generales a su lado; encima quedan la cancha de fútbol (60 × 38 m, con césped y líneas) y la loza deportiva; más abajo, Artes Gráficas. La pirámide, las torres A/B/C, el auditorio, el comedor y el parque no se movieron. La cancha y la pareja que conversa ya aparecen (antes los borraba `populate()`).
- **NPC con vida, agacharse y torre nueva:** cada rol se mueve según su función, tecla C para agacharse y las torres A/B/C replican la torre SENATI de las fotos (concreto gris, columnas altas con logo, fachada de vidrio con cruces de acero y losas claras, corona abierta en la azotea).
- **Personaje propio y cámaras:** avatar con el diseño de las demás personas, vista en 1ª / 3ª persona (V), modo correr mejorado y todo el proyecto reunido en esta carpeta.
- **Playa de pérgolas (oeste):** franja verde con árboles, isletas con césped entre filas y más autos.
- **Estacionamiento grande (norte):** ahora solo **motos lineales** (instanciadas, 1–2 por bahía).
- **Cerco metálico azul** en todo el perímetro del campus, con portón de ingreso abierto y cartel SENATI ① 3540.
