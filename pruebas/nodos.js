const Nodo = require("../src/Nodo");

const nodo1 = new Nodo({
  fecha: "02/02",
  motivo: "vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

const nodo2 = new Nodo({
  fecha: "15/03",
  motivo: "control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});

const nodo3 = new Nodo({
  fecha: "20/05",
  motivo: "limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

// Enlace cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

let cabeza = nodo1;

// Recorrido 1: imprimir atenciones
let actual = cabeza;
while (actual !== null) {
  console.log(
    `${actual.dato.fecha} | ${actual.dato.motivo} | ${actual.dato.veterinario} | $${actual.dato.costo}`
  );
  actual = actual.siguiente;
}

// Recorrido 2: costo total ($275.000)
let costoTotal = 0;
actual = cabeza;
while (actual !== null) {
  costoTotal += actual.dato.costo;
  actual = actual.siguiente;
}

console.log(`Costo total: $${costoTotal}`);