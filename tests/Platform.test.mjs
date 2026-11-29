import { after, before, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { createServer as createHttpServer } from "node:http";
import { createServer } from "vite";

let server;
let utils;
let _T;
let httpServer;

before(async () => {
    httpServer = createHttpServer();
    server = await createServer({
        server: { middlewareMode: true, hmr: { server: httpServer } },
        optimizeDeps: { noDiscovery: true, include: [] },
        appType: "custom",
    });
    ({ utils, _T } = await server.ssrLoadModule("/Platform.ts"));
});

after(async () => {
    await server?.close();
    httpServer?.close();
    delete globalThis.window;
    delete globalThis.document;
});

function storage() {
    const values = new Map();
    return {
        getItem: key => values.get(key) ?? null,
        setItem: (key, value) => values.set(key, value),
    };
}

beforeEach(() => {
    globalThis.window = {
        sessionStorage: storage(),
        localStorage: storage(),
        location: { origin: "http://localhost:8080", search: "" },
    };
});

test("high scores validate server data and reject unsuccessful responses", async t => {
    const entry = { name: "Player", score: 1234, level: 2, created: "2026-11-29T12:00:00Z" };
    const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json([entry]));
    assert.deepEqual(await utils.fetchHighScores(), [entry]);
    assert.equal(fetchMock.mock.calls[0].arguments[0], "/api/arkanoid/highscore");
    fetchMock.mock.mockImplementation(async () => Response.json([{ ...entry, score: "1234" }]));
    await assert.rejects(utils.fetchHighScores(), /expected a number/);
    fetchMock.mock.mockImplementation(async () => new Response("Unavailable", { status: 503 }));
    await assert.rejects(utils.fetchHighScores(), /503/);
});

test("localization uses the portal's saved language and replaces positional arguments", async t => {
    globalThis.document = { documentElement: {} };
    window.localStorage.setItem("locale", "de-DE");
    const urls = [];
    t.mock.method(globalThis, "fetch", async url => {
        urls.push(url);
        return Response.json(urls.length === 1 ? "/locale/de.json" : { INFO_LEVEL_1: "Level {0}" });
    });
    await utils.set_locale();
    assert.deepEqual(urls, ["/api/pwdman/locale/url/de-DE", "http://localhost:8080/locale/de.json"]);
    assert.equal(_T("INFO_LEVEL_1", 3), "Level 3");
    assert.equal(document.documentElement.lang, "de-DE");
});
