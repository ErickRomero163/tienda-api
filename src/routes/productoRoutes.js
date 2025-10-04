const { getProductos, postProducto } = require("../controllers/productoController");
const { enviarJSON } = require("../utils/respuestas");

function productoRoutes(req, res) {
  if (req.url === "/productos" && req.method === "GET") return getProductos(res);
  if (req.url === "/productos" && req.method === "POST") return postProducto(req, res);
  enviarJSON(res, 404, { error: "Ruta no encontrada" });
}

module.exports = productoRoutes;
