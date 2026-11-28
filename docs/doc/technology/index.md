---
title: 技术拆解
description: 从一次课堂点名看懂结果如何产生、奖池何时扣库存，以及网页和桌面版各自把名单保存在哪里。
---

# 技术拆解

投影上还在滚动名字。老师按下「停止」，恰好看见小林一闪而过——小林就一定被抽中了吗？在滚动点名里，答案取决于核心返回的结果。界面负责滚动和揭晓；最终名单、人数和抽取规则在提交时才一起交给核心。

## 一次滚动点名，名字从哪里来？

1. **预览。** 开始滚动后，页面不断更换屏幕上的名字。这一帧出现了谁，不会直接产生点名记录。
2. **提交。** 假设选的是「二人、同一轮不重复」。停止时，页面提交当前名单的标识、抽取人数和去重规则。网页端把这次操作放进队列；桌面端交给 Tauri 的原生核心。在网页端，若只剩一位符合条件的同学，本轮最多返回一位。
3. **揭晓。** 核心交回一份结果，里面有本次操作的编号和抽中的成员。界面按这份结果显示姓名。即使设置成逐人揭晓，第二个名字也已经在同一份结果里，不会再抽一次。若提交失败，页面会提示错误，不会拿最后一帧的名字充当结果。

读源码：[停止并揭晓](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/src/views/RollerView.vue#L608-L650) → [分派到网页或桌面核心](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/src/core/client.js#L167-L213) → [网页端筛选、抽取与记入历史](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/src/core/web/coreService.js#L59-L124)。

## 点名、奖品和盲盒，分别改了什么？

| 课堂上的操作 | 实际发生的事 |
| --- | --- |
| 从班级抽两位同学 | 结果来自当前名单，写入点名历史。个人被抽中的次数按设置和均衡规则累计，与历史记录分开。 |
| 从奖池抽一个盲盒 | 核心先选定奖品、扣除库存并写入抽奖记录。点开盲盒或刮开奖面，只是揭晓已经确定的奖品。 |
| 从名单选人并分配奖品 | 这是单独的分配操作，同时使用人员名单和奖池，返回「谁领到了什么」。只抽奖品时，不需要指定领取人。 |

所以，核对「这节课问过谁」要看点名历史；核对「奖池为什么少了一份」要看抽奖记录。可以对照[抽奖和人员分配的实现](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/src/views/LotteryView.vue#L356-L445)，也可以查看面向老师的[课堂工具与抽奖指南](/doc/guide/features)。

## 换浏览器、换电脑，名单会跟过来吗？

**网页版和 PWA** 把名单等数据写进当前站点的浏览器本地存储。PWA 的离线缓存另有用途：它保存首页、图标和已访问的资源，断网后可尝试从缓存打开；第一次使用前仍需要联网。缓存了页面，并不等于备份了名单。

**桌面版** 通过 Tauri 读写本地数据文件。网页和桌面不会自动同步；换设备或清除站点数据前，请先[导出备份](/doc/settings/advanced)。底层实现可看[数据读写入口](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/src/utils/dataBridge.js#L7-L45)和 [PWA 缓存策略](https://github.com/StarCyrene/CyreneNameRoller/blob/626b39c73e922377175b794692e6a3fcb8181cf9/public/sw.js#L1-L45)。

## 继续读源码

想继续看转盘、插件或桌面模块？打开 [Zread 项目导览](https://zread.ai/Cyrene2008/CyreneNameRoller) 按模块阅读，或直接浏览[点名器源码仓库](https://github.com/StarCyrene/CyreneNameRoller)。上面的代码链接固定在公开提交 [`626b39c`](https://github.com/StarCyrene/CyreneNameRoller/commit/626b39c73e922377175b794692e6a3fcb8181cf9)；要核对手上安装包的行为，请看[发行版本与下载](/doc/guide/releases)。
