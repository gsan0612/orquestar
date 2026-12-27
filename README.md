# orquestar

Un skill para [Claude Code](https://claude.com/claude-code) que pone a Claude a trabajar como jefa de equipo. Parte un trabajo grande, le encarga cada parte a un agente, los agentes trabajan al mismo tiempo, Claude revisa lo que entregan y tú recibes un solo resultado.

## Cómo funciona

1. Le pides algo grande. Por ejemplo: «compara tres sistemas de caja para mi cafetería».
2. Claude te muestra el plan: quién hace qué, cuánto gasta y qué dudas tiene. No arranca hasta que digas que sí.
3. Los agentes trabajan a la vez, uno por parte.
4. Claude revisa cada entrega contra las fuentes, no contra lo que el agente dice que hizo.
5. Recibes un solo documento, con lo que se comprobó y lo que te toca decidir.

## Cuándo sirve

Sirve cuando el trabajo tiene partes grandes que no dependen una de otra: investigar varias opciones, revisar varios documentos largos, construir piezas separadas.

No sirve para algo corto o que va paso a paso. En ese caso el skill lo dice y Claude hace el trabajo solo, sin agentes.

## Instalar

Con git, en cualquier sistema:

```bash
git clone https://github.com/gsan0612/orquestar ~/.claude/skills/orquestar
```

Sin git, en Mac o Linux:

```bash
mkdir -p ~/.claude/skills/orquestar
curl -o ~/.claude/skills/orquestar/SKILL.md https://raw.githubusercontent.com/gsan0612/orquestar/main/SKILL.md
```

Sin git, en Windows (PowerShell):

```powershell
mkdir $HOME\.claude\skills\orquestar -Force
iwr https://raw.githubusercontent.com/gsan0612/orquestar/main/SKILL.md -OutFile $HOME\.claude\skills\orquestar\SKILL.md
```

Después abre una sesión nueva de Claude Code.

## Usar

Escribe `/orquestar` y lo que quieres lograr:

```
/orquestar Voy a abrir una cafetería y tengo que elegir el sistema de caja.
Compara Loyverse, Siigo POS y Alegra POS: precio al mes, si funciona sin
internet y si hace factura electrónica. Quiero una recomendación de una página.
```

Claude te muestra el plan y espera. Contesta «sí» para que arranque, o corrige lo que quieras.

## Tres cosas que conviene saber

- **El agente no sabe nada de tu conversación.** Solo lee el encargo que Claude le escribe. Por eso el skill obliga a escribir cada encargo completo, como para alguien en su primer día.
- **Cada agente gasta por su cuenta.** Cuatro agentes consumen tu cupo unas cuatro veces más rápido. El plan te dice cuántos son antes de arrancar.
- **Tú decides lo que no tiene vuelta atrás.** Enviar mensajes, publicar, subir código, gastar plata o borrar archivos se te pregunta aparte, aunque hayas aprobado el plan.

Todo el skill es un archivo de texto, [SKILL.md](SKILL.md). No instala programas ni corre código propio. Léelo y cámbialo a tu gusto.

Está probado en Claude Code. En otros productos de Claude no está probado.
