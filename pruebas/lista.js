const ListaEnlazada = require("../src/ListaEnlazada");

function mostrarEstado(etiqueta, lista) {
  console.log(`--- ${etiqueta} ---`);
  console.log("tamanio:", lista.obtenerTamanio(), "| estaVacia:", lista.estaVacia());
  console.log("cabeza:", lista.cabeza ? lista.cabeza.dato : null);
  console.log("cola:", lista.cola ? lista.cola.dato : null);
  console.log("elementos:", lista.aArreglo());
}

// 1. Final en lista vacía
const l1 = new ListaEnlazada();
l1.agregarAlFinal("A1");
mostrarEstado("1. Final en lista vacía", l1);

// 2. Final con un nodo
l1.agregarAlFinal("A2");
mostrarEstado("2. Final con un nodo", l1);

// 3. Final con varios nodos
l1.agregarAlFinal("A3");
mostrarEstado("3. Final con varios nodos", l1);

// 4. Inicio en lista vacía
const l2 = new ListaEnlazada();
l2.agregarAlInicio("B1");
mostrarEstado("4. Inicio en lista vacía", l2);

// 5. Inicio con un nodo
l2.agregarAlInicio("B2");
mostrarEstado("5. Inicio con un nodo", l2);

// 6. Inicio con varios nodos
l2.agregarAlInicio("B3");
mostrarEstado("6. Inicio con varios nodos", l2);


function inspeccionar(titulo, lista, extra = null) {
  console.log(`\n=== ${titulo} ===`);
  if (extra !== null) console.log("Resultado:", extra);
  console.log("tamanio:", lista.obtenerTamanio());
  console.log("cabeza:", lista.cabeza ? lista.cabeza.dato : null);
  console.log("cola:", lista.cola ? lista.cola.dato : null);
  console.log("cola.siguiente:", lista.cola ? lista.cola.siguiente : null);
  console.log("elementos:", lista.aArreglo());
}

// 1. Eliminar en lista vacía
const vacia = new ListaEnlazada();
inspeccionar("1. Eliminar en lista vacía", vacia, vacia.eliminar((x) => x === "X"));

// 2. Eliminar el único nodo
const uno = new ListaEnlazada();
uno.agregarAlFinal("Unico");
inspeccionar("2. Eliminar el único nodo", uno, uno.eliminar((x) => x === "Unico"));

// 3. Eliminar la cabeza
const base = new ListaEnlazada();
["N1", "N2", "N3"].forEach((d) => base.agregarAlFinal(d));
inspeccionar("3. Eliminar la cabeza (N1)", base, base.eliminar((x) => x === "N1"));

// 4. Eliminar la cola (actualmente N2 -> N3, cola es N3)
inspeccionar("4. Eliminar la cola (N3)", base, base.eliminar((x) => x === "N3"));

// 5. Eliminar algo que no existe
inspeccionar("5. Eliminar inexistente", base, base.eliminar((x) => x === "NoExiste"));

// 6. Insertar después de la cola (actualmente solo N2)
base.insertarDespuesDe((x) => x === "N2", "N4");
inspeccionar("6. Insertar después de la cola (N2 -> N4)", base);