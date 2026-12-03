const RegistroClinico = require("./RegistroClinico");
const Recepcion = require("./Recepcion");
const Editor = require("./dominio/Editor");

function horaAMinutos(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function minutosAHora(min) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

const costosPorMotivo = {
  "Control de vacunas": 85000,
  "Revisión de piel": 45000,
  "Intoxicación": 180000,
  "Corte de uñas": 25000,
  "Herida en pata": 140000,
  "Desparasitación": 35000,
  "Dificultad para respirar": 220000,
};

const llegadas = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
].map((t) => ({ ...t, llegadaMin: horaAMinutos(t.hora) }));

const DURACION = 20;
const registro = new RegistroClinico();
const recepcion = new Recepcion();
const editor = new Editor(registro);

// Validación de seguridad: llamar con la sala vacía no produce errores
if (!recepcion.hayPendientes()) {
  console.log("Aviso: la sala de espera está vacía, no hay turnos por llamar.\n");
}

let indiceLlegada = 0;
let consultorioLibreEn = 0;
let esperaUrgencias = 0;
let countUrgencias = 0;
let esperaGenerales = 0;
let countGenerales = 0;
const atendidas = new Set();

while (indiceLlegada < llegadas.length || recepcion.hayPendientes()) {
  if (!recepcion.hayPendientes() && indiceLlegada < llegadas.length) {
    consultorioLibreEn = Math.max(consultorioLibreEn, llegadas[indiceLlegada].llegadaMin);
  }

  while (
    indiceLlegada < llegadas.length &&
    llegadas[indiceLlegada].llegadaMin <= consultorioLibreEn
  ) {
    recepcion.registrarLlegada(llegadas[indiceLlegada]);
    indiceLlegada++;
  }

  const turno = recepcion.llamarSiguiente();
  if (!turno) {
    console.log("Aviso: no hay pacientes en espera en este momento.");
    continue;
  }

  const inicioMin = consultorioLibreEn;
  const esperaMin = inicioMin - turno.llegadaMin;
  consultorioLibreEn = inicioMin + DURACION;

  if (turno.tipo === "Urgencia") {
    esperaUrgencias += esperaMin;
    countUrgencias++;
  } else {
    esperaGenerales += esperaMin;
    countGenerales++;
  }

  const atencion = {
    fecha: minutosAHora(inicioMin),
    motivo: turno.motivo,
    veterinario: turno.tipo === "Urgencia" ? "Dra. Ríos" : "Dr. Gómez",
    costo: costosPorMotivo[turno.motivo] ?? 50000,
  };

  editor.agregar(turno.mascota, atencion);
  atendidas.add(turno.mascota);

  console.log(
    `${turno.mascota} (${turno.tipo}) | Llegada: ${minutosAHora(turno.llegadaMin)} | Atención: ${minutosAHora(inicioMin)} | Espera: ${esperaMin} min`
  );
}

console.log(`\nPromedio espera Urgencias: ${(esperaUrgencias / countUrgencias).toFixed(2)} min`);
console.log(`Promedio espera Generales: ${(esperaGenerales / countGenerales).toFixed(2)} min`);

// Simulación de error de digitación y corrección con deshacer()
console.log("\n--- Corrección de error con Editor ---");
const atencionErronea = {
  fecha: "10:20",
  motivo: "Revisión de control",
  veterinario: "Dr. Gómez",
  costo: 30000,
};
editor.agregar("Toby", atencionErronea);
console.log("Error detectado: se registró una atención extra en Toby. Deshaciendo...");
editor.deshacer();
editor.agregar("Nala", atencionErronea);
console.log("Atención registrada en la mascota correcta (Nala).");

// Historiales actualizados de las mascotas atendidas
console.log("\n=== Historiales actualizados ===");
for (const mascota of atendidas) {
  const lista = registro.obtenerHistorial(mascota);
  const items = lista ? lista.aArreglo() : [];
  let total = 0;
  if (lista) {
    lista.recorrer((at) => {
      total += at.costo;
    });
  }
  console.log(`\nMascota: ${mascota} (${items.length} atenciones | Total: $${total})`);
  items.forEach((at) => {
    console.log(`  - ${at.fecha} | ${at.motivo} | ${at.veterinario} | $${at.costo}`);
  });
}

