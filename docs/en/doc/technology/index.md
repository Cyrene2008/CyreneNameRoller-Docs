---
title: How it works
description: Follow a classroom draw from the Stop button to the names on screen, see when prize stock changes, and find out where each edition keeps your roster.
---

# How it works

Names flash across the projector. You press **Stop** just as Alex appears. Has Alex been picked? In a rolling draw, the name on that frame is still a preview. The result comes from the draw core, which receives the roster, requested count and draw rules together.

## From Stop to two names on screen

1. **Preview.** The page cycles through names while it rolls. Appearing on screen does not create a draw record.
2. **Commit.** Suppose you ask for two students with no duplicates in this draw. When you stop, the page submits the roster ID, count and duplicate rule. The web edition queues the operation; the desktop edition sends it to the native Tauri core. On the web, if only one student qualifies, the core returns at most one.
3. **Reveal.** The core returns a receipt containing the operation ID and the selected people. The page reads their names from that receipt. Even if you reveal the two names one at a time, both come from the same draw. If the operation fails, the page reports the error instead of naming whoever happened to be on screen.

Follow the code: [stop and reveal](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/src/views/RollerView.vue#L608-L650) → [dispatch to web or desktop](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/src/core/client.js#L167-L213) → [filter, draw and record on the web](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/src/core/web/coreService.js#L59-L124).

## What changes when you draw a name or open a prize?

| Action | What the app changes |
| --- | --- |
| Pick two students | The app selects from the roster and writes draw history. Individual pick counts are separate and depend on the counting and balancing settings. |
| Draw a blind-box prize | The core picks a prize, deducts stock and writes a lottery record. Opening the box or scratching the card reveals a result that has already been committed. |
| Assign prizes to people | A separate operation takes both a roster and a prize pool. Its result pairs each recipient with a prize. A prize-only draw does not need a recipient. |

Use draw history to see who has answered in class. Use lottery records to account for a missing item of stock. Read the [lottery and assignment implementation](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/src/views/LotteryView.vue#L356-L445) or see the [classroom guide](/en/doc/guide/features) to try the tools.

## Will the roster follow me to another browser or computer?

**Web and PWA.** Rosters are saved in browser storage for the current site. The PWA has a separate cache for the home page, icons and resources that have been loaded. It can fall back to that cache when the network fails; a first visit still needs a connection. Caching a page does not back up the roster.

**Desktop.** Tauri reads and writes a local data file. The desktop and web editions do not sync automatically. [Export a backup](/en/doc/settings/advanced) before changing computers or clearing site data. See the [storage adapter](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/src/utils/dataBridge.js#L7-L45) and the [PWA cache strategy](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/public/sw.js#L1-L45) for the two mechanisms.

## Explore further

For a tour of the wheel, plugins and desktop modules, open the [project guide on Zread](https://zread.ai/Cyrene2008/CyreneNameRoller) or browse the [application repository](https://github.com/StarCyrene/CyreneNameRoller). The code links above are pinned to public commit [`626b39c`](https://github.com/StarCyrene/CyreneNameRoller/commit/626b39c73e922377175b794692e6a3fcb8181cf9). To check which code shipped in a particular installer, see [releases and downloads](/en/doc/guide/releases).
