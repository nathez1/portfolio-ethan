// Petit serveur statique local, sans dépendance (gère les requêtes Range pour les vidéos).
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = 4620;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
};

function resolveFile(url) {
  const pathname = decodeURIComponent(url.split("?")[0]);
  const file = path.join(ROOT, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
  return file.startsWith(ROOT + path.sep) ? file : null;
}

function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header || "");
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return start <= end ? { start, end } : null;
}

function handle(req, res) {
  let file = null;
  try {
    file = resolveFile(req.url);
  } catch {
    res.writeHead(400);
    return res.end("Bad request");
  }
  fs.stat(file || "", (error, stat) => {
    if (error || !stat.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Introuvable");
    }
    const range = parseRange(req.headers.range, stat.size);
    const headers = {
      "Content-Type": TYPES[path.extname(file)] || "application/octet-stream",
      "Accept-Ranges": "bytes",
      "Content-Length": range ? range.end - range.start + 1 : stat.size,
      ...(range && { "Content-Range": `bytes ${range.start}-${range.end}/${stat.size}` }),
    };
    res.writeHead(range ? 206 : 200, headers);
    const stream = fs.createReadStream(file, range || {});
    stream.on("error", () => res.destroy());
    res.on("close", () => stream.destroy());
    return stream.pipe(res);
  });
}

http.createServer(handle).listen(PORT, "127.0.0.1", () => {
  process.stdout.write(`Portfolio : http://localhost:${PORT}\n`);
});
