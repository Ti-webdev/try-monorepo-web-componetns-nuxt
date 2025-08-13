# Использование бизнес-логики в Nuxt 3 приложении

Это приложение демонстрирует интеграцию общего пакета бизнес-логики `@shared/business-logic` в Nuxt 3 приложение.

## Что демонстрируется

### 1. Аутентификация
- Вход в систему с использованием Pinia store
- Управление состоянием пользователя
- Обработка ошибок аутентификации

### 2. Управление пользователями
- Загрузка списка пользователей
- Отображение профилей пользователей
- Управление ролями и статусами

### 3. Настройки приложения
- Переключение темы (светлая/темная/системная)
- Смена языка (русский/английский)
- Управление боковой панелью
- Система уведомлений

### 4. Утилиты
- Форматирование дат и валют
- Валидация email
- Работа с локальным хранилищем

## Структура интеграции

### Pinia Store (автоматически)
```typescript
// Nuxt автоматически регистрирует stores из @shared/business-logic
// Доступны глобально в компонентах
const authStore = useAuthStore()
const userStore = useUserStore()
const appStore = useAppStore()
```

### Composables
```typescript
// Импорт composables
import { useAuth, useUser, useApp } from '@shared/business-logic/composables'

// Использование в Composition API
const { user, login, logout } = useAuth()
const { users, loadUsers } = useUser()
const { theme, setTheme } = useApp()
```

### Утилиты
```typescript
// Импорт утилит
import { formatters, validators, tokenStorage } from '@shared/business-logic/utils'

// Использование
const formattedDate = formatters.date(new Date())
const isValidEmail = validators.email('test@example.com')
const token = tokenStorage.getToken()
```

## Конфигурация Nuxt

### nuxt.config.ts
```typescript
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt'
  ],
  alias: {
    '@business': '@shared/business-logic',
    '@ui': '@shared/ui-components'
  },
  pinia: {
    storesDirs: ['./stores/**', '@shared/business-logic/stores/**']
  }
})
```

### Автоматическая регистрация
- Pinia stores автоматически регистрируются
- Composables доступны глобально
- Утилиты можно импортировать напрямую

## Запуск приложения

1. Установите зависимости:
```bash
pnpm install
```

2. Запустите dev сервер:
```bash
npm run dev
```

3. Откройте браузер и перейдите по адресу, указанному в консоли

## Демонстрация

Страница `business-logic.vue` находится в `pages/` и доступна по адресу `/business-logic`.

### Тестовые данные
- **Email**: `admin@example.com`
- **Пароль**: `password123`

### Функции для тестирования
1. **Вход в систему** - используйте тестовые данные
2. **Загрузка пользователей** - нажмите кнопку "Загрузить пользователей"
3. **Смена темы** - выберите тему из выпадающего списка
4. **Смена языка** - выберите язык из выпадающего списка
5. **Уведомления** - нажмите "Добавить уведомление"
6. **Валидация** - введите email для проверки валидности

## Архитектура

Приложение использует:
- **Nuxt 3** с Vue 3 Composition API
- **Pinia** для управления состоянием (автоматическая интеграция)
- **Tailwind CSS** для стилизации
- **Общую бизнес-логику** из `@shared/business-logic`

## Преимущества интеграции в Nuxt 3

1. **Автоматическая интеграция** - Pinia stores регистрируются автоматически
2. **Глобальная доступность** - composables доступны во всех компонентах
3. **TypeScript поддержка** - полная типизация из коробки
4. **SSR совместимость** - бизнес-логика работает на сервере и клиенте
5. **Hot Module Replacement** - автоматическое обновление при изменениях

## Дальнейшее развитие

- Добавить реальные API вызовы
- Реализовать персистентность состояния
- Добавить тесты для бизнес-логики
- Расширить функциональность stores
- Добавить middleware для обработки ошибок
- Интеграция с Nuxt Auth модулем
