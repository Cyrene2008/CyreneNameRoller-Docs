# Cyreneの随机点名器 · Cyrene's Name Roller

这是点名器的中英文官方网站源码。老师可以用点名器抽选发言的学生、按座位提问、临时分组，也可以为班会准备奖品和抽奖。网站提供桌面下载、网页版入口、使用指南和技术拆解。

- [官方网站](https://点名器.昔涟.cn/) · [English site](https://点名器.昔涟.cn/en/)
- [下载桌面版](https://github.com/StarCyrene/CyreneNameRoller/releases/latest) · [打开网页版](https://xn--web-t33et1i480d.xn--8hvv1o.cn/)
- [使用指南](https://点名器.昔涟.cn/doc/guide/start) · [技术拆解](https://点名器.昔涟.cn/doc/technology/)
- [应用源码](https://github.com/StarCyrene/CyreneNameRoller) · [网站问题反馈](https://github.com/Cyrene2008/CyreneNameRoller-Docs/issues)

## 📄 许可证

网站文字采用 **CC BY-NC-SA 4.0**（署名-非商业性使用-相同方式共享 4.0 国际）许可证。第三方组件保留其各自的署名和条款；构建时会从锁定的指针依赖生成 `/notices/swarm-cursors.txt`，随网站分发。

### 许可证说明

- **署名 (BY)**：你必须给予原作者署名，提供指向许可证的链接，同时标明是否（对原始作品）作了修改。
- **非商业性使用 (NC)**：你可以自由地共享、修改本作品，但不得用于商业目的。
- **相同方式共享 (SA)**：如果你对本作品进行修改、转换，或依据本作品创作新作品，你必须基于相同的许可证条款分发你创作的新作品。

### 完整许可证文本

详见 [LICENSE](./LICENSE) 文件。

## 🚀 本地运行网站

### 安装依赖

```bash
bun install --frozen-lockfile
```

### 本地开发

```bash
# 启动开发服务器
bun run docs:dev

# 需要清理 VuePress 缓存时
bun run docs:dev-clean
```

### 构建

```bash
# 构建生产版本
bun run docs:build

# 预览构建结果
bun run docs:preview
```

## 📂 项目结构

```
CyreneNameRoller-Docs/
├── docs/
│   ├── .vuepress/         # VuePress 配置
│   │   ├── config.ts      # 主配置
│   │   ├── plume.config.ts # Plume 主题配置
│   │   ├── navbar.ts      # 导航栏配置
│   │   └── client.ts      # 客户端配置
│   ├── doc/               # 中文文档
│   │   ├── guide/         # 指南
│   │   ├── technology/    # 技术拆解
│   │   ├── settings/      # 设置
│   │   └── resources/     # 资源
│   ├── en/                # 英文文档
│   ├── faq/               # 常见问题
│   └── index.md           # 首页
├── .github/workflows/     # GitHub Actions
├── LICENSE                # CC BY-NC-SA 4.0 许可证
├── package.json           # 项目配置
└── README.md              # 本文件
```

## 📚 文档内容

### 指南（Guide）
- [开始使用](docs/doc/guide/start.md)
- [界面介绍](docs/doc/guide/interface.md)
- [功能指南](docs/doc/guide/features.md)
- [发行版、下载与开发版边界](docs/doc/guide/releases.md)

### 设置（Settings）
- [基本设置](docs/doc/settings/basic.md)
- [高级设置](docs/doc/settings/advanced.md)

### 资源（Resources）
- [贡献指南](docs/doc/resources/contribute.md)

### 其他
- [常见问题](docs/faq/index.md)

## 🤝 贡献指南

欢迎贡献文档！请遵循以下步骤：

1. Fork 本仓库
2. 创建分支：`git checkout -b docs/some-feature`
3. 提交更改：`git commit -m 'docs: add some feature'`
4. 推送分支：`git push origin docs/some-feature`
5. 提交 Pull Request

### 文档规范

- 使用清晰简洁的语言
- 提供示例代码和截图
- 保持中英文同步更新
- 遵循现有的文档结构
- 尊重原作者的署名

### 版权声明

当你贡献文档时，你同意：
- 你的贡献将按照 CC BY-NC-SA 4.0 许可证发布
- 你的贡献必须非商业性使用
- 如果你修改了现有内容，必须保持相同的许可证
- 你必须在修改的文档中添加适当的署名

## 🛠 技术栈

- **VuePress 2.0.0-rc.26**: 静态站点生成器
- **vuepress-theme-plume 1.0.0-rc.190**: 文档主题
- **Vite**: 构建工具
- **Bun 1.3.14**: 包管理器
- **swarm-cursors-vue**: 可选的客户端指针特效。文档偏好与点名器应用分开保存；指针默认开启，绘制音效默认关闭，系统减少动态时跳过。

首次直达文章（包括带小节锚点的地址）、切换文章或改变查询参数时会绘制。同一篇文章内滚动、点目录、前进或后退只改变 `#小节` 时，不重新绘制；定位和历史记录仍由 VuePress 处理。可运行 `bun test tests/docDrawingRouter.test.ts` 验证这个区别。

## 📮 反馈与支持

- 提交 Issue: [GitHub Issues](https://github.com/Cyrene2008/CyreneNameRoller-Docs/issues)
- 联系作者: 见 GitHub 主页

## 🔗 相关链接

- [CyreneNameRoller 主项目](https://github.com/StarCyrene/CyreneNameRoller)
- [线上版本](https://web点名器.昔涟.cn)
- [VuePress 官方文档](https://vuepress.vuejs.org/)
- [Plume 主题文档](https://theme-plume.vuejs.press/)
- [Creative Commons 许可证](https://creativecommons.org/licenses/by-nc-sa/4.0/)

---

*Made with ❤️ by LeafS825 & Cyrene2008 · Licensed under CC BY-NC-SA 4.0*
