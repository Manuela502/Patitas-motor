const ListaEnlazada = require("./src/estructuras/ListaEnlazada");
const Cola = require("./src/estructuras/Cola");
const Pila = require("./src/estructuras/Pila");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("./src/dominio/catalogo");

function horaAMinutos(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function minutosAHora(min) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

console.log("       PATITAS MOTOR v1.0 - DEMO        ");


// 1. Catálogo de servicios con su jerarquía
console.log("1. CATÁLOGO DE SERVICIOS Y JERARQUÍA");
listarCatalogo(catalogo);
console.log(`Total servicios: ${contarServicios(catalogo)} | Profundidad: ${profundidad(catalogo)}\n`);

// 2. Simulación de la mañana con urgencias
console.log("2. SIMULACIÓN DE LA MAÑANA (PRIORIDAD URGENCIAS)");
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
const atendidas = new Set();

let idx = 0;
let libreEn = 0;

while (idx < llegadas.length || recepcion.hayPendientes()) {
  if (!recepcion.hayPendientes() && idx < llegadas.length) {
    libreEn = Math.max(libreEn, llegadas[idx].llegadaMin);
  }
  while (idx < llegadas.length && llegadas[idx].llegadaMin <= libreEn) {
    recepcion.registrarLlegada(llegadas[idx]);
    idx++;
  }

  const turno = recepcion.llamarSiguiente();
  if (!turno) continue;

  const inicio = libreEn;
  const espera = inicio - turno.llegadaMin;
  libreEn = inicio + DURACION;

  editor.agregar(turno.mascota, {
    fecha: minutosAHora(inicio),
    motivo: turno.motivo,
    veterinario: turno.tipo === "Urgencia" ? "Dra. Ríos" : "Dr. Gómez",
    costo: costosPorMotivo[turno.motivo] ?? 50000,
  });
  atendidas.add(turno.mascota);

  console.log(
    `  ${turno.mascota} (${turno.tipo}) | Llegada: ${minutosAHora(turno.llegadaMin)} | Atención: ${minutosAHora(inicio)} | Espera: ${espera} min`
  );
}

// 3. Corrección con deshacer y rehacer
console.log("\n3. CORRECCIÓN CON DESHACER Y REHACER");
const extraTemp = { fecha: "10:20", motivo: "Control extra", veterinario: "Dr. Gómez", costo: 30000 };
editor.agregar("Toby", extraTemp);
console.log("  Registrado por error en Toby -> tamaño historial Toby:", registro.obtenerHistorial("Toby").obtenerTamanio());
editor.deshacer();
console.log("  Deshacer aplicado -> tamaño historial Toby:", registro.obtenerHistorial("Toby").obtenerTamanio());
editor.rehacer();
console.log("  Rehacer aplicado -> tamaño historial Toby:", registro.obtenerHistorial("Toby").obtenerTamanio());
editor.deshacer();
editor.agregar("Nala", extraTemp);
console.log("  Reasignado correctamente a Nala -> tamaño historial Nala:", registro.obtenerHistorial("Nala").obtenerTamanio());

// 4. Historiales finales
console.log("\n4. HISTORIALES FINALES DE MASCOTAS ATENDIDAS");
for (const mascota of atendidas) {
  const hist = registro.obtenerHistorial(mascota);
  const items = hist.aArreglo();
  const total = hist.costoTotalRecursivo();
  console.log(`  - ${mascota}: ${items.length} atención(es) | Total: $${total}`);
}

// 5. Búsqueda de un servicio con su ruta y precio de paquete
console.log("\n5. BÚSQUEDA DE SERVICIO, RUTA Y PRECIO DE PAQUETE");
const objetivo = "Gata";
const srv = buscarServicio(catalogo, objetivo);
const ruta = rutaDeServicio(catalogo, objetivo);
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
console.log("  Servicio encontrado:", srv);
console.log("  Ruta:", ruta ? ruta.join(" › ") : "No encontrada");
console.log("  Precio paquete 'Cirugías' (10% desc.):", `$${precioPaquete(cirugias)}`);