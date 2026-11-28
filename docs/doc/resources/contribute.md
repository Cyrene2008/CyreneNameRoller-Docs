---
title: 贡献指南
---

# 反馈与贡献

点名器和文档站独立维护。产品问题请到[点名器 Issues](https://github.com/StarCyrene/CyreneNameRoller/issues)，文档修正请到[文档仓库](https://github.com/Cyrene2008/CyreneNameRoller-Docs)。报告问题时注明所用版本或提交、系统、是否启用插件；用虚构名字提供可复现步骤，不必提交真实班级名单。

## 验证应用改动

项目使用 Node.js 22、Bun 1.3.14。开发桌面功能还需 Rust stable 和对应平台的 [Tauri 2 系统依赖](https://v2.tauri.app/start/prerequisites/)。

```sh
git clone https://github.com/StarCyrene/CyreneNameRoller.git
cd CyreneNameRoller
bun install --frozen-lockfile
bun run dev
```

`bun run test` 运行应用测试；`bun run build` 构建 Web；`bun run tauri:dev` 启动桌面开发会话。本地打包或 CI 构建不等于公开 Release。复核当前稳定包时请使用[发行说明中的构建提交](/doc/guide/releases)。

## 扩展与文档

新玩法可以从[官方插件模板](https://github.com/Cyrene2008/CyreneNameRoller-Plugin-Template)和 SDK `@starcyrene/cyrene-name-roller` 开始。更新这里的教程时，在 `docs/` 和 `docs/en/` 同步简体中文与英文，再在文档仓库执行 `bun install --frozen-lockfile`、`bun run docs:build`。应用使用 GPL-3.0，文档文字按 CC BY-NC-SA 4.0 分发；文档站指针特效的[作者署名与条款](/notices/swarm-cursors.txt)随网站单独提供。
