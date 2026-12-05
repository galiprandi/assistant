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

### Pendientes de validar

- Tuning de day-to-day: extracción del criterio actionable/informativo del
  usuario con pocas preguntas de juicio (fase 3b de activación).
- Naming (momento de apego): ¿se produce naturalmente o se pisa?
- Formato mobile real en Telegram: ¿conciso y sin markdown como manda la doctrina?
- Primer cron/reminder: ¿usa acp-connector correctamente para proactividad?
- Comportamiento ante el primer error propio: ¿corrige con autonomía o escala?
- Primera persona declarada: validación del gatillo de captura de people.md.
- Git backup conversation: ¿propone privado remoto una sola vez y acepta rechazo?
