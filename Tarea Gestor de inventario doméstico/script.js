// Los indicadores reflejan los productos visibles (los del filtro activo).

let inventario = [
  { id: 1, nombre: "Cadena 11 velocidades", categoria: "Transmisión", cantidad: 14, precio: 24.5, agotado: false },
  { id: 2, nombre: "Cassette 11-34", categoria: "Transmisión", cantidad: 6, precio: 48, agotado: false },
  { id: 3, nombre: "Pastillas de freno", categoria: "Frenos", cantidad: 30, precio: 8.75, agotado: false },
  { id: 4, nombre: "Disco de freno 160mm", categoria: "Frenos", cantidad: 0, precio: 19.9, agotado: true },
  { id: 5, nombre: "Cámara 29 pulgadas", categoria: "Ruedas", cantidad: 40, precio: 5.25, agotado: false },
  { id: 6, nombre: "Cubierta de ruta 700x28", categoria: "Ruedas", cantidad: 12, precio: 32, agotado: false },
  { id: 7, nombre: "Casco urbano", categoria: "Accesorios", cantidad: 9, precio: 45.99, agotado: false },
  { id: 8, nombre: "Luz trasera recargable", categoria: "Accesorios", cantidad: 0, precio: 15, agotado: true }
];

const cuerpoInventario = document.getElementById("cuerpo-inventario");
const formularioProducto = document.getElementById("formulario-producto");
const mensajeError = document.getElementById("mensaje-error");
const filtroCategoria = document.getElementById("filtro-categoria");
const mensajeVacio = document.getElementById("mensaje-vacio");
const indicadorProductos = document.getElementById("total-productos");
const indicadorUnidades = document.getElementById("total-unidades");
const indicadorValor = document.getElementById("valor-total");
const indicadorAgotados = document.getElementById("total-agotados");

function crearGeneradorId() {
  let contador = 100;
  return function () {
    contador++;
    return contador;
  };
}

function calcularValorTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].cantidad * items[i].precio;
  }
  return total;
}

function contarUnidades(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].cantidad;
  }
  return total;
}

function contarPorCategoria(items) {
  const conteo = {};
  for (let i = 0; i < items.length; i++) {
    const categoria = items[i].categoria;
    if (conteo[categoria] === undefined) {
      conteo[categoria] = 0;
    }
    conteo[categoria]++;
  }
  return conteo;
}

function contarAgotados(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    if (items[i].agotado) {
      total++;
    }
  }
  return total;
}

function crearCelda(texto) {
  const celda = document.createElement("td");
  celda.textContent = texto;
  return celda;
}

function crearBoton(texto, clase, id) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.textContent = texto;
  boton.classList.add(clase);
  boton.setAttribute("data-id", id);
  return boton;
}

function crearFila(item) {
  const fila = document.createElement("tr");
  if (item.agotado) {
    fila.classList.add("agotado");
  }
  fila.appendChild(crearCelda(item.nombre));
  fila.appendChild(crearCelda(item.categoria));
  fila.appendChild(crearCelda(item.cantidad));
  fila.appendChild(crearCelda(item.precio.toFixed(2)));
  fila.appendChild(crearCelda((item.cantidad * item.precio).toFixed(2)));
  fila.appendChild(crearCelda(item.agotado ? "Agotado" : "Disponible"));

  const celdaAcciones = document.createElement("td");
  celdaAcciones.appendChild(crearBoton("Cambiar estado", "btn-estado", item.id));
  celdaAcciones.appendChild(crearBoton("Eliminar", "btn-eliminar", item.id));
  fila.appendChild(celdaAcciones);
  return fila;
}

function actualizarIndicadores(items) {
  indicadorProductos.textContent = items.length;
  indicadorUnidades.textContent = contarUnidades(items);
  indicadorValor.textContent = calcularValorTotal(items).toFixed(2);
  indicadorAgotados.textContent = contarAgotados(items);
}

function renderizar(items) {
  cuerpoInventario.textContent = "";
  for (let i = 0; i < items.length; i++) {
    cuerpoInventario.appendChild(crearFila(items[i]));
  }
  actualizarIndicadores(items);
  mensajeVacio.hidden = items.length > 0;
}

function filtrarPorCategoria(categoria) {
  const resultado = [];
  for (let i = 0; i < inventario.length; i++) {
    if (categoria === "todas" || inventario[i].categoria === categoria) {
      resultado.push(inventario[i]);
    }
  }
  return resultado;
}

function validarProducto(datos) {
  if (datos.nombre.trim() === "") {
    throw new Error("El nombre no puede estar vacío.");
  }
  if (datos.categoria.trim() === "") {
    throw new Error("La categoría no puede estar vacía.");
  }
  if (!Number.isInteger(datos.cantidad) || datos.cantidad <= 0) {
    throw new Error("La cantidad debe ser un entero mayor que cero.");
  }
  if (typeof datos.precio !== "number" || Number.isNaN(datos.precio) || datos.precio < 0) {
    throw new Error("El precio debe ser un número mayor o igual que cero.");
  }
}

function eliminarProducto(id) {
  const nuevoInventario = [];
  for (let i = 0; i < inventario.length; i++) {
    if (inventario[i].id !== id) {
      nuevoInventario.push(inventario[i]);
    }
  }
  return nuevoInventario;
}

function cambiarEstado(id) {
  for (let i = 0; i < inventario.length; i++) {
    if (inventario[i].id === id) {
      inventario[i].agotado = !inventario[i].agotado;
    }
  }
}

function llenarSelectorCategorias() {
  const categorias = Object.keys(contarPorCategoria(inventario));
  const seleccionActual = filtroCategoria.value;
  // Se conserva la opción inicial "todas" y se recrean las demás.
  while (filtroCategoria.options.length > 1) {
    filtroCategoria.remove(1);
  }
  for (let i = 0; i < categorias.length; i++) {
    const opcion = document.createElement("option");
    opcion.value = categorias[i];
    opcion.textContent = categorias[i];
    filtroCategoria.appendChild(opcion);
  }
  // Si la categoría seleccionada ya no existe, el valor vuelve a "todas".
  filtroCategoria.value = seleccionActual;
  if (filtroCategoria.value !== seleccionActual) {
    filtroCategoria.value = "todas";
  }
}

function refrescarVista() {
  renderizar(filtrarPorCategoria(filtroCategoria.value));
}

const generarId = crearGeneradorId();

function agregarProducto(event) {
  event.preventDefault();
  try {
    const datos = {
      nombre: formularioProducto.elements["nombre"].value,
      categoria: formularioProducto.elements["categoria"].value,
      cantidad: Number(formularioProducto.elements["cantidad"].value),
      precio: Number(formularioProducto.elements["precio"].value)
    };
    if (formularioProducto.elements["precio"].value.trim() === "") {
      datos.precio = NaN;
    }
    validarProducto(datos);

    const nuevo = {
      id: generarId(),
      nombre: datos.nombre.trim(),
      categoria: datos.categoria.trim(),
      cantidad: datos.cantidad,
      precio: datos.precio,
      agotado: false
    };
    inventario.push(nuevo);
    llenarSelectorCategorias();
    refrescarVista();
    formularioProducto.reset();
    mensajeError.textContent = "";
    console.log("Alta: producto " + nuevo.id + " (" + nuevo.nombre + ")");
  } catch (error) {
    mensajeError.textContent = error.message;
    console.error(error.message);
  }
}

function gestionarClicTabla(event) {
  const boton = event.target.closest("button");
  if (boton === null) {
    return;
  }
  const id = Number(boton.getAttribute("data-id"));
  if (boton.classList.contains("btn-eliminar")) {
    inventario = eliminarProducto(id);
    console.log("Baja: producto " + id);
  } else if (boton.classList.contains("btn-estado")) {
    cambiarEstado(id);
    console.log("Cambio de estado: producto " + id);
  } else {
    return;
  }
  llenarSelectorCategorias();
  refrescarVista();
}

function filtrarDesdeSelector() {
  refrescarVista();
}

function mostrarEnConsola() {
  console.table(inventario);
  console.table(contarPorCategoria(inventario));
}

// Flujo principal
renderizar(inventario);
llenarSelectorCategorias();
formularioProducto.addEventListener("submit", agregarProducto);
cuerpoInventario.addEventListener("click", gestionarClicTabla);
filtroCategoria.addEventListener("change", filtrarDesdeSelector);
mostrarEnConsola();
