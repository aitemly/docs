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
    socialLinks: [
      { icon: 'github', link: 'https://github.com/aitemly' },
    ],
  },
})
