// Datos de entrada
const gastos = [
  { descripcion: 'Matrícula del curso', monto: 150, categoria: 'educacion' },
  { descripcion: 'Almuerzo en el comedor', monto: 7.5, categoria: 'alimentacion' },
  { descripcion: 'Recarga de transporte', monto: 30, categoria: 'transporte' },
  { descripcion: 'Zapatos deportivos', monto: 75.99, categoria: 'ropa' },
  { descripcion: 'Libros de programación', monto: 120, categoria: 'educacion' },
  { descripcion: 'Cena familiar', monto: 52.25, categoria: 'alimentacion' },
  { descripcion: 'Taxi al aeropuerto', monto: 18.5, categoria: 'transporte' }
];

//  Función flecha reutilizable
const esMontoAlto = (monto) => monto >= 100;

// Funciones requeridas
function calcularTotal(gastos) {
  let total = 0;
  for (let i = 0; i < gastos.length; i++) {
    if (typeof gastos[i].monto !== 'number') {
      throw new Error('El monto del gasto "' + gastos[i].descripcion + '" no es un número.');
    }
    total += gastos[i].monto;
  }
  return total;
}

function calcularPromedio(gastos) {
  if (gastos.length === 0) {
    throw new Error('No se puede calcular el promedio de una lista vacía.');
  }
  return calcularTotal(gastos) / gastos.length;
}

function filtrarPorCategoria(gastos, categoria) {
  const filtrados = [];
  for (let i = 0; i < gastos.length; i++) {
    if (gastos[i].categoria === categoria) {
      filtrados[filtrados.length] = gastos[i];
    }
  }
  return filtrados;
}

function obtenerMayorGasto(gastos) {
  if (gastos.length === 0) {
    return null;
  }
  let mayor = gastos[0];
  for (let i = 1; i < gastos.length; i++) {
    if (gastos[i].monto > mayor.monto) {
      mayor = gastos[i];
    }
  }
  return mayor;
}

function clasificarGasto(monto) {
  if (esMontoAlto(monto)) {
    return 'Alto';
  } else if (monto >= 50) {
    return 'Medio';
  } else {
    return 'Bajo';
  }
}

function describirCategoria(categoria) {
  switch (categoria) {
    case 'alimentacion':
      return 'Gastos de comida y bebida';
    case 'transporte':
      return 'Gastos de movilización';
    case 'educacion':
      return 'Gastos de estudio y formación';
    case 'ropa':
      return 'Gastos de vestimenta y calzado';
    default:
      return 'Categoría sin descripción';
  }
}

function crearContadorDeAltos() {
  let contador = 0;
  return function () {
    contador++;
    return contador;
  };
}

// Flujo principal
try {
  const gastosClasificados = [];
  for (let i = 0; i < gastos.length; i++) {
    gastosClasificados[gastosClasificados.length] = {
      descripcion: gastos[i].descripcion,
      monto: gastos[i].monto,
      categoria: gastos[i].categoria,
      nivel: clasificarGasto(gastos[i].monto),
      descripcionCategoria: describirCategoria(gastos[i].categoria)
    };
  }

  const contarAltos = crearContadorDeAltos();
  let cantidadAltos = 0;
  for (let i = 0; i < gastosClasificados.length; i++) {
    if (gastosClasificados[i].nivel === 'Alto') {
      cantidadAltos = contarAltos();
    }
  }

  console.log('=== Tabla de gastos clasificados ===');
  console.table(gastosClasificados);

  const total = calcularTotal(gastos);
  const promedio = calcularPromedio(gastos);
  console.log('Total gastado: $' + total.toFixed(2));
  console.log('Promedio por gasto: $' + promedio.toFixed(2));

  const mayorGasto = obtenerMayorGasto(gastos);
  console.log('Gasto más alto: ' + mayorGasto.descripcion + ' - $' + mayorGasto.monto + ' (' + mayorGasto.categoria + ')');
  console.log('Cantidad de gastos altos: ' + cantidadAltos);

  const categoriaElegida = 'alimentacion';
  const gastosFiltrados = filtrarPorCategoria(gastos, categoriaElegida);
  console.log('Gastos de la categoría "' + categoriaElegida + '":', gastosFiltrados);

  const resumenPorCategoria = {};
  for (let i = 0; i < gastos.length; i++) {
    const categoria = gastos[i].categoria;
    if (resumenPorCategoria[categoria] === undefined) {
      resumenPorCategoria[categoria] = 0;
    }
    resumenPorCategoria[categoria] += gastos[i].monto;
  }

  const informe = { total, promedio, cantidadAltos, mayorGasto, resumenPorCategoria };
  console.log('=== Informe final ===');
  console.log(JSON.stringify(informe, null, 2));
} catch (error) {
  console.error('Ocurrió un error en el procesamiento: ' + error.message);
}

// Prueba controlada de error
try {
  calcularPromedio([]);
} catch (error) {
  console.error('Error controlado capturado: ' + error.message);
}