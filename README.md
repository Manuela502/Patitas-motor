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

# Patitas Motor v1.0

Motor clínico y de gestión operativa para la veterinaria **Patitas**, construido en Node.js con estructuras de datos enlazadas, pilas, colas y recorridos recursivos.

## Estructuras y módulos y su uso en Patitas
- `src/estructuras/Nodo.js`: nodo básico con `dato` y `siguiente`.
- `src/estructuras/ListaEnlazada.js`: lista simplemente enlazada (`cabeza`, `cola`, `tamanio`) para historiales clínicos cronológicos y operaciones recursivas.
- `src/estructuras/Cola.js`: cola FIFO (`frente`, `final`) en tiempo constante para turnos.
- `src/estructuras/Pila.js`: pila LIFO (`tope`) en tiempo constante para deshacer/rehacer.
- `src/dominio/RegistroClinico.js`: asocia a cada mascota su `ListaEnlazada` de atenciones.
- `src/dominio/Recepcion.js`: administra dos colas (`urgencias` y `generales`) dando prioridad a urgencias.
- `src/dominio/Editor.js`: envuelve `RegistroClinico` con `agregar`, `eliminar`, `deshacer` y `rehacer` mediante dos pilas.
- `src/dominio/catalogo.js`: catálogo jerárquico con funciones recursivas (`contarServicios`, `listarCatalogo`, `profundidad`, `buscarServicio`, `rutaDeServicio`, `precioPaquete`, `serviciosEnRango`).

## Cómo ejecutar
```bash
git clone <url-del-repositorio>
cd patitas-motor
node demo.js
node pruebas/todo.js
```

## Tabla de estructuras, operaciones y complejidades

| Estructura / Módulo | Operaciones principales | Complejidad temporal | Complejidad espacial |
| :--- | :--- | :--- | :--- |
| `ListaEnlazada` | `agregarAlInicio`, `agregarAlFinal`, `obtenerTamanio` | $O(1)$ | $O(1)$ |
| `ListaEnlazada` | `buscar`, `insertarDespuesDe`, `eliminar`, `recorrer` | $O(n)$ | $O(1)$ extra |
| `ListaEnlazada` (recursiva) | `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves` | $O(n)$ | $O(n)$ (*call stack*) |
| `Cola` | `encolar`, `desencolar`, `verFrente`, `estaVacia`, `tamanio` | $O(1)$ | $O(1)$ |
| `Pila` | `apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio` | $O(1)$ | $O(1)$ |
| `catalogo` (árbol) | `contarServicios`, `listarCatalogo`, `profundidad`, `buscarServicio`, `rutaDeServicio`, `precioPaquete`, `serviciosEnRango` | $O(V + S)$ | $O(h)$ (*call stack*) |

```markdown
## Cierre Patitas Motor v1.0: Resumen de los 12 MiniRetos

1. **MiniReto 1 (La consulta cero):** creación de `Nodo` (`dato`, `siguiente`) y enlace manual.
2. **MiniReto 2 (El historial clínico como lista):** `ListaEnlazada` con `cabeza`, `cola` y `tamanio`; inserción al inicio y final en $O(1)$.
3. **MiniReto 3 (Corregir el historial):** `buscar`, `insertarDespuesDe` y `eliminar` cubriendo cabeza, cola y lista vacía.
4. **MiniReto 4 (Patitas v0.1):** `RegistroClinico` y `reporte.js` con historiales por mascota, totales y última vacunación.
5. **MiniReto 5 (La sala de espera):** `Cola` FIFO con `Nodo`; `encolar` y `desencolar` en $O(1)$ vs. $O(n)$ de `Array.prototype.shift`.
6. **MiniReto 6 (Urgencias primero):** `Recepcion` con colas `urgencias` y `generales` y simulación de la mañana en minutos.
7. **MiniReto 7 (Deshacer y rehacer):** `Pila` LIFO en $O(1)$ y `Editor` con dos pilas (`deshacer` / `rehacer`) vaciando `rehacer` ante acciones nuevas.
8. **MiniReto 8 (Patitas v0.2):** simulación integrada con `Editor`, corrección con `deshacer()`, protección de sala vacía y reporte final.
9. **MiniReto 9 (El catálogo anidado):** funciones recursivas `contarServicios`, `listarCatalogo` y `profundidad` sobre categorías anidadas.
10. **MiniReto 10 (Rutas y paquetes):** `buscarServicio`, `rutaDeServicio`, `precioPaquete` (descuento 10 % una sola vez al final) y `serviciosEnRango`.
11. **MiniReto 11 (El historial recursivo):** operaciones recursivas en `ListaEnlazada`, `imprimirAlReves()`, prueba con 100.000 nodos (`RangeError`) y decisión de versiones oficiales.
12. **MiniReto 12 (Patitas v1.0):** reorganización en `estructuras/` y `dominio/`, `demo.js`, `pruebas/todo.js`, `README.md` y cierre de bitácora.

### Por qué elegimos cada estructura para su problema
- **`ListaEnlazada`:** ideal para historiales cronológicos donde se agregan registros al final o al inicio en $O(1)$ sin desplazar arreglos.
- **`Cola` (FIFO):** modela fielmente turnos de llegada y, en pareja (`urgencias` y `generales`), garantiza prioridad clínica respetando el orden dentro de cada fila.
- **`Pila` (LIFO):** encaja de forma natural con `deshacer` y `rehacer`, donde siempre se revierte o reaplica la acción más reciente.
- **Recursión:** indispensable para estructuras jerárquicas de profundidad variable como el catálogo de servicios y para recorridos inversos naturales sobre listas enlazadas de tamaño moderado.