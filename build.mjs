import { build, context } from "esbuild";
import { cpSync, rmSync } from "node:fs";
rmSync("build/assets", { force: true, recursive: true });
cpSync("public", "build", { recursive: true });
const options = {
  entryPoints: ["src/index.js"],
  outfile: "build/app.js",
  bundle: true,
  minify: true,
  loader: {
    ".js": "jsx",
    ".png": "dataurl", ".svg":"dataurl",
    ".PNG": "file",
    ".jpg": "file",
    ".webp": "file",
    ".pdf": "file",
  },
  assetNames: "assets/[name]-[hash]",
  define: { "process.env.NODE_ENV": '"production"' },
};
if (process.argv.includes("--serve")) {
  const server = await context(options);
  await server.watch();
  await server.serve({ host: "127.0.0.1", port: 3000, servedir: "build" });
  console.log("http://127.0.0.1:3000");
} else await build(options);
