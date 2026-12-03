const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const {
  catalogo,
  contarServicios,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("../src/dominio/catalogo");

let fallas = 0;

function verificar(nombre, condicion) {
  if (condicion) {
    console.log(`OK    - ${nombre}`);
  } else {
    console.log(`FALLA - ${nombre}`);
    fallas++;
  }
}

// Nodo
const n2 = new Nodo("B", null);
const n1 = new Nodo("A", n2);
verificar("Nodo normal enlaza correctamente", n1.dato === "A" && n1.siguiente.dato === "B");
verificar("Nodo borde sin siguiente apunta a null", n2.siguiente === null);

// ListaEnlazada
const lista = new ListaEnlazada();
verificar("Lista borde vacía desencola/elimina null", lista.eliminar((x) => x === "X") === null);
lista.agregarAlFinal("1");
lista.agregarAlFinal("2");
lista.agregarAlInicio("0");
verificar("Lista normal inserción inicio/final y orden", JSON.stringify(lista.aArreglo()) === JSON.stringify(["0", "1", "2"]));
lista.eliminar((x) => x === "2");
verificar("Lista borde eliminar cola actualiza cola y tamaño", lista.cola.dato === "1" && lista.obtenerTamanio() === 2);

// Cola
const cola = new Cola();
verificar("Cola borde desencolar vacía devuelve null", cola.desencolar() === null && cola.estaVacia());
cola.encolar("Primero");
cola.encolar("Segundo");
verificar("Cola normal respeta orden FIFO", cola.desencolar() === "Primero" && cola.verFrente() === "Segundo");

// Pila
const pila = new Pila();
verificar("Pila borde desapilar vacía devuelve null", pila.desapilar() === null);
pila.apilar("A");
pila.apilar("B");
verificar("Pila normal respeta orden LIFO", pila.desapilar() === "B" && pila.verTope() === "A");

// RegistroClinico, Recepcion y Editor
const reg = new RegistroClinico();
const ed = new Editor(reg);
ed.agregar("Lola", { motivo: "Vacuna", costo: 50000 });
ed.deshacer();
verificar("Editor deshacer revierte última acción", reg.obtenerHistorial("Lola").obtenerTamanio() === 0);
ed.rehacer();
verificar("Editor rehacer reaplica acción revertida", reg.obtenerHistorial("Lola").obtenerTamanio() === 1);

const rec = new Recepcion();
verificar("Recepcion borde llamar con sala vacía devuelve null", rec.llamarSiguiente() === null);
rec.registrarLlegada({ mascota: "General1", tipo: "General" });
rec.registrarLlegada({ mascota: "Urg1", tipo: "Urgencia" });
verificar("Recepcion normal prioriza urgencias", rec.llamarSiguiente().mascota === "Urg1");

// Catálogo recursivo
verificar("Catálogo contarServicios > 0", contarServicios(catalogo) >= 9);
verificar("Catálogo buscarServicio y rutaDeServicio", buscarServicio(catalogo, "Gata")?.precio === 280000 && rutaDeServicio(catalogo, "Gata")?.includes("Cirugías"));
verificar("Catálogo borde servicio inexistente devuelve null", buscarServicio(catalogo, "Inexistente") === null && rutaDeServicio(catalogo, "Inexistente") === null);
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
verificar("Catálogo precioPaquete Cirugías = 702000", precioPaquete(cirugias) === 702000);

process.exit(fallas > 0 ? 1 : 0);