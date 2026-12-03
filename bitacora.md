## Diagrama de nodos y flechas

[cabeza] -> [02/02 vacunación] -> [15/03 control de peso] -> [20/05 limpieza dental] -> null

## Enlace perdido

Si hacemos `nodo1.siguiente = null;`, el recorrido con `while (actual !== null)` imprime solo la vacunación (`02/02`) y se detiene al llegar a `null`. El control de peso y la limpieza dental quedan huérfanos (sin referencia desde `cabeza`), por lo que el recorrido ya no puede alcanzarlos y el total baja a `$85.000`.

## Referencias al insertar (6 casos)

### Agregar al final (`agregarAlFinal`)
- Lista vacía (`cabeza = null, cola = null`): se crea `nuevo`; `cabeza = nuevo` y `cola = nuevo`.
- Un nodo (`cabeza = A, cola = A`): `A.siguiente = nuevo` y `cola = nuevo` (`cabeza` sigue siendo `A`).
- Varios nodos (`cabeza = A, cola = C`): `C.siguiente = nuevo` y `cola = nuevo` (`cabeza` sigue siendo `A`).

### Agregar al inicio (`agregarAlInicio`)
- Lista vacía (`cabeza = null, cola = null`): se crea `nuevo`; `cabeza = nuevo` y `cola = nuevo`.
- Un nodo (`cabeza = A, cola = A`): `nuevo.siguiente = A` y `cabeza = nuevo` (`cola` sigue siendo `A`).
- Varios nodos (`cabeza = A, cola = C`): `nuevo.siguiente = A` y `cabeza = nuevo` (`cola` sigue siendo `C`).

## Complejidad de cada método
- `agregarAlFinal`: tiempo $O(1)$, espacio $O(1)$ (acceso directo a `cola`, sin bucles).
- `agregarAlInicio`: tiempo $O(1)$, espacio $O(1)$ (acceso directo a `cabeza`, sin bucles).
- `recorrer`: tiempo $O(n)$, espacio $O(1)$ adicional (visita cada nodo una vez).
- `aArreglo`: tiempo $O(n)$, espacio $O(n)$ (crea un arreglo con los $n$ datos).
- `estaVacia`: tiempo $O(1)$, espacio $O(1)$.
- `obtenerTamanio`: tiempo $O(1)$, espacio $O(1)$.

## Eliminación en lista simplemente enlazada (3 casos)

1. **Eliminar la cabeza (`A -> B -> C`):** `cabeza = A.siguiente` (`B`). Si era el único nodo (`A -> null`), `cabeza = null` y `cola = null`.
2. **Eliminar un nodo intermedio (`A -> B -> C`):** `anterior` es `A`, `actual` es `B`. Se hace `A.siguiente = B.siguiente` (`A -> C`); `cabeza` y `cola` no cambian.
3. **Eliminar la cola (`A -> B -> C`):** `anterior` es `B`, `actual` es `C`. Se hace `B.siguiente = null` y `cola = B`.

## Por qué eliminar la cola requiere recorrer la lista
En una lista simplemente enlazada, cada nodo solo guarda `siguiente` (hacia adelante), no `anterior` (hacia atrás). Para que la nueva cola tenga `siguiente = null` y actualicemos `this.cola`, necesitamos llegar al nodo justo antes de la cola, lo cual exige recorrer desde `cabeza` hasta el final.

## Complejidad de las nuevas operaciones
- `buscar(condicion)`: tiempo $O(n)$, espacio $O(1)$.
- `insertarDespuesDe(condicion, dato)`: tiempo $O(n)$ (por ubicar el nodo), espacio $O(1)$.
- `eliminar(condicion)`: tiempo $O(n)$ (en el peor caso recorre hasta el final), espacio $O(1)$.

## Comparativa: ListaEnlazada vs. Arreglo

| Operación | `ListaEnlazada` (simple, con `cabeza` y `cola`) | Arreglo (`Array`) |
| :--- | :--- | :--- |
| Agregar al final | $O(1)$ (con referencia a `cola`) | $O(1)$ amortizado (`push`) |
| Agregar al inicio | $O(1)$ (actualizando `cabeza`) | $O(n)$ (`unshift` desplaza elementos) |
| Acceder a la atención número `k` | $O(n)$ (debe avanzar nodo por nodo) | $O(1)$ (acceso directo por índice) |
| Buscar | $O(n)$ (recorre secuencialmente) | $O(n)$ (búsqueda lineal) |
| Eliminar la primera | $O(1)$ (mueve `cabeza` al siguiente) | $O(n)$ (`shift` desplaza elementos) | 

## Cola FIFO: encolar y desencolar

Después de encolar a Lola, Toby y Mía:
`[frente: Lola] -> [Toby] -> [Mía (final)] -> null`

Después de desencolar una vez (sale Lola, primero en llegar):
`[frente: Toby] -> [Mía (final)] -> null`

## Medición con 100.000 turnos (`push`/`shift` vs `Cola`)
- Arreglo (`push` + `shift` de 100.000 elementos): *(anota aquí tu tiempo en ms)*
- `Cola` con nodos (`encolar` + `desencolar` de 100.000 elementos): *(anota aquí tu tiempo en ms)*

## Complejidades y diferencia
- `Cola` con `Nodo` (`frente` y `final`):
  - `encolar`: $O(1)$ en tiempo y espacio (engancha al final directo con `this.final`).
  - `desencolar`: $O(1)$ en tiempo y espacio (mueve `this.frente = this.frente.siguiente`; si queda vacía, `this.final = null`).
  - `verFrente`, `estaVacia`, `tamanio`: $O(1)$ en tiempo y espacio.
- Arreglo con `push` y `shift`:
  - `push`: $O(1)$ amortizado.
  - `shift`: $O(n)$ porque al sacar el primer elemento hay que correr todos los demás una posición a la izquierda. Hacer `shift` $n$ veces acumula trabajo cuadrático $O(n^2)$, mientras que la cola con nodos hace $n$ operaciones de $O(1)$, resultando en $O(n)$ total.

  ## Cola FIFO: encolar y desencolar

Después de encolar a Lola, Toby y Mía:
`[frente: Lola] -> [Toby] -> [Mía (final)] -> null`

Después de desencolar una vez (sale Lola, primero en llegar):
`[frente: Toby] -> [Mía (final)] -> null`

## Pruebas y medición con 100.000 turnos
- Desencolar en cola vacía: devuelve `null` con `frente: null` y `final: null`.
- Cinco turnos en orden FIFO: salen en orden `['Lola', 'Toby', 'Mía', 'Simón', 'Luna']`; al vaciarse quedan `frente: null`, `final: null` y `tamaño: 0`.
- `Cola` con nodos (`encolar` + `desencolar` 100.000 veces): `10.77 ms`.
- Arreglo (`push` + `shift` 100.000 veces): `609.551 ms`.

## Complejidad y diferencia entre `Cola` y Arreglo (`push` / `shift`)
- **`Cola` basada en `Nodo` (`frente` y `final`):**
  - `encolar`: tiempo $O(1)$, espacio $O(1)$ (enlaza directo al final usando `this.final`).
  - `desencolar`: tiempo $O(1)$, espacio $O(1)$ (avanza `this.frente = this.frente.siguiente`; si queda vacía, pone `this.final = null`).
  - `verFrente`, `estaVacia`, `tamanio`: tiempo $O(1)$, espacio $O(1)$.
  - Total para $n$ operaciones: **$O(n)$**.
- **Arreglo (`Array`) con `push` y `shift`:**
  - `push`: tiempo $O(1)$ amortizado.
  - `shift`: tiempo $O(n)$ porque al sacar el primer elemento hay que desplazar todos los restantes una posición hacia la izquierda.
  - Repetir `shift` $n$ veces genera trabajo cuadrático **$O(n^2)$**, lo que explica por qué `609.551 ms` es mucho mayor que `10.77 ms` al llegar a `100.000` elementos.

  ## Simulación manual de la mañana (duración: 20 min, 1 consultorio)

Orden de atención y tiempos:
1. **Toby** (General): llega `8:00` (480) → inicia `8:00` (480) → espera `0` min → termina `8:20` (500).
2. **Luna** (Urgencia): llega `8:10` (490) → a las `8:20` ya llegaron Max (8:05), Luna (8:10) y Simón (8:20); como hay urgencia, pasa Luna → inicia `8:20` (500) → espera `10` min → termina `8:40` (520).
3. **Kira** (Urgencia): llega `8:25` (505) → a las `8:40` ya llegó Kira (urgencia) y Nala (8:40, general); pasa Kira → inicia `8:40` (520) → espera `15` min → termina `9:00` (540).
4. **Rocky** (Urgencia): llega `9:00` (540) → a las `9:00` llega Rocky (urgencia); pasa Rocky → inicia `9:00` (540) → espera `0` min → termina `9:20` (560).
5. **Max** (General): llega `8:05` (485) → a las `9:20` no hay urgencias; sale el primero de generales (Max) → inicia `9:20` (560) → espera `75` min → termina `9:40` (580).
6. **Simón** (General): llega `8:20` (500) → inicia `9:40` (580) → espera `80` min → termina `10:00` (600).
7. **Nala** (General): llega `8:40` (520) → inicia `10:00` (600) → espera `80` min → termina `10:20` (620).

## Promedios esperados
- **Urgencias** (Luna `10` + Kira `15` + Rocky `0` = `25` min / `3`): **8.33 min**
- **Generales** (Toby `0` + Max `75` + Simón `80` + Nala `80` = `235` min / `4`): **58.75 min**

## Decisión de implementación para `Pila`
Construimos `Pila` reutilizando `Nodo` (con `tope` y `_tamanio`), igual que hicimos con `Cola`. Tanto `apilar` (insertar al tope) como `desapilar` (sacar del tope) operan sobre un único extremo sin recorrer nodos ni desplazar elementos, logrando tiempo $O(1)$ y espacio $O(1)$ por operación, reutilizando la pieza base del proyecto (`Nodo`) en lugar de depender de métodos de arreglo.

## Secuencia de 8 pasos (historial de una mascota y pilas Deshacer / Rehacer)
Supongamos las atenciones `A` y `B` en el historial de Lola (y al eliminar `A`, guardamos también su posición/referencia previa para restaurarla exactamente):

1. **Agregar A:** historial `[A]` | Deshacer `[AGREGAR A]` | Rehacer `[]`
2. **Agregar B:** historial `[A, B]` | Deshacer `[AGREGAR A, AGREGAR B]` | Rehacer `[]`
3. **Eliminar A:** historial `[B]` | Deshacer `[AGREGAR A, AGREGAR B, ELIMINAR A]` | Rehacer `[]`
4. **Deshacer (revierte Eliminar A -> restaura A):** historial `[A, B]` | Deshacer `[AGREGAR A, AGREGAR B]` | Rehacer `[ELIMINAR A]`
5. **Deshacer (revierte Agregar B -> quita B):** historial `[A]` | Deshacer `[AGREGAR A]` | Rehacer `[ELIMINAR A, AGREGAR B]`
6. **Rehacer (reaplica Agregar B):** historial `[A, B]` | Deshacer `[AGREGAR A, AGREGAR B]` | Rehacer `[ELIMINAR A]`
7. **Agregar C (acción nueva -> vacía Rehacer):** historial `[A, B, C]` | Deshacer `[AGREGAR A, AGREGAR B, AGREGAR C]` | Rehacer `[]`
8. **Rehacer (pila vacía -> no hace nada):** historial `[A, B, C]` | Deshacer `[AGREGAR A, AGREGAR B, AGREGAR C]` | Rehacer `[]`

## Resumen de estructuras del motor Patitas (v0.2)

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
| :--- | :--- | :--- | :--- |
| `Nodo` | Unidad enlazada (`dato`, `siguiente`) | Pieza base de listas, colas y pilas | Creación/enlace: $O(1)$ tiempo, $O(1)$ espacio |
| `ListaEnlazada` | Secuencial (simple, con `cabeza` y `cola`) | Historial clínico cronológico por mascota (`RegistroClinico`) | `agregarAlInicio` / `agregarAlFinal`: $O(1)$ tiempo; `buscar` / `insertarDespuesDe` / `eliminar`: $O(n)$ tiempo; espacio $O(1)$ extra por operación |
| `Cola` | FIFO (*First In, First Out*) con `frente` y `final` | Sala de espera (`urgencias` y `generales` en `Recepcion`) | `encolar` / `desencolar` / `verFrente` / `estaVacia` / `tamanio`: $O(1)$ tiempo, $O(1)$ espacio |
| `Pila` | LIFO (*Last In, First Out*) con `tope` | Pilas de `deshacer` y `rehacer` en `Editor` | `apilar` / `desapilar` / `verTope` / `estaVacia` / `tamanio`: $O(1)$ tiempo, $O(1)$ espacio |

## Diseño recursivo del catálogo (`MiniReto 9`)

1. **`contarServicios(categoria)`**
   - **Caso base:** `subcategorias` está vacío (`[]`); solo suma los servicios directos de `categoria` (`categoria.servicios.length`).
   - **Reducción:** cada llamada desciende a una `sub` dentro de `categoria.subcategorias`.
   - **Combinación:** suma `categoria.servicios.length` más el resultado de `contarServicios(sub)` para cada subcategoría.

2. **`listarCatalogo(categoria, nivel = 0)`**
   - **Caso base:** `subcategorias` está vacío (`[]`) tras imprimir el nombre de la categoría y sus servicios directos con sangría `"  ".repeat(nivel)`.
   - **Reducción:** invoca `listarCatalogo(sub, nivel + 1)` aumentando `nivel`.
   - **Combinación:** imprime cada rama en orden jerárquico según su profundidad.

3. **`profundidad(categoria)`**
   - **Caso base:** `subcategorias` está vacío (`[]`); retorna `1` (esta categoría en sí es un nivel).
   - **Reducción:** evalúa `profundidad(sub)` para cada subcategoría hija.
   - **Combinación:** devuelve `1 + maxProfundidadHijos` (o `1` si no tiene hijos).

## Traza de la pila de llamadas: `contarServicios(cirugias)`
Supongamos `cirugias` tiene `0` servicios propios y dos hijos: `Esterilización` (`2` servicios, `0` subcategorías) y `Limpieza dental` (`1` servicio, `0` subcategorías):
- `push contarServicios(Cirugías)`
  - `push contarServicios(Esterilización)` → sin subcategorías → retorna `2` (`pop`)
  - `push contarServicios(Limpieza dental)` → sin subcategorías → retorna `1` (`pop`)
- Combina `0 + 2 + 1 = 3` → retorna `3` (`pop`)

## Error común: aplicar el descuento en cada llamada recursiva (`MiniReto 10`)

El paquete de una categoría tiene un **10 % de descuento sobre el total** de sus servicios (`precio * 0.90`).

- **Cálculo correcto (descuento una sola vez al final):**
  En `"Cirugías"` los servicios suman `$280.000 + $350.000 + $150.000 = $780.000`.
  Aplicando el 10 % de descuento una sola vez al final: `$780.000 * 0.90 = $702.000`.

- **Por qué es incorrecto descontar en cada llamada recursiva:**
  Si cada llamada aplica `* 0.90` al subir desde las subcategorías, los servicios de niveles más profundos se descuentan varias veces (`0.90 * 0.90`, `0.90^3`, etc.) y además el descuento deja de ser un 10 % plano sobre el paquete completo. Por ejemplo, si un servicio de `$100.000` pasa por 3 niveles descontando `10 %` en cada paso, quedaría en `$100.000 * 0.9 * 0.9 * 0.9 = $72.900` (un 27.1 % de descuento real en vez del 10 %).

  ## Recursión en `ListaEnlazada` (`MiniReto 11`)

### Por qué `imprimirAlReves()` invierte el orden sin arreglos ni pilas explícitas
Cada llamada recursiva `imprimirAlReves(nodo.siguiente)` apila un marco (*stack frame*) en la **pila de llamadas (*call stack*)** del motor antes de ejecutar lo que va después de la llamada. Al llegar al caso base (`nodo === null`), las llamadas empiezan a desapilarse en orden **LIFO** (última en entrar, primera en salir): primero vuelve el último nodo, se imprime, luego vuelve el penúltimo, se imprime, y así hasta llegar a `cabeza`. La pila de llamadas actúa como la pila implícita del recorrido inverso.

### Prueba con 100.000 atenciones y desbordamiento de pila
Al llamar `tamanioRecursivo()` en una `ListaEnlazada` con `100.000` nodos, se intentan abrir `100.000` marcos simultáneos en la pila de llamadas. Al superar el límite de profundidad permitido por el motor V8/Node.js, se lanza `RangeError: Maximum call stack size exceeded`.
- **Relación con memoria $O$:** la recursión simple sobre una lista de tamaño $n$ usa **$O(n)$ de memoria en la pila de llamadas** (un marco por nodo hasta llegar a `null`), mientras que un bucle `while` iterativo usa **$O(1)$ de memoria adicional** y no satura el *call stack*.

### Comparativa: Iterativo vs. Recursivo en `ListaEnlazada`

| Operación | Iterativo (Tiempo / Espacio) | Recursivo (Tiempo / Espacio *call stack*) |
| :--- | :--- | :--- |
| Tamaño (`tamanio` / `tamanioRecursivo`) | $O(1)$ con contador (o $O(n)$ recorriendo) / $O(1)$ | $O(n)$ / $O(n)$ |
| Costo total (`costoTotalRecursivo` vs bucle `recorrer`) | $O(n)$ / $O(1)$ | $O(n)$ / $O(n)$ |
| Buscar (`buscar` vs `buscarRecursivo`) | $O(n)$ / $O(1)$ | $O(n)$ / $O(n)$ |
| Imprimir al revés (`imprimirAlReves`) | Con pila/arreglo auxiliar: $O(n)$ / $O(n)$ | $O(n)$ / $O(n)$ (usando *call stack* implícita) |

### Versión oficial elegida para cada operación en el motor
- **Tamaño:** versión iterativa / campo `tamanio` ($O(1)$ o $O(n)$ con $O(1)$ de espacio), porque con `100.000` registros la recursiva desborda la pila.
- **Costo total y búsqueda:** versiones iterativas (`recorrer` / `buscar`), ya que hacen el mismo trabajo de tiempo $O(n)$ pero con espacio constante $O(1)$, seguro ante historiales largos.
- **Imprimir al revés:** versión recursiva `imprimirAlReves()` para historiales normales de clínica (de extensión moderada), por su claridad y porque evita crear estructuras auxiliares en memoria cuando el volumen es razonable.