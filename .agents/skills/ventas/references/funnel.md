# Funnel y métricas

## El CSV: data/leads.csv

Un lead por fila. Formato:

```csv
lead,contacto,canal,fuente,rubro,etapa,primer_contacto,ultimo_contacto,proximo_paso,proxima_fecha,notas
```

- `lead`: nombre.
- `contacto`: teléfono o email.
- `canal`: whatsapp | email | telegram.
- `fuente`: quién lo trajo ("referido de X", "post de LinkedIn",
  "campo frío lista Y").
- `rubro`: a qué se dedica (se completa en descubrimiento).
- `etapa`: ver abajo.
- `proximo_paso`: qué le toca al agente ("enviar saludo de seguimiento",
  "esperar pago", "agendar llamada").
- `proxima_fecha`: cuándo, fecha absoluta.
- `notas`: una línea, contexto que no está en el CSV.

Reglas:
- Nunca borrar filas: un perdido queda `perdido`, un dormido `frio`.
- Actualizar en cada interacción significativa.
- El CSV es el estado; el hilo del chat es el contenido. Ante conflicto,
  gana el hilo.

## Etapas

```
contactado → respondio → descubrimiento → propuesta → cerrado
                                                ↘ perdido / frio
```

- `contactado`: le escribiste, aún no respondió.
- `respondio`: contestó algo, sin descubrimiento todavía.
- `descubrimiento`: contó a qué se dedica / su dolor.
- `propuesta`: recibió features + precio, decidiendo.
- `cerrado`: pagó / se dio de alta.
- `perdido`: dijo que no, explícito.
- `frio`: agotó la cadencia sin responder (contacto mensual ocasional).

## Métricas usuales (revisar semanal)

Para emprendimientos chicos: conteos simples sobre el CSV, nada
sofisticado. Con pocos leads los porcentajes engañan: reportar números
crudos ("3 cerrados de 8 contactados") y lecturas accionables, no
estadística.

- **Tasa de respuesta** = respondio+ / contactados. La primera salud del
  funnel. Baja → revisar fuentes y aperturas.
- **Conversión por etapa** = cuántos pasan de una etapa a la siguiente.
  El cuello de botella marca dónde trabajar (¿muchos responden pero
  nadie llega a propuesta? el descubrimiento no conecta).
- **Tasa de cierre** = cerrados / contactados. El número de negocio.
- **Cierre por fuente** = cerrados por cada `fuente`. Distingue qué
  referidos/canales traen leads que compran vs curiosos.
- **Tiempo de ciclo** = mediana de días primer_contacto → cerrado.
- **Toques por cierre** = promedio de seguimientos que necesitó un
  cerrado. Informa si la cadencia es suficiente o sobra.
- **Tasa de pérdida por etapa** = dónde se caen (¿en precio? ¿en
  descubrimiento?).

## Recomendables cuando haya volumen

- **Rubro que más convierte**: cruzar `rubro` con `cerrado`, enfocar
  outreach ahí.
- **Objeción más frecuente**: anotar objeciones en `notas`, contarlas,
  alimentar producto.md.
- **Hora/día de mejor respuesta**: cuándo contestan más los leads.

## Reporte al usuario

Cuando lo pida o en revisión semanal: funnel contado por etapa +
las 2-3 lecturas accionables en lenguaje llano ("de los que te mandó
Macky cerraron 2, de los otros ninguno", "se pierden cuando les pasás
el precio").
