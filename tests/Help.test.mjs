import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { createServer as createHttpServer } from "node:http";
import { createServer } from "vite";

let server;
let getHelpText;
let httpServer;

before(async () => {
    httpServer = createHttpServer();
    server = await createServer({
        server: { middlewareMode: true, hmr: { server: httpServer } },
        optimizeDeps: { noDiscovery: true, include: [] },
        appType: "custom",
    });
    ({ getHelpText } = await server.ssrLoadModule("/Help.ts"));
});

after(async () => {
    await server?.close();
    httpServer?.close();
});

test("help is available in German and English with matching gameplay controls", () => {
    const german = getHelpText("de-DE");
    const english = getHelpText("en-US");

    assert.match(german, /Spielziel und Spielregeln/);
    assert.match(german, /Tastatursteuerung/);
    assert.match(german, /Touchsteuerung/);
    assert.match(english, /Goal and rules/);
    assert.match(english, /Keyboard controls/);
    assert.match(english, /Touch controls/);
    assert.notEqual(german, english);
});
