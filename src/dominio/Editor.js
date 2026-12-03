const Pila = require("../estructuras/Pila");

class Editor {
  constructor(registroClinico) {
    this.registro = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  _vaciarPila(pila) {
    while (!pila.estaVacia()) {
      pila.desapilar();
    }
  }

  _obtenerIndice(lista, condicion) {
    let idx = 0;
    let actual = lista.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return idx;
      }
      actual = actual.siguiente;
      idx++;
    }
    return -1;
  }

  _insertarEnPosicion(lista, dato, indice) {
    const elementos = lista.aArreglo();
    const pos = Math.max(0, Math.min(indice, elementos.length));
    elementos.splice(pos, 0, dato);

    lista.cabeza = null;
    lista.cola = null;
    lista.tamanio = 0;
    for (const item of elementos) {
      lista.agregarAlFinal(item);
    }
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    const lista = this.registro.obtenerHistorial(mascota);
    const indice = lista.obtenerTamanio() - 1;

    this.pilaDeshacer.apilar({
      tipo: "agregar",
      mascota,
      atencion,
      indice,
    });
    this._vaciarPila(this.pilaRehacer);
  }

  eliminar(mascota, condicion) {
    const lista = this.registro.obtenerHistorial(mascota);
    if (!lista || lista.estaVacia()) {
      return null;
    }

    const indice = this._obtenerIndice(lista, condicion);
    if (indice === -1) {
      return null;
    }

    const eliminada = lista.eliminar(condicion);
    if (eliminada !== null) {
      this.pilaDeshacer.apilar({
        tipo: "eliminar",
        mascota,
        atencion: eliminada,
        indice,
      });
      this._vaciarPila(this.pilaRehacer);
    }

    return eliminada;
  }

  _aplicarAccion(accion) {
    const lista = this.registro.obtenerHistorial(accion.mascota);
    if (accion.tipo === "agregar") {
      this._insertarEnPosicion(lista, accion.atencion, accion.indice);
    } else if (accion.tipo === "eliminar") {
      lista.eliminar((item) => item === accion.atencion);
    }
  }

  _revertirAccion(accion) {
    const lista = this.registro.obtenerHistorial(accion.mascota);
    if (accion.tipo === "agregar") {
      lista.eliminar((item) => item === accion.atencion);
    } else if (accion.tipo === "eliminar") {
      this._insertarEnPosicion(lista, accion.atencion, accion.indice);
    }
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return false;
    }
    const accion = this.pilaDeshacer.desapilar();
    this._revertirAccion(accion);
    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return false;
    }
    const accion = this.pilaRehacer.desapilar();
    this._aplicarAccion(accion);
    this.pilaDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;