// Bundles the real Holey implementations for the in-page playgrounds.
// Run after changing ../holey:  node scripts/build-playground.mjs
import { copyFileSync, realpathSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

// esbuild is not a direct dependency: borrow the copy that Astro's Vite uses.
const astro = createRequire(realpathSync(fileURLToPath(new URL("../node_modules/astro/package.json", import.meta.url))));
const vite = createRequire(realpathSync(astro.resolve("vite/package.json")));
const { build } = vite("esbuild");

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const out = here("../public/playground/");
const repo = here("../../holey/");

writeFileSync(
  here("./.runtime-entry.js"),
  `export * from ${JSON.stringify(repo + "typescript/packages/holey/dist/index.js")};
export { showOverlay } from ${JSON.stringify(repo + "typescript/packages/holey/dist/overlay.js")};`,
);
await build({
  entryPoints: [here("./.runtime-entry.js")],
  bundle: true, format: "esm", platform: "browser", minify: true,
  outfile: out + "holey.js",
});

writeFileSync(
  here("./.css-entry.js"),
  `import postcss from "postcss";
import holey from ${JSON.stringify(repo + "web/css/src/index.js")};
export async function compile(css, mode) {
  const result = await postcss([holey({ mode, cwd: "/" })]).process(css, { from: "/styles.css" });
  const manifest = result.messages.find((m) => m.type === "holey-manifest");
  const diagnostics = result.messages
    .filter((m) => m.code && m.holey)
    .map((m) => ({ code: m.code, severity: m.severity, line: m.line, column: m.column, hole: m.holey }));
  return { css: result.css, holes: manifest ? manifest.holes : [], diagnostics };
}`,
);
await build({
  entryPoints: [here("./.css-entry.js")],
  bundle: true, format: "esm", platform: "browser", minify: true,
  outfile: out + "holey-css.js",
  nodePaths: [repo + "web/css/node_modules"],
  alias: { "node:fs": here("./stub-node.js"), "node:path": here("./stub-node.js") },
});

await build({
  entryPoints: [repo + "web/html/src/analyze.js"],
  bundle: true, format: "esm", platform: "browser", minify: true,
  outfile: out + "holey-html.js",
});

copyFileSync(repo + "web/html/dist/holey-hole.global.js", out + "holey-hole.global.js");
console.log("playground bundles written to public/playground/");
