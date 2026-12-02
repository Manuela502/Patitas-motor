const Cola = require("../src/Cola");

const cola = new Cola();

// Desencolar en cola vacía
console.log("Desencolar vacía:", cola.desencolar(), "| frente:", cola.verFrente(), "| final:", cola.final);

const turnos = [
  { mascota: "Lola", tutor: "Camila", horaLlegada: "08:05", motivo: "Vacunación" },
  { mascota: "Toby", tutor: "Mateo", horaLlegada: "08:12", motivo: "Cojera" },
  { mascota: "Mía", tutor: "Sofía", horaLlegada: "08:18", motivo: "Control" },
  { mascota: "Simón", tutor: "Lucas", horaLlegada: "08:25", motivo: "Desparasitación" },
  { mascota: "Luna", tutor: "Valeria", horaLlegada: "08:30", motivo: "Revisión" },
];

turnos.forEach((t) => cola.encolar(t));

console.log("Esperando:", cola.tamanio(), "| Siguiente sin sacar:", cola.verFrente().mascota);

const ordenSalida = [];
while (!cola.estaVacia()) {
  ordenSalida.push(cola.desencolar().mascota);
}
console.log("Orden de salida FIFO:", ordenSalida);
console.log("Al vaciarse -> frente:", cola.frente, "| final:", cola.final, "| tamaño:", cola.tamanio());

// Medición de 100.000 turnos: Cola vs Arreglo (push / shift)
const N = 100000;

const colaPerf = new Cola();
console.time("Cola 100k encolar+desencolar");
for (let i = 0; i < N; i++) colaPerf.encolar(i);
for (let i = 0; i < N; i++) colaPerf.desencolar();
console.timeEnd("Cola 100k encolar+desencolar");

const arrPerf = [];
console.time("Arreglo 100k push+shift");
for (let i = 0; i < N; i++) arrPerf.push(i);
for (let i = 0; i < N; i++) arrPerf.shift();
console.timeEnd("Arreglo 100k push+shift");