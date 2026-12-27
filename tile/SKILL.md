---
name: tile
description: Acomoda las ventanas de Terminal de macOS en una cuadrícula simétrica en el escritorio actual y trae las que estén en otros escritorios. Úsalo cuando la persona pida ordenar, acomodar o hacer tile de las terminales.
---

Corre esto y reporta la línea que devuelve, nada más:

```bash
osascript -l JavaScript "${CLAUDE_SKILL_DIR}/tile.js"
```

- Acepta un argumento opcional con el espacio entre ventanas en píxeles (por defecto 8): termina el comando en `tile.js" 0` para pegarlas.
- Solo funciona en macOS y con la app Terminal.
- Si falla por permisos de accesibilidad: Ajustes del Sistema → Privacidad y seguridad → Accesibilidad → activar la app desde la que corre Claude Code, que normalmente es **Terminal**.
