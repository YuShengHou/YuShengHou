const baseURL = (process.env.NUXT_APP_BASE_URL || '/').replace(/\/?$/, '/')

export default defineNuxtConfig({
  compatibilityDate: '2026-12-17',
  devtools: { enabled: false },
  modules: ['@nuxt/content'],
  css: [
    '@fontsource-variable/inter/index.css',
    '@fontsource-variable/space-grotesk/index.css',
    '~/assets/css/global.css',
  ],
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      title: '止水 · 商业信息化 · 数据运营 / 全栈开发与系统运维',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#08090c' },
        {
          name: 'description',
          content: '在商场做信息化：一边管会员、储值卡和优惠券的运营，一边负责 POS、ERP、会员小程序等系统的运维，偶尔写点代码。',
        },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` }],
      script: [
        {
          innerHTML: "document.documentElement.classList.add('js')",
          tagPosition: 'head',
        },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  nitro: {
    preset: 'github_pages',
    prerender: {
      crawlLinks: true,
      routes: ['/', '/blog/'],
    },
  },
  content: {
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: {
        highlight: {
          theme: 'github-dark',
          langs: ['python', 'yaml', 'bash', 'json', 'ts', 'js', 'vue', 'html', 'css', 'shell', 'md'],
        },
      },
    },
    renderer: { anchorLinks: false },
  },
})
