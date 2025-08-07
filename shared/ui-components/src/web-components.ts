import { defineCustomElement } from 'vue'
import BaseButtonComponent from './components/BaseButton.ce.vue'

// Создаем web components из Vue компонентов
const BaseButton = defineCustomElement(BaseButtonComponent)

// Регистрируем компоненты как custom elements
customElements.define('ui-base-button', BaseButton)

// Экспорт для использования в других проектах
export {
  BaseButton
}

// Экспорт типов
export type { ButtonVariant, ButtonSize } from './index'

// Функция для автоматической регистрации всех компонентов
export function registerComponents() {
  // Компоненты уже зарегистрированы при импорте этого модуля
  console.log('UI Components зарегистрированы как web components')
}
