import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue({
      // Настройка для web components
      customElement: true
    })
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/web-components.ts'),
      name: 'UIComponents',
      fileName: (format) => `ui-components.${format}.js`,
      formats: ['es']
    },
    rollupOptions: {
      // Внешние зависимости, которые не должны быть включены в bundle
      // external: ['vue'],
      // output: {
      //   globals: {
      //     vue: 'Vue'
      //   }
      // }
    },
    // Генерация типов
    emptyOutDir: true
  },
  define: {
    // Необходимо для правильной работы Vue в production
    __VUE_OPTIONS_API__: false,
    __VUE_PROD_DEVTOOLS__: false
  }
})

