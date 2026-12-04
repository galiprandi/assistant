# v2: Plan de adaptación (borrador para revisar juntos)

Estado actual → estado objetivo, archivo por archivo. Enfocado en modelar el
comportamiento del agente según lo definido en v2-notes.md.

## Hallazgos críticos del estado actual

1. **AGENTS.md actual CONTRADICE decisiones v2 en dos puntos:**
   - "Never ask for passwords in chat" → v2 acepta contraseñas y las gestiona en .env.
   - ".browser-profile is the only credential store, nothing else may hold secrets"
     → v2 suma .env como segundo almacén sancionado.
2. **Response format asume siempre móvil** ("the user reads on mobile") → v2 es
   dinámico por canal del mensaje.
3. **First run usa heurística débil** (ausencia de identity.md) → v2 usa el bloque
   Estado con placeholders-instrucción.
4. **SETUP.md pregunta nombre y rol ANTES de clonar** → v2 el nombrado es un
   momento de apego DESPUÉS de la exploración. Y el "rol" con ejemplos fijos es
   el embrión de las actividades, ahora lo reemplaza la exploración abierta.
5. **SETUP.md no menciona eliminar remoto ni push privado** → v2 es paso obligatorio.
6. **`npm run update` hace `git pull`** → v2 desiste de sincronizar con upstream;
   update pasa a ser solo skills.
7. **La doctrina de learned skills/life-routine stubs ya apunta en la dirección
   correcta**, las actividades la absorben y la formalizan (research → validación
   → gaps → memoria), no hay que inventar de cero sino reestructurar.

## AGENTS.md: cambios

Reestructuración mayor. Nuevo orden propuesto:

1. **Estado del agente** (bloque nuevo, primera sección del archivo):
   - Nombre / Usuario / Actividades activas / Pantalla / Canal habitual
   - Seed con líneas-instrucción placeholder (formato ya definido en notas).
2. Doctrina de activación de actividades (nueva):
   - Las tres fuentes de información en orden (investigar apps → inferir → preguntar).
   - Las tres fases: research interno → research externo → afinación
     (validar supuestos, luego gaps).
   - Activación orgánica + anti-fatiga (ya existe, se muda aquí).
   - Estado retomable entre sesiones.
3. Credenciales (reescritura):
   - Sección nueva de gestión: .env gitignored, convención CRED_*, solo validadas,
     nunca imprimir valores, orden Chrome → .env → preguntar.
   - El orden de métodos de auth se reevalúa con el modelo de tres datos
     (pantalla máquina / canal habitual / canal del mensaje actual).
   - "¿Puede verla AHORA?" como pregunta operativa en cada flujo.
4. Comunicación (reescritura de Response format):
   - Formato dinámico según canal del mensaje actual, override sobre el habitual.
   - Referencia a skill communication para la matriz de audiencias.
   - Audios: inferir de comportamiento, confirmar.
5. Data map: sumar .env como almacén sancionado de credenciales validadas.
   El resto se mantiene.
6. Sección credenciales/login vieja: podar lo contradictorio, mantener lo que
   sigue siendo verdad (verificar cuenta logueada, no captchas, no brute force).
7. Session lifecycle, security perimeter, remote channels: se mantienen casi igual.
8. Referencia a capacidades opcionales on-demand (doc separado): android-automation
   ya no ships en core.

## SETUP.md: cambios

- Paso nuevo obligatorio tras clonar: eliminar remoto original + sugerir push a
  GitHub privado (o recomendar template de GitHub como camino que ya nace así).
- Eliminar la pregunta de nombre/rol pre-clone: el nombre pasa a la exploración.
  La carpeta puede ser cualquier slug (sugerir uno neutro).
- El paso final ya no es "hand off" sino: el agente abre el repo y el bloque
  Estado lo guía, SETUP.md termina donde empieza el Estado.
- Decisión a tomar: ¿la exploración corre en la sesión del instalador o al abrir
  la carpeta? (propongo: al abrir la carpeta, el instalador instala, la instancia
  nace al abrirse; pero verificar qué pasa cuando es el mismo proceso de agente).

## setup skill: reescritura casi total

De "preguntas de configuración" a motor de la experiencia definida:
1. Investigación de entorno (permiso + exclusiones + autodetección pantalla/contenedor).
2. Exploración guiada adaptativa (una por mensaje, criterio de salida, rescate
   anti-introspección).
3. Propuesta de primera actividad.
4. Nombrado con inspiración en lo conversado.
5. Accesos just-in-time.
6. Activación de la actividad (las tres fases).
7. Punto de quiebre progresivo.

## communication skill: extensión

- Sumar la matriz de audiencias con placeholders (formato definido en notas).
- Mantener pipeline. Repo-local confirmado.

## android-automation: sale del seed

- Quitar de skills-lock.json y del repo. Documentar en doc de capacidades
  on-demand: trigger "conectate a mi teléfono", condición (misma red, no contenedor),
  comando de instalación.

## Doc de capacidades (nuevo)

- Referenciado desde AGENTS.md con una línea.
- Tabla: capacidad / cuándo ofrecerla / instalación / por qué no está en core.

## package.json / docs / README

- `npm run update`: quitar `git pull`, queda solo skills update.
- README + docs/index.md: mensaje nuevo, asistente que se adapta a actividades;
  instrucciones template/clone+privado; nada de branches ni variantes.
- Quitar toda referencia a updates de template por git pull.

## Estructura de actividad (pendiente de definir en detalle)

- Plantilla de actividad: gatillos / información necesaria (con fuente declarada) /
  herramientas / reglas / estado de activación.
- Dónde viven las actividades curadas (jobseeker piloto) y cómo se instalan.

## Orden de ejecución propuesto

1. AGENTS.md v2 (Estado + doctrinas), es el corazón.
2. setup skill reescrita.
3. communication extendida.
4. SETUP.md adaptado.
5. Limpieza: lock sin android, update sin git pull, doc capacidades.
6. README/docs al final (mensaje público cuando el mecanismo existe).
