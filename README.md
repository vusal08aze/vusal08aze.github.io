# Vusal Muxtarov · VoxelFolio

A playable portfolio built with HTML, CSS, vanilla JavaScript modules and Canvas. Serve this directory with a static HTTP server and open `index.html`. GitHub Pages can serve the repository root directly without a build step.

## Play

### Local preview

From the repository root, with Python 3 installed, run `python -m http.server 8000 --bind 127.0.0.1` (or `py -3 -m http.server 8000 --bind 127.0.0.1` on Windows). Open `http://127.0.0.1:8000/`. Press Ctrl+C to stop the server. The browser loads JavaScript modules over HTTP.

Select **Start Game**, move with **A / D**, jump with **Space**, and press **E** while standing on a checkpoint to open its portfolio section. On a touchscreen, hold a direction while tapping jump or interact. **Esc** opens settings or returns to the game. Settings also includes sound, restart and home controls.

Landing sets the respawn point. Opening a section counts it as discovered. Coins and discoveries last for the current run. Restarting, starting from home or refreshing resets progress.

Opening all four sections unlocks a gold finish platform beyond Personal Interests. Stand near its golden flag and press **E** (or tap **E** on mobile) to open the victory screen. Coins are optional. **Play Again** starts a fresh run.

## Edit the portfolio

Keep unpublished fields empty in `data/portfolio.js`. The menus reserve space and omit empty entries. To display a project image, place its file in `assets/images/` and add its relative path and alt text to the project’s `images` array. The first supplied image becomes its card cover. Use `CONTENT_CHECKLIST.md` to track material still to supply.

- `data/portfolio.js` holds personal content. Empty values display placeholders. Use plain strings for list entries, `{ src, alt }` for photographs or project images, and `{ label, url }` for social links.
- Put images, audio and documents under `assets/images/`, `assets/audio/` and `assets/documents/`. Content asset paths are relative to the website root page, for example `./assets/documents/resume.pdf`.
- `js/game/level.js` defines movement parameters, spawn, four checkpoint rectangles and coin placement. For a vertical route, change the rectangles’ world coordinates and keep neighboring platforms within jumping distance.
- `js/game/` handles the simulation, camera and game rendering. `js/ui/` handles the landing page, portfolio menus, preview illustration and audio. `js/main.js` connects the screens and the game.
- Each checkpoint’s `color` in `js/game/level.js` controls its platform, world map brick and section menu. The original block artwork is drawn in Canvas. The display font and its license are bundled in `assets/fonts/`.
