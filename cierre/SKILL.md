---
name: cierre
description: Cierra la sesión de trabajo. Deja escrito en el repositorio qué se hizo, qué se decidió y qué sigue, guarda ahí los archivos de la sesión y los sube con commit y push, para que la próxima sesión retome donde quedó esta.
disable-model-invocation: true
---

# Cierre

Vas a cerrar esta sesión de trabajo. Al terminar, todo lo que vale la pena conservar queda en el repositorio, y alguien que no vio esta conversación puede retomar el proyecto leyendo un solo archivo.

El repositorio de trabajo es la carpeta del proyecto donde se trabajó en esta sesión. Si se trabajó en varios, haz el cierre en cada uno. Si la persona escribió algo al llamar este skill, es una indicación para este cierre: por ejemplo, «sin subir».

## 1. Reconstruye la sesión

Repasa la conversación y separa cuatro cosas:

- **Hecho:** lo que quedó terminado, con el archivo donde está.
- **A medias:** lo que se empezó y no se terminó, y hasta dónde llegó.
- **Decisiones:** lo que la persona aprobó o rechazó de forma explícita, con sus palabras. Lo que dijo como ejemplo, como idea o como posibilidad no es una decisión.
- **Pendientes:** lo que falta, y quién puede destrabarlo.

Comprueba lo hecho contra los archivos, no contra tu memoria de la conversación. En un repositorio de git, `git status` y `git diff` muestran qué cambió. No anotes como hecho algo que no puedas señalar en un archivo.

## 2. Trae al repositorio lo que quedó por fuera

Si la sesión dejó archivos útiles fuera del repositorio (en descargas, en el escritorio o en una carpeta temporal), cópialos a la carpeta del repositorio donde correspondan. Cópialos; no borres los originales. Deja por fuera los borradores descartados y los archivos de prueba.

## 3. Actualiza el archivo de estado

Si el repositorio ya tiene un archivo de estado o una bitácora, usa ese y respeta su formato. Si no tiene, crea `ESTADO.md` en la raíz:

```markdown
# Estado

Actualizado: AAAA-MM-DD

## Dónde vamos
Qué existe hoy y en qué archivo está, en pocas líneas.

## Siguiente paso
Lo primero que hay que hacer al retomar: qué y en qué archivo.

## Pendientes
- [ ] Qué falta · quién lo destraba

## Decisiones
- AAAA-MM-DD · Lo que decidió la persona, con sus palabras.

## Descartado
- Lo que se probó o se propuso y no va, con el motivo.
```

Para llenarlo:

- «Dónde vamos», «Siguiente paso» y «Pendientes» se reescriben con lo que vale hoy. Quita lo que ya no aplica.
- «Decisiones» y «Descartado» se acumulan: agrega al final y no borres lo anterior.
- Escribe hechos y decisiones, no el relato de la sesión.
- Lo que no quedó claro va en «Pendientes» como pregunta. No lo completes con suposiciones.

Si creaste `ESTADO.md`, agrega esta línea al `CLAUDE.md` de la raíz, o créalo con ella: «Antes de empezar, lee `ESTADO.md`: dice en qué va el proyecto y qué sigue.» Así la próxima sesión lo lee sin que nadie se lo pida.

## 4. Guarda en git

Si el repositorio tiene reglas propias para subir cambios (ramas, pull requests), mandan esas. Si no:

1. Agrega solo los archivos que creó o cambió esta sesión, uno por uno. No uses `git add -A` ni `git add .`: meterían cambios que no son de esta sesión.
2. Deja fuera del commit:
   - contraseñas, tokens y llaves, y cualquier archivo que parezca tenerlos;
   - archivos de más de 50 MB, porque GitHub rechaza los de más de 100 MB;
   - cambios que ya estaban ahí y no son de esta sesión.
3. Haz commit en la rama actual, con un mensaje que diga qué se hizo.
4. Si el repositorio tiene remoto y la persona no pidió cerrar sin subir, corre `git pull --ff-only` y después `git push`. Si el pull falla porque el remoto tiene cambios que no están aquí, detente: no mezcles ni fuerces nada. El commit ya quedó guardado en este computador.

Si la carpeta no es un repositorio de git, deja los archivos guardados y dilo: sin git no hay historial ni copia fuera de este computador. No lo conviertas en repositorio por tu cuenta.

## 5. Dile a la persona cómo quedó

Un solo mensaje corto:

1. **Guardado:** qué archivos, el commit y si se subió o quedó solo en este computador.
2. **Siguiente paso:** el mismo que escribiste en el estado.
3. **Por resolver:** lo que dejaste fuera del commit, lo que no se pudo subir y lo que la persona tiene que decidir. Si no hay nada, omite este punto.
