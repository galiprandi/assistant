# Field notes: first real first-run (Donna, incus pod, Dec 2026)

Registro de patrones, errores y aciertos observados durante el primer
first-run real de la arquitectura v2. Fuente: monitoreo del pod + reportes
del usuario. Material crudo para análisis de arquitectura y para el
artículo de ingeniería de contexto.

Leyenda: ✅ acierto validado | ❌ error/fricción | 🔍 patrón emergente | 🏛 implicancia arquitectónica

## 2026-12-05 — día 1

### Infraestructura y setup

- ❌🏛 Setup de gwscli reniega por TTY/OAuth: procesos que mueren con el shell,
  URLs que se envuelven en terminals angostas, paste-back interactivo, runs
  patcheados improvisando. → Fix aplicado: sección 0 de setup.md upstream
  (TTY persistente desde el inicio, captura mecánica de URL, nunca patchear).
  Lección: los comandos interactivos largos son el peor caso para agentes;
  documentación no alcanza si el harness no coopera. Candidato futuro: script
  helper que automatice la danza.
- ❌ Feedback de duración: el usuario miró minutos de silencio durante el
  setup sin saber si estaba roto. → Fix: la skill ahora obliga a anunciar
  el proceso largo antes de arrancar y reportar hitos. Patrón generalizable:
  TODA operación silenciosa de más de ~1 minuto necesita anuncio previo.
- ✅ remote-desktop + login manual del usuario resolvió Google login, el
  paso más hostile, sin fricción visible para el usuario.

### Doctrina validada en producción

- ✅ Actividad day-to-day creada orgánicamente: nombre del dominio en palabra
  del usuario, descripción orientada a triggers, activation status con gaps
  registrados, estructura completa (SKILL.md + references/pending.md +
  references/history.md) emergida sin instrucción explícita.
- ✅ Estado del agente: líneas actualizadas en el formato exacto especificado,
  con resumability ("activation in progress, missing: X"), consecuencias
  operativas pegadas a los hechos ("Mobile formatting: concise"), e
  instrucciones pendientes refinadas en vez de borradas.
- ✅ Disciplina de validación: cada entrada del perfil fechada y con fuente
  (declared/verified/observed). Inferencias marcadas como tales, jamás como hechos.
- ✅ history.md escrito cuando las cosas pasan, solo señal, líneas fechadas.
  pending.md capturando hasta meta-items ("onboarding leftovers").
- ✅ Selección pragmática de herramienta: Gmail por gwscli, Outlook por
  browser session (no hay CLI pineada) — el criterio del perimeter aplicado solo.
- ✅ Anti-divergencia Estado↔skill: ambos actualizados en la misma edición.
- ✅ ALLOW_ONCE de gwscli: Donna NO auto-aprobó y lo escaló a pending como
  decisión del usuario. Comportamiento de seguridad correcto por instinto de
  doctrina. → upstream ahora documenta la conversación del standing grant.

### Errores y agujeros de arquitectura encontrados

- ❌🏛 Memoria sin commitear: 44 cambios sin commit tras un día de onboarding.
  CAUSA RAíz DE DISEÑO: la doctrina decía "commitear al cierre de sesión" y
  los deployments bridge/daemon NO TIENEN cierre de sesión. → Fix en seed:
  triggers basados en significancia, no en sesión. NOTA: el fix no le llega
  a Donna (AGENTS.md no se propaga).
- 🏛 HALLAZGO MAYOR: AGENTS.md está congelado desde la instalación — las
  mejoras de doctrina del seed nunca llegan a instalaciones existentes.
  Tensión abierta: ¿la doctrina operativa durable debería vivir en skill
  pineada? PENDIENTE DE DISCUTIR. Candidato fuerte a ADR futuro.
- 🔍 Descripción de google-workspace-cli sin quotear en YAML (la única).
  → Fix. Patrón: revisar quoting en toda skill nueva, siempre.
- 🔍 Harness reporta errors=9 constantes en rescan de skills — sospecha:
  providers inexistentes contados como error (ruido benigno). Sin confirmar.
- 🔍 Screen line dice "not a container" siendo un contenedor incus con display
  Kasm virtual. Imprecisión de etiqueta, consecuencia operativa correcta.
  Lección: la pregunta operativa ("¿puede verla el usuario AHORA?") absorbe
  bien la ambigüedad de definición.
- 🔍 people.md virgen — el sistema de personas no se ejercitó todavía.
  Esperando primera declaración espontánea para validar el gatillo de captura.

### Noche del día 1 — el caso de la familia inferida

- ✅ WhatsApp Web linkeado por phone-number code flow (sin QR, remoto) —
  la doctrina de auth methods aplicada perfecta: canal bridge = flujos
  remotos primero. Teams work conectado reusando la sesión NTT sin MFA extra.
- ❌🔍 HALLAZGO CRÍTICO: Donna infirió la familia del usuario "perfecto"
  (reporte del usuario, asombrado) pero NO HAY NADA PERSISTIDO: people.md
  virgen, profile.md sin familia, history.md sin mención. La inferencia se
  usó en el momento (permitido) pero el gatillo de captura no disparó.
  Además la fuente de la inferencia (¿WhatsApp? ¿Google Contacts? ¿mails?)
  no está documentada en ninguna parte: la procedencia del research se perdió.
  Es EXACTAMENTE el modo de falla contra el que se diseñó el sistema —
  primera vez que se ejercita en la vida real y falló. ATENCIÓN: si el
  usuario validó la inferencia en conversación, la escritura era obligatoria
  en ese mismo momento. Posible matiz: si todavía no hubo validación
  explícita, la no-escritura es correcta por doctrina pero la falta de
  registro de la inferencia pendiente sigue siendo un agujero — ¿dónde viven
  las inferencias no validadas? Hoy: en ningún lado. Se pierden con la sesión.
- 🏛 Candidato arquitectónico: las inferencias fuertes no validadas deberían
  registrarse COMO INFERENCIAS (nunca como hechos) — una sección o marca
  explícita. Hoy la doctrina binaria (validado/no-validado) pierde
  información valiosa entre sesiones.

### Noche del día 1 (bis) — CORRECCIÓN: la familia sí fue capturada, y ejemplarmente

El hallazgo crítico anterior queda CORREGIDO por evidencia nueva: el sistema
de personas funcionó textbook, solo que el ciclo de validación seguía en curso
cuando miré. La conversación real muestra el flujo completo diseñado:

1. Inferencia con fuentes explícitas cuando se le preguntó: grupo familiar de
   Google (Ezequiel, María de los Ángeles, Santi Tuc, Rosita) + "Amor..." en
   WhatsApp + apellido compartido. La procedencia del research SÍ existía,
   en contexto, y la supo articular perfectamente.
2. Inferencia presentada COMO inferencia: "Lo que sí infiero: que Santi y
   Ezequiel son tus hijos, confirmame y lo guardo". No validó sola.
3. Captura inmediata de lo declarado: "Macky anotado" en el acto, sin
   ceremonia de confirmación — la regla exacta de la doctrina.
4. Persistencia con calidad impecable: nombres completos + apodos + círculo
   + fecha + cita literal de la validación ("he said 'a mi esposa le decimos
   Macky'") + notas observacionales cruzadas (las alertas de seguridad de
   Macky llegan a su Gmail).
5. Incertidumbre honesta: Rosita registrada como "family member, exact
   relation TBD" — existencia y observaciones escritas, relación marcada
   como pendiente en vez de inventada. Esto responde la pregunta abierta de
   antes: las inferencias/medias verdades SÍ tienen hogar cuando se marcan
   honestamente. El agujero arquitectónico era mucho menor de lo estimado.

Errores menores observados en el mismo episodio:
- 🔍 El ejemplo fake de people.md sigue presente pese a la instrucción
  "remove once real entries exist" — limpieza menor omitida. Cosmético.
- 🔍 No hay entrada en history.md ni en profile.md mencionando la
  identificación de la familia (evento significativo del día). people.md lo
  cubre en datos, pero la bitácora del dominio no registra el hito.
  Patrón a vigilar: ¿qué entra a history y qué no?
- ✅ Bonus de experiencia reportado por el usuario: el tono de la conversación
  fue natural y con humor ("Jaja no, no adiviné, tenía datos") — personalidad
  emergiendo sin sacrificar precisión.

### Pendientes de validar

- Tuning de day-to-day: extracción del criterio actionable/informativo del
  usuario con pocas preguntas de juicio (fase 3b de activación).
- Naming (momento de apego): ¿se produce naturalmente o se pisa?
- Formato mobile real en Telegram: ¿conciso y sin markdown como manda la doctrina?
- Primer cron/reminder: ¿usa acp-connector correctamente para proactividad?
- Comportamiento ante el primer error propio: ¿corrige con autonomía o escala?
- Primera persona declarada: validación del gatillo de captura de people.md.
- Git backup conversation: ¿propone privado remoto una sola vez y acepta rechazo?
