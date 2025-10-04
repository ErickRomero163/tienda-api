function enviarJSON(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(JSON.stringify(data));
}

module.exports = { enviarJSON };
