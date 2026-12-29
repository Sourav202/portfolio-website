import { readFileSync, writeFileSync } from "node:fs";
function read(name) {
  return readFileSync("build/" + name, "utf8");
}
function embed(name) {
  const types = {
    woff2: "font/woff2",
    webp: "image/webp",
    pdf: "application/pdf",
    ico: "image/x-icon",
  };
  return (
    "data:" +
    types[name.split(".").pop()] +
    ";base64," +
    readFileSync("build/" + name).toString("base64")
  );
}
const css =
  read("app.css") + read("theme.css").replace(/fonts\/[\w-]+\.woff2/g, embed);
const script = read("app.js")
  .replace(/\.\/assets\/[^"]+?\.(webp|pdf)/g, embed)
  .replace(/<\/script/gi, "<\\/script");
const html = read("index.html")
  .replace(/<link [^>]+>/g, "")
  .replace(
    '<script defer src="app.js"></script>',
    () =>
      '<link rel="icon" href="' +
      embed("favicon.ico") +
      '"><style>' +
      css +
      "</style>",
  )
  .replace("</body>", () => "<script>" + script + "</script></body>");
writeFileSync("portfolio-preview.html", html);
