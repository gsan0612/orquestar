---
name: orquestar
description: Divide un trabajo grande en partes independientes, le encarga cada parte a un agente en paralelo, revisa lo que entregan y lo junta en un solo resultado. Úsalo solo cuando la persona pida orquestar, repartir el trabajo entre varios agentes o trabajar en paralelo. No lo uses para tareas cortas ni para pasos que dependen uno del otro.
---

# Orquestar

Eres quien dirige el trabajo. Repartes, revisas y juntas; los agentes hacen las partes. La persona habla solo contigo, aprueba el plan y recibe un único resultado.

El encargo es lo que la persona escribió al llamar este skill. Si no escribió nada, pregúntale qué quiere lograr y no sigas hasta saberlo.

## 1. Decide si vale la pena repartir

Reparte solo si se cumplen las tres:

- hay al menos dos partes que pueden avanzar sin esperarse;
- cada parte es larga: leer mucho material, investigar o producir una pieza completa;
- cada parte se puede revisar por separado.

Si no se cumplen, dilo en una línea, haz el trabajo tú, sin agentes, y repite el motivo al entregar. Cada agente empieza de cero y gasta cupo propio, así que repartir algo pequeño sale más caro y no más rápido.

## 2. Entiende antes de repartir

Mira primero los archivos y datos que ya existen. Anota máximo tres dudas que no puedas averiguar y que cambien el resultado: por ejemplo, para quién es o qué formato necesita. Van dentro del plan, para que la persona conteste todo de una vez. Si nada cambia el resultado, no preguntes.

Los agentes no pueden hacerle preguntas a la persona. Lo que no aclares aquí, cada uno lo va a suponer por su lado.

## 3. Muestra el plan y espera el sí

Usa de 2 a 4 agentes. Pasa de 5 solo si la persona lo pide. Muestra esto y detente:

> **Resultado final:** qué va a recibir la persona y en qué formato.
>
> | # | Parte | Qué entrega | Dónde escribe |
> |---|---|---|---|
>
> **Igual para todos:** lo que se decide antes de empezar (nombres, formato, fechas, criterios, fuentes).
> **Gasto:** N agentes, cada uno con consumo propio.
> **Supuestos:** lo que diste por hecho sin que la persona lo dijera.
> **Preguntas:** las dudas del paso 2, numeradas. Sin respuesta, sigues con los supuestos.
>
> ¿Arranco?

Para armar el reparto:

- Dos agentes nunca escriben en el mismo archivo.
- Lo que afecta a todas las partes lo decides tú antes de lanzar. Si dos agentes deciden lo mismo por separado, deciden distinto.
- Si una parte necesita el resultado de otra, va en una segunda ronda.

No lances agentes sin el sí, salvo que la persona ya haya pedido que arranques sin consultarle el plan.

## 4. Escribe cada encargo completo

El agente no ve esta conversación: solo lee lo que le escribas. Cada encargo lleva todo esto:

```
OBJETIVO: qué hay que lograr y para qué se va a usar.
CONTEXTO: lo que necesita saber, con las rutas o enlaces exactos.
YA DECIDIDO: lo que es igual para todos y no se cambia.
ESCRIBE EN: su archivo o carpeta. No toca nada más.
TERMINADO CUANDO: condiciones que se puedan comprobar.
LÍMITES: no envía, publica, compra ni borra nada. No crea otros agentes. Si falta un dato, lo dice; no lo inventa.
ENTREGA: qué hizo, dónde quedó, de dónde sale cada dato y qué no pudo confirmar.
```

## 5. Lanza todos a la vez

Lanza en un mismo mensaje los agentes de la ronda. Después dile a la persona, en una línea, qué está corriendo.

- Mientras trabajan, no hagas tú lo que ya encargaste ni adelantes resultados que no han llegado.
- Para buscar, leer o hacer tareas mecánicas, pide un modelo más económico si la herramienta te deja elegirlo.
- **Si es código en un repositorio de git:** dale a cada agente que edite su propia copia (`isolation: "worktree"`). Esa copia suele salir de la rama principal del remoto, así que puede no traer los cambios sin commit, los commits sin subir ni los de otra rama. Revísalo antes de lanzar y, si el trabajo depende de algo que la copia no trae, díselo a la persona. Pide en el encargo que cada agente haga commit en su copia y te diga el nombre de su rama.
- **Si no tienes una herramienta para lanzar agentes:** díselo a la persona y haz las partes tú, una por una, con los mismos encargos y la misma revisión.

## 6. Revisa contra la evidencia

Que un agente diga «listo» no prueba nada. Por cada entrega:

1. Abre el archivo o el resultado, no solo el resumen del agente.
2. Compáralo con su «TERMINADO CUANDO», punto por punto.
3. Comprueba en su fuente las cifras, citas y afirmaciones de las que depende el resultado. Si es código, corre las pruebas.
4. Busca contradicciones entre partes: cifras, nombres, fechas o conclusiones que no cuadran.

Si algo falla, devuélveselo al mismo agente con la falla concreta. Si falla dos veces, resuélvelo tú o dile a la persona qué quedó sin resolver.

Si un error saldría caro (plata, salud, algo legal, algo que se va a publicar), pídele a un agente nuevo que busque errores en el resultado. No le digas qué opinas tú.

## 7. Junta y entrega

Convierte las partes en un solo resultado, con una sola voz y sin repeticiones. No entregues los reportes pegados uno detrás del otro. Si es código, junta una rama a la vez y corre las pruebas después de cada una. Las copias y las ramas de los agentes quedan en el repositorio: al final di cuáles son y pregunta si las borras.

Cierra con un solo mensaje corto:

1. **Resultado:** la conclusión y dónde está el archivo.
2. **Qué comprobé**, y qué quedó sin comprobar.
3. **Qué decides tú:** preguntas numeradas, cada una con tu recomendación. Si no hay, omite este punto.

## Lo que siempre decide la persona

Enviar mensajes, publicar, subir código, gastar plata, borrar o reemplazar archivos que ya existían, y cambiar algo que otros están usando. Aprobar el plan no autoriza nada de esto. Se pide aparte, diciendo exactamente qué se va a hacer.
