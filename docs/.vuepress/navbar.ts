import { defineNavbarConfig } from 'vuepress-theme-plume'

const release = 'https://github.com/StarCyrene/CyreneNameRoller/releases/latest'

export const zhNavbar = defineNavbarConfig([
  { text: '使用指南', items: [
    { text: '开始使用', link: '/doc/guide/start' },
    { text: '八种课堂工具与抽奖', link: '/doc/guide/features' },
    { text: '版本与下载', link: '/doc/guide/releases' },
    { text: '基本设置与外观', link: '/doc/settings/basic' },
    { text: '名单、数据与备份', link: '/doc/settings/advanced' },
    { text: '贡献指南', link: '/doc/resources/contribute' },
  ] },
  { text: '技术拆解', link: '/doc/technology/' },
  { text: '常见问题', link: '/faq/' },
  { text: '下载', link: release },
])

export const enNavbar = defineNavbarConfig([
  { text: 'Guide', items: [
    { text: 'Getting started', link: '/en/doc/guide/start' },
    { text: 'Classroom tools and prizes', link: '/en/doc/guide/features' },
    { text: 'Releases and downloads', link: '/en/doc/guide/releases' },
    { text: 'Settings and appearance', link: '/en/doc/settings/basic' },
    { text: 'Lists and backups', link: '/en/doc/settings/advanced' },
    { text: 'Contributing', link: '/en/doc/resources/contribute' },
  ] },
  { text: 'How it works', link: '/en/doc/technology/' },
  { text: 'FAQ', link: '/en/faq/' },
  { text: 'Download', link: release },
])
