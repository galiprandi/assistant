import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Assistant',
  description: 'Un asistente personal que aprende tu vida y trabaja por vos.',
  cleanUrls: true,
  base: '/assistant/',

  head: [
    // Auto-detect browser language on first external arrival to the root page
    ['script', {}, `
      (function () {
        var isRoot = location.pathname.replace(/\\/index.html$/, '').replace(/\\/$/, '') === '/assistant';
        var external = !document.referrer || !document.referrer.startsWith(location.origin);
        if (isRoot && external && !navigator.language.startsWith('es')) {
          location.replace('/assistant/en/');
        }
      })();
    `],
  ],

  locales: {
    root: {
      label: 'Español',
      lang: 'es',
      themeConfig: {
        nav: [
          { text: 'Empezar', link: '/#como-empieza' },
          { text: 'Preguntas', link: '/#preguntas-frecuentes' },
        ],
        outline: { label: 'En esta página' },
        docFooter: { prev: 'Anterior', next: 'Siguiente' },
        footer: {
          message: 'Publicado bajo licencia MIT.',
          copyright: 'Copyright 2026 Germán Aliprandi',
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en',
      themeConfig: {
        nav: [
          { text: 'Get started', link: '/en/#getting-started' },
          { text: 'FAQ', link: '/en/#faq' },
        ],
        outline: { label: 'On this page' },
        docFooter: { prev: 'Previous', next: 'Next' },
        footer: {
          message: 'Released under the MIT License.',
          copyright: 'Copyright 2026 Germán Aliprandi',
        },
      },
    },
  },

  themeConfig: {
    siteTitle: 'Assistant',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/galiprandi/assistant' },
    ],
  },
})
