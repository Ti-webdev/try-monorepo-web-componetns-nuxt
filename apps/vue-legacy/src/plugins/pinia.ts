// Плагин для интеграции Pinia в Vue 2
import Vue from 'vue'
import { createPinia, PiniaVuePlugin } from 'pinia'

// Установка Pinia плагина
Vue.use(PiniaVuePlugin)

// Создание экземпляра Pinia
export const pinia = createPinia()

// Экспорт для использования в main.ts
export default pinia
