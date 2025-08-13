// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-08-07',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt'
  ],
  
  typescript: {
    strict: true
  },
  
  ssr: false,
  
  // Алиасы для удобного импорта
  alias: {
    '@business': '@shared/business-logic',
    '@ui': '@shared/ui-components'
  },
  
  // Конфигурация Pinia
  pinia: {
    storesDirs: ['./stores/**', '@shared/business-logic/stores/**']
  }
})

