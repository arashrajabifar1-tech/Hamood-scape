# Agent guide — Hamood Escape

## Project facts
- Lightweight, Persian-first HTML5 arcade game; primary entry point: `index.html`.
- GitHub Pages deployment is handled by `.github/workflows/deploy-pages.yml`.
- Documented game version: 2.5. Keep the README, UI version label and release notes synchronized.

## Required safeguards
- Preserve the single-file/lightweight browser delivery unless the owner explicitly approves a structural migration.
- Keep RTL/Persian text, touch controls, keyboard controls, restart, pause and game-over flows working.
- Never add remote scripts, analytics, fonts or CDN dependencies without approval.
- Do not copy third-party game characters, artwork, audio or branding without documented rights.

## Before every change
1. Inspect the current `index.html` and workflow; do not overwrite newer work.
2. Run `git diff --check`.
3. Test desktop and narrow mobile viewports; verify start, movement, collision, restart and audio after a user gesture.
4. Confirm the GitHub Pages workflow deploys the exact tested commit.
5. Update README/release notes only with verified facts.

## Agent behavior
Make small, reversible changes. Never claim a gameplay test or deployment passed unless its run result is available. Do not expose secrets or user data.
