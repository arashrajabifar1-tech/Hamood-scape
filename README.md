# Hamood Escape | فرار از حمود

<p align="center">
  <strong>A Persian-first HTML5 arcade escape game</strong><br/>
  <em>یک بازی آرکید مرورگری مستقل با رابط فارسی</em>
</p>

<p align="center">
  <a href="https://arashrajabifar1-tech.github.io/Hamood-scape/"><strong>▶ Play the game</strong></a>
  ·
  <a href="https://github.com/arashrajabifar1-tech/Hamood-scape/actions/workflows/deploy-pages.yml"><strong>Deployment workflow</strong></a>
  ·
  <a href="https://github.com/arashrajabifar1-tech/Hamood-scape/issues"><strong>Feedback & issues</strong></a>
</p>

<p align="center">
  <img alt="GitHub Pages deployment" src="https://github.com/arashrajabifar1-tech/Hamood-scape/actions/workflows/deploy-pages.yml/badge.svg?branch=main"/>
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-game-orange?logo=html5&logoColor=white"/>
  <img alt="Platform" src="https://img.shields.io/badge/platform-browser%20%7C%20mobile-blue"/>
  <img alt="Language" src="https://img.shields.io/badge/interface-Persian%20%7C%20RTL-success"/>
</p>

## Project overview

Hamood Escape is a lightweight browser game built with HTML5. The repository is intentionally compact: the game entry point is `index.html`, while GitHub Actions publishes the site to GitHub Pages.

**Current repository version:** 2.5  
**Primary language:** Persian (RTL)  
**Deployment:** [GitHub Pages](https://arashrajabifar1-tech.github.io/Hamood-scape/)

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. For testing browser features that require a secure origin, run a local HTTP server or use the deployed HTTPS page.

No backend service or account is required to launch the local game.

## Build, test and publish

Every push to `main` invokes the GitHub Pages workflow. The deployment badge above reports the workflow state; a workflow file existing in the repository is not, by itself, proof that the latest deployment succeeded.

Before publishing a change, check:
- the game opens on desktop and a narrow mobile viewport;
- input, restart and end-of-game states still work;
- audio starts only under the browser's permitted user-interaction rules;
- the deployed Pages site matches the intended commit.

## Repository structure

| Path | Purpose |
|---|---|
| `index.html` | Game UI, styles and browser game logic |
| `.github/workflows/deploy-pages.yml` | GitHub Pages build and deployment |
| `README.md` | Project overview and maintainer notes |

## License and attribution

Original source code and documentation covered by this repository's license are released under **Apache License 2.0**. Commercial use, modification and redistribution are permitted under its terms. Preserve the copyright and attribution notices in `NOTICE` as required by the license.

This license does **not** automatically cover third-party libraries, media assets (including assets embedded in source files), icons, fonts, binaries, or trademarks. Their respective rights and licenses remain in force. See [LICENSE-SCOPE.md](LICENSE-SCOPE.md) and [NOTICE](NOTICE). The Tizandish name and logo are not licensed for unrestricted use.
## Contributing

Small, focused pull requests are welcome. Describe the affected gameplay state, browser/device used, and the steps needed to reproduce a bug. Avoid uploading private data, credentials or copyrighted game assets without permission.

## فارسی

**فرار از حمود** یک بازی آرکید مستقل و سبک برای مرورگر است که با HTML5 ساخته شده و رابط اصلی آن فارسی و راست‌به‌چپ است.

- اجرای بازی: [Hamood Escape](https://arashrajabifar1-tech.github.io/Hamood-scape/)
- فایل ورودی: `index.html`
- انتشار خودکار: GitHub Pages از طریق GitHub Actions
- نسخه ثبت‌شده در مستندات این مخزن: **2.5**

برای گزارش ایراد، لطفاً مراحل بازتولید مشکل، نوع دستگاه و مرورگر را در بخش Issues بنویسید.
