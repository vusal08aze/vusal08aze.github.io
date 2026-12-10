# Vusal Muxtarov · VoxelFolio

A playable portfolio built with HTML, CSS, vanilla JavaScript modules and Canvas. Serve this directory with a static HTTP server and open `index.html`. GitHub Pages can serve the repository root directly without a build step.

## Play

Select **Start Game**, move with **A / D**, jump with **Space**, and press **E** while standing on a checkpoint to open its portfolio section. On a touchscreen, hold a direction while tapping jump or interact. **Esc** opens settings or returns to the game. Settings also includes sound, restart and home controls.

Landing sets the respawn point. Opening a section counts it as discovered. Coins and discoveries last for the current run. Restarting, starting from home or refreshing resets progress.

## Edit the portfolio

- `data/portfolio.js` holds personal content. Empty values display placeholders. Use plain strings for list entries, `{ src, alt }` for photographs or project images, and `{ label, url }` for social links.
- Put images, audio and documents under `assets/images/`, `assets/audio/` and `assets/documents/`. Content asset paths are relative to the website root page, for example `./assets/documents/resume.pdf`.
- `js/game/level.js` defines movement parameters, spawn, four checkpoint rectangles and coin placement. For a vertical route, change the rectangles’ world coordinates and keep neighboring platforms within jumping distance.
- `js/game/` handles the simulation, camera and game rendering. `js/ui/` handles the landing page, portfolio menus, preview illustration and audio. `js/main.js` connects the screens and the game.
- Each checkpoint’s `color` in `js/game/level.js` controls its platform, world map brick and section menu. The original block artwork is drawn in Canvas. The display font and its license are bundled in `assets/fonts/`.
