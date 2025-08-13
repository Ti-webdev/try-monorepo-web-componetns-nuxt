// Главный экспорт пакета бизнес-логики

// Типы
export * from './types'

// Утилиты
export * from './utils'

// Сервисы
// export * from './services'

// Stores
export * from './stores'

// Composables
export * from './composables'

// Создание экземпляров по умолчанию
export { 
  localStorage, 
  sessionStorage, 
  authStorage, 
  userStorage, 
  settingsStorage,
  tokenStorage,
  userDataStorage,
  isStorageAvailable
} from './utils/storage'

// Переименованные экспорты для избежания конфликтов
export { ApiService as ApiServiceClass } from './services/api'
export type { ApiService as ApiServiceType } from './types/api'

// Убираем конфликтующий экспорт
export * from './types'
export * from './utils'
export * from './composables'
export { createApiService } from './services/api'

// Убираем экспорт services, чтобы избежать конфликта с ApiService
// export * from './services'

// Константы
export { 
  APP_CONFIG, 
  API_ENDPOINTS, 
  USER_ROLES, 
  THEMES, 
  LANGUAGES, 
  NOTIFICATION_TYPES 
} from './utils/constants'

// Валидаторы
export { validators, validateForm } from './utils/validation'

// Форматтеры
export { formatters } from './utils/format'
