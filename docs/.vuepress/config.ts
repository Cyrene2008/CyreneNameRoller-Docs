import { viteBundler } from '@vuepress/bundler-vite'
import { defineUserConfig } from 'vuepress'
import { plumeTheme } from 'vuepress-theme-plume'
import { fileURLToPath } from 'node:url'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

export default defineUserConfig({
  base: '/',
  lang: 'zh-CN',
  title: 'Cyreneの随机点名器',
  description: 'Cyreneの随机点名器帮助老师在课堂上抽选学生、按座位提问、临时分组和抽奖。可在浏览器中使用，也可下载 Windows 或 Linux 桌面版。',

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/images/Cyrene.png' }],
  ],

  bundler: viteBundler(),
  plugins: [{
    name: 'document-cursor-attribution',
    async onInitialized(app) {
      const dependency = dirname(createRequire(import.meta.url).resolve('swarm-cursors-vue/package.json'))
      const notices = await Promise.all(['NOTICE.md', 'LICENSE'].map(name => readFile(join(dependency, name), 'utf8')))
      await mkdir(app.dir.public('notices'), { recursive: true })
      await writeFile(app.dir.public('notices/swarm-cursors.txt'), notices.join('\n\n'), 'utf8')
    },
  }],
  shouldPrefetch: false,

  locales: {
    '/': {
      lang: 'zh-CN',
      title: 'Cyreneの随机点名器',
      description: 'Cyreneの随机点名器帮助老师在课堂上抽选学生、按座位提问、临时分组和抽奖。可在浏览器中使用，也可下载 Windows 或 Linux 桌面版。',
    },
    '/en/': {
      lang: 'en-US',
      title: 'Cyrene\'s Name Roller',
      description: "Use Cyrene's Name Roller to pick students, call on a seat, form discussion groups and draw prizes. Open it in your browser or download the Windows or Linux app.",
    },
  },



  alias: {
    '@theme/VPSwitchAppearance.vue': fileURLToPath(new URL('./theme/components/DocAppearance.vue', import.meta.url)),
  },
  theme: plumeTheme({
    hostname: 'https://点名器.昔涟.cn/',

    docsRepo: 'https://github.com/Cyrene2008/CyreneNameRoller-Docs',
    docsDir: 'docs',
    docsBranch: 'master',

    llmstxt: true,
    contributors: {
      mode: 'block',
      avatar: 'github',
      contributors: [
        {
          name: '星海昔涟',
          avatar: 'https://github.com/Cyrene2008.png',
          email: 'admin@昔涟.cn',
          url: 'https://github.com/Cyrene2008',
        },
        {
          name: '叶背影',
          avatar: 'https://github.com/LeafS825.png',
          email: 'leafshadow52@outlook.com',
          url: 'https://github.com/LeafS825',
        }
      ],
    },
    changelog: true,

    cache: 'filesystem',

    autoFrontmatter: {
      permalink: false,
    },

    search: {
      provider: 'local',
    },

    markdown: {
      icon: { provider: 'iconify', size: '1.5rem' },
      table: {
        align: 'center',
      },
      field: true,
    },
  }),
})
