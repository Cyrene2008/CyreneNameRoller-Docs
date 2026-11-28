---
title: Contributing
---

# Report a problem or contribute

The application and its docs have separate repositories. Use the [application issue tracker](https://github.com/StarCyrene/CyreneNameRoller/issues) for software problems and the [docs repository](https://github.com/Cyrene2008/CyreneNameRoller-Docs) for corrections. Include the version or commit, platform, plugins and reproducible steps; a fictional roster is enough.

## Test an application change

Use Node.js 22 and Bun 1.3.14. Desktop development also needs Rust stable and the [Tauri 2 system prerequisites](https://v2.tauri.app/start/prerequisites/) for your platform.

```sh
git clone https://github.com/StarCyrene/CyreneNameRoller.git
cd CyreneNameRoller
bun install --frozen-lockfile
bun run dev
```

Run `bun run test` for application tests, `bun run build` for the web build or `bun run tauri:dev` for a desktop development session. Local packages and CI artifacts are separate from a public release. To reproduce the published binaries, use the [documented build commit](/en/doc/guide/releases).

## Extensions and documentation

For a new tool, start with the [official plugin template](https://github.com/Cyrene2008/CyreneNameRoller-Plugin-Template) and the `@starcyrene/cyrene-name-roller` SDK. For documentation updates, maintain the Simplified Chinese pages under `docs/` and English under `docs/en/`. Verify with `bun install --frozen-lockfile` and `bun run docs:build` in the docs repository. The app uses GPL-3.0; the documentation text uses CC BY-NC-SA 4.0. The pointer effect has [separate credits and notices](/notices/swarm-cursors.txt), included with the site.
