const RegistroClinico = require("../src/RegistroClinico");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const registro = new RegistroClinico();
const datos = [
  { mascota: "Lola", fecha: "02/02", motivo: "Vacunación anual", costo: 85000 },
  { mascota: "Lola", fecha: "15/03", motivo: "Control de peso", costo: 40000 },
  { mascota: "Lola", fecha: "20/05", motivo: "Limpieza dental", costo: 150000 },
  { mascota: "Toby", fecha: "10/01", motivo: "Consulta por cojera", costo: 60000 },
  { mascota: "Toby", fecha: "12/01", motivo: "Radiografía de pata", costo: 120000 },
  { mascota: "Toby", fecha: "05/04", motivo: "Vacunación anual", costo: 85000 },
  { mascota: "Mía", fecha: "18/02", motivo: "Esterilización", costo: 280000 },
  { mascota: "Mía", fecha: "25/02", motivo: "Control posquirúrgico", costo: 0 },
];

for (const item of datos) {
  registro.registrarAtencion(item.mascota, {
    fecha: item.fecha,
    motivo: item.motivo,
    costo: item.costo,
  });
}

for (const nombre of ["Lola", "Toby", "Mía"]) {
  const lista = registro.obtenerHistorial(nombre);
  let costoIter = 0;
  lista.recorrer((at) => {
    costoIter += at.costo;
  });

  const costoRec = lista.costoTotalRecursivo();
  const tamIter = lista.obtenerTamanio();
  const tamRec = lista.tamanioRecursivo();
  const vacIter = lista.buscar((at) => at.motivo.includes("Vacunación"));
  const vacRec = lista.buscarRecursivo((at) => at.motivo.includes("Vacunación"));

  console.log(`\n=== ${nombre} ===`);
  console.log(`Tamaño -> iter: ${tamIter} | rec: ${tamRec}`);
  console.log(`Costo  -> iter: $${costoIter} | rec: $${costoRec}`);
  console.log(`Vacuna -> iter: ${vacIter ? vacIter.fecha : null} | rec: ${vacRec ? vacRec.fecha : null}`);
  console.log("Al revés:");
  lista.imprimirAlReves((at) => `  - ${at.fecha}: ${at.motivo} ($${at.costo})`);
}

// Prueba de desbordamiento con 100.000 atenciones
const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  grande.agregarAlFinal({ id: i, costo: 1000 });
}

console.log("\n=== Prueba 100.000 nodos con tamanioRecursivo() ===");
try {
  console.log("Tamaño recursivo:", grande.tamanioRecursivo());
} catch (err) {
  console.error("Error capturado:", err.name, "-", err.message);
}