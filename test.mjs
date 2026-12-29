import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
test("all bundled local assets are present", () => {
  const js = readFileSync("build/app.js", "utf8");
  const files = [...js.matchAll(/(assets\/[^"]+\.(?:webp|pdf|png|jpg))"/g)];
  assert(files.length >= 20);
  for (const [, file] of files) assert(existsSync("build/" + file), file);
  for (const file of ["index.html", "theme.css", "app.css"])
    assert(existsSync("build/" + file));
});
