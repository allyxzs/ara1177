import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { paginaHtml } from "../src/pagina.ts";

function dictKeys(html: string, lang: string): string[] {
  const start = html.indexOf(lang + ":{");
  assert.ok(start >= 0, `dictionary ${lang}`);
  const rest = html.slice(start + lang.length + 2);
  const end = rest.search(/\n(?:pt|es):\{|\}\};/);
  const body = end >= 0 ? rest.slice(0, end) : rest;
  return [...body.matchAll(/(?:^|,)([a-z_]+):"/g)].map((x) => x[1]).sort();
}
test("en/pt/es dictionaries share the exact same key set", () => {
  const html = paginaHtml();
  const en = dictKeys(html, "en");
  assert.ok(en.length > 15);
  assert.deepEqual(dictKeys(html, "pt"), en);
  assert.deepEqual(dictKeys(html, "es"), en);
});
test("selector, EN default, localStorage, no external resources", () => {
  const html = paginaHtml();
  for (const l of ["en", "pt", "es"]) assert.ok(html.includes(`data-lang="${l}"`));
  assert.ok(html.includes('localStorage.getItem("ara1177-lang")||"en"'));
  assert.ok(html.includes('localStorage.setItem("ara1177-lang"'));
  assert.ok(html.includes('<html lang="en">'));
  assert.ok(html.includes("fcard"), "floating cards hero");
  assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(html));
});
test("the 3 READMEs exist and link to each other at the top", () => {
  const root = new URL("..", import.meta.url);
  const files = ["README.md", "README.pt-BR.md", "README.es.md"];
  for (const f of files) {
    assert.ok(existsSync(new URL(f, root)), `${f} missing`);
    const text = readFileSync(new URL(f, root), "utf-8");
    for (const other of files) {
      if (other !== f) assert.ok(text.slice(0, 1200).includes(other), `${f} links ${other}`);
    }
    assert.ok(text.includes("assets/demo.gif"));
    assert.ok(text.includes("127.0.0.1:11770"));
  }
});
