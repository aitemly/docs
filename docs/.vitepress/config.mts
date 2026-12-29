import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Aitemly',
  description: 'Aitemly 的长期愿景、独立项目与公开探索日志',
  base: '/',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '项目', link: '/projects/' },
      { text: '探索日志', link: '/blog/' },
      { text: '关于', link: '/about/' },
    ],
    sidebar: {
      '/projects/': [
        {
          text: '项目',
          items: [
            { text: '项目总览', link: '/projects/' },
            { text: 'IMS · 货品管理', link: '/projects/ims/' },
            { text: 'IMS 架构与验证', link: '/projects/ims/architecture' },
          ],
        },
      ],
    },
    outline: {
      level: 2,
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    skipToContentLabel: '跳到正文',
    notFound: {
      title: '页面不存在',
      quote: '这个地址没有对应的内容，可能已经迁移或从未存在。',
      linkLabel: '返回首页',
      linkText: '返回首页',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/aitemly' },
    ],
  },
})
