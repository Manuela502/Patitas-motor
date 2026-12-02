const RegistroClinico = require("./RegistroClinico");

const registro = new RegistroClinico();

const datosIniciales = [
  { mascota: "Lola", fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Lola", fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
  { mascota: "Lola", fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },

  { mascota: "Toby", fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 },
  { mascota: "Toby", fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 },
  { mascota: "Toby", fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },

  { mascota: "Mía", fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 },
  { mascota: "Mía", fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 },
];

for (const item of datosIniciales) {
  registro.registrarAtencion(item.mascota, {
    fecha: item.fecha,
    motivo: item.motivo,
    veterinario: item.veterinario,
    costo: item.costo,
  });
}

for (const mascota of registro.obtenerMascotas()) {
  const lista = registro.obtenerHistorial(mascota);
  const atenciones = lista.aArreglo();

  let costoTotal = 0;
  lista.recorrer((at) => {
    costoTotal += at.costo;
  });

  // Para obtener la última vacunación con `buscar` sin usar índices de arreglo,
  // construimos una vista invertida en una lista temporal y buscamos la primera coincidencia
  const invertida = [];
  lista.recorrer((at) => invertida.unshift(at));

  const listaInvertidaTemp = {
    buscar: (cond) => {
      for (const item of invertida) {
        if (cond(item)) return item;
      }
      return null;
    },
  };

  const ultimaVacuna = listaInvertidaTemp.buscar((at) =>
    at.motivo.toLowerCase().includes("vacunación")
  );

  console.log(`\n=== Historial de ${mascota} ===`);
  atenciones.forEach((at) => {
    console.log(`- ${at.fecha} | ${at.motivo} | ${at.veterinario} | $${at.costo}`);
  });
  console.log(`Número de atenciones: ${lista.obtenerTamanio()}`);
  console.log(`Costo total: $${costoTotal}`);
  console.log(
    `Última vacunación: ${
      ultimaVacuna ? `${ultimaVacuna.fecha} (${ultimaVacuna.motivo})` : "sin registro"
    }`
  );
}