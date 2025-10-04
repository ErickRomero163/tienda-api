const Producto = require("../models/producto");
const repo = require("../repositories/productoRepo");

function listarProductos() {
  return repo.getAll();
}

function agregarProducto(dto) {
  if (!dto.nombre) throw new Error("El nombre es obligatorio");
  if (typeof dto.precio !== "number" || dto.precio <= 0) {
    throw new Error("El precio debe ser un número mayor a 0");
  }
  const nuevo = new Producto(repo.getAll().length + 1, dto.nombre, dto.precio);
  return repo.add(nuevo);
}

module.exports = { listarProductos, agregarProducto };
