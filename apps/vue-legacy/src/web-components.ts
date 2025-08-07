// Импорт и инициализация веб-компонентов из shared/ui-components
import '@shared/ui-components/web-components'

// Функция для получения информации о доступных компонентах
export function getAvailableComponents() {
  return {
    'ce-base-button': {
      name: 'BaseButton',
      description: 'Кнопка с различными вариантами и размерами',
      props: {
        variant: ['primary', 'secondary', 'danger'],
        size: ['sm', 'md', 'lg'],
        disabled: 'boolean'
      },
      events: ['click']
    }
  }
}

// Объявляем типы для веб-компонентов для TypeScript
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'ce-base-button': {
        variant?: 'primary' | 'secondary' | 'danger'
        size?: 'sm' | 'md' | 'lg'
        disabled?: boolean
        onClick?: (event: MouseEvent) => void
      }
    }
  }
}
