# Vusal Muxtarov · VoxelFolio

A playable portfolio built with HTML, CSS, vanilla JavaScript modules and Canvas. Serve this directory with a static HTTP server and open `index.html`. GitHub Pages can serve the repository root directly without a build step.

## Play

### Local preview

From the repository root, with Python 3 installed, run `python -m http.server 8000 --bind 127.0.0.1` (or `py -3 -m http.server 8000 --bind 127.0.0.1` on Windows). Open `http://127.0.0.1:8000/`. Press Ctrl+C to stop the server. The browser loads JavaScript modules over HTTP.

Select **Start Game**, move with **A / D**, jump with **Space**, and press **E** while standing on a checkpoint to open its portfolio section. On a touchscreen, hold a direction while tapping jump or interact. **Esc** opens settings or returns to the game. Settings also includes sound, restart and home controls.

Each stage has six coins and a large checkpoint flag. Collect all six and open that flag's portfolio page, in either order, to unlock the next route. The HUD shows the current objective. Falling returns you to the last activated flag or spawn and keeps your coins and page visits. Starting a new run or refreshing resets progress.

Climb the About Me staircase, switch sides on the Projects tower, explore the upper and lower Contact islands, and follow the switchback and descent in Personal Interests. All 24 coins and four visits unlock Golden Finish. Stand near its golden flag and press or tap **E** for the victory screen. **Play Again** starts a fresh run.

In a portfolio menu, use **Tab** to focus the content, **Page Down** or **Page Up** to scroll, and **Return to Game** or **Esc** to go back. In a project detail view, **Esc** goes back to Projects first.

To check changes to the level locally, run `node --test tests/stages.test.mjs` from the repository root with Node.js 22.7 or later.

## Edit the portfolio

Keep unpublished fields empty in `data/portfolio.js`. The menus reserve space and omit empty entries. To display a project image, place its file in `assets/images/` and add its relative path and alt text to the project’s `images` array. The first supplied image becomes its card cover. Use `CONTENT_CHECKLIST.md` to track material still to supply.

- `data/portfolio.js` holds personal content. Follow the existing entry shapes for education, skills, languages, and project sections. Use `{ src, alt }` for photographs and `{ label, url, icon }` for social links.
- Put images, audio and documents under `assets/images/`, `assets/audio/` and `assets/documents/`. Content asset paths are relative to the website root page, for example `./assets/documents/resume.pdf`.
- `js/game/level.js` defines movement parameters, spawn, and four hand-authored stages. Each stage has an independent origin, ledge rectangles, flag platform, and coin coordinates. Negative local y leads upward. Check each jump in both directions when editing a route players may need to retrace.
- `js/game/` handles the simulation, camera and game rendering. `js/ui/` handles the landing page, portfolio menus, preview illustration and audio. `js/main.js` connects the screens and the game.
- Each checkpoint’s `color` in `js/game/level.js` controls its platform, world map brick and section menu. The original block artwork is drawn in Canvas. The display font and its license are bundled in `assets/fonts/`.
