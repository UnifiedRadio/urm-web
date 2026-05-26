import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'OpenRadio',
  description: '统一无线电写频管理工具',
  lang: 'zh-CN',
  cleanUrls: true,

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/getting-started' },
      { text: 'URC 格式', link: '/urc/overview' },
      { text: '开发者', link: '/dev/architecture' },
      { text: '下载', link: '/download' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '用户指南',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '频道编辑', link: '/guide/channel-editor' },
            { text: '串口写频', link: '/guide/serial-write' },
            { text: 'BLE 写频（小米/极蜂）', link: '/guide/ble-write' },
            { text: 'Risk Pack', link: '/guide/risk-pack' },
            { text: '团队活动', link: '/guide/team-activity' },
          ],
        },
      ],
      '/urc/': [
        {
          text: 'URC 格式',
          items: [
            { text: '概述', link: '/urc/overview' },
            { text: 'Schema 参考', link: '/urc/schema' },
            { text: '示例文件', link: '/urc/examples' },
          ],
        },
      ],
      '/dev/': [
        {
          text: '开发者文档',
          items: [
            { text: '架构概览', link: '/dev/architecture' },
            { text: 'Adapter 开发', link: '/dev/adapter' },
            { text: '云端 API', link: '/dev/cloud-api' },
            { text: '贡献指南', link: '/dev/contributing' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/openradio/openradio' },
    ],

    footer: {
      message: '代码许可 GPL-3.0-or-later / Apache-2.0。URC Schema 使用 MIT。文档使用 CC BY 4.0。',
      copyright: 'Copyright © 2026 OpenRadio Contributors',
    },
  },
})
