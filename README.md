# Skills para Claude Code

Tres skills para [Claude Code](https://claude.com/claude-code). Un skill es una carpeta con un archivo de instrucciones, `SKILL.md`, que le enseña a Claude una forma de trabajar. Lo llamas escribiendo `/` y su nombre.

| Skill | Qué hace | Dónde funciona |
|---|---|---|
| [`/orquestar`](orquestar/SKILL.md) | Parte un trabajo grande, se lo encarga a varios agentes a la vez, revisa y entrega un solo resultado | Mac, Linux y Windows |
| [`/cierre`](cierre/SKILL.md) | Al terminar, deja escrito en el repositorio qué se hizo, qué se decidió y qué sigue, y lo sube | Mac, Linux y Windows |
| [`/tile`](tile/SKILL.md) | Acomoda todas las ventanas de Terminal en una cuadrícula | Solo Mac, con la app Terminal |

## Instalar

En Mac o Linux:

```bash
git clone https://github.com/gsan0612/orquestar ~/skills-gsan
mkdir -p ~/.claude/skills
cp -R ~/skills-gsan/orquestar ~/skills-gsan/cierre ~/skills-gsan/tile ~/.claude/skills/
```

En Windows (PowerShell):

```powershell
git clone https://github.com/gsan0612/orquestar $HOME\skills-gsan
mkdir $HOME\.claude\skills -Force
Copy-Item $HOME\skills-gsan\orquestar, $HOME\skills-gsan\cierre -Destination $HOME\.claude\skills -Recurse -Force
```

Si solo quieres uno, copia solo esa carpeta. Si ya tienes un skill con el mismo nombre, estos comandos lo reemplazan.

Después abre una sesión nueva de Claude Code.

## /orquestar

Claude trabaja como jefa de equipo: reparte, revisa y junta.

1. Le pides algo grande. Por ejemplo: «compara tres sistemas de caja para mi cafetería».
2. Claude te muestra el plan: quién hace qué, cuánto gasta y qué dudas tiene. No arranca hasta que digas que sí.
3. Los agentes trabajan a la vez, uno por parte.
4. Claude revisa cada entrega contra las fuentes, no contra lo que el agente dice que hizo.
5. Recibes un solo documento, con lo que se comprobó y lo que te toca decidir.

```
/orquestar Voy a abrir una cafetería y tengo que elegir el sistema de caja.
Compara Loyverse, Siigo POS y Alegra POS: precio al mes, si funciona sin
internet y si hace factura electrónica. Quiero una recomendación de una página.
```

Conviene saber:

- **Sirve para trabajos con partes grandes que no dependen una de otra.** Para algo corto o que va paso a paso, el skill lo dice y Claude hace el trabajo solo.
- **El agente no sabe nada de tu conversación.** Solo lee el encargo que Claude le escribe. Por eso cada encargo va completo, como para alguien en su primer día.
- **Cada agente gasta por su cuenta.** Cuatro agentes consumen tu cupo unas cuatro veces más rápido. El plan te dice cuántos son antes de arrancar.
- **Tú decides lo que no tiene vuelta atrás.** Enviar mensajes, publicar, subir código, gastar plata o borrar archivos se te pregunta aparte, aunque hayas aprobado el plan.

## /cierre

Cuando terminas de trabajar, escribes `/cierre` y Claude deja todo guardado en la carpeta del proyecto:

1. Repasa la sesión: qué quedó hecho, qué quedó a medias, qué decidiste y qué falta.
2. Trae al repositorio los archivos útiles que quedaron por fuera, por ejemplo en descargas.
3. Actualiza `ESTADO.md`, un solo archivo con cinco partes: dónde vamos, siguiente paso, pendientes, decisiones y descartado.
4. Hace commit y push, solo de lo que cambió esta sesión.
5. Te dice en tres líneas qué guardó, qué sigue y qué quedó por resolver.

La próxima vez que abras Claude Code en esa carpeta, lee `ESTADO.md` y retoma donde quedaste, sin que le expliques nada.

Conviene saber:

- **`/cierre sin subir`** guarda todo y hace commit, pero no hace push.
- **No sube contraseñas ni tokens.** Si un archivo parece tener uno, lo deja fuera y te avisa.
- **No toca lo que no es de la sesión.** Los cambios que ya estaban sin guardar se quedan como estaban, y te los lista.
- **Si el remoto tiene cambios que tu computador no tiene, no mezcla nada.** Guarda el commit en tu computador y te avisa.
- **Sin git también funciona.** Guarda los archivos y el estado en la carpeta, y te avisa que no hay historial ni copia fuera del computador.
- **Tu ejemplo no es una decisión.** En «Decisiones» solo entra lo que aprobaste de forma explícita, con tus palabras.

## /tile

Trae al escritorio actual las ventanas de Terminal que estén en otros escritorios y las acomoda todas en una cuadrícula. Sirve cuando tienes varias sesiones de Claude Code abiertas a la vez.

- Solo funciona en Mac y con la app Terminal. No acomoda iTerm ni otras terminales.
- Usa la pantalla principal.
- La primera vez, macOS pide permiso de accesibilidad para Terminal.

## Sobre estos skills

`orquestar` y `cierre` son solo texto: no instalan programas ni corren código propio. `tile` trae un script pequeño, `tile.js`, que mueve las ventanas. Lee los archivos y cámbialos a tu gusto.

Están probados en Claude Code. En otros productos de Claude no están probados.
