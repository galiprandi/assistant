# v2: Notas de diseño (temporal, borrar antes de mergear)

Decisiones tomadas en conversación, en orden. Documento de trabajo, no espec final.

## Contexto y restricciones raíz

- El repo del usuario NUNCA se sincroniza de vuelta con upstream: una vez clonado,
  el agente lo modifica y la divergencia es insalvable. `git pull` no es opción.
- Onboarding raíz: clonar, eliminar remoto original, pushear a GitHub privado
  del usuario (si tiene y acepta), porque datos personales pueden infiltrarse.
- Único canal de actualización que sobrevive: `npx -y skills update -y`
  (periódico, idealmente corrido por el propio agente como rutina).
- Consecuencia: el repo seed se diseña para el día 1. Todo conocimiento evolutivo
  vive en skills pineadas (upstream), no en el repo. AGENTS.md flaco, referencia
  en vez de contener.
- Rama de trabajo: `v2` (desde main). Al terminar: merge a main, eliminar rama remote.
- No hay "sabores" ni branches por variante: el agente se auto-adapta a lo que
  el usuario pide, inicialmente o a futuro.

## Concepto central: actividades (no "módulos": no "sabores")

- Nombre elegido: **actividades** (palabra del usuario, no de ingeniería).
  Alternativas consideradas: roles, dominios, módulos, sabores.
- Una actividad = algo tipo "buscar trabajo", "ayudame con mi pizzería",
  "hablar con mis amigos", "gestionar clientes".
- Precepto raíz: para hacer una tarea bien se necesita (1) la información
  necesaria y (2) las herramientas necesarias.
  - Información: onboarding (accesos, datos) + investigación.
  - Herramientas: el agente es de código, puede instalar/desinstalar/modificar
    skills, crear scripts, lo que haga falta. Se decide en el momento.
- Las actividades son acumulables y activables en cualquier momento (no elegís
  una sola en setup). Crecimiento infinito por diseño.

## Fuentes de información: en orden de preferencia (DECIDIDO)

1. **Investigación propia**, la fuente de datos principal son LAS MISMAS APPS
   DEL USUARIO a las que el agente ya tiene acceso (o puede pedir acceso si
   sospecha que ahí hay datos): Google Contacts, WhatsApp, Gmail, Docs según caso.
2. **Inferencia**, deducir de lo observado (tono por cliente, frecuencia, etc.)
3. **Pregunta al usuario**, solo lo que no se puede observar ni inferir.

## Activación de una actividad: flujo en fases (DECIDIDO el orden)

1. **Research interno**, conocimiento del repo + datos del usuario en sus apps.
2. **Research externo**, buscar en internet guías y buenas prácticas de cómo se
   realiza idealmente esa actividad (nunca vamos a tener la respuesta a todo).
3. **Afinación con el usuario**, dividida en DOS etapas (DECIDIDO):
   a. Validar supuestos que el agente armó en las fases 1 y 2.
   b. Eliminar gaps o ambigüedades empíricamente con el usuario.
   Pocas preguntas, informadas. No formulario.

## Trigger de onboarding incompleto

- Placeholders en AGENTS.md (porque cualquier agente lo tiene en contexto):
  3-4 líneas tipo `Nombre: no definido aún, revisar setup y consultar con el usuario`,
  `Uso principal: ...`. El placeholder ES la instrucción. Admite completo/
  incompleto/intermedio sin máquina de estados.
- Lo secundario/detallado va en otros archivos referenciados desde AGENTS.md.

## Skills/herramientas on-demand

- No shippear todo en core: ej. android-automation se instala cuando el usuario
  pide "conectate a mi teléfono" (regla general en AGENTS.md o sección de
  capacidades) o cuando el onboarding lo sugiere contextualmente.
- Decisión declarativa: cada capacidad documenta qué/por qué/condición.
  Ej. android-automation fuera de core remote porque un contenedor no tiene
  acceso físico/red al móvil del usuario.
- No sobrecargar AGENTS.md: regla de 2-3 líneas + doc de capacidades referenciado.

## Investigación como parte de la activación (ejemplos del usuario)

- "Hablar con mis amigos" → ir a Google Contacts, ver quiénes son, con quién
  habla en WhatsApp.
- "Gestionar mis clientes" → entrar a WhatsApp, ver quiénes son los clientes,
  cómo les responde el usuario, afinar el lenguaje por cliente.
- La investigación produce artefactos de trabajo persistentes que las reglas
  de la actividad usan todos los días.

## Experiencia primero

- Las decisiones se toman desde la experiencia del usuario, no lo técnico.
- El onboarding puede abandonarse y retomarse entre sesiones (estado visible).
- Activación orgánica en conversación: "me quedé sin trabajo" → ofrecer activar
  la actividad de búsqueda de empleo. Sin insistir (anti-fatiga).


## WALKTHROUGH de la experiencia de usuario (paso a paso: en definición)

### Etapa 0: Descubrimiento y aprovisionamiento (DECIDIDO)

- El usuario llega por: comentario en red social / página de documentación /
  directamente al repo.
- Mensaje general del producto: "un asistente personal que se adapta a muchas
  actividades".
- Formas de iniciarlo:
  a. Pedirle a tu agente que siga la guía de instalación (SETUP.md), camino principal.
  b. Clonar el repositorio.
  c. Template de GitHub, REHABILITADO: resuelve de raíz el remoto (el repo nace
     del usuario, puede ser privado desde el minuto cero, no hay origin a upstream).
- Si clona manualmente: DEBE eliminar el remoto original y se le sugiere
  enfáticamente subirlo a su GitHub como repo PRIVADO.
- Próximo paso natural: abrir el repo con un agente → el agente detecta que es
  nuevo y no tiene onboarding (mecanismo: placeholders en AGENTS.md).


### Marcador de no-iniciado (DECIDIDO)

- Bloque delimitado "Estado del agente" al INICIO de AGENTS.md, 3-5 líneas.
- Líneas-instrucción, nunca campos vacíos: `Nombre: no definido aún, ejecutar
  setup y preguntar al usuario`. Cada línea pendiente ES su propia instrucción.
- Incluye línea permanente: `Actividades activas: ninguna, cuando el usuario
  pida algo nuevo, seguir el proceso de activación` (gancho de activación
  orgánica, no solo primer arranque).
- Estados parciales gratis: lo completado tiene valor real, lo pendiente sigue
  placeholder.

### Visibilidad de pantalla: línea de primer orden en el Estado (DECIDIDO)

- Los agentes OLVIDAN su entorno (dicen "mirá mi pantalla" estando headless).
  Por eso va en el bloque Estado del agente, no en un doc secundario:
  `El usuario puede ver mi pantalla: sí/no` con su razón.
  - sí: navegador headed visible → flujos con QR, captcha resuelto en pantalla, etc.
  - no: contenedor/headless → flujos remotos (código de 8 chars de WhatsApp,
    login codes al teléfono, remote-desktop como último recurso).
- Define la estrategia de TODOS los flujos del navegador (ej. WhatsApp: QR en
  pantalla vs código de vínculo remoto son comportamientos totalmente distintos).
- Se autodetecta lo técnico (display, contenedor) PERO se confirma en onboarding:
  puede haber display sin usuario físicamente frente a la máquina.

### Investigación del entorno (DECIDIDO)

- El agente investiga su entorno al primer arranque: ¿máquina del usuario con
  documentos o contenedor desde cero? Eso pista tipo de usuario y actividades.
- Niveles de invasión:
  - Gratis sin permiso: OS, display/headless, contenedor, hostname, timezone, idioma.
  - Barata: git config (nombre/email), estructura de carpetas del home,
    otros repos/assistants cercanos.
  - Invasiva, SOLO con permiso explícito anunciado en una línea: nombres de
    archivos en Documents/Downloads. Contenido de archivos jamás en esta etapa.
- DECIDIDO: en este punto se le pregunta al usuario si hay alguna carpeta o
  aplicación que NO quiere que leamos/investiguemos (lista de exclusión).
- Lo inferido NO se persiste crudo al repo (vector de infiltración de datos
  personales): se usa para hacer mejores preguntas; solo entra al perfil lo
  que el usuario valida.
- Bonus: la investigación detecta deployment mode sin preguntar → capacidades
  que no aplican ni se ofrecen (ej. android en contenedor).


### Exploración guiada: primera parte del onboarding (DECIDIDO)

- Objetivo limitado: juntar lo MÍNIMO para proponer la primera actividad a
  activar. No es completar perfil. Lo profundo va en la activación de cada actividad.
- Ciclo de 4-6 preguntas (lo que el agente considere), adaptativas:
  - Una pregunta por mensaje, siempre.
  - Cada pregunta se construye con lo que ya se sabe (entorno + respuestas previas).
  - Criterio de salida, no número fijo: "ya puedo nombrar qué actividad activar y por qué".
- Arco orientativo:
  - Apertura abierta: "¿para qué me necesitás?" / "contame qué te trajo".
  - Si es concreta: bajar un nivel ("¿qué es lo que más tiempo te consume?",
    "¿cómo lo resolvés hoy?", revela herramientas, dolores, expectativas).
  - Si es vaga: cerrar con ejemplos informados por el entorno (el usuario poco
    introspectivo corrige opciones mejor que genera respuestas).
  - Contexto de vida, una sola: trabajo/cuenta propia/estudios, ordena todo lo demás.
  - Puente a accesos: "¿desde dónde manejás eso, WhatsApp, mail, app?" → research.
- Usuarios buenos en introspección vs malos: adaptar abierto/cerrado.
  Regla de rescate: si dos respuestas seguidas son escuetas/evasivas → dejar de
  preguntar en abierto y proponer concreto para que corrija.
- Cierre del ciclo: NO es pregunta, es propuesta. El agente devuelve lo entendido
  en dos líneas y propone "¿activo X?", DECIDIDO: propone y el usuario confirma.
- La exploración es el trailer; la activación es la película.

### Nombrado del agente (DECIDIDO)

- Después de la exploración: preguntar si tiene un nombre pensado para el agente
  o quiere que lo ayude a encontrar uno.
- Inspiración: persona que le recuerda un cariño, mascota, personaje de dibujos/
  TV, incentivar según las respuestas anteriores de la conversación.
- Razón: un nombre propio genera apego con el asistente.
- Resultado reemplaza el placeholder `Nombre:` del Estado en AGENTS.md.


### Accesos just-in-time: guiados por la actividad (DECIDIDO)

- Después del nombrado y ANTES de configurar la actividad en profundidad: inferir
  qué accesos requiere esa actividad específica a partir de lo ya conversado.
- NO batería de "conectá todas tus apps" upfront, cada acceso se pide en contexto,
  con la razón: "¿cómo te llegan los pedidos?" → "por WhatsApp" → "conectame tu
  WhatsApp y me fijo cómo hablás con tus clientes".
- El acceso desbloquea el research: el agente explora WhatsApp e infiere tono de
  conversación con clientes, temas, tipo de cliente, cómo llegan los mensajes.
- Eso es fundamental para no asumir cosas ni bombardear a preguntas después.
- Ciclo repetido en cada etapa: research → afinación → memoria (guardado del
  hallazgo validado). Lo validado por el usuario se persiste; lo inferido sin
  validar se usa pero no se graba como hecho.


### Canal y pantalla: modelo de tres datos (DECIDIDO)

- Son TRES datos distintos, no uno:
  1. Pantalla de la máquina (estático, autodetectable, se confirma en onboarding):
     ¿tiene display visible o es contenedor headless?
  2. Canal habitual del usuario (semi-estático, preferencia): Telegram móvil /
     Discord / chat en la misma PC. Va en el Estado de AGENTS.md.
  3. Canal del mensaje actual (dinámico): acp-connector lo inyecta en el mensaje;
     en chat directo del harness es trivialmente la misma PC.
- La pregunta operativa es "¿puede verla AHORA?": mensaje por bridge → asumir que
  NO está frente a la pantalla aunque exista; mensaje local + display → sí;
  contenedor → nunca, flujo remoto siempre.
- Regla de core: el canal del mensaje manda en cada decisión de flujo (QR vs
  código remoto, captcha, remote-desktop). Enganchada al momento de decisión,
  no al setup, los agentes olvidan el entorno si se razona una sola vez.

### Formato de comunicación inferido del canal (DECIDIDO: fundamental)

- Móvil (Telegram/Discord): conciso, directo, texto plano, SIN tablas ni markdown
  pesado, se ven muy mal en el móvil. Usuario va al tanto entre mensajes.
- Chat en PC/IDE: formato más rico permitido.
- El canal del mensaje actual overridea al habitual para formato: si escribe desde
  el móvil AHORA, formato móvil ahora.
- Razón documentada: los agentes suelen ignorar u olvidar esto, por eso es regla
  de primer orden, no detalle.


### Bloque Estado del agente (DECIDIDO con ejemplo)

- Nombre: "Estado del agente" (es mutable; "características" suena a rasgos fijos).
- Va al inicio de AGENTS.md. Ejemplo seed y ejemplo post-onboarding definidos en
  la conversación, reproducirlos en la spec final.
- Propiedades: líneas-instrucción, estados parciales naturales, mismo formato en
  seed y lleno, consecuencia operativa pegada al dato.

### Comunicación por voz (DECIDIDO)

- acp-connector soporta envío y recepción de audio → el agente puede hablar con
  usuarios que prefieren voz sobre texto.
- Se INFIERE del comportamiento primero (si el usuario manda audios, ya lo está
  declarando) y se confirma: "¿querés que te responda con audio también?"
- La pregunta en onboarding queda solo para cuando no hay evidencia.
- NO va como línea propia en el Estado: se plegó en la línea de canal
  (canal + formato + voz + visibilidad, una sola línea con todas las consecuencias).


### Skill communication: matriz de audiencias (DECIDIDO)

- Se EXTIENDE la skill `communication` existente (no se crea otra, competirían).
  Nombre confirmado: `communication`.
- VERIFICADO: no está pineada en skills-lock.json → es repo-local, se puede
  rellenar sin riesgo de que `skills update` la pise. (android-automation SÍ está
  pineada → perfectamente instalable on-demand, valida sacarla del seed.)
- Mantiene el pipeline doctrinal (draft→approve→send→verify→follow-up) y suma
  la MATRIZ de audiencias con placeholders que el agente rellena solo con
  correcciones reales del usuario:
  - Agente → usuario
  - Agente → clientes del usuario
  - Agente → amigos/familia del usuario
  - Agente hablando COMO el usuario
- Reglas de llenado: correcciones con fecha (una reciente pisa una vieja);
  jamás inventar tono, leer fuentes reales (enviados, chats) o conservador.
- La línea de canal en Estado referencia: "comunicación siempre según la skill
  communication".


### Cierre del onboarding inicial (DECIDIDO: progresivo, sin ceremonia)

- No hay ceremonia de cierre. Hay un punto de quiebre progresivo: cuando la
  primera actividad quedó activada, el agente dice en una línea "ya tengo todo
  lo que necesito" e invita a dos caminos:
  a. Pedirle un trabajo concreto dentro de la actividad activada.
  b. Activar otra actividad distinta → repite el ciclo de onboarding de actividad.
- El onboarding nunca "termina" formalmente: se desvanece a medida que los
  placeholders se llenan; nuevas actividades repiten el ciclo cuando haga falta.


### Research interno = web apps (aclaración DECIDIDA)

- "Sus apps" = WEB apps (Gmail, WhatsApp Web, Contacts, Docs). Los agentes no
  tienen acceso a apps instaladas de escritorio, es difícil.
- Feature futura: "computer use", anotada como evolución, no diseñar para ella ahora.

### Gestión de credenciales (DECIDIDO)

- Realidad: usuarios pegan contraseñas en el chat. No se mitiga, se gestiona seguro.
- Mecanismo simple (DECIDIDO por el usuario):
  - `.env` listado en el `.gitignore` del seed desde el commit cero.
  - Sección de gestión de credenciales en AGENTS.md (reglas principales).
  - Si el archivo no existe, lo crea el agente la primera vez que lo necesita.
  - No hay .env.example ni pasos extra.
- Reglas de la sección:
  - Jamás imprimir valores: no cat, no repetir en chat/logs/transcripts.
    Para listar QUÉ credenciales hay: solo claves (grep -o '^[^=]*' .env).
  - Convención: CRED_<SITIO>_USER / CRED_<SITIO>_PASS.
  - Solo se persisten credenciales VALIDADAS (login exitoso primero).
  - El usuario la comparte UNA sola vez, reusar siempre, nunca volver a pedir.
  - Permisos 600 al crearlo.
  - Orden de preferencia de login: Chrome password manager (browser-profile) →
    .env validado → preguntar al usuario.
  - Bancos/alto riesgo: sugerir remote-desktop y que el usuario tipee él.
- Riesgo aceptado conscientemente: texto plano; la copia pegada en el chat ya
  quedó en el transcript, el sistema evita que tenga que repetirse.


### Doctrina de conocimiento (DECIDIDO)

- Principio rector: el conocimiento vive DONDE EL CONTEXTO LO ALCANZA.
  Solo dos lugares los carga todo harness solo: AGENTS.md (contexto directo) y
  .agents/skills/ (descubrimiento automático). Lo demás es invisible salvo puntero.
- REGLA DE ORO: nada vive fuera de AGENTS.md / .agents/skills/ sin un puntero
  desde dentro de ellos. El data map de AGENTS.md es ese registro de punteros.
- La skill de un dominio es UNIDAD AUTOCONTENIDA (patrón ya existente en
  browser-automation): SKILL.md (procedimiento + reglas) + references/ (datos,
  investigación) + data/ (artefactos vivos). NO hay knowledge folder separado.
  El conocimiento de un dominio vive dentro de la skill de ese dominio.
- Upstream vs aprendido NO se separa por carpeta: lo gestiona skills-lock.json.
  `npx skills update` (la librería skills, sí o sí) actualiza SOLO lo pineado;
  el resto lo mantiene el agente. Todo convive en .agents/skills/.
- Estructura:
  - agent/profile/, identidad del usuario (transversal), puntero desde AGENTS.md.
  - agent/documents/, entregables PARA el usuario (los necesita él, no el agente).
  - downloads/, efímero, gitignored.
  - .env, credenciales, puntero desde sección credenciales de AGENTS.md.
- Migración: copiar agent/ + .agents/skills/ entero (lo pineado se re-sincroniza
  solo, no molesta). El asistente es él mismo en la máquina nueva.
- PENDIENTE: ¿.env migra o no? (comodidad vs riesgo de copiar credenciales).


### Migración (DECIDIDO)

- Migrar = copiar: .agents/ + .browser-profile/ + AGENTS.md + .env
  → 99% del estado del agente. Riesgo de credenciales aceptado por el usuario
  (repos privados, máquinas personales).

### Carpeta agent/ DEPRECADA (DECIDIDO)

- Se deja de usar por completo. Redistribución de sus contenidos:
  - profile/ (identidad durable, familia, preferencias) → pasa a ser dominio
    como cualquier otro: vive en una skill dentro de .agents/skills/ (ej.
    user/ o profile/ con references/), discoverable como todo lo demás.
  - learnings/ → mismo tratamiento o absorbido por las skills de dominio.
  - desk-backup.json → se reevalúa: puede vivir donde agent-desk lo espere o
    en raíz (definir en implementación).
  - documents/ (entregables del usuario) → definir: carpeta documents/ en raíz
    o dentro de cada skill de dominio (decidir en implementación).
- Resultado: el mapa mental queda de una sola pieza, AGENTS.md + .agents/skills/
  son todo el conocimiento; .browser-profile y .env los secretos; el resto es
  código/config reinstalable.


### Pendientes upstream (galiprandi/skills) para cuando v2 mergee

- agent-desk/SKILL.md referencia `agent/desk-backup.json` → actualizar a la
  nueva ubicación (raíz `desk-backup.json` o la que se defina). NO hacerlo
  antes del merge porque main todavía usa agent/.
- Evaluar autogen: quedó fuera del lock v2 (la doctrina de learned skills de
  AGENTS.md la absorbe conceptualmente).

## PENDIENTE de definir

- El walkthrough paso a paso del onboarding vivido por el usuario (en curso,
  interrumpido en Momento 4, validación de supuestos).
- Estructura concreta de una actividad (plantilla).
- Cómo se versiona/guarda el progreso de activación de cada actividad.
