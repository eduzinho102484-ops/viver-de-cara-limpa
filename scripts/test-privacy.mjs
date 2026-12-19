import assert from "node:assert/strict";
import { createServer } from "vite";
import { renderToStaticMarkup } from "react-dom/server";
import React from "react";

const server = await createServer({
  configFile: false,
  esbuild: { jsx: "automatic" },
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
});

let stored = null;
globalThis.window = {
  location: { pathname: "/" },
  localStorage: { getItem: () => stored },
};

try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const { parsePreferences } = await server.ssrLoadModule("/src/privacy/ConsentContext.jsx");
  const render = () => renderToStaticMarkup(React.createElement(App));

  assert.equal(parsePreferences(null), null);
  assert.equal(parsePreferences("{invalid"), null);
  assert.equal(parsePreferences('{"version":2,"images":true,"fonts":true}'), null);
  assert.equal(parsePreferences('{"version":1,"images":"true","fonts":false}'), null);
  assert.deepEqual(parsePreferences('{"version":1,"images":true,"fonts":false}'), { images: true, fonts: false });

  const paths = ["/", "/site", "/dependencia-de-cocaina", "/dependencia-de-crack", "/dependencia-de-maconha", "/dependencia-de-alcool", "/dependencia-de-medicamentos", "/politica-de-privacidade", "/politica-de-cookies"];
  for (const path of paths) {
    window.location.pathname = path;
    stored = null;
    const initial = render();
    assert.match(initial, /Aceitar todos/);
    assert.match(initial, /Rejeitar cookies não essenciais/);
    assert.match(initial, /Personalizar preferências/);
    assert.match(initial, /href="\/politica-de-privacidade"/);
    assert.match(initial, /href="\/politica-de-cookies"/);
    assert.doesNotMatch(initial, /(?:src|srcSet)="https?:\/\//i);

    stored = '{"version":1,"images":false,"fonts":false}';
    const rejected = render();
    assert.doesNotMatch(rejected, /aria-label="Preferências de cookies e privacidade"/);
    assert.doesNotMatch(rejected, /(?:src|srcSet)="https?:\/\//i);
    assert.match(rejected, /Preferências de cookies/);
  }
  window.location.pathname = "/";
  stored = '{"version":1,"images":true,"fonts":false}';
  assert.match(render(), /src="https:\/\/images\.unsplash\.com/);
  console.log("Preferências e renderização das nove rotas verificadas.");
} finally {
  await server.close();
  delete globalThis.window;
}
