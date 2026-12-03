const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [
            {
              nombre: "Oftalmología",
              servicios: [{ nombre: "Examen ocular", precio: 95000 }],
              subcategorias: [],
            },
          ],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;

  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }

  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}[${categoria.nombre}]`);

  for (const srv of categoria.servicios) {
    console.log(`${sangria}  - ${srv.nombre}: $${srv.precio}`);
  }

  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  if (!categoria.subcategorias || categoria.subcategorias.length === 0) {
    return 1;
  }

  let maxHijo = 0;
  for (const sub of categoria.subcategorias) {
    const profSub = profundidad(sub);
    if (profSub > maxHijo) {
      maxHijo = profSub;
    }
  }

  return 1 + maxHijo;
}

function buscarServicio(categoria, nombre) {
  for (const srv of categoria.servicios) {
    if (srv.nombre === nombre) {
      return srv;
    }
  }

  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado;
    }
  }

  return null;
}

function _buscarRuta(categoria, nombre, rutaActual) {
  const rutaConCategoria = [...rutaActual, categoria.nombre];

  for (const srv of categoria.servicios) {
    if (srv.nombre === nombre) {
      return [...rutaConCategoria, srv.nombre];
    }
  }

  for (const sub of categoria.subcategorias) {
    const rutaEnSub = _buscarRuta(sub, nombre, rutaConCategoria);
    if (rutaEnSub !== null) {
      return rutaEnSub;
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  return _buscarRuta(categoria, nombre, []);
}

function _sumarServiciosRecursivo(categoria) {
  let suma = 0;

  for (const srv of categoria.servicios) {
    suma += srv.precio;
  }

  for (const sub of categoria.subcategorias) {
    suma += _sumarServiciosRecursivo(sub);
  }

  return suma;
}

function precioPaquete(categoria) {
  const totalBruto = _sumarServiciosRecursivo(categoria);
  return totalBruto * 0.9;
}

function serviciosEnRango(categoria, min, max) {
  const resultados = [];

  for (const srv of categoria.servicios) {
    if (srv.precio >= min && srv.precio <= max) {
      resultados.push(srv);
    }
  }

  for (const sub of categoria.subcategorias) {
    resultados.push(...serviciosEnRango(sub, min, max));
  }

  return resultados;
}
module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
};