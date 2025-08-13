# Использование бизнес-логики в Vue 2 приложении

Это приложение демонстрирует интеграцию общего пакета бизнес-логики `@shared/business-logic` в Vue 2.7+ приложение.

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

### Pinia Store
```typescript
// Импорт stores
import { useAuthStore, useUserStore, useAppStore } from '@shared/business-logic/stores'

// Использование в компоненте
export default {
  created() {
    this.authStore = useAuthStore()
    this.userStore = useUserStore()
    this.appStore = useAppStore()
  }
}
```

### Composables
```typescript
// Импорт composables
import { useAuth, useUser, useApp } from '@shared/business-logic/composables'

// Использование в Composition API
export default {
  setup() {
    const { user, login, logout } = useAuth()
    const { users, loadUsers } = useUser()
    const { theme, setTheme } = useApp()
    
    return { user, login, logout, users, loadUsers, theme, setTheme }
  }
}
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

Компонент `BusinessLogicDemo.vue` находится в `src/components/` и интегрирован в главное приложение `App.vue`.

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
- **Vue 2.7+** с Composition API
- **Pinia** для управления состоянием
- **Web Components** из `@shared/ui-components`
- **Общую бизнес-логику** из `@shared/business-logic`

## Преимущества интеграции

1. **Переиспользование кода** - бизнес-логика работает в Vue 2 и Vue 3
2. **Единый источник истины** - все приложения используют одинаковую логику
3. **Типизация** - полная поддержка TypeScript
4. **Тестируемость** - бизнес-логика может быть протестирована отдельно
5. **Масштабируемость** - легко добавлять новые функции

## Дальнейшее развитие

- Добавить реальные API вызовы
- Реализовать персистентность состояния
- Добавить тесты для бизнес-логики
- Расширить функциональность stores
- Добавить middleware для обработки ошибок
