# patitas-motor

Motor de historiales clínicos, recepción con prioridad y edición reversible construido en Node.js con estructuras enlazadas.

## Estructuras y módulos
- `src/Nodo.js`: nodo básico con `dato` y `siguiente`.
- `src/ListaEnlazada.js`: lista simplemente enlazada con `cabeza`, `cola` y `tamanio`.
- `src/RegistroClinico.js`: administra una `ListaEnlazada` por mascota mediante un `Map`.
- `src/Cola.js`: cola FIFO con referencias `frente` y `final`.
- `src/Recepcion.js`: gestiona dos colas (`urgencias` y `generales`) con prioridad de urgencias.
- `src/Pila.js`: pila LIFO basada en nodos.
- `src/Editor.js`: envuelve `RegistroClinico` con `agregar`, `eliminar`, `deshacer` y `rehacer`.
- `src/simulacion.js`: simula la mañana de atención, corrige un error con `deshacer()` y muestra reportes e historiales.
- `src/reporte.js`: muestra historiales iniciales y última vacunación.

## Cómo ejecutar
```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/editor.js
node src/reporte.js
node src/simulacion.js