import { defineThemeConfig } from 'vuepress-theme-plume'
import { zhNavbar, enNavbar } from './navbar'

const currentYear = new Date().getFullYear()

function guideSidebar(en: boolean) {
  const base = en ? '/en/doc/' : '/doc/'
  const item = (text: string, path: string) => ({ text, link: base + path })
  // Plume matches section keys relative to each locale, but absolute links
  // inside the section must include the locale prefix.
  return { '/doc/': [
    { text: en ? 'Guide' : '指南', items: [
      item(en ? 'Getting started' : '开始使用', 'guide/start'),
      item(en ? 'Interface' : '界面导览', 'guide/interface'),
      item(en ? 'Classroom tools and prizes' : '课堂工具与抽奖', 'guide/features'),
      item(en ? 'Releases and downloads' : '版本与下载', 'guide/releases'),
    ] },
    { text: en ? 'Settings' : '设置', items: [
      item(en ? 'Settings and appearance' : '基本设置与外观', 'settings/basic'),
      item(en ? 'Lists and backups' : '名单、数据与备份', 'settings/advanced'),
    ] },
    { text: en ? 'Development' : '开发', items: [
      item(en ? 'How it works' : '技术拆解', 'technology/'),
      item(en ? 'Contributing' : '贡献指南', 'resources/contribute'),
    ] },
  ] }
}

export default defineThemeConfig({
  logo: '/images/Cyrene.png',

  appearance: true,

  social: [
    { icon: 'github', link: 'https://github.com/StarCyrene/CyreneNameRoller' },
    { icon: 'bilibili', link: 'https://space.bilibili.com/1203736702' }
  ],
  navbarSocialInclude: ['github', 'STCN', 'bilibili', 'qq'],

  /* 过渡动画 @see https://theme-plume.vuejs.press/config/basic/#transition */
  transition: {
    appearance: 'circle-clip',  // 配置深色模式切换过渡动画类型
  },

  locales: {
    '/': {
      navbar: zhNavbar,
      sidebar: guideSidebar(false),
      footer: {
        message: '由 <a target="_blank" href="https://v2.vuepress.vuejs.org/">VuePress</a> & <a target="_blank" href="https://theme-plume.vuejs.press">vuepress-theme-plume</a> 驱动',
        copyright: `© ${currentYear} Cyrene2008 | <a href="https://昔涟.cn" target="_blank" rel="noopener noreferrer">昔涟.cn</a> | <a href="https://icp.gov.moe/?keyword=20260093" target="_blank" rel="noopener noreferrer">萌ICP备20260093号</a> | <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0 许可证</a>`,
      },
    },
    '/en/': {
      navbar: enNavbar,
      sidebar: guideSidebar(true),
      footer: {
        message: 'Powered by <a target="_blank" href="https://v2.vuepress.vuejs.org/">VuePress</a> & <a target="_blank" href="https://theme-plume.vuejs.press">vuepress-theme-plume</a>',
        copyright: `© ${currentYear} Cyrene2008 | <a href="https://昔涟.cn" target="_blank" rel="noopener noreferrer">昔涟.cn</a> | <a href="https://icp.gov.moe/?keyword=20260093" target="_blank" rel="noopener noreferrer">萌ICP备20260093号</a> | <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0 License</a>`,
      },
    },
  },
})
