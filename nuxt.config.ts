import tailwindcss from '@tailwindcss/vite'

declare const process: { env: Record<string, string | undefined> }

const baseURL = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: { baseURL, head: { htmlAttrs: { lang: 'ru' }, link: [{ rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` }] } },
  nitro: { prerender: { routes: ['/'] } }
})
