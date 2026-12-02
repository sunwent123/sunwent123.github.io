import { defineConfig } from 'vitepress'

const SITE_TITLE = 'EdgeVoice Lab'
const GITHUB_URL = 'https://github.com/sunwent123'
// TODO: Replace with your exact X (Twitter) handle URL, e.g. 'https://x.com/your_handle'
const X_URL = 'https://x.com/'

export default defineConfig({
  base: '/',
  title: SITE_TITLE,
  description: '端侧小模型推理优化与流式语音工程：图解原理、从零手写与开源源码拆解',
  lang: 'zh-CN',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    siteTitle: SITE_TITLE,

    nav: [
      { text: '首页', link: '/' },
      { text: '从零手写', link: '/from-scratch/', activeMatch: '/from-scratch/' },
      { text: '源码拆解', link: '/teardowns/', activeMatch: '/teardowns/' },
      { text: '关于', link: '/about' }
    ],

    sidebar: {
      '/from-scratch/': [
        {
          text: '从零手写系列',
          items: [
            { text: '系列概览与路线图', link: '/from-scratch/' }
          ]
        }
      ],
      '/teardowns/': [
        {
          text: '开源源码拆解',
          items: [
            { text: '拆解目录与方法论', link: '/teardowns/' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: GITHUB_URL },
      { icon: 'x', link: X_URL }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '未找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最后更新于'
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '主题'
  }
})
