let productos = [
  { id: 1, nombre: "Laptop", precio: 12000 },
  { id: 2, nombre: "Mouse", precio: 300 },
];

function getAll() {
  return productos;
}

function add(producto) {
  productos.push(producto);
  return producto;
}

module.exports = { getAll, add };
