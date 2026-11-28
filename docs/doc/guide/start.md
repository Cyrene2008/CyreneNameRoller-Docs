---
title: 开始使用
---

# 第一份名单与第一次点名

没有安装权限时可直接使用[网页版](https://xn--web-t33et1i480d.xn--8hvv1o.cn/)。需要桌面悬浮窗或离线课堂工具时，从 [v26.3.0 官方 Release](https://github.com/StarCyrene/CyreneNameRoller/releases/tag/v26.3.0) 的 **Assets** 挑选安装文件：

| 系统 | 应选择的文件 |
| --- | --- |
| Windows 10/11 x64 | `CyreneNameRoller_26.3.0_win64_setup.exe`，双击完成安装。 |
| Debian / Ubuntu amd64 | `CyreneNameRoller_26.3.0_amd64_setup.deb`，用系统的软件安装器打开。 |
| 其他 x86_64 Linux 桌面 | `CyreneNameRoller_26.3.0_x86_64.AppImage`，赋予执行权限后启动。Linux 桌面版仍属早期测试，遇到兼容问题可使用网页版。 |

本次没有 macOS、ARM 或 Electron 安装包；Release 下方的 Source code 是源码，不是客户端。其他版本见[发布列表](https://github.com/StarCyrene/CyreneNameRoller/releases)。

## 试抽一次

1. 打开「名单管理」，新建一份班级名单并添加几位成员。已有文件可用「导入 CSV / JSON」；拿不准字段时，先导出一个小名单作为模板。
2. 进入 Dock 的点名入口，选择这份名单，在底部选择「滚动点名」，先用单人模式。开始滚动，再停止，屏幕上会出现本次结果。
3. 切到「翻牌点名」后翻一张牌。回到滚动工具不会把这次翻牌当成第二次抽取；需要复核时查看「抽取记录」。
4. 要临时分组、按座位抽人或开展奖品抽取，请看[功能指南](/doc/guide/features)。换电脑或清理浏览器前，请先[导出备份](/doc/settings/advanced)。

浏览器版数据跟当前浏览器和站点地址走，不会因登录了相同系统账户而自动复制到桌面端。
