// Acomoda en cuadrícula las ventanas de Terminal del escritorio (Space) actual.
// Uso: osascript -l JavaScript tile.js [gap]
ObjC.import('AppKit');

function run(argv) {
  const gap = Number(argv[0] || 8);
  const se = Application('System Events');
  if (!se.processes.whose({ name: 'Terminal' }).length) return 'Terminal no está abierto';

  // Terminal ve sus ventanas en todos los Spaces, pero System Events solo ve las del actual.
  // Las que están en otro Space (se reconocen por su posición y tamaño) se minimizan y se
  // restauran: macOS las devuelve al Space actual.
  const proc = se.processes.byName('Terminal');
  const key = (x, y, w, h) => [x, y, w, h].map(Math.round).join(',');
  const here = {};
  proc.windows().forEach(w => {
    const k = key(...w.position(), ...w.size());
    here[k] = (here[k] || 0) + 1;
  });
  let traidas = 0;
  Application('Terminal').windows().forEach(w => {
    // Una ventana que Terminal lista pero ya no se puede leer (recién cerrada) se salta.
    let b;
    try { if (!w.visible() || w.miniaturized()) return; b = w.bounds(); } catch (e) { return; }
    const k = key(b.x, b.y, b.width, b.height);
    if (here[k]) { here[k]--; return; }
    w.miniaturized = true; delay(0.4);
    w.miniaturized = false; delay(0.4);
    traidas++;
  });

  // Se excluyen las minimizadas
  const wins = proc.windows().filter(w => {
    try { return !w.attributes.byName('AXMinimized').value(); } catch (e) { return true; }
  });
  const n = wins.length;
  if (!n) return 'No hay ventanas de Terminal en este escritorio';

  // Área útil de la pantalla (sin barra de menú ni Dock), pasada a coordenadas con origen arriba
  const scr = $.NSScreen.mainScreen;
  const vf = scr.visibleFrame;
  const primaryH = $.NSScreen.screens.objectAtIndex(0).frame.size.height;
  const X = vf.origin.x, Y = primaryH - (vf.origin.y + vf.size.height);
  const W = vf.size.width, H = vf.size.height;

  // Cuadrícula lo más cuadrada posible; la última fila se estira si queda incompleta
  const cols = Math.ceil(Math.sqrt(n));
  const rows = Math.ceil(n / cols);
  const h = (H - gap * (rows + 1)) / rows;

  wins.forEach((w, i) => {
    const r = Math.floor(i / cols);
    const inRow = r === rows - 1 ? n - cols * (rows - 1) : cols;
    const c = i - r * cols;
    const cw = (W - gap * (inRow + 1)) / inRow;
    w.position = [Math.round(X + gap + c * (cw + gap)), Math.round(Y + gap + r * (h + gap))];
    w.size = [Math.round(cw), Math.round(h)];
  });
  return `${n} ventanas en ${rows}×${cols}` + (traidas ? ` (${traidas} traídas de otro escritorio)` : '');
}
