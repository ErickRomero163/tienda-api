const ProductoDTO = require("../dtos/productoDTO");
const service = require("../services/productoService");
const { enviarJSON } = require("../utils/respuestas");

function getProductos(res) {
  const lista = service.listarProductos();
  enviarJSON(res, 200, lista);
}

function postProducto(req, res) {
  let body = "";
  req.on("data", (chunk) => { body += chunk; });
  req.on("end", () => {
    try {
      const dto = new ProductoDTO(JSON.parse(body));
      const nuevo = service.agregarProducto(dto);
      enviarJSON(res, 201, nuevo);
    } catch (err) {
      enviarJSON(res, 400, { error: err.message });
    }
  });
}

module.exports = { getProductos, postProducto };
