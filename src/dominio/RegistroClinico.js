const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
  constructor() {
    this.historiales = new Map(); // nombreMascota -> ListaEnlazada
  }

  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    this.historiales.get(mascota).agregarAlFinal(atencion);
  }

  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }

  obtenerMascotas() {
    return Array.from(this.historiales.keys());
  }
}

module.exports = RegistroClinico;