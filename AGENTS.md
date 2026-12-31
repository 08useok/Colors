# AGENTS.md
# Keep this file under 60 lines. Operational info only — no status updates.

## Build & Run
No build step (vanilla JS ES modules, Three.js via CDN, no bundler).
Serve the project root with any static server (`py -m http.server 4173`, or
`preview_start` with `skull-creek` from `.claude/launch.json`).
- Public (Official Season 1): `index.html` → `src/beta-season.js`
- Official test build: `official.html` → same file, plus `data-official-test`
  (`IS_OFFICIAL_TEST`); try new features here first
- Season 8 archive: `main-season8.html` → `src/main.js`
- Public beta ended 2026-12-01: `beta-season.html` is only a closing notice
- Wiki: `wiki.html` → `src/wiki.js`

Multiplayer Worker (`party/server.js`, `wrangler.jsonc`): `npm install`, then
`npm run dev` (port 8787, or `preview_start` with `multiplayer`).
The user deploys (`npm run deploy`) — just say when Worker code changed.

## Validation
- Tests: plain node scripts in `tools/` (`node tools/<name>.mjs`); common ones
  are in `package.json` scripts (`check:*`). Ranked/QA scripts need the
  Worker (8787) and a static server.
- No typecheck, lint, or build.
- Browser check: built-in browser tools (`preview_start`, `javascript_tool`,
  `read_console_messages`, `computer` screenshot). Screenshots can time out;
  prefer `javascript_tool` + console errors. Long scripts: store results in
  `window.__res` and poll instead of awaiting past the 45 s tool timeout.

## Layout
- `src/main.js` (~16k lines): season 8 archive. Balance on top of beta8 lives in
  its `if (CURRENT_SEASON === "beta8") {...}` block (`releaseStats`);
  `CURRENT_VERSION` drives the lobby version label.
- `src/beta-season.js` (~11k lines): the live official season (legacy name).
- `src/combat/beta6-combat.js`: shared combat engine (official, season 8).
  Season 8 reaches it through `src/combat/main-season-combat.js`.
- `src/config/`: characters (`beta-characters.js`), per-season balance
  (`beta6..9-balance.js`), modes, maps, skins, gadgets, patch notes.
- `src/LANGS/`: ko/en UI and archive text. Official English: `official-en.js` + `src/official/english.js`;
  new Korean UI text needs a line there (`tools/test-official-english.mjs`). `specs/`: specs and patch notes.

## Working Rules
- Cache busting: when a module changes, bump the `?v=` on every import of it
  (and the `<script>` tag in the HTML that loads the entry file). After changing a model in `assets/3d`, run `tools/build-lite-models.mjs` (the game loads its compressed copies in `assets/3d-opt` and `assets/3d-lite`).
- The working tree usually holds the user's uncommitted edits. Never commit
  them: build changes from `git show HEAD:path`, then stage with
  `git hash-object -w` + `git update-index --cacheinfo`.
- Commit locally; push only when the user asks. Git hooks (`post-commit` etc.) run `tools/sync-latest.mjs`, which moves `../Colors-head` (what the `.cmd` launchers open) to master.
- Patch notes go in the same commit as the change:
  - Official: `src/config/beta9-patch-notes.js`.
  - Season 8 archive: `main-season8.html` patch entry +
    `src/LANGS/archive-text.js` (ko/en) + `specs/patch-notes.md`, and bump
    `CURRENT_VERSION`.
- Season 8-only balance changes also update `MAIN_OVERRIDES` in
  `tools/test-main-season8-release.mjs`.

## Codebase Patterns
- `state` holds all mutable game state; transient visuals go through
  `state.effects` (`{ mesh, life, maxLife, type }`, `updateEffects(dt)`).
- When tearing down a mode, remove meshes/projectiles/effects from `scene`
  and clear the matching `state` arrays.
