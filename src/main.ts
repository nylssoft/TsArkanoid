import { arkanoid } from "./Game";
import { controls } from "./Controls";
import { utils } from "./Platform";

async function start(): Promise<void> {
    try {
        await utils.set_locale();
        await arkanoid.init();
    } catch (error) {
        console.error("Arkanoid initialization failed:", error);
        controls.create(document.body, "p", "alert alert-danger m-3", `Arkanoid could not start: ${String(error)}`).setAttribute("role", "alert");
    }
}

void start();
