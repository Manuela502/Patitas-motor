const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }

    this.tamanio++;
  }

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }

    this.tamanio++;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const elementos = [];
    this.recorrer((dato) => {
      elementos.push(dato);
    });
    return elementos;
  }

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato, actual.siguiente);
        actual.siguiente = nuevo;

        if (actual === this.cola) {
          this.cola = nuevo;
        }

        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }

    return false;
  }

  eliminar(condicion) {
    if (this.estaVacia()) {
      return null;
    }

    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const eliminado = actual.dato;

        if (actual === this.cabeza && actual === this.cola) {
          this.cabeza = null;
          this.cola = null;
        } else if (actual === this.cabeza) {
          this.cabeza = actual.siguiente;
        } else if (actual === this.cola) {
          anterior.siguiente = null;
          this.cola = anterior;
        } else {
          anterior.siguiente = actual.siguiente;
        }

        this.tamanio--;
        return eliminado;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

  _tamanioRecursivo(nodo) {
    if (nodo === null) {
      return 0;
    }
    return 1 + this._tamanioRecursivo(nodo.siguiente);
  }

  tamanioRecursivo() {
    return this._tamanioRecursivo(this.cabeza);
  }

  _costoTotalRecursivo(nodo, selectorCosto) {
    if (nodo === null) {
      return 0;
    }
    return selectorCosto(nodo.dato) + this._costoTotalRecursivo(nodo.siguiente, selectorCosto);
  }

  costoTotalRecursivo(selectorCosto = (at) => at.costo || 0) {
    return this._costoTotalRecursivo(this.cabeza, selectorCosto);
  }

  _buscarRecursivo(nodo, condicion) {
    if (nodo === null) {
      return null;
    }
    if (condicion(nodo.dato)) {
      return nodo.dato;
    }
    return this._buscarRecursivo(nodo.siguiente, condicion);
  }

  buscarRecursivo(condicion) {
    return this._buscarRecursivo(this.cabeza, condicion);
  }

  _imprimirAlReves(nodo, formatear) {
    if (nodo === null) {
      return;
    }
    this._imprimirAlReves(nodo.siguiente, formatear);
    console.log(formatear(nodo.dato));
  }

  imprimirAlReves(formatear = (dato) => dato) {
    this._imprimirAlReves(this.cabeza, formatear);
  }
}


module.exports = ListaEnlazada;