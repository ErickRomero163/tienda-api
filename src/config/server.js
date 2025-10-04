const http = require("http");
const productoRoutes = require("../routes/productoRoutes");

function createServer(PORT) {
  const server = http.createServer((req, res) => {
    if (req.url === "/ping" && req.method === "GET") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ mensaje: "API en funcionamiento " }));
    } else {
      productoRoutes(req, res);
    }
  });

  server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

module.exports = { createServer };
