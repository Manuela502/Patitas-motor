const RegistroClinico = require("../src/RegistroClinico");
const Editor = require("../src/Editor");

const registro = new RegistroClinico();
const editor = new Editor(registro);
const mascota = "Lola";

const A = { fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 };
const B = { fecha: "15/03", motivo: "Control", veterinario: "Dr. Gómez", costo: 40000 };
const C = { fecha: "20/05", motivo: "Limpieza", veterinario: "Dra. Ríos", costo: 150000 };

function logPaso(paso) {
  const hist = registro.obtenerHistorial(mascota);
  const motivos = hist ? hist.aArreglo().map((x) => x.motivo) : [];
  console.log(
    `${paso} | Historial: [${motivos.join(", ")}] | Deshacer: ${editor.pilaDeshacer.tamanio()} | Rehacer: ${editor.pilaRehacer.tamanio()}`
  );
}

editor.agregar(mascota, A);
logPaso("1. Agregar A");

editor.agregar(mascota, B);
logPaso("2. Agregar B");

editor.eliminar(mascota, (x) => x.motivo === "Vacunación");
logPaso("3. Eliminar A");

editor.deshacer();
logPaso("4. Deshacer");

editor.deshacer();
logPaso("5. Deshacer");

editor.rehacer();
logPaso("6. Rehacer");

editor.agregar(mascota, C);
logPaso("7. Agregar C");

editor.rehacer();
logPaso("8. Rehacer (sin efecto)");