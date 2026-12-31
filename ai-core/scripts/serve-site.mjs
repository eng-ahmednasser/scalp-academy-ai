import { createReadStream, lstatSync, realpathSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = resolve(fileURLToPath(new URL("../../", import.meta.url)));
const realRepositoryRoot = realpathSync(repositoryRoot);
const port = Number(process.argv[2] ?? 8000);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new RangeError("port must be an integer from 1 to 65535");

const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
]);
const publicAiFiles = new Set(["ai-core/knowledge/learning-content.js", "ai-core/src/knowledge-browser.js"]);

function isPublicFile(relativePath) {
  const normalized = relativePath.split(sep).join("/");
  const components = normalized.split("/");
  if (components.some((part) => part.startsWith("."))) return false;
  if (publicAiFiles.has(normalized)) return true;
  if (components.length === 1 && [".html", ".css", ".js"].includes(extname(normalized).toLowerCase())) return true;
  return components[0] === "assets" && components.length > 1;
}

function hasSymlinkComponent(target) {
  let current = repositoryRoot;
  const targetRelative = relative(repositoryRoot, target);
  if (targetRelative.startsWith(`..${sep}`) || targetRelative === "..") return true;
  for (const component of targetRelative.split(sep).filter(Boolean)) {
    current = resolve(current, component);
    try {
      if (lstatSync(current).isSymbolicLink()) return true;
    } catch {
      return false;
    }
  }
  return false;
}

const server = createServer((request, response) => {
  if (!["127.0.0.1", "localhost"].includes((request.headers.host ?? "").split(":")[0])) {
    response.writeHead(421).end("Local host only");
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
  } catch {
    response.writeHead(400).end("Invalid URL");
    return;
  }

  let target = resolve(repositoryRoot, `.${pathname}`);
  const relativePath = relative(repositoryRoot, target);
  if (relativePath.startsWith(`..${sep}`) || relativePath === ".." || resolve(target) === resolve(repositoryRoot, "..")) {
    response.writeHead(403).end("Forbidden");
    return;
  }
  if (pathname.endsWith("/")) target = resolve(target, "index.html");

  const fileRelative = relative(repositoryRoot, target);
  if (!isPublicFile(fileRelative) || hasSymlinkComponent(target)) {
    response.writeHead(404).end("Not found");
    return;
  }

  try {
    if (!statSync(target).isFile()) throw new Error("not a file");
    const realTarget = realpathSync(target);
    const realRelative = relative(realRepositoryRoot, realTarget);
    if (realRelative.startsWith(`..${sep}`) || realRelative === ".." || !isPublicFile(realRelative)) throw new Error("outside public site files");
  } catch {
    response.writeHead(404).end("Not found");
    return;
  }

  response.writeHead(200, { "Content-Type": contentTypes.get(extname(target).toLowerCase()) ?? "application/octet-stream", "X-Content-Type-Options": "nosniff" });
  if (request.method === "HEAD") response.end();
  else createReadStream(target).on("error", () => {
    if (response.headersSent) response.destroy();
    else response.writeHead(404).end("Not found");
  }).pipe(response);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Scalp Academy is available at http://127.0.0.1:${port}`);
  console.log("Press Ctrl+C to stop the local server.");
});
