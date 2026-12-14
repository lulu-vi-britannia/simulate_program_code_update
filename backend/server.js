const fs = require("fs");
const http = require("http");
const path = require("path");
const { getLatestRelease, listReleases } = require("./updater");

const PORT = Number(process.env.PORT) || 3000;
const FRONTEND_DIR = path.resolve(__dirname, "..", "frontend");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

/**
 * Create a lightweight HTTP server for simulating backend updates.
 */
function createServer() {
  return http.createServer((req, res) => {
    if (req.url === "/api/status") {
      const latest = getLatestRelease();
      sendJson(res, 200, { status: "ok", version: latest.version, channel: latest.channel });
      return;
    }

    if (req.url === "/api/updates") {
      sendJson(res, 200, { updates: listReleases() });
      return;
    }

    const reqPath = req.url === "/" ? "/index.html" : req.url;
    const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, "");
    const filePath = path.join(FRONTEND_DIR, safePath);
    if (filePath.startsWith(FRONTEND_DIR) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath);
      res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
      return;
    }

    sendJson(res, 404, { error: "Not Found" });
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, () => {
    console.log(`Backend server listening on http://localhost:${PORT}`);
  });
}

module.exports = { createServer };
