import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { createServer as createHttpServer } from "node:http";
import { createServer } from "vite";

let server;
let rules;
let httpServer;

before(async () => {
    httpServer = createHttpServer();
    server = await createServer({
        server: { middlewareMode: true, hmr: { server: httpServer } },
        optimizeDeps: { noDiscovery: true, include: [] },
        appType: "custom",
    });
    rules = await server.ssrLoadModule("/Game.ts");
});

after(async () => {
    await server?.close();
    httpServer?.close();
});

test("brick scores retain color values, silver level scaling, and continue-game adjustment", () => {
    const { BrickEnums, calculateBrickScore } = rules;
    assert.equal(calculateBrickScore(BrickEnums.WHITE, 1), 50);
    assert.equal(calculateBrickScore(BrickEnums.YELLOW, 1), 120);
    assert.equal(calculateBrickScore(BrickEnums.SILVER, 8), 400);
    assert.equal(calculateBrickScore(BrickEnums.SILVER, 8, 6), 150);
    assert.equal(calculateBrickScore(BrickEnums.GOLD, 1), 0);
});

test("collision intersections reject parallel lines and hits beyond the traveled segment", () => {
    const { segmentIntersection } = rules;
    assert.deepEqual(segmentIntersection(
        { x: 1, y: 1 }, { x: 9, y: 9 }, { x: 1, y: 9 }, { x: 9, y: 1 },
    ), { x: 5, y: 5 });
    assert.equal(segmentIntersection(
        { x: 1, y: 1 }, { x: 3, y: 3 }, { x: 1, y: 9 }, { x: 9, y: 1 },
    ), undefined);
    assert.equal(segmentIntersection(
        { x: 1, y: 1 }, { x: 9, y: 1 }, { x: 1, y: 2 }, { x: 9, y: 2 },
    ), undefined);
});
