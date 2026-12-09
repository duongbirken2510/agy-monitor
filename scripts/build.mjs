import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

await esbuild.build({
  entryPoints: [path.join(repoRoot, "src/server.mjs")],
  bundle: true,
  platform: "node",
  format: "cjs",
  target: "node20",
  outfile: path.join(repoRoot, "bin/server.cjs"),
});

const appBundle = await esbuild.build({
  entryPoints: [path.join(repoRoot, "src/app.mjs")],
  bundle: true,
  platform: "browser",
  format: "iife",
  target: "es2022",
  minify: true,
  write: false,
});

const css = fs.readFileSync(path.join(repoRoot, "src/styles.css"), "utf8");
const js = appBundle.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light dark" />
  <title>Agy Monitor v1.3</title>
  <style>${css}</style>
</head>
<body>
  <main id="app-root">
    <div class="loading-box">Đang khởi tạo Agy Monitor…</div>
  </main>
  <script>${js}</script>
</body>
</html>
`;

fs.mkdirSync(path.join(repoRoot, "dist"), { recursive: true });
fs.writeFileSync(path.join(repoRoot, "dist/app.html"), html, "utf8");

console.log(
  `Built bin/server.cjs (${fs.statSync(path.join(repoRoot, "bin/server.cjs")).size} bytes) and dist/app.html (${html.length} bytes)`
);
