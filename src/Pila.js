const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this._tamanio = 0;
  }

  estaVacia() {
    return this._tamanio === 0;
  }

  tamanio() {
    return this._tamanio;
  }

  verTope() {
    return this.tope ? this.tope.dato : null;
  }

  apilar(dato) {
    const nuevo = new Nodo(dato, this.tope);
    this.tope = nuevo;
    this._tamanio++;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }

    const valor = this.tope.dato;
    this.tope = this.tope.siguiente;
    this._tamanio--;
    return valor;
  }
}

module.exports = Pila;