# TsArkanoid

TsArkanoid is a browser-based Arkanoid game built with TypeScript and Vite. It ports the original JavaScript implementation from [MynaAPIServer](https://github.com/nylssoft/MynaAPIServer), preserving its levels, brick physics, monsters, power-ups, scoring, sound effects, and high-score table.

## Playing

Choose **Start game** to play, or **Continue game** to restart at the last reached level. Move the racket with the left and right arrow keys or the mouse. Space launches a ball or fires the laser. Touch devices support dragging the racket and tapping the action area.

Press `p` to pause, `h` for help, and use the sound icon to enable or disable sound. Debug mode (`?debug`) enables level skipping with `l`. High scores are loaded from `/api/arkanoid/highscore`; enter a name after a qualifying game.

Like TsTetrisClassic, the game omits the portal menu, visible title, cookie banner, and copyright link. On startup it uses the portal's current language in the same tab and origin, falling back to the saved language or browser language. It uses Bootstrap's dark theme with a black background, without downloading pictures or performing authentication.

## Development

Use Node.js 24. Run `npm ci` to install dependencies and `npm start` to start the Vite development server on port 8080. The live MynaAPIServer must be running at `http://localhost:5000`; Vite proxies `/api`, `/locale`, and `/images` requests there.

Run `npm run typecheck` to type-check the source and `npm run build` to generate the static site in `dist`.

Run `npm test` for focused regression checks.

Deploy the contents of `dist` under `/arkanoid/` on the same origin as MynaAPIServer. Keep `/api/arkanoid/highscore`, `/api/pwdman` localization, and `/locale` available. Game help is bundled in German and English. Level definitions, sound effects, and button images are bundled locally; there is no dependency on the original JavaScript scripts. The port version is 1.2.9; the original was 1.2.7.

The **Build TsArkanoid** GitHub Actions workflow can be run manually to build the application and download the `dist` artifact.

## License and third-party notices

Copyright (c) 2026 Niels Stockfleth. Licensed under GPL-3.0-only; see [`LICENSE`](LICENSE) and [third-party notices](docs/third-party-notices.md) for the principal software libraries and build tools used by the project.
