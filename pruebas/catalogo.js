const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
} = require("../src/dominio/catalogo");

listarCatalogo(catalogo);
console.log("\nTotal de servicios:", contarServicios(catalogo));
console.log("Profundidad del catálogo:", profundidad(catalogo));

const {
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/dominio/catalogo");

console.log("\n=== Pruebas MiniReto 10 ===");
console.log("1. buscarServicio (primer nivel - Rabia):", buscarServicio(catalogo, "Rabia"));
console.log("2. buscarServicio (profundo - Gata):", buscarServicio(catalogo, "Gata"));
console.log("3. buscarServicio (inexistente - Peluquería):", buscarServicio(catalogo, "Peluquería"));

console.log("4. rutaDeServicio (Rabia):", rutaDeServicio(catalogo, "Rabia"));
console.log("5. rutaDeServicio (Gata):", rutaDeServicio(catalogo, "Gata"));
console.log("6. rutaDeServicio (Peluquería):", rutaDeServicio(catalogo, "Peluquería"));

const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
console.log("7. precioPaquete Cirugías:", precioPaquete(cirugias)); // 702000

console.log(
  "8. serviciosEnRango (80000..150000):",
  serviciosEnRango(catalogo, 80000, 150000).map((s) => `${s.nombre} ($${s.precio})`)
);